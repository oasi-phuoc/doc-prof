import { useState } from 'react'
import type { Topic } from '@/math/types'
import { allocateLogistiqueThemes, LOGISTIQUE_COMPOSITION_MAX_ITEMS } from '@/logistique/libre'
import { NumberEntry } from './NumberEntry'

export function LogistiqueThemeGroups({ themes, modules, capacities, selection, onApply }: {
  themes: readonly Pick<Topic, 'id' | 'label'>[]
  modules: readonly { code: string; topic: string }[]
  capacities: ReadonlyMap<string, number>
  selection: readonly string[]
  onApply: (modules: string[], quantities: Record<string, number>) => void
}) {
  const [counts, setCounts] = useState<Record<string, number>>({})
  const groups = themes.map(({ id, label }) => {
    const codes = modules.filter(m => m.topic === id && capacities.get(m.code)).map(m => m.code)
      .sort((a, b) => Number(selection.includes(b)) - Number(selection.includes(a)))
    const available = codes.reduce((sum, code) => sum + (capacities.get(code) ?? 0), 0)
    return { id, label, codes, available, count: counts[id] ?? 0 }
  })
  const active = groups.filter(group => group.count > 0)
  const allocation = allocateLogistiqueThemes(active, capacities)
  const total = active.reduce((sum, group) => sum + group.count, 0)
  return <details className="logistique-bank">
    <summary>Composer par thème</summary>
    <p className="muted">Cochez les thèmes et fixez le nombre de questions de chaque groupe. Les modules déjà choisis sont servis en premier.</p>
    <ul className="logistique-selection-list" aria-label="Groupes de questions par thème">
      {groups.map(({ id, label, available, count }) => {
        const max = Math.min(available, LOGISTIQUE_COMPOSITION_MAX_ITEMS)
        return <li key={id}>
          <input type="checkbox" checked={count > 0} disabled={!available && !count} aria-label={label}
            style={{ width: 'auto' }} onChange={e => setCounts({ ...counts, [id]: e.target.checked ? Math.min(3, max) : 0 })} />
          <span>{label}</span>
          {count > 0 && <NumberEntry className="pill-input" min={1} max={max} value={count}
            aria-label={'Nombre de questions du thème ' + label}
            onChange={e => setCounts({ ...counts, [id]: Math.max(1, Math.min(max, Math.floor(Number(e.target.value) || 1))) })} />}
        </li>
      })}
    </ul>
    {active.length > 0 && <p className="muted" role="status">
      {allocation ? total + ' question' + (total > 1 ? 's' : '') + ' · Modules ' + allocation.modules.join(', ')
        : total > LOGISTIQUE_COMPOSITION_MAX_ITEMS ? 'Maximum de ' + LOGISTIQUE_COMPOSITION_MAX_ITEMS + ' questions.'
        : 'Diminuez les quantités ou changez le filtre de format.'}
    </p>}
    <button type="button" className="button small" disabled={!allocation}
      onClick={() => allocation && onApply(allocation.modules, allocation.quantities)}>Appliquer les groupes</button>
  </details>
}
