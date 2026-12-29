import { useMemo, useState } from 'react'
import type { MathItem } from '@/math/types'
import type { LogistiqueDiploma } from '@/logistique/catalog'
import { assignLogistiqueReplacement } from '@/logistique/libre'
import { formatCandidates, questionFormat, questionFormats, type QuestionFormat } from '@/logistique/question-formats'
import type { LogistiqueWordingMode } from '@/logistique/wording'

export function LogistiqueQuestionFormat({ item, number, items, diploma, revision, wording, onChange }: {
  item: MathItem
  number: number
  items: readonly MathItem[]
  diploma: LogistiqueDiploma
  revision?: string
  wording?: LogistiqueWordingMode
  onChange: (next: MathItem) => void
}) {
  const [open, setOpen] = useState(false)
  const [format, setFormat] = useState<QuestionFormat>()
  const [index, setIndex] = useState(0)
  const candidates = useMemo(() => open && format ? formatCandidates(item, items, diploma, format, revision, wording) : [],
    [open, format, item, items, diploma, revision, wording])
  const candidate = candidates[index]
  const sameQuestion = candidate && candidate.logistiqueSource?.id === item.logistiqueSource?.id
  const current = questionFormat(item)
  if (item.libreLocked) return null
  return <>
    <button type="button" className="button small secondary" aria-label={'Format de la question ' + number}
      aria-expanded={open} onClick={() => { setOpen(!open); setFormat(undefined) }}>Format</button>
    {open && <div className="logistique-composition-row" style={{ flexBasis: '100%' }} role="group" aria-label={'Formats de la question ' + number}>
      <div className="logistique-composition-actions">
        {(Object.keys(questionFormats) as QuestionFormat[]).map(key => (
          <button type="button" key={key} className={'button small' + (key === format ? '' : ' secondary')}
            aria-pressed={key === format} disabled={key === current}
            onClick={() => { setFormat(key); setIndex(0) }}>{questionFormats[key]}</button>
        ))}
      </div>
      {format && (candidate ? <>
        <small className="muted">{sameQuestion ? 'Même question' : 'Autre question du module ' + candidate.logistiqueSource?.module}
          {item.libreCorrectionPending ? ' · Vérifiez vos modifications avant de confirmer.' : ''}</small>
        <p className="logistique-composition-prompt">{candidate.prompt}</p>
        {candidate.options && <ul>{candidate.options.map(option => <li key={option}>{option}</li>)}</ul>}
        {candidate.logistiqueVisualExercise && <div className="logistique-composition-actions">
          {candidate.logistiqueVisualExercise.photos.map(({ src, alt }, i) => <figure key={src} style={{ width: '29%', margin: 0 }}>
            <img src={import.meta.env.BASE_URL + src.replace(/^\//, '')} alt={alt} style={{ width: '100%' }} />
            <figcaption>{'ABC'[i]}</figcaption>
          </figure>)}
        </div>}
        <small style={{ whiteSpace: 'pre-line' }}>Corrigé · {candidate.answer}</small>
        <div className="logistique-composition-actions">
          <button type="button" className="button small" onClick={() => {
            onChange({ ...assignLogistiqueReplacement(item, candidate, false), logistiqueManual: true })
            setOpen(false)
          }}>{sameQuestion ? 'Appliquer le format' : 'Remplacer par cette question'}</button>
          {candidates.length > 1 && <button type="button" className="button small secondary"
            onClick={() => setIndex((index + 1) % candidates.length)}>Autre proposition</button>}
        </div>
      </> : <small role="status">Aucune question disponible dans ce format pour ce module.</small>)}
    </div>}
  </>
}
