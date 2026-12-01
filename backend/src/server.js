import { env } from './config/env.js'
import { pool } from './config/db.js'
import app from './app.js'

try {
  await pool.query('select 1')
  console.log('✅ Connected to Supabase Postgres')
} catch (err) {
  console.error('❌ Cannot connect to the database:', err.message)
  console.error('   Check DB_HOST / DB_USER / DB_PASSWORD in backend/.env (use the Session pooler details).')
  process.exit(1)
}

app.listen(env.port, () => console.log(`🚀 API running at http://localhost:${env.port}/api`))
