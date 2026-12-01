import { pool, query } from '../config/db.js'
import { env } from '../config/env.js'
import { AppError } from './AppError.js'
import { DUMMY_HASH, hashPassword, verifyPassword } from './password.js'
import { generateResetToken, sha256 } from './tokens.js'
import { sendPasswordResetEmail } from './mailer.js'

const MAX_FAILED_ATTEMPTS = 5
const LOCK_MINUTES = 15
const RESET_TOKEN_MINUTES = 30

export const toPublicUser = (u) => ({
  id: u.id,
  email: u.email,
  fullName: u.full_name,
  phone: u.phone,
  city: u.city,
  role: u.role,
  createdAt: u.created_at,
})

export async function findUserById(id) {
  const { rows } = await query('select * from public.app_users where id = $1', [id])
  return rows[0] || null
}

export async function registerUser({ fullName, email, phone, city, role, password }) {
  const passwordHash = await hashPassword(password)
  try {
    const { rows } = await query(
      `insert into public.app_users (email, full_name, phone, city, role, password_hash)
       values ($1, $2, $3, $4, $5, $6) returning *`,
      [email, fullName, phone, city, role, passwordHash],
    )
    return rows[0]
  } catch (err) {
    if (err.code === '23505') throw new AppError(409, 'An account with this email already exists.')
    throw err
  }
}

export async function loginUser({ email, password }) {
  const { rows } = await query('select * from public.app_users where lower(email) = $1', [email])
  const user = rows[0]

  if (user?.locked_until && new Date(user.locked_until) > new Date()) {
    throw new AppError(429, 'Too many failed attempts. Please try again in a few minutes.')
  }

  // Always run bcrypt, even for unknown emails (see DUMMY_HASH)
  const ok = await verifyPassword(password, user?.password_hash ?? DUMMY_HASH)

  if (!user || !ok) {
    if (user) {
      await query(
        `update public.app_users
           set failed_login_attempts = failed_login_attempts + 1,
               locked_until = case when failed_login_attempts + 1 >= $2
                                   then now() + make_interval(mins => $3) else locked_until end
         where id = $1`,
        [user.id, MAX_FAILED_ATTEMPTS, LOCK_MINUTES],
      )
    }
    throw new AppError(401, 'Incorrect email or password.')
  }

  const { rows: updated } = await query(
    `update public.app_users
        set failed_login_attempts = 0, locked_until = null, last_login_at = now()
      where id = $1 returning *`,
    [user.id],
  )
  return updated[0]
}

export async function requestPasswordReset(email) {
  const { rows } = await query('select * from public.app_users where lower(email) = $1', [email])
  const user = rows[0]
  if (!user) return // say nothing: the caller always shows the same message

  const { raw, hash } = generateResetToken()
  await query('delete from public.password_reset_tokens where user_id = $1 and used_at is null', [user.id])
  await query(
    `insert into public.password_reset_tokens (user_id, token_hash, expires_at)
     values ($1, $2, now() + make_interval(mins => $3))`,
    [user.id, hash, RESET_TOKEN_MINUTES],
  )
  const link = `${env.frontendUrl}/reset-password?token=${raw}`
  try {
    await sendPasswordResetEmail(user.email, user.full_name, link)
  } catch (err) {
    console.error('Failed to send reset email:', err.message) // don't reveal to the client
  }
}

export async function resetPassword({ token, password }) {
  const passwordHash = await hashPassword(password)
  const client = await pool.connect()
  try {
    await client.query('begin')
    const { rows } = await client.query(
      `select id, user_id from public.password_reset_tokens
        where token_hash = $1 and used_at is null and expires_at > now()
        for update`,
      [sha256(token)],
    )
    if (!rows[0]) {
      await client.query('rollback')
      throw new AppError(400, 'This reset link is invalid or has expired. Please request a new one.')
    }
    await client.query(
      `update public.app_users
          set password_hash = $2, token_version = token_version + 1,
              failed_login_attempts = 0, locked_until = null
        where id = $1`,
      [rows[0].user_id, passwordHash],
    )
    await client.query('delete from public.password_reset_tokens where user_id = $1', [rows[0].user_id])
    await client.query('commit')
  } catch (err) {
    await client.query('rollback').catch(() => {})
    throw err
  } finally {
    client.release()
  }
}

export async function changePassword(userId, { currentPassword, newPassword }) {
  const user = await findUserById(userId)
  if (!user || !(await verifyPassword(currentPassword, user.password_hash))) {
    throw new AppError(400, 'Your current password is incorrect.')
  }
  const passwordHash = await hashPassword(newPassword)
  const { rows } = await query(
    `update public.app_users set password_hash = $2, token_version = token_version + 1
      where id = $1 returning *`,
    [userId, passwordHash],
  )
  return rows[0] // caller issues a fresh cookie; all other sessions are now invalid
}
