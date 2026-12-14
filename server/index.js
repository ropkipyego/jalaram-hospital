const express = require('express')
const session = require('express-session')
const MySQLStoreFactory = require('express-mysql-session')(session)
const mysql = require('mysql2/promise')
const bcrypt = require('bcryptjs')
const helmet = require('helmet')
const cors = require('cors')
const rateLimit = require('express-rate-limit')
const multer = require('multer')
const path = require('path')
const fs = require('fs')
const crypto = require('crypto')

const app = express()
const port = Number(process.env.PORT || 3001)
const required = ['DB_HOST', 'DB_NAME', 'DB_USER', 'DB_PASSWORD', 'SESSION_SECRET']
const missing = required.filter((key) => !process.env[key])
if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`)
  process.exit(1)
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_POOL_SIZE || 10),
  queueLimit: 0,
  timezone: 'Z',
  charset: 'utf8mb4'
})

const sessionStore = new MySQLStoreFactory({}, pool)
const allowedOrigins = (process.env.CORS_ORIGINS || 'https://jalaram.co.ke,https://www.jalaram.co.ke')
  .split(',').map((origin) => origin.trim()).filter(Boolean)

app.disable('x-powered-by')
app.set('trust proxy', 1)
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true)
    return callback(new Error('Origin is not allowed'))
  },
  credentials: true
}))
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: false, limit: '1mb' }))
app.use(session({
  name: 'jalaram.sid',
  secret: process.env.SESSION_SECRET,
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  rolling: true,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 8 * 60 * 60 * 1000
  }
}))

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false })
const publicLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false })
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
const requireAuth = (req, res, next) => {
  if (!req.session.user) return res.status(401).json({ success: false, message: 'Authentication required.' })
  next()
}
const clean = (value, max = 255) => String(value || '').trim().slice(0, max)
const reference = (prefix) => `${prefix}-${new Date().getFullYear()}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`

app.get('/api/health', asyncRoute(async (_req, res) => {
  await pool.query('SELECT 1')
  res.json({ success: true, service: 'jalaram-operations-api' })
}))

app.post('/api/auth/login', loginLimiter, asyncRoute(async (req, res) => {
  const email = clean(req.body.email, 254).toLowerCase()
  const password = String(req.body.password || '')
  if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required.' })
  const [rows] = await pool.execute(
    'SELECT id, full_name, email, password_hash, role, department, is_active FROM staff_users WHERE email = ? LIMIT 1',
    [email]
  )
  const user = rows[0]
  if (!user || !user.is_active || !(await bcrypt.compare(password, user.password_hash))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password.' })
  }
  await new Promise((resolve, reject) => req.session.regenerate((error) => error ? reject(error) : resolve()))
  req.session.user = { id: user.id, name: user.full_name, email: user.email, role: user.role, department: user.department }
  res.json({ success: true, user: req.session.user })
}))

app.get('/api/auth/me', requireAuth, (req, res) => res.json({ success: true, user: req.session.user }))
app.post('/api/auth/logout', requireAuth, (req, res, next) => {
  req.session.destroy((error) => {
    if (error) return next(error)
    res.clearCookie('jalaram.sid', { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production' })
    res.json({ success: true })
  })
})

app.post('/api/appointments', publicLimiter, asyncRoute(async (req, res) => {
  const firstName = clean(req.body.firstName, 100)
  const lastName = clean(req.body.lastName, 100)
  const phone = clean(req.body.phone, 24)
  const email = clean(req.body.email, 254)
  const department = clean(req.body.department, 120)
  const preferredDate = clean(req.body.preferredDate, 10)
  const preferredTime = clean(req.body.preferredTime, 30)
  if (!firstName || !phone || !department || !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
    return res.status(400).json({ success: false, message: 'Name, phone, department and a valid preferred date are required.' })
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Enter a valid email address.' })
  }
  const ref = reference('JAL')
  const [result] = await pool.execute(
    `INSERT INTO ops_appointments
      (reference_code, first_name, last_name, email, phone, department, preferred_date, preferred_time, reason, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
    [ref, firstName, lastName, email || null, phone, department, preferredDate, preferredTime || null, clean(req.body.reason, 1000) || null]
  )
  await pool.execute(
    'INSERT INTO ops_appointment_history (appointment_id, action_type, new_status, note) VALUES (?, ?, ?, ?)',
    [result.insertId, 'created', 'new', 'Appointment request submitted through the website.']
  )
  res.status(201).json({ success: true, appointment: { reference: ref, status: 'new' } })
}))

app.get('/api/appointments', requireAuth, asyncRoute(async (req, res) => {
  const department = clean(req.query.department, 120)
  const status = clean(req.query.status, 40)
  const where = []
  const params = []
  if (department) { where.push('department = ?'); params.push(department) }
  if (status) { where.push('status = ?'); params.push(status) }
  const sql = `SELECT id, reference_code, first_name, last_name, email, phone, department, preferred_date, preferred_time, status, created_at
    FROM ops_appointments ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY created_at DESC LIMIT 300`
  const [rows] = await pool.execute(sql, params)
  res.json({ success: true, appointments: rows })
}))

app.patch('/api/appointments/:id/status', requireAuth, allowRoles('super_admin', 'admin', 'reception', 'department_staff'), asyncRoute(async (req, res) => {
  const allowed = ['new', 'contacted', 'awaiting_response', 'confirmed', 'rescheduled', 'cancelled', 'checked_in', 'completed', 'no_show']
  const status = clean(req.body.status, 40)
  if (!allowed.includes(status)) return res.status(400).json({ success: false, message: 'Invalid appointment status.' })
  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()
    const [rows] = await connection.execute('SELECT id, status, department FROM ops_appointments WHERE id = ? FOR UPDATE', [req.params.id])
    if (!rows.length) { await connection.rollback(); return res.status(404).json({ success: false, message: 'Appointment not found.' }) }
    if (req.session.user.role === 'department_staff' && rows[0].department !== req.session.user.department) { await connection.rollback(); return res.status(403).json({ success: false, message: 'This request belongs to another department.' }) }\n    await connection.execute('UPDATE ops_appointments SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, req.params.id])
    await connection.execute(
      'INSERT INTO ops_appointment_history (appointment_id, action_type, previous_status, new_status, note, performed_by) VALUES (?, ?, ?, ?, ?, ?)',
      [req.params.id, 'status_change', rows[0].status, status, clean(req.body.note, 1000) || null, req.session.user.id]
    )
    await connection.commit()
    res.json({ success: true, status })
  } catch (error) {
    await connection.rollback()
    throw error
  } finally { connection.release() }
}))

app.get('/api/appointments/:id/history', requireAuth, allowRoles('super_admin', 'admin', 'reception', 'department_staff'), asyncRoute(async (req, res) => {
  const [appointment] = await pool.execute('SELECT id, department FROM ops_appointments WHERE id = ?', [req.params.id])
  if (!appointment.length) return res.status(404).json({ success: false, message: 'Appointment not found.' })
  if (req.session.user.role === 'department_staff' && appointment[0].department !== req.session.user.department) return res.status(403).json({ success: false, message: 'This request belongs to another department.' })
  const [history] = await pool.execute(
    'SELECT h.action_type, h.previous_status, h.new_status, h.note, h.follow_up_at, h.created_at, u.full_name AS performed_by FROM ops_appointment_history h LEFT JOIN staff_users u ON u.id = h.performed_by WHERE h.appointment_id = ? ORDER BY h.created_at DESC',
    [req.params.id]
  )
  res.json({ success: true, history })
}))

app.post('/api/appointments/:id/activity', requireAuth, allowRoles('super_admin', 'admin', 'reception', 'department_staff'), asyncRoute(async (req, res) => {
  const actionType = clean(req.body.actionType, 20)
  if (!['call', 'note', 'follow_up'].includes(actionType)) return res.status(400).json({ success: false, message: 'Invalid activity type.' })
  const note = clean(req.body.note, 2000)
  const followUpAt = req.body.followUpAt ? new Date(req.body.followUpAt) : null
  if (actionType === 'follow_up' && (!followUpAt || Number.isNaN(followUpAt.getTime()))) return res.status(400).json({ success: false, message: 'A valid follow-up date is required.' })
  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()
    const [rows] = await connection.execute('SELECT id, department FROM ops_appointments WHERE id = ? FOR UPDATE', [req.params.id])
    if (!rows.length) { await connection.rollback(); return res.status(404).json({ success: false, message: 'Appointment not found.' }) }
    if (req.session.user.role === 'department_staff' && rows[0].department !== req.session.user.department) { await connection.rollback(); return res.status(403).json({ success: false, message: 'This request belongs to another department.' }) }
    if (actionType === 'call') await connection.execute('UPDATE ops_appointments SET contact_attempts = contact_attempts + 1 WHERE id = ?', [req.params.id])
    if (actionType === 'follow_up') await connection.execute('UPDATE ops_appointments SET next_follow_up_at = ? WHERE id = ?', [followUpAt, req.params.id])
    await connection.execute(
      'INSERT INTO ops_appointment_history (appointment_id, action_type, note, performed_by, follow_up_at) VALUES (?, ?, ?, ?, ?)',
      [req.params.id, actionType, note || null, req.session.user.id, actionType === 'follow_up' ? followUpAt : null]
    )
    await connection.commit()
    await writeAudit(req, `appointment_${actionType}`, 'appointment', req.params.id)
    res.status(201).json({ success: true })
  } catch (error) {
    await connection.rollback()
    throw error
  } finally { connection.release() }
}))

app.get('/api/news', asyncRoute(async (_req, res) => {
  const [articles] = await pool.execute(
    "SELECT id, slug, title, category, excerpt, image_url, author_name, published_at FROM news_articles WHERE status = 'published' AND (publish_at IS NULL OR publish_at <= UTC_TIMESTAMP()) ORDER BY published_at DESC LIMIT 50"
  )
  res.json({ success: true, articles })
}))

app.get('/api/jobs', asyncRoute(async (_req, res) => {
  const [jobs] = await pool.execute(
    "SELECT id, title, department, employment_type, location, description, requirements, closes_at FROM job_openings WHERE status = 'published' AND (closes_at IS NULL OR closes_at >= UTC_TIMESTAMP()) ORDER BY published_at DESC"
  )
  res.json({ success: true, jobs })
}))

const privateUploadDir = path.resolve(process.env.PRIVATE_UPLOAD_DIR || path.join(__dirname, '..', 'private-uploads'))
fs.mkdirSync(privateUploadDir, { recursive: true, mode: 0o700 })
const cvStorage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, privateUploadDir),
  filename: (_req, _file, callback) => callback(null, `cv-${crypto.randomUUID()}.pdf`)
})
const cvUpload = multer({
  storage: cvStorage,
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (file.mimetype !== 'application/pdf' || path.extname(file.originalname).toLowerCase() !== '.pdf') {
      return callback(new Error('CV must be a PDF file.'))
    }
    callback(null, true)
  }
})

app.post('/api/jobs/:id/applications', publicLimiter, cvUpload.single('cv'), asyncRoute(async (req, res) => {
  if (!req.file) return res.status(400).json({ success: false, message: 'A PDF CV is required.' })
  const name = clean(req.body.name, 180)
  const email = clean(req.body.email, 254).toLowerCase()
  const phone = clean(req.body.phone, 24)
  if (!name || !email || !phone || req.body.consent !== 'true') {
    fs.unlink(req.file.path, () => {})
    return res.status(400).json({ success: false, message: 'Name, email, phone and consent are required.' })
  }
  const [jobs] = await pool.execute("SELECT id FROM job_openings WHERE id = ? AND status = 'published' AND (closes_at IS NULL OR closes_at >= UTC_TIMESTAMP())", [req.params.id])
  if (!jobs.length) {
    fs.unlink(req.file.path, () => {})
    return res.status(404).json({ success: false, message: 'This vacancy is no longer accepting applications.' })
  }
  const ref = reference('JALHR')
  await pool.execute(
    `INSERT INTO job_applications
      (reference_code, job_id, applicant_name, email, phone, cover_letter, cv_storage_key, cv_original_name, cv_mime_type, cv_size_bytes, consent_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
    [ref, req.params.id, name, email, phone, clean(req.body.coverLetter, 5000) || null, path.basename(req.file.path), path.basename(req.file.originalname), req.file.mimetype, req.file.size]
  )
  res.status(201).json({ success: true, reference: ref })
}))

app.use((error, _req, res, _next) => {
  console.error(error)
  const status = error instanceof multer.MulterError ? 400 : 500
  res.status(status).json({ success: false, message: status === 400 ? error.message : 'The request could not be completed.' })
})

app.listen(port, () => console.log(`Jalaram operations API listening on port ${port}`))
