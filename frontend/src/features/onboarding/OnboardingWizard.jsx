import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, Save } from 'lucide-react'
import { toast } from 'sonner'

const titles = ['Accommodation requirements', 'Ideal roommate preferences', 'Lifestyle & habits', 'Personal introduction', 'Review & submit']

export default function OnboardingWizard() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [goal, setGoal] = useState('')
  const [data, setData] = useState({
    city: 'Bangalore', locality: 'Indiranagar', budgetMin: 12000, budgetMax: 22000,
    moveIn: '', roomType: 'Shared', furnishing: 'Furnished', lease: '11 months',
    deposit: 50000, amenities: [], distance: 'Under 5 km',
    ageMin: 21, ageMax: 30, gender: 'No preference', food: 'No preference',
    smoking: 'No preference', drinking: 'No preference', sleep: 'Flexible',
    cleanliness: 'Moderately organized', personality: 'Balanced', guests: 'Occasional guests',
    pets: 'Flexible', work: 'No preference', noise: 'Flexible', responsibilities: 'Equal household responsibilities',
    introduction: '',
  })
  const set = (key, value) => setData(prev => ({ ...prev, [key]: value }))

  const saveProgress = () => {
    localStorage.setItem('sf-onboarding-progress', JSON.stringify({ step, goal, data }))
    toast.success('Progress saved')
  }
  const submit = () => {
    localStorage.setItem('sf-preferences', JSON.stringify({ goal, ...data }))
    toast.success('Preferences saved successfully')
    navigate('/flatmates')
  }

  return <div className="onboarding upgrade">
    <aside className="onboarding-side">
      <div className="onboarding-brand">Smart <strong>Flatmate</strong></div>
      <div className="onboarding-heading"><span>Profile setup</span><h2>{titles[step - 1]}</h2></div>
      <div className="progress-list">{titles.map((title, index) => <div className={index + 1 <= step ? 'active' : ''} key={title}><span>{index + 1 < step ? <Check size={14}/> : index + 1}</span>{title}</div>)}</div>
      <button className="save-progress" onClick={saveProgress}><Save size={15}/>Save progress</button>
    </aside>
    <main className="onboarding-main">
      <div className="onboarding-card">
        {step === 1 && <>
          <span className="section-kicker">What are you looking for?</span>
          <h1>Choose your current situation</h1>
          <div className="goal-grid">
            {[['I have a flat and need a flatmate','invite'],['I am looking for a room or existing flatmate','search'],['I want to find an entire flat with other people','group']].map(([label,key]) => <button className={`goal-card ${goal === key ? 'selected' : ''}`} onClick={() => setGoal(key)} key={key}><span className="goal-check">{goal === key && <Check size={14}/>}</span><strong>{label}</strong></button>)}
          </div>
          <h3 className="form-section-title">Accommodation requirements</h3>
          <div className="form-grid">
            <label>Preferred city<select value={data.city} onChange={e => set('city', e.target.value)}><option>Bangalore</option><option>Pune</option><option>Mumbai</option><option>Delhi</option></select></label>
            <label>Preferred locality<input value={data.locality} onChange={e => set('locality', e.target.value)}/></label>
            <label>Budget minimum (₹)<input type="number" value={data.budgetMin} onChange={e => set('budgetMin', Number(e.target.value))}/></label>
            <label>Budget maximum (₹)<input type="number" value={data.budgetMax} onChange={e => set('budgetMax', Number(e.target.value))}/></label>
            <label>Expected move-in date<input type="date" value={data.moveIn} onChange={e => set('moveIn', e.target.value)}/></label>
            <label>Room type<select value={data.roomType} onChange={e => set('roomType', e.target.value)}><option>Private</option><option>Shared</option></select></label>
            <label>Furnishing<select value={data.furnishing} onChange={e => set('furnishing', e.target.value)}><option>Furnished</option><option>Semi-furnished</option><option>Unfurnished</option></select></label>
            <label>Lease duration<select value={data.lease} onChange={e => set('lease', e.target.value)}><option>3 months</option><option>6 months</option><option>11 months</option><option>Flexible</option></select></label>
          </div>
        </>}
        {step === 2 && <>
          <span className="section-kicker">Compatibility preferences</span><h1>What kind of roommate do you want?</h1>
          <div className="form-grid">
            <label>Minimum age<input type="number" value={data.ageMin} onChange={e => set('ageMin', Number(e.target.value))}/></label>
            <label>Maximum age<input type="number" value={data.ageMax} onChange={e => set('ageMax', Number(e.target.value))}/></label>
            <label>Gender preference<select value={data.gender} onChange={e => set('gender', e.target.value)}><option>No preference</option><option>Female</option><option>Male</option><option>Non-binary</option></select></label>
            <label>Food habits<select value={data.food} onChange={e => set('food', e.target.value)}><option>No preference</option><option>Vegetarian</option><option>Non-Vegetarian</option><option>Eggetarian</option></select></label>
            <label>Smoking<select value={data.smoking} onChange={e => set('smoking', e.target.value)}><option>No preference</option><option>Non-smoker</option><option>Smoker</option></select></label>
            <label>Drinking<select value={data.drinking} onChange={e => set('drinking', e.target.value)}><option>No preference</option><option>Yes</option><option>No</option><option>Occasionally</option></select></label>
          </div>
        </>}
        {step === 3 && <>
          <span className="section-kicker">Lifestyle</span><h1>Share your everyday habits</h1>
          <div className="form-grid">
            <label>Sleeping schedule<select value={data.sleep} onChange={e => set('sleep', e.target.value)}><option>Flexible</option><option>Early bird</option><option>Night owl</option></select></label>
            <label>Cleanliness<select value={data.cleanliness} onChange={e => set('cleanliness', e.target.value)}><option>Very organized</option><option>Moderately organized</option><option>Relaxed</option><option>Flexible</option></select></label>
            <label>Social personality<select value={data.personality} onChange={e => set('personality', e.target.value)}><option>Balanced</option><option>Introvert</option><option>Extrovert</option></select></label>
            <label>Guests<select value={data.guests} onChange={e => set('guests', e.target.value)}><option>Minimal guests</option><option>Occasional guests</option><option>Frequent guests</option></select></label>
            <label>Pets<select value={data.pets} onChange={e => set('pets', e.target.value)}><option>Flexible</option><option>Comfortable with pets</option><option>No pets</option></select></label>
            <label>Work routine<select value={data.work} onChange={e => set('work', e.target.value)}><option>No preference</option><option>Student</option><option>Working professional</option><option>Work from home</option><option>Hybrid</option></select></label>
          </div>
          <div className="importance-list"><h3>Preference importance</h3>{['Food habits','Smoking','Sleep schedule','Cleanliness'].map(item => <div key={item}><span>{item}</span><select><option>Prefer</option><option>Must have</option><option>Doesn't matter</option></select></div>)}</div>
        </>}
        {step === 4 && <>
          <span className="section-kicker">Your introduction</span><h1>Help potential flatmates get to know you</h1>
          <label className="full-label">Personal introduction<textarea rows="7" value={data.introduction} onChange={e => set('introduction', e.target.value)} placeholder="Share your routine, interests and what makes a great shared home for you."/></label>
          <button className="btn btn-secondary skip-button" onClick={() => setStep(5)}>Skip optional question</button>
        </>}
        {step === 5 && <>
          <span className="section-kicker">Final review</span><h1>Confirm your preferences</h1>
          <div className="review-grid">
            <button onClick={() => setStep(1)}><span>Accommodation</span><strong>{data.city} · ₹{data.budgetMin.toLocaleString()}–₹{data.budgetMax.toLocaleString()}</strong><small>Edit</small></button>
            <button onClick={() => setStep(2)}><span>Ideal roommate</span><strong>{data.gender} · {data.food}</strong><small>Edit</small></button>
            <button onClick={() => setStep(3)}><span>Lifestyle</span><strong>{data.sleep} · {data.cleanliness}</strong><small>Edit</small></button>
          </div>
        </>}
        <div className="onboarding-actions">
          <button className="btn btn-secondary" disabled={step === 1} onClick={() => setStep(step - 1)}><ChevronLeft size={16}/>Back</button>
          <button className="btn btn-primary" disabled={step === 1 && !goal} onClick={() => step < 5 ? setStep(step + 1) : submit()}>{step === 5 ? 'Submit preferences' : 'Continue'}<ChevronRight size={16}/></button>
        </div>
      </div>
    </main>
  </div>
}
