import crypto from 'node:crypto'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export const COOKIE_NAME = 'sf_session'
const maxAgeMs = env.sessionDays * 24 * 60 * 60 * 1000

export const signSession = (user) =>
  jwt.sign({ sub: user.id, tv: user.token_version }, env.jwtSecret, {
    expiresIn: `${env.sessionDays}d`,
    algorithm: 'HS256',
  })

export const verifySession = (token) => jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'] })

const cookieOptions = () => ({
  httpOnly: true, // JavaScript on the page can never read this cookie (blocks token theft via XSS)
  secure: env.isProd || env.cookieSameSite === 'none',
  sameSite: env.cookieSameSite,
  path: '/',
})

export const setSessionCookie = (res, token) =>
  res.cookie(COOKIE_NAME, token, { ...cookieOptions(), maxAge: maxAgeMs })

export const clearSessionCookie = (res) => res.clearCookie(COOKIE_NAME, cookieOptions())

// Reset tokens: the raw value goes in the email, only its SHA-256 is stored in the DB.
export const sha256 = (value) => crypto.createHash('sha256').update(value).digest('hex')
export const generateResetToken = () => {
  const raw = crypto.randomBytes(32).toString('hex')
  return { raw, hash: sha256(raw) }
}
