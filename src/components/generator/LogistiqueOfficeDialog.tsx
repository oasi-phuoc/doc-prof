import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { LogistiqueDiploma } from '@/logistique/catalog'
import { downloadOfficeActivity, officeActivities, type OfficeActivity, type OfficeExport } from '@/logistique/bureautique/activites'
import { ExercisePicker } from './ExercisePicker'
import { normalizeSearch } from './worksheet-selection'
import './logistique-office.css'

const modules: Record<string, string> = {
  '804': 'Bases informatiques', '805': 'Word', '806': 'Excel', '807': 'PowerPoint', '808': 'OneNote',
}

function OfficeDownloads({ activity }: { activity: OfficeActivity }) {
  const [pending, setPending] = useState<OfficeExport>()
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  async function download(part: OfficeExport, label: string) {
    if (pending) return
    setPending(part)
    setError('')
    setMessage(`Préparation du téléchargement « ${label} »…`)
    try {
      await downloadOfficeActivity(activity.id, part)
      setMessage(`Téléchargement lancé pour « ${label} ».`)
    } catch (reason) {
      setMessage('')
      setError(reason instanceof Error ? reason.message : 'Le téléchargement a échoué. Réessayez.')
    } finally {
      setPending(undefined)
    }
  }

  function file(part: OfficeExport, label: string) {
    return <button type="button" disabled={!!pending} aria-busy={pending === part}
      onClick={() => void download(part, label)}>
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
        strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4" />
      </svg>
      {label}
    </button>
  }

  return <section aria-label="Téléchargements" className="office-downloads">
    <h4>À remettre à l’élève</h4>
    <div>{file('donnees', 'Données')}{file('base', 'Base et ressources')}</div>
    <h4>Pour l’enseignant</h4>
    <div>
      {file('resultat', activity.kind === 'evaluation' ? 'Résultat et barème' : 'Résultat')}
      {file('complet', 'Dossier complet')}
    </div>
    <p>Le dossier complet contient aussi le corrigé.</p>
    <p role="status">{message}</p>
    {error && <p role="alert">{error}</p>}
  </section>
}

function summary(item: OfficeActivity) {
  const kind = item.kind === 'evaluation' ? 'Évaluation' : 'Exercice'
  return `${kind} · ${item.year}${item.points ? ' · ' + item.points + ' pts' : ''}`
}

export default function LogistiqueOfficeDialog({ diploma, initialModule, onClose }: {
  diploma: LogistiqueDiploma
  initialModule: string
  onClose: () => void
}) {
  // Le filtre reste indépendant du module de la fiche imprimable, y compris en AFP.
  const [module, setModule] = useState(modules[initialModule] ? initialModule : '')
  const [year, setYear] = useState('')
  const [kind, setKind] = useState('')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const available = officeActivities.filter(item => !item.diploma || item.diploma === diploma)
  const years = [...new Set(available.map(item => item.year))].sort()
  const terms = normalizeSearch(search).trim().split(/\s+/).filter(Boolean)
  const results = available.filter(item => {
    if ((module && item.module !== module) || (year && item.year !== year) || (kind && item.kind !== kind)) return false
    const text = normalizeSearch([item.id, item.title, item.module, modules[item.module], item.description, summary(item)].join(' '))
    return terms.every(term => text.includes(term))
  })
  const active = results.find(item => item.id === selected) ?? results[0]

  useLayoutEffect(() => {
    const container = list.current
    const row = container?.querySelector('input:checked')?.closest('label')
    if (!container || !row) return
    const bounds = container.getBoundingClientRect()
    const target = row.getBoundingClientRect()
    if (target.top < bounds.top || target.bottom > bounds.bottom) {
      container.scrollTop += target.top - bounds.top - 6
    }
  }, [active, search, module, year, kind])

  function retainSelection() {
    setSelected(active?.id ?? '')
  }

  return createPortal(<ExercisePicker className="office-picker no-print" step={`Logistique ${diploma} · 804 à 808`}
    title="Bureautique" search={search} onSearch={value => { setSearch(value); retainSelection() }} onClose={onClose}>
    <div className="office-filters">
      <label>Module bureautique
        <select value={module} onChange={event => { setModule(event.target.value); retainSelection() }}>
          <option value="">Tous les modules</option>
          {Object.entries(modules).map(([code, name]) => <option key={code} value={code}>{code} · {name}</option>)}
        </select>
      </label>
      <label>Année
        <select value={year} onChange={event => { setYear(event.target.value); retainSelection() }}>
          <option value="">Toutes</option>
          {years.map(value => <option key={value}>{value}</option>)}
        </select>
      </label>
      <label>Type
        <select value={kind} onChange={event => { setKind(event.target.value); retainSelection() }}>
          <option value="">Tous</option>
          <option value="exercice">Exercices</option>
          <option value="evaluation">Évaluations</option>
        </select>
      </label>
    </div>
    <div className="office-count">
      <b aria-live="polite">{results.length} {results.length > 1 ? 'activités' : 'activité'}</b>
      <button type="button" onClick={() => {
        setModule(''); setYear(''); setKind(''); setSearch(''); retainSelection()
      }}>Effacer les filtres</button>
    </div>
    {active ? <div className="office-selection">
      <div className="office-choices" role="radiogroup" aria-label="Activités bureautiques" ref={list}>
        {results.map(item => <label key={item.id}>
          <input type="radio" name="office-choice" value={item.id} checked={active.id === item.id}
            onChange={() => setSelected(item.id)} />
          <span><strong>{item.title}</strong><small>{item.id} · {summary(item)}</small></span>
        </label>)}
      </div>
      <article className="office-detail" key={active.id} aria-label="Activité sélectionnée">
        <div className="office-id">{modules[active.module]} · {active.id}</div>
        <h3>{active.title}</h3>
        <p>{summary(active)}</p>
        <h4>Compétences travaillées</h4>
        <p>{active.description}</p>
        {active.note && <p className="office-note">{active.note}</p>}
        <OfficeDownloads activity={active} />
      </article>
    </div> : <p className="office-empty">Aucune activité trouvée. Essayez un autre mot ou effacez les filtres.</p>}
  </ExercisePicker>, document.body)
}
