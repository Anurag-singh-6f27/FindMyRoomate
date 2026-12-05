import { useState } from 'react'
import { questionnaireService } from '../../services/questionnaireService'

const initials = name => (name || 'U').split(/\s+/).filter(Boolean).slice(0, 2).map(p => p[0].toUpperCase()).join('')

// Shows the member's uploaded photo when they have one, otherwise their initials.
export default function Avatar({ user, size = 38 }) {
  const [failed, setFailed] = useState(false)
  const [version] = useState(Date.now) // cache-buster so a freshly uploaded photo shows up
  const showPhoto = !!user?.onboarding?.hasPhoto && !failed
  return <span className="sf-avatar" style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }}>
    {showPhoto
      ? <img src={questionnaireService.photoUrl(version)} alt="" onError={() => setFailed(true)} />
      : initials(user?.fullName)}
  </span>
}
