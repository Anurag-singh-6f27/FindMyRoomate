import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pool } from '../src/config/db.js'

const here = path.dirname(fileURLToPath(import.meta.url))
const sql = fs.readFileSync(path.join(here, '../sql/schema.sql'), 'utf8')

try {
  await pool.query(sql)
  console.log('✅ Database tables are ready (app_users, password_reset_tokens).')
} catch (err) {
  console.error('❌ Could not initialise database:', err.message)
  process.exitCode = 1
} finally {
  await pool.end()
}
