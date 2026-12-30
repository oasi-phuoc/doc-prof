import { useEffect, useReducer, useRef, useState } from 'react'
import { domainsForAccount, readAccessAccount } from '@/access'
import { readSessionUser } from '@/fiches/session'
import { Icon } from '../components/Icons'
import { labels, permitted, questionsFor, type Chapter, type Question } from './catalog'
import { samples } from './samples'
import { rounds, start, type Game, type Kind, type Mode } from './core'
import { Mascot, Match } from './Match'
import { Editor } from './Editor'
import './figaro.css'

type Draft = {
  chapter: Chapter
  questions: Question[]
  ids: string[]
  title: string
  origin: 'theme' | 'fiche' | 'create'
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

// Only the fixed demo is served here. No imports, shared recipes, room codes or
// user-provided source keys can be resolved through this pilot route.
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
  const ok = path === '/interactif/figaro' && !location.search && !location.hash && chapters.length > 0
  const scope = [readAccessAccount(), readSessionUser()?.id, ...chapters.map(c => c.domain + '/' + c.topic)].join('|')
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
    <main>{ok ? <Pilot key={scope} chapters={chapters} /> : <>
      <h1>Jeu indisponible</h1><p>Cette sélection n’est pas accessible.</p>
      <a href={chapters.length ? '/interactif/figaro' : '/'}>Retour</a>
    </>}</main>
  </div>
}

function Pilot({ chapters }: { chapters: Chapter[] }) {
  const [screen, setScreen] = useState<'home' | 'theme' | 'fiche' | 'create' | 'prepare' | 'editor' | 'modify'>('home')
  const [mode, setMode] = useState<Mode>('classe')
  const [kind, setKind] = useState<Kind>('figaro')
  const [draft, setDraft] = useState<Draft>()
  const [run, setRun] = useState<{ copy: Draft; game: Game }>()
  const [error, setError] = useState('')
  const body = useRef<HTMLDivElement>(null)
  const quick = chapters.find(c => c.units.some(u => u.id === 'salutations'))
  const sheets = chapters.flatMap(c => c.units.filter(u => sampleIds.has(u.id)).map(u => prepare(c, [u.id], 'fiche')))
  const themes = chapters.filter(c => c.topic !== 'reception')
  const home = () => { setRun(undefined); setScreen('home') }
  const choose = (next: Draft) => {
    if (draft && draft.questions.some(q => q.unit === 'Questions ajoutées') &&
        (screen !== 'modify' || next.chapter !== draft.chapter) && !confirm('Remplacer la préparation et ses questions ajoutées ?')) return
    setDraft(next)
    setScreen('prepare')
  }
  const launch = (copy: Draft, instant = false) => {
    if (!allowed().includes(copy.chapter)) { setError('Ce jeu n’est plus disponible pour ce compte.'); return }
    setRun({ copy, game: start(copy.questions, instant ? 'figaro' : kind, mode) })
  }
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!run) body.current?.focus({ preventScroll: true })
  }, [screen, run])

  const modes = <div className="fg-tabs" role="group" aria-label="Mode">
    <button aria-pressed={mode === 'classe'} onClick={() => setMode('classe')}>En classe</button>
    <button aria-pressed={mode === 'solo'} onClick={() => setMode('solo')}>En solo</button>
  </div>

  if (run) return <Match initial={run.game} title={run.copy.title} context={run.copy.chapter.context}
    home={home} quit={() => setRun(undefined)} />
  if (error) return <p role="alert">{error} <a href="/interactif/figaro">Retour</a></p>

  const solo = mode === 'solo'
  const count = draft?.questions.length ?? 0
  const create = chapters.filter(c => !c.context && c.topic !== 'addition')
    .filter((c, i, a) => i === a.findIndex(other => other.domain === c.domain))

  return <div ref={body} tabIndex={-1} className="fg-stack">
    {screen === 'home' && <>
      <div className="fg-row"><h1>Jouer en classe</h1>{modes}</div>
      <div className="fg-cards">
        {themes.length > 0 && <button onClick={() => setScreen('theme')}><Icon name="transcript" />
          <span>Par thème ou module<small>Choisis une partie du cours.</small></span></button>}
        {sheets.length > 0 && <button onClick={() => setScreen('fiche')}><Icon name="folder" />
          <span>Utiliser une fiche<small>Essaie une fiche d’exemple.</small></span></button>}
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
      <section className="fg-panel">
        {screen === 'fiche' ? <>
          <p>Ces fiches d’exemple restent intactes. La partie utilise une copie temporaire.</p>
          {sheets.map(copy => <button key={copy.title} onClick={() => choose(copy)}>{copy.title} · {copy.questions.length} questions</button>)}
        </> : <>
          <p>Choisis une matière pour tes questions. Les missions PQ restent entières dans « Par thème ou module ».</p>
          {create.map(c => <button key={c.domain} onClick={() => choose(prepare(c, [], 'create'))}>{labels[c.domain]}</button>)}
        </>}
      </section>
    </>}
    {screen === 'editor' && draft && <Editor questions={draft.questions} cancel={() => setScreen('prepare')}
      save={q => { setDraft({ ...draft, questions: [...draft.questions, q] }); setScreen('prepare') }} />}
    {screen === 'prepare' && draft && <>
      <div className="fg-row"><h1>{draft.title}</h1>{modes}</div>
      <section className="fg-panel">
        <div className="fg-row"><strong>{count} question{count !== 1 && 's'} · Sans chrono</strong>
          {draft.origin === 'theme' && <button onClick={() => setScreen('modify')}>Modifier la sélection</button>}
        </div>
        {draft.chapter.context && <p className="fg-note">{draft.chapter.context}</p>}
        {draft.chapter.domain === 'logistique-pq' && <p>Mission pratique entière. La réussite du jeu ne valide pas les gestes en atelier.</p>}
        {draft.origin === 'fiche' && draft.ids.includes('salutations') && <details className="fg-warn">
          <summary>Voir le dialogue · À travailler à part</summary>
          <p>Vous arrivez en cours. Saluez votre professeur, puis présentez un ami à la classe. Jouez les deux rôles.</p>
        </details>}
        {count > 0 && <details><summary>Voir les questions</summary>
          <ol>{draft.questions.map((q, i) => <li key={i}>{q.prompt}</li>)}</ol>
        </details>}
        {!draft.chapter.context && <button onClick={() => setScreen('editor')}>+ Ajouter une question</button>}
      </section>
      <h2>Comment jouer ?</h2>
      <div className="fg-cards">
        <button aria-pressed={kind === 'quiz'} onClick={() => setKind('quiz')}><Icon name="card" />
          <span>Quiz<small>{solo ? 'Une réponse par question.' : 'Révèle la réponse au tableau.'}</small></span></button>
        <button aria-pressed={kind === 'figaro'} onClick={() => setKind('figaro')}><Icon name="mascot" />
          <span>Figaro<small>{solo ? 'Défie le dragon.' : 'Unissez vos forces contre le dragon.'}</small></span></button>
      </div>
      <div className="fg-row">
        <button onClick={home}>Retour</button>
        <span>{kind === 'figaro' && (count < 3 ? 'Entraînement sans combat' : 'Manches · ' + rounds(count).join(' + '))}</span>
        <button className="fg-primary" disabled={!count} onClick={() => launch(draft)}>
          {kind === 'quiz' ? 'Lancer le quiz' : count < 3 ? 'Commencer l’entraînement' : 'Lancer Figaro'}
        </button>
      </div>
    </>}
    <footer className="fg-row">
      {!solo && <div className="fg-line"><a href="/interactif/rejoindre" target="_blank" rel="noreferrer">Rejoindre avec un code</a>
        <a href="/interactif/cartes" target="_blank" rel="noreferrer">Imprimer les cartes</a></div>}
      <small>Données fictives · Aucun enregistrement</small>
    </footer>
  </div>
}
