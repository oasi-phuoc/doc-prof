import { useEffect, useState, type KeyboardEvent } from 'react'
import { classesOf, exerciseCompetence, exercisesInDisplayOrder, formatNumber, fullName, gradeFor, readPoints,
  scoreFor, sortedCandidates, TCF_COMPETENCE_DETAILS, type Mark, type Results, type Test } from './model'
import { Filters } from './Roster'

type Draft = Record<string, Record<string, string>>
const directions = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1], Enter: [1, 0] } as const
function moveCell(event: KeyboardEvent<HTMLInputElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || (event.shiftKey && event.key !== 'Enter') || !Object.hasOwn(directions, event.key)) return
  const [vertical, horizontal] = directions[event.key as keyof typeof directions]
  const cell = event.currentTarget.closest('td')
  const row = cell?.closest('tr')
  const body = row?.closest('tbody')
  if (!body || !row || !cell) return
  const next = body.rows[row.sectionRowIndex + (event.shiftKey ? -vertical : vertical)]?.cells[cell.cellIndex + horizontal]?.querySelector<HTMLInputElement>('input:not([disabled])')
  if (!next) return
  event.preventDefault()
  next.focus()
  next.select()
}

export function ScoreGrid({ data, test, busy, save, onDirty }: { data: Results; test: Test; busy: boolean; save: (next: Results) => Promise<boolean>; onDirty: (value: boolean) => void }) {
  const [className, setClassName] = useState(() => classesOf(data.candidates)[0] ?? '')
  const [level, setLevel] = useState('')
  const [draft, setDraft] = useState<Draft>({})
  const [feedback, setFeedback] = useState('')
  const [remaining, setRemaining] = useState(false)
  const [search, setSearch] = useState('')
  const existing = data.marks[test.id] ?? {}
  const exercises = exercisesInDisplayOrder(test)
  const shown = sortedCandidates(data.candidates.filter(c => (!className || c.className === className) && (!level || c.level === level) &&
    (!search.trim() || [fullName(c), `${c.givenName} ${c.familyName}`].some(name => name.toLocaleLowerCase('fr-CH').includes(search.trim().toLocaleLowerCase('fr-CH'))))))
  const changed = Object.keys(draft).length > 0
  const invalidCount = Object.values(draft).flatMap(row => test.exercises.filter(exercise => row[exercise.id] !== undefined &&
    readPoints(row[exercise.id], exercise.max) === null)).length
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
      const raw = row?.[exercise.id]
      if (raw === undefined) continue
      const value = readPoints(raw, exercise.max)
      if (value === null) return null
      if (value === undefined) delete points[exercise.id]
      else points[exercise.id] = value
    }
    return { points, grade: gradeFor(scoreFor(test.exercises, { points, grade: '' })) }
  }

  function change(id: string, key: string, value: string) {
    setDraft(current => ({ ...current, [id]: { ...current[id], [key]: value } }))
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
      if (Object.keys(mark.points).length) group[id] = mark
      else delete group[id]
    }
    if (await save({ ...data, marks: { ...data.marks, [test.id]: group } })) {
      setDraft({})
      setFeedback('Points enregistrés.')
    }
  }
  const rows = shown.map(person => {
    const mark = rowMark(person.id)
    return { person, mark, total: scoreFor(test.exercises, mark ?? undefined), dirty: Boolean(draft[person.id]) }
  })
  const complete = rows.filter(row => row.total.percentage !== null).length
  const visible = remaining ? rows.filter(row => row.total.percentage === null || row.dirty) : rows

  return <section className="results-panel">
    <div className="results-heading"><h2>Saisie des points</h2>
      <button type="button" disabled={busy || !changed || invalidCount > 0} className="button small" onClick={() => void saveMarks()}>Enregistrer les points</button>
    </div>
    <p>Écrivez 0 pour un exercice qui vaut zéro. Laissez la case vide si les points manquent. La note sur 6 apparaît quand la ligne est complète.</p>
    <p className="results-hint">Utilisez les flèches pour changer de case. Entrée descend d’une ligne.</p>
    <div className="results-filters"><Filters candidates={data.candidates} {...{ className, level, onClass: setClassName, onLevel: setLevel }} />
      <label>Rechercher un élève<input type="search" value={search} onChange={event => setSearch(event.target.value)} /></label>
      <label className="results-check"><input type="checkbox" checked={remaining} onChange={event => setRemaining(event.target.checked)} />À compléter ou à enregistrer</label>
    </div>
    <p>{complete}/{rows.length} lignes complètes{changed && ' · Modifications à enregistrer'}</p>
    {invalidCount > 0 && <p className="access-error" role="status">{invalidCount} {invalidCount === 1 ? 'case à corriger' : 'cases à corriger'} avant d’enregistrer.</p>}
    {feedback && <p role="status">{feedback}</p>}
    <div className="results-table-scroll"><table className="results-table results-marks">
      <thead><tr><th scope="col">Candidat</th><th scope="col">Classe · niveau</th><th scope="col">État</th><th scope="col">Total</th><th scope="col">Note sur 6</th>
        {exercises.map(item => {
          const competence = test.kind === 'TCF' ? exerciseCompetence(item) : undefined
          return <th scope="col" key={item.id} title={item.label}>{item.label}
            {test.kind === 'TCF' && <small>{competence ? TCF_COMPETENCE_DETAILS[competence].label : 'À classer'}</small>}
            <small>/ {formatNumber(item.max)} pt</small></th>
        })}
      </tr></thead>
      <tbody>{visible.map(({ person, mark, total, dirty }) => {
        const state = !mark ? 'error' : total.percentage === null ? 'pending' : dirty ? 'ready' : 'saved'
        const label = !mark ? 'À corriger' : state === 'ready' ? 'Complète · à enregistrer' : state === 'saved' ? 'Complète · enregistrée'
          : total.entered ? `${total.total - total.entered} ${total.total - total.entered === 1 ? 'pointage manquant' : 'pointages manquants'}` : 'À saisir'
        return <tr key={person.id}>
          <th scope="row">{fullName(person)}</th><td>{person.className} · {person.level}</td>
          <td><span className="results-score-state" data-state={state}>{label}</span>
            {total.percentage !== null && <small>{total.percentage + 1e-9 >= test.threshold ? 'Seuil atteint' : 'Sous le seuil'} · {formatNumber(test.threshold)} %</small>}</td>
          <td>{mark && total.entered ? formatNumber(total.earned) + ' / ' + formatNumber(total.max) : '—'}
            {mark && total.entered > 0 && total.percentage === null && <small>{total.entered}/{total.total} saisis</small>}</td>
          <td><output aria-label={'Note · ' + fullName(person)}>{mark?.grade || '—'}</output></td>
          {exercises.map(item => {
            const saved = existing[person.id]?.points[item.id]
            const value = draft[person.id]?.[item.id] ?? (saved === undefined ? '' : String(saved).replace('.', ','))
            const invalid = readPoints(value, item.max) === null
            const inputId = `score-${person.id}-${item.id}`
            return <td key={item.id}><input inputMode="decimal" maxLength={8} value={value} aria-invalid={invalid}
              data-missing={!value && total.entered > 0 || undefined} aria-describedby={invalid ? inputId : undefined}
              aria-label={fullName(person) + ' · ' + item.label + ' · sur ' + formatNumber(item.max)}
              disabled={busy} onKeyDown={moveCell} onChange={event => change(person.id, item.id, event.target.value)} />
              {invalid && <small className="results-score-error" id={inputId}>De 0 à {formatNumber(item.max)}.</small>}</td>
          })}
        </tr>
      })}</tbody>
    </table></div>
    {!visible.length && <p>{remaining && rows.length ? 'Toutes les lignes sont complètes et enregistrées.' : 'Aucun candidat dans cette sélection.'}</p>}
  </section>
}
