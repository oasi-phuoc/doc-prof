import { useState, type CSSProperties } from 'react'
import { Filters } from './Roster'
import { classesOf, exercisesFor, formatNumber, fullName, groupScores, LEVELS, sortedCandidates,
  type Candidate, type Group, type Period, type Results, type Semester, type Test } from './model'

export type ChartRow = ReturnType<typeof groupScores>[number]
export type ExerciseRow = { label: string; entered: number; acquired: number; total: number }
export type PrintOptions = { points: boolean; totals: boolean; charts: boolean }
type Scope = 'candidats' | 'classes' | 'niveaux' | 'ecole'

export function semesterSkills(test: Test, semester: Semester, data: Results, candidates: Candidate[]): ExerciseRow[] {
  const marks = data.marks[test.id] ?? {}
  return exercisesFor(test, semester).map(item => {
    const entered = candidates.flatMap(candidate => {
      const points = marks[candidate.id]?.points[item.id]
      return points === undefined ? [] : [points]
    })
    return {
      label: item.label, entered: entered.length, total: candidates.length,
      acquired: entered.filter(value => value / item.max * 100 + 1e-9 >= test.threshold).length,
    }
  })
}

function chartGroups(scope: Scope, candidates: Candidate[]): Group[] {
  if (scope === 'candidats') return sortedCandidates(candidates).map(person => ({
    id: person.id, label: fullName(person) + ' · ' + person.className + ' · ' + person.level, candidates: [person],
  }))
  if (scope === 'classes') return classesOf(candidates).map(name => ({
    id: name, label: 'Classe ' + name, candidates: candidates.filter(person => person.className === name),
  }))
  if (scope === 'niveaux') return LEVELS.flatMap(level => {
    const people = candidates.filter(person => person.level === level)
    return people.length ? [{ id: level, label: 'Niveau ' + level, candidates: people }] : []
  })
  return [{ id: 'ecole', label: 'École', candidates }]
}

function BarChart({ title, rows, threshold, period, hasExercises }: {
  title: string; rows: ChartRow[]; threshold: number; period: Period; hasExercises: boolean
}) {
  return <figure className={'results-chart results-chart-' + (period === 'global' ? 'global' : 'semester')} aria-label={title}>
    <figcaption><h3>{title}</h3>
      <span>{period === 'global' ? 'Pourcentage sur tous les exercices' : 'Pourcentage sur les exercices du semestre'}</span>
    </figcaption>
    {!hasExercises || !rows.length ? <p>{hasExercises ? 'Choisissez un groupe de comparaison.' : 'Aucun exercice attribué à ce semestre.'}</p> : <div className="results-chart-inner">
      <div className="results-axis" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span>100 %</span></div>
      <ul className="results-bars">
        {rows.map(row => <li key={row.id}><div className="results-bar-label">
          <strong>{row.label}</strong>
          <span>{row.mean === null ? 'Sans résultat complet' : formatNumber(row.mean) + ' %'}</span>
        </div>
        <div className="results-track" aria-hidden="true" style={{ '--threshold': threshold + '%' } as CSSProperties}>
          {row.mean !== null && <span style={{ width: row.mean + '%' }} />}
        </div>
        <small>{row.entered}/{row.candidates} saisies complètes{period !== 'global' && row.entered > 0 && ' · ' + row.acquired + '/' + row.entered + ' acquis'}</small></li>)}
      </ul>
      <p className="results-legend">Seuil d’acquisition · {formatNumber(threshold)} %</p>
    </div>}
  </figure>
}

export function Charts({ data, test }: { data: Results; test: Test }) {
  const [scope, setScope] = useState<Scope>('classes')
  const [className, setClassName] = useState('')
  const [level, setLevel] = useState('')
  const [chosen, setChosen] = useState<string[] | null>(null)
  const [school, setSchool] = useState(false)
  const [semester, setSemester] = useState<Semester>(1)
  const [options, setOptions] = useState<PrintOptions>({ totals: true, points: true, charts: true })
  const [exporting, setExporting] = useState(false)
  const [message, setMessage] = useState('')
  const candidates = scope === 'ecole' ? data.candidates
    : data.candidates.filter(person => (!level || level === person.level) && (!className || className === person.className))
  const groups = chartGroups(scope, candidates)
  const selected = chosen === null ? groups : groups.filter(group => chosen.includes(group.id))
  const comparison = school && scope !== 'ecole' ? [...selected, { id: 'ensemble-ecole', label: 'École', candidates: data.candidates }] : selected
  const ids = new Set(selected.flatMap(group => group.candidates.map(candidate => candidate.id)))
  const roster = sortedCandidates(data.candidates.filter(candidate => ids.has(candidate.id)))
  const marks = data.marks[test.id] ?? {}
  const global = groupScores(comparison, test, 'global', marks)
  const term = groupScores(comparison, test, semester, marks)
  const skills = semesterSkills(test, semester, data, roster)

  async function download() {
    setExporting(true)
    setMessage('')
    try {
      const { downloadResults } = await import('./pdf')
      await downloadResults({ data, test, semester, roster, global, term, skills, options })
      setMessage('Rapport PDF exporté.')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Le rapport PDF est indisponible.')
    } finally {
      setExporting(false)
    }
  }

  return <section className="results-panel">
    <div className="results-heading"><h2>Graphiques et comparaisons</h2></div>
    <div className="results-filters results-report-filters">
      <label>Comparer par<select aria-label="Comparer par" value={scope} onChange={event => { setScope(event.target.value as Scope); setChosen(null) }}>
        <option value="candidats">Candidats</option><option value="classes">Classes</option>
        <option value="niveaux">Niveaux</option><option value="ecole">École</option>
      </select></label>
      {scope !== 'ecole' && <Filters candidates={data.candidates} {...{ className, level, onClass: setClassName, onLevel: setLevel }} />}
      <label>Graphique du semestre<select aria-label="Graphique du semestre" value={semester} onChange={event => setSemester(event.target.value === '2' ? 2 : 1)}>
        <option value={1}>Semestre 1</option><option value={2}>Semestre 2</option>
      </select></label>
    </div>
    {scope !== 'ecole' && <>
      <details className="results-import">
        <summary>Sélectionner les groupes · {selected.length}/{groups.length}</summary>
        <div className="results-actions">
          <button type="button" className="topbar-text-btn" onClick={() => setChosen(null)}>Tout sélectionner</button>
          <button type="button" className="topbar-text-btn" onClick={() => setChosen([])}>Effacer la sélection</button>
        </div>
        <div className="results-group-selection">{groups.map(group => <label key={group.id} className="results-check">
          <input type="checkbox" checked={chosen === null || chosen.includes(group.id)} onChange={event => {
            const current = chosen ?? groups.map(entry => entry.id)
            setChosen(event.target.checked ? [...current, group.id] : current.filter(id => id !== group.id))
          }} />{group.label}
        </label>)}</div>
      </details>
      <label className="results-check"><input type="checkbox" checked={school} onChange={event => setSchool(event.target.checked)} /> Ajouter la moyenne de l’école</label>
    </>}
    <p className="results-hint">Les moyennes utilisent les saisies complètes pour le périmètre affiché. Un semestre peut être évalué quand ses points sont saisis, même si les autres exercices sont encore vides.</p>
    <div className="results-chart-grid">
      <BarChart title="Résultat global du test" rows={global} threshold={test.threshold} period="global" hasExercises={test.exercises.length > 0} />
      <BarChart title={'Résultat du semestre ' + semester} rows={term} threshold={test.threshold} period={semester} hasExercises={skills.length > 0} />
    </div>
    {skills.length > 0 && roster.length > 0 && <div className="results-table-scroll">
      <table className="results-table"><caption>Acquisition par exercice · semestre {semester}</caption>
        <thead><tr><th scope="col">Exercice</th><th scope="col">Acquis</th><th scope="col">Non acquis</th><th scope="col">Sans pointage</th></tr></thead>
        <tbody>{skills.map((row, index) => <tr key={index}><th scope="row">{row.label}</th>
          <td>{row.acquired}</td><td>{row.entered - row.acquired}</td><td>{row.total - row.entered}</td></tr>)}</tbody>
      </table>
    </div>}
    <fieldset className="results-export">
      <legend>Contenu du PDF</legend>
      <label className="results-check"><input type="checkbox" checked={options.totals} onChange={event => setOptions({ ...options, totals: event.target.checked })} /> Totaux et notes</label>
      <label className="results-check"><input type="checkbox" checked={options.points} onChange={event => setOptions({ ...options, points: event.target.checked })} /> Points par exercice</label>
      <label className="results-check"><input type="checkbox" checked={options.charts} onChange={event => setOptions({ ...options, charts: event.target.checked })} /> Graphiques et comparaisons</label>
      <button type="button" className="button" disabled={exporting || ((!options.points && !options.totals) || !roster.length) && (!options.charts || !comparison.length)}
        onClick={() => void download()}>{exporting ? 'Préparation du PDF…' : 'Exporter en PDF'}</button>
    </fieldset>
    {message && <p role="status">{message}</p>}
  </section>
}
