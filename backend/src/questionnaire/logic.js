import { AppError } from '../authentication/AppError.js'
import { AREAS_BY_CITY, QUESTIONS } from './questions.js'

export const STAGES = ['stage1', 'groupA', 'groupB']

// ---- resolve questions for a user (fills {city}, picks area options or a text fallback) ----
export function resolveQuestions(user) {
  const city = user?.city || 'your city'
  const areas = AREAS_BY_CITY[user?.city]
  return QUESTIONS.map((q) => {
    const r = { ...q, label: q.label.replace('{city}', city) }
    if (q.optionsFrom === 'areas') {
      if (areas) r.options = areas.map((a) => ({ value: a, label: a }))
      else { // no area list for this city yet: let them type it
        r.type = 'text'
        r.maxLength = 200
        r.placeholder = 'e.g. Koregaon Park, Viman Nagar'
        r.help = 'We don’t have a locality list for your city yet. Type the areas you prefer, separated by commas.'
      }
    }
    if (q.type === 'compound') {
      r.parts = q.parts.map((p) => (p.suggestAreas ? { ...p, suggestions: areas || [] } : p))
    }
    return r
  })
}

// What the browser receives: no internal matching notes
export const toClientQuestion = ({ used, weight, optionsFrom, ...q }) => q

export const isVisible = (q, answers) => {
  if (!q.showIf) return true
  const v = answers[q.showIf.id]
  return typeof v === 'string' && q.showIf.in.includes(v)
}

// ---- validation: returns the cleaned value, or throws AppError(400) ----
const bad = (q, msg) => new AppError(400, `Question ${q.num}: ${msg}`)
const today = () => new Date().toISOString().slice(0, 10)
const validDate = (s) => {
  if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false
  const d = new Date(`${s}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s
}

function cleanPart(q, part, value) {
  const label = part.label || part.key
  switch (part.type) {
    case 'single':
      if (typeof value !== 'string' || !part.options.some((o) => o.value === value)) throw bad(q, `choose an option for “${label}”.`)
      return value
    case 'number': {
      const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value
      if (!Number.isInteger(n) || n < part.min || n > part.max) throw bad(q, `“${label}” must be a whole number between ${part.min} and ${part.max}.`)
      return n
    }
    case 'date': {
      if (!validDate(value)) throw bad(q, `enter a valid date for “${label}”.`)
      const limit = new Date(); limit.setUTCDate(limit.getUTCDate() + 730)
      const yesterday = new Date(); yesterday.setUTCDate(yesterday.getUTCDate() - 1)
      if (value < yesterday.toISOString().slice(0, 10) || value > limit.toISOString().slice(0, 10))
        throw bad(q, `“${label}” must be a date within the next two years.`)
      return value
    }
    case 'text':
    case 'longtext': {
      if (typeof value !== 'string') throw bad(q, `enter text for “${label}”.`)
      const v = value.trim()
      if (v.length > (part.maxLength || 100)) throw bad(q, `“${label}” is too long.`)
      return v
    }
    default:
      throw bad(q, 'unsupported field.')
  }
}

export function cleanAnswer(q, value) {
  switch (q.type) {
    case 'single':
      if (typeof value !== 'string' || !q.options.some((o) => o.value === value)) throw bad(q, 'please choose one of the options.')
      return value
    case 'multi': {
      if (!Array.isArray(value)) throw bad(q, 'please choose from the options.')
      const allowed = new Set(q.options.map((o) => o.value))
      const clean = [...new Set(value)]
      if (clean.some((v) => typeof v !== 'string' || !allowed.has(v))) throw bad(q, 'one of the choices is not valid.')
      if (q.required && clean.length < 1) throw bad(q, 'choose at least one option.')
      return clean
    }
    case 'text':
    case 'longtext': {
      if (typeof value !== 'string') throw bad(q, 'please enter some text.')
      const v = value.trim()
      if (v.length > (q.maxLength || 200)) throw bad(q, 'that answer is too long.')
      if (q.required && !v) throw bad(q, 'this question is required.')
      return v
    }
    case 'compound': {
      if (!value || typeof value !== 'object' || Array.isArray(value)) throw bad(q, 'please fill in this question.')
      const out = {}
      for (const part of q.parts) {
        if (part.type === 'photo') continue // uploaded through its own endpoint
        const v = value[part.key]
        const empty = v === undefined || v === null || v === ''
        if (empty) {
          if (part.optional) continue
          throw bad(q, `please fill in “${part.label}”.`)
        }
        out[part.key] = cleanPart(q, part, v)
      }
      if (q.check === 'rangeOrdered' && out.min > out.max) throw bad(q, 'the minimum can’t be higher than the maximum.')
      if (q.check === 'dateOrdered' && out.earliest > out.latest) throw bad(q, 'the earliest date can’t be after the latest date.')
      return out
    }
    default:
      throw bad(q, 'unsupported question type.')
  }
}

// An answer counts only if it is present AND still valid
export function isAnswered(q, value, hasPhoto = false) {
  if (value === undefined || value === null) return q.id === 'profile' ? hasPhoto : false
  try {
    const clean = cleanAnswer(q, value)
    if (q.type === 'multi') return clean.length > 0
    if (q.type === 'text' || q.type === 'longtext') return clean !== ''
    if (q.id === 'profile') return hasPhoto || !!clean.bio
    return true
  } catch {
    return false
  }
}

export function computeStatus(user, answers, hasPhoto = false) {
  if (user.role !== 'seeker') { // owners, brokers and admins don't fill the flatmate questionnaire
    const done = { answered: 0, total: 0, done: true }
    return { required: false, stage1: done, groupA: done, groupB: done, next: null, hasPhoto }
  }
  const visible = resolveQuestions(user).filter((q) => isVisible(q, answers))
  const status = { required: true, hasPhoto }
  for (const stage of STAGES) {
    const inStage = visible.filter((q) => q.stage === stage)
    const answered = inStage.filter((q) => isAnswered(q, answers[q.id], hasPhoto)).length
    status[stage] = { answered, total: inStage.length, done: answered === inStage.length }
  }
  status.next = !status.stage1.done ? 'stage1' : !status.groupA.done ? 'groupA' : null
  return status
}
