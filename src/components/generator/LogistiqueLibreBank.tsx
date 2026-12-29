import { NumberEntry } from '@/components/generator/NumberEntry'
import { useMemo, useState } from 'react'
import { logistiqueModules, logistiquePresentationLabels, type LogistiqueType } from '@/logistique/catalog'
import { logistiqueQuestionItems } from '@/logistique/generate'
import { availableLogistiqueQuestions, isProtectedLogistiqueQuestion, logistiqueItemPresentation, selectLogistiqueLot } from '@/logistique/libre'
import type { LogistiqueWordingMode } from '@/logistique/wording'
import { randomSeed } from '@/math/rng'
import type { LogistiqueFormatSelection, MathItem } from '@/math/types'
import { LogistiqueTableView } from '@/components/item-view/logistique-table'
import { SelectBox } from './SelectBox'

const PAGE_SIZE = 6

function searchText(value: string) {
  return value.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase().trim()
}

export function LogistiqueLibreBank({ type, revision, presentation, wording, items, allowedModules, remainingSlots, onAdd, onReroll }: {
  type: LogistiqueType
  revision?: string
  presentation?: LogistiqueFormatSelection
  wording?: LogistiqueWordingMode
  items: readonly MathItem[]
  allowedModules?: readonly string[]
  remainingSlots?: Readonly<Record<string, number>>
  onAdd: (items: MathItem[]) => void
  onReroll?: () => void
}) {
  const [module, setModule] = useState(type.module)
  const [query, setQuery] = useState('')
  const [checked, setChecked] = useState<string[]>([])
  const [limit, setLimit] = useState(PAGE_SIZE)
  const [quantity, setQuantity] = useState(1)
  const [notice, setNotice] = useState('')
  const modules = useMemo(() => logistiqueModules(type.domain).filter(({ code }) =>
    !allowedModules || allowedModules.includes(code)), [type.domain, allowedModules])
  const activeModule = modules.find(({ code }) => code === module) ?? modules[0]
  const code = activeModule?.code
  const bank = useMemo(() => code ? logistiqueQuestionItems(type, [code], revision, presentation, wording) : [],
    [type, code, revision, presentation, wording])
  const available = useMemo(() => availableLogistiqueQuestions(bank, items), [bank, items])
  const selected = available.filter((item) => checked.includes(item.logistiqueSource!.id))
  const selectable = new Set(availableLogistiqueQuestions(available, selected))
  const label = activeModule?.label ?? ''
  const words = searchText(query).split(/\s+/).filter(Boolean)
  const matches = available.filter((item) => {
    const searchable = searchText(`${label} ${item.logistiqueSource?.theorySection ?? ''} ${item.prompt ?? ''}`)
    return words.every((word) => searchable.includes(word))
  })
  const slots = remainingSlots && code ? Math.max(0, remainingSlots[code] ?? 0) : undefined
  const maxAdd = Math.min(available.length, slots ?? available.length)
  const matchingSlots = Math.min(matches.length, maxAdd)
  const lotSize = Math.max(1, Math.min(quantity, matchingSlots))

  function add(added: MathItem[]) {
    if (!added.length || added.length > maxAdd) return
    onAdd(added.map((item) => ({ ...item, logistiqueRetained: true })))
    setChecked([])
    setNotice(added.length === 1 ? '1 question ajoutée.' : `${added.length} questions ajoutées.`)
  }

  return (
    <details className="quad-libre-block logistique-bank">
      <summary>Banque de questions</summary>
      {!code ? <p className="muted">Sélectionnez un module pour accéder à sa banque.</p> : <>
      <SelectBox label="Module de la banque" value={code} onChange={(next) => {
        setModule(next)
        setLimit(PAGE_SIZE)
        setChecked([])
        setNotice('')
      }}>
        {modules.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
      </SelectBox>
      <label className="libre-field is-line">
        <span>Rechercher une question</span>
        <input className="libre-line-input" type="search" placeholder="Mot ou chapitre du cours" value={query} onChange={(event) => {
          setQuery(event.target.value)
          setLimit(PAGE_SIZE)
        }} />
      </label>
      <small className="muted">{matches.length} résultat{matches.length === 1 ? '' : 's'} · {available.length} disponibles dans le module</small>
      {slots === 0 && <p className="muted">Le quota de ce module est atteint. Utilisez « Choisir dans la banque » pour remplacer une question.</p>}
      {slots !== undefined && slots > 0 && <p className="muted">Places disponibles dans le quota · {slots}</p>}
      {matches.length > 0 && (
        <ul className="libre-item-list" aria-label="Résultats de la banque">
          {matches.slice(0, limit).map((item) => {
            const id = item.logistiqueSource!.id
            const format = logistiqueItemPresentation(item)
            return (
              <li key={id} className="libre-item-card">
                <label className="logistique-bank-question">
                  <input type="checkbox" checked={checked.includes(id)}
                    disabled={!checked.includes(id) && (selected.length >= maxAdd || !selectable.has(item))} onChange={(event) => {
                    const active = event.target.checked
                    setChecked((current) => active ? [...current, id] : current.filter((value) => value !== id))
                  }} />
                  <span>{item.prompt}</span>
                </label>
                {(presentation === 'tous' || Array.isArray(presentation)) && <small className="muted">
                  {format ? logistiquePresentationLabels[format] : item.calcAnswer !== undefined ? 'Calcul' : 'Réponse ouverte'}
                </small>}
                {item.logistiqueSource?.theorySection && <small className="muted">Cours · {item.logistiqueSource.theorySection}</small>}
                <details>
                  <summary>Corrigé</summary>
                  {item.logistiqueTable && <LogistiqueTableView table={item.logistiqueTable} mode="answers" />}
                  {item.calcAnswer && <p>{item.calcAnswer}</p>}
                  <p>{item.answer}</p>
                </details>
              </li>
            )
          })}
        </ul>
      )}
      {limit < matches.length && <button type="button" className="button small secondary"
        onClick={() => setLimit(limit + PAGE_SIZE)}>Voir plus de questions</button>}
      <button type="button" className="button small secondary" disabled={!selected.length || selected.length > maxAdd}
        onClick={() => add(selected)}>Ajouter la sélection ({selected.length})</button>
      <div className="logistique-bank-lot">
        <label className="libre-field is-line">
          <span>Quantité du lot</span>
          <NumberEntry className="pill-input" min={1} max={Math.max(1, matchingSlots)} disabled={!matchingSlots}
            value={lotSize} onChange={(event) => setQuantity(Math.max(1, Math.floor(Number(event.target.value) || 1)))} />
        </label>
        <button type="button" className="button small secondary" disabled={!matchingSlots}
          onClick={() => add(selectLogistiqueLot(matches, lotSize, randomSeed()))}>Ajouter un lot</button>
      </div>
      </>}
      {onReroll && <button type="button" className="button small secondary"
        disabled={items.length > 0 && items.every(isProtectedLogistiqueQuestion)} onClick={onReroll}>
        Régénérer les questions tirées
      </button>}
      {notice && <small role="status">{notice}</small>}
    </details>
  )
}
