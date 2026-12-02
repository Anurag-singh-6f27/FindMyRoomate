import { Router } from 'express'
import { z } from 'zod'
import { requireAuth } from '../authentication/auth.middleware.js'
import { validate } from '../authentication/validate.js'
import * as service from './questionnaire.service.js'

const h = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
const saveSchema = z.object({ answers: z.record(z.string(), z.any()).refine((a) => Object.keys(a).length > 0 && Object.keys(a).length <= 40, 'No answers sent') })

const router = Router()
router.use(requireAuth)
router.get('/', h(async (req, res) => res.json(await service.getQuestionnaire(req.user))))
router.get('/status', h(async (req, res) => res.json({ status: await service.getOnboardingStatus(req.user) })))
router.put('/answers', validate(saveSchema), h(async (req, res) => res.json(await service.saveAnswers(req.user, req.body.answers))))

export default router
