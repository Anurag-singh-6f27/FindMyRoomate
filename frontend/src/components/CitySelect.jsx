import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'
import { INDIAN_CITIES, POPULAR_CITIES } from '../data/indianCities'
import './CitySelect.css'

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()

// Lower score = better match. Returns -1 when the city does not match at all.
function score(city, q) {
  const name = norm(city.name)
  if (name.startsWith(q)) return 0
  if (city.aliases.some((a) => norm(a).startsWith(q))) return 1
  if (name.includes(q)) return 2
  if (city.aliases.some((a) => norm(a).includes(q))) return 3
  if (norm(city.state).startsWith(q)) return 4
  if (norm(city.state).includes(q)) return 5
  return -1
}

export default function CitySelect({ id, value, onChange, required = false, placeholder = 'Search your city' }) {
  const listId = useId()
  const inputRef = useRef(null)
  const [query, setQuery] = useState(value || '')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)

  useEffect(() => { if (value && value !== query) setQuery(value) }, [value]) // eslint-disable-line react-hooks/exhaustive-deps

  // Browser-native "required" message until a city is actually picked from the list
  useEffect(() => {
    inputRef.current?.setCustomValidity(required && !value ? 'Please choose a city from the list' : '')
  }, [required, value])

  const searching = norm(query) !== '' && query !== value
  const results = useMemo(() => {
    if (!searching) return POPULAR_CITIES
    const q = norm(query)
    return INDIAN_CITIES
      .map((c) => ({ c, s: score(c, q) }))
      .filter((x) => x.s >= 0)
      .sort((a, b) => a.s - b.s || a.c.name.localeCompare(b.c.name))
      .map((x) => x.c)
      .slice(0, 40)
  }, [query, searching])

  useEffect(() => { setActive(0) }, [query])
  useEffect(() => {
    if (open) document.getElementById(`${listId}-opt-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, open, listId])

  const choose = (city) => {
    onChange(city.name)
    setQuery(city.name)
    setOpen(false)
  }

  const onInput = (e) => {
    setQuery(e.target.value)
    if (value) onChange('') // typing again clears the previous choice
    setOpen(true)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!open) return setOpen(true)
      setActive((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && open && results[active]) {
      e.preventDefault() // don't submit the form while picking
      choose(results[active])
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const onBlur = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return
    setOpen(false)
    // If they typed a full valid name (e.g. "pune") but didn't click it, accept it.
    const exact = INDIAN_CITIES.find((c) => norm(c.name) === norm(query) || c.aliases.some((a) => norm(a) === norm(query)))
    if (exact && exact.name !== value) choose(exact)
    else if (!exact && !value) setQuery('')
  }

  return (
    <div className="city-select" onBlur={onBlur}>
      <div className="city-input-wrap">
        <MapPin size={15} className="city-icon" aria-hidden="true" />
        <input
          ref={inputRef}
          id={id}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && results[active] ? `${listId}-opt-${active}` : undefined}
          autoComplete="off"
          required={required}
          placeholder={placeholder}
          value={query}
          onChange={onInput}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        <ChevronDown size={16} className="city-chevron" aria-hidden="true" />
      </div>
      {open && (
        <ul id={listId} role="listbox" className="city-list">
          {!searching && <li role="presentation" className="city-group">Popular cities</li>}
          {results.length === 0 && <li role="presentation" className="city-empty">No city found for “{query}”</li>}
          {results.map((c, i) => (
            <li
              key={c.name}
              id={`${listId}-opt-${i}`}
              role="option"
              aria-selected={c.name === value}
              className={`city-option ${i === active ? 'is-active' : ''} ${c.name === value ? 'is-selected' : ''}`}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => choose(c)}
              onMouseEnter={() => setActive(i)}
            >
              <span>{c.name}</span>
              <small>{c.state}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
