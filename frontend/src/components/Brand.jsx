import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function Brand({ light = false }) {
  return <Link to="/" className={`brand ${light ? 'brand-light' : ''}`}><span className="brand-mark"><Home size={18}/></span><span>Smart Flatmate</span></Link>
}
