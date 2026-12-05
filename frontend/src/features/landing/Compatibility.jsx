import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Minus } from 'lucide-react'
import Ring from './Ring'
import { useCountUp, useInView } from './hooks'
import { DEMO_PREFS as YOU, money, scoreFor } from './demo'

export default function Compatibility({ flatmates }) {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const [idx, setIdx] = useState(0)
  const c = flatmates[idx]
  const result = scoreFor(c)
  const score = useCountUp(result.score, { active: inView, duration: 1000 })

  // Same order as calculateCompatibility()'s dimensions.
  const pairs = [
    [`Up to ${money(YOU.budgetMax)}`, money(c.budget)],
    [YOU.food, c.food], [YOU.sleep, c.sleep], [YOU.cleanliness, c.cleanliness],
    [YOU.city, c.city], [YOU.work, c.work], [YOU.roomType, c.roomType],
  ]

  return (
    <section className="lp-section lp-dark lp-compat" id="compatibility">
      <div className="lp-wrap" ref={ref}>
        <div className="lp-compat-head">
          <h2 className="lp-h2">See exactly why two people fit.</h2>
          <p className="lp-sub">Every match score breaks down into the preferences behind it. Pick a flatmate to compare them with an example profile.</p>
        </div>

        <div className="lp-pickers" role="group" aria-label="Choose a flatmate to compare">
          {flatmates.map((f, i) => (
            <button key={f.id} type="button" aria-pressed={i === idx} className={i === idx ? 'on' : ''} onClick={() => setIdx(i)}>
              <img src={f.image} alt="" width="32" height="32" loading="lazy" />
              <span>{f.name.split(' ')[0]}</span>
              <b>{scoreFor(f).score}%</b>
            </button>
          ))}
        </div>

        <div className={`lp-compat-panel ${inView ? 'in' : ''}`}>
          <div className="lp-who">
            <div className="lp-who-avatar lp-who-you" aria-hidden="true">You</div>
            <strong>Example profile</strong>
            <span>{YOU.city} · up to {money(YOU.budgetMax)}</span>
          </div>

          <div className="lp-breakdown">
            <div className="lp-score">
              <Ring value={score} size={132} stroke={10}><em aria-live="polite">{score}%</em><small>compatible</small></Ring>
            </div>
            <ul className="lp-dims">
              {result.dimensions.map((d, i) => {
                const good = d.score >= 80
                return (
                  <li key={d.label} className={good ? 'good' : 'diff'}>
                    <div className="lp-dim-top">
                      <span className="lp-dim-label">{good ? <Check size={14} /> : <Minus size={14} />} {d.label}</span>
                      <span className="lp-dim-vals"><span>{pairs[i][0]}</span><i aria-hidden="true">vs</i><span>{pairs[i][1]}</span></span>
                    </div>
                    <div className="lp-dim-bar" role="progressbar" aria-label={d.label} aria-valuenow={d.score} aria-valuemin="0" aria-valuemax="100">
                      <i style={{ width: inView ? `${d.score}%` : 0, transitionDelay: `${i * 70}ms` }} />
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="lp-who">
            <img className="lp-who-avatar" src={c.image} alt={c.name} width="72" height="72" />
            <strong>{c.name}, {c.age}</strong>
            <span>{c.role}</span>
            <div className="lp-chips lp-chips-center">{c.tags.map(t => <span key={t}>{t}</span>)}</div>
          </div>
        </div>

        <div className="lp-compat-foot">
          <p>Scores are calculated from the preferences shown. They’re a recommendation aid, not a guarantee.</p>
          <Link className="lp-btn lp-btn-primary" to="/find-ideal-flatmate">Find my ideal flatmate <ArrowRight size={16} /></Link>
        </div>
      </div>
    </section>
  )
}
