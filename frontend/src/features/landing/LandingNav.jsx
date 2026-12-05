import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Menu, X } from 'lucide-react'
import Brand from '../../components/Brand'
import { useAuth } from '../../context/AuthContext'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Find Flatmates', to: '/flatmates' },
  { label: 'Explore Rooms', to: '/rooms' },
  { label: 'How it works', href: '#how' },
]

export default function LandingNav() {
  const { isAuthenticated } = useAuth()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const close = () => setOpen(false)
  const home = e => { close(); if (window.scrollY > 0) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) } }

  const item = l => l.to
    ? <Link key={l.label} to={l.to} onClick={l.to === '/' ? home : close} aria-current={l.to === '/' ? 'page' : undefined}>{l.label}</Link>
    : <a key={l.label} href={l.href} onClick={close}>{l.label}</a>

  return (
    <header className={`lp-nav ${scrolled || open ? 'is-solid' : ''}`}>
      <div className="lp-nav-inner">
        <Brand light />
        <nav className="lp-nav-links" aria-label="Primary">{LINKS.map(item)}</nav>
        <div className="lp-nav-actions">
          {isAuthenticated
            ? <Link className="lp-btn lp-btn-light" to="/dashboard">Open dashboard <ArrowRight size={16} /></Link>
            : <>
                <Link className="lp-btn lp-btn-text" to="/login">Login</Link>
                <Link className="lp-btn lp-btn-light" to="/register">Get Started</Link>
              </>}
        </div>
        <button className="lp-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="lp-mobile" onClick={() => setOpen(o => !o)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <div id="lp-mobile" className={`lp-mobile ${open ? 'open' : ''}`} hidden={!open}>
        <nav aria-label="Mobile">{LINKS.map(item)}</nav>
        <div className="lp-mobile-actions">
          {isAuthenticated
            ? <Link className="lp-btn lp-btn-primary" to="/dashboard" onClick={close}>Open dashboard</Link>
            : <>
                <Link className="lp-btn lp-btn-outline" to="/login" onClick={close}>Login</Link>
                <Link className="lp-btn lp-btn-primary" to="/register" onClick={close}>Get Started</Link>
              </>}
        </div>
      </div>
    </header>
  )
}
