import { useMemo, useState } from 'react'
import { exerciseScores, exercisesInDisplayOrder, formatNumber, fullName, TEST_TYPES, type Candidate, type Results, type Test, type TestType } from './model'
import { chronologicalTests, compareCompetences, groupProgress, learningSeries, percent, progressionSeries, sessionDate, showDate } from './progress'
import { AudiencePicker } from './AudiencePicker'
import { ExercisePerformance } from './ExercisePerformance'
import { Change, SeriesTable, TrendChart } from './ProgressCharts'
import { SearchableSelect } from './SearchableSelect'
import { everyone, rosterLabel, selectRoster, toggleId, type Audience } from './selection'

const pageSize = 40

function ProgressExport({ data, roster, tests, progress, fixed, detail, indicator }: {
  data: Results; roster: Candidate[]; tests: Test[]; progress: ReturnType<typeof groupProgress>; fixed: boolean; detail: Test; indicator?: string
}) {
  const [format, setFormat] = useState<'summary' | 'individual' | 'xlsx' | 'csv'>('summary')
  const [exporting, setExporting] = useState(false)
  const [feedback, setFeedback] = useState('')
  const latest = tests.at(-1)!
  async function download() {
    setExporting(true)
    setFeedback('')
    try {
      if (format === 'csv' || format === 'xlsx') {
        const { downloadSpreadsheet } = await import('./spreadsheet')
        await downloadSpreadsheet('progression-' + latest.kind, format, { name: 'Progression', rows: [
          ['Nom', 'Prénom', 'Classe', 'Niveau', ...tests.flatMap(test => {
            const label = test.title + ' (' + showDate(test.date) + ')'
            return [label + ' · résultat (%)', label + ' · écart (pts de %)', label + ' · note sur 6']
          })],
          ...progress.rows.map(({ person, scores }) => [person.familyName, person.givenName, person.className, person.level,
            ...scores.flatMap(score => [score.percentage === null ? '' : Math.round(score.percentage * 100) / 100, score.change ?? '', score.grade])]),
        ] })
      } else {
        const { downloadResults } = await import('./pdf')
        await downloadResults({ data, test: latest, semester: 1, roster, global: [], term: [], skills: [], progressTests: tests,
          progressFixed: fixed, progressDetail: detail, progressIndicator: indicator,
          options: { format: format === 'individual' || roster.length === 1 ? 'individual' : 'synthesis', points: true, charts: true, totals: true } })
      }
      setFeedback('Fichier exporté.')
    } catch { setFeedback('L’export a échoué. Réessayez avec une sélection plus petite.') }
    finally { setExporting(false) }
  }
  return <div className="results-download">
    <label>Exporter la progression<SearchableSelect label="Exporter la progression" value={format} onChange={value => setFormat(value as typeof format)}>
      <option value="summary">{roster.length === 1 ? 'PDF · Bilan de l’élève' : 'PDF · Synthèse du groupe'}</option>
      {roster.length > 1 && <option value="individual">PDF · Fiches individuelles</option>}
      <option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV (.csv)</option>
    </SearchableSelect></label>
    <button className="button small" type="button" disabled={exporting} onClick={() => void download()}>
      {exporting ? 'Préparation…' : format === 'csv' || format === 'xlsx' ? 'Exporter' : 'Exporter en PDF'}
    </button>
    {feedback && <p role="status">{feedback}</p>}
  </div>
}

function ProgressReport({ data, roster: selection, tests, onFocus, onCovers }: {
  data: Results; roster: Candidate[]; tests: Test[]; onFocus: (id: string) => void; onCovers: (ids: string[], test: Test) => void
}) {
  const [page, setPage] = useState(0)
  const [sameStudents, setSameStudents] = useState(false)
  const [detailId, setDetailId] = useState('')
  const [indicator, setIndicator] = useState('')
  const latest = tests.at(-1)!, previous = tests.at(-2)!
  const fixed = selection.length > 1 && sameStudents
  const progress = useMemo(() => groupProgress(data, selection, tests, fixed), [data, selection, tests, fixed])
  const series = useMemo(() => progressionSeries(progress, tests), [progress, tests])
  const roster = series.cohort
  const individual = roster.length === 1
  const learning = useMemo(() => learningSeries(data, series.cohort, tests), [data, series, tests])
  const curve = learning.indicators.find(item => item.title === indicator)
  const skills = useMemo(() => compareCompetences(data, roster, previous, latest), [data, roster, latest, previous])
  const detail = tests.find(item => item.id === detailId) ?? latest
  const breakdown = exerciseScores({ ...detail, exercises: exercisesInDisplayOrder(detail) }, 'global', data.marks[detail.id] ?? {}, roster)
  const lastPage = Math.max(0, Math.ceil(progress.rows.length / pageSize) - 1)
  const activePage = Math.min(page, lastPage)
  const rows = progress.rows.slice(activePage * pageSize, (activePage + 1) * pageSize)
  const { endpoints } = series

  if (fixed && !roster.length) return <div className="results-focus">
    <p role="status">Aucun élève n’a un résultat complet à toutes ces dates.</p>
    <button type="button" className="topbar-text-btn" onClick={() => setSameStudents(false)}>Afficher tous les résultats disponibles</button>
  </div>

  return <section className="results-report" aria-label="Bilan de progression">
    <div className="results-heading">
      <div><p className="results-kicker">{tests.length} tests {latest.kind} · {data.year}</p><h2>{rosterLabel(roster)}</h2></div>
      <ProgressExport data={data} tests={tests} roster={roster} progress={progress} detail={detail} fixed={fixed} indicator={curve?.title} key={String(individual)} />
    </div>
    <div className="results-stats">
      <div>Premier test<strong>{percent(endpoints.before)}</strong><small>{tests[0].title}</small></div>
      <div>Dernier test<strong>{percent(endpoints.after)}</strong><small>{latest.title}</small></div>
      <div>Du premier au dernier<strong><Change value={endpoints.change} /></strong>
        <small>{endpoints.count} sur {roster.length} avec les deux résultats</small></div>
    </div>
    <p className="results-hint">Ces trois indicateurs comparent les mêmes élèves au premier et au dernier test. Passer de 60 % à 68 % donne +8 points de pourcentage.</p>
    {selection.length > 1 && <div className="results-cohort">
      <label className="results-check"><input type="checkbox" checked={fixed} disabled={!progress.complete}
        onChange={event => setSameStudents(event.target.checked)} />Suivre uniquement les élèves évalués à chaque test ({progress.complete}/{selection.length})</label>
      <p className="results-hint">{fixed ? 'Le bilan et les fichiers exportés incluent uniquement ce groupe.'
        : 'La courbe utilise les résultats complets de chaque test. Le nombre d’élèves peut varier entre les dates.'}
        {!progress.complete && ' Aucun élève ne dispose d’un résultat complet à toutes les dates.'}</p>
    </div>}
    {tests.some(test => !sessionDate(test.date)) && <p className="results-hint">Les tests sans date sont placés à la fin, dans l’ordre du dossier.</p>}
    <div className={'results-evolution' + (individual ? ' is-individual' : '')}>
      <div className="results-curve">
        {learning.indicators.length > 0 && <label>Courbe à afficher
          <SearchableSelect label="Courbe à afficher" value={curve?.title ?? ''} onChange={setIndicator}>
            <option value="">Résultat global</option>
            {learning.indicators.map(item => <option key={item.title} value={item.title}>{item.title}</option>)}
          </SearchableSelect>
        </label>}
        <TrendChart title={curve?.title ?? (individual ? 'Évolution du résultat' : 'Évolution de la moyenne')}
          tests={tests} points={curve?.points ?? series.points} />
      </div>
      {!individual && <section className="results-chart results-chart-semester">
        <h3>Changement au dernier test</h3>
        <small>Résultat global</small>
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
        <p>Écart moyen des élèves évalués aux deux derniers tests</p><Change value={progress.lastChange} />
      </section>}
    </div>
    {series.classes.length > 1 && <SeriesTable tests={tests} series={series.classes} title="Évolution par classe" column="Classe" />}
    <SeriesTable tests={tests} series={learning.competences} title="Évolution des compétences de français" column="Compétence" />
    {learning.exercises.length > 0 && <SeriesTable tests={tests} series={learning.exercises} title="Évolution des exercices communs" column="Exercice" />}
    {(learning.exercises.length + learning.competences.length > 0) && <p className="results-hint">
      Chaque barre indique le pourcentage de points obtenus pour les saisies complètes de cet exercice ou de cette compétence.
      Seuls les exercices portant le même nom, sans doublon, sont rapprochés. Un tiret signale une donnée indisponible.
    </p>}
    <section className="results-breakdown">
      <div className="results-heading">
        <h3>Réussite par exercice</h3>
        <label>Test à détailler<SearchableSelect label="Test à détailler" value={detail.id} onChange={setDetailId}>
          {tests.map(entry => <option key={entry.id} value={entry.id}>{entry.title} · {showDate(entry.date)}</option>)}
        </SearchableSelect></label>
      </div>
      <ExercisePerformance rows={breakdown} test={detail} individual={individual} />
    </section>
    <h3 className="results-progress-heading">{individual ? 'Points et notes' : 'Résultats par élève'}</h3>
    <p className="results-hint">Les écarts suivent les tests sélectionnés, dans l’ordre des dates. Les résultats incomplets restent visibles.</p>
    <div className="results-table-scroll" tabIndex={0} role="region" aria-label="Détail des résultats"><table className="results-table results-progress-table" aria-label="Progression des élèves par session">
      <thead><tr><th scope="col">Élève</th>{tests.map(test => <th scope="col" key={test.id}>{test.title}<small>{showDate(test.date)}</small></th>)}</tr></thead>
      <tbody>{rows.map(({ person, scores }) => <tr key={person.id}>
        <th scope="row">{fullName(person)}<small>{person.className} · {person.level}</small>
          {!individual && <button type="button" className="topbar-text-btn results-link" onClick={() => onFocus(person.id)}>Voir le bilan</button>}
        </th>
        {scores.map(({ percentage, change, earned, max, grade, entered }, index) => <td key={tests[index].id}>
          {percentage === null ? entered ? 'Saisie incomplète' : 'Sans résultat' : <>
            <strong>{percent(percentage)}</strong><small>{formatNumber(earned)} / {formatNumber(max)} points · Note {grade}</small>
            <div className="results-track" aria-hidden="true"><span style={{ width: Math.min(100, percentage) + '%' }} /></div>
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
      <p className="results-hint">Chaque ligne compare les élèves évalués sur cet élément aux deux derniers tests.</p>
      {skills.length ? <div className="results-table-scroll"><table className="results-table" aria-label="Écarts par compétence">
        <thead><tr><th scope="col">Compétence</th><th scope="col">Avant</th><th scope="col">Après</th><th scope="col">Écart</th><th scope="col">Élèves comparés</th></tr></thead>
        <tbody>{skills.map(skill => <tr key={skill.label}><th scope="row">{skill.label}</th>
          <td>{percent(skill.before)}</td><td>{percent(skill.after)}</td><td><Change value={skill.change} /></td><td>{skill.count}</td>
        </tr>)}</tbody>
      </table></div> : <p>Aucun exercice commun à comparer.</p>}
    </details>
    <button type="button" className="topbar-text-btn results-link" onClick={() => onCovers(roster.map(item => item.id), detail)}>
      Préparer les pages de garde de la sélection
    </button>
  </section>
}

export function ProgressPanel({ data, initialKind, initialAudience = everyone, onCovers, onSingleTest }: {
  data: Results; initialKind: TestType; initialAudience?: Audience
  onCovers: (ids: string[], test: Test) => void; onSingleTest: (ids: string[], test: Test) => void
}) {
  const [kind, setKind] = useState(initialKind)
  const [chosen, setChosen] = useState<string[] | null>(null)
  const [audience, setAudience] = useState(initialAudience)
  const [focus, setFocus] = useState('')
  const options = useMemo(() => chronologicalTests(data.tests.filter(test => test.kind === kind)), [data.tests, kind])
  const tests = useMemo(() => options.filter(test => chosen === null || chosen.includes(test.id)), [options, chosen])
  const roster = useMemo(() => selectRoster(data.candidates, audience), [data.candidates, audience])
  const shown = useMemo(() => focus ? roster.filter(person => person.id === focus) : roster, [roster, focus])

  function changeFocus(id: string) {
    setFocus(id)
    document.getElementById('results-progress-output')?.focus()
  }

  return <section className="results-panel">
    <h2>Progression entre les tests</h2>
    <p className="results-hint">Choisissez au moins deux tests de français (TCF) ou de mathématiques (TCM), puis les élèves à suivre.</p>
    <div className="results-session-row">
      <label>Famille du test<SearchableSelect label="Famille du test" value={kind} onChange={value => { setKind(value as TestType); setChosen(null) }}>
        {TEST_TYPES.map(type => <option key={type} value={type}>{type === 'TCF' ? 'TCF · Français' : 'TCM · Mathématiques'}</option>)}
      </SearchableSelect></label>
      {options.length > 0 && <details className="results-import">
        <summary>Choisir les sessions · {tests.length}/{options.length}</summary>
        <div className="results-actions">
          <button type="button" className="topbar-text-btn" onClick={() => setChosen(null)}>Tout sélectionner</button>
          <button type="button" className="topbar-text-btn" onClick={() => setChosen([])}>Effacer la sélection</button>
        </div>
        <div className="results-group-selection">{options.map(test => <label className="results-check" key={test.id}>
          <input type="checkbox" checked={chosen === null || chosen.includes(test.id)} onChange={event =>
            setChosen(toggleId(chosen ?? options.map(item => item.id), test.id, event.target.checked))} />{test.title} · {showDate(test.date)}
        </label>)}</div>
      </details>}
    </div>
    <AudiencePicker candidates={data.candidates} roster={roster} value={audience} onChange={value => { setAudience(value); setFocus('') }} />
    <div id="results-progress-output" tabIndex={-1}>
      {focus && <button type="button" className="topbar-text-btn results-link" onClick={() => changeFocus('')}>Retour au groupe</button>}
      {tests.length < 2 ? <><p role="status">{options.length < 2
        ? 'Il faut au moins deux tests de cette famille. Changez de famille ou ajoutez un test dans « Tests et barèmes ».'
        : 'Cochez au moins deux tests dans « Choisir les sessions ».'}</p>
        {tests.length === 1 && shown.length > 0 && <button className="button small" type="button"
          onClick={() => onSingleTest(shown.map(item => item.id), tests[0])}>Voir les résultats de ce test</button>}</>
        : !shown.length ? <p role="status">Sélectionnez les élèves ou les classes à suivre.</p>
        : <ProgressReport key={kind + ':' + focus + ':' + audience.mode} data={data} tests={tests} roster={shown} onFocus={changeFocus} onCovers={onCovers} />}
    </div>
  </section>
}
