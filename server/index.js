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
const sanitizeHtml = require('sanitize-html')

const app = express()
const port = Number(process.env.PORT || 3001)
const required = ['DB_HOST', 'DB_NAME', 'DB_USER', 'DB_PASSWORD', 'SESSION_SECRET', 'PRIVATE_UPLOAD_DIR']
const missing = required.filter((key) => !process.env[key])
if (process.env.SESSION_SECRET && Buffer.byteLength(process.env.SESSION_SECRET) < 32) {
  console.error('SESSION_SECRET must contain at least 32 bytes.')
  process.exit(1)
}
if (process.env.PRIVATE_UPLOAD_DIR && !path.isAbsolute(process.env.PRIVATE_UPLOAD_DIR)) {
  console.error('PRIVATE_UPLOAD_DIR must be an absolute path outside the public web root.')
  process.exit(1)
}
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
const allowedOrigins = (process.env.CORS_ORIGINS || 'https://jalaram.co.ke,https://www.jalaram.co.ke,https://portal.jalaram.co.ke')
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

app.use((req, res, next) => {
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const origin = req.get('origin')
    if (origin && !allowedOrigins.includes(origin)) return res.status(403).json({ success: false, message: 'Request origin is not allowed.' })
  }
  next()
})

const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false })
const publicLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false })
const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next)
const requireAuth = (req, res, next) => {
  if (!req.session.user) return res.status(401).json({ success: false, message: 'Authentication required.' })
  next()
}
const allowRoles = (...roles) => (req, res, next) => {
  if (!req.session.user || !roles.includes(req.session.user.role)) return res.status(403).json({ success: false, message: 'You do not have permission to perform this action.' })
  next()
}
const clean = (value, max = 255) => String(value || '').trim().slice(0, max)
const writeAudit = async (req, action, entityType, entityId, details = null) => {
  await pool.execute(
    'INSERT INTO ops_audit_log (staff_user_id, action, entity_type, entity_id, ip_address, user_agent, details) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [req.session.user?.id || null, action, entityType, entityId ? String(entityId) : null, req.ip, clean(req.get('user-agent'), 500), details ? JSON.stringify(details) : null]
  )
}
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
  const doctor = clean(req.body.doctor, 160) || 'First Available Specialist'
  const isEmergency = req.body.isEmergency === true || req.body.isEmergency === 'true' ? 1 : 0
  const [result] = await pool.execute(
    `INSERT INTO ops_appointments
      (reference_code, first_name, last_name, email, phone, department, doctor, preferred_date, preferred_time, reason, is_emergency, status)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`,
    [ref, firstName, lastName, email || null, phone, department, doctor, preferredDate, preferredTime || null, clean(req.body.reason, 1000) || null, isEmergency]
  )
  await pool.execute(
    'INSERT INTO ops_appointment_history (appointment_id, action_type, new_status, note) VALUES (?, ?, ?, ?)',
    [result.insertId, 'created', 'new', 'Appointment request submitted through the website.']
  )
  res.status(201).json({
    success: true,
    appointment: {
      id: ref,
      reference: ref,
      firstName,
      lastName,
      department,
      doctor,
      preferredDate,
      preferredTime: preferredTime || '',
      status: 'new',
      isEmergency: Boolean(isEmergency)
    }
  })
}))

app.get('/api/appointments', requireAuth, asyncRoute(async (req, res) => {
  const department = clean(req.query.department, 120)
  const status = clean(req.query.status, 40)
  const where = []
  const params = []
  if (department) { where.push('department = ?'); params.push(department) }
  if (status) { where.push('status = ?'); params.push(status) }
  const sql = `SELECT id, reference_code, first_name, last_name, email, phone, department, doctor, preferred_date, preferred_time, is_emergency, status, created_at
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
    if (req.session.user.role === 'department_staff' && rows[0].department !== req.session.user.department) { await connection.rollback(); return res.status(403).json({ success: false, message: 'This request belongs to another department.' }) }
    await connection.execute('UPDATE ops_appointments SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?', [status, req.params.id])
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

app.get('/api/news/:slug', asyncRoute(async (req, res) => {
  const [rows] = await pool.execute(
    "SELECT id, slug, title, category, excerpt, content, image_url, author_name, featured, published_at FROM news_articles WHERE slug = ? AND status = 'published' AND (publish_at IS NULL OR publish_at <= UTC_TIMESTAMP()) LIMIT 1",
    [clean(req.params.slug, 220)]
  )
  if (!rows.length) return res.status(404).json({ success: false, message: 'Article not found.' })
  res.json({ success: true, article: rows[0] })
}))

app.get('/api/manage/news', requireAuth, allowRoles('super_admin', 'admin', 'editor'), asyncRoute(async (_req, res) => {
  const [articles] = await pool.execute('SELECT id, slug, title, category, excerpt, content, image_url, author_name, featured, status, publish_at, published_at, updated_at FROM news_articles ORDER BY updated_at DESC LIMIT 300')
  res.json({ success: true, articles })
}))

app.post('/api/news', requireAuth, allowRoles('super_admin', 'admin', 'editor'), asyncRoute(async (req, res) => {
  const title = clean(req.body.title, 220)
  const slug = clean(req.body.slug, 220).toLowerCase()
  const category = clean(req.body.category, 100)
  const author = clean(req.body.authorName || req.session.user.name, 160)
  const status = ['draft', 'review', 'published'].includes(req.body.status) ? req.body.status : 'draft'
  const featured = req.body.featured === true ? 1 : 0
  if (!title || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !category || !req.body.content) {
    return res.status(400).json({ success: false, message: 'Title, valid slug, category and article content are required.' })
  }
  const safeContent = sanitizeHtml(String(req.body.content), {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'u']),
    allowedAttributes: { a: ['href', 'name', 'target', 'rel'], img: ['src', 'alt', 'width', 'height'], '*': ['class'] },
    allowedSchemes: ['http', 'https', 'mailto']
  })
  const publishAt = req.body.publishAt ? new Date(req.body.publishAt) : null
  const [result] = await pool.execute(
    'INSERT INTO news_articles (slug, title, category, excerpt, content, image_url, author_name, featured, status, publish_at, published_at, created_by, updated_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, IF(? = \'published\', UTC_TIMESTAMP(), NULL), ?, ?)',
    [slug, title, category, clean(req.body.excerpt, 600) || null, safeContent, clean(req.body.imageUrl, 500) || null, author, featured, status, publishAt, status, req.session.user.id, req.session.user.id]
  )
  await writeAudit(req, 'news_created', 'news_article', result.insertId, { status })
  res.status(201).json({ success: true, id: result.insertId })
}))

app.patch('/api/news/:id', requireAuth, allowRoles('super_admin', 'admin', 'editor'), asyncRoute(async (req, res) => {
  const [rows] = await pool.execute('SELECT id FROM news_articles WHERE id = ?', [req.params.id])
  if (!rows.length) return res.status(404).json({ success: false, message: 'Article not found.' })
  const fields = ['title', 'slug', 'category', 'excerpt', 'content', 'imageUrl', 'authorName', 'status', 'publishAt']
  const [currentRows] = await pool.execute('SELECT * FROM news_articles WHERE id = ?', [req.params.id])
  const current = currentRows[0]
  const value = (key, fallback, max = 1000) => req.body[key] === undefined ? fallback : clean(req.body[key], max)
  const title = value('title', current.title, 220)
  const slug = value('slug', current.slug, 220).toLowerCase()
  const category = value('category', current.category, 100)
  const status = ['draft', 'review', 'published', 'archived'].includes(req.body.status) ? req.body.status : current.status
  const featured = req.body.featured === undefined ? current.featured : (req.body.featured === true ? 1 : 0)
  const rawContent = req.body.content === undefined ? current.content : String(req.body.content)
  const safeContent = sanitizeHtml(rawContent, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'u']),
    allowedAttributes: { a: ['href', 'name', 'target', 'rel'], img: ['src', 'alt', 'width', 'height'], '*': ['class'] },
    allowedSchemes: ['http', 'https', 'mailto']
  })
  if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !category) return res.status(400).json({ success: false, message: 'Article title, slug or category is invalid.' })
  const publishAt = req.body.publishAt === undefined ? current.publish_at : (req.body.publishAt ? new Date(req.body.publishAt) : null)
  await pool.execute(
    "UPDATE news_articles SET slug=?, title=?, category=?, excerpt=?, content=?, image_url=?, author_name=?, featured=?, status=?, publish_at=?, published_at=IF(?='published', COALESCE(published_at, UTC_TIMESTAMP()), published_at), updated_by=? WHERE id=?",
    [slug, title, category, value('excerpt', current.excerpt, 600), safeContent, value('imageUrl', current.image_url, 500), value('authorName', current.author_name, 160), featured, status, publishAt, status, req.session.user.id, req.params.id]
  )
  await writeAudit(req, 'news_updated', 'news_article', req.params.id, { status })
  res.json({ success: true })
}))

app.get('/api/news', asyncRoute(async (_req, res) => {
  const [articles] = await pool.execute(
    "SELECT id, slug, title, category, excerpt, image_url, author_name, featured, published_at FROM news_articles WHERE status = 'published' AND (publish_at IS NULL OR publish_at <= UTC_TIMESTAMP()) ORDER BY published_at DESC LIMIT 50"
  )
  res.json({ success: true, articles })
}))

app.get('/api/jobs', asyncRoute(async (_req, res) => {
  const [jobs] = await pool.execute(
    "SELECT id, title, department, employment_type, location, description, requirements, closes_at FROM job_openings WHERE status = 'published' AND (closes_at IS NULL OR closes_at >= UTC_TIMESTAMP()) ORDER BY published_at DESC"
  )
  res.json({ success: true, jobs })
}))

const privateUploadDir = path.resolve(process.env.PRIVATE_UPLOAD_DIR)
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
      const error = new Error('CV must be a PDF file.')
      error.statusCode = 400
      return callback(error)
    }
    callback(null, true)
  }
})

app.post('/api/jobs/:id/applications', publicLimiter, cvUpload.single('cv'), asyncRoute(async (req, res) => {
  const uploadedPath = req.file?.path
  const removeUpload = () => { if (uploadedPath) fs.unlink(uploadedPath, () => {}) }
  if (req.file) {
    const fileHandle = await fs.promises.open(req.file.path, 'r')
    const fileHeader = Buffer.alloc(5)
    await fileHandle.read(fileHeader, 0, 5, 0)
    await fileHandle.close()
    if (fileHeader.toString('ascii') !== '%PDF-') {
      removeUpload()
      return res.status(400).json({ success: false, message: 'The uploaded file is not a valid PDF.' })
    }
  }
  const name = clean(req.body.name, 180)
  const email = clean(req.body.email, 254).toLowerCase()
  const phone = clean(req.body.phone, 24)
  if (!name || !email || !phone || req.body.consent !== 'true') {
    removeUpload()
    return res.status(400).json({ success: false, message: 'Name, email, phone and consent are required.' })
  }
  const [jobs] = await pool.execute("SELECT id FROM job_openings WHERE id = ? AND status = 'published' AND (closes_at IS NULL OR closes_at >= UTC_TIMESTAMP())", [req.params.id])
  if (!jobs.length) {
    removeUpload()
    return res.status(404).json({ success: false, message: 'This vacancy is no longer accepting applications.' })
  }
  const ref = reference('JALHR')
  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()
    const [application] = await connection.execute(
      `INSERT INTO job_applications
        (reference_code, job_id, applicant_name, email, phone, cover_letter, cv_storage_key, cv_original_name, cv_mime_type, cv_size_bytes, consent_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, UTC_TIMESTAMP())`,
      [ref, req.params.id, name, email, phone, clean(req.body.coverLetter, 2000) || null,
        req.file ? path.basename(req.file.path) : null,
        req.file ? path.basename(req.file.originalname) : null,
        req.file ? req.file.mimetype : null,
        req.file ? req.file.size : null]
    )
    await connection.execute(
      "INSERT INTO job_application_history (application_id, new_status, action_type, action_note) VALUES (?, 'submitted', 'status_change', 'Application received through the careers page.')",
      [application.insertId]
    )
    await connection.commit()
    res.status(201).json({ success: true, reference: ref })
  } catch (error) {
    await connection.rollback()
    removeUpload()
    throw error
  } finally {
    connection.release()
  }
}))

app.post('/api/jobs', requireAuth, allowRoles('super_admin', 'admin', 'hr'), asyncRoute(async (req, res) => {
  const title = clean(req.body.title, 180)
  const department = clean(req.body.department, 120)
  const description = clean(req.body.description, 10000)
  const employmentType = ['full_time','part_time','contract','internship','locum'].includes(req.body.employmentType) ? req.body.employmentType : 'full_time'
  if (!title || !department || !description) return res.status(400).json({ success: false, message: 'Job title, department and description are required.' })
  const status = req.body.status === 'published' ? 'published' : 'draft'
  const [result] = await pool.execute(
    'INSERT INTO job_openings (title, department, employment_type, location, description, requirements, application_instructions, closes_at, status, created_by, published_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, IF(? = \'published\', UTC_TIMESTAMP(), NULL))',
    [title, department, employmentType, clean(req.body.location, 180) || 'Nakuru, Kenya', description, clean(req.body.requirements, 10000) || null, clean(req.body.applicationInstructions, 3000) || null, req.body.closesAt || null, status, req.session.user.id, status]
  )
  await writeAudit(req, 'job_created', 'job_opening', result.insertId, { status })
  res.status(201).json({ success: true, id: result.insertId })
}))

app.get('/api/manage/jobs', requireAuth, allowRoles('super_admin', 'admin', 'hr'), asyncRoute(async (_req, res) => {
  const [jobs] = await pool.execute('SELECT id, title, department, employment_type, location, description, requirements, application_instructions, closes_at, status, created_at, updated_at FROM job_openings ORDER BY updated_at DESC LIMIT 300')
  res.json({ success: true, jobs })
}))

app.patch('/api/jobs/:id', requireAuth, allowRoles('super_admin', 'admin', 'hr'), asyncRoute(async (req, res) => {
  const [rows] = await pool.execute('SELECT * FROM job_openings WHERE id = ?', [req.params.id])
  if (!rows.length) return res.status(404).json({ success: false, message: 'Vacancy not found.' })
  const job = rows[0]
  const val = (key, old, max = 10000) => req.body[key] === undefined ? old : clean(req.body[key], max)
  const title = val('title', job.title, 180)
  const department = val('department', job.department, 120)
  const description = val('description', job.description)
  const employmentType = req.body.employmentType === undefined ? job.employment_type : req.body.employmentType
  const status = ['draft','published','closed','archived'].includes(req.body.status) ? req.body.status : job.status
  if (!['full_time','part_time','contract','internship','locum'].includes(employmentType) || !title || !department || !description) return res.status(400).json({ success: false, message: 'Invalid vacancy details.' })
  await pool.execute(
    "UPDATE job_openings SET title=?, department=?, employment_type=?, location=?, description=?, requirements=?, application_instructions=?, closes_at=?, status=?, published_at=IF(?='published', COALESCE(published_at, UTC_TIMESTAMP()), published_at) WHERE id=?",
    [title, department, employmentType, val('location', job.location, 180), description, val('requirements', job.requirements), val('applicationInstructions', job.application_instructions, 3000), req.body.closesAt === undefined ? job.closes_at : req.body.closesAt || null, status, status, req.params.id]
  )
  await writeAudit(req, 'job_updated', 'job_opening', req.params.id, { status })
  res.json({ success: true })
}))

app.get('/api/hr/applications', requireAuth, allowRoles('super_admin', 'admin', 'hr'), asyncRoute(async (_req, res) => {
  const [applications] = await pool.execute(
    'SELECT a.id, a.reference_code, a.applicant_name, a.email, a.phone, a.status, a.created_at, (a.cv_storage_key IS NOT NULL) AS has_cv, j.title AS job_title, j.department FROM job_applications a JOIN job_openings j ON j.id = a.job_id ORDER BY a.created_at DESC LIMIT 500'
  )
  res.json({ success: true, applications })
}))

app.patch('/api/hr/applications/:id/status', requireAuth, allowRoles('super_admin', 'admin', 'hr'), asyncRoute(async (req, res) => {
  const allowed = ['submitted','under_review','shortlisted','interview_scheduled','interviewed','offered','hired','rejected','withdrawn']
  const status = clean(req.body.status, 40)
  if (!allowed.includes(status)) return res.status(400).json({ success: false, message: 'Invalid application status.' })
  const connection = await pool.getConnection()
  try {
    await connection.beginTransaction()
    const [rows] = await connection.execute('SELECT id, status FROM job_applications WHERE id = ? FOR UPDATE', [req.params.id])
    if (!rows.length) { await connection.rollback(); return res.status(404).json({ success: false, message: 'Application not found.' }) }
    await connection.execute('UPDATE job_applications SET status = ? WHERE id = ?', [status, req.params.id])
    await connection.execute(
      'INSERT INTO job_application_history (application_id, previous_status, new_status, action_type, action_note, performed_by) VALUES (?, ?, ?, \'status_change\', ?, ?)',
      [req.params.id, rows[0].status, status, clean(req.body.note, 2000) || null, req.session.user.id]
    )
    await connection.commit()
    await writeAudit(req, 'job_application_status_changed', 'job_application', req.params.id, { status })
    res.json({ success: true, status })
  } catch (error) {
    await connection.rollback()
    throw error
  } finally { connection.release() }
}))

app.get('/api/hr/applications/:id/cv', requireAuth, allowRoles('super_admin', 'admin', 'hr'), asyncRoute(async (req, res) => {
  const [rows] = await pool.execute('SELECT cv_storage_key, cv_original_name FROM job_applications WHERE id = ?', [req.params.id])
  if (!rows.length || !rows[0].cv_storage_key) return res.status(404).json({ success: false, message: 'No CV was attached to this application.' })
  const filePath = path.join(privateUploadDir, path.basename(rows[0].cv_storage_key))
  if (!fs.existsSync(filePath)) return res.status(404).json({ success: false, message: 'CV file is unavailable.' })
  await writeAudit(req, 'job_cv_viewed', 'job_application', req.params.id)
  res.download(filePath, path.basename(rows[0].cv_original_name))
}))

app.use((error, _req, res, _next) => {
  console.error(error)
  const status = error.statusCode || (error instanceof multer.MulterError ? 400 : 500)
  res.status(status).json({ success: false, message: status === 400 ? error.message : 'The request could not be completed.' })
})

app.listen(port, () => console.log(`Jalaram operations API listening on port ${port}`))
