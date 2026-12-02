import { Router } from 'express'
import { query } from '../config/db.js'
import { AppError } from '../authentication/AppError.js'
import { requireAuth } from '../authentication/auth.middleware.js'

const MAX_BYTES = 400 * 1024 // the browser shrinks photos to ~480px before upload
const DATA_URL = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/]+={0,2})$/

// Never trust the declared type: check the file's real first bytes.
const looksLike = (mime, buf) =>
  (mime === 'image/jpeg' && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) ||
  (mime === 'image/png' && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) ||
  (mime === 'image/webp' && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP')

const h = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
const router = Router()

// Only the owner can fetch their photo for now. Open this up (with the user's visibility
// settings) when the discovery feed starts showing other people's photos.
router.get('/', requireAuth, h(async (req, res) => {
  const { rows } = await query('select mime, data from public.profile_photos where user_id = $1', [req.user.id])
  if (!rows[0]) throw new AppError(404, 'No photo')
  res.set({ 'Content-Type': rows[0].mime, 'Cache-Control': 'private, no-cache', 'X-Content-Type-Options': 'nosniff' })
  res.send(rows[0].data)
}))

router.put('/', requireAuth, h(async (req, res) => {
  const match = DATA_URL.exec(req.body?.image || '')
  if (!match) throw new AppError(400, 'Please upload a JPG, PNG or WebP image.')
  const buf = Buffer.from(match[2], 'base64')
  if (buf.length > MAX_BYTES) throw new AppError(413, 'That image is too large. Please choose a smaller one.')
  if (!looksLike(match[1], buf)) throw new AppError(400, 'That file is not a valid image.')
  await query(
    `insert into public.profile_photos (user_id, mime, data) values ($1, $2, $3)
     on conflict (user_id) do update set mime = $2, data = $3, updated_at = now()`,
    [req.user.id, match[1], buf])
  res.json({ message: 'Photo saved' })
}))

router.delete('/', requireAuth, h(async (req, res) => {
  await query('delete from public.profile_photos where user_id = $1', [req.user.id])
  res.json({ message: 'Photo removed' })
}))

export default router
