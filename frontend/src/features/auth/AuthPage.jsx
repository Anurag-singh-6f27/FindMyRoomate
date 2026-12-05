import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { AlertCircle, ArrowLeft, ArrowRight } from 'lucide-react'
import { toast } from 'sonner'
import Brand from '../../components/Brand'
import CitySelect from '../../components/CitySelect'
import { useAuth } from '../../context/AuthContext'
import { authService } from '../../services/authService'
import { getErrorMessage } from '../../services/api'
import '../landing/landing.css' // shared design tokens, buttons and card styles
import './auth.css'
import AuthArt from './AuthArt'
import { Field, PasswordInput, PasswordRules, Spinner, passwordOk } from './fields'
import { prefersReducedMotion } from '../landing/hooks'

const COPY = {
  login: { title: 'Welcome back!', text: 'Log in to continue your search for the right people and the right place.', cta: 'Login', busy: 'Logging in…' },
  register: { title: 'Create your account', text: 'It takes a minute. Your matching questions come right after.', cta: 'Create Account', busy: 'Creating account…' },
  forgot: { title: 'Reset your password', text: 'Enter your email and we’ll send you a reset link.', cta: 'Send reset link', busy: 'Sending…' },
  reset: { title: 'Set a new password', text: 'Choose a strong password you haven’t used before.', cta: 'Update password', busy: 'Updating…' },
}
const MODE_BY_PATH = { '/login': 'login', '/register': 'register', '/forgot-password': 'forgot', '/reset-password': 'reset' }
const ART_KIND = { login: 'login', forgot: 'login', reset: 'login', register: 'register' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const EMPTY = { fullName: '', email: '', phone: '', city: '', role: 'seeker', password: '', confirm: '' }

function validate(mode, f) {
  const e = {}
  if (mode === 'register' && f.fullName.trim().length < 2) e.fullName = 'Enter your full name (at least 2 characters).'
  if (mode !== 'reset' && !EMAIL_RE.test(f.email.trim())) e.email = f.email.trim() ? 'Enter a valid email address.' : 'Enter your email address.'
  if (mode === 'register' && !f.phone.trim()) e.phone = 'Enter your phone number.'
  if (mode === 'register' && !f.city) e.city = 'Choose your city from the list.'
  if (mode === 'login' && !f.password) e.password = 'Enter your password.'
  if (mode === 'register' || mode === 'reset') {
    if (!passwordOk(f.password)) e.password = 'Use at least 8 characters, with a letter and a number.'
    if (!f.confirm) e.confirm = 'Repeat your password.'
    else if (f.confirm !== f.password) e.confirm = 'Passwords don’t match.'
  }
  return e
}

// One persistent shell for /login, /register, /forgot-password and /reset-password, so
// moving between them animates instead of remounting. /login and /register stay
// signed-out-only, exactly as PublicOnlyRoute did.
export function AuthRoute({ flatmates, rooms }) {
  const { pathname } = useLocation()
  const { isAuthenticated, loading } = useAuth()
  const mode = MODE_BY_PATH[pathname] || 'login'
  const publicOnly = mode === 'login' || mode === 'register'
  if (publicOnly && loading) return null
  if (publicOnly && isAuthenticated) return <Navigate to="/dashboard" replace />
  return <AuthPage mode={mode} flatmates={flatmates} rooms={rooms} />
}

export default function AuthPage({ mode, flatmates, rooms }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const resetToken = params.get('token') || ''
  const { signIn, signUp } = useAuth()

  // `mode` follows the URL straight away (panels slide); `shown` is the form content, swapped mid-transition.
  const [shown, setShown] = useState(mode)
  const [leaving, setLeaving] = useState(false)
  const [form, setForm] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [errKey, setErrKey] = useState(0)
  const headingRef = useRef(null)
  const first = useRef(true)

  const clearTransient = () => { setForm(f => ({ ...f, password: '', confirm: '' })); setTouched({}); setSubmitted(false); setError('') }

  useEffect(() => {
    if (mode === shown) { setLeaving(false); return }
    if (prefersReducedMotion()) { setShown(mode); clearTransient(); return }
    setLeaving(true)
    const t = setTimeout(() => { setShown(mode); setLeaving(false); clearTransient() }, 220)
    return () => clearTimeout(t)
  }, [mode]) // eslint-disable-line react-hooks/exhaustive-deps

  // After the content changes, move focus to the new heading so keyboard and screen-reader users land in the right place.
  useEffect(() => {
    if (first.current) { first.current = false; return }
    headingRef.current?.focus({ preventScroll: true })
  }, [shown])

  const side = ART_KIND[mode]
  const artKind = ART_KIND[shown]
  const artOut = leaving && ART_KIND[mode] !== artKind
  const errors = validate(shown, form)
  const set = key => e => { setForm(f => ({ ...f, [key]: e.target.value })); if (error) setError('') }
  const blur = key => () => setTouched(t => ({ ...t, [key]: true }))
  const show = key => (touched[key] || submitted) && errors[key]
  // A mismatch is flagged as soon as the second box has text; everything else waits for blur or submit.
  const confirmError = errors.confirm && (touched.confirm || submitted || form.confirm) ? errors.confirm : ''
  const fieldProps = key => {
    const err = key === 'confirm' ? confirmError : show(key)
    return { id: `au-${key}`, value: form[key], onChange: set(key), onBlur: blur(key), 'aria-invalid': !!err || undefined, 'aria-describedby': err ? `au-${key}-err` : undefined }
  }

  const fail = msg => { setError(msg); setErrKey(k => k + 1) }

  const submit = async e => {
    e.preventDefault()
    setSubmitted(true)
    setError('')
    const keys = Object.keys(errors)
    if (keys.length) { document.getElementById(`au-${keys[0]}`)?.focus(); return }
    if (shown === 'reset' && !resetToken) return fail('This reset link is invalid. Please request a new one.')

    setLoading(true)
    try {
      if (shown === 'login') {
        await signIn({ email: form.email, password: form.password })
        toast.success('Welcome back!')
        navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
      } else if (shown === 'register') {
        await signUp({ fullName: form.fullName, email: form.email, phone: form.phone, city: form.city, role: form.role, password: form.password })
        toast.success('Account created successfully')
        navigate('/onboarding', { replace: true })
      } else if (shown === 'forgot') {
        const res = await authService.forgotPassword(form.email)
        toast.success(res.message)
        navigate('/login')
      } else if (shown === 'reset') {
        const res = await authService.resetPassword(resetToken, form.password)
        toast.success(res.message)
        navigate('/login', { replace: true })
      }
    } catch (err) {
      fail(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  const c = COPY[shown]
  const isReg = shown === 'register'

  return (
    <div className="lp au" data-side={side} style={{ '--dx': side === 'register' ? -1 : 1 }}>
      <a className="lp-skip" href="#au-main">Skip to form</a>
      <div className="au-stage">
        <aside className="au-art lp-dark">
          <div className="au-art-sticky">
            <div className="au-glow" aria-hidden="true" />
            <div className={`au-fade ${artOut ? 'out' : ''}`} key={artKind}>
              <AuthArt kind={artKind} flatmates={flatmates} rooms={rooms} />
            </div>
          </div>
        </aside>

        <main className="au-panel" id="au-main">
          <div className="au-top">
            <Brand />
            <Link className="au-back" to="/"><ArrowLeft size={16} /> Back to home</Link>
          </div>

          <div className={`au-box au-in ${leaving ? 'out' : ''}`} key={shown}>
            <div className="au-head">
              <h1 ref={headingRef} tabIndex={-1}>{c.title}</h1>
              <p>{c.text}</p>
            </div>

            <form onSubmit={submit} className="au-form" noValidate aria-busy={loading}>
              {isReg && (
                <Field id="au-fullName" label="Full name" error={show('fullName')}>
                  <input className="au-input" maxLength={80} autoComplete="name" placeholder="Your full name" {...fieldProps('fullName')} />
                </Field>
              )}
              {shown !== 'reset' && (
                <Field id="au-email" label="Email address" error={show('email')}>
                  <input className="au-input" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" {...fieldProps('email')} />
                </Field>
              )}
              {isReg && (
                <>
                  <div className="au-two">
                    <Field id="au-phone" label="Phone number" error={show('phone')}>
                      <input className="au-input" type="tel" autoComplete="tel" placeholder="+91 98765 43210" {...fieldProps('phone')} />
                    </Field>
                    <Field id="au-city" label="City" error={show('city')} className="au-city">
                      <CitySelect id="au-city" value={form.city} onChange={city => { setForm(f => ({ ...f, city })); setTouched(t => ({ ...t, city: true })) }} />
                    </Field>
                  </div>
                  <fieldset className="au-seg">
                    <legend>I’m a</legend>
                    <div className="au-seg-grid">
                    {[['seeker', 'Seeker', 'Looking for a flatmate or room'], ['poster', 'Listing poster', 'Owner or broker']].map(([value, label, hint]) => (
                      <label key={value} className={form.role === value ? 'on' : ''}>
                        <input type="radio" name="role" className="au-sr" value={value} checked={form.role === value} onChange={set('role')} />
                        <strong>{label}</strong><small>{hint}</small>
                      </label>
                    ))}
                    </div>
                  </fieldset>
                </>
              )}
              {shown !== 'forgot' && (
                <Field id="au-password" label={shown === 'reset' ? 'New password' : 'Password'} error={show('password')}
                  aside={shown === 'login' ? <Link className="au-link-sm" to="/forgot-password">Forgot password?</Link> : null}>
                  <PasswordInput placeholder={shown === 'login' ? 'Your password' : 'Create a password'} autoComplete={shown === 'login' ? 'current-password' : 'new-password'}
                    error={show('password')} {...fieldProps('password')} />
                  {(isReg || shown === 'reset') && <PasswordRules value={form.password} />}
                </Field>
              )}
              {(isReg || shown === 'reset') && (
                <Field id="au-confirm" label="Confirm password" error={confirmError}>
                  <PasswordInput placeholder="Repeat your password" autoComplete="new-password" error={confirmError} {...fieldProps('confirm')} />
                  {!confirmError && form.confirm && form.confirm === form.password && <p className="au-ok" role="status">Passwords match</p>}
                </Field>
              )}

              {error && <p className="au-alert" role="alert" key={errKey}><AlertCircle size={16} aria-hidden="true" /> {error}</p>}

              <button className="lp-btn lp-btn-primary lp-btn-lg au-submit" disabled={loading}>
                {loading ? <><Spinner /> {c.busy}</> : <>{c.cta} <ArrowRight size={18} /></>}
              </button>
            </form>

            {shown === 'login' || shown === 'register' ? (
              <p className="au-switch">
                {shown === 'login' ? 'New here?' : 'Already have an account?'}{' '}
                <Link to={shown === 'login' ? '/register' : '/login'}>{shown === 'login' ? 'Create an account' : 'Login'}</Link>
              </p>
            ) : (
              <p className="au-switch"><Link to="/login">Back to login</Link></p>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
