import { useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import MenuItems, { onMenuKeyDown } from './MenuItems'
import useDismiss from './useDismiss'
import { useAuth } from '../../context/AuthContext'

// Small standalone dropdown button (used for "More" on the dashboard).
export default function MoreMenu({ label = 'More', items }) {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const trigger = useRef(null)
  const close = refocus => { setOpen(false); if (refocus === true) trigger.current?.focus() }
  useDismiss(ref, open, close)
  return <div className="sf-more" ref={ref}>
    <button ref={trigger} type="button" className="sf-btn sf-btn-light" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
      {label}<ChevronDown size={16} className={open ? 'is-flipped' : ''} />
    </button>
    <div className={`sf-menu sf-menu-right ${open ? 'is-open' : ''}`} role="menu" onKeyDown={onMenuKeyDown}><MenuItems items={items} role={user?.role} onNavigate={() => setOpen(false)} /></div>
  </div>
}
