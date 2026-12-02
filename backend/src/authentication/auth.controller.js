import * as service from './auth.service.js'
import { getOnboardingStatus } from '../questionnaire/questionnaire.service.js'
import { clearSessionCookie, setSessionCookie, signSession } from './tokens.js'

// the browser needs to know right away which profile questions are still unanswered
const publicUser = async (u) => ({ ...service.toPublicUser(u), onboarding: await getOnboardingStatus(u) })

const startSession = (res, user) => setSessionCookie(res, signSession(user))

export async function register(req, res) {
  const user = await service.registerUser(req.body)
  startSession(res, user)
  res.status(201).json({ user: await publicUser(user) })
}

export async function login(req, res) {
  const user = await service.loginUser(req.body)
  startSession(res, user)
  res.json({ user: await publicUser(user) })
}

export function logout(_req, res) {
  clearSessionCookie(res)
  res.json({ message: 'Logged out' })
}

export async function me(req, res) {
  res.json({ user: await publicUser(req.user) })
}

export async function forgotPassword(req, res) {
  await service.requestPasswordReset(req.body.email)
  // Same answer whether or not the email exists
  res.json({ message: 'If that email is registered, a reset link is on its way.' })
}

export async function resetPassword(req, res) {
  await service.resetPassword(req.body)
  res.json({ message: 'Password updated. You can now sign in.' })
}

export async function changePassword(req, res) {
  const user = await service.changePassword(req.user.id, req.body)
  startSession(res, user)
  res.json({ message: 'Password changed.' })
}
