const mysql = require('mysql2/promise')
const bcrypt = require('bcryptjs')

async function main() {
  const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD, INITIAL_STAFF_NAME, INITIAL_STAFF_EMAIL, INITIAL_STAFF_PASSWORD, INITIAL_STAFF_ROLE } = process.env
  const missing = ['DB_HOST','DB_NAME','DB_USER','DB_PASSWORD','INITIAL_STAFF_NAME','INITIAL_STAFF_EMAIL','INITIAL_STAFF_PASSWORD'].filter((key) => !process.env[key])
  if (missing.length) throw new Error(`Missing environment variables: ${missing.join(', ')}`)
  if (INITIAL_STAFF_PASSWORD.length < 14) throw new Error('Initial password must be at least 14 characters.')
  const allowedRoles = ['super_admin','admin','reception','department_staff','hr','editor']
  const role = INITIAL_STAFF_ROLE || 'super_admin'
  if (!allowedRoles.includes(role)) throw new Error('Invalid staff role.')
  const db = await mysql.createConnection({
    host: DB_HOST, port: Number(DB_PORT || 3306), database: DB_NAME,
    user: DB_USER, password: DB_PASSWORD, charset: 'utf8mb4'
  })
  try {
    const [existing] = await db.execute('SELECT id FROM staff_users WHERE email = ? LIMIT 1', [INITIAL_STAFF_EMAIL.toLowerCase()])
    if (existing.length) throw new Error('A staff account with this email already exists; no changes were made.')
    const hash = await bcrypt.hash(INITIAL_STAFF_PASSWORD, 12)
    await db.execute(
      'INSERT INTO staff_users (full_name, email, password_hash, role) VALUES (?, ?, ?, ?)',
      [INITIAL_STAFF_NAME.trim(), INITIAL_STAFF_EMAIL.trim().toLowerCase(), hash, role]
    )
    process.stdout.write('Staff account created. Remove INITIAL_STAFF_PASSWORD from the environment now.\n')
  } finally {
    await db.end()
  }
}

main().catch((error) => {
  process.stderr.write(`${error.message}\n`)
  process.exitCode = 1
})
