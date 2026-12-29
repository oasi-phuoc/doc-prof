import { NumberEntry } from '@/components/generator/NumberEntry'
import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { MathItem, PageConfig } from '@/math/types'
import type { LogistiqueType } from '@/logistique/catalog'
import { logistiqueStoryQuestionChoices, type LogistiqueStory } from '@/logistique/evaluation'
import { assignLogistiqueReplacement, availableLogistiqueQuestions, compatibleLogistiqueReplacement, drawLogistiqueToPoints,
  fillLogistiqueEvaluation, isProtectedLogistiqueQuestion, logistiqueCompositionBank, logistiqueOpenPlaces, logistiqueQuestionModule } from '@/logistique/libre'
import { randomSeed } from '@/math/rng'
import { blockPointsTotal, formatPointsLabel } from '@/tpm/test'
import { LogistiqueQuestionPicker, logistiqueFormatLabel, type LogistiquePlace } from './LogistiqueQuestionPicker'
import { LogistiqueQuestionFormat } from './LogistiqueQuestionFormat'

export function LogistiqueEvaluationEditor({ config, type, story, modules, items, otherItems, instruction, points, renderEditor,
  onChange, onInstruction, onRenew, onClearQuestion, onRestore, note }: {
  config: PageConfig
  type: LogistiqueType
  story?: LogistiqueStory
  modules: { code: string; label: string }[]
  items: MathItem[]
  otherItems: readonly MathItem[]
  instruction: string
  points: number
  renderEditor: (view: { questionId?: string }, selectCreated: (id?: string) => void) => ReactNode
  onChange: (items: MathItem[], count?: number) => void
  onInstruction: (value: string) => void
  onRenew: (id?: string) => void
  onClearQuestion: (item: MathItem) => void
  onRestore: (item: MathItem) => MathItem | undefined
  note?: string
}) {
  const [bank, setBank] = useState<{ target?: string }>()
  const [editing, setEditing] = useState<string>()
  const [notice, setNotice] = useState('')
  const [maximumPoints, setMaximumPoints] = useState(String(config.logistiqueEvaluation?.targetPoints ?? ''))
  const { open, remaining } = logistiqueOpenPlaces(config, items, type.module)
  const quotas = config.logistiqueSelection?.quantities
  const places = useMemo(() => {
    const rows: LogistiquePlace[] = items.map((item, index) => ({
      item, id: item.libreId!, number: index + 1, module: logistiqueQuestionModule(item, type.module),
    }))
    if (!story) {
      const free = remaining
        ? modules.flatMap(({ code }) => Array.from({ length: Math.max(0, remaining[code] ?? 0) }, () => code))
        : Array.from({ length: open }, () => undefined)
      for (const module of free) {
        const number = rows.length + 1
        rows.push({ id: `place-${number}`, number, module })
      }
    }
    return rows
  }, [items, type.module, story, open, remaining, modules])

  const moduleCodes = useMemo(() => modules.map(({ code }) => code), [modules])
  const planned = quotas ? Object.values(quotas).reduce((sum, count) => sum + count, 0) : config.count
  const total = Math.max(planned, places.length)
  const bankItems = useMemo(() => [...items, ...otherItems], [items, otherItems])

  const readBank = useCallback((codes: string[], place?: LogistiquePlace) =>
    story ? place?.item ? logistiqueStoryQuestionChoices(story, moduleCodes, place.item) : []
      : logistiqueCompositionBank(config, type, codes), [config, type, story, moduleCodes])

  function apply(picks: { place: LogistiquePlace; question: MathItem }[]): boolean {
    const current = new Map(places.map((place) => [place.id, place]))
    const used = [...bankItems]
    const replacements = new Map<string, MathItem>()
    for (const { place, question } of picks) {
      const destination = current.get(place.id)
      const source = question.logistiqueSource
      if (!destination || Boolean(destination.item) !== Boolean(place.item) || destination.item?.libreLocked || replacements.has(place.id) ||
          !source || !moduleCodes.includes(source.module) || ((story || quotas) && destination.module !== source.module) ||
          !availableLogistiqueQuestions([question], used).length ||
          (destination.item && !compatibleLogistiqueReplacement(destination.item, question))) return false
      used.push(question)
      const replacement = destination.item ? assignLogistiqueReplacement(destination.item, question, false) : question
      replacements.set(place.id, { ...replacement, logistiqueManual: true, logistiqueRetained: true })
    }
    for (const { place } of picks) if (place.item) onClearQuestion(place.item)
    onChange(places.flatMap((place) => {
      const item = replacements.get(place.id) ?? place.item
      return item ? [item] : []
    }))
    setNotice(picks.length === 1 ? `Question ${picks[0]!.place.number} sélectionnée.` : `${picks.length} questions sélectionnées.`)
    return true
  }

  function fill() {
    const result = fillLogistiqueEvaluation(config, items, randomSeed(), otherItems)
    if (!result) return
    if ('missing' in result) {
      setNotice(`Il manque ${result.missing} question${result.missing === 1 ? '' : 's'} disponible${result.missing === 1 ? '' : 's'}${
        result.modules.length ? ` pour ${result.modules.map((code) => `le module ${code}`).join(' et ')}` : ''
      }. Ajustez le nombre de places ou les formats dans les réglages.`)
      return
    }
    onChange(result.items)
    setNotice(`${result.items.length - items.length} place${open === 1 ? '' : 's'} remplie${open === 1 ? '' : 's'}.`)
  }

  function drawPoints() {
    const maximum = Number(maximumPoints.replace(',', '.'))
    if (!Number.isFinite(maximum) || maximum < 0.5 || maximum > 1000 || maximum * 2 % 1 !== 0) {
      setNotice('Saisissez un maximum entre 0,5 et 1 000 points, par demi-point.')
      return
    }
    const result = drawLogistiqueToPoints(config, type, items, readBank(moduleCodes), otherItems, maximum, points, randomSeed())
    if ('error' in result) {
      setNotice(result.error === 'protected' ? 'Les questions protégées dépassent le maximum demandé ou le quota de leur module.'
        : result.error === 'unscored' ? 'Activez les points de l’évaluation pour utiliser ce tirage.'
          : 'Aucune question disponible ne tient dans le maximum de points demandé.')
      return
    }
    for (const item of items) if (!result.items.includes(item)) onClearQuestion(item)
    setEditing(undefined)
    onChange(result.items, quotas ? undefined : result.items.length)
    setNotice(result.total === maximum ? `Tirage terminé · ${formatPointsLabel(result.total)}.`
      : `Tirage terminé · ${formatPointsLabel(result.total)} sur ${formatPointsLabel(maximum)}. La banque et les quotas actuels ne permettent pas d’atteindre ce maximum.`)
  }

  function update(item: MathItem, patch: Partial<MathItem>) {
    onChange(items.map((entry) => entry.libreId === item.libreId ? { ...entry, ...patch } : entry))
  }

  function move(index: number, offset: number) {
    const next = [...items]
    const [item] = next.splice(index, 1)
    next.splice(index + offset, 0, item!)
    onChange(next)
    setNotice(`Question déplacée à la place ${index + offset + 1}.`)
  }

  return (
    <section className="quad-libre-block logistique-composition" aria-label="Composition de l’évaluation">
      <header>
        <h3>Questions de l’activité</h3>
        <p className="muted">{type.diploma} · {modules.length === 1 ? modules[0]!.label : type.label}</p>
        <p>{items.length} question{items.length === 1 ? '' : 's'} sur {total} · {formatPointsLabel(blockPointsTotal(items, points))}</p>
      </header>
      <div className="logistique-composition-actions">
        <button type="button" className="button small" onClick={() => setBank({})}>
          {story ? 'Choisir les variantes' : 'Choisir mes questions'}
        </button>
        {!story && open > 0 && <button type="button" className="button small secondary" onClick={fill}>Tirer les places libres</button>}
        {items.some((item) => !isProtectedLogistiqueQuestion(item)) &&
          <button type="button" className="button small secondary" onClick={() => { setNotice(''); onRenew() }}>
            {story ? 'Renouveler les questions de la trame' : 'Renouveler les questions tirées'}
          </button>}
      </div>
      {!story && <details>
        <summary>Tirer au barème</summary>
        <p className="muted">Le tirage renouvelle les questions automatiques et garde les questions protégées. Les quotas par module servent de limites.</p>
        <form className="logistique-composition-actions" noValidate onSubmit={(event) => {
          event.preventDefault()
          drawPoints()
        }}>
          <label className="libre-field is-line">
            <span>Maximum de points</span>
            <NumberEntry className="libre-line-input" min="0.5" max="1000" step="0.5" value={maximumPoints}
              onChange={(event) => setMaximumPoints(event.target.value)} />
          </label>
          <button type="submit" className="button small">Tirer jusqu’au maximum</button>
        </form>
      </details>}
      {(notice || note) && <p role="status" className="muted">{note || notice}</p>}
      <ul className="logistique-composition-list" aria-label="Questions">
        {places.map((place) => {
          const { item, number, id, module } = place
          const index = number - 1
          if (!item) return <li key={id} className="logistique-composition-row is-vacant">
            <span><b>{number}.</b> Place libre{module ? ` · Module ${module}` : ''}</span>
            <button type="button" className="button small secondary" aria-label={`Choisir pour la place ${number}`}
              onClick={() => setBank({ target: id })}>Choisir</button>
          </li>
          const status = item.libreLocked ? 'Verrouillée' : item.logistiqueManual ? 'Choisie à la main'
            : item.logistiqueLocalModule ? 'Question libre' : item.logistiqueRetained ? 'Conservée au tirage' : 'Tirée'
          const expanded = editing === id
          return <li key={id} className="logistique-composition-row">
            <div className="logistique-composition-question">
              <b>{number}.</b>
              <div>
                <p className="logistique-composition-prompt">{item.prompt || 'Question à rédiger'}</p>
                <small className="muted">Module {module} · {logistiqueFormatLabel(item)} · {status}
                  {points && !item.noPoints ? ` · ${formatPointsLabel(item.points ?? points)}` : ''}
                  {item.libreCorrectionPending ? ' · Corrigé à vérifier' : ''}</small>
              </div>
            </div>
            <div className="logistique-composition-actions">
              {!item.libreLocked && <>
                <button type="button" className="button small secondary"
                  aria-label={story ? `Choisir une variante pour la question ${number}` : `Remplacer la question ${number}`}
                  onClick={() => setBank({ target: id })}>{story ? 'Choisir une variante' : 'Remplacer'}</button>
                {!story && type.kind === 'verification' && <LogistiqueQuestionFormat item={item} number={number}
                  items={bankItems} diploma={type.diploma} revision={config.logistiqueBankRevision}
                  wording={config.logistiqueWordingMode} onChange={next => {
                    onClearQuestion(item)
                    onChange(items.with(index, next))
                    setNotice(`Question ${number} · ${logistiqueFormatLabel(next)}.`)
                  }} />}
                <button type="button" className="button small secondary" aria-expanded={expanded}
                  aria-label={`${expanded ? 'Fermer le détail de' : 'Modifier'} la question ${number}`}
                  onClick={() => setEditing(expanded ? undefined : id)}>{expanded ? 'Fermer le détail' : 'Modifier'}</button>
              </>}
              <button type="button" className="button small secondary" aria-pressed={Boolean(item.libreLocked)}
                aria-label={`Verrou de la question ${number}`} onClick={() => {
                  if (!item.libreLocked && expanded) setEditing(undefined)
                  update(item, { libreLocked: item.libreLocked ? undefined : true })
                }}>{item.libreLocked ? 'Déverrouiller' : 'Verrouiller'}</button>
            </div>
            {!item.libreLocked && <details className="logistique-composition-more">
              <summary>Autres actions</summary>
              <div className="logistique-composition-actions">
                {isProtectedLogistiqueQuestion(item) && !item.logistiqueLocalModule ?
                  <button type="button" className="button small secondary" onClick={() => {
                    update(item, { logistiqueManual: undefined, logistiqueRetained: undefined })
                    setNotice(`La question ${number} pourra être renouvelée par le prochain tirage.`)
                  }}>Remettre au tirage</button> :
                  <button type="button" className="button small secondary" onClick={() => {
                    setNotice('')
                    onRenew(id)
                  }}>Régénérer la question</button>}
                {item.logistiqueSource && <button type="button" className="button small secondary"
                  onClick={() => {
                    const original = onRestore(item)
                    if (!original || !window.confirm('Restaurer l’énoncé, le corrigé et les supports de la banque pour cette question ?')) return
                    onClearQuestion(item)
                    update(item, { ...assignLogistiqueReplacement(item, original, false), logistiqueManual: item.logistiqueManual })
                  }}>Restaurer la question de la banque</button>}
                {!story && <>
                  <button type="button" className="button small secondary" disabled={!index}
                    aria-label={`Monter la question ${number}`} onClick={() => move(index, -1)}>Monter</button>
                  <button type="button" className="button small secondary" disabled={index === items.length - 1}
                    aria-label={`Descendre la question ${number}`} onClick={() => move(index, 1)}>Descendre</button>
                  {open > 0 && (!remaining || (remaining[module!] ?? 0) > 0) &&
                    <button type="button" className="button small secondary" aria-label={`Dupliquer la question ${number}`} onClick={() => {
                      const { libreId: _, ...copy } = item
                      onChange(items.toSpliced(index + 1, 0, { ...copy, logistiqueRetained: true }))
                    }}>Dupliquer</button>}
                  <button type="button" className="button small secondary" aria-label={`Supprimer la question ${number}`} onClick={() => {
                    onClearQuestion(item)
                    onChange(items.filter((entry) => entry.libreId !== id))
                    setNotice(`Question ${number} retirée. Une place est libre.`)
                  }}>Supprimer</button>
                </>}
              </div>
            </details>}
            {expanded && !item.libreLocked && renderEditor({ questionId: id }, setEditing)}
          </li>
        })}
      </ul>
      <details>
        <summary>Consigne de l’activité</summary>
        <textarea className="libre-line-input is-textarea" aria-label="Consigne" rows={2}
          value={instruction} onChange={(event) => onInstruction(event.target.value)} />
      </details>
      {!story && open > 0 && renderEditor({}, setEditing)}
      <LogistiqueQuestionPicker modules={modules} preferredModule={type.module} places={places} target={bank?.target}
        open={Boolean(bank)} story={Boolean(story)} bindModule={Boolean(story || quotas)} readBank={readBank} items={bankItems}
        close={() => setBank(undefined)} apply={apply} />
    </section>
  )
}
