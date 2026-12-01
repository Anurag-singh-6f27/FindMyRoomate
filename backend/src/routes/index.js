import { Router } from 'express'
import { authRouter } from '../authentication/index.js'

const router = Router()
router.get('/health', (_req, res) => res.json({ ok: true }))
router.use('/auth', authRouter)

// Future routers (they can import { requireAuth } from '../authentication/index.js'):
// router.use('/profiles', requireAuth, profilesRouter)

export default router
