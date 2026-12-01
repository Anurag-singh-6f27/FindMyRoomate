import { useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import Brand from '../../components/Brand'
import CitySelect from '../../components/CitySelect'
import { useAuth } from '../../context/AuthContext'
import { authService } from '../../services/authService'
import { getErrorMessage } from '../../services/api'

const TITLES = { login: 'Welcome back', register: 'Create your account', forgot: 'Reset your password', reset: 'Set a new password' }
const SUBTITLES = { login: 'Continue managing your shared home.', register: 'Join the smarter way to share a home.', forgot: 'Enter your email and we’ll send you a reset link.', reset: 'Choose a strong password you haven’t used before.' }

export default function AuthPage({ mode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const resetToken = params.get('token') || ''
  const { signIn, signUp } = useAuth()

  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', city: '', role: 'seeker', password: '', confirm: '' })
  const set = key => e => setForm(f => ({ ...f, [key]: e.target.value }))
  const isReset = mode === 'forgot' || mode === 'reset'

  const submit = async e => {
    e.preventDefault()
    if ((mode === 'register' || mode === 'reset')) {
      if (form.password !== form.confirm) return toast.error('Passwords do not match.')
      if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
        return toast.error('Password needs at least 8 characters, with a letter and a number.')
    }
    if (mode === 'reset' && !resetToken) return toast.error('This reset link is invalid. Please request a new one.')

    setLoading(true)
    try {
      if (mode === 'login') {
        await signIn({ email: form.email, password: form.password })
        toast.success('Welcome back!')
        navigate(location.state?.from?.pathname || '/dashboard', { replace: true })
      } else if (mode === 'register') {
        await signUp({ fullName: form.fullName, email: form.email, phone: form.phone, city: form.city, role: form.role, password: form.password })
        toast.success('Account created successfully')
        navigate('/onboarding', { replace: true })
      } else if (mode === 'forgot') {
        const res = await authService.forgotPassword(form.email)
        toast.success(res.message)
        navigate('/login')
      } else if (mode === 'reset') {
        const res = await authService.resetPassword(resetToken, form.password)
        toast.success(res.message)
        navigate('/login', { replace: true })
      }
    } catch (err) {
      toast.error(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-layout">
      <div className="auth-art">
        <Brand />
        <img src="https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=900&q=85" alt="Modern shared apartment" />
        <blockquote>“The easiest way to find a place that feels like you.”</blockquote>
      </div>
      <div className="auth-panel">
        <div className="auth-box">
          <Brand />
          <h1>{TITLES[mode]}</h1>
          <p className="muted">{SUBTITLES[mode]}</p>

          <form onSubmit={submit} className="auth-form">
            {mode === 'register' && (
              <label>Full name<input required minLength={2} maxLength={80} autoComplete="name" placeholder="Yash Raut" value={form.fullName} onChange={set('fullName')} /></label>
            )}
            {mode !== 'reset' && (
              <label>Email address<input required type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} /></label>
            )}
            {mode === 'register' && (
              <>
                <div className="form-grid">
                  <label>Phone number<input required type="tel" autoComplete="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} /></label>
                  <div className="city-field">
                    <label htmlFor="city">City</label>
                    <CitySelect id="city" required value={form.city} onChange={city => setForm(f => ({ ...f, city }))} />
                  </div>
                </div>
                <label>I am a
                  <select value={form.role} onChange={set('role')}>
                    <option value="seeker">Seeker (looking for a flatmate or room)</option>
                    <option value="poster">Listing poster (owner or broker)</option>
                  </select>
                </label>
              </>
            )}
            {mode !== 'forgot' && (
              <label>{mode === 'reset' ? 'New password' : 'Password'}
                <div className="password-input">
                  <input required type={showPassword ? 'text' : 'password'} placeholder={mode === 'login' ? 'Your password' : 'Minimum 8 characters'}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={form.password} onChange={set('password')} />
                  <button type="button" onClick={() => setShowPassword(s => !s)}>{showPassword ? 'Hide' : 'Show'}</button>
                </div>
              </label>
            )}
            {(mode === 'register' || mode === 'reset') && (
              <label>Confirm password
                <div className="password-input">
                  <input required type={showPassword ? 'text' : 'password'} placeholder="Repeat password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} />
                </div>
              </label>
            )}
            {mode === 'login' && <div className="form-row"><span /><Link to="/forgot-password">Forgot password?</Link></div>}
            <button className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Please wait...' : mode === 'forgot' ? 'Send reset link' : mode === 'reset' ? 'Update password' : mode === 'login' ? 'Sign in' : 'Create account'}
            </button>
          </form>

          {mode === 'login' || mode === 'register' ? (
            <p className="auth-switch">{mode === 'login' ? 'New here?' : 'Already have an account?'} <Link to={mode === 'login' ? '/register' : '/login'}>{mode === 'login' ? 'Create an account' : 'Sign in'}</Link></p>
          ) : (
            <Link className="auth-switch" to="/login">Back to login</Link>
          )}
        </div>
      </div>
    </div>
  )
}
