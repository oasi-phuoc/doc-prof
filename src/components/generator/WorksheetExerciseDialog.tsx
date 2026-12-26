import { useMemo, useState } from 'react'
import { ACCESS_DOMAIN_OPTIONS } from '@/access'
import { ExercisePicker } from './ExercisePicker'
import type { WorksheetPlan } from './usePageNavigation'
import { isTestPlan, normalizeSearch, selectWorksheet, worksheetChoices, type WorksheetChoiceGroup } from './worksheet-selection'
import './worksheet-exercise-dialog.css'

export function WorksheetExerciseDialog({ plan, onGenerate, onClose }: {
  plan: WorksheetPlan
  onGenerate: (selection: WorksheetPlan) => void
  onClose: () => void
}) {
  const groups = useMemo(() => worksheetChoices(plan), [plan])
  const [omitted, setOmitted] = useState(new Set<string>())
  const [search, setSearch] = useState('')
  const domain = ACCESS_DOMAIN_OPTIONS.find(d => d.id === plan.pages[0]?.domain)?.label
  const total = groups.reduce((sum, group) => sum + group.choices.length, 0)
  const count = total - omitted.size
  const filter = normalizeSearch(search.trim())
  const visible = groups.map(({ title, choices }) => ({
    title, category:choices, choices: choices.filter(choice => normalizeSearch(title + ' ' + choice.label).includes(filter)),
  })).filter(group => group.choices.length)
  const results = visible.flatMap(group => group.choices)
  const anyChecked = results.some(item => !omitted.has(item.id))

  function toggle(choices: WorksheetChoiceGroup['choices'], checked: boolean) {
    const next = new Set(omitted)
    for (const { id } of choices) {
      if (checked) next.delete(id)
      else next.add(id)
    }
    setOmitted(next)
  }

  return <ExercisePicker className="worksheet-picker" title="Composer la fiche"
    subtitle={[domain, plan.title].filter(Boolean).join(' · ')} onClose={onClose}
    search={search} onSearch={total > 6 ? setSearch : undefined}>
    <div className="worksheet-picker-tools">
      <div>
        <p>Décoche les éléments à retirer de la fiche.</p>
        {isTestPlan(plan) && <small>La page de consignes est conservée. Le barème suit ta sélection.</small>}
      </div>
      {total > 1 && <button type="button" disabled={!results.length}
        onClick={() => toggle(results, !anyChecked)}>
        {!anyChecked
          ? filter ? 'Cocher les résultats' : 'Tout cocher'
          : filter ? 'Décocher les résultats' : 'Tout décocher'}
      </button>}
    </div>
    <div className="worksheet-picker-list">
      {!results.length && <p>{total ? 'Aucun résultat pour cette recherche.' : 'Aucun exercice disponible pour cette sélection.'}</p>}
      {visible.map(({ title, choices, category }) => {
        const all = category.every(item => !omitted.has(item.id))
        return <section key={choices[0]!.id} aria-label={title || 'Activités'}>
          {title && <div className="worksheet-picker-group">
            <h3>{title}</h3>
            {category.length > 1 && <button type="button" aria-label={(all ? 'Désélectionner ' : 'Sélectionner ') + title}
              onClick={() => toggle(category, !all)}>{all ? 'Aucun' : 'Tout'}</button>}
          </div>}
          <div className="worksheet-picker-items">
            {choices.map(item => <label key={item.id}>
              <input type="checkbox" checked={!omitted.has(item.id)} onChange={e => toggle([item], e.target.checked)}/>
              {item.label}
            </label>)}
          </div>
        </section>
      })}
    </div>
    <div className="exercise-picker-actions">
      <b aria-live="polite">{count} sur {total} {total === 1 ? 'élément' : 'éléments'}</b>
      {!!omitted.size && <button type="button" onClick={() => { setOmitted(new Set()); setSearch('') }}>Sélection par défaut</button>}
      <button type="button" onClick={onClose}>Annuler</button>
      <button type="button" disabled={!count} onClick={() => {
        const selected = selectWorksheet(plan, omitted)
        if (selected) onGenerate(selected)
      }}>Générer la fiche</button>
    </div>
  </ExercisePicker>
}
