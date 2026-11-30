import { Heart, MapPin } from 'lucide-react'
import { toast } from 'sonner'

const saved = [
  { name: 'Aarav Mehta', age: 26, role: 'Product Designer', city: 'Bangalore', budget: 18000, score: 96, image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=85' },
  { name: 'Meera Kapoor', age: 25, role: 'UX Researcher', city: 'Mumbai', budget: 20000, score: 84, image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=85' },
]

export default function SavedProfilesPage() {
  return <><div className="page-title"><div><span className="section-kicker">Shortlist</span><h1>Saved profiles</h1></div></div><div className="discovery-grid">{saved.map(profile => <article className="flatmate-card" key={profile.name}><div className="profile-photo"><img src={profile.image} alt={profile.name}/><span>{profile.score}% match</span></div><div className="flatmate-body"><div className="flatmate-title"><div><h3>{profile.name}, {profile.age}</h3><p>{profile.role}</p></div><button className="icon-btn" onClick={() => toast.success('Removed from saved profiles')}><Heart size={17} fill="#ef4444" color="#ef4444"/></button></div><div className="location-line"><MapPin size={13}/>{profile.city} · ₹{profile.budget.toLocaleString()}/month</div><div className="card-actions"><button className="btn btn-secondary" onClick={() => toast.success('Profile opened')}>View profile</button><button className="btn btn-primary" onClick={() => toast.success('Interest sent')}>Express interest</button></div></div></article>)}</div></>
}
