import { useEffect, useRef, useState, type FormEvent } from 'react'
import { readAccessAccount } from '@/access'
import { Header } from '@/components/generator/Header'
import { FichesApiError, request } from '@/fiches/api'
import { canManageResults } from './access'
import { academicYear, emptyResults, isYear, type Results, type ResultsSnapshot, type Test } from './model'
import { CoversPanel } from './CoversPanel'
import { everyone, type Audience } from './selection'
import { showDate } from './progress'
import { Charts } from './Charts'
import { ProgressPanel } from './ProgressPanel'
import { Roster } from './Roster'
import { ScoreGrid } from './ScoreGrid'
import { SearchableSelect } from './SearchableSelect'
import { TestsPanel } from './TestsPanel'
import './results.css'

const path = '/exam-results'
const countLabel = (count: number, singular: string, plural: string) => count + ' ' + (count > 1 ? plural : singular)
const tabs = [
  ['candidates', 'Candidats'], ['tests', 'Tests et barèmes'], ['points', 'Saisie des points'], ['charts', 'Graphiques'], ['progress', 'Progression'], ['covers', 'Pages de garde'],
] as const
type Tab = typeof tabs[number][0]
const symbols: Record<Tab, string> = {
  candidates: 'M4 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2 M10 3a3.5 3.5 0 1 0 .01 0 M16 4a3 3 0 0 1 0 6 M18 14q3 1 3 6',
  tests: 'M5 5h3v2h8V5h3v16H5z M8 5V3h8v2 M9 12h6 M9 16h4',
  points: 'M3 21l1-5L17 3l4 4-13 13-5 1 M14 6l4 4 M4 16l4 4 M13 21h8',
  charts: 'M3 3v18h18 M8 16v-5 M13 16V5 M18 16V8',
  progress: 'M3 18l7-8 4 4 7-9 M14 5h7v7',
  covers: 'M2 5h20v14H2z M12 5v14 M15 9h4 M15 12h4',
}

const nextYear = (year: string) => {
  const start = Number.parseInt(year, 10)
  return start >= 1900 && start < 3000 ? (start + 1) + '–' + (start + 2) : academicYear()
}

function ResultsWorkspace() {
  const [snapshot, setSnapshot] = useState<ResultsSnapshot>()
  const [tab, setTab] = useState<Tab>('candidates')
  const [audience, setAudience] = useState<Audience>(everyone)
  const [testId, setTestId] = useState('')
  const [coverTest, setCoverTest] = useState<Test>()
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [expired, setExpired] = useState(false)
  const [reload, setReload] = useState(0)
  const [confirmation, setConfirmation] = useState('')
  const [year, setYear] = useState('')
  const [resetError, setResetError] = useState('')
  const operation = useRef(false)
  const dialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    let alive = true
    setError('')
    setExpired(false)
    void request(path, { signal: AbortSignal.timeout(15_000) }).then(value => {
      if (!alive) return
      setSnapshot(value as ResultsSnapshot)
    }).catch(error => {
      if (!alive) return
      setExpired(error instanceof FichesApiError && ['unauthorized', 'password'].includes(error.code))
      setError(error instanceof Error ? error.message : 'Le dossier est indisponible.')
    })
    return () => { alive = false }
  }, [reload])

  async function commit(method: 'PUT' | 'DELETE', body: { data: Results } | { year: string; confirm: string }) {
    if (!snapshot || operation.current) return false
    operation.current = true
    setBusy(true)
    setMessage('')
    setError('')
    setResetError('')
    try {
      const updated = await request(path, {
        method, signal: AbortSignal.timeout(20_000), body: JSON.stringify({ revision: snapshot.revision, ...body }),
      }) as ResultsSnapshot
      setSnapshot(updated)
      if (method === 'DELETE') {
        setTestId('')
        setDirty(false)
        setTab('candidates')
        dialog.current?.close()
        setMessage('La nouvelle année est prête.')
      }
      return true
    } catch (caught) {
      const prompt = caught instanceof Error ? caught.message : 'Le dossier n’a pas été enregistré.'
      if (method === 'DELETE') setResetError(prompt)
      else setError(prompt)
      if (caught instanceof FichesApiError && ['unauthorized', 'password'].includes(caught.code)) setExpired(true)
      return false
    } finally {
      operation.current = false
      setBusy(false)
    }
  }

  if (!snapshot) return <main className="results-main">
    <h1>Résultats TCF et TCM</h1>
    {error ? <p role="alert" className="access-error">{error}{' '}
      {expired ? <a href="/acces?reconnexion=login&amp;retour=resultats">Se reconnecter</a>
        : <button className="topbar-text-btn" type="button" onClick={() => setReload(value => value + 1)}>Réessayer</button>}
    </p> : <p role="status">Chargement des résultats…</p>}
  </main>

  const data = snapshot.data ?? emptyResults(academicYear())
  const test = data.tests.find(item => item.id === testId) ?? data.tests[0]
  const save = (next: Results) => commit('PUT', { data: next })

  function changeTest(id: string) {
    if (dirty && !window.confirm('Changer de test et abandonner les points non enregistrés ?')) return
    setDirty(false)
    setTestId(id)
  }

  function navigate(next: Tab, selection = everyone, chosenTest?: Test) {
    if (next === tab) return
    if (next === 'covers') setCoverTest(chosenTest ?? (testId ? test : undefined))
    if (next === 'charts' && chosenTest && chosenTest.id !== test?.id) {
      if (dirty && !window.confirm('Changer de test et abandonner les points non enregistrés ?')) return
      setDirty(false)
      setTestId(chosenTest.id)
    }
    setAudience(selection)
    setTab(next)
    setMessage('')
    document.getElementById('results-workspace')?.focus({ preventScroll: true })
    document.getElementById('results-navigation')?.scrollIntoView({ block: 'nearest' })
  }

  function selected(ids: string[]): Audience {
    return { mode: ids.length === 1 ? 'student' : 'students', ids, level: '' }
  }

  function reset(event: FormEvent) {
    event.preventDefault()
    if (confirmation === 'VIDER' && isYear(year.trim())) void commit('DELETE', { year: year.trim(), confirm: confirmation })
  }

  return <main className="results-main">
    <header className="results-overview">
      <div>
        <p className="results-year">Année scolaire {data.year}</p>
        <h1>Résultats TCF et TCM</h1>
        <p>{countLabel(data.candidates.length, 'candidat', 'candidats')} · {countLabel(new Set(data.candidates.map(item => item.className)).size, 'classe', 'classes')} · {countLabel(data.tests.length, 'test', 'tests')}</p>
      </div>
      <button type="button" className="topbar-text-btn results-reset" disabled={busy} onClick={() => {
        setConfirmation('')
        setYear(nextYear(data.year))
        setResetError('')
        dialog.current?.showModal()
      }}>Nouvelle année scolaire</button>
    </header>
    <nav className="results-tabs" id="results-navigation" aria-label="Espace résultats">
      {tabs.map(([key, title]) => <button key={key} type="button" aria-current={tab === key ? 'page' : undefined}
        onClick={() => navigate(key)}>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={symbols[key]} />
          </svg>{title}
        </button>)}
    </nav>
    <div id="results-workspace" tabIndex={-1} role="region" aria-label={tabs.find(([key]) => key === tab)?.[1]}>
      {dirty && tab !== 'points' && <div role="status" className="results-focus">
        <p>Les derniers points ne sont pas encore enregistrés. Les graphiques et les PDF affichent les résultats enregistrés.</p>
        <button type="button" className="topbar-text-btn results-link" onClick={() => navigate('points')}>Revenir à la saisie</button>
      </div>}
      {(['tests', 'points', 'charts'].includes(tab) && data.tests.length > 0) && <div className="results-test-picker">
        <label>Test sélectionné<SearchableSelect label="Test sélectionné" value={test?.id ?? ''} disabled={busy} onChange={changeTest}>
          {data.tests.map(item => <option key={item.id} value={item.id}>{item.title}{data.tests.some(other => other.id !== item.id && other.title === item.title) ? ' · ' + item.kind + ' · ' + showDate(item.date) : ''}</option>)}
        </SearchableSelect></label>
        {test && <span className="results-hint">{test.kind} · {showDate(test.date)} · {countLabel(test.exercises.length, 'exercice', 'exercices')}</span>}
      </div>}
      {message && <p role="status">{message}</p>}
      {error && <div className="results-error">
        <p className="access-error" role="alert">{error}</p>
        {expired ? <a href="/acces?reconnexion=login&amp;retour=resultats">Se reconnecter</a>
          : <button type="button" className="topbar-text-btn" onClick={() => setReload(value => value + 1)}>Recharger le dossier</button>}
      </div>}
      {tab === 'candidates' && <Roster data={data} busy={busy} save={save}
        onProgress={id => navigate(data.tests.length === 1 ? 'charts' : 'progress', selected([id]))} onCovers={ids => navigate('covers', selected(ids))} />}
      {tab === 'tests' && <TestsPanel data={data} activeId={test?.id ?? ''} busy={busy} save={save} onOpen={changeTest} />}
      {tab !== 'candidates' && tab !== 'tests' && !data.candidates.length && <section className="results-panel">
        <h2>Commencez par ajouter les élèves</h2>
        <p>Vous pouvez saisir un élève ou importer votre liste depuis Excel.</p>
        <button type="button" className="button small" onClick={() => navigate('candidates')}>Ouvrir la liste des candidats</button>
      </section>}
      {data.candidates.length > 0 && <>
        {test && <div hidden={tab !== 'points'}><ScoreGrid key={test.id} data={data} test={test} busy={busy} save={save} onDirty={setDirty} /></div>}
        {tab === 'charts' && test && <Charts key={test.id} data={data} test={test}
          initialIds={audience.mode === 'all' ? undefined : audience.ids} onProgress={ids => navigate('progress', selected(ids))} />}
        {tab === 'covers' && <CoversPanel data={data} activeTest={coverTest} initialAudience={audience} />}
        {tab === 'progress' && test && <ProgressPanel key={data.year} data={data} initialKind={test.kind} initialAudience={audience}
          onCovers={(ids, detail) => navigate('covers', selected(ids), detail)}
          onSingleTest={(ids, entry) => navigate('charts', selected(ids), entry)} />}
        {!test && (tab === 'charts' || tab === 'points' || tab === 'progress') && <section className="results-panel">
          <h2>Choisissez le barème du test</h2>
          <button type="button" className="button small" onClick={() => navigate('tests')}>Créer un test</button>
        </section>}
      </>}
    </div>
    <dialog ref={dialog} className="results-dialog" aria-labelledby="results-reset-heading"
      onCancel={event => { if (busy) event.preventDefault() }}>
      <form onSubmit={reset}>
        <h2 id="results-reset-heading">Commencer une nouvelle année</h2>
        <p>Cette action supprime définitivement les candidats, les classes, les tests, les points et les notes de l’année {data.year} dans cet espace.</p>
        <p>{countLabel(data.candidates.length, 'candidat', 'candidats')} · {countLabel(data.tests.length, 'test', 'tests')} dans ce dossier.</p>
        <label>Nouvelle année scolaire<input required maxLength={24} value={year} disabled={busy} onChange={event => setYear(event.target.value)} /></label>
        <label>Tapez VIDER pour confirmer<input value={confirmation} disabled={busy} onChange={event => setConfirmation(event.target.value)} autoComplete="off" /></label>
        {resetError && <p className="access-error" role="alert">{resetError}</p>}
        <div className="results-actions">
          <button type="button" className="topbar-text-btn" disabled={busy} onClick={() => dialog.current?.close()}>Annuler</button>
          <button className="button results-danger" disabled={busy || confirmation !== 'VIDER' || !isYear(year.trim())}>Vider le dossier annuel</button>
        </div>
      </form>
    </dialog>
  </main>
}

export function ResultsPage({ onOpenGenerator, onLogout }: { onOpenGenerator: () => void; onLogout: () => void }) {
  return <>
    <Header generator onCreate={onOpenGenerator} onLogout={onLogout}
      afterBrand={<a className="button small topbar-play" href="/generateur">Générateur</a>} />
    {canManageResults() ? <ResultsWorkspace /> : <main className="access-main"><section className="access-card">
      <h1>Résultats TCF et TCM</h1>
      <p>{readAccessAccount() === 'full'
        ? 'Connectez-vous avec votre compte Full personnel pour ouvrir le dossier partagé avec Admin.'
        : 'Connectez-vous avec votre compte enseignant ou administrateur.'}</p>
      <a className="button" href="/acces?reconnexion=login&amp;retour=resultats">Se connecter</a>
    </section></main>}
  </>
}
