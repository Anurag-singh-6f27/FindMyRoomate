import { useState } from 'react'
import { AlertCircle, Check, Eye, EyeOff } from 'lucide-react'

// Same rules the backend contract has always required: 8+ characters, a letter and a number.
export const PASSWORD_RULES = [
  ['At least 8 characters', p => p.length >= 8],
  ['A letter', p => /[A-Za-z]/.test(p)],
  ['A number', p => /\d/.test(p)],
]
export const passwordOk = p => PASSWORD_RULES.every(([, test]) => test(p))

export function Field({ id, label, error, hint, aside, children, className = '' }) {
  return (
    <div className={`au-field ${error ? 'has-error' : ''} ${className}`}>
      <div className="au-label-row">
        <label htmlFor={id}>{label}</label>
        {aside}
      </div>
      {children}
      {hint && !error && <p className="au-hint">{hint}</p>}
      {error && <p id={`${id}-err`} className="au-err" role="alert"><AlertCircle size={14} aria-hidden="true" /> {error}</p>}
    </div>
  )
}

export function PasswordInput({ id, error, ...props }) {
  const [shown, setShown] = useState(false)
  return (
    <div className="au-pw">
      <input id={id} className="au-input" type={shown ? 'text' : 'password'}
        aria-invalid={!!error || undefined} aria-describedby={error ? `${id}-err` : undefined} {...props} />
      <button type="button" className="au-eye" aria-label={shown ? 'Hide password' : 'Show password'} aria-pressed={shown} onClick={() => setShown(s => !s)}>
        {shown ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  )
}

export function PasswordRules({ value }) {
  return (
    <ul className="au-rules" aria-label="Password requirements">
      {PASSWORD_RULES.map(([label, test]) => {
        const met = test(value)
        return (
          <li key={label} className={met ? 'met' : ''}>
            <span className="au-rule-dot" aria-hidden="true">{met && <Check size={11} strokeWidth={3} />}</span>
            <span className="au-sr">{met ? 'Met: ' : 'Not met: '}</span>{label}
          </li>
        )
      })}
    </ul>
  )
}

export function Spinner() { return <span className="au-spin" aria-hidden="true" /> }
