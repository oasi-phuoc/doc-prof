import { lazy, Suspense, useEffect, useReducer, useRef, useState } from 'react'
import { domainsForAccount, readAccessAccount } from '@/access'
import { readSessionUser } from '@/fiches/session'
import { Icon } from '../components/Icons'
import { labels, permitted, questionsFor, type Chapter, type Question } from './catalog'
import { samples } from './samples'
import { rounds, start, type Game, type Kind, type Mode } from './core'
import { Mascot, Match } from './Match'
import { Editor } from './Editor'
import { subject as gameSubject } from './policy'
import type { Reference, WorksheetCopy } from './worksheet'
import './figaro.css'

const SavedCopies = lazy(() => import('./SavedCopies'))
const configured = Boolean(import.meta.env.VITE_FICHES_API_URL?.trim())


type Draft = {
  chapter: Chapter
  questions: Question[]
  ids: string[]
  title: string
  origin: 'theme' | 'fiche' | 'create' | 'saved'
  source?: Reference
}

function prepare(chapter: Chapter, ids: string[], origin: Draft['origin']): Draft {
  const unit = chapter.units.find(u => u.id === ids[0])
  const title = labels[chapter.domain] + ' · ' + (origin === 'create' ? 'Mon jeu'
    : ids.length === 1 && !chapter.context ? unit?.name : chapter.name)
  return { chapter, ids, title, origin, questions: questionsFor(chapter, ids) }
}

const sampleIds = new Set(['salutations', 'nombres-comparer', 'figures-nommer', 'tcf-ce-ex-2', 'tcm-csc-ex04', 'mixte', 'c17'])
const all = (chapter: Chapter) => chapter.units.map(u => u.id)
const subject = (chapter: Chapter) => labels[chapter.domain].split(' ')[0]

function Picker({ choices, previous, done, cancel }: {
  choices: Chapter[]; previous?: Draft; done: (d: Draft) => void; cancel: () => void
}) {
  const [chapter, select] = useState(previous?.chapter ?? choices[0])
  const [ids, setIds] = useState(previous?.ids ?? all(chapter))
  const group = choices.filter(c => subject(c) === subject(chapter))
  const topics = group.filter(c => c.domain === chapter.domain)
  const levels = [...new Set(group.map(c => c.domain))]
  const total = questionsFor(chapter, ids).length
  const change = (next: Chapter) => { select(next); setIds(all(next)) }
  const pq = chapter.domain === 'logistique-pq'
  return <>
    <div className="fg-row"><h1>Par thème ou module</h1><button onClick={cancel}>Retour</button></div>
    <section className="fg-panel">
      <div className="fg-filters">
        <label>Matière<select value={subject(chapter)} onChange={e => change(choices.find(c => subject(c) === e.target.value)!)}>
          {[...new Set(choices.map(subject))].map(s => <option key={s}>{s}</option>)}
        </select></label>
        {(levels.length > 1 || subject(chapter) !== labels[chapter.domain]) &&
          <label>{subject(chapter) === 'FLE' ? 'Niveau' : 'Parcours'}<select value={chapter.domain} onChange={e => change(group.find(c => c.domain === e.target.value)!)}>
            {levels.map(d => <option key={d} value={d}>{labels[d].split(' ')[1]}</option>)}
          </select></label>}
        <label>{pq ? 'Poste' : 'Thème'}<select value={chapter.topic} onChange={e => change(topics.find(c => c.topic === e.target.value)!)}>
          {topics.map(c => <option key={c.topic} value={c.topic}>{c.name}</option>)}
        </select></label>
      </div>
      <h2>{chapter.name}</h2>
      {!pq && <div className="fg-line">
        <button onClick={() => setIds(all(chapter))}>Tout sélectionner</button>
        <button onClick={() => setIds([])}>Tout retirer</button>
      </div>}
      {chapter.units.map(u => <label className="fg-unit" key={u.id}>
        {!pq && <input type="checkbox" checked={ids.includes(u.id)} onChange={e =>
          setIds(e.target.checked ? [...ids, u.id] : ids.filter(id => id !== u.id))} />}
        <span>{u.name}</span> <small>{u.items.length} questions</small>
      </label>)}
      {pq && <p>La mission se joue dans l’ordre, en entier.</p>}
      <div className="fg-row">
        <strong role="status">{total ? total + ' questions sélectionnées' : 'Cochez au moins une ligne.'}</strong>
        <button className="fg-primary" disabled={!total} onClick={() => {
          const draft = prepare(chapter, ids, 'theme')
          if (previous?.chapter === chapter) draft.questions.push(...previous.questions.filter(q => q.unit === 'Questions ajoutées'))
          done(draft)
        }}>Préparer le jeu</button>
      </div>
    </section>
  </>
}

function allowed() {
  const account = readAccessAccount()
  const domains = domainsForAccount(account)
  return samples.filter(c => permitted(c, account, domains))
}

// The authenticated library is the only source of saved worksheets.
// Source IDs cannot be supplied through a link, hash or query string.
function sessionKey() {
  const account = readAccessAccount()
  return JSON.stringify([account, readSessionUser()?.id, domainsForAccount(account)])
}
export default function FigaroPage() {
  const [, refresh] = useReducer(n => n + 1, 0)
  useEffect(() => {
    window.addEventListener('storage', refresh)
    window.addEventListener('focus', refresh)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('focus', refresh)
    }
  }, [])
  const chapters = allowed()
  const path = location.pathname.replace(/\/+$/, '')
  const scope = sessionKey()
  const ok = path === '/interactif/figaro' && !location.search && !location.hash &&
    (chapters.length > 0 || (configured && domainsForAccount(readAccessAccount()).some(gameSubject)))
  const last = useRef<{ x: number; y: number; at: number } | undefined>(undefined)
  return <div className="fg-page" onClickCapture={event => {
    // Une réponse peut laisser une action ou « Suivant » sous le pointeur.
    // Le second clic physique n'engage jamais cette nouvelle commande.
    if (!event.detail || !(event.target instanceof Element) || !event.target.closest('.fg-turn button')) return
    const { clientX: x, clientY: y, timeStamp: at } = event
    const before = last.current
    last.current = { x, y, at }
    if (before && at - before.at < 320 && Math.hypot(x - before.x, y - before.y) <= 8) {
      event.preventDefault()
      event.stopPropagation()
    }
  }}>
    <header><nav><b>ClairFLE</b><span>Essai Figaro</span><a href="/">Accueil</a></nav></header>
    <main>{ok ? <Pilot key={scope} scope={scope} chapters={chapters} /> : <>
      <h1>Jeu indisponible</h1><p>Cette sélection n’est pas accessible.</p>
      <a href={chapters.length ? '/interactif/figaro' : '/'}>Retour</a>
    </>}</main>
  </div>
}

function Pilot({ chapters, scope }: { chapters: Chapter[]; scope: string }) {
  const [screen, setScreen] = useState<'home' | 'theme' | 'fiche' | 'create' | 'prepare' | 'editor' | 'modify'>('home')
  const [mode, setMode] = useState<Mode>('classe')
  const [kind, setKind] = useState<Kind>('figaro')
  const [draft, setDraft] = useState<Draft>()
  const [run, setRun] = useState<{ copy: Draft; game: Game }>()
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)
  const [confirmed, confirmSelection] = useState(false)
  const body = useRef<HTMLDivElement>(null)
  const quick = chapters.find(c => c.units.some(u => u.id === 'salutations'))
  const sheets = chapters.flatMap(c => c.units.filter(u => sampleIds.has(u.id)).map(u => prepare(c, [u.id], 'fiche')))
  const themes = chapters.filter(c => c.topic !== 'reception')
  const home = () => { setRun(undefined); setScreen('home') }
  const choose = (next: Draft) => {
    if (draft && draft.questions.some(q => q.unit === 'Questions ajoutées') &&
        (screen !== 'modify' || next.chapter !== draft.chapter) && !confirm('Remplacer la préparation et ses questions ajoutées ?')) return
    setDraft(next)
    confirmSelection(false)
    if (next.source) setKind('quiz')
    setScreen('prepare')
  }
  async function verify(copy: Draft) {
    if (scope !== sessionKey()) throw Error()
    if (!copy.source) {
      if (!allowed().includes(copy.chapter)) throw Error()
      return true
    }
    const { currentSheet } = await import('./library')
    const sheet = await currentSheet(copy.source)
    if (scope !== sessionKey()) throw Error()
    if (!sheet) {
      setError('La fiche a changé. Rouvre sa nouvelle version depuis la bibliothèque.')
      return false
    }
    return true
  }

  const guarded = async (perform: () => Promise<void>) => {
    if (checking) return
    setChecking(true)
    try { await perform() }
    catch { setError('Impossible de vérifier l’accès à cette fiche. Vérifie le compte et la connexion.') }
    finally { setChecking(false) }
  }
  const launch = (copy: Draft, instant = false) => guarded(async () => {
    if (copy.source?.issues.length && !confirmed) return
    if (!instant && kind === 'figaro' && copy.questions.some(q => !q.hint.trim() || !q.explanation.trim())) return
    if (await verify(copy)) setRun({ copy, game: start(copy.questions, instant ? 'figaro' : kind, mode) })
  })
  const redraw = (reference: Reference) => guarded(async () => {
    const { currentSheet, access } = await import('./library')
    const { copyWorksheet } = await import('./worksheet')
    const { nextGameSeed } = await import('../game-run')
    const sheet = await currentSheet(reference)
    if (scope !== sessionKey()) throw Error()
    if (!sheet) { setError('La fiche a changé. Rouvre sa nouvelle version depuis la bibliothèque.'); return }
    const next = copyWorksheet(access(), sheet, nextGameSeed(reference.seed))
    choose(next)
  })
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!run) body.current?.focus({ preventScroll: true })
  }, [screen, run])

  const modes = <div className="fg-tabs" role="group" aria-label="Mode">
    <button aria-pressed={mode === 'classe'} onClick={() => setMode('classe')}>En classe</button>
    <button aria-pressed={mode === 'solo'} onClick={() => setMode('solo')}>En solo</button>
  </div>

  if (checking && !run) return <p role="status">Vérification de la sélection…</p>
  if (error) return <section className="fg-panel"><p role="alert">{error}</p>
    <div className="fg-line"><button onClick={() => { setError(''); setRun(undefined); setDraft(undefined); setScreen('fiche') }}>Mes fiches</button>
      <button onClick={() => { setError(''); home(); setDraft(undefined) }}>Retour à l’accueil</button></div>
  </section>
  if (run) return <Match initial={run.game} title={run.copy.title} context={run.copy.chapter.context}
    home={home} quit={() => setRun(undefined)} checking={checking}
    resume={next => guarded(async () => { if (await verify(run.copy)) next() })} />

  const solo = mode === 'solo'
  const count = draft?.questions.length ?? 0
  const missing = draft?.questions.findIndex(q => !q.hint.trim() || !q.explanation.trim()) ?? -1
  const issues = draft?.source?.issues ?? []
  const pq = draft?.chapter.domain === 'logistique-pq'
  const saved = (copy: WorksheetCopy) => {
    if (scope === sessionKey()) choose(copy)
    else setError('Le compte a changé.')
  }
  const create = chapters.filter(c => !c.context && c.topic !== 'addition')
    .filter((c, i, a) => i === a.findIndex(other => other.domain === c.domain))

  return <div ref={body} tabIndex={-1} className="fg-stack">
    {screen === 'home' && <>
      <div className="fg-row"><h1>Jouer en classe</h1>{modes}</div>
      <div className="fg-cards">
        {themes.length > 0 && <button onClick={() => setScreen('theme')}><Icon name="transcript" />
          <span>Par thème ou module<small>Choisis une partie du cours.</small></span></button>}
        {(configured || sheets.length > 0) && <button onClick={() => setScreen('fiche')}><Icon name="folder" />
          <span>Utiliser une fiche<small>{configured ? 'Reprends les questions enregistrées.' : 'Essaie une fiche d’exemple.'}</small></span></button>}
        {create.length > 0 && <button onClick={() => setScreen('create')}><Icon name="plus" />
          <span>Créer un jeu<small>Écris tes propres questions.</small></span></button>}
      </div>
      {draft && <button onClick={() => setScreen('prepare')}>Reprendre la préparation · {draft.title}</button>}
      {quick && <section className="fg-start">
        <Mascot />
        <div><p className="fg-label">Essai rapide · FLE A1</p>
          <h2>Figaro · Les salutations</h2>
          <p>{solo ? 'Affronte le dragon à ton rythme.' : 'Toute la classe affronte le dragon.'} Six questions, sans chrono.</p>
          <button className="fg-primary" onClick={() => launch(prepare(quick, ['salutations'], 'fiche'), true)}>Essayer Figaro</button>
        </div>
      </section>}
    </>}
    {(screen === 'theme' || screen === 'modify') &&
      <Picker choices={themes} previous={screen === 'modify' ? draft : undefined} done={choose}
        cancel={() => setScreen(screen === 'modify' ? 'prepare' : 'home')} />}
    {(screen === 'fiche' || screen === 'create') && <>
      <div className="fg-row"><h1>{screen === 'fiche' ? 'Utiliser une fiche' : 'Créer un jeu'}</h1><button onClick={home}>Retour</button></div>
      {screen === 'fiche' && configured && <Suspense fallback={<p role="status">Ouverture de la bibliothèque…</p>}>
        <SavedCopies select={saved} />
      </Suspense>}
      {(screen !== 'fiche' || sheets.length > 0) && <section className="fg-panel">
        {screen === 'fiche' ? <>
          <h2>Exemples</h2>
          <p>Ces fiches d’exemple restent intactes. La partie utilise une copie temporaire.</p>
          {sheets.map(copy => <button key={copy.title} onClick={() => choose(copy)}>{copy.title} · {copy.questions.length} questions</button>)}
        </> : <>
          <p>Choisis une matière pour tes questions. Les missions PQ restent entières dans « Par thème ou module ».</p>
          {create.map(c => <button key={c.domain} onClick={() => choose(prepare(c, [], 'create'))}>{labels[c.domain]}</button>)}
        </>}
      </section>}
    </>}
    {screen === 'editor' && draft && <Editor questions={draft.questions} cancel={() => setScreen('prepare')}
      save={q => { setDraft({ ...draft, questions: [...draft.questions, q] }); setScreen('prepare') }} />}
    {screen === 'prepare' && draft && <>
      <div className="fg-row"><h1>{draft.title}</h1>{modes}</div>
      <section className="fg-panel">
        <div className="fg-row"><strong>{count} question{count !== 1 && 's'} · Sans chrono</strong>
          {draft.origin === 'theme' && <button onClick={() => setScreen('modify')}>Modifier la sélection</button>}
        </div>
        {draft.source && <>
          <p>Copie de la fiche · L’original reste inchangé.</p>
          {draft.source.redraw && <button disabled={checking} onClick={() => redraw(draft.source!)}>
            Nouveau tirage <small>Seules les questions générées changent.</small></button>}
          {issues.length > 0 && <div className="fg-warn">
            <details><summary>À travailler à part · {issues.length}</summary>
              <ul>{issues.map((issue, i) => <li key={i}>{issue.source} · {issue.reason}</li>)}</ul>
            </details>
            {count > 0 ? <label className="fg-unit"><input type="checkbox" checked={confirmed}
              onChange={e => confirmSelection(e.target.checked)} /> Jouer seulement les questions compatibles</label>
              : <p>Aucune question jouable. Reviens aux fiches pour en choisir une autre.</p>}
          </div>}
        </>}
        {draft.chapter.context && <p className="fg-note">{draft.chapter.context}</p>}
        {draft.chapter.domain === 'logistique-pq' && <p>Mission pratique entière. La réussite du jeu ne valide pas les gestes en atelier.</p>}
        {draft.origin === 'fiche' && draft.ids.includes('salutations') && <details className="fg-warn">
          <summary>Voir le dialogue · À travailler à part</summary>
          <p>Vous arrivez en cours. Saluez votre professeur, puis présentez un ami à la classe. Jouez les deux rôles.</p>
        </details>}
        {count > 0 && <details><summary>Voir les questions</summary>
          <ol>{draft.questions.map((q, i) => <li key={i}>{q.prompt}</li>)}</ol>
        </details>}
        {!draft.chapter.context && !pq && <button onClick={() => setScreen('editor')}>+ Ajouter une question</button>}
      </section>
      <h2>Comment jouer ?</h2>
      {draft.source && count > 0 && <div className="fg-note">
        {missing >= 0 && <p>Pour jouer à Figaro, complète l’indice et l’explication de la question {missing + 1} ou lance le quiz.</p>}
        <details><summary>Compléter les questions pour Figaro</summary>
          {draft.questions.map((q, i) => <div key={i} className="fg-panel">
            <strong>{i + 1}. {q.prompt}</strong>
            {(['hint', 'explanation'] as const).map(field => <label key={field}>
              {field === 'hint' ? 'Indice' : 'Explication'} {i + 1}
              <input value={q[field]} maxLength={350} onChange={e => setDraft({ ...draft, questions: draft.questions.map((item, j) =>
                i === j ? { ...item, [field]: e.target.value } : item) })} />
            </label>)}
          </div>)}
        </details>
      </div>}
      <div className="fg-cards">
        <button aria-pressed={kind === 'quiz'} onClick={() => setKind('quiz')}><Icon name="card" />
          <span>Quiz<small>{solo ? 'Une réponse par question.' : 'Révèle la réponse au tableau.'}</small></span></button>
        <button disabled={missing >= 0} aria-pressed={kind === 'figaro'} onClick={() => setKind('figaro')}><Icon name="mascot" />
          <span>Figaro<small>{solo ? 'Défie le dragon.' : 'Unissez vos forces contre le dragon.'}</small></span></button>
      </div>
      <div className="fg-row">
        <button onClick={home}>Retour</button>
        <span>{kind === 'figaro' && (count < 3 ? 'Entraînement sans combat' : 'Manches · ' + rounds(count).join(' + '))}</span>
        <button className="fg-primary" disabled={!count || checking || Boolean(issues.length && !confirmed) || (kind === 'figaro' && missing >= 0)} onClick={() => launch(draft)}>
          {kind === 'quiz' ? 'Lancer le quiz' : count < 3 ? 'Commencer l’entraînement' : 'Lancer Figaro'}
        </button>
      </div>
    </>}
    <footer className="fg-row">
      {!solo && <div className="fg-line"><a href="/interactif/rejoindre" target="_blank" rel="noreferrer">Rejoindre avec un code</a>
        <a href="/interactif/cartes" target="_blank" rel="noreferrer">Imprimer les cartes</a></div>}
      <small>Copie temporaire · Aucun enregistrement</small>
    </footer>
  </div>
}
