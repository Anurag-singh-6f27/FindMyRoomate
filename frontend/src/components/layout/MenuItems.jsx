import { Link } from 'react-router-dom'
import { isPathActive } from '../../config/navigation'

// Renders the links of a dropdown. Keyboard: arrows move, Home/End jump, Escape is handled by the parent.
export function onMenuKeyDown(e) {
  const items = [...e.currentTarget.querySelectorAll('[role="menuitem"]')]
  const i = items.indexOf(document.activeElement)
  const move = n => { e.preventDefault(); items[(n + items.length) % items.length]?.focus() }
  if (e.key === 'ArrowDown') move(i + 1)
  else if (e.key === 'ArrowUp') move(i - 1)
  else if (e.key === 'Home') move(0)
  else if (e.key === 'End') move(items.length - 1)
}

export default function MenuItems({ items, pathname, role, onNavigate }) {
  return items.map((item, i) => {
    if (item.divider) return <div className="sf-menu-divider" role="separator" key={`d${i}`} />
    const Icon = item.icon
    const restricted = item.roles && !item.roles.includes(role)
    return <Link key={item.to} to={item.to} role="menuitem" onClick={onNavigate}
      className={`sf-menu-item ${pathname && isPathActive(pathname, item.to) ? 'is-active' : ''}`}
      aria-current={pathname && isPathActive(pathname, item.to) ? 'page' : undefined}>
      {Icon && <Icon size={19} />}<span>{item.label}</span>
      {restricted && <em title="Only listing posters can open this page">Posters</em>}
    </Link>
  })
}
