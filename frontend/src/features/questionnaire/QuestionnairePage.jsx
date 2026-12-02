import { useEffect, useId, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { toast } from 'sonner'
import Brand from '../../components/Brand'
import { useAuth } from '../../context/AuthContext'
import { questionnaireService } from '../../services/questionnaireService'
import { getErrorMessage } from '../../services/api'
import QuestionField from './QuestionField'
import './Questionnaire.css'

// stage1 = right after sign-up (required) · groupA = required before the match feed · groupB = optional
const COPY = {
  stage1: { title: 'Let’s set up your profile', sub: 'A few quick questions so we can show you the right people and places.', done: '/dashboard' },
  groupA: { title: 'Almost there. Tell us about daily life', sub: 'These decide how well you’ll get along, so they carry the most weight in your matches. Required to see your match feed.', done: '/flatmates' },
  groupB: { title: 'Deepen your profile', sub: 'Optional, but profiles with more answers get noticeably better matches.', done: '/dashboard' },
}

const isVisible = (q, answers) => !q.showIf || (typeof answers[q.showIf.id] === 'string' && q.showIf.in.includes(answers[q.showIf.id]))

// light client-side check ("did they fill it in?"); the server does the real validation
function isFilled(q, v, hasPhoto) {
  if (v === undefined || v === null) return q.id === 'profile' && hasPhoto
  if (q.type === 'multi') return v.length > 0
  if (q.type === 'text' || q.type === 'longtext') return v.trim() !== ''
  if (q.type === 'compound') {
    if (q.id === 'profile') return hasPhoto || !!v.bio?.trim()
    return q.parts.filter(p => !p.optional && p.type !== 'photo').every(p => v[p.key] !== undefined && v[p.key] !== '')
  }
  return true
}

export default function QuestionnairePage({ stage }) {
  const navigate = useNavigate()
  const location = useLocation()
  const titleId = useId()
  const { user, signOut, setOnboarding } = useAuth()
  const copy = COPY[stage]

  const [data, setData] = useState(null)        // { questions, answers, status }
  const [loadError, setLoadError] = useState('')
  const [step, setStep] = useState(0)
  const [drafts, setDrafts] = useState({})       // unsaved edits, keyed by question id so one question's value can never leak into another
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const hasPhoto = !!user?.onboarding?.hasPhoto
  const visible = data ? data.questions.filter(q => q.stage === stage && isVisible(q, data.answers)) : []
  const current = visible[step]
  const required = stage !== 'groupB'
  const draft = current ? (current.id in drafts ? drafts[current.id] : data.answers[current.id]) : undefined
  const setDraft = v => setDrafts(d => ({ ...d, [current.id]: v }))

  const load = () => {
    setLoadError('')
    questionnaireService.get().then(d => {
      setData(d); setOnboarding(d.status)
      const vis = d.questions.filter(q => q.stage === stage && isVisible(q, d.answers))
      const firstOpen = vis.findIndex(q => !isFilled(q, d.answers[q.id], d.status.hasPhoto))
      setStep(firstOpen === -1 ? 0 : firstOpen) // resume where they left off
    }).catch(err => setLoadError(getErrorMessage(err)))
  }
  useEffect(load, [stage]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setError('') }, [current?.id])

  if (data && !data.status.required) return <Navigate to="/dashboard" replace>{null}</Navigate>
  if (data && stage !== 'stage1' && !data.status.stage1.done) return <Navigate to="/onboarding" replace />

  const finish = () => {
    toast.success(stage === 'stage1' ? 'Profile basics saved' : stage === 'groupA' ? 'You’re all set. Here are your matches' : 'Profile updated')
    navigate(stage === 'groupA' ? location.state?.from?.pathname || copy.done : copy.done, { replace: true })
  }

  const advance = async ({ skip = false } = {}) => {
    const filled = isFilled(current, draft, hasPhoto)
    if (!skip && required && !filled) return setError('Please answer this question to continue.')
    setSaving(true); setError('')
    try {
      let answers = data.answers
      if (!skip && draft !== undefined && filled) {
        const res = await questionnaireService.save({ [current.id]: draft })
        answers = res.answers
        setData(d => ({ ...d, answers: res.answers, status: res.status }))
        setDrafts(d => { const { [current.id]: _saved, ...rest } = d; return rest })
        setOnboarding(res.status)
      }
      const nextVisible = data.questions.filter(q => q.stage === stage && isVisible(q, answers))
      if (step >= nextVisible.length - 1) finish()
      else setStep(step + 1)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally { setSaving(false) }
  }

  const logout = async () => { await signOut(); navigate('/login') }

  return (
    <div className="qn-page">
      <header className="qn-top">
        <Brand />
        {stage === 'stage1'
          ? <button type="button" className="qn-link" onClick={logout}>Sign out</button>
          : <Link className="qn-link" to="/dashboard" aria-label="Save and exit"><X size={16} /> Save &amp; exit</Link>}
      </header>

      <main className="qn-main">
        <div className="qn-card">
          <div className="qn-intro">
            <h1>{copy.title}</h1>
            <p>{copy.sub}</p>
          </div>

          {loadError && (
            <div className="qn-question" role="alert">
              <p className="qn-error">{loadError}</p>
              <button type="button" className="btn btn-primary" onClick={load}>Try again</button>
            </div>
          )}
          {!data && !loadError && <div className="qn-question qn-skeleton" aria-busy="true">Loading your questions…</div>}

          {current && (
            <form className="qn-question" key={current.id} onSubmit={e => { e.preventDefault(); advance() }} noValidate>
              <div className="qn-progress" role="progressbar" aria-valuemin={1} aria-valuemax={visible.length} aria-valuenow={step + 1}
                aria-label={`Question ${step + 1} of ${visible.length}`}>
                <span style={{ width: `${((step + 1) / visible.length) * 100}%` }} />
              </div>
              <p className="qn-step">Question {step + 1} of {visible.length}{!required && ' · optional'}</p>

              <h2 id={titleId} className="qn-title" tabIndex={-1}>{current.label}</h2>
              {current.help && <p className="qn-help">{current.help}</p>}

              <QuestionField question={current} value={draft} onChange={v => { setDraft(v); setError('') }} titleId={titleId} />

              {error && <p role="alert" className="qn-error">{error}</p>}

              <div className="qn-actions">
                <button type="button" className="btn btn-secondary" disabled={step === 0 || saving} onClick={() => setStep(step - 1)}>
                  <ArrowLeft size={16} /> Back
                </button>
                <div className="qn-actions-right">
                  {!required && <button type="button" className="qn-link" disabled={saving} onClick={() => advance({ skip: true })}>Skip</button>}
                  <button className="btn btn-primary" disabled={saving}>
                    {saving ? 'Saving…' : step === visible.length - 1 ? 'Finish' : 'Continue'} {!saving && step < visible.length - 1 && <ArrowRight size={16} />}
                  </button>
                </div>
              </div>
            </form>
          )}
          {data && <p className="qn-footnote">Your answers save automatically. You can come back and edit them any time.</p>}
        </div>
      </main>
    </div>
  )
}
