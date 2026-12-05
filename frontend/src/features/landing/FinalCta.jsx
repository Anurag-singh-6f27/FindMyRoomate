import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Brand from '../../components/Brand'
import { useAuth } from '../../context/AuthContext'

export default function FinalCta() {
  const { isAuthenticated } = useAuth()
  return (
    <>
      <section className="lp-final">
        <div className="lp-wrap">
          <div className="lp-final-card">
            <h2 className="lp-h2">Your next home starts with the right people.</h2>
            <p className="lp-sub">Start discovering flatmates and places that feel right for you.</p>
            <div className="lp-cta-row">
              <Link className="lp-btn lp-btn-light lp-btn-lg" to={isAuthenticated ? '/flatmates' : '/register'}>
                {isAuthenticated ? 'Find Your Flatmate' : 'Create your profile'} <ArrowRight size={18} />
              </Link>
              <Link className="lp-btn lp-btn-outline lp-btn-lg" to="/rooms">Explore Rooms</Link>
            </div>
          </div>
        </div>
      </section>
      <footer className="lp-footer">
        <div className="lp-wrap lp-footer-inner">
          <div><Brand light /><p>Better homes. Better housemates.</p></div>
          <nav aria-label="Footer">
            <Link to="/flatmates">Find flatmates</Link>
            <Link to="/rooms">Explore rooms</Link>
            <a href="#how">How it works</a>
            {isAuthenticated ? <Link to="/dashboard">Dashboard</Link> : <><Link to="/login">Login</Link><Link to="/register">Get started</Link></>}
          </nav>
        </div>
      </footer>
    </>
  )
}
