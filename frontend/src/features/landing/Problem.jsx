import { HelpCircle, Moon, Sparkles, Lock } from 'lucide-react'
import { Reveal } from './Ring'
import { useInView } from './hooks'

// Sleep schedules use the app's real questionnaire options (Early bird / Night owl).
const asleep = (from, to) => Array.from({ length: 24 }, (_, h) => (from < to ? h >= from && h < to : h >= from || h < to))
const EARLY = asleep(22, 5)
const OWL = asleep(4, 12)
const CLASH = EARLY.map((e, h) => e !== OWL[h]).filter(Boolean).length

const PROBLEMS = [
  [Moon, 'Different lifestyles', 'One of you is up at 5. The other is just getting started.'],
  [Sparkles, 'Mismatched habits', 'Cleanliness, food and guests mean different things to different people.'],
  [HelpCircle, 'Unclear expectations', 'Rent splits and house rules tend to come up after the lease, not before.'],
  [Lock, 'Hard to trust strangers', 'A few photos and a chat thread rarely say who someone really is.'],
]

export default function Problem() {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <section className="lp-section lp-problem" id="problem">
      <div className="lp-wrap lp-problem-grid">
        <div>
          <h2 className="lp-h2">Finding a room is easy. Finding the right person to share it with isn’t.</h2>
          <ul className="lp-problems">
            {PROBLEMS.map(([Icon, title, copy], i) => (
              <Reveal as="li" key={title} delay={i * 90} inView={inView}>
                <span className="lp-icon"><Icon size={18} /></span>
                <div><strong>{title}</strong><p>{copy}</p></div>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className={`lp-clash ${inView ? 'in' : ''}`} ref={ref}
          role="img" aria-label={`A day in a shared flat: an early bird and a night owl have conflicting sleep hours for ${CLASH} of every 24 hours.`}>
          <p className="lp-clash-title">A day in the same flat</p>
          {[['Early bird', EARLY], ['Night owl', OWL]].map(([name, hours], r) => (
            <div className="lp-clash-row" key={name} aria-hidden="true">
              <span className="lp-clash-name">{name}</span>
              <div className="lp-clash-bar">
                {hours.map((sleeping, h) => {
                  const other = (r === 0 ? OWL : EARLY)[h]
                  const cls = sleeping ? (other ? 'sleep' : 'sleep clash') : 'awake'
                  return <i key={h} className={cls} style={{ '--i': h }} />
                })}
              </div>
            </div>
          ))}
          <div className="lp-clash-axis" aria-hidden="true"><span>12am</span><span>6am</span><span>12pm</span><span>6pm</span></div>
          <div className="lp-clash-key" aria-hidden="true">
            <span><i className="sleep" /> Asleep</span><span><i className="awake" /> Awake</span><span><i className="clash" /> Asleep while the other is up</span>
          </div>
          <p className="lp-clash-stat"><b>{CLASH} of 24 hours</b> one of you is trying to sleep while the other is up.</p>
        </div>
      </div>
    </section>
  )
}
