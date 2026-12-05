import { Check, Send } from 'lucide-react'
import { Reveal } from './Ring'
import { useInView } from './hooks'
import { scoreFor } from './demo'

const PROFILE_CHIPS = ['Budget', 'Food habits', 'Sleep schedule', 'Cleanliness', 'Work routine', 'Room type']

export default function HowItWorks({ flatmates }) {
  const [ref, inView] = useInView({ threshold: 0.2 })
  const people = flatmates.slice(0, 3)
  return (
    <section className="lp-section lp-how" id="how">
      <div className="lp-wrap" ref={ref}>
        <h2 className="lp-h2 lp-narrow">From “new city” to “new home” in three steps</h2>
        <div className={`lp-steps ${inView ? 'in' : ''}`}>
          <span className="lp-steps-line" aria-hidden="true" />

          <Reveal as="article" className="lp-step" delay={0} inView={inView}>
            <div className="lp-step-visual">
              <div className="lp-chips lp-chips-wrap">
                {PROFILE_CHIPS.map((c, i) => <span key={c} style={{ '--i': i }} className="lp-chip-pop">{c}</span>)}
              </div>
            </div>
            <span className="lp-step-no">01</span>
            <h3>Build your profile</h3>
            <p>Share your lifestyle, preferences, habits, budget and expectations.</p>
          </Reveal>

          <Reveal as="article" className="lp-step" delay={140} inView={inView}>
            <div className="lp-step-visual">
              <ul className="lp-match-list">
                {people.map(p => (
                  <li key={p.id}><img src={p.image} alt="" width="34" height="34" loading="lazy" /><span>{p.name}</span><b>{scoreFor(p).score}%</b></li>
                ))}
              </ul>
            </div>
            <span className="lp-step-no">02</span>
            <h3>Discover your match</h3>
            <p>Explore people and properties that align with your requirements.</p>
          </Reveal>

          <Reveal as="article" className="lp-step" delay={280} inView={inView}>
            <div className="lp-step-visual">
              <div className="lp-bubbles">
                <span className="lp-bub in"><Send size={12} /> Interest sent</span>
                <span className="lp-bub ok"><Check size={12} /> Request accepted</span>
                <span className="lp-bub recv">Hey! Are we still on for dinner tonight?</span>
                <span className="lp-bub sent">Yes, 7:30 works.</span>
              </div>
            </div>
            <span className="lp-step-no">03</span>
            <h3>Connect and move in</h3>
            <p>Connect, chat, and find the right place to begin your next chapter.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
