import { useRef, useState } from 'react'
import { Camera, Trash2 } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { questionnaireService } from '../../services/questionnaireService'
import { getErrorMessage } from '../../services/api'

const MAX_SIDE = 480

// Shrinks the picture in the browser first (a 5 MB phone photo becomes ~40 KB) so uploads are fast and cheap.
async function shrink(file) {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/jpeg', 0.85)
}

export default function PhotoUpload() {
  const { user, setOnboarding } = useAuth()
  const input = useRef(null)
  const [version, setVersion] = useState(Date.now())
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const hasPhoto = !!user?.onboarding?.hasPhoto

  const refresh = async () => { setOnboarding(await questionnaireService.status()); setVersion(Date.now()) }

  const onFile = async e => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return setError('Please choose a JPG, PNG or WebP image.')
    if (file.size > 15 * 1024 * 1024) return setError('That image is too large. Please choose one under 15 MB.')
    setBusy(true); setError('')
    try {
      await questionnaireService.uploadPhoto(await shrink(file))
      await refresh()
    } catch (err) { setError(getErrorMessage(err, 'Could not upload that image.')) } finally { setBusy(false) }
  }

  const remove = async () => {
    setBusy(true); setError('')
    try { await questionnaireService.removePhoto(); await refresh() } catch (err) { setError(getErrorMessage(err)) } finally { setBusy(false) }
  }

  return (
    <div className="qn-photo">
      <div className="qn-photo-frame">
        {hasPhoto ? <img src={questionnaireService.photoUrl(version)} alt="Your profile" /> : <Camera size={26} aria-hidden="true" />}
      </div>
      <div className="qn-photo-actions">
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={onFile} hidden />
        <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => input.current.click()}>
          {busy ? 'Uploading…' : hasPhoto ? 'Change photo' : 'Upload photo'}
        </button>
        {hasPhoto && <button type="button" className="qn-link-danger" disabled={busy} onClick={remove}><Trash2 size={14} /> Remove</button>}
        {error && <p role="alert" className="qn-error">{error}</p>}
      </div>
    </div>
  )
}
