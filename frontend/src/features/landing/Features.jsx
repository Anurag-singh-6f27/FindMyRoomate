import { Link } from 'react-router-dom'
import { ArrowUpRight, Bookmark, Building2, ClipboardCheck, Heart, MessageSquare, SlidersHorizontal, Users, Wallet } from 'lucide-react'
import { Reveal } from './Ring'
import { useInView } from './hooks'
import { scoreFor } from './demo'

function Tile({ to, cls, icon: Icon, title, copy, delay, inView, children }) {
  return (
    <Reveal className={`lp-tile ${cls}`} delay={delay} inView={inView}>
      <Link to={to} className="lp-tile-link">
        <span className="lp-tile-top"><span className="lp-icon"><Icon size={18} /></span><ArrowUpRight size={18} className="lp-tile-arrow" /></span>
        <h3>{title}</h3><p>{copy}</p>
        {children}
      </Link>
    </Reveal>
  )
}

export default function Features({ flatmates }) {
  const [ref, inView] = useInView({ threshold: 0.1 })
  return (
    <section className="lp-section lp-features" id="features">
      <div className="lp-wrap" ref={ref}>
        <h2 className="lp-h2 lp-narrow">Everything you need in one place</h2>
        <div className="lp-bento">
          <Tile inView={inView} to="/flatmates" cls="t-discover" icon={Users} title="Flatmate discovery" copy="Browse people by city, budget and lifestyle, each with a match score you can read." delay={0}>
            <div className="lp-faces" aria-hidden="true">
              {flatmates.map(f => <span key={f.id}><img src={f.image} alt="" width="44" height="44" loading="lazy" /><b>{scoreFor(f).score}%</b></span>)}
            </div>
          </Tile>
          <Tile inView={inView} to="/find-ideal-flatmate" cls="t-match" icon={SlidersHorizontal} title="Profile matching" copy="Describe your ideal flatmate, choose what matters most, and get recommendations with reasons." delay={90} />
          <Tile inView={inView} to="/saved" cls="t-saved" icon={Bookmark} title="Saved profiles" copy="Keep promising people in one place and come back when you’re ready." delay={0} />
          <Tile inView={inView} to="/requests" cls="t-req" icon={Heart} title="Connection requests" copy="Send interest, then track what’s pending or accepted.">
            <div className="lp-status" aria-hidden="true"><span className="pending">Pending</span><span className="accepted">Accepted</span></div>
          </Tile>
          <Tile inView={inView} to="/messages" cls="t-msg" icon={MessageSquare} title="Messaging" copy="Chat with people you’ve connected with." delay={180} />
          <Tile inView={inView} to="/rooms" cls="t-rooms" icon={Building2} title="Property listings" copy="Search rooms and flats by city, rent and type. Listing posters manage their own properties too." delay={0} />
          <Tile inView={inView} to="/my-flat" cls="t-house" icon={Wallet} title="Household management" copy="Once you’ve moved in, split expenses, share chores and keep your flat’s details together." delay={90}>
            <div className="lp-chips" aria-hidden="true"><span><Wallet size={12} /> Expenses</span><span><ClipboardCheck size={12} /> Tasks &amp; chores</span></div>
          </Tile>
        </div>
      </div>
    </section>
  )
}
