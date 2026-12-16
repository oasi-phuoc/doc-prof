import { useMemo, useState } from 'react'
import { formatNumber, fullName, sortedCandidates, TEST_TYPES, type Results, type TestType } from './model'
import { chronologicalTests, compareCompetences, groupProgress, sessionDate } from './progress'
import { Filters } from './Roster'
import { SearchableSelect } from './SearchableSelect'

const dateFormat = new Intl.DateTimeFormat('fr-CH', { dateStyle: 'medium', timeZone: 'UTC' })
const showDate = (date: string) => { const value = sessionDate(date); return value ? dateFormat.format(value) : 'Sans date' }
const signed = (value: number) => value > 0 ? '+' + formatNumber(value) : formatNumber(value)
const percent = (value: number | null) => value === null ? '—' : `${formatNumber(value)} %`
const direction = (value: number) => value > 0 ? 'up' : value < 0 ? 'down' : 'level'
const pageSize = 40

function Change({ value }: { value: number | null }) {
  if (value === null) return <small>Écart indisponible</small>
  return <small className="results-progress-change" data-direction={direction(value)}>
    {value === 0 ? 'Stable' : `${value > 0 ? 'Hausse' : 'Baisse'} ${signed(value)} pts de %`}
  </small>
}

export function ProgressPanel({ data, initialKind }: { data: Results; initialKind: TestType }) {
  const [kind, setKind] = useState(initialKind)
  const [chosen, setChosen] = useState<string[] | null>(null)
  const [className, setClassName] = useState('')
  const [level, setLevel] = useState('')
  const [candidateId, setCandidateId] = useState('')
  const [page, setPage] = useState(0)
  const [exportFormat, setExportFormat] = useState<'summary' | 'individual' | 'xlsx' | 'csv'>('summary')
  const [exporting, setExporting] = useState(false)
  const [feedback, setFeedback] = useState('')
  const options = useMemo(() => chronologicalTests(data.tests.filter(test => test.kind === kind)), [data.tests, kind])
  const tests = useMemo(() => options.filter(test => chosen === null || chosen.includes(test.id)), [options, chosen])
  const candidates = useMemo(() => sortedCandidates(data.candidates.filter(person =>
    (!className || person.className === className) && (!level || person.level === level))), [data.candidates, className, level])
  const roster = useMemo(() => candidates.filter(person => !candidateId || person.id === candidateId), [candidates, candidateId])
  const progress = useMemo(() => groupProgress(data, roster, tests), [data, roster, tests])
  const latest = tests.at(-1), previous = tests.at(-2)
  const skills = useMemo(() => latest && previous ? compareCompetences(data, roster, previous, latest) : [], [data, roster, latest, previous])
  const lastPage = Math.max(0, Math.ceil(progress.rows.length / pageSize) - 1)
  const activePage = Math.min(page, lastPage)
  const rows = progress.rows.slice(activePage * pageSize, (activePage + 1) * pageSize)

  async function exportProgress() {
    if (!latest) return
    setExporting(true); setFeedback('')
    try {
      if (exportFormat === 'csv' || exportFormat === 'xlsx') {
        const { downloadSpreadsheet } = await import('./spreadsheet')
        await downloadSpreadsheet(`progression-${kind}`, exportFormat, { name: 'Progression', rows: [
          ['Nom', 'Prénom', 'Classe', 'Niveau', ...tests.flatMap(test => {
            const label = `${test.title} (${showDate(test.date)})`
            return [`${label} · résultat (%)`, `${label} · écart (pts de %)`, `${label} · note sur 6`]
          })],
          ...progress.rows.map(({ person, scores }) => [person.familyName, person.givenName, person.className, person.level,
            ...scores.flatMap(score => [score.percentage === null ? '' : Math.round(score.percentage * 100) / 100, score.change ?? '', score.grade])]),
        ] })
      } else {
        const { downloadResults } = await import('./pdf')
        await downloadResults({ data, test: latest, semester: 1, roster, global: [], term: [], skills: [], progressTests: tests,
          options: { format: exportFormat === 'individual' ? 'individual' : 'synthesis', points: true, charts: true, totals: true } })
      }
      setFeedback('Fichier exporté.')
    } catch { setFeedback('L’export n’a pas abouti.') }
    finally { setExporting(false) }
  }

  return <section className="results-panel">
    <h2>Progression entre les tests</h2>
    <div className="results-filters">
      <label>Famille du test<SearchableSelect label="Famille du test" value={kind} onChange={value => { setKind(value as TestType); setChosen(null); setPage(0) }}>
        {TEST_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
      </SearchableSelect></label>
      <Filters candidates={data.candidates} className={className} level={level}
        onClass={value => { setClassName(value); setCandidateId(''); setPage(0) }} onLevel={value => { setLevel(value); setCandidateId(''); setPage(0) }} />
      <label>Élève<SearchableSelect label="Élève" value={candidateId} onChange={value => { setCandidateId(value); setPage(0) }}>
        <option value="">Tous les élèves</option>
        {candidates.map(person => <option key={person.id} value={person.id}>{fullName(person)} · {person.className}</option>)}
      </SearchableSelect></label>
    </div>
    {options.length > 0 && <details className="results-import">
      <summary>Choisir les sessions · {tests.length}/{options.length}</summary>
      <div className="results-actions">
        <button type="button" className="topbar-text-btn" onClick={() => setChosen(null)}>Tout sélectionner</button>
        <button type="button" className="topbar-text-btn" onClick={() => setChosen([])}>Effacer la sélection</button>
      </div>
      <div className="results-group-selection">{options.map(test => <label className="results-check" key={test.id}>
        <input type="checkbox" checked={chosen === null || chosen.includes(test.id)} onChange={event => {
          const current = chosen ?? options.map(item => item.id)
          setChosen(event.target.checked ? [...current, test.id] : current.filter(id => id !== test.id))
        }} />{test.title} · {showDate(test.date)}
      </label>)}</div>
    </details>}
    {!latest || !previous ? <p>Sélectionnez au moins deux sessions de la même famille.</p>
      : !roster.length ? <p>Aucun élève dans cette sélection.</p> : <>
        <div className="results-chart-grid">
          <section className="results-chart">
            <h3>Résultat par session</h3>
            <p className="results-hint">{progress.complete} élève{progress.complete !== 1 && 's'} avec un résultat complet à chaque session.</p>
            <ul className="results-bars">{tests.map((test, index) => <li key={test.id}>
              <div className="results-bar-label"><strong>{test.title}</strong><span>{percent(progress.averages[index])}</span></div>
              <small>{showDate(test.date)}</small>
              <div className="results-track" aria-hidden="true"><span style={{ width: `${Math.min(progress.averages[index] ?? 0, 100)}%` }} /></div>
            </li>)}</ul>
          </section>
          <section className="results-chart results-chart-semester">
            <h3>Changement au dernier test</h3>
            <p>{previous.title} → {latest.title}</p>
            <div className="results-progress-distribution" aria-hidden="true">
              {[['up', progress.up], ['level', progress.stable], ['down', progress.down], ['missing', progress.missing]].map(([type, count]) =>
                <span key={type} data-direction={type} style={{ flexGrow: Number(count) }} />)}
            </div>
            <div className="results-progress-metrics">
              <span data-direction="up"><strong>{progress.up}</strong> En hausse</span>
              <span data-direction="level"><strong>{progress.stable}</strong> Stables</span>
              <span data-direction="down"><strong>{progress.down}</strong> En baisse</span>
              <span><strong>{progress.missing}</strong> Sans comparaison</span>
            </div>
            <p>Écart moyen</p><Change value={progress.lastChange} />
          </section>
        </div>
        <h3 className="results-progress-heading">Résultats par élève</h3>
        <p className="results-hint">L’écart suit le test précédent dans la sélection. Passer de 60 % à 68 % donne +8 points de pourcentage.</p>
        {tests.some(test => !sessionDate(test.date)) && <p className="results-hint">Les sessions sans date apparaissent à la fin, dans l’ordre du dossier.</p>}
        <div className="results-table-scroll"><table className="results-table results-progress-table" aria-label="Progression des élèves par session">
          <thead><tr><th scope="col">Élève</th>{tests.map(test => <th scope="col" key={test.id}>{test.title}<small>{showDate(test.date)}</small></th>)}</tr></thead>
          <tbody>{rows.map(({ person, scores }) => <tr key={person.id}>
            <th scope="row">{fullName(person)}<small>{person.className} · {person.level}</small></th>
            {scores.map(({ percentage, change, earned, max, grade, entered }, index) => <td key={tests[index].id}>
              {percentage === null ? entered ? 'Saisie incomplète' : 'Sans résultat' : <>
                <strong>{percent(percentage)}</strong><small>{formatNumber(earned)} / {formatNumber(max)} points · Note {grade}</small>
                {index > 0 && <Change value={change} />}
              </>}
            </td>)}
          </tr>)}</tbody>
        </table></div>
        {lastPage > 0 && <div className="results-actions" aria-label="Pages des résultats">
          <button className="topbar-text-btn" type="button" disabled={activePage === 0} onClick={() => setPage(activePage - 1)}>Précédente</button>
          <span>Page {activePage + 1} / {lastPage + 1}</span>
          <button className="topbar-text-btn" type="button" disabled={activePage === lastPage} onClick={() => setPage(activePage + 1)}>Suivante</button>
        </div>}
        <details className="results-import" open>
          <summary>Compétences communes aux deux derniers tests</summary>
          <p className="results-hint">{tests.at(-1)?.kind === 'TCF'
            ? 'La comparaison d’une compétence utilise les saisies complètes aux deux tests.'
            : 'Les exercices portant le même nom sont comparés pour les élèves qui ont des points aux deux tests.'}</p>
          {skills.length ? <div className="results-table-scroll"><table className="results-table" aria-label="Écarts par compétence">
            <thead><tr><th scope="col">Compétence</th><th scope="col">Avant</th><th scope="col">Après</th><th scope="col">Écart</th><th scope="col">Élèves comparés</th></tr></thead>
            <tbody>{skills.map(skill => <tr key={skill.label}><th scope="row">{skill.label}</th>
              <td>{percent(skill.before)}</td><td>{percent(skill.after)}</td><td><Change value={skill.change} /></td><td>{skill.count}</td>
            </tr>)}</tbody>
          </table></div> : <p>Aucun exercice commun à comparer.</p>}
        </details>
        <div className="results-actions">
          <label>Exporter la progression<SearchableSelect label="Exporter la progression" value={exportFormat} onChange={value => setExportFormat(value as typeof exportFormat)}>
            <option value="summary">PDF · Synthèse de la sélection</option><option value="individual">PDF · Fiches individuelles</option>
            <option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV (.csv)</option>
          </SearchableSelect></label>
          <button className="button small" type="button" disabled={exporting} onClick={() => void exportProgress()}>Exporter</button>
          {feedback && <p role="status">{feedback}</p>}
        </div>
      </>}
  </section>
}
