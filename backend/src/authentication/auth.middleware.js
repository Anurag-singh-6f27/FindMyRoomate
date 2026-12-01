import { AppError } from './AppError.js'
import { COOKIE_NAME, verifySession } from './tokens.js'
import { findUserById } from './auth.service.js'

export async function requireAuth(req, _res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME]
    if (!token) throw new AppError(401, 'Please sign in.')

    let payload
    try {
      payload = verifySession(token)
    } catch {
      throw new AppError(401, 'Your session has expired. Please sign in again.')
    }

    const user = await findUserById(payload.sub)
    // token_version mismatch = password was changed/reset after this token was issued
    if (!user || user.token_version !== payload.tv) throw new AppError(401, 'Please sign in again.')

    req.user = user
    next()
  } catch (err) {
    next(err)
  }
}

export const requireRole =
  (...roles) =>
  (req, _res, next) =>
    roles.includes(req.user?.role) ? next() : next(new AppError(403, 'You do not have access to this.'))
