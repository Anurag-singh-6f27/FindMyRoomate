import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Compass, Send } from 'lucide-react'
import Ring from './Ring'
import { useCountUp } from './hooks'
import { DEMO_PREFS, money, scoreFor } from './demo'

export default function Hero({ flatmates, rooms }) {
  const a = flatmates[0], b = flatmates[1], room = rooms[0]
  const match = scoreFor(a)
  const [live, setLive] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLive(true), 900); return () => clearTimeout(t) }, [])
  const score = useCountUp(match.score, { active: live, duration: 1400 })

  return (
    <section className="lp-hero" id="top">
      <div className="lp-hero-glow" aria-hidden="true" />
      <div className="lp-wrap lp-hero-grid">
        <div className="lp-hero-copy">
          <h1 className="lp-h1">
            <span className="lp-line" style={{ '--d': '.05s' }}>Find your place.</span>
            <span className="lp-line lp-line-2" style={{ '--d': '.18s' }}>Find your people.</span>
          </h1>
          <p className="lp-lede lp-rise" style={{ '--d': '.34s' }}>
            Discover compatible flatmates, explore rooms, and make your move to a new city feel like home.
          </p>
          <div className="lp-cta-row lp-rise" style={{ '--d': '.46s' }}>
            <Link className="lp-btn lp-btn-primary lp-btn-lg" to="/flatmates">Find Your Flatmate <ArrowRight size={18} /></Link>
            <Link className="lp-btn lp-btn-outline lp-btn-lg" to="/rooms">Explore Rooms</Link>
          </div>
          <p className="lp-hero-note lp-rise" style={{ '--d': '.58s' }}>
            Every match score comes with its working: budget, food, sleep, cleanliness, location, work routine and room type.
          </p>
        </div>

        <div className="lp-hv" role="img" aria-label={`Illustration: a flatmate profile for ${a.name} with a ${match.score}% compatibility score, a room listing and a sent interest request`}>
          <div className="lp-hv-item lp-hv-a" style={{ '--d': '.4s' }}>
            <div className="lp-float lp-float-1 lp-card-dark" aria-hidden="true">
              <div className="lp-prof">
                <img src={a.image} alt="" width="56" height="56" />
                <div><strong>{a.name}, {a.age}</strong><span>{a.role}</span></div>
              </div>
              <div className="lp-loc"><Compass size={13} /> {a.city} · {money(a.budget)}/mo</div>
              <div className="lp-chips">{a.tags.map(t => <span key={t}>{t}</span>)}</div>
            </div>
          </div>

          <div className="lp-hv-item lp-hv-ring" style={{ '--d': '.7s' }}>
            <div className="lp-float lp-float-2 lp-card-light" aria-hidden="true">
              <div className="lp-ring-head">
                <Ring value={score} size={64}>{score}%</Ring>
                <div><strong>You &amp; {a.name.split(' ')[0]}</strong><span>Compatibility</span></div>
              </div>
              <ul className="lp-mini-checks">
                <li><Check size={14} /> Sleep: {DEMO_PREFS.sleep}</li>
                <li><Check size={14} /> Food: {DEMO_PREFS.food}</li>
                <li><Check size={14} /> Budget within {money(DEMO_PREFS.budgetMax)}</li>
              </ul>
            </div>
          </div>

          <div className="lp-hv-item lp-hv-room" style={{ '--d': '.95s' }}>
            <div className="lp-float lp-float-3 lp-card-light lp-room-mini" aria-hidden="true">
              <img src={room.image} alt="" width="120" height="96" loading="eager" />
              <div>
                <strong>{room.title}</strong>
                <span>{room.location}</span>
                <b>{money(room.rent)} <small>/ month</small></b>
              </div>
            </div>
          </div>

          <div className="lp-hv-item lp-hv-pill1" style={{ '--d': '1.1s' }}>
            <div className="lp-float lp-float-2 lp-pill" aria-hidden="true">
              <img src={b.image} alt="" width="28" height="28" /> {b.name} <b>{scoreFor(b).score}%</b>
            </div>
          </div>
          <div className="lp-hv-item lp-hv-pill2" style={{ '--d': '1.25s' }}>
            <div className="lp-float lp-float-1 lp-pill lp-pill-ok" aria-hidden="true"><Send size={13} /> Interest sent</div>
          </div>
        </div>
      </div>
    </section>
  )
}
