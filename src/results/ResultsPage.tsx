import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Header } from '@/components/generator/Header'
import { FichesApiError, request } from '@/fiches/api'
import { resultsAccess } from './access'
import { browserResults } from './local'
import { academicYear, emptyResults, isYear, type Results, type ResultsSnapshot } from './model'
import { Charts } from './Charts'
import { ProgressPanel } from './ProgressPanel'
import { Roster } from './Roster'
import { ScoreGrid } from './ScoreGrid'
import { TestsPanel } from './TestsPanel'
import './results.css'

const path = '/exam-results'
const countLabel = (count: number, singular: string, plural: string) => count + ' ' + (count > 1 ? plural : singular)
const tabs = [
  ['candidates', 'Candidats'], ['tests', 'Tests et barèmes'], ['points', 'Saisie des points'], ['charts', 'Graphiques'], ['progress', 'Progression'],
] as const
type Tab = typeof tabs[number][0]
const nextYear = (year: string) => {
  const start = Number.parseInt(year, 10)
  return start >= 1900 && start < 3000 ? (start + 1) + '–' + (start + 2) : academicYear()
}

function ResultsWorkspace({ local }: { local: boolean }) {
  const [snapshot, setSnapshot] = useState<ResultsSnapshot>()
  const [tab, setTab] = useState<Tab>('candidates')
  const [testId, setTestId] = useState('')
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
    const load = local ? browserResults() : request(path, { signal: AbortSignal.timeout(15_000) })
    void load.then(value => {
      if (!alive) return
      setSnapshot(value as ResultsSnapshot)
    }).catch(error => {
      if (!alive) return
      setExpired(error instanceof FichesApiError && ['unauthorized', 'password'].includes(error.code))
      setError(error instanceof Error ? error.message : 'Le dossier est indisponible.')
    })
    return () => { alive = false }
  }, [local, reload])

  async function commit(method: 'PUT' | 'DELETE', body: { data: Results } | { year: string; confirm: string }) {
    if (!snapshot || operation.current) return false
    operation.current = true
    setBusy(true)
    setMessage('')
    setError('')
    setResetError('')
    try {
      const updated = local
        ? await browserResults({ revision: snapshot.revision, data: 'data' in body ? body.data : emptyResults(body.year) })
        : await request(path, {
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

  function reset(event: FormEvent) {
    event.preventDefault()
    if (confirmation === 'VIDER' && isYear(year.trim())) void commit('DELETE', { year: year.trim(), confirm: confirmation })
  }

  return <main className="results-main">
    <header className="results-overview">
      <div>
        <p className="results-year">Année scolaire {data.year}</p>
        <h1>Résultats TCF et TCM</h1>
        {local && <p>Dossier enregistré dans ce navigateur.</p>}
        <p>{countLabel(data.candidates.length, 'candidat', 'candidats')} · {countLabel(new Set(data.candidates.map(item => item.className)).size, 'classe', 'classes')} · {countLabel(data.tests.length, 'test', 'tests')}</p>
      </div>
      <button type="button" className="topbar-text-btn results-reset" disabled={busy} onClick={() => {
        setConfirmation('')
        setYear(nextYear(data.year))
        setResetError('')
        dialog.current?.showModal()
      }}>Nouvelle année scolaire</button>
    </header>
    <nav className="results-tabs" aria-label="Espace résultats">
      {tabs.map(([key, title]) => <button key={key} type="button" aria-current={tab === key ? 'page' : undefined}
        onClick={() => setTab(key)}>{title}</button>)}
    </nav>
    {(tab !== 'candidates' && tab !== 'progress' && data.tests.length > 0) && <div className="results-test-picker">
      <label>Test sélectionné<select aria-label="Test sélectionné" value={test?.id ?? ''} disabled={busy} onChange={event => changeTest(event.target.value)}>
        {data.tests.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select></label>
    </div>}
    {message && <p role="status">{message}</p>}
    {error && <div className="results-error">
      <p className="access-error" role="alert">{error}</p>
      {expired ? <a href="/acces?reconnexion=login&amp;retour=resultats">Se reconnecter</a>
        : <button type="button" className="topbar-text-btn" onClick={() => setReload(value => value + 1)}>Recharger le dossier</button>}
    </div>}
    {tab === 'candidates' && <Roster data={data} busy={busy} save={save} />}
    {tab === 'tests' && <TestsPanel data={data} activeId={test?.id ?? ''} busy={busy} save={save} onOpen={changeTest} />}
    {test && <div hidden={tab !== 'points'}><ScoreGrid key={test.id} data={data} test={test} busy={busy} save={save} onDirty={setDirty} /></div>}
    {tab === 'charts' && test && <Charts key={test.id} data={data} test={test} />}
    {tab === 'progress' && <ProgressPanel key={data.year} data={data} initialKind={test?.kind ?? 'TCM'} />}
    {!test && (tab === 'charts' || tab === 'points') && <section className="results-panel">
      <h2>Choisissez le barème du test</h2>
      <button type="button" className="button small" onClick={() => setTab('tests')}>Créer un test</button>
    </section>}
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
  const access = resultsAccess()
  return <>
    <Header generator onCreate={onOpenGenerator} onLogout={onLogout}
      afterBrand={<a className="button small topbar-play" href="/generateur">Générateur</a>} />
    {access ? <ResultsWorkspace key={access} local={access === 'browser'} /> : <main className="access-main"><section className="access-card">
      <h1>Résultats TCF et TCM</h1>
      <p>Connectez-vous avec votre compte enseignant, administrateur ou Full.</p>
      <a className="button" href="/acces?reconnexion=login&amp;retour=resultats">Se connecter</a>
      <a className="text-link" href="/acces?reconnexion=legacy&amp;retour=resultats">Utiliser le compte Full</a>
    </section></main>}
  </>
}
