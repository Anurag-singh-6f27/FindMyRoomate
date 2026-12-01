import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronLeft, ChevronRight, Heart, MapPin, Save, Send, SlidersHorizontal } from 'lucide-react'
import { toast } from 'sonner'
import { calculateCompatibility } from '../../utils/compatibility'
import { idealFlatmatePreferencesService } from '../../services/idealFlatmateService'

const titles = [
  'Basic preferences',
  'Food & lifestyle',
  'Personality & behaviour',
  'Financial & accommodation',
  'Additional expectations',
]

const candidates = [
  {
    id: 1,
    name: 'Rahul Sharma',
    age: 23,
    occupation: 'Software Engineer',
    city: 'Pune',
    budget: 10000,
    food: 'Vegetarian',
    smoking: 'Non-smoker',
    drinking: 'Occasionally',
    sleep: 'Night owl',
    personality: 'Balanced',
    cleanliness: 'Very organized',
    roomType: 'Shared',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=500&q=85',
  },
  {
    id: 2,
    name: 'Aarav Mehta',
    age: 26,
    occupation: 'Product Designer',
    city: 'Bangalore',
    budget: 18000,
    food: 'Vegetarian',
    smoking: 'Non-smoker',
    drinking: 'No',
    sleep: 'Early bird',
    personality: 'Balanced',
    cleanliness: 'Very organized',
    roomType: 'Private',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=85',
  },
  {
    id: 3,
    name: 'Saanvi Rao',
    age: 24,
    occupation: 'Software Engineer',
    city: 'Bangalore',
    budget: 22000,
    food: 'Vegetarian',
    smoking: 'Non-smoker',
    drinking: 'Occasionally',
    sleep: 'Night owl',
    personality: 'Introvert',
    cleanliness: 'Moderately organized',
    roomType: 'Shared',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=85',
  },
]

const choiceKeys = ['Must have', 'Prefer', 'No preference']

function ImportanceSelector({ name, value, onChange }) {
  return <div className="importance-selector" role="radiogroup">
    {choiceKeys.map(choice => <label key={choice} className={value === choice ? 'selected' : ''}>
      <input type="radio" name={`importance-${name}`} checked={value === choice} onChange={() => onChange(choice)} />
      {choice}
    </label>)}
  </div>
}

export default function IdealFlatmatePage() {
  const saved = idealFlatmatePreferencesService.get()
  const [step, setStep] = useState(saved ? 5 : 1)
  const [submitted, setSubmitted] = useState(Boolean(saved))
  const [interest, setInterest] = useState([])
  const [savedPreferences, setSavedPreferences] = useState(saved)
  const [preferences, setPreferences] = useState(saved || {
    ageMin: 21,
    ageMax: 30,
    occupation: 'No preference',
    gender: 'No preference',
    food: 'No preference',
    smoking: 'No preference',
    drinking: 'No preference',
    sleep: 'No preference',
    personality: 'No preference',
    cleanliness: 'No preference',
    socialLifestyle: 'No preference',
    guests: 'No preference',
    pets: 'No preference',
    rentContribution: 18000,
    roomType: 'No preference',
    moveInDate: '',
    responsibilities: 'Equal household responsibilities',
    expectations: [],
    additionalExpectations: '',
    importance: {},
  })

  const setPreference = (key, value) => setPreferences(previous => ({ ...previous, [key]: value }))
  const setImportance = (key, value) => setPreferences(previous => ({
    ...previous,
    importance: { ...previous.importance, [key]: value },
  }))
  const toggleExpectation = expectation => setPreference(
    'expectations',
    preferences.expectations.includes(expectation)
      ? preferences.expectations.filter(item => item !== expectation)
      : [...preferences.expectations, expectation],
  )

  const recommendations = useMemo(() => candidates.map(candidate => {
    const match = calculateCompatibility({
      budgetMax: preferences.rentContribution,
      city: 'Pune',
      food: preferences.food,
      sleep: preferences.sleep === 'No preference' ? 'Flexible' : preferences.sleep,
      cleanliness: preferences.cleanliness === 'No preference' ? 'Flexible' : preferences.cleanliness,
      work: preferences.occupation,
      roomType: preferences.roomType,
    }, candidate)

    const reasons = []
    if (preferences.food === 'No preference' || preferences.food === candidate.food) reasons.push(`${candidate.food} food preference`)
    if (preferences.smoking === 'No preference' || preferences.smoking === candidate.smoking) reasons.push(candidate.smoking)
    if (preferences.sleep === 'No preference' || preferences.sleep === candidate.sleep) reasons.push(candidate.sleep)
    if (preferences.cleanliness === 'No preference' || preferences.cleanliness === candidate.cleanliness) reasons.push(candidate.cleanliness)
    if (candidate.budget <= preferences.rentContribution) reasons.push(`Budget within ₹${preferences.rentContribution.toLocaleString('en-IN')}`)
    if (candidate.age >= preferences.ageMin && candidate.age <= preferences.ageMax) reasons.push(`Age ${candidate.age} fits your range`)
    if (preferences.roomType === 'No preference' || preferences.roomType === candidate.roomType) reasons.push(`${candidate.roomType} room`)

    let compatibility = match.score
    const preferenceChecks = [
      ['food', preferences.food, candidate.food],
      ['sleep', preferences.sleep, candidate.sleep],
      ['cleanliness', preferences.cleanliness, candidate.cleanliness],
      ['roomType', preferences.roomType, candidate.roomType],
    ]
    preferenceChecks.forEach(([key, preferred, candidateValue]) => {
      const importance = preferences.importance[key]
      if (preferred !== 'No preference' && candidateValue && preferred !== candidateValue) {
        compatibility -= importance === 'Must have' ? 12 : importance === 'Prefer' ? 4 : 0
      }
    })
    if (candidate.age < preferences.ageMin || candidate.age > preferences.ageMax) compatibility -= 10
    compatibility = Math.max(35, Math.min(99, Math.round(compatibility)))

    return { ...candidate, compatibility, reasons: reasons.slice(0, 4) }
  }).sort((a, b) => b.compatibility - a.compatibility), [preferences])

  const saveAndSubmit = async () => {
    if (!preferences.ageMin || !preferences.ageMax || preferences.ageMin > preferences.ageMax) {
      toast.error('Set a valid preferred age range')
      setStep(1)
      return
    }
    if (!preferences.rentContribution || preferences.rentContribution < 1) {
      toast.error('Add an expected rent contribution')
      setStep(4)
      return
    }

    await idealFlatmatePreferencesService.save(preferences)
    setSavedPreferences(preferences)
    setSubmitted(true)
    toast.success('Ideal flatmate preferences saved')
  }

  if (submitted) {
    return <div className="ideal-flatmate-page">
      <div className="page-title ideal-results-title">
        <div><span className="section-kicker">Your ideal flatmate</span><h1>Compatible recommendations</h1></div>
        <div className="result-actions">
          <button className="btn btn-secondary" onClick={() => { setSubmitted(false); setStep(1) }}><SlidersHorizontal size={16}/>Edit preferences</button>
          <button className="icon-btn" title="Preferences saved" onClick={() => toast.success('Preferences are saved locally and ready for API integration')}><Save size={17}/></button>
        </div>
      </div>
      <div className="preference-summary">
        <span>{savedPreferences.ageMin}–{savedPreferences.ageMax} years</span>
        <span>{savedPreferences.occupation}</span>
        <span>Up to ₹{Number(savedPreferences.rentContribution).toLocaleString('en-IN')}/month</span>
        <span>{savedPreferences.roomType}</span>
      </div>
      <div className="discovery-grid ideal-recommendations">
        {recommendations.map(candidate => <article className="flatmate-card ideal-card" key={candidate.id}>
          <div className="profile-photo">
            <img src={candidate.image} alt={candidate.name}/>
            <span>{candidate.compatibility}% match</span>
          </div>
          <div className="flatmate-body">
            <div className="flatmate-title">
              <div><h3>{candidate.name}, {candidate.age}</h3><p>{candidate.occupation}</p></div>
              <button className="icon-btn" onClick={() => toast.success('Profile saved')}><Heart size={17}/></button>
            </div>
            <div className="location-line"><MapPin size={13}/>{candidate.city}<span>•</span>₹{candidate.budget.toLocaleString('en-IN')}/month</div>
            <div className="tag-row">
              <span>{candidate.food}</span><span>{candidate.smoking}</span><span>{candidate.sleep}</span>
            </div>
            <div className="match-reasons">
              <strong>Why it matches</strong>
              {candidate.reasons.map(reason => <span key={reason}><Check size={12}/>{reason}</span>)}
            </div>
            <div className="card-actions">
              <Link className="btn btn-secondary" to={`/flatmates/${candidate.id}`}>View profile</Link>
              <button className={`btn ${interest.includes(candidate.id) ? 'btn-success' : 'btn-primary'}`} onClick={() => {
                setInterest(previous => [...new Set([...previous, candidate.id])])
                toast.success(`Interest sent to ${candidate.name}`)
              }}>
                {interest.includes(candidate.id) ? <><Check size={15}/>Interest sent</> : <><Send size={15}/>Express interest</>}
              </button>
            </div>
          </div>
        </article>)}
      </div>
    </div>
  }

  return <div className="ideal-wizard-layout">
    <aside className="ideal-wizard-side">
      <span className="section-kicker">Find my ideal flatmate</span>
      <h2>Tell us who would feel at home with you</h2>
      <p>These preferences will help show people who are a strong fit for your existing flat.</p>
      <div className="ideal-progress">
        {titles.map((title, index) => <button className={index + 1 <= step ? 'active' : ''} onClick={() => index + 1 < step && setStep(index + 1)} key={title}>
          <span>{index + 1 < step ? <Check size={14}/> : index + 1}</span>
          <strong>{title}</strong>
        </button>)}
      </div>
    </aside>
    <main className="ideal-wizard-main">
      <div className="ideal-wizard-card">
        <div className="wizard-step-heading">
          <span>Step {step} of 5</span>
          <h1>{titles[step - 1]}</h1>
        </div>

        {step === 1 && <div className="wizard-content">
          <div className="form-grid">
            <label>Minimum age<input type="number" min="18" value={preferences.ageMin} onChange={e => setPreference('ageMin', Number(e.target.value))}/></label>
            <label>Maximum age<input type="number" min="18" value={preferences.ageMax} onChange={e => setPreference('ageMax', Number(e.target.value))}/></label>
            <label>Occupation<select value={preferences.occupation} onChange={e => setPreference('occupation', e.target.value)}><option>No preference</option><option>Student</option><option>Working professional</option><option>Work from home</option><option>Hybrid</option></select></label>
            <label>Gender preference<select value={preferences.gender} onChange={e => setPreference('gender', e.target.value)}><option>No preference</option><option>Female</option><option>Male</option><option>Non-binary</option></select></label>
          </div>
          <div className="preference-importance"><strong>Occupation importance</strong><ImportanceSelector name="occupation" value={preferences.importance.occupation || 'Prefer'} onChange={value => setImportance('occupation', value)}/></div>
        </div>}

        {step === 2 && <div className="wizard-content">
          {[
            ['Food preferences', 'food', ['No preference', 'Vegetarian', 'Non-Vegetarian', 'Eggetarian']],
            ['Smoking habits', 'smoking', ['No preference', 'Non-smoker', 'Smoker']],
            ['Drinking habits', 'drinking', ['No preference', 'No', 'Occasionally', 'Yes']],
            ['Sleeping schedule', 'sleep', ['No preference', 'Early bird', 'Night owl', 'Flexible']],
          ].map(([label, key, options]) => <div className="preference-choice-row" key={key}>
            <strong>{label}</strong>
            <div className="chip-options">{options.map(option => <button className={preferences[key] === option ? 'selected' : ''} onClick={() => setPreference(key, option)} key={option}>{preferences[key] === option && <Check size={13}/>} {option}</button>)}</div>
            <ImportanceSelector name={key} value={preferences.importance[key] || 'Prefer'} onChange={value => setImportance(key, value)}/>
          </div>)}
        </div>}

        {step === 3 && <div className="wizard-content">
          {[
            ['Personality', 'personality', ['No preference', 'Introvert', 'Ambivert', 'Extrovert']],
            ['Cleanliness', 'cleanliness', ['No preference', 'Very organized', 'Moderately organized', 'Relaxed']],
            ['Social lifestyle', 'socialLifestyle', ['No preference', 'Quiet', 'Balanced', 'Social']],
            ['Guest preferences', 'guests', ['No preference', 'Minimal guests', 'Occasional guests', 'Frequent guests']],
            ['Pet preferences', 'pets', ['No preference', 'Comfortable with pets', 'No pets', 'Flexible']],
          ].map(([label, key, options]) => <div className="preference-choice-row" key={key}>
            <strong>{label}</strong>
            <div className="chip-options">{options.map(option => <button className={preferences[key] === option ? 'selected' : ''} onClick={() => setPreference(key, option)} key={option}>{preferences[key] === option && <Check size={13}/>} {option}</button>)}</div>
            <ImportanceSelector name={key} value={preferences.importance[key] || 'No preference'} onChange={value => setImportance(key, value)}/>
          </div>)}
        </div>}

        {step === 4 && <div className="wizard-content">
          <div className="form-grid">
            <label>Expected monthly rent contribution (₹)<input type="number" min="1" value={preferences.rentContribution} onChange={e => setPreference('rentContribution', Number(e.target.value))}/></label>
            <label>Move-in date<input type="date" value={preferences.moveInDate} onChange={e => setPreference('moveInDate', e.target.value)}/></label>
            <label>Room preference<select value={preferences.roomType} onChange={e => setPreference('roomType', e.target.value)}><option>No preference</option><option>Private</option><option>Shared</option></select></label>
            <label>Household responsibilities<select value={preferences.responsibilities} onChange={e => setPreference('responsibilities', e.target.value)}><option>Equal household responsibilities</option><option>Flexible arrangement</option><option>Shared chores with a schedule</option></select></label>
          </div>
        </div>}

        {step === 5 && <div className="wizard-content">
          <strong className="expectation-heading">What qualities matter most?</strong>
          <div className="expectation-chips">
            {['Responsible', 'Respectful', 'Friendly', 'Financially responsible', 'Clean and hygienic', 'Cooperative', 'Privacy respecting'].map(expectation => <button className={preferences.expectations.includes(expectation) ? 'selected' : ''} onClick={() => toggleExpectation(expectation)} key={expectation}>{preferences.expectations.includes(expectation) && <Check size={14}/>} {expectation}</button>)}
          </div>
          <label className="full-label">Additional expectations<textarea rows="5" value={preferences.additionalExpectations} onChange={e => setPreference('additionalExpectations', e.target.value)} placeholder="Add anything else you want in a flatmate..."/></label>
          <div className="review-card">
            <h3>Review preferences</h3>
            <div><span>Age</span><strong>{preferences.ageMin}–{preferences.ageMax}</strong></div>
            <div><span>Occupation</span><strong>{preferences.occupation}</strong></div>
            <div><span>Lifestyle</span><strong>{preferences.food} · {preferences.sleep}</strong></div>
            <div><span>Rent contribution</span><strong>₹{Number(preferences.rentContribution).toLocaleString('en-IN')}/month</strong></div>
          </div>
        </div>}

        <div className="ideal-wizard-actions">
          <button className="btn btn-secondary" disabled={step === 1} onClick={() => setStep(step - 1)}><ChevronLeft size={16}/>Back</button>
          {step < 5 ? <button className="skip-link" onClick={() => setStep(step + 1)}>Skip optional</button> : null}
          <button className="btn btn-primary" onClick={() => step < 5 ? setStep(step + 1) : saveAndSubmit()}>
            {step === 5 ? 'Save & find matches' : 'Continue'}<ChevronRight size={16}/>
          </button>
        </div>
      </div>
    </main>
  </div>
}
