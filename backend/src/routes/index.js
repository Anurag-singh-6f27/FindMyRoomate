import { Router } from 'express'
import { authRouter } from '../authentication/index.js'
import { photoRouter, questionnaireRouter } from '../questionnaire/index.js'

const router = Router()
router.get('/health', (_req, res) => res.json({ ok: true }))
router.use('/auth', authRouter)
router.use('/questionnaire', questionnaireRouter)
router.use('/profile/photo', photoRouter)

// Future routers (they can import { requireAuth } from '../authentication/index.js'):
// router.use('/profiles', requireAuth, profilesRouter)

export default router
