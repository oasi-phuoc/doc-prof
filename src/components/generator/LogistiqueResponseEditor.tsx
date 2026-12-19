import { NumberEntry } from '@/components/generator/NumberEntry'
import type { LogistiqueResponseLines } from '@/math/types'

export function LogistiqueResponseEditor({ response, onChange }: {
  response: LogistiqueResponseLines
  onChange: (response: LogistiqueResponseLines) => void
}) {
  if (response.kind === 'simple') return (
    <label className="libre-field is-line">
      <span>Lignes de rédaction</span>
      <NumberEntry className="libre-line-input" min={1} max={8} value={response.count} onChange={(event) => {
        const count = event.target.valueAsNumber
        if (Number.isInteger(count) && count >= 1 && count <= 8) onChange({ kind: 'simple', count })
      }} />
    </label>
  )
  return <>
    {response.markers ? <p>Repères du schéma · {response.markers.join(', ')}</p> : <label className="libre-field is-line">
      <span>Réponses à numéroter</span>
      <NumberEntry className="libre-line-input" min={2} max={8} value={response.answers.length} onChange={(event) => {
        const count = event.target.valueAsNumber
        if (Number.isInteger(count) && count >= 2 && count <= 8) {
          onChange({ ...response, answers: Array.from({ length: count }, (_, index) => response.answers[index] ?? '') })
        }
      }} />
    </label>}
    <label className="libre-field is-line">
      <span>Colonnes de réponses</span>
      <select className="libre-line-input" value={response.columns ?? 1} onChange={(event) =>
        onChange({ ...response, columns: event.target.value === '2' ? 2 : undefined })}>
        <option value={1}>Une colonne</option>
        <option value={2}>Deux colonnes</option>
      </select>
    </label>
    <label className="libre-field is-line">
      <span>Lignes par réponse</span>
      <select className="libre-line-input" value={response.linesPerAnswer ?? 1} onChange={(event) =>
        onChange({ ...response, linesPerAnswer: Number(event.target.value) })}>
        {[1, 2, 3].map((count) => <option key={count} value={count}>{count}</option>)}
      </select>
    </label>
    {response.answers.map((answer, index) => <label key={index} className="libre-field is-line">
      <span>Réponse {response.markers?.[index] ?? index + 1}</span>
      <input className="libre-line-input" value={answer} onChange={(event) =>
        onChange({ ...response, answers: response.answers.with(index, event.target.value) })} />
    </label>)}
  </>
}
