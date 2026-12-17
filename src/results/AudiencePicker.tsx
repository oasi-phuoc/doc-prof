import { useState } from 'react'
import { classesOf, fullName, LEVELS, sortedCandidates, type Candidate } from './model'
import { audiences, everyone, rosterLabel, rosterNumbers, toggleId, type Audience } from './selection'
import { SearchableSelect } from './SearchableSelect'

const normalize = (value: string) => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()

export function AudiencePicker({ candidates, value, onChange, roster }: {
  candidates: Candidate[]; value: Audience; onChange: (next: Audience) => void; roster: Candidate[]
}) {
  const [search, setSearch] = useState('')
  const { mode, ids, level } = value
  const byClass = mode === 'class' || mode === 'classes'
  const filtered = sortedCandidates(candidates.filter(person => !level || person.level === level))
  const numbers = rosterNumbers(candidates)
  const choices = byClass
    ? classesOf(filtered).map(name => ({ id: name, label: 'Classe ' + name }))
    : filtered.map(person => ({ id: person.id, label: `N° ${numbers.get(person.id)} · ${fullName(person)} · ${person.className} · ${person.level}` }))
  const selected = new Set(ids)
  const terms = normalize(search).split(/\s+/)
  const shown = choices.filter(entry => terms.every(term => normalize(entry.label).includes(term)))
  const setIds = (next: string[]) => onChange({ ...value, ids: next })
  return <div className="results-audience">
    <div className="results-switch" role="group" aria-label="Élèves à inclure">
      {(Object.keys(audiences) as Audience['mode'][]).map(key =>
        <button key={key} type="button" aria-pressed={key === mode} onClick={() => {
          if (mode === key) return
          onChange({ ...everyone, mode: key, level })
          setSearch('')
        }}>{audiences[key]}</button>)}
    </div>
    <div className="results-filters">
      <label>Niveau<SearchableSelect label="Niveau" value={level} onChange={next => {
        onChange({ ...value, level: next, ids: [] })
        setSearch('')
      }}>
        <option value="">Tous les niveaux</option>{LEVELS.map(name => <option key={name} value={name}>{name}</option>)}
      </SearchableSelect></label>
      {(mode === 'student' || mode === 'class') && <label className="results-person">
        {byClass ? 'Classe' : 'Élève'}
        <SearchableSelect label={byClass ? 'Classe' : 'Élève'} value={ids[0] ?? ''} onChange={id => setIds(id ? [id] : [])}>
          <option value="">{byClass ? 'Choisir une classe…' : 'Choisir un élève…'}</option>
          {choices.map(entry => <option key={entry.id} value={entry.id}>{entry.label}</option>)}
        </SearchableSelect>
      </label>}
      {(mode === 'students' || mode === 'classes') && <>
        <label>Rechercher dans la liste<input type="search" value={search} onChange={event => setSearch(event.target.value)} /></label>
        <button type="button" className="topbar-text-btn" disabled={!shown.length}
          onClick={() => setIds(Array.from(new Set([...ids, ...shown.map(item => item.id)])))}>
          {search.trim() ? 'Ajouter les résultats de la recherche' : 'Tout sélectionner'}
        </button>
        <button type="button" className="topbar-text-btn" disabled={!ids.length} onClick={() => setIds([])}>Tout désélectionner</button>
      </>}
      <strong className="results-selection-count" role="status">{rosterLabel(roster)}</strong>
    </div>
    {(mode === 'students' || mode === 'classes') && <>
      {shown.length ? <div className="results-group-selection results-choice-list">{shown.map(({ id, label }) =>
        <label className="results-check" key={id}>
          <input type="checkbox" checked={selected.has(id)} onChange={event => setIds(toggleId(ids, id, event.target.checked))} />{label}
        </label>)}</div> : <p>Aucun résultat. Modifiez votre recherche ou le niveau.</p>}
      {search.trim() && <p className="results-hint">La recherche conserve aussi les choix qui ne sont plus visibles.</p>}
    </>}
  </div>
}
