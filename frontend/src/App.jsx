import { useMemo, useState } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { Toaster, toast } from 'sonner'
import {
  ArrowRight, ArrowUpRight, Bath, BarChart3, BedDouble, Building2 as BuildingIcon, CalendarDays, Camera, Check, CheckCircle2, ChevronDown,
  ChevronRight, CircleDollarSign, ClipboardCheck, Clock3, Compass, Heart, Home,
  IndianRupee, KeyRound, Pencil, Plus, Bell,
  Search, Send, Share2, ShieldCheck, SlidersHorizontal, Sparkles, Trash2,
  Users, Wallet, Wifi, X
} from 'lucide-react'
import { Bar, BarChart, CartesianGrid, Cell, LabelList, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import QuestionnairePage from './features/questionnaire/QuestionnairePage'
import ProfileNudge from './features/questionnaire/ProfileNudge'
import RequestsPage from './features/requests/RequestsPage'
import SavedProfilesPage from './features/saved/SavedProfilesPage'
import MyListingsPage from './features/listings/MyListingsPage'
import { calculateCompatibility } from './utils/compatibility'
import IdealFlatmatePage from './features/flatmates/IdealFlatmatePage'
import AuthPage from './features/auth/AuthPage'
import Brand from './components/Brand'
import ProtectedRoute, { PublicOnlyRoute } from './components/ProtectedRoute'
import { AuthProvider, useAuth } from './context/AuthContext'
import AppShell from './components/layout/AppShell'
import MoreMenu from './components/layout/MoreMenu'

const flatmates = [
  { id: 1, name: 'Aarav Mehta', age: 26, role: 'Product Designer', city: 'Bangalore', budget: 18000, score: 96, food: 'Vegetarian', sleep: 'Early bird', cleanliness: 'Very organized', work: 'Working professional', roomType: 'Shared', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=85', tags: ['Early riser', 'Vegetarian', 'Non-smoker'] },
  { id: 2, name: 'Saanvi Rao', age: 24, role: 'Software Engineer', city: 'Bangalore', budget: 22000, score: 91, food: 'No preference', sleep: 'Night owl', cleanliness: 'Moderately organized', work: 'Working professional', roomType: 'Shared', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=85', tags: ['Working professional', 'Pet friendly', 'Clean'] },
  { id: 3, name: 'Kabir Shah', age: 28, role: 'Marketing Manager', city: 'Pune', budget: 16000, score: 88, food: 'Vegetarian', sleep: 'Flexible', cleanliness: 'Relaxed', work: 'Hybrid', roomType: 'Private', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=85', tags: ['Social', 'Vegetarian', 'Flexible'] },
  { id: 4, name: 'Meera Kapoor', age: 25, role: 'UX Researcher', city: 'Mumbai', budget: 20000, score: 84, food: 'Eggetarian', sleep: 'Early bird', cleanliness: 'Very organized', work: 'Work from home', roomType: 'Private', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=500&q=85', tags: ['Fitness', 'Quiet', 'Non-smoker'] },
]

const rooms = [
  { id: 1, title: 'Sunlit 3BHK in Indiranagar', location: 'Indiranagar, Bangalore', rent: 18000, deposit: 54000, rooms: 2, type: 'Flat', image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85', amenities: ['Wi-Fi', 'AC', 'Parking'] },
  { id: 2, title: 'Modern Shared Flat', location: 'Koramangala, Bangalore', rent: 15000, deposit: 45000, rooms: 1, type: 'Flat', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85', amenities: ['Furnished', 'Wi-Fi', 'Gym'] },
  { id: 3, title: 'Calm Home near Koregaon Park', location: 'Koregaon Park, Pune', rent: 17000, deposit: 51000, rooms: 1, type: 'PG', image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85', amenities: ['Meals', 'Laundry', 'Security'] },
]

function Modal({ open,title,onClose,children }) {
  if (!open) return null
  return <div className="modal-backdrop" onMouseDown={onClose}><div className="modal" onMouseDown={e=>e.stopPropagation()}><div className="modal-head"><h3>{title}</h3><button className="icon-btn" onClick={onClose}><X size={18}/></button></div>{children}</div></div>
}

function Landing() {
  return <>
    <header className="landing-nav"><Brand/><nav className="landing-links"><a href="#features">Features</a><a href="#how">How it works</a><a href="#rooms">Popular rooms</a><a href="#about">About</a></nav><div className="nav-actions"><Link className="btn btn-ghost" to="/login">Login</Link><Link className="btn btn-primary" to="/register">Get Started</Link></div></header>
    <main>
      <section className="hero-section">
        <div className="hero-copy"><div className="eyebrow"><Sparkles size={14}/> Trusted by 12,000+ flatmates</div><h1>Find your perfect flatmate.<br/><span>Make every place feel like home.</span></h1><p>Discover compatible roommates, explore affordable accommodation, and manage shared living with one smart platform.</p><div className="hero-actions"><Link className="btn btn-primary btn-large" to="/flatmates">Find a Flatmate <ArrowUpRight size={18}/></Link><Link className="btn btn-secondary btn-large" to="/rooms">Explore Rooms</Link></div><div className="trust-row"><div className="avatar-stack">{flatmates.slice(0,3).map(f=><img key={f.id} src={f.image} alt=""/>)}</div><div><strong>4.9/5</strong><span> from 2,400+ happy users</span></div></div></div>
        <div className="hero-visual"><img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=90" alt="Friends enjoying their shared home"/><div className="match-card"><div className="match-ring">96%</div><div><span>Compatibility match</span><strong>Aarav & You</strong></div></div><div className="floating-stat"><ShieldCheck size={20}/><div><strong>Verified profiles</strong><span>Safe & trusted</span></div></div></div>
      </section>
      <section className="logo-strip"><span>TRUSTED BY COMMUNITY MEMBERS AT</span><strong>Urban Company</strong><strong>airbnb</strong><strong>NestAway</strong><strong>COLIVING.CO</strong></section>
      <section id="features" className="section"><div className="section-heading"><div><span className="section-kicker">Why Smart Flatmate</span><h2>Shared living, simplified</h2></div><p>Everything you need to find a home and keep it running smoothly.</p></div><div className="feature-grid">{[['Match with confidence','Smart compatibility based on lifestyle, routines and preferences.',Users],['Find verified homes','Browse quality spaces with clear pricing and real amenities.',Home],['Stay organised','Split expenses and track chores without awkward reminders.',ClipboardCheck]].map(([title,copy,Icon])=><article className="feature-card" key={title}><div className="feature-icon"><Icon size={22}/></div><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
      <section id="how" className="section section-soft"><div className="section-heading"><div><span className="section-kicker">How it works</span><h2>From search to settled in</h2></div></div><div className="steps-grid">{['Tell us about you','Discover matches','Connect & move in'].map((title,i)=><article className="step" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{['Set your preferences and living style.','Explore compatible people and homes.','Chat, meet and start your shared journey.'][i]}</p></article>)}</div></section>
      <section id="rooms" className="section"><div className="section-heading"><div><span className="section-kicker">Popular accommodations</span><h2>Homes worth exploring</h2></div><Link className="text-link" to="/rooms">View all rooms <ChevronRight size={16}/></Link></div><div className="room-grid">{rooms.map(room=><RoomCard key={room.id} room={room}/>)}</div></section>
      <section id="about" className="testimonial"><blockquote>“Smart Flatmate helped me find not just a room, but people I genuinely enjoy living with.”</blockquote><div><img src={flatmates[1].image} alt="Happy member"/><span><strong>Saanvi Rao</strong><small>Member since 2024</small></span></div></section>
    </main><footer className="footer"><Brand light/><p>Better homes. Better housemates.</p><div><Link to="/flatmates">Find flatmates</Link><Link to="/rooms">Explore rooms</Link><Link to="/login">Login</Link></div></footer>
  </>
}

function RoomCard({ room }) {
  const [saved,setSaved]=useState(false)
  return <article className="room-card"><div className="room-image"><img src={room.image} alt={room.title}/><button className="heart-btn" onClick={()=>setSaved(!saved)} aria-label="Save room"><Heart size={17} fill={saved?'#ef4444':'none'} color={saved?'#ef4444':'#64748b'}/></button></div><div className="room-body"><h3>{room.title}</h3><div className="room-location"><Compass size={13}/>{room.location}</div><div className="amenity-list">{room.amenities.map(a=><span key={a}>{a}</span>)}</div><div className="room-meta"><strong>₹{room.rent.toLocaleString()} <span>/ month</span></strong><Link className="text-link" to={`/rooms/${room.id}`}>View <ChevronRight size={14}/></Link></div></div></article>
}

function Layout({ children }) {
  return <AppShell searchData={{ flatmates, rooms }}>{children}</AppShell>
}

function PageTitle({ eyebrow,title,action }) {
  return <div className="page-title"><div>{eyebrow&&<span className="section-kicker">{eyebrow}</span>}<h1>{title}</h1></div>{action}</div>
}

function FlatmateIllustration() {
  const person = (x, skin, hair, shirt, h = 0) => <g transform={`translate(${x} ${h})`}>
    <path d="M-30 84c0-20 13-30 30-30s30 10 30 30v6h-60z" fill={shirt}/>
    <circle cx="0" cy="30" r="20" fill={skin}/>
    <path d={`M-21 28c0-16 9-24 21-24s21 8 21 24c-8-8-14-11-21-11s-13 3-21 11z`} fill={hair}/>
    <circle cx="-7" cy="33" r="1.8" fill="#2a1f4d"/><circle cx="7" cy="33" r="1.8" fill="#2a1f4d"/>
    <path d="M-6 41q6 5 12 0" stroke="#2a1f4d" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
  </g>
  return <svg className="dash-banner-art" viewBox="0 0 190 96" aria-hidden="true" focusable="false">
    {person(40, '#e9a07a', '#2a1f4d', '#5744f2', 14)}
    {person(150, '#c97d5c', '#1d1538', '#5744f2', 14)}
    {person(95, '#f0b08a', '#2a1f4d', '#8fa8d6', 0)}
  </svg>
}

function Dashboard() {
  const {user}=useAuth();const hour=new Date().getHours();const greeting=hour<12?'Good morning':hour<17?'Good afternoon':'Good evening';const firstName=(user?.fullName||'there').split(' ')[0]
  const [range,setRange]=useState('6')
  const monthData=useMemo(()=>{const now=new Date();return [18,24,21,29,26,32].map((v,i)=>({m:new Date(now.getFullYear(),now.getMonth()-(5-i),1).toLocaleString('en-US',{month:'short'}),v}))},[])
  const chartData=monthData.slice(-Number(range))
  const stats=[['Monthly Rent','₹18,000',Wallet,'violet','Due 05 Nov',CalendarDays],['Shared Expenses','₹6,840',Share2,'blue','This month'],['Pending Payments','₹2,120',Clock3,'green','2 payments'],['Completed Tasks','8',CheckCircle2,'orange','This week']]
  const upcoming=[['Internet bill','Due on 05 Nov','₹600',Wifi],['Monthly rent','Due on 07 Nov','₹6,000',Home]]
  return <>
    <div className="dash-head">
      <div><h1 className="dash-greeting"><span className="dash-hello">{greeting},</span><span className="dash-name">{firstName}! <i aria-hidden="true">👋</i></span></h1><p>Here’s what’s happening with your flatmate journey.</p></div>
      <div className="dash-actions">
        <Link className="sf-btn sf-btn-primary" to="/flatmates"><Users size={20}/>Find Flatmates<ArrowRight size={18}/></Link>
        <Link className="sf-btn sf-btn-light" to="/rooms"><Home size={20}/>Find a Room</Link>
        <MoreMenu items={[{label:'List my room',to:'/listings',icon:BuildingIcon,roles:['poster','admin']},{label:'Add expense',to:'/expenses',icon:Plus}]}/>
      </div>
    </div>
    <ProfileNudge/>
    <div className="stat-grid">{stats.map(([label,value,Icon,tone,note,NoteIcon])=><article className="stat-card" key={label}><div className={`stat-icon tone-${tone}`}><Icon size={24}/></div><div><span>{label}</span><strong>{value}</strong><small>{NoteIcon&&<NoteIcon size={14}/>}{note}</small></div></article>)}</div>
    <div className="dash-grid">
      <section className="dash-panel"><div className="dash-panel-head"><div className="dash-title"><span className="dash-tile"><BarChart3 size={22}/></span><div><h3>Household Spending</h3><p>Monthly spending trend</p></div></div><label className="range-select"><span className="sr-only">Time range</span><select value={range} onChange={e=>setRange(e.target.value)}><option value="3">Last 3 months</option><option value="6">Last 6 months</option></select><ChevronDown size={16}/></label></div>
        <div className="dash-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartData} margin={{top:26,right:6,left:-6,bottom:0}} barCategoryGap="20%"><CartesianGrid vertical={false} stroke="#ebe9fb"/><XAxis dataKey="m" axisLine={false} tickLine={false} tick={{fill:'#5b5990',fontSize:14}} dy={6}/><YAxis axisLine={false} tickLine={false} domain={[0,32]} ticks={[0,8,16,24,32]} tickFormatter={v=>v?`${v}k`:'0'} tick={{fill:'#5b5990',fontSize:14}} width={44}/><Tooltip cursor={{fill:'rgba(87,68,242,.07)'}} formatter={v=>[`₹${v},000`,'Spent']} contentStyle={{borderRadius:12,border:'1px solid #e8e6fa',boxShadow:'0 8px 24px rgba(50,40,130,.12)'}}/><Bar dataKey="v" fill="#5f4ef1" radius={[8,8,0,0]} maxBarSize={110}><LabelList dataKey="v" position="top" formatter={v=>`₹${v}k`} style={{fontWeight:700,fontSize:14,fill:'#14123a'}}/></Bar></BarChart></ResponsiveContainer></div>
      </section>
      <section className="dash-panel"><div className="dash-panel-head"><div className="dash-title"><span className="dash-tile"><CalendarDays size={22}/></span><h3>Upcoming Payments</h3></div><Link className="dash-link" to="/expenses">View all <ArrowRight size={16}/></Link></div>
        <div className="pay-list">{upcoming.map(([title,due,amount,Icon])=><div key={title}><span className="dash-tile lg"><Icon size={24}/></span><div><strong>{title}</strong><small>{due}</small></div><strong className="pay-amount">{amount}</strong></div>)}</div>
      </section>
    </div>
    <section className="dash-banner"><FlatmateIllustration/><div><h3>Find your perfect flatmates</h3><p>Answer a few questions and get matched with compatible people.</p></div><Link className="sf-btn sf-btn-primary" to="/find-ideal-flatmate">Start Questionnaire<ArrowRight size={18}/></Link></section>
    <div className="dash-grid lower"><section className="dash-panel"><div className="dash-panel-head"><div className="dash-title"><span className="dash-tile"><Users size={22}/></span><div><h3>Recommended flatmates</h3><p>Picked for you</p></div></div><Link className="dash-link" to="/flatmates">View all <ArrowRight size={16}/></Link></div><div className="mini-profile-grid">{flatmates.slice(0,3).map(f=><article key={f.id}><img src={f.image} alt={f.name}/><div><strong>{f.name}</strong><small>{f.role}</small></div><span>{f.score}%</span></article>)}</div></section><section className="dash-panel"><div className="dash-panel-head"><div className="dash-title"><span className="dash-tile"><ClipboardCheck size={22}/></span><div><h3>Pending chores</h3><p>Around the house</p></div></div><Link className="dash-link" to="/tasks">View all <ArrowRight size={16}/></Link></div><div className="task-list"><div><span className="task-dot purple"/><div><strong>Clean common kitchen</strong><small>Assigned to Aarav · Today</small></div><span className="priority">High</span></div><div><span className="task-dot amber"/><div><strong>Buy grocery supplies</strong><small>Assigned to Saanvi · Tomorrow</small></div><span className="priority medium">Medium</span></div></div></section></div>
  </>
}

function Flatmates() {
  const [city,setCity]=useState('All cities');const [budget,setBudget]=useState('Any budget');const [interest,setInterest]=useState([])
  const filtered=useMemo(() => flatmates.filter((f) => {
    const matchesCity = city === 'All cities' || f.city === city
    const matchesBudget = budget === 'Any budget'
      || (budget === 'Under ₹18k' && f.budget < 18000)
      || (budget === '₹18k–₹22k' && f.budget >= 18000 && f.budget <= 22000)
    return matchesCity && matchesBudget
  }), [city, budget])
  return <><PageTitle eyebrow="Discover" title="Find your ideal flatmate" action={<Link className="btn btn-primary" to="/find-ideal-flatmate"><SlidersHorizontal size={16}/>Ideal flatmate questionnaire</Link>}/><div className="filter-bar"><label><Search size={15}/><input placeholder="Search city or locality"/></label><select value={city} onChange={e=>setCity(e.target.value)}><option>All cities</option><option>Bangalore</option><option>Pune</option><option>Mumbai</option></select><select value={budget} onChange={e=>setBudget(e.target.value)}><option>Any budget</option><option>Under ₹18k</option><option>₹18k–₹22k</option></select><select><option>All occupations</option><option>Engineer</option><option>Designer</option></select></div><div className="discovery-grid">{filtered.map(f=><article className="flatmate-card" key={f.id}><div className="profile-photo"><img src={f.image} alt={f.name}/><span>{f.score}% match</span></div><div className="flatmate-body"><div className="flatmate-title"><div><h3>{f.name}, {f.age}</h3><p>{f.role}</p></div><button className="icon-btn" onClick={()=>toast.success('Profile saved')}><Heart size={17}/></button></div><div className="location-line"><Compass size={13}/>{f.city}<span>•</span>₹{f.budget.toLocaleString()}/mo</div><div className="tag-row">{f.tags.map(t=><span key={t}>{t}</span>)}</div><div className="card-actions"><Link className="btn btn-secondary" to={`/flatmates/${f.id}`}>View profile</Link><button className={`btn ${interest.includes(f.id)?'btn-success':'btn-primary'}`} onClick={()=>{setInterest([...interest,f.id]);toast.success(`Interest sent to ${f.name}`)}}>{interest.includes(f.id)?<><Check size={15}/>Interest sent</>:<><Send size={15}/>Send interest</>}</button></div></div></article>)}</div></>
}

function FlatmateProfile() {
  const { id } = useParams()
  const profile = flatmates.find(person => person.id === Number(id)) || flatmates[0]
  const match = calculateCompatibility(
    { budgetMax: 22000, city: 'Bangalore', food: 'Vegetarian', sleep: 'Early bird', cleanliness: 'Very organized', work: 'Working professional', roomType: 'Shared' },
    profile,
  )
  return <><button className="back-link" onClick={()=>history.back()}><ChevronRight size={16}/> Back to discovery</button><div className="profile-detail"><aside><img src={profile.image} alt={profile.name}/><h1>{profile.name}, {profile.age}</h1><p>{profile.role}</p><div className="profile-location"><Compass size={14}/>{profile.city} · Budget ₹{profile.budget.toLocaleString('en-IN')}</div><button className="btn btn-primary btn-full" onClick={()=>toast.success('Interest sent')}>Send interest</button><button className="btn btn-secondary btn-full trust-button" onClick={()=>toast.success('Use the report or block dialog in safety settings')}>Report / block profile</button></aside><section><div className="compatibility-head"><div><span className="section-kicker">Transparent match score</span><h2>{match.score}% compatibility</h2></div><div className="match-ring large">{match.score}%</div></div><div className="compatibility-bars">{match.dimensions.map(({label,score})=><div key={label}><span>{label}</span><div><i style={{width:`${score}%`}}/></div><strong>{score}%</strong></div>)}</div><p className="score-note">Score calculated from your selected preferences and the profile values shown. It is a recommendation aid, not a guarantee of compatibility.</p><div className="intro-box"><h3>About {profile.name.split(' ')[0]}</h3><p>Shared-living preferences and routine details are available for review. This transparent overview highlights lifestyle, budget and accommodation alignment.</p></div></section></div></>
}

function Rooms() {
  const [city,setCity]=useState('All cities');const [type,setType]=useState('Any type')
  const filtered=rooms.filter(r=>(city==='All cities'||r.location.includes(city))&&(type==='Any type'||r.type===type))
  return <><PageTitle eyebrow="Properties" title="Explore rooms" action={<button className="btn btn-secondary"><SlidersHorizontal size={16}/>Filters</button>}/><div className="filter-bar"><label><Search size={15}/><input placeholder="Search city or locality"/></label><select value={city} onChange={e=>setCity(e.target.value)}><option>All cities</option><option>Bangalore</option><option>Pune</option></select><select><option>₹10k – ₹25k</option></select><select value={type} onChange={e=>setType(e.target.value)}><option>Any type</option><option>Flat</option><option>PG</option></select><select><option>Any furnishing</option><option>Furnished</option></select></div><div className="discovery-grid">{filtered.map(r=><RoomCard key={r.id} room={r}/>)}</div></>
}

function RoomDetail() {
  const room=rooms[0]
  return <><button className="back-link" onClick={()=>history.back()}><ChevronRight size={16}/> Back to rooms</button><div className="room-detail-grid"><section><div className="gallery"><img src={room.image} alt={room.title}/><img src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=700&q=85" alt="Living room"/><img src="https://images.unsplash.com/photo-1560185009-5bf5a9a5f288?auto=format&fit=crop&w=700&q=85" alt="Bedroom"/></div><h1>{room.title}</h1><p className="room-location"><Compass size={14}/>{room.location}</p><div className="property-stats"><div><BedDouble size={18}/><span><strong>2</strong>Available rooms</span></div><div><Bath size={18}/><span><strong>2</strong>Bathrooms</span></div><div><IndianRupee size={18}/><span><strong>₹54k</strong>Deposit</span></div></div><div className="intro-box"><h3>About this place</h3><p>A bright, thoughtfully furnished home in a connected neighbourhood. Close to cafés, metro access and everyday essentials, with a calm and respectful shared-living environment.</p></div></section><aside className="booking-card"><span>Monthly rent</span><h2>₹18,000 <small>/ month</small></h2><div className="booking-row"><span>Security deposit</span><strong>₹54,000</strong></div><button className="btn btn-primary btn-full" onClick={()=>toast.success('Owner contacted')}>Contact owner</button><button className="btn btn-secondary btn-full" onClick={()=>toast.success('Saved to favourites')}>Save to favourites</button></aside></div></>
}

function MyFlat() {
  return <><PageTitle eyebrow="Home" title="Greenwood Apartment" action={<button className="btn btn-primary" onClick={()=>toast.success('Invitation link copied')}><Plus size={16}/>Invite flatmate</button>}/><div className="flat-hero"><img src="https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=85" alt="Greenwood apartment"/><div><span className="section-kicker">Active flat</span><h2>Greenwood Apartment</h2><p>12th Main, Indiranagar, Bangalore</p></div></div><div className="summary-grid four"><div className="summary-card"><span>Flatmates</span><strong>4</strong></div><div className="summary-card"><span>Monthly rent</span><strong>₹24,000</strong></div><div className="summary-card"><span>Your share</span><strong>₹6,000</strong></div><div className="summary-card"><span>Lease ends</span><strong>Mar 2027</strong></div></div><div className="dashboard-grid lower"><section className="panel"><div className="panel-head"><h3>Members</h3></div><div className="member-list">{flatmates.slice(0,3).map((f,i)=><div key={f.id}><img src={f.image} alt={f.name}/><div><strong>{f.name}</strong><small>{i===0?'Room 1 · Primary member':'Room '+(i+1)+' · Flatmate'}</small></div><span className="online-dot"/></div>)}</div></section><section className="panel"><div className="panel-head"><h3>House rules</h3></div><div className="rules">{['No smoking inside','Quiet hours after 11 PM','Clean shared spaces after use','Guests must be approved'].map(r=><div key={r}><CheckCircle2 size={16}/>{r}</div>)}</div></section></div></>
}

function Expenses() {
  const [open,setOpen]=useState(false)
  const [expenses,setExpenses]=useState([{id:1,title:'Monthly rent',category:'Rent',amount:24000,paid:'Yash',date:'01 Nov 2026'},{id:2,title:'Electricity bill',category:'Electricity',amount:3200,paid:'Aarav',date:'29 Oct 2026'},{id:3,title:'Groceries',category:'Groceries',amount:2800,paid:'Saanvi',date:'27 Oct 2026'}])
  const [form,setForm]=useState({title:'',amount:'',category:'Rent',paid:'Yash',date:'2026-11-04'})
  const [splitMethod,setSplitMethod]=useState('Equal')
  const addExpense=e=>{e.preventDefault();const amount=Number(form.amount);if(!form.title||amount<=0)return toast.error('Enter a title and valid amount');setExpenses([{id:Date.now(),title:form.title,category:form.category,amount,paid:form.paid,date:new Date(form.date).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})},...expenses]);setOpen(false);setForm({title:'',amount:'',category:'Rent',paid:'Yash',date:'2026-11-04'});toast.success('Expense added')}
  const pie=[{name:'Rent',value:24000},{name:'Groceries',value:2800},{name:'Utilities',value:3200},{name:'Internet',value:1200}]
  const colors=['#5744f2','#8b5cf6','#22c55e','#f59e0b']
  return <><PageTitle eyebrow="Money" title="Expense management" action={<button className="btn btn-primary" onClick={()=>setOpen(true)}><Plus size={16}/>Add expense</button>}/><div className="summary-grid"><div className="summary-card"><span>Total expenses</span><strong>₹38,420</strong><small>This month</small></div><div className="summary-card"><span>Your contribution</span><strong>₹12,600</strong><small>33% of total</small></div><div className="summary-card"><span>You owe</span><strong>₹2,120</strong><small>Across 2 people</small></div><div className="summary-card"><span>Others owe you</span><strong>₹4,480</strong><small>Ready to settle</small></div></div><div className="dashboard-grid"><section className="panel"><div className="panel-head"><h3>Category spend</h3></div><div className="chart-wrap pie"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={pie} dataKey="value" innerRadius={58} outerRadius={82} paddingAngle={3}>{pie.map((_,i)=><Cell key={i} fill={colors[i]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer></div></section><section className="panel"><div className="panel-head"><h3>Settlements</h3></div><div className="settlement"><div><img src={flatmates[1].image} alt=""/><div><strong>Saanvi Rao</strong><small>Owes you</small></div><strong>₹1,480</strong><button onClick={()=>toast.success('Marked as paid')}>Mark paid</button></div><div><img src={flatmates[2].image} alt=""/><div><strong>Kabir Shah</strong><small>Owes you</small></div><strong>₹3,000</strong><button onClick={()=>toast.success('Marked as paid')}>Mark paid</button></div></div></section></div><section className="panel table-panel"><div className="panel-head"><h3>Expense history</h3></div><div className="table-wrap"><table><thead><tr><th>Expense</th><th>Category</th><th>Paid by</th><th>Date</th><th>Amount</th><th/></tr></thead><tbody>{expenses.map(e=><tr key={e.id}><td><strong>{e.title}</strong></td><td><span className="category-pill">{e.category}</span></td><td>{e.paid}</td><td>{e.date}</td><td><strong>₹{e.amount.toLocaleString()}</strong></td>  <td><button className="icon-btn" onClick={()=>{if(window.confirm(`Delete "${e.title}"?`)){setExpenses(expenses.filter(x=>x.id!==e.id));toast.success('Expense deleted')}}}><Trash2 size={15}/></button></td></tr>)}</tbody></table></div></section><Modal open={open} title="Add expense" onClose={()=>setOpen(false)}><form className="modal-form" onSubmit={addExpense}><label>Expense title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Internet bill"/></label><div className="form-grid"><label>Amount<input required type="number" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} placeholder="0"/></label><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{['Rent','Electricity','Groceries','Internet','Maintenance','Other'].map(v=><option key={v}>{v}</option>)}</select></label></div><div className="form-grid"><label>Paid by<select value={form.paid} onChange={e=>setForm({...form,paid:e.target.value})}>{['Yash','Aarav','Saanvi','Kabir'].map(v=><option key={v}>{v}</option>)}</select></label><label>Date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label></div>  <label>Split method<select value={splitMethod} onChange={e=>setSplitMethod(e.target.value)}><option>Equal</option><option>Custom amount</option><option>Percentage</option></select></label><label>Split between<div className="split-options">{flatmates.slice(0,3).map(f=><label key={f.id}><input type="checkbox" defaultChecked/>{f.name.split(' ')[0]}</label>)}</div></label><button className="btn btn-primary btn-full">Add expense</button></form></Modal></>
}

function Tasks() {
  const [open,setOpen]=useState(false)
  const [tasks,setTasks]=useState([{id:1,title:'Clean the common kitchen',person:'Aarav',due:'Today',priority:'High',done:false},{id:2,title:'Buy grocery supplies',person:'Saanvi',due:'Tomorrow',priority:'Medium',done:false},{id:3,title:'Take out recycling',person:'Yash',due:'Yesterday',priority:'Low',done:true},{id:4,title:'Clean bathroom',person:'Kabir',due:'06 Nov',priority:'High',done:false}])
  const [title,setTitle]=useState('')
  const addTask=e=>{e.preventDefault();if(!title.trim())return;setTasks([{id:Date.now(),title,person:'Yash',due:'08 Nov',priority:'Medium',done:false},...tasks]);setTitle('');setOpen(false);toast.success('Task created')}
  return <><PageTitle eyebrow="Household" title="Tasks & chores" action={<button className="btn btn-primary" onClick={()=>setOpen(true)}><Plus size={16}/>Create task</button>}/><div className="summary-grid four"><div className="summary-card"><span>Total tasks</span><strong>{tasks.length}</strong></div><div className="summary-card"><span>Completed</span><strong>{tasks.filter(t=>t.done).length}</strong></div><div className="summary-card"><span>Pending</span><strong>{tasks.filter(t=>!t.done).length}</strong></div><div className="summary-card"><span>Overdue</span><strong>1</strong></div></div><div className="task-layout"><section className="panel"><div className="panel-head"><h3>Weekly chores</h3><div className="week-nav"><button>‹</button><button>›</button></div></div><div className="week-calendar">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,i)=><div className={i===2?'selected':''} key={d}><span>{d}</span><strong>{3+i}</strong></div>)}</div><div className="task-list full">{tasks.map(t=><div key={t.id} className={t.done?'done':''}><button className="task-check" onClick={()=>setTasks(tasks.map(x=>x.id===t.id?{...x,done:!x.done}:x))}>{t.done&&<Check size={14}/>}</button><div><strong>{t.title}</strong><small>{t.person} · {t.due}</small></div>  <span className={`priority ${t.priority==='Medium'?'medium':t.priority==='Low'?'low':''}`}>{t.priority}</span><button className="icon-btn task-edit" onClick={()=>{setTitle(t.title);setOpen(true)}}><Pencil size={14}/></button><button className="icon-btn" onClick={()=>{if(window.confirm(`Delete "${t.title}"?`)){setTasks(tasks.filter(x=>x.id!==t.id));toast.success('Task deleted')}}}><Trash2 size={14}/></button></div>)}</div></section><section className="panel"><div className="panel-head"><h3>Task distribution</h3></div><div className="distribution">{flatmates.slice(0,3).map((f,i)=><div key={f.id}><img src={f.image} alt=""/><span>{f.name.split(' ')[0]}</span><div><i style={{width:[72,58,43][i]+'%'}}/></div><strong>{[6,5,4][i]} tasks</strong></div>)}</div></section></div><Modal open={open} title="Create task" onClose={()=>setOpen(false)}><form className="modal-form" onSubmit={addTask}><label>Task title<input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Mop the kitchen"/></label><div className="form-grid"><label>Assigned member<select><option>Yash</option><option>Aarav</option><option>Saanvi</option></select></label><label>Due date<input type="date"/></label></div><div className="form-grid"><label>Priority<select><option>Medium</option><option>High</option><option>Low</option></select></label><label>Category<select><option>Cleaning</option><option>Cooking</option><option>Grocery Shopping</option></select></label></div><button className="btn btn-primary btn-full">Create task</button></form></Modal></>
}

function Messages() {
  const [active,setActive]=useState(flatmates[0]);const [text,setText]=useState('');const [sent,setSent]=useState([])
  const send=e=>{e.preventDefault();if(!text.trim())return;setSent([...sent,text]);setText('')}
  return <><PageTitle eyebrow="Chat" title="Messages"/><div className="chat-shell"><aside className="chat-list"><div className="chat-search"><Search size={15}/><input placeholder="Search conversations"/></div>{flatmates.slice(0,3).map((f,i)=><button className={active.id===f.id?'active':''} key={f.id} onClick={()=>setActive(f)}><img src={f.image} alt={f.name}/><div><strong>{f.name}</strong><small>{i===0?'See you at 7?':i===1?'Added the grocery list':'Thanks for the update'}</small></div><span>{i===0?'2m':'1h'}<i className={i===0?'online':''}/></span></button>)}</aside><section className="conversation"><header><img src={active.image} alt={active.name}/><div><strong>{active.name}</strong><small><i/> Online</small></div></header><div className="message-area"><div className="date-separator">Today</div><div className="bubble received">Hey Yash! Are we still on for dinner tonight?</div><div className="bubble sent">Yes — 7:30 works well. I’ll get groceries on the way.</div><div className="bubble received">Perfect. I’ll handle the cooking.</div>{sent.map((m,i)=><div className="bubble sent" key={i}>{m}</div>)}</div><form className="message-input" onSubmit={send}><input value={text} onChange={e=>setText(e.target.value)} placeholder={`Message ${active.name.split(' ')[0]}...`}/><button className="btn btn-primary" aria-label="Send message"><Send size={16}/></button></form></section></div></>
}

function Notifications() {
  const [items,setItems]=useState([
    {id:1,title:'Aarav sent you an interest request',text:'Aarav has expressed interest in living with you.',time:'5 min ago',read:false,icon:Users},
    {id:2,title:'Monthly rent reminder',text:'Rent for Greenwood Apartment is due on 05 Nov.',time:'1 hour ago',read:false,icon:IndianRupee},
    {id:3,title:'Saanvi added an expense',text:'Groceries · ₹2,800 was added to shared expenses.',time:'Yesterday',read:true,icon:CircleDollarSign},
    {id:4,title:'New task assigned',text:'You are assigned to clean the bathroom.',time:'Yesterday',read:true,icon:ClipboardCheck},
  ])
  return <><PageTitle eyebrow="Inbox" title="Notifications" action={<button className="btn btn-secondary" onClick={()=>{setItems(items.map(i=>({...i,read:true})));toast.success('All notifications marked as read')}}><Check size={16}/>Mark all read</button>}/><div className="notification-list">{items.map(n=>{const Icon=n.icon;return <button className={`notification-row ${n.read?'read':''}`} key={n.id} onClick={()=>setItems(items.map(i=>i.id===n.id?{...i,read:true}:i))}><div className="notification-icon"><Icon size={18}/></div><div><strong>{n.title}</strong><p>{n.text}</p><small>{n.time}</small></div>{!n.read&&<span className="unread-dot"/>}</button>})}</div><button className="clear-btn" onClick={()=>{setItems([]);toast.success('Notifications cleared')}}>Clear all notifications</button></>
}

function Profile() {
  const {user}=useAuth()
  const [saved,setSaved]=useState(false)
  return <><PageTitle eyebrow="Account" title="My profile" action={<button className="btn btn-primary" onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2000);toast.success('Profile changes saved')}}>{saved?<><Check size={16}/>Saved</>:<><Pencil size={16}/>Save changes</>}</button>}/><div className="profile-settings-grid"><aside className="panel profile-side"><div className="profile-photo-editor"><img src={flatmates[0].image} alt={user?.fullName||"Profile"}/><button><Camera size={15}/></button></div>  <h2>{user?.fullName}</h2><p>Product Designer</p><div className="verification-row"><span><CheckCircle2 size={14}/>Email verified</span><span><ShieldCheck size={14}/>Profile verified</span></div><div className="profile-completion"><div><span>Profile strength</span><strong>92%</strong></div><progress value="92" max="100"/></div></aside><section className="panel profile-form"><h3>Personal information</h3><div className="form-grid"><label>Full name<input defaultValue={user?.fullName}/></label><label>Email<input type="email" defaultValue={user?.email} readOnly/></label><label>Phone number<input defaultValue={user?.phone}/></label><label>City<select defaultValue="Bangalore"><option>Bangalore</option><option>Pune</option><option>Mumbai</option></select></label></div><h3>Accommodation preferences</h3><div className="form-grid"><label>Monthly budget<select><option>₹15,000 – ₹20,000</option></select></label><label>Move-in date<input type="date" defaultValue="2026-11-15"/></label></div></section></div></>
}

function Settings() {
  const [toggles,setToggles]=useState({rent:true,expense:true,message:true,marketing:false,private:true})
  const toggle=k=>setToggles({...toggles,[k]:!toggles[k]})
  return <><PageTitle eyebrow="Preferences" title="Settings"/><div className="settings-grid"><section className="panel settings-section"><h3><KeyRound size={17}/>Password & security</h3><div className="settings-row"><div><strong>Password</strong><small>Last changed 3 months ago</small></div><button className="btn btn-secondary" onClick={()=>toast.success('Password change flow opened')}>Change</button></div><div className="settings-row"><div><strong>Two-factor authentication</strong><small>Add another layer of security</small></div><button className="switch active" onClick={()=>toast.success('Security settings updated')}><span/></button></div></section><section className="panel settings-section"><h3><Bell size={17}/>Notifications</h3>{[['rent','Rent reminders'],['expense','Expense updates'],['message','New messages'],['marketing','Product updates']].map(([k,label])=><div className="settings-row" key={k}><div><strong>{label}</strong></div><button className={`switch ${toggles[k]?'active':''}`} onClick={()=>toggle(k)}><span/></button></div>)}</section><section className="panel settings-section"><h3><ShieldCheck size={17}/>Privacy</h3><div className="settings-row"><div><strong>Private profile</strong><small>Only approved contacts can view details</small></div><button className={`switch ${toggles.private?'active':''}`} onClick={()=>toggle('private')}><span/></button></div></section></div></>
}

function App() {
  return <BrowserRouter><AuthProvider><Toaster position="top-right" richColors/><Routes>
    <Route path="/" element={<Landing/>}/>
    <Route path="/login" element={<PublicOnlyRoute><AuthPage mode="login"/></PublicOnlyRoute>}/>
    <Route path="/register" element={<PublicOnlyRoute><AuthPage mode="register"/></PublicOnlyRoute>}/>
    <Route path="/forgot-password" element={<AuthPage mode="forgot"/>}/>
    <Route path="/reset-password" element={<AuthPage mode="reset"/>}/>
    <Route path="/onboarding" element={<ProtectedRoute><QuestionnairePage stage="stage1"/></ProtectedRoute>}/>
    <Route path="/complete-profile" element={<ProtectedRoute><QuestionnairePage stage="groupA"/></ProtectedRoute>}/>
    <Route path="/deepen-profile" element={<ProtectedRoute><QuestionnairePage stage="groupB"/></ProtectedRoute>}/>
    <Route path="/dashboard" element={<ProtectedRoute require="stage1"><Layout><Dashboard/></Layout></ProtectedRoute>}/>
    <Route path="/flatmates" element={<ProtectedRoute require="groupA"><Layout><Flatmates/></Layout></ProtectedRoute>}/>
    <Route path="/find-ideal-flatmate" element={<ProtectedRoute require="groupA"><Layout><IdealFlatmatePage/></Layout></ProtectedRoute>}/>
    <Route path="/flatmates/:id" element={<ProtectedRoute require="groupA"><Layout><FlatmateProfile/></Layout></ProtectedRoute>}/>
    <Route path="/saved" element={<ProtectedRoute require="stage1"><Layout><SavedProfilesPage/></Layout></ProtectedRoute>}/>
    <Route path="/requests" element={<ProtectedRoute require="stage1"><Layout><RequestsPage/></Layout></ProtectedRoute>}/>
    <Route path="/rooms" element={<ProtectedRoute require="stage1"><Layout><Rooms/></Layout></ProtectedRoute>}/>
    <Route path="/rooms/:id" element={<ProtectedRoute require="stage1"><Layout><RoomDetail/></Layout></ProtectedRoute>}/>
    <Route path="/listings" element={<ProtectedRoute roles={['poster','admin']}><Layout><MyListingsPage/></Layout></ProtectedRoute>}/>
    <Route path="/my-flat" element={<ProtectedRoute require="stage1"><Layout><MyFlat/></Layout></ProtectedRoute>}/>
    <Route path="/expenses" element={<ProtectedRoute require="stage1"><Layout><Expenses/></Layout></ProtectedRoute>}/>
    <Route path="/tasks" element={<ProtectedRoute require="stage1"><Layout><Tasks/></Layout></ProtectedRoute>}/>
    <Route path="/messages" element={<ProtectedRoute require="stage1"><Layout><Messages/></Layout></ProtectedRoute>}/>
    <Route path="/notifications" element={<ProtectedRoute require="stage1"><Layout><Notifications/></Layout></ProtectedRoute>}/>
    <Route path="/profile" element={<ProtectedRoute require="stage1"><Layout><Profile/></Layout></ProtectedRoute>}/>
    <Route path="/settings" element={<ProtectedRoute require="stage1"><Layout><Settings/></Layout></ProtectedRoute>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></AuthProvider></BrowserRouter>
}

export default App
