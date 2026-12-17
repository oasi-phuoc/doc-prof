import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { MathItem } from '@/math/types'
import { ItemView } from '@/components/ItemView'
import { logistiquePresentationLabels } from '@/logistique/catalog'
import { availableLogistiqueQuestions, compatibleLogistiqueReplacement, logistiqueItemPresentation } from '@/logistique/libre'

export type LogistiquePlace = { id: string; number: number; module?: string; item?: MathItem }
type ModuleOption = { code: string; label: string }
type PickedQuestion = { place: LogistiquePlace; question: MathItem }

export function logistiqueFormatLabel(item: MathItem) {
  const format = logistiqueItemPresentation(item)
  return format ? logistiquePresentationLabels[format] : item.calcAnswer != null ? 'Calcul' : 'Réponse ouverte'
}

function searchable(text: string): string {
  return text.normalize('NFD').replace(/\p{Mark}/gu, '').toLowerCase()
}

function placeLabel(place: LogistiquePlace) {
  if (!place.item) return `Place libre ${place.number}`
  const prompt = place.item.prompt?.trim() ?? ''
  return `Question ${place.number}${prompt ? ` — ${prompt.length > 85 ? prompt.slice(0, 85) + '…' : prompt}` : ''}`
}

export function LogistiqueQuestionPicker({ modules, preferredModule, places, target, items, open, story, bindModule, readBank, close, apply }: {
  modules: ModuleOption[]
  preferredModule: string
  places: LogistiquePlace[]
  target?: string
  items: readonly MathItem[]
  open: boolean
  story: boolean
  bindModule: boolean
  readBank: (modules: string[], place?: LogistiquePlace) => MathItem[]
  close: () => void
  apply: (picks: PickedQuestion[]) => boolean
}) {
  const title = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const search = useRef<HTMLInputElement>(null)
  const body = useRef<HTMLDivElement>(null)
  const scrollTop = useRef(0)
  const lastTrigger = useRef<HTMLElement | null>(null)
  const [draft, setDraft] = useState<PickedQuestion[]>([])
  const [requestedModule, setModule] = useState('')
  const [requestedPlace, setPlace] = useState('')
  const [query, setQuery] = useState('')
  const [format, setFormat] = useState('')
  const [correction, showCorrection] = useState('')
  const [error, setError] = useState('')

  const fixed = places.find(({ id }) => id === target)
  const moduleFilter = bindModule && fixed?.module ? fixed.module
    : modules.some(({ code }) => code === requestedModule) ? requestedModule
      : story ? modules.find(({ code }) => code === preferredModule)?.code ?? modules[0]?.code ?? '' : ''
  const eligible = places.filter((place) => (!target || target === place.id) &&
    (!moduleFilter || !bindModule || !place.module || place.module === moduleFilter) && !place.item?.libreLocked)
  const assigned = new Set(draft.map(({ place }) => place.id))
  const choices = eligible.filter(({ id }) => !assigned.has(id))
  const preferred = choices.find(({ id }) => id === requestedPlace)
  const destination = preferred ?? choices.find(({ item }) => !item) ?? choices[0]
  const storyPlace = story ? fixed ?? destination ?? eligible[0] : undefined
  const codes = useMemo(() => moduleFilter ? [moduleFilter] : modules.map(({ code }) => code), [modules, moduleFilter])
  const bank = useMemo(() => {
    if (!open || !codes.length) return []
    return readBank(codes, storyPlace)
  }, [open, codes, storyPlace, readBank])
  const idFor = (item: MathItem) => item.logistiqueSource?.id
  const alreadyUsed = new Set(items.map(idFor))
  const selected = new Map(draft.map((entry) => [idFor(entry.question), entry]))
  const available = new Set(availableLogistiqueQuestions(bank, [...items, ...draft.map(({ question }) => question)]))
  const labels = new Map(modules.map(({ code, label }) => [code, label]))
  function suitablePlace(question: MathItem) {
    const accepts = (place: LogistiquePlace) => (!bindModule || !place.module || place.module === question.logistiqueSource?.module)
      && (!place.item || compatibleLogistiqueReplacement(place.item, question))
    if (preferred) return accepts(preferred) ? preferred : undefined
    return choices.find((place) => !place.item && accepts(place)) ?? choices.find(accepts)
  }
  const formats: string[] = [...new Set(bank.map(logistiqueFormatLabel))]
  const terms = searchable(query).trim().split(/\s+/).filter(Boolean)
  const matches = bank.filter((question) =>
    (!format || !formats.includes(format) || logistiqueFormatLabel(question) === format) &&
    terms.every((term) => searchable(`${question.prompt ?? ''} ${question.logistiqueSource?.theorySection ?? ''} ${labels.get(question.logistiqueSource?.module ?? '') ?? ''}`).includes(term)))

  useEffect(() => {
    const node = dialog.current
    if (!node || !open) return
    lastTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    node.showModal()
    search.current?.focus({ preventScroll: true })
    if (body.current) body.current.scrollTop = scrollTop.current
    return () => {
      node.close()
      lastTrigger.current?.focus({ preventScroll: true })
    }
  }, [open])

  function dismiss() {
    setDraft([])
    setPlace('')
    showCorrection('')
    setError('')
    close()
  }

  function stage(question: MathItem, place: LogistiquePlace) {
    setDraft([...draft, { place, question }])
    setPlace('')
    showCorrection('')
    setError('')
  }

  return (
    <dialog ref={dialog} className="logistique-picker" aria-labelledby={title}
      onCancel={(event) => { event.preventDefault(); dismiss() }}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        dismiss()
      }}>
      {open && <>
        <header className="logistique-picker-header">
          <h3 id={title}>{story ? 'Choisir une variante' : 'Choisir mes questions'}</h3>
          <button className="button small secondary" type="button" onClick={dismiss}>Fermer la banque</button>
        </header>
        <div ref={body} className="logistique-picker-body" onScroll={(event) => { scrollTop.current = event.currentTarget.scrollTop }}>
          {modules.length > 0 && (modules.length === 1 || bindModule && fixed?.module ?
            <b>{labels.get(moduleFilter) ?? modules[0]?.label}</b> :
            <label className="libre-field is-line">
              <span>{story ? 'Étape de la trame' : 'Module de la banque'}</span>
              <select className="libre-line-input" value={moduleFilter} onChange={(event) => {
                setModule(event.target.value)
                setPlace('')
                setFormat('')
                showCorrection('')
              }}>
                {!story && <option value="">Tous les modules sélectionnés</option>}
                {modules.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
              </select>
            </label>)}
          {destination && (target ? <p>{placeLabel(destination)}</p> :
            <label className="libre-field is-line">
              <span>Emplacement dans la fiche</span>
              <select className="libre-line-input" value={preferred?.id ?? ''} onChange={(event) => {
                setPlace(event.target.value)
              }}>
                <option value="">Première place compatible</option>
                {choices.map((place) => <option key={place.id} value={place.id}>{placeLabel(place)}</option>)}
              </select>
            </label>)}
          <div className="logistique-picker-filters">
            <label className="libre-field is-line">
              <span>Rechercher dans la banque</span>
              <input ref={search} className="libre-line-input" type="search" placeholder="Mot ou chapitre du cours" value={query}
                onChange={(event) => setQuery(event.target.value)} />
            </label>
            {formats.length > 1 && <label className="libre-field is-line">
              <span>Format</span>
              <select className="libre-line-input" value={formats.includes(format) ? format : ''} onChange={(event) => {
                setFormat(event.target.value)
              }}>
                <option value="">Tous les formats</option>
                {formats.map((label) => <option key={label} value={label}>{label}</option>)}
              </select>
            </label>}
          </div>
          {!codes.length ? <p>Sélectionnez un module dans les réglages de l’évaluation.</p>
            : <>
              {!destination && <p>{draft.length ? 'Toutes les places modifiables de cette sélection sont attribuées.'
                : 'Aucune place modifiable. Les places verrouillées se déverrouillent depuis la liste de l’activité.'}</p>}
              {!matches.length ? <p>{bank.length ? 'Aucun résultat. Modifiez la recherche ou le filtre.'
                : story ? 'Aucune autre variante disponible pour cette étape.'
                  : 'Aucune question disponible pour ces modules et les formats de l’activité.'}</p> : <>
                <p className="muted" role="status">{matches.length} question{matches.length === 1 ? '' : 's'} · {available.size} dans la banque hors fiche et sélection</p>
                <ul className="logistique-picker-results" aria-label="Résultats de la banque">
                  {matches.map((question) => {
                    const id = question.logistiqueSource!.id
                    const picked = selected.get(id)
                    const onSheet = alreadyUsed.has(id)
                    const place = available.has(question) ? suitablePlace(question) : undefined
                    const blocked = onSheet ? 'Déjà dans la fiche'
                      : !available.has(question) ? 'Énoncé déjà utilisé'
                        : !place ? 'Aucune place compatible avec ce module et ce barème' : undefined
                    return <li key={id}>
                      <small className="muted">Module {question.logistiqueSource!.module} · {logistiqueFormatLabel(question)}
                        {question.logistiqueSource?.theorySection && <> · {question.logistiqueSource.theorySection}</>}
                      </small>
                      <label className="logistique-picker-check">
                        <input type="checkbox" checked={Boolean(picked || onSheet)} disabled={!picked && !place}
                          onChange={() => {
                            if (picked) setDraft(draft.filter((entry) => entry !== picked))
                            else if (place) stage(question, place)
                          }} />
                        <span>{question.prompt}</span>
                      </label>
                      <div className="logistique-composition-actions">
                        {picked ? <small className="muted">{placeLabel(picked.place)}</small> : blocked ?
                          <small className="muted">{blocked}</small> : place &&
                          <small className="muted">{place.item ? `Remplacera la question ${place.number}` : `Remplira la place ${place.number}`}</small>}
                        <button type="button" className="button small secondary" aria-expanded={correction === id}
                          onClick={() => showCorrection(correction === id ? '' : id)}>Voir le corrigé</button>
                      </div>
                      {correction === id && <div className="logistique-picker-correction">
                        <ItemView item={question} mode="answers" index={0} hideNumber draftGrid={false} />
                      </div>}
                    </li>
                  })}
                </ul>
              </>}
            </>}
        </div>
        {draft.length > 0 && <section className="logistique-picker-selection" aria-label="Sélection à appliquer">
          <ul>
            {draft.map(({ place, question }) => <li key={place.id}>
              <span><b>{place.item ? 'Question' : 'Place'} {place.number}</b> · {question.prompt}</span>
              <button type="button" className="button small secondary" aria-label={`Retirer la sélection pour la place ${place.number}`}
                onClick={() => { setDraft(draft.filter((entry) => entry.place.id !== place.id)); setPlace(place.id) }}>Retirer</button>
            </li>)}
          </ul>
        </section>}
        <footer className="logistique-picker-footer">
          <button type="button" className="button small secondary" onClick={dismiss}>Annuler la sélection</button>
          <button type="button" className="button small" disabled={!draft.length} onClick={() => {
            if (apply(draft)) dismiss()
            else setError('La fiche a changé. Fermez la banque et choisissez de nouveau vos questions.')
          }}>Appliquer la sélection{draft.length > 0 ? ` (${draft.length})` : ''}</button>
          {error && <p role="alert">{error}</p>}
        </footer>
      </>}
    </dialog>
  )
}
