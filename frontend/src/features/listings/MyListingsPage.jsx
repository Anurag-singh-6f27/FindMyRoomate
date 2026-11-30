import { useState } from 'react'
import { Building2, Plus, X } from 'lucide-react'
import { toast } from 'sonner'

export default function MyListingsPage() {
  const [open, setOpen] = useState(false)
  const [listings, setListings] = useState([{ id: 1, title: 'Sunlit 3BHK in Indiranagar', location: 'Bangalore', rent: 18000, status: 'Active' }])
  const [form, setForm] = useState({ title: '', address: '', city: 'Bangalore', locality: '', rent: '', deposit: '', roomType: 'Shared', furnishing: 'Furnished', date: '' })
  const submit = event => {
    event.preventDefault()
    if (!form.title || !form.rent) return toast.error('Add a title and monthly rent')
    setListings(prev => [{ id: Date.now(), title: form.title, location: `${form.locality || form.city}, ${form.city}`, rent: Number(form.rent), status: 'Pending review' }, ...prev])
    setOpen(false)
    toast.success('Listing submitted for review')
  }
  return <><div className="page-title"><div><span className="section-kicker">Properties</span><h1>My listings</h1></div><button className="btn btn-primary" onClick={() => setOpen(true)}><Plus size={16}/>List a room</button></div>
    {open && <div className="modal-backdrop" onMouseDown={() => setOpen(false)}><div className="modal listing-modal" onMouseDown={e => e.stopPropagation()}><div className="modal-head"><h3>Create a room listing</h3><button className="icon-btn" onClick={() => setOpen(false)}><X size={18}/></button></div><form className="modal-form" onSubmit={submit}><label>Property title<input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} placeholder="Modern flat near metro"/></label><label>Address<input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Street and house number"/></label><div className="form-grid"><label>City<select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}><option>Bangalore</option><option>Pune</option><option>Mumbai</option></select></label><label>Locality<input value={form.locality} onChange={e => setForm({ ...form, locality: e.target.value })}/></label></div><div className="form-grid"><label>Monthly rent (₹)<input type="number" value={form.rent} onChange={e => setForm({ ...form, rent: e.target.value })}/></label><label>Deposit (₹)<input type="number" value={form.deposit} onChange={e => setForm({ ...form, deposit: e.target.value })}/></label></div><div className="form-grid"><label>Room type<select value={form.roomType} onChange={e => setForm({ ...form, roomType: e.target.value })}><option>Private</option><option>Shared</option></select></label><label>Furnishing<select value={form.furnishing} onChange={e => setForm({ ...form, furnishing: e.target.value })}><option>Furnished</option><option>Semi-furnished</option><option>Unfurnished</option></select></label></div><label>Available date<input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}/></label><label>Amenities<div className="split-options">{['Wi-Fi','AC','Parking','Laundry','Meals'].map(item => <label key={item}><input type="checkbox"/>{item}</label>)}</div></label><label>House rules<textarea rows="3" placeholder="Quiet hours, guest policy, pets..."/></label><button className="btn btn-primary btn-full">Submit listing</button></form></div></div>}
    <div className="listing-grid">{listings.map(listing => <article className="listing-card" key={listing.id}><div className="listing-icon"><Building2 size={22}/></div><div><strong>{listing.title}</strong><p>{listing.location}</p><span>₹{listing.rent.toLocaleString()} / month</span></div><span className={`status-pill ${listing.status === 'Active' ? 'accepted' : 'pending'}`}>{listing.status}</span></article>)}</div>
  </>
}
