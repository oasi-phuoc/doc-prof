import { useState, type CSSProperties } from 'react'
import { Filters } from './Roster'
import { classesOf, exerciseScores, formatNumber, fullName, groupScores, LEVELS, sortedCandidates,
  type Candidate, type Group, type Period, type Results, type Semester, type Test } from './model'

export type ChartRow = ReturnType<typeof groupScores>[number]
export type ExerciseRow = ReturnType<typeof exerciseScores>[number]
export type PrintOptions = { points: boolean; totals: boolean; charts: boolean; format?: 'synthesis' | 'individual' | 'both' }
type Scope = 'candidats' | 'classes' | 'niveaux' | 'ecole'

function chartGroups(scope: Scope, candidates: Candidate[]): Group[] {
  if (scope === 'candidats') return sortedCandidates(candidates).map(person => ({
    id: 'candidat:' + person.id, label: fullName(person) + ' · ' + person.className + ' · ' + person.level, candidates: [person],
  }))
  if (scope === 'classes') return classesOf(candidates).map(name => ({
    id: 'classe:' + name, label: 'Classe ' + name, candidates: candidates.filter(person => person.className === name),
  }))
  if (scope === 'niveaux') return LEVELS.flatMap(level => {
    const people = candidates.filter(person => person.level === level)
    return people.length ? [{ id: 'niveau:' + level, label: 'Niveau ' + level, candidates: people }] : []
  })
  return [{ id: 'ecole', label: 'École', candidates }]
}

function BarChart({ title, rows, references, threshold, period, hasExercises }: {
  title: string; rows: ChartRow[]; references: Set<string>; threshold: number; period: Period; hasExercises: boolean
}) {
  return <figure className={'results-chart results-chart-' + (period === 'global' ? 'global' : 'semester')} aria-label={title}>
    <figcaption><h3>{title}</h3>
      <span>{period === 'global' ? 'Pourcentage sur tous les exercices' : 'Pourcentage sur les exercices du semestre'}</span>
    </figcaption>
    {!hasExercises || !rows.length ? <p>{hasExercises ? 'Choisissez un élève, une classe ou un autre groupe.' : 'Aucun exercice attribué à ce semestre.'}</p> : <div className="results-chart-inner">
      <div className="results-axis" aria-hidden="true"><span>0</span><span>25</span><span>50</span><span>75</span><span>100 %</span></div>
      <ul className="results-bars">
        {rows.map(row => <li key={row.id} className={references.has(row.id) ? 'results-bar-reference' : undefined}>
          <div className="results-bar-label">
            <strong>{row.label}{references.has(row.id) && <small> · Repère</small>}</strong>
            <span>{row.mean === null ? 'Sans résultat complet' : formatNumber(row.mean) + ' %'}</span>
          </div>
          <div className="results-track" aria-hidden="true" style={{ '--threshold': threshold + '%' } as CSSProperties}>
            {row.mean !== null && <span style={{ width: row.mean + '%' }} />}
          </div>
          <small>{row.entered}/{row.candidates} saisies complètes{period !== 'global' && row.entered > 0 && ' · ' + row.acquired + '/' + row.entered + ' acquis'}</small>
        </li>)}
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
  const [referenceIds, setReferenceIds] = useState<string[]>([])
  const [referenceScope, setReferenceScope] = useState<Exclude<Scope, 'ecole'>>('classes')
  const [nextReference, setNextReference] = useState('')
  const [school, setSchool] = useState(false)
  const [semester, setSemester] = useState<Semester>(1)
  const [detail, setDetail] = useState<'global' | 'semester'>('global')
  const [options, setOptions] = useState<PrintOptions>({ totals: true, points: true, charts: true, format: 'synthesis' })
  const [exporting, setExporting] = useState(false)
  const [message, setMessage] = useState('')
  const candidates = scope === 'ecole' ? data.candidates
    : data.candidates.filter(person => (!level || level === person.level) && (!className || className === person.className))
  const groups = chartGroups(scope, candidates)
  const selected = chosen === null || scope === 'ecole' ? groups : groups.filter(group => chosen.includes(group.id))
  const selectedIds = new Set(selected.map(group => group.id))
  const allReferences = (['candidats', 'classes', 'niveaux'] as const)
    .flatMap(kind => chartGroups(kind, data.candidates))
  const potential = chartGroups(referenceScope, data.candidates)
    .filter(group => !selectedIds.has(group.id) && !referenceIds.includes(group.id))
  const extraGroups = allReferences.filter(group => referenceIds.includes(group.id) && !selectedIds.has(group.id))
  if (school && scope !== 'ecole') extraGroups.push(...chartGroups('ecole', data.candidates))
  const benchmarkIds = new Set(extraGroups.map(group => group.id))
  const comparison = [...selected, ...extraGroups]
  const ids = new Set(selected.flatMap(group => group.candidates.map(person => person.id)))
  const roster = sortedCandidates(data.candidates.filter(person => ids.has(person.id)))
  const marks = data.marks[test.id] ?? {}
  const global = groupScores(comparison, test, 'global', marks)
  const term = groupScores(comparison, test, semester, marks)
  const skills = exerciseScores(test, semester, marks, roster)
  const breakdown = detail === 'semester' ? skills : exerciseScores(test, 'global', marks, roster)
  const focus = selected.length === 1 ? selected[0] : undefined
  const format = options.format ?? 'synthesis'
  const canExport = format === 'synthesis'
    ? (options.charts && comparison.length > 0) || (roster.length > 0 && (options.points || options.totals))
    : roster.length > 0 && (options.charts || options.points || options.totals)

  async function download() {
    setExporting(true)
    setMessage('')
    try {
      const { downloadResults } = await import('./pdf')
      await downloadResults({ data, test, semester, roster, global, term, skills, options, referenceIds: [...benchmarkIds] })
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
        <option value="candidats">Élève</option><option value="classes">Classe</option>
        <option value="niveaux">Niveau</option><option value="ecole">École</option>
      </select></label>
      {scope !== 'ecole' && <Filters candidates={data.candidates} {...{ className, level, onClass: setClassName, onLevel: setLevel }} />}
      {scope === 'candidats' && <label>Fiche élève<select aria-label="Fiche élève"
        value={chosen?.length === 1 && selected.length === 1 ? chosen[0] : ''}
        onChange={event => setChosen(event.target.value ? [event.target.value] : null)}>
        <option value="">Choisir un élève…</option>
        {groups.map(group => <option key={group.id} value={group.id}>{group.label}</option>)}
      </select></label>}
      <label>Graphique du semestre<select aria-label="Graphique du semestre" value={semester} onChange={event => setSemester(event.target.value === '2' ? 2 : 1)}>
        <option value={1}>Semestre 1</option><option value={2}>Semestre 2</option>
      </select></label>
    </div>
    {scope !== 'ecole' && <details className="results-import">
      <summary>Sélectionner les groupes · {selected.length}/{groups.length}</summary>
      <div className="results-actions">
        <button type="button" className="topbar-text-btn" onClick={() => setChosen(null)}>Tout sélectionner</button>
        <button type="button" className="topbar-text-btn" onClick={() => setChosen([])}>Effacer la sélection</button>
      </div>
      <div className="results-group-selection">{groups.map(group => <label key={group.id} className="results-check">
        <input type="checkbox" checked={selectedIds.has(group.id)} onChange={event => {
          const current = chosen ?? groups.map(entry => entry.id)
          setChosen(event.target.checked ? [...current, group.id] : current.filter(id => id !== group.id))
        }} />{group.label}
      </label>)}</div>
    </details>}
    <details className="results-import">
      <summary>Ajouter des repères de comparaison{benchmarkIds.size > 0 && ' · ' + benchmarkIds.size}</summary>
      <div className="results-filters">
        <label>Type de repère<select aria-label="Type de repère" value={referenceScope} onChange={event => {
          setReferenceScope(event.target.value as Exclude<Scope, 'ecole'>)
          setNextReference('')
        }}>
          <option value="candidats">Élève</option><option value="classes">Classe</option><option value="niveaux">Niveau</option>
        </select></label>
        <label>Repère<select aria-label="Repère" value={nextReference} onChange={event => setNextReference(event.target.value)}>
          <option value="">Choisir…</option>{potential.map(group => <option key={group.id} value={group.id}>{group.label}</option>)}
        </select></label>
        <button type="button" className="button small" disabled={!potential.some(group => group.id === nextReference)} onClick={() => {
          setReferenceIds(ids => [...ids, nextReference])
          setNextReference('')
        }}>Ajouter le repère</button>
      </div>
      {scope !== 'ecole' && <label className="results-check"><input type="checkbox" checked={school} onChange={event => setSchool(event.target.checked)} /> Ajouter la moyenne de l’école</label>}
      {referenceIds.length > 0 && <ul className="results-reference-list">{allReferences.filter(group => referenceIds.includes(group.id)).map(group => <li key={group.id}>
        <span>{group.label}</span>
        <button type="button" className="topbar-text-btn" aria-label={'Retirer le repère ' + group.label}
          onClick={() => setReferenceIds(items => items.filter(id => id !== group.id))}>Retirer</button>
      </li>)}</ul>}
    </details>
    {focus && <div className="results-focus">
      <div><h3>{focus.label}</h3><p>{roster.length} {roster.length === 1 ? 'élève' : 'élèves'}</p></div>
      {scope === 'classes' && <button type="button" className="topbar-text-btn" onClick={() => {
        setScope('candidats')
        setChosen(null)
        setClassName(focus.candidates[0]?.className ?? '')
        setLevel('')
        setReferenceIds(ids => ids.includes(focus.id) ? ids : [...ids, focus.id])
      }}>Comparer les élèves de cette classe</button>}
    </div>}
    <p className="results-hint">Chaque moyenne utilise les saisies complètes du test ou du semestre affiché.</p>
    <div className="results-chart-grid">
      <BarChart title="Résultat global du test" rows={global} references={benchmarkIds} threshold={test.threshold} period="global" hasExercises={test.exercises.length > 0} />
      <BarChart title={'Résultat du semestre ' + semester} rows={term} references={benchmarkIds} threshold={test.threshold} period={semester} hasExercises={skills.length > 0} />
    </div>
    {roster.length > 0 && <section className="results-breakdown">
      <div className="results-heading">
        <h3>Résultats par exercice</h3>
        <label>Périmètre du détail<select aria-label="Périmètre du détail" value={detail} onChange={event => setDetail(event.target.value === 'semester' ? 'semester' : 'global')}>
          <option value="global">Tout le test</option><option value="semester">Semestre {semester}</option>
        </select></label>
      </div>
      {!breakdown.length ? <p>Aucun exercice attribué à ce semestre.</p> : <div className="results-table-scroll">
        <table className="results-table results-skill-table" aria-label="Détail par exercice de la sélection">
          <thead><tr><th scope="col">Exercice</th><th scope="col">{roster.length === 1 ? 'Points' : 'Moyenne'}</th><th scope="col">Acquis</th><th scope="col">Non acquis</th><th scope="col">Sans pointage</th></tr></thead>
          <tbody>{breakdown.map(row => <tr key={row.id}><th scope="row">{row.label}</th>
            <td>{row.mean === null ? '—' : formatNumber(row.mean) + ' / ' + formatNumber(row.max)}
              {row.mean !== null && <div className="results-track" aria-hidden="true" style={{ '--threshold': test.threshold + '%' } as CSSProperties}><span style={{ width: row.mean / row.max * 100 + '%' }} /></div>}</td>
            <td>{row.acquired}</td><td>{row.entered - row.acquired}</td><td>{row.total - row.entered}</td>
          </tr>)}</tbody>
        </table>
      </div>}
    </section>}
    <fieldset className="results-export">
      <legend>Contenu du PDF</legend>
      <label>Format du rapport<select aria-label="Format du rapport" value={format} onChange={event => setOptions({ ...options, format: event.target.value as PrintOptions['format'] })}>
        <option value="synthesis">Synthèse de la sélection</option><option value="individual">Fiches individuelles</option>
        <option value="both">Synthèse et fiches individuelles</option>
      </select></label>
      <label className="results-check"><input type="checkbox" checked={options.totals} onChange={event => setOptions({ ...options, totals: event.target.checked })} /> Totaux et notes</label>
      <label className="results-check"><input type="checkbox" checked={options.points} onChange={event => setOptions({ ...options, points: event.target.checked })} /> Points par exercice</label>
      <label className="results-check"><input type="checkbox" checked={options.charts} onChange={event => setOptions({ ...options, charts: event.target.checked })} /> Graphiques et comparaisons</label>
      <button type="button" className="button" disabled={exporting || !canExport} onClick={() => void download()}>
        {exporting ? 'Préparation du PDF…' : 'Exporter en PDF'}
      </button>
    </fieldset>
    {message && <p role="status">{message}</p>}
  </section>
}
