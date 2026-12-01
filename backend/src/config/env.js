import 'dotenv/config'

const required = ['DB_HOST', 'DB_USER', 'DB_PASSWORD', 'JWT_SECRET']
const missing = required.filter((k) => !process.env[k])
if (missing.length) {
  console.error(`\n❌ Missing values in backend/.env: ${missing.join(', ')}\n`)
  process.exit(1)
}
if (process.env.JWT_SECRET.length < 32) {
  console.error('\n❌ JWT_SECRET must be at least 32 characters long.\n')
  process.exit(1)
}

export const env = {
  nodeEnv: process.env.NODE_ENV || 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT) || 5000,
  frontendUrl: (process.env.FRONTEND_URL || 'http://localhost:5173').replace(/\/$/, ''),
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 5432,
    database: process.env.DB_NAME || 'postgres',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    ssl: process.env.DB_SSL === 'false' ? false : { rejectUnauthorized: false }, // Supabase needs TLS
  },
  jwtSecret: process.env.JWT_SECRET,
  sessionDays: Number(process.env.SESSION_DAYS) || 7,
  bcryptRounds: Number(process.env.BCRYPT_ROUNDS) || 12,
  cookieSameSite: process.env.COOKIE_SAMESITE || 'lax',
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.MAIL_FROM || 'Smart Flatmate <no-reply@localhost>',
  },
}
