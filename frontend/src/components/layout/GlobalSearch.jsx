import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Building2, CornerDownLeft, Search, User, X } from 'lucide-react'
import { NAV_PAGES } from '../../config/navigation'
import useDismiss from './useDismiss'

const QUICK = ['/flatmates', '/rooms', '/expenses', '/messages']

// Searches pages, flatmates and rooms. Opens with the button, "/" or Ctrl/Cmd+K.
export default function GlobalSearch({ flatmates = [], rooms = [] }) {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const box = useRef(null)
  const input = useRef(null)
  const close = () => { setOpen(false); setQ(''); setActive(0) }
  useDismiss(box, open, close)

  useEffect(() => {
    const onKey = e => {
      const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) { e.preventDefault(); setOpen(true) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => { if (open) input.current?.focus() }, [open])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    const has = (...v) => v.some(x => String(x || '').toLowerCase().includes(term))
    if (!term) return NAV_PAGES.filter(p => QUICK.includes(p.to)).map(p => ({ key: p.to, label: p.label, hint: 'Page', to: p.to, Icon: p.icon }))
    return [
      ...NAV_PAGES.filter(p => has(p.label)).map(p => ({ key: p.to, label: p.label, hint: 'Page', to: p.to, Icon: p.icon })),
      ...flatmates.filter(f => has(f.name, f.role, f.city)).map(f => ({ key: `f${f.id}`, label: f.name, hint: `${f.role} · ${f.city}`, to: `/flatmates/${f.id}`, Icon: User })),
      ...rooms.filter(r => has(r.title, r.location)).map(r => ({ key: `r${r.id}`, label: r.title, hint: r.location, to: `/rooms/${r.id}`, Icon: Building2 })),
    ].slice(0, 8)
  }, [q, flatmates, rooms])

  const go = r => { if (!r) return; navigate(r.to); close() }
  const onKeyDown = e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(i => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(i => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter') { e.preventDefault(); go(results[active]) }
  }

  return <div className="sf-search" ref={box}>
    <button type="button" className="sf-icon-btn" aria-label="Search" aria-expanded={open} onClick={() => setOpen(o => !o)}><Search size={19} /></button>
    {open && <div className="sf-search-pop" role="dialog" aria-label="Search">
      <label className="sf-search-field"><Search size={17} />
        <input ref={input} value={q} onChange={e => { setQ(e.target.value); setActive(0) }} onKeyDown={onKeyDown} placeholder="Search flatmates, rooms or pages" aria-label="Search flatmates, rooms or pages" />
        {q && <button type="button" aria-label="Clear search" onClick={() => { setQ(''); input.current?.focus() }}><X size={15} /></button>}
      </label>
      <div className="sf-search-list" role="listbox">
        {!q && <p className="sf-search-label">Quick links</p>}
        {results.length ? results.map((r, i) => <button type="button" role="option" aria-selected={i === active} key={r.key} className={i === active ? 'is-active' : ''} onMouseEnter={() => setActive(i)} onClick={() => go(r)}>
          <r.Icon size={17} /><span><strong>{r.label}</strong><small>{r.hint}</small></span>{i === active && <CornerDownLeft size={14} />}
        </button>) : <p className="sf-search-empty">No matches for “{q}”. Try a name, city or page.</p>}
      </div>
    </div>}
  </div>
}
