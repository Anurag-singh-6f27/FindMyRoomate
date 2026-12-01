import { z } from 'zod'

const email = z.string().trim().toLowerCase().email('Enter a valid email address').max(254)

// bcrypt only reads the first 72 BYTES, so longer passwords would be silently truncated.
const password = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .refine((v) => Buffer.byteLength(v, 'utf8') <= 72, 'Password is too long (max 72 characters)')
  .refine((v) => /[A-Za-z]/.test(v) && /\d/.test(v), 'Password must include at least one letter and one number')

export const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Enter your full name').max(80),
  email,
  phone: z.string().trim().regex(/^\+?[0-9][0-9\s-]{7,17}$/, 'Enter a valid phone number'),
  city: z.string().trim().min(2, 'Choose a city').max(60),
  role: z.enum(['seeker', 'poster']).default('seeker'), // 'admin' can never be self-assigned
  password,
})

export const loginSchema = z.object({
  email,
  password: z.string().min(1, 'Enter your password').max(200),
})

export const forgotSchema = z.object({ email })

export const resetSchema = z.object({
  token: z.string().regex(/^[a-f0-9]{64}$/, 'This reset link is invalid'),
  password,
})

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Enter your current password').max(200),
  newPassword: password,
})
