import { Check, Compass, Send } from 'lucide-react'
import Ring from '../landing/Ring'
import { useCountUp } from '../landing/hooks'
import { money, scoreFor } from '../landing/demo'

const COPY = {
  login: { title: 'Your next chapter starts here.', text: 'Reconnect with your search for the right people and the right place to call home.' },
  register: { title: 'Find your people. Find your place.', text: 'Create your account and start discovering flatmates who match your lifestyle.' },
}
const CHIPS = ['Budget', 'Food habits', 'Sleep schedule', 'Cleanliness', 'Work routine', 'Room type']

function LoginVisual({ flatmates }) {
  const p = flatmates[1]
  const m = scoreFor(p)
  const score = useCountUp(m.score, { duration: 1300 })
  return (
    <div className="au-vis" aria-hidden="true">
      <div className="au-item au-v1" style={{ '--d': '.25s' }}>
        <div className="lp-float lp-float-1 lp-card-dark">
          <div className="lp-ring-head">
            <img className="au-ava" src={p.image} alt="" width="52" height="52" />
            <div><strong>{p.name}, {p.age}</strong><span style={{ color: 'var(--on-dark)' }}>{p.role}</span></div>
            <Ring value={score} size={56} stroke={6}>{score}%</Ring>
          </div>
          <div className="lp-loc"><Compass size={13} /> {p.city} · {money(p.budget)}/mo</div>
          <div className="lp-chips">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
        </div>
      </div>
      <div className="au-item au-v2" style={{ '--d': '.5s' }}>
        <div className="lp-float lp-float-2 lp-card-light au-chat">
          <div className="au-chat-head"><img src={p.image} alt="" width="28" height="28" /> <strong>{p.name.split(' ')[0]}</strong><i /></div>
          <span className="lp-bub recv">Hey! Are we still on for dinner tonight?</span>
          <span className="lp-bub sent">Yes, 7:30 works.</span>
        </div>
      </div>
      <div className="au-item au-v3" style={{ '--d': '.8s' }}>
        <div className="lp-float lp-float-3 lp-pill lp-pill-ok"><Check size={14} /> Request accepted</div>
      </div>
    </div>
  )
}

function RegisterVisual({ flatmates, rooms }) {
  const room = rooms[1] || rooms[0]
  return (
    <div className="au-vis" aria-hidden="true">
      <div className="au-item au-r1" style={{ '--d': '.25s' }}>
        <div className="lp-float lp-float-2 lp-card-light">
          <p className="au-card-title">Your profile</p>
          <div className="lp-chips au-chips">
            {CHIPS.map((c, i) => <span key={c} className="au-chip" style={{ '--i': i }}><Check size={12} strokeWidth={3} /> {c}</span>)}
          </div>
        </div>
      </div>
      <div className="au-item au-r2" style={{ '--d': '.5s' }}>
        <div className="lp-float lp-float-1 lp-card-dark">
          <p className="au-card-title au-on-dark">Matches for you</p>
          <ul className="lp-match-list au-matches">
            {flatmates.slice(0, 3).map(f => (
              <li key={f.id}><img src={f.image} alt="" width="30" height="30" /><span>{f.name}</span><b>{scoreFor(f).score}%</b></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="au-item au-r3" style={{ '--d': '.8s' }}>
        <div className="lp-float lp-float-3 lp-card-light lp-room-mini">
          <img src={room.image} alt="" width="84" height="72" />
          <div><strong>{room.title}</strong><span>{room.location}</span><b>{money(room.rent)} <small>/ month</small></b></div>
        </div>
      </div>
    </div>
  )
}

export default function AuthArt({ kind, flatmates, rooms }) {
  const c = COPY[kind]
  return (
    <div className="au-art-inner">
      <div className="au-art-copy">
        <p className="au-art-title">{c.title}</p>
        <p className="au-art-text">{c.text}</p>
      </div>
      {kind === 'register' ? <RegisterVisual flatmates={flatmates} rooms={rooms} /> : <LoginVisual flatmates={flatmates} />}
    </div>
  )
}
