import { Link } from 'react-router-dom'
import { ArrowRight, Sparkles } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import './Questionnaire.css'

// Shown on the dashboard until the required questions are done, then as a softer "deepen your profile" card.
export default function ProfileNudge() {
  const { user } = useAuth()
  const ob = user?.onboarding
  if (!ob?.required || !ob.stage1.done) return null

  const required = !ob.groupA.done
  const part = required ? ob.groupA : ob.groupB
  if (!required && part.answered >= part.total) return null

  return (
    <section className={`qn-nudge ${required ? 'is-required' : ''}`} aria-label="Complete your profile">
      <Sparkles size={20} aria-hidden="true" />
      <div>
        <strong>{required ? 'Finish your profile to unlock your matches' : 'Deepen your profile for better matches'}</strong>
        <p>{part.answered} of {part.total} answered{required ? '. These are required before we can show flatmate matches.' : '. Optional, and it only takes a few minutes.'}</p>
        <div className="qn-bar"><span style={{ width: `${(part.answered / part.total) * 100}%` }} /></div>
      </div>
      <Link className="btn btn-primary" to={required ? '/complete-profile' : '/deepen-profile'}>Continue <ArrowRight size={16} /></Link>
    </section>
  )
}
