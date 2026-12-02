import { pool, query } from '../config/db.js'
import { AppError } from '../authentication/AppError.js'
import { cleanAnswer, computeStatus, isVisible, resolveQuestions, toClientQuestion } from './logic.js'

const hasPhotoFor = async (userId) =>
  (await query('select 1 from public.profile_photos where user_id = $1', [userId])).rowCount > 0

export async function getAnswers(userId) {
  const { rows } = await query('select answers from public.questionnaire_answers where user_id = $1', [userId])
  return rows[0]?.answers || {}
}

export async function getOnboardingStatus(user) {
  if (user.role !== 'seeker') return computeStatus(user, {})
  const [answers, hasPhoto] = await Promise.all([getAnswers(user.id), hasPhotoFor(user.id)])
  return computeStatus(user, answers, hasPhoto)
}

export async function getQuestionnaire(user) {
  const [answers, status] = await Promise.all([getAnswers(user.id), getOnboardingStatus(user)])
  return { questions: resolveQuestions(user).map(toClientQuestion), answers, status }
}

// Saves any subset of answers (autosave per question). Merges with what is already stored.
export async function saveAnswers(user, incoming) {
  const questions = resolveQuestions(user)
  const byId = new Map(questions.map((q) => [q.id, q]))

  for (const id of Object.keys(incoming)) {
    if (!byId.has(id)) throw new AppError(400, `Unknown question “${id}”.`)
  }

  const client = await pool.connect()
  let merged
  try {
    await client.query('begin')
    await client.query(
      `insert into public.questionnaire_answers (user_id) values ($1) on conflict (user_id) do nothing`, [user.id])
    const { rows } = await client.query(
      'select answers from public.questionnaire_answers where user_id = $1 for update', [user.id])
    merged = { ...rows[0].answers }

    for (const [id, value] of Object.entries(incoming)) merged[id] = cleanAnswer(byId.get(id), value)

    // Drop answers to questions that are no longer shown (e.g. they switched student → professional)
    for (const q of questions) if (!isVisible(q, merged)) delete merged[q.id]

    await client.query(
      'update public.questionnaire_answers set answers = $2, updated_at = now() where user_id = $1',
      [user.id, JSON.stringify(merged)])
    await client.query('commit')
  } catch (err) {
    await client.query('rollback').catch(() => {})
    throw err
  } finally {
    client.release()
  }
  return { answers: merged, status: computeStatus(user, merged, await hasPhotoFor(user.id)) }
}
