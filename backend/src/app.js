import express from 'express'
import helmet from 'helmet'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { ZodError } from 'zod'
import { env } from './config/env.js'
import { AppError } from './authentication/AppError.js'
import routes from './routes/index.js'

const app = express()
if (env.isProd) app.set('trust proxy', 1) // correct client IPs behind a proxy (needed for rate limiting)

app.use(helmet())
app.use(cors({ origin: env.frontendUrl, credentials: true }))
app.use(express.json({ limit: '50kb' }))
app.use(cookieParser())

app.use('/api', routes)
app.use((_req, res) => res.status(404).json({ message: 'Not found' }))

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err instanceof ZodError) {
    const fieldErrors = {}
    for (const issue of err.issues) fieldErrors[issue.path.join('.') || 'form'] ??= issue.message
    return res.status(400).json({ message: Object.values(fieldErrors)[0], fieldErrors })
  }
  if (err instanceof AppError) return res.status(err.status).json({ message: err.message })
  if (err.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON' })
  console.error(err)
  res.status(500).json({ message: 'Something went wrong. Please try again.' })
})

export default app
