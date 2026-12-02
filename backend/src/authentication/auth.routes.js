import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import * as c from './auth.controller.js'
import { requireAuth } from './auth.middleware.js'
import { validate } from './validate.js'
import {
  changePasswordSchema, forgotSchema, loginSchema, registerSchema, resetSchema,
} from './auth.validation.js'

const limiter = (limit, windowMinutes, message) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: true,
    legacyHeaders: false,
    message: { message },
  })

const authLimiter = limiter(20, 15, 'Too many attempts. Please try again later.')
const forgotLimiter = limiter(5, 60, 'Too many reset requests. Please try again later.')

// Express 4 does not catch rejected promises by itself
const h = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

const router = Router()
router.post('/register', authLimiter, validate(registerSchema), h(c.register))
router.post('/login', authLimiter, validate(loginSchema), h(c.login))
router.post('/logout', c.logout)
router.get('/me', requireAuth, h(c.me))
router.post('/forgot-password', forgotLimiter, validate(forgotSchema), h(c.forgotPassword))
router.post('/reset-password', authLimiter, validate(resetSchema), h(c.resetPassword))
router.post('/change-password', requireAuth, validate(changePasswordSchema), h(c.changePassword))

export default router
