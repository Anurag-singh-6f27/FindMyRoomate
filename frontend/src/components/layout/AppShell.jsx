import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Bell, ChevronDown, LogOut, Menu, Settings as SettingsIcon, UserRound, X } from 'lucide-react'
import Brand from '../Brand'
import { useAuth } from '../../context/AuthContext'
import { NAV_GROUPS, isGroupActive, isPathActive } from '../../config/navigation'
import Avatar from './Avatar'
import GlobalSearch from './GlobalSearch'
import MenuItems, { onMenuKeyDown } from './MenuItems'
import useDismiss from './useDismiss'
import '../../styles/app-shell.css'
import '../../styles/app-pages.css'

const HOVER_OPEN_MS = 90   // small intent delay so sweeping the pointer across the bar doesn't flash menus
const HOVER_CLOSE_MS = 180 // grace period so the pointer can travel from the button into the panel

function NavMenu({ group, open, anyOpen, setOpen, pathname, role }) {
  const Icon = group.icon
  const ref = useRef(null)
  const trigger = useRef(null)
  const openTimer = useRef(null)
  const closeTimer = useRef(null)
  const lastInput = useRef('mouse')
  const active = isGroupActive(pathname, group)
  const close = useCallback(refocus => { setOpen(null); if (refocus === true) trigger.current?.focus() }, [setOpen])
  useDismiss(ref, open, close)
  useEffect(() => () => { clearTimeout(openTimer.current); clearTimeout(closeTimer.current) }, [])

  if (group.to) {
    return <NavLink to={group.to} className={`sf-nav-item ${active ? 'is-active' : ''}`} onClick={() => setOpen(null)} aria-current={active ? 'page' : undefined}
      onPointerEnter={e => { if (e.pointerType === 'mouse') { clearTimeout(openTimer.current); setTimeout(() => setOpen(null), HOVER_CLOSE_MS) } }}>
      <Icon size={20} /><span>{group.label}</span>
    </NavLink>
  }

  // Hover (mouse only): touch and keyboard keep click / arrow-key behaviour.
  const onEnter = e => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(closeTimer.current)
    if (open) return
    clearTimeout(openTimer.current)
    if (anyOpen) setOpen(group.id) // moving between menus switches instantly
    else openTimer.current = setTimeout(() => setOpen(group.id), HOVER_OPEN_MS)
  }
  const onLeave = e => {
    if (e.pointerType !== 'mouse') return
    clearTimeout(openTimer.current)
    clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpen(cur => (cur === group.id ? null : cur)), HOVER_CLOSE_MS)
  }
  const onClick = () => {
    clearTimeout(openTimer.current)
    // a mouse click should never shut a menu the hover just opened; touch/keyboard toggle
    setOpen(lastInput.current === 'mouse' ? group.id : (open ? null : group.id))
  }
  const onTriggerKey = e => {
    lastInput.current = 'key'
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(group.id); setTimeout(() => ref.current?.querySelector('[role="menuitem"]')?.focus(), 0) }
  }
  return <div className="sf-nav-group" ref={ref} onPointerEnter={onEnter} onPointerLeave={onLeave}>
    <button ref={trigger} type="button" id={`nav-${group.id}`} className={`sf-nav-item ${active ? 'is-active' : ''} ${open ? 'is-open' : ''}`}
      aria-haspopup="menu" aria-expanded={open} aria-controls={`menu-${group.id}`}
      onPointerDown={e => { lastInput.current = e.pointerType }}
      onClick={onClick} onKeyDown={onTriggerKey}>
      <Icon size={20} /><span>{group.label}</span><ChevronDown size={16} className="sf-chev" />
    </button>
    <div className={`sf-menu ${open ? 'is-open' : ''}`} id={`menu-${group.id}`} role="menu" aria-labelledby={`nav-${group.id}`} onKeyDown={onMenuKeyDown}>
      <MenuItems items={group.items} pathname={pathname} role={role} onNavigate={() => setOpen(null)} />
    </div>
  </div>
}

function UserMenu({ user, onLogout }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const trigger = useRef(null)
  const close = useCallback(refocus => { setOpen(false); if (refocus === true) trigger.current?.focus() }, [])
  useDismiss(ref, open, close)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  const roleLabel = user?.role === 'poster' ? 'Listing poster' : user?.role === 'admin' ? 'Admin' : 'Flatmate'
  return <div className="sf-user" ref={ref}>
    <button ref={trigger} type="button" className="sf-user-btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
      <Avatar user={user} size={42} />
      <span className="sf-user-name">{user?.fullName || 'Account'}</span>
      <ChevronDown size={16} className={`sf-chev ${open ? 'is-flipped' : ''}`} />
    </button>
    <div className={`sf-menu sf-menu-right ${open ? 'is-open' : ''}`} role="menu" onKeyDown={onMenuKeyDown}>
      <div className="sf-menu-head"><strong>{user?.fullName || 'Account'}</strong><small>{user?.email}</small><span>{roleLabel}</span></div>
      <Link to="/profile" role="menuitem" className="sf-menu-item"><UserRound size={19} /><span>View profile</span></Link>
      <Link to="/settings" role="menuitem" className="sf-menu-item"><SettingsIcon size={19} /><span>Account settings</span></Link>
      <div className="sf-menu-divider" role="separator" />
      <button type="button" role="menuitem" className="sf-menu-item is-danger" onClick={onLogout}><LogOut size={19} /><span>Logout</span></button>
    </div>
  </div>
}

function MobileDrawer({ open, onClose, pathname, user, onLogout }) {
  const [expanded, setExpanded] = useState(null)
  const panel = useRef(null)
  useEffect(() => { if (panel.current) panel.current.inert = !open }, [open]) // keeps the closed drawer out of tab order
  useEffect(() => { if (open) setExpanded(NAV_GROUPS.find(g => isGroupActive(pathname, g))?.id || null) }, [open, pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])
  useEffect(() => {
    if (!open) return undefined
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return <>
    <div className={`sf-scrim ${open ? 'is-open' : ''}`} onClick={onClose} aria-hidden="true" />
    <aside ref={panel} className={`sf-drawer ${open ? 'is-open' : ''}`} aria-label="Main navigation">
      <div className="sf-drawer-head"><Brand /><button type="button" className="sf-icon-btn" onClick={onClose} aria-label="Close menu"><X size={20} /></button></div>
      <nav className="sf-drawer-nav">
        {NAV_GROUPS.map(g => {
          const Icon = g.icon
          const active = isGroupActive(pathname, g)
          if (g.to) return <NavLink key={g.id} to={g.to} onClick={onClose} className={`sf-drawer-link ${active ? 'is-active' : ''}`}><Icon size={20} /><span>{g.label}</span></NavLink>
          const isOpen = expanded === g.id
          return <div key={g.id} className="sf-drawer-group">
            <button type="button" className={`sf-drawer-link ${active ? 'is-active' : ''}`} aria-expanded={isOpen} onClick={() => setExpanded(isOpen ? null : g.id)}>
              <Icon size={20} /><span>{g.label}</span><ChevronDown size={17} className={`sf-chev ${isOpen ? 'is-flipped' : ''}`} />
            </button>
            {isOpen && <div className="sf-drawer-sub">{g.items.filter(i => !i.divider).map(i => {
              const SubIcon = i.icon
              return <Link key={i.to} to={i.to} onClick={onClose} className={isPathActive(pathname, i.to) ? 'is-active' : ''}><SubIcon size={17} /><span>{i.label}</span>{i.roles && !i.roles.includes(user?.role) && <em>Posters</em>}</Link>
            })}</div>}
          </div>
        })}
      </nav>
      <div className="sf-drawer-foot">
        <Link to="/profile" onClick={onClose}><UserRound size={19} /><span>My Profile</span></Link>
        <Link to="/settings" onClick={onClose}><SettingsIcon size={19} /><span>Settings</span></Link>
        <button type="button" onClick={onLogout}><LogOut size={19} /><span>Logout</span></button>
      </div>
    </aside>
  </>
}

// Replaces the old sidebar layout. `searchData` feeds the global search ({ flatmates, rooms }).
export default function AppShell({ children, searchData }) {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [openMenu, setOpenMenu] = useState(null)
  const [drawer, setDrawer] = useState(false)
  const closeDrawer = useCallback(() => setDrawer(false), [])

  useEffect(() => { setOpenMenu(null); setDrawer(false) }, [pathname])
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1200) setDrawer(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const logout = async () => { setDrawer(false); await signOut(); navigate('/login'); toast.success('Logged out') }

  return <div className="app-shell">
    <a className="sf-skip" href="#main-content">Skip to content</a>
    <header className="sf-header">
      <div className="sf-header-inner">
        <button type="button" className="sf-icon-btn sf-burger" onClick={() => setDrawer(true)} aria-label="Open menu" aria-expanded={drawer}><Menu size={21} /></button>
        <Brand />
        <nav className="sf-nav" aria-label="Main navigation">
          {NAV_GROUPS.map(g => <NavMenu key={g.id} group={g} open={openMenu === g.id} anyOpen={!!openMenu} setOpen={setOpenMenu} pathname={pathname} role={user?.role} />)}
        </nav>
        <div className="sf-actions">
          <GlobalSearch {...searchData} />
          <button type="button" className="sf-icon-btn sf-bell" aria-label="Notifications" onClick={() => navigate('/notifications')}><Bell size={20} /><span className="sf-bell-dot" /></button>
          <UserMenu user={user} onLogout={logout} />
        </div>
      </div>
    </header>
    <MobileDrawer open={drawer} onClose={closeDrawer} pathname={pathname} user={user} onLogout={logout} />
    <main className="page" id="main-content">{children}</main>
  </div>
}
