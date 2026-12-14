import { useEffect, useState } from 'react'
import { classesOf, formatNumber, fullName, readPoints, scoreFor, sortedCandidates, type Mark, type Results, type Test } from './model'
import { Filters } from './Roster'

type RowDraft = { grade?: string; points: Record<string, string> }
type Draft = Record<string, RowDraft>

export function ScoreGrid({ data, test, busy, save, onDirty }: { data: Results; test: Test; busy: boolean; save: (next: Results) => Promise<boolean>; onDirty: (value: boolean) => void }) {
  const [className, setClassName] = useState(() => classesOf(data.candidates)[0] ?? '')
  const [level, setLevel] = useState('')
  const [draft, setDraft] = useState<Draft>({})
  const [feedback, setFeedback] = useState('')
  const existing = data.marks[test.id] ?? {}
  const shown = sortedCandidates(data.candidates.filter(c => (!className || c.className === className) && (!level || c.level === level)))
  const changed = Object.keys(draft).length > 0
  useEffect(() => { onDirty(changed) }, [changed, onDirty])
  useEffect(() => {
    if (!changed) return
    const warn = (event: BeforeUnloadEvent) => event.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [changed])

  function rowMark(id: string): Mark | null {
    const row = draft[id]
    const points = { ...existing[id]?.points }
    for (const exercise of test.exercises) {
      const raw = row?.points[exercise.id]
      if (raw === undefined) continue
      const value = readPoints(raw, exercise.max)
      if (value === null) return null
      if (value === undefined) delete points[exercise.id]
      else points[exercise.id] = value
    }
    return { points, grade: (row?.grade ?? existing[id]?.grade ?? '').trim() }
  }

  function change(id: string, key: string | null, value: string) {
    setDraft(current => {
      const old = current[id] ?? { points: {} }
      return { ...current, [id]: key === null ? { ...old, grade: value } : { ...old, points: { ...old.points, [key]: value } } }
    })
    setFeedback('')
  }

  async function saveMarks() {
    const group = { ...existing }
    for (const id of Object.keys(draft)) {
      if (!data.candidates.some(candidate => candidate.id === id)) continue
      const mark = rowMark(id)
      if (!mark) {
        setFeedback('Corrigez les points hors barème avant d’enregistrer.')
        return
      }
      if (Object.keys(mark.points).length || mark.grade) group[id] = mark
      else delete group[id]
    }
    if (await save({ ...data, marks: { ...data.marks, [test.id]: group } })) {
      setDraft({})
      setFeedback('Points et notes enregistrés.')
    }
  }

  return <section className="results-panel">
    <div className="results-heading"><h2>Saisie des points</h2>
      <button type="button" disabled={busy || !changed} className="button small" onClick={() => void saveMarks()}>Enregistrer les points</button>
    </div>
    <p>Saisissez 0 pour une réponse notée zéro. Laissez la case vide si le pointage est en attente. La note se saisit séparément.</p>
    <div className="results-filters"><Filters candidates={data.candidates} {...{ className, level, onClass: setClassName, onLevel: setLevel }} /></div>
    {feedback && <p role="status">{feedback}</p>}
    <div className="results-table-scroll"><table className="results-table results-marks">
      <thead><tr><th scope="col">Candidat</th><th scope="col">Classe · niveau</th><th scope="col">Total</th><th scope="col">Note</th>
        {test.exercises.map(item => <th scope="col" key={item.id} title={item.label}>{item.label}<small>/ {formatNumber(item.max)} pt</small></th>)}
      </tr></thead>
      <tbody>{shown.map(person => {
        const mark = rowMark(person.id)
        const total = scoreFor(test.exercises, mark ?? undefined)
        return <tr key={person.id}>
          <th scope="row">{fullName(person)}</th><td>{person.className} · {person.level}</td>
          <td>{mark && total.entered ? formatNumber(total.earned) + ' / ' + formatNumber(total.max) : '—'}
            {mark && total.entered > 0 && total.percentage === null && <small>{total.entered}/{total.total} saisis</small>}</td>
          <td><input aria-label={'Note · ' + fullName(person)} maxLength={20} value={draft[person.id]?.grade ?? existing[person.id]?.grade ?? ''}
            disabled={busy} onChange={event => change(person.id, null, event.target.value)} /></td>
          {test.exercises.map(item => {
            const saved = existing[person.id]?.points[item.id]
            const value = draft[person.id]?.points[item.id] ?? (saved === undefined ? '' : String(saved).replace('.', ','))
            const invalid = readPoints(value, item.max) === null
            return <td key={item.id}><input inputMode="decimal" maxLength={8} value={value} aria-invalid={invalid}
              aria-label={fullName(person) + ' · ' + item.label + ' · sur ' + formatNumber(item.max)}
              disabled={busy} onChange={event => change(person.id, item.id, event.target.value)} /></td>
          })}
        </tr>
      })}</tbody>
    </table></div>
    {!shown.length && <p>Aucun candidat dans cette sélection.</p>}
  </section>
}
