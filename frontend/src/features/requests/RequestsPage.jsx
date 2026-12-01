import { useState } from 'react'
import { Check, Heart, Inbox, Send, X } from 'lucide-react'
import { toast } from 'sonner'

const initialRequests = [
  { id: 1, name: 'Aarav Mehta', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=85', status: 'Pending', direction: 'received', time: '12 min ago' },
  { id: 2, name: 'Saanvi Rao', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=85', status: 'Accepted', direction: 'mutual', time: 'Yesterday' },
  { id: 3, name: 'Kabir Shah', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=85', status: 'Pending', direction: 'sent', time: '2 hours ago' },
]

export default function RequestsPage() {
  const [tab, setTab] = useState('Received')
  const [requests, setRequests] = useState(initialRequests)
  const visible = requests.filter(r => tab === 'Received' ? r.direction === 'received' : tab === 'Sent' ? r.direction === 'sent' : r.direction === 'mutual')
  const update = (id, status, direction) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status, direction } : r))
    toast.success(status === 'Accepted' ? 'Request accepted' : `Request ${status.toLowerCase()}`)
  }
  return <div className="requests-page">
    <div className="page-title"><div><span className="section-kicker">Connections</span><h1>Flatmate requests</h1></div></div>
    <div className="request-tabs">{[['Received', Inbox],['Sent', Send],['Mutual', Heart]].map(([name, Icon]) => <button className={tab === name ? 'active' : ''} onClick={() => setTab(name)} key={name}><Icon size={16}/>{name} <span>{requests.filter(r => name === 'Received' ? r.direction === 'received' : name === 'Sent' ? r.direction === 'sent' : r.direction === 'mutual').length}</span></button>)}</div>
    <div className="request-list">{visible.length ? visible.map(r => <article className="request-card" key={r.id}><img src={r.image} alt={r.name}/><div className="request-info"><strong>{r.name}</strong><small>{r.time}</small></div><span className={`status-pill ${r.status.toLowerCase()}`}>{r.status}</span>{tab === 'Received' && r.status === 'Pending' && <div className="request-actions"><button className="btn btn-primary" onClick={() => update(r.id, 'Accepted', 'mutual')}><Check size={15}/>Accept</button><button className="btn btn-secondary danger" onClick={() => update(r.id, 'Rejected', 'received')}><X size={15}/>Reject</button></div>}{tab === 'Sent' && r.status === 'Pending' && <button className="btn btn-secondary danger" onClick={() => update(r.id, 'Cancelled', 'sent')}>Cancel request</button>}</article>) : <div className="empty-state"><Heart size={28}/><h3>No {tab.toLowerCase()} requests</h3><p>New connections will appear here.</p></div>}</div>
  </div>
}
