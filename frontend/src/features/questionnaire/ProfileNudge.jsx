import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import './Questionnaire.css'

// Shown on the dashboard until the required questions are done, then as a softer "deepen your profile" strip.
export default function ProfileNudge() {
  const { user } = useAuth()
  const ob = user?.onboarding
  if (!ob?.required || !ob.stage1.done) return null

  const required = !ob.groupA.done
  const part = required ? ob.groupA : ob.groupB
  if (!required && part.answered >= part.total) return null

  const pct = part.total ? Math.round((part.answered / part.total) * 100) : 0
  const R = 34, C = 2 * Math.PI * R

  return (
    <section className={`qn-nudge ${required ? 'is-required' : ''}`} aria-label="Complete your profile">
      <div className="qn-ring" role="img" aria-label={`${pct} percent complete`}>
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r={R} className="qn-ring-track" />
          <circle cx="40" cy="40" r={R} className="qn-ring-value" strokeDasharray={C} strokeDashoffset={C * (1 - Math.max(pct, 4) / 100)} />
        </svg>
        <span>{pct}%</span>
      </div>
      <div className="qn-nudge-copy">
        <strong>{required ? 'Complete your flatmate profile' : 'Deepen your flatmate profile'}</strong>
        <p>{required ? 'Better profiles get better matches! Required to see your matches.' : 'Optional, and it only takes a few minutes.'}</p>
      </div>
      <div className="qn-nudge-progress">
        <div className="qn-bar"><span style={{ width: `${(part.answered / (part.total || 1)) * 100}%` }} /></div>
        <small>{part.answered} / {part.total} completed</small>
      </div>
      <Link className="sf-btn sf-btn-primary" to={required ? '/complete-profile' : '/deepen-profile'}>Continue <ArrowRight size={18} /></Link>
    </section>
  )
}
