import { useId } from 'react'
import { Check } from 'lucide-react'
import PhotoUpload from './PhotoUpload'

const todayISO = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10) }
const rupees = n => `₹${Number(n).toLocaleString('en-IN')}`

function SingleChoice({ options, value, onChange, labelledBy, compact }) {
  const wide = !compact && options.length >= 5 && !options.some(o => o.hint)
  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className={`qn-options ${wide || compact ? 'qn-grid-2' : ''}`}>
      {options.map(o => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value}
          className="qn-option" onClick={() => onChange(o.value)}>
          <span className="qn-radio" aria-hidden="true" />
          <span><strong>{o.label}</strong>{o.hint && <small>{o.hint}</small>}</span>
        </button>
      ))}
    </div>
  )
}

function MultiChoice({ options, value = [], onChange, labelledBy }) {
  const toggle = v => onChange(value.includes(v) ? value.filter(x => x !== v) : [...value, v])
  return (
    <div role="group" aria-labelledby={labelledBy} className="qn-chips">
      {options.map(o => (
        <button key={o.value} type="button" aria-pressed={value.includes(o.value)} className="qn-chip" onClick={() => toggle(o.value)}>
          {value.includes(o.value) && <Check size={14} aria-hidden="true" />}{o.label}
        </button>
      ))}
    </div>
  )
}

function Part({ part, value, all, onChange }) {
  const id = useId()
  if (part.type === 'photo') return <PhotoUpload />
  return (
    <div className="qn-part">
      <label id={`${id}-l`} htmlFor={part.type === 'single' ? undefined : id} className="qn-part-label">{part.label}</label>
      {part.type === 'single' && <SingleChoice compact options={part.options} value={value} onChange={onChange} labelledBy={`${id}-l`} />}
      {part.type === 'number' && (
        <div className="qn-money">
          {part.prefix && <span aria-hidden="true">{part.prefix}</span>}
          <input id={id} type="number" inputMode="numeric" min={part.min} max={part.max} step={part.step || 1}
            placeholder={part.placeholder} value={value ?? ''}
            onChange={e => onChange(e.target.value === '' ? undefined : Number(e.target.value))} />
        </div>
      )}
      {part.type === 'date' && (
        <input id={id} type="date" className="qn-input" min={part.key === 'latest' && all.earliest ? all.earliest : todayISO()}
          value={value ?? ''} onChange={e => onChange(e.target.value || undefined)} />
      )}
      {part.type === 'text' && (
        <>
          <input id={id} className="qn-input" maxLength={part.maxLength} placeholder={part.placeholder} value={value ?? ''}
            list={part.suggestions?.length ? `${id}-list` : undefined} autoComplete="off" onChange={e => onChange(e.target.value)} />
          {part.suggestions?.length > 0 && <datalist id={`${id}-list`}>{part.suggestions.map(s => <option key={s} value={s} />)}</datalist>}
        </>
      )}
      {part.type === 'longtext' && (
        <>
          <textarea id={id} className="qn-input" rows={3} maxLength={part.maxLength} placeholder={part.placeholder} value={value ?? ''} onChange={e => onChange(e.target.value)} />
          <small className="qn-count">{(value || '').length}/{part.maxLength}</small>
        </>
      )}
    </div>
  )
}

export default function QuestionField({ question: q, value, onChange, titleId }) {
  if (q.type === 'single') return <SingleChoice options={q.options} value={value} onChange={onChange} labelledBy={titleId} />
  if (q.type === 'multi') return <MultiChoice options={q.options} value={value} onChange={onChange} labelledBy={titleId} />
  if (q.type === 'text') return <input className="qn-input" aria-labelledby={titleId} maxLength={q.maxLength} placeholder={q.placeholder} value={value ?? ''} onChange={e => onChange(e.target.value)} />
  if (q.type === 'longtext') return (
    <>
      <textarea className="qn-input" aria-labelledby={titleId} rows={4} maxLength={q.maxLength} placeholder={q.placeholder} value={value ?? ''} onChange={e => onChange(e.target.value)} />
      <small className="qn-count">{(value || '').length}/{q.maxLength}</small>
    </>
  )
  if (q.type === 'compound') {
    const v = value || {}
    const set = key => val => { const next = { ...v }; if (val === undefined || val === '') delete next[key]; else next[key] = val; onChange(next) }
    return (
      <div className="qn-compound">
        {q.parts.map(p => <Part key={p.key} part={p} value={v[p.key]} all={v} onChange={set(p.key)} />)}
        {q.id === 'budget' && v.min && v.max && <p className="qn-summary">{rupees(v.min)} – {rupees(v.max)} per month</p>}
      </div>
    )
  }
  return null
}
