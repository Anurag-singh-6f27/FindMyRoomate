import { AppError } from '../authentication/AppError.js'
import { getOnboardingStatus } from './questionnaire.service.js'

export { default as questionnaireRouter } from './questionnaire.routes.js'
export { default as photoRouter } from './photo.js'
export { getOnboardingStatus }

// Use on any API route that must only work once the profile questions are answered, e.g.
//   router.use('/matches', requireAuth, requireOnboarding('groupA'), matchesRouter)
// (The React app also redirects, but this is the check that can't be bypassed.)
export const requireOnboarding = (stage = 'groupA') => async (req, _res, next) => {
  try {
    const s = await getOnboardingStatus(req.user)
    const ok = !s.required || (stage === 'stage1' ? s.stage1.done : s.stage1.done && s.groupA.done)
    next(ok ? undefined : new AppError(403, 'Please finish your profile questions first.'))
  } catch (err) { next(err) }
}
