import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { classesOf, exerciseCompetence, exercisesInDisplayOrder, formatNumber, fullName, gradeFor, MAX_POINT_LENGTH,
  readPoints, readPointValue, scoreFor, sortedCandidates, TCF_COMPETENCE_DETAILS, type Mark, type Results, type Test } from './model'
import { rosterNumbers } from './selection'
import { Filters } from './Roster'

type Draft = Record<string, Record<string, { raw: string; confirmed?: number }>>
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
  const [confirmation, setConfirmation] = useState<{ candidateId?: string }>()
  const dialog = useRef<HTMLDialogElement>(null)
  const dialogTitle = useId()
  const existing = data.marks[test.id] ?? {}
  const exercises = exercisesInDisplayOrder(test)
  const numbers = rosterNumbers(data.candidates)
  const shown = sortedCandidates(data.candidates.filter(c => (!className || c.className === className) && (!level || c.level === level) &&
    (!search.trim() || [fullName(c), `${c.givenName} ${c.familyName}`].some(name => name.toLocaleLowerCase('fr-CH').includes(search.trim().toLocaleLowerCase('fr-CH'))))))
  const changed = Object.keys(draft).length > 0
  const invalidCells = Object.entries(draft).flatMap(([candidateId, row]) =>
    test.exercises.flatMap(exercise => {
      const cell = row[exercise.id]
      return cell && readPoints(cell.raw, exercise.max, cell.confirmed) === null
        ? [{ candidateId, exercise, value: readPointValue(cell.raw) }] : []
    }))
  const overages = invalidCells.flatMap(cell => typeof cell.value === 'number' ? [{ ...cell, value: cell.value }] : [])
  const pendingOverages = new Set(overages.map(cell => cell.candidateId))
  const toConfirm = confirmation
    ? overages.filter(cell => confirmation.candidateId === undefined || confirmation.candidateId === cell.candidateId)
    : []
  const candidateNames = new Map(data.candidates.map(person => [person.id, fullName(person)]))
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
    const confirmedOverMax = { ...existing[id]?.confirmedOverMax }
    for (const exercise of test.exercises) {
      const cell = row?.[exercise.id]
      if (!cell) continue
      const value = readPoints(cell.raw, exercise.max, cell.confirmed)
      if (value === null) return null
      delete confirmedOverMax[exercise.id]
      if (value === undefined) delete points[exercise.id]
      else {
        points[exercise.id] = value
        if (value > exercise.max) confirmedOverMax[exercise.id] = value
      }
    }
    return { points, grade: gradeFor(scoreFor(test.exercises, { points, grade: '' })),
      ...(Object.keys(confirmedOverMax).length > 0 && { confirmedOverMax }) }
  }

  function change(id: string, key: string, value: string) {
    setDraft(current => ({ ...current, [id]: { ...current[id], [key]: { raw: value } } }))
    setFeedback('')
  }

  function openConfirmation(candidateId?: string) {
    setConfirmation({ candidateId })
    dialog.current?.showModal()
  }

  function confirmPoints() {
    setDraft(current => {
      const next = { ...current }
      for (const { candidateId, exercise, value } of toConfirm) {
        const cell = next[candidateId]?.[exercise.id]
        if (cell && readPointValue(cell.raw) === value) {
          next[candidateId] = { ...next[candidateId], [exercise.id]: { ...cell, confirmed: value } }
        }
      }
      return next
    })
    dialog.current?.close()
  }

  async function saveMarks() {
    const group = { ...existing }
    for (const id of Object.keys(draft)) {
      if (!data.candidates.some(candidate => candidate.id === id)) continue
      const mark = rowMark(id)
      if (!mark) {
        setFeedback('Corrigez les valeurs invalides ou confirmez les dépassements avant d’enregistrer.')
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
      <button type="button" disabled={busy || !changed || invalidCells.length > 0} className="button small" onClick={() => void saveMarks()}>Enregistrer les points</button>
    </div>
    <p>Écrivez 0 pour un exercice qui vaut zéro. Laissez la case vide si les points manquent. La note sur 6 apparaît quand la ligne est complète.</p>
    <p className="results-hint">Utilisez les flèches pour changer de case. Entrée descend d’une ligne.</p>
    <div className="results-filters"><Filters candidates={data.candidates} {...{ className, level, onClass: setClassName, onLevel: setLevel }} />
      <label>Rechercher un élève<input type="search" value={search} onChange={event => setSearch(event.target.value)} /></label>
      <label className="results-check"><input type="checkbox" checked={remaining} onChange={event => setRemaining(event.target.checked)} />À compléter ou à enregistrer</label>
    </div>
    <div className="results-completion"><progress aria-label="Saisie des résultats" value={complete} max={rows.length || 1} />
    <p>{complete}/{rows.length} lignes complètes{changed && ' · Modifications à enregistrer'}</p></div>
    {invalidCells.length > 0 && <div className="results-actions">
      <p className="access-error" role="status">{invalidCells.length} {invalidCells.length === 1 ? 'case à corriger' : 'cases à corriger'} avant d’enregistrer.</p>
      {overages.length > 0 && <button type="button" className="topbar-text-btn" disabled={busy}
        onClick={() => openConfirmation()}>Confirmer les dépassements</button>}
    </div>}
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
          <th scope="row"><span className="results-list-number">{numbers.get(person.id)}</span>{fullName(person)}</th><td>{person.className} · {person.level}</td>
          <td>{pendingOverages.has(person.id)
            ? <button type="button" className="results-score-state" data-state="error" disabled={busy}
              onClick={() => openConfirmation(person.id)}>À corriger</button>
            : <span className="results-score-state" data-state={state}>{label}</span>}
            {total.percentage !== null && <small>{total.percentage + 1e-9 >= test.threshold ? 'Seuil atteint' : 'Sous le seuil'} · {formatNumber(test.threshold)} %</small>}</td>
          <td>{mark && total.entered ? formatNumber(total.earned) + ' / ' + formatNumber(total.max) : '—'}
            {mark && total.entered > 0 && total.percentage === null && <small>{total.entered}/{total.total} saisis</small>}</td>
          <td><output aria-label={'Note · ' + fullName(person)}>{mark?.grade || '—'}</output></td>
          {exercises.map(item => {
            const saved = existing[person.id]?.points[item.id]
            const cell = draft[person.id]?.[item.id]
            const value = cell?.raw ?? (saved === undefined ? '' : String(saved).replace('.', ','))
            const confirmation = cell ? cell.confirmed : existing[person.id]?.confirmedOverMax?.[item.id]
            const points = cell ? readPointValue(value) : saved
            const aboveMax = typeof points === 'number' && points > item.max
            const invalid = Boolean(cell && readPoints(value, item.max, confirmation) === null)
            const inputId = `score-${person.id}-${item.id}`
            return <td key={item.id}><input inputMode="decimal" maxLength={MAX_POINT_LENGTH} value={value} aria-invalid={invalid}
              data-missing={!value && total.entered > 0 || undefined} aria-describedby={invalid || aboveMax ? inputId : undefined}
              aria-label={fullName(person) + ' · ' + item.label + ' · sur ' + formatNumber(item.max)}
              disabled={busy} onKeyDown={moveCell} onChange={event => change(person.id, item.id, event.target.value)} />
              {invalid ? <small className="results-score-error" id={inputId}>{aboveMax
                ? `Dépassé · maximum ${formatNumber(item.max)}` : 'Saisissez un nombre positif ou zéro, avec deux décimales au maximum.'}</small>
                : aboveMax && <small id={inputId}>Dépassement confirmé</small>}</td>
          })}
        </tr>
      })}</tbody>
    </table></div>
    {!visible.length && <p>{remaining && rows.length ? 'Toutes les lignes sont complètes et enregistrées.' : 'Aucun candidat dans cette sélection.'}</p>}
    <dialog ref={dialog} className="results-dialog" aria-labelledby={dialogTitle} onClose={() => setConfirmation(undefined)}>
      <h2 id={dialogTitle}>Confirmer les points hors barème</h2>
      <p>Vérifiez les valeurs saisies. Enregistrez les points après les avoir confirmées.</p>
      <ul className="results-overages">{toConfirm.map(({ candidateId, exercise, value }) =>
        <li key={candidateId + ':' + exercise.id}>{candidateNames.get(candidateId)} · {exercise.label} · {formatNumber(value)} / {formatNumber(exercise.max)} points</li>)}</ul>
      <div className="results-actions">
        <button type="button" className="topbar-text-btn" onClick={() => dialog.current?.close()}>Annuler</button>
        <button type="button" className="button" disabled={busy || !toConfirm.length} onClick={confirmPoints}>Confirmer les points</button>
      </div>
    </dialog>
  </section>
}
