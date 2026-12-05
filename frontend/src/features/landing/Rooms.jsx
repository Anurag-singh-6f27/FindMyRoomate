import { Link } from 'react-router-dom'
import { ArrowRight, BedDouble, Compass } from 'lucide-react'
import { Reveal } from './Ring'
import { useInView } from './hooks'
import { money } from './demo'

function RoomTile({ room, big }) {
  return (
    <Link to={`/rooms/${room.id}`} className={`lp-room ${big ? 'lp-room-big' : ''}`}>
      <div className="lp-room-img"><img src={room.image} alt={room.title} loading="lazy" width={big ? 900 : 360} height={big ? 700 : 280} /><span className="lp-room-type">{room.type}</span></div>
      <div className="lp-room-body">
        <h3>{room.title}</h3>
        <p className="lp-room-loc"><Compass size={13} /> {room.location}</p>
        <div className="lp-chips">{room.amenities.map(a => <span key={a}>{a}</span>)}</div>
        <div className="lp-room-foot">
          <b>{money(room.rent)} <small>/ month</small></b>
          <span><BedDouble size={14} /> {room.rooms} {room.rooms === 1 ? 'room' : 'rooms'} available</span>
        </div>
      </div>
    </Link>
  )
}

export default function Rooms({ rooms }) {
  const [ref, inView] = useInView({ threshold: 0.15 })
  const [first, ...rest] = rooms
  return (
    <section className="lp-section lp-rooms" id="rooms">
      <div className="lp-wrap" ref={ref}>
        <div className="lp-rooms-head">
          <h2 className="lp-h2">Homes, alongside the people you’d share them with.</h2>
          <Link className="lp-textlink" to="/rooms">Explore all rooms <ArrowRight size={16} /></Link>
        </div>
        <div className="lp-rooms-grid">
          <Reveal className="lp-rooms-a" inView={inView}><RoomTile room={first} big /></Reveal>
          {rest.slice(0, 2).map((r, i) => <Reveal key={r.id} className={`lp-rooms-${i ? 'c' : 'b'}`} delay={(i + 1) * 120} inView={inView}><RoomTile room={r} /></Reveal>)}
        </div>
      </div>
    </section>
  )
}
