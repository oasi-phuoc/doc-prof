import { lazy, Suspense, useEffect, useReducer, useRef, useState } from 'react'
import { domainsForAccount, readAccessAccount } from '@/access'
import { clearCurrent, currentCopy, sessionKey } from './current'
import { accessSessionId, readAccessPassword } from '@/fiches/password'
import { forgetConsole, readConsole, type ConsoleGrant } from './host'
import { Icon } from '../components/Icons'
import { currentSupport, labels, permitted, questionsFor, revealsAnswer, type Chapter, type Question } from './catalog'
import { samples } from './samples'
import { seriesRounds, start, type Game, type Kind, type Mode } from './core'
import { PrintedCards, CardSettings } from './Cards'
import { readCards, type Palette } from './printed'
import { Attachments } from './Attachments'
import { Mascot, Match, Choices } from './Match'
import { canCombine, combine, editCopy, keepEdits, sameMaterial, type Draft } from './combine'
import { arrange, canShuffle, reorder, sharedRounds, shuffledOrder } from './order'
import { Arrange, Origin } from './Arrange'
import { authors, localGame } from './authored'
import { Compositions, MyGames, SaveComposition, SaveGame } from './MyGames'
import { canSaveComposition, editions, openEdition } from './composition'
import { returnToWorksheet, useGameBack } from './navigation'
import { Editor } from './Editor'
import { subject as gameSubject } from './policy'
import type { WorksheetCopy } from './worksheet'
import type { Shared } from './Shared'
import type { BankCopy } from './programmes'
import { MASCOTS, type MascotKind } from '../domain/mascot'
import { initialOptions, secondsOptions, type PlayOptions, checkpoint, checkpointKey, loadCheckpoint, saveCheckpoint, replaceCheckpoint, ChangedCheckpoint, resumeGame, type Checkpoint, type Decision, type ResumeSource } from './checkpoint'
import './figaro.css'

const SharedPage = lazy(() => import('./Shared'))
const ReopenedRoom = lazy(() => import('./Shared').then(module => ({ default: module.ReopenedRoom })))
const Workshop = lazy(() => import('./Workshop'))
const MediaGate = lazy(() => import('./MediaGate'))
const BankPicker = lazy(() => import('./BankPicker'))
const SavedCopies = lazy(() => import('./SavedCopies'))
const configured = Boolean(import.meta.env.VITE_FICHES_API_URL?.trim())
const needsFeedback = (q: Question) => !q.hint.trim() || !q.explanation.trim() || revealsAnswer(q)
const quizOnly = (q: Question) => q.audio || q.delayed || needsFeedback(q)

type Session = { options: PlayOptions; copy: Draft; game: Game; restored?: Game; checkpoint?: Checkpoint }

function prepare(chapter: Chapter, ids: string[], origin: Draft['origin']): Draft {
  const unit = chapter.units.find(u => u.id === ids[0])
  const title = labels[chapter.domain] + ' · ' + (origin === 'create' ? 'Mon jeu'
    : ids.length === 1 && !chapter.context ? unit?.name : chapter.name)
  return { chapter, ids, title, origin, questions: questionsFor(chapter, ids) }
}

const sampleIds = new Set(['salutations', 'nombres-comparer', 'figures-nommer', 'tcf-ce-ex-2', 'tcm-csc-ex04', 'mixte', 'c17'])
const all = (chapter: Chapter) => chapter.units.map(u => u.id)
const subject = (chapter: Chapter) => labels[chapter.domain].split(' ')[0]

function PreviewQuestions({ questions, edit, remove }: {
  questions: Question[]; edit?: (index: number) => void; remove?: (index: number) => void
}) {
  const [shown, setShown] = useState<number>()
  return <div className="fg-review">
    <p>Choisis une question pour voir ses supports et ses propositions.</p>
    <ol>{questions.map((q, i) => <li key={i}>
      <button aria-expanded={shown === i} onClick={() => setShown(shown === i ? undefined : i)}>{q.prompt}</button>
      {shown === i && <div className="fg-panel">
        <Origin q={q} />
        {q.context && <p className="fg-document">{q.context}</p>}
        {q.audio && <p>Écoute limitée à {q.maxListens ?? 2} passages pendant la partie.</p>}
        <Attachments q={q} />
        <Choices q={q} />
        {edit && <div className="fg-line">
          <button onClick={() => edit(i)}>Modifier cette question</button>
          {q.unit === 'Questions ajoutées' && !q.origin && remove &&
            <button onClick={() => { if (confirm('Retirer cette question de la préparation ?')) { remove(i); setShown(undefined) } }}>Retirer cette question</button>}
        </div>}
      </div>}
    </li>)}</ol>
  </div>
}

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
          done(previous?.chapter === chapter ? keepEdits(previous, draft, 'selection') : draft)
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
export default function FigaroPage() {
  const [, refresh] = useReducer(n => n + 1, 0)
  const scope = sessionKey()
  const session = accessSessionId()
  const signedIn = !!readAccessPassword()
  const grant = readConsole(scope)
  const [reopened, reopen] = useState<ConsoleGrant>()
  useEffect(() => {
    window.addEventListener('storage', refresh)
    window.addEventListener('focus', refresh)
    window.addEventListener('pageshow', refresh)
    document.addEventListener('visibilitychange', refresh)
    const timer = window.setInterval(() => {
      if (sessionKey() !== scope || session !== accessSessionId() || signedIn !== !!readAccessPassword() ||
        (grant && !readConsole(scope))) refresh()
    }, 1000)
    return () => {
      window.removeEventListener('storage', refresh)
      window.removeEventListener('focus', refresh)
      window.removeEventListener('pageshow', refresh)
      document.removeEventListener('visibilitychange', refresh)
      window.clearInterval(timer)
    }
  }, [scope, session, signedIn, grant])
  const chapters = allowed()
  const path = location.pathname.replace(/\/+$/, '')
  const ok = !!scope && path === '/interactif/figaro' && !location.search && !location.hash &&
    domainsForAccount(readAccessAccount()).some(gameSubject)
  const [shared, share] = useState<Shared>()
  const active = ok && shared?.scope === scope &&
    (!shared.session || (signedIn && session === shared.session)) ? shared : undefined
  const resuming = ok && reopened && grant?.token === reopened.token && grant.code === reopened.code
  if (reopened && !resuming) reopen(undefined)
  if (shared && !active) share(undefined)
  const last = useRef<{ x: number; y: number; at: number } | undefined>(undefined)
  return <><div className="fg-page" hidden={!!active || !!resuming} onClickCapture={event => {
    if (sessionKey() !== scope) {
      event.preventDefault()
      event.stopPropagation()
      refresh()
      return
    }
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
    <main>{ok ? <Pilot suspended={!!active} key={scope} scope={scope} share={share} chapters={chapters}
      closeRoom={resuming ? () => reopen(undefined) : undefined}
      room={grant ? <div className="fg-row">
        <button onClick={() => { if (readConsole(scope)?.token === grant.token) reopen(grant) }}>Reprendre la salle {grant.code}</button>
        <small>Dans cet onglet · deux heures maximum</small>
        <button onClick={() => {
          if (confirm('Retirer cet accès de l’onglet ? La salle restera ouverte.')) { forgetConsole(scope, grant.code); refresh() }
        }}>Oublier la salle</button>
      </div> : undefined} /> : <>
      <h1>Jeu indisponible</h1><p>Cette sélection n’est pas accessible.</p>
      <a href={chapters.length ? '/interactif/figaro' : '/'}>Retour</a>
    </>}</main>
  </div>
    {resuming && <Suspense fallback={<p role="status">Reprise de la console…</p>}>
      <ReopenedRoom access={reopened} exit={() => reopen(undefined)} />
    </Suspense>}
    {active && <Suspense fallback={<p role="status">Ouverture du quiz en classe…</p>}>
      <SharedPage copy={active} exit={() => share(undefined)} />
    </Suspense>}
  </>
}

function Pilot({ chapters, scope, share, suspended, room, closeRoom }: { closeRoom?: () => void; room?: React.ReactNode; suspended: boolean; chapters: Chapter[]; scope: string; share: (copy: Shared) => void }) {
  const account = readAccessAccount()
  const create = authors(chapters, { account, domains: domainsForAccount(account) })
  const [handoff] = useState(() => currentCopy(scope))
  useEffect(() => { clearCurrent() }, [])
  const [screen, setScreen] = useState<'home' | 'theme' | 'fiche' | 'create' | 'prepare' | 'editor' | 'arrange' | 'modify' | 'bank' | 'bankModify' | 'appendBank' | 'appendSheet' | 'workshop'>(handoff ? 'prepare' : 'home')
  const [mode, setMode] = useState<Mode>('classe')
  const [kind, setKind] = useState<Kind>(handoff ? 'quiz' : 'figaro')
  const [editing, edit] = useState<number>()
  const [draft, setDraft] = useState<Draft | undefined>(handoff)
  const [undo, setUndo] = useState<{ before: Draft; after: Draft }>()
  const changeDraft = (next: Draft) => {
    if (draft) setUndo({ before: draft, after: next })
    setDraft(next)
    setShareError('')
    confirmSelection(false)
    setScreen('prepare')
  }
  const [candidate, preview] = useState<Draft>()
  const feedback = useRef<HTMLDetailsElement>(null)
  const quizButton = useRef<HTMLButtonElement>(null)
  const [mix, setMix] = useState(false)
  const [appendError, setAppendError] = useState('')
  const [shareError, setShareError] = useState('')
  const [drawFailed, rejectDraw] = useState(false)
  const [palette, setPalette] = useState<Palette>()
  const [options, configure] = useState<PlayOptions>(initialOptions)
  const [run, setRun] = useState<Session>()
  const [localOffer, offerTemporary] = useState<Session>()
  // At preparation time read the local print settings. Never change the
  // palette in the middle of a session or write a journal for a demo.
  useEffect(() => {
    if (screen !== 'prepare' || run || mode !== 'classe') return
    let stopped = false
    void readCards().then(cards => { if (!stopped) setPalette(cards) }, () => { if (!stopped) setPalette(undefined) })
    return () => { stopped = true }
  }, [screen, mode, run])
  const storageKey = checkpointKey(scope)
  const [lastGame, setLastGame] = useState(() => {
    try { return loadCheckpoint(storageKey) } catch { return null }
  })
  useEffect(() => {
    const update = (e: StorageEvent) => {
      if (e.key !== storageKey && e.key !== null) return
      try { setLastGame(loadCheckpoint(storageKey)) } catch { setLastGame(null) }
    }
    window.addEventListener('storage', update)
    return () => window.removeEventListener('storage', update)
  }, [storageKey])
  const [storageError, setStorageError] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)
  const pending = useRef(false)
  const [retry, setRetry] = useState<{ perform: () => Promise<void> }>()
  const [confirmed, confirmSelection] = useState(false)
  const body = useRef<HTMLDivElement>(null)
  const quick = chapters.find(c => c.units.some(u => u.id === 'salutations'))
  const sheets = chapters.flatMap(c => c.units.filter(u => sampleIds.has(u.id)).map(u => prepare(c, [u.id], 'fiche')))
  const themes = chapters.filter(c => c.topic !== 'reception')
  const home = () => { offerTemporary(undefined); setRun(undefined); setScreen('home') }
  const choose = (next: Draft) => {
    if (draft && next.bank && screen === 'bankModify' && draft.bank?.domain === next.bank.domain &&
      draft.bank.topic === next.bank.topic && draft.bank.listening === next.bank.listening &&
      draft.bank.activity === next.bank.activity && draft.bank.genre === next.bank.genre) {
      next = keepEdits(draft, next, 'selection')
    } else if (draft?.modified && (screen !== 'modify' || next.chapter !== draft?.chapter) &&
      !confirm('Remplacer la préparation et ses questions ajoutées ?')) return
    setDraft(next)
    setShareError('')
    rejectDraw(false)
    confirmSelection(false)
    if (next.source || next.bank || next.parts || next.questions.some(quizOnly)) setKind('quiz')
    setScreen('prepare')
  }
  async function verify(copy: Draft): Promise<boolean> {
    if (scope !== sessionKey()) throw Error()
    if (copy.compositionId && !editions(scope).some(item => item.id === copy.compositionId)) {
      setError('Ce jeu composé a été supprimé de cet appareil.')
      return false
    }
    if (copy.parts) {
      for (const part of copy.parts) if (part.parts || !canCombine(part) || !await verify(part)) return false
      return scope === sessionKey()
    }
    if (copy.bank) {
      const { selectedUnits } = await import('./programmes')
      const { access } = await import('./library')
      selectedUnits(access(), copy.bank)
      return scope === sessionKey()
    }
    if (copy.current) {
      const { accessibleWorksheet } = await import('./worksheet-access')
      const { access } = await import('./library')
      if (scope !== sessionKey() || !accessibleWorksheet(access(), copy.current)) throw Error()
      return true
    }
    if (!copy.source) {
      const available = allowed()
      if (copy.origin === 'create') {
        const match = create.find(c => c.domain === copy.chapter.domain && c.topic === copy.chapter.topic)
        if (copy.authoredId && !localGame(scope, copy.authoredId, create)) {
          setError('Ce jeu personnel a été supprimé de cet appareil.')
          return false
        }
        if (!match || (match.domain === 'logistique-pq' &&
          (!copy.chapter.context?.trim() || copy.questions.some(q => q.group !== 'mission')))) throw Error()
      } else if (!available.includes(copy.chapter)) throw Error()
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
    if (pending.current || checking) return
    pending.current = true
    setChecking(true)
    try {
      if (scope !== sessionKey()) throw Error()
      await perform()
      setRetry(undefined)
    } catch (failure) {
      if (scope === sessionKey() && failure instanceof Error && 'code' in failure && failure.code === 'network') {
        // Keep the original draw and any in-tab changes. Retrying always
        // rechecks all sources, including an already verified first part.
        setRetry({ perform })
      } else {
        setRetry(undefined)
        setError('Impossible de vérifier l’accès à cette fiche. Vérifie le compte et la connexion.')
      }
    }
    finally { pending.current = false; setChecking(false) }
  }
  const resumeLast = () => guarded(async () => {
    const data = loadCheckpoint(storageKey)
    if (!data) { setLastGame(null); return }
    if (draft?.modified && !confirm('Reprendre cette partie et remplacer la préparation modifiée de cet onglet ?')) return
    let copy: Draft
    if ('compositionId' in data.source) {
      copy = await openEdition(scope, create, data.source.compositionId)
    } else if ('authoredId' in data.source) {
      const item = localGame(scope, data.source.authoredId, create)
      if (!item) { setError('Ce jeu personnel a été supprimé de cet appareil.'); return }
      copy = item
    } else {
      const { access, currentSheet } = await import('./library')
      if ('bank' in data.source) {
        const { prepareSelection } = await import('./programmes')
        copy = await prepareSelection(access(), data.source.bank, data.supportVersion ?? 0)
      } else {
        const { copyWorksheet } = await import('./worksheet')
        const sheet = await currentSheet(data.source.source)
        if (!sheet) { setError('La fiche a changé. Rouvre sa nouvelle version depuis la bibliothèque.'); return }
        copy = copyWorksheet(access(), sheet, data.source.source.seed, !data.source.source.localDraw, data.supportVersion ?? 0)
      }
    }
    if (scope !== sessionKey()) throw Error()
    if (data.mode === 'classe') setPalette(await readCards().catch(() => undefined))
    if (scope !== sessionKey()) throw Error()
    if (data.order) {
      if (copy.chapter.domain === 'logistique-pq' || copy.chapter.context) throw Error()
      copy = { ...copy, questions: reorder(copy.questions, data.order), order: data.order }
    }
    const restored = resumeGame(data, copy.questions)
    setStorageError('')
    setLastGame(data)
    copy = { ...copy, supportVersion: data.supportVersion ?? 0 }
    setDraft(copy)
    confirmSelection(true)
    setMode(data.mode)
    setKind(data.kind)
    configure(data.options ?? initialOptions)
    setRun({ copy, options: data.options ?? initialOptions, game: start(copy.questions, data.kind, data.mode), restored, checkpoint: data })
    setScreen('prepare')
  })
  const storageFailure = (error: unknown) => {
    try { setLastGame(loadCheckpoint(storageKey)) } catch { setLastGame(null) }
    setStorageError(error instanceof ChangedCheckpoint
      ? 'La sauvegarde a changé ou a expiré. La suite de cette séance reste dans cet onglet.'
      : 'Stockage indisponible. La séance reste temporaire dans cet onglet.')
  }
  const forget = (expected: Checkpoint) => {
    try {
      replaceCheckpoint(storageKey, expected, null)
      setLastGame(null)
      setStorageError('')
    } catch (error) {
      storageFailure(error)
      setStorageError(error instanceof ChangedCheckpoint ? 'La sauvegarde a changé. Aucun effacement effectué.'
        : 'Effacement indisponible sur cet appareil.')
    }
  }
  const record = (event: Decision | 'finish' | 'restart' | 'discard') => {
    if (!run?.checkpoint || scope !== sessionKey()) return
    if (event === 'discard') { forget(run.checkpoint); return }
    try {
      const next = saveCheckpoint(storageKey, run.checkpoint, event)
      setRun({ ...run, checkpoint: next })
      setLastGame(next)
    } catch (error) { storageFailure(error); setRun({ ...run, checkpoint: undefined }) }
  }
  const saveClock = (milliseconds: number) => {
    if (!run?.checkpoint || run.checkpoint.finished || scope !== sessionKey()) return
    try {
      replaceCheckpoint(storageKey, run.checkpoint, { ...run.checkpoint, milliseconds })
    } catch (error) { storageFailure(error); setRun({ ...run, checkpoint: undefined }) }
  }
  const removed = (id: string) => {
    if (draft?.authoredId === id || draft?.compositionId === id) {
      setDraft(undefined)
      setUndo(undefined)
    }
    const source = lastGame?.source
    if (lastGame && source && (('compositionId' in source && source.compositionId === id) ||
      ('authoredId' in source && source.authoredId === id))) forget(lastGame)
  }
  const launch = (copy: Draft, instant = false, settings = instant ? initialOptions : options) => guarded(async () => {
    if ((copy.source?.issues ?? copy.issues)?.length && !confirmed) return
    if (!instant && kind === 'figaro' && copy.questions.some(quizOnly)) return
    if (!await verify(copy)) return
    const game = start(copy.questions, instant ? 'figaro' : kind, mode)
    let data: Checkpoint | undefined
    const reference = copy.source
    const source: ResumeSource | undefined = copy.compositionId ? { compositionId: copy.compositionId } :
      copy.authoredId ? { authoredId: copy.authoredId } : copy.bank ? { bank: copy.bank } : !reference ? undefined : {
      source: { id: reference.id, version: reference.version, seed: reference.seed, localDraw: true },
    }
    setStorageError('')
    if (source && !copy.current && !copy.modified && (copy.compositionId || copy.authoredId || copy.questions.every(q => q.origin))) {
      try {
        const previous = loadCheckpoint(storageKey)
        if (previous && !confirm(previous.finished ? 'Remplacer le dernier bilan enregistré sur cet appareil ?'
          : 'Remplacer la dernière partie enregistrée sur cet appareil ?')) return
        const next: Checkpoint = { ...checkpoint(source, game, settings), order: copy.order,
          supportVersion: copy.supportVersion ?? currentSupport }
        replaceCheckpoint(storageKey, previous, next)
        data = next
        setLastGame(next)
      } catch (error) {
        storageFailure(error)
        offerTemporary({ copy, game, options: settings })
        return
      }
    }
    setRun({ copy, game, options: settings, checkpoint: data })
  })
  const openShared = (copy: Draft, index: number) => guarded(async () => {
    setShareError('')
    if (!await verify(copy)) return
    const { sharedQuiz, publishedSelection } = await import('./room')
    if (sessionKey() !== scope) throw Error()
    try {
      const groups = sharedRounds(copy.questions)
      const part = groups[index]
      const round = groups.length > 1 ? 'Manche ' + (index + 1) + ' sur ' + groups.length : undefined
      const quiz = sharedQuiz(round ? scope + '/' + round : scope, copy.chapter.domain, part.questions, location.origin)
      const programme = copy.modified || copy.compositionId ? undefined : publishedSelection(copy.bank, part.questions)
      if (programme && part.questions.some(q => q.fractionFigure)) {
        // A room can lose its connection before reaching a later figure.
        const { loadFractionDrawing } = await import('../media/fraction-drawing')
        await Promise.all([import('./MediaGate'), loadFractionDrawing()])
        if (sessionKey() !== scope) throw Error()
      }
      share({ scope, session: programme ? accessSessionId(true) : null, round, quiz, programme, palette,
        localLabels: part.questions.map(q => q.unit), contrast: options.contrast, verify: () => verify(copy),
        playBoard: (seconds, disconnected) => {
          // Neither an individual batch nor a fallback from an active room
          // may overwrite a previous local journal.
          const selection = round || disconnected ? { ...copy, questions: part.questions,
            title: round ? copy.title + ' · ' + round : copy.title, modified: true } : copy
          void launch(selection, false, { ...options, seconds })
        },
      })
    } catch { setShareError('Ce support est réservé au tableau. La sélection reste inchangée.') }
  })
  const mixQuestions = (previous: Draft) => guarded(async () => {
    if (previous.chapter.domain === 'logistique-pq' || previous.chapter.context || !await verify(previous)) return
    const order = shuffledOrder(previous.questions)
    setMix(true)
    preview(arrange(previous, order))
  })
  const redraw = (previous: Draft) => guarded(async () => {
    setMix(false)
    rejectDraw(false)
    try {
      if (scope !== sessionKey()) throw Error()
      const { nextGameSeed } = await import('../game-run')
      const { access } = await import('./library')
      let draw: (seed: number) => Promise<Draft>
      const { bank, source } = previous
      if (bank) {
        const { prepareSelection } = await import('./programmes')
        draw = seed => prepareSelection(access(), { ...bank, seed })
      } else if (source?.redraw) {
        const { currentSheet } = await import('./library')
        const { copyWorksheet } = await import('./worksheet')
        const sheet = previous.current ?? await currentSheet(source)
        if (!sheet) throw Error()
        draw = async seed => ({ ...copyWorksheet(access(), sheet, seed), current: previous.current })
      } else return
      for (let i = 0; i < 4; i++) {
        if (scope !== sessionKey()) throw Error()
        const replacement = await draw(nextGameSeed(bank?.seed ?? source!.seed))
        if (scope !== sessionKey()) throw Error()
        if (sameMaterial(previous, replacement)) continue
        preview(keepEdits(previous, replacement))
        return
      }
      rejectDraw(true)
    } catch { rejectDraw(true) }
  })
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
    if (!run) body.current?.focus({ preventScroll: true })
  }, [screen, run, candidate])

  const fromLibrary = handoff && !('current' in handoff)
  const returnToSource = () => {
    const target = fromLibrary ? 'la bibliothèque' : 'la fiche'
    if (!draft?.modified || confirm('Quitter la préparation modifiée et revenir à ' + target + ' ?')) returnToWorksheet()
  }
  const back = useRef<(() => void) | null>(null)
  const declineTemporary = () => { offerTemporary(undefined); setStorageError('') }
  const cancelPreload = () => {
    // An explicit cancellation before the first turn may discard only the
    // checkpoint created for this attempt, never an older or resumed game.
    if (run?.checkpoint && !run.restored) forget(run.checkpoint)
    setRun(undefined)
  }
  const leaveRetry = () => {
    if ((run || draft?.modified) && !confirm('Quitter cette séance ? Les modifications temporaires seront perdues.')) return
    setRetry(undefined)
    setDraft(undefined)
    home()
  }
  useGameBack(screen !== 'home' || !!run || !!candidate || !!closeRoom || !!retry, () => {
    if (closeRoom) { closeRoom(); return }
    if (suspended || pending.current || checking || scope !== sessionKey()) return
    if (retry) { leaveRetry(); return }
    if (error) { setError(''); home(); setDraft(undefined); return }
    if (localOffer) { declineTemporary(); return }
    if (candidate) { preview(undefined); return }
    if (back.current) { back.current(); return }
    if (run) { cancelPreload(); return }
    if (screen === 'prepare' && (draft?.current || fromLibrary)) return returnToSource()
    if (screen === 'editor') edit(undefined)
    if (screen === 'theme') setScreen('fiche')
    else if (['modify', 'editor', 'arrange', 'bankModify', 'workshop', 'appendSheet', 'appendBank'].includes(screen)) setScreen('prepare')
    else home()
  })

  const modes = <div className="fg-tabs" role="group" aria-label="Mode">
    <button aria-pressed={mode === 'classe'} onClick={() => setMode('classe')}>En classe</button>
    <button aria-pressed={mode === 'solo'} onClick={() => setMode('solo')}>En solo</button>
  </div>

  const interrupted = retry && <section className="fg-panel">
    <h1>Connexion interrompue</h1>
    <p role="alert">Impossible de vérifier les fiches pour le moment. Garde cet onglet ouvert et reconnecte-toi.</p>
    <div className="fg-line">
      <button className="fg-primary" disabled={checking} onClick={() => guarded(retry.perform)}>
        {checking ? 'Vérification…' : 'Réessayer'}
      </button>
      <button disabled={checking} onClick={leaveRetry}>Retour à l’accueil</button>
    </div>
  </section>
  if (interrupted && !run) return interrupted
  if (checking && !run) return <p role="status">Vérification de la sélection…</p>
  if (error) return <section className="fg-panel"><p role="alert">{error}</p>
    <div className="fg-line"><button onClick={() => { setError(''); declineTemporary(); setRun(undefined); setDraft(undefined); setScreen('fiche') }}>Mes fiches</button>
      <button onClick={() => { setError(''); home(); setDraft(undefined) }}>Retour à l’accueil</button></div>
  </section>
  if (localOffer) return <section className="fg-panel">
    <h1>Jouer sans sauvegarde ?</h1>
    <p role="alert">{storageError} Cette partie sera perdue si tu fermes la page.</p>
    <div className="fg-line">
      <button className="fg-primary" onClick={() => guarded(async () => {
        if (!await verify(localOffer.copy)) return
        offerTemporary(undefined)
        setRun(localOffer)
      })}>Continuer ici</button>
      <button onClick={declineTemporary}>Retour</button>
    </div>
  </section>
  const appending = screen === 'appendBank' || screen === 'appendSheet'
  if (candidate) return <section className="fg-panel">
    <h1>{appending ? 'Aperçu du jeu composé' : mix ? 'Aperçu du nouvel ordre' : 'Aperçu du nouveau tirage'}</h1>
    {mix && <p>Les questions d’un même document restent ensemble. Les réponses et les supports sont inchangés.</p>}
    <p>{candidate.questions.length} questions · {candidate.tasks?.length ?? 0} activités guidées</p>
    {!!candidate.questions.length && <PreviewQuestions questions={candidate.questions} />}
    {candidate.tasks?.map((task, i) => <p key={i}>{task.prompt}</p>)}
    {(candidate.source?.issues ?? candidate.issues)?.map((issue, i) => <p className="fg-warn" key={i}>{issue.source} · {issue.reason}</p>)}
    {!appending && !mix && draft?.modified && <p>Le tirage remplace la sélection et les corrections de la copie. Les questions ajoutées sont conservées. Les indices et explications suivent les questions restées identiques.</p>}
    <div className="fg-line">
      <button className="fg-primary" disabled={!candidate.questions.length && !candidate.tasks?.length} onClick={() => {
        changeDraft(candidate)
        if (!mix) setKind('quiz')
        preview(undefined)
      }}>{appending ? 'Ajouter cette sélection' : mix ? 'Utiliser cet ordre' : 'Utiliser ce tirage'}</button>
      <button onClick={() => preview(undefined)}>Annuler</button>
    </div>
  </section>
  if (run) {
    const view = <PrintedCards palette={run.game.mode === 'classe' ? palette : undefined}>
      {interrupted}
      <div style={retry || checking ? { display: 'none' } : undefined} className={'fg-stack' + (run.options.contrast ? ' fg-contrast' : '')}>
      {storageError && <p role="alert" className="fg-warn">{storageError}</p>}
      <Match back={back} initial={run.game} title={run.copy.title} context={run.copy.chapter.context}
    home={home} quit={() => setRun(undefined)} checking={checking}
    options={run.options} milliseconds={run.checkpoint?.milliseconds} saveClock={saveClock}
    restored={run.restored} record={run.checkpoint ? record : undefined}
    storage={run.checkpoint ? 'Reprise sur cet appareil pendant sept jours avec le même compte.'
      : 'Cette séance reste ouverte dans cet onglet. Fermer ou actualiser la page l’efface.'}
    resume={next => guarded(async () => { if (await verify(run.copy)) next() })} />
      </div></PrintedCards>

    if (!run.game.questions.some(q => q.audio || q.images || q.choiceImages || q.fractionFigure)) return view
    return <Suspense fallback={<p role="status">Préparation des supports…</p>}>
      <MediaGate questions={run.game.questions} quit={cancelPreload}
        exclude={run.restored || run.copy.chapter.domain === 'logistique-pq' ? undefined : indices => {
          const copy = run.copy
          const questions = copy.questions.filter((_, i) => !indices.includes(i))
          if (!questions.length || scope !== sessionKey()) return
          const issue = { source: 'Support indisponible', reason: 'Questions écartées à ta demande · ' + indices.map(i => i + 1).join(', ') }
          const issues = [...(copy.source?.issues ?? copy.issues ?? []), issue]
          const source = copy.source && { ...copy.source, issues }
          setDraft({ ...copy, questions, source, issues, modified: true, order: undefined })
          setKind('quiz')
          confirmSelection(false)
          cancelPreload()
        }}>{view}</MediaGate>
    </Suspense>
  }

  const solo = mode === 'solo'
  const count = draft?.questions.length ?? 0
  const sizes = seriesRounds(draft?.questions ?? [])
  const listening = draft?.questions.some(q => q.audio)
  const delayed = draft?.questions.some(q => q.delayed)
  const missing = draft?.questions.findIndex(needsFeedback) ?? -1
  const help = draft?.questions[missing]
  const target = help && (!help.hint.trim() || revealsAnswer(help)) ? 'hint' : 'explanation'
  function editFeedback() {
    const panel = feedback.current
    if (!panel) return
    panel.open = true
    const field = panel.querySelector<HTMLInputElement>('[data-help="' + target + '-' + missing + '"]')
    field?.focus()
    field?.scrollIntoView({ block:'center' })
  }
  const issues = draft?.source?.issues ?? draft?.issues ?? []
  const pq = draft?.chapter.domain === 'logistique-pq'
  const canShare = draft && !solo && kind === 'quiz' && !listening && !delayed && !pq && !draft.questions.some(q => q.clock)
    && (draft.bank || draft.source || draft.origin === 'create')
  const batches = canShare ? sharedRounds(draft.questions) : []
  const saved = (copy: WorksheetCopy | BankCopy) => {
    if (scope !== sessionKey()) { setError('Le compte a changé.'); return }
    if (!appending || !draft) { choose(copy); return }
    setMix(false)
    setAppendError('')
    void guarded(async () => {
      if (!await verify(draft)) return
      try { preview(combine(draft, copy)) }
      catch (e) { setAppendError(e instanceof Error ? e.message : 'Cette sélection est incompatible.') }
    })
  }
  const authoring = draft?.origin === 'create'

  return <PrintedCards palette={solo ? undefined : palette}>
  <div ref={body} tabIndex={-1} className={'fg-stack' + (options.contrast ? ' fg-contrast' : '')}>
    {screen === 'home' && <>
      <div className="fg-row"><h1>Jouer en classe</h1>{modes}</div>
      <div className="fg-cards">
        <button onClick={() => setScreen('bank')}><Icon name="transcript" />
          <span>Par thème ou module<small>Choisis une partie du cours.</small></span></button>
        {(configured || sheets.length > 0) && <button onClick={() => setScreen('fiche')}><Icon name="folder" />
          <span>Utiliser une fiche<small>{configured ? 'Reprends les questions enregistrées.' : 'Essaie une fiche d’exemple.'}</small></span></button>}
        {create.length > 0 && <button onClick={() => setScreen('create')}><Icon name="plus" />
          <span>Créer un jeu<small>Écris tes propres questions.</small></span></button>}
      </div>
      {room}
      {lastGame && <div className="fg-row">
        <button onClick={resumeLast}>{lastGame.finished ? 'Revoir le dernier bilan' : 'Reprendre la dernière partie'}</button>
        <small>Sur cet appareil · sept jours maximum</small>
        <button onClick={() => { if (confirm(lastGame.finished ? 'Effacer le dernier bilan ?' : 'Effacer la dernière partie enregistrée ?')) forget(lastGame) }}>Effacer</button>
      </div>}
      {storageError && <p role="status" className="fg-warn">{storageError}</p>}
      {draft && <button onClick={() => guarded(async () => {
        if (await verify(draft)) setScreen('prepare')
      })}>Reprendre la préparation{!draft.source && !draft.parts && ' · ' + draft.title}</button>}
      {quick && <section className="fg-start">
        <Mascot />
        <div><p className="fg-label">Essai rapide · FLE A1</p>
          <h2>Figaro · Les salutations</h2>
          <p>{solo ? 'Affronte le dragon à ton rythme.' : 'Toute la classe affronte le dragon.'} Six questions, sans chrono.</p>
          <button className="fg-primary" onClick={() => launch(prepare(quick, ['salutations'], 'fiche'), true)}>Essayer Figaro</button>
        </div>
      </section>}
    </>}
    {appending && draft && <div className="fg-note">
      <p>{draft.title} · {draft.questions.length} question(s) dans le jeu.</p>
      <p>Ajoute une sélection complète. Les missions pratiques PQ se jouent séparément.</p>
      {appendError && <p role="alert">{appendError}</p>}
    </div>}
    {screen === 'appendSheet' && <><button onClick={() => setScreen('prepare')}>Retour à la préparation</button>
      <Suspense fallback={<p role="status">Ouverture de la bibliothèque…</p>}>
        <SavedCopies append select={saved} />
      </Suspense></>}
    {(screen === 'bank' || screen === 'bankModify' || screen === 'appendBank') &&
      <Suspense fallback={<p role="status">Ouverture du programme…</p>}>
        <BankPicker append={appending} previous={screen === 'bankModify' ? draft?.bank : undefined} done={saved}
          cancel={() => setScreen(screen === 'bankModify' || appending ? 'prepare' : 'home')} />
      </Suspense>}
    {screen === 'workshop' && draft && <>
      <div className="fg-row"><h1>Atelier guidé</h1><button onClick={() => setScreen('prepare')}>Retour</button></div>
      <p>Travaille avec l’enseignant. Cet atelier reste en dehors du score.</p>
      <Suspense fallback={<p role="status">Ouverture de l’atelier…</p>}>
        <Workshop tasks={draft.tasks ?? []} quit={() => setScreen('prepare')} />
      </Suspense>
    </>}
    {(screen === 'theme' || screen === 'modify') &&
      <Picker choices={themes} previous={screen === 'modify' ? draft : undefined} done={choose}
        cancel={() => setScreen(screen === 'modify' ? 'prepare' : 'home')} />}
    {(screen === 'fiche' || screen === 'create') && <>
      <div className="fg-row"><h1>{screen === 'fiche' ? 'Utiliser une fiche' : 'Créer un jeu'}</h1><button onClick={home}>Retour</button></div>
      {screen === 'fiche' && configured && <Suspense fallback={<p role="status">Ouverture de la bibliothèque…</p>}>
        <SavedCopies select={saved} create={() => setScreen('create')} />
      </Suspense>}
      {screen === 'create' && <>
        <Compositions scope={scope} removed={removed} open={id => guarded(async () => {
          const item = await openEdition(scope, create, id)
          if (scope !== sessionKey()) throw Error()
          choose(item)
        })} />
        <MyGames allowed={create} scope={scope} removed={removed} choose={copy => choose({ ...copy, modified: !copy.authoredId })} />
      </>}
      {(screen !== 'fiche' || sheets.length > 0) && <section className="fg-panel">
        {screen === 'fiche' ? <>
          <h2>Exemples</h2>
          {themes.length > 0 && <button onClick={() => setScreen('theme')}>Explorer les exemples par thème</button>}
          <p>Ces fiches d’exemple restent intactes. La partie utilise une copie temporaire.</p>
          {sheets.map(copy => <button key={copy.title} onClick={() => choose(copy)}>{copy.title} · {copy.questions.length} questions</button>)}
        </> : <>
          <button onClick={() => setScreen('bank')}>Choisir dans la banque du cours</button>
          <p>Choisis une matière pour écrire tes questions.</p>
          {create.map(c => <button key={c.domain} onClick={() =>
            choose(prepare({ ...c, context: c.domain === 'logistique-pq' ? '' : undefined, units: [] }, [], 'create'))}>
            {labels[c.domain]}{c.domain === 'logistique-pq' && ' · Mission pratique'}</button>)}
        </>}
      </section>}
    </>}
    {screen === 'arrange' && draft && <Arrange draft={draft} apply={changeDraft} cancel={() => setScreen('prepare')} />}
    {screen === 'editor' && draft && <Editor back={back} domain={draft.chapter.domain} practical={pq} editing={editing} questions={draft.questions}
      cancel={() => { edit(undefined); setScreen('prepare') }}
      save={q => {
        const next = pq ? { ...q, group: 'mission' } : q
        const questions = editing === undefined ? [...draft.questions, next] : draft.questions.map((item, i) => i === editing ? editCopy(item, next) : item)
        changeDraft({ ...draft, modified: true, order: undefined, questions })
        if (quizOnly(q)) setKind('quiz')
        edit(undefined)
      }} />}
    {screen === 'prepare' && draft && <>
      <div className="fg-row"><h1>{draft.title.trim() || labels[draft.chapter.domain] + ' · Mon jeu'}</h1>{modes}</div>
      <section className="fg-panel">
        {authoring && <label>Titre du jeu<input maxLength={100} value={draft.title}
          placeholder={labels[draft.chapter.domain] + ' · Mon jeu'}
          onChange={e => setDraft({ ...draft, title:e.target.value, modified:true })}
          onBlur={e => setDraft({ ...draft, title:e.target.value.trim() || labels[draft.chapter.domain] + ' · Mon jeu' })} /></label>}
        <div className="fg-row"><strong>{count} question{count !== 1 && 's'} · {kind === 'quiz' && !listening && options.seconds > 0 ? options.seconds + ' s par question' : 'Sans chrono'}</strong>
          {draft.bank && <button onClick={() => setScreen('bankModify')}>Modifier la sélection</button>}
          {draft.origin === 'theme' && <button onClick={() => setScreen('modify')}>Modifier la sélection</button>}
        </div>
        {draft.parts && <div className="fg-note">
          <strong>{draft.compositionId ? 'Sources du jeu composé' : 'Sources conservées dans cet onglet'}</strong>
          <ul>{draft.parts.map((part, i) => <li key={i}>{part.title} · {part.questions.length} question(s)</li>)}</ul>
          <p>Chaque source est contrôlée au lancement. Cette préparation reste sur cet appareil.</p>
        </div>}
        {canCombine(draft) && <div className="fg-line">
          <button onClick={() => { setAppendError(''); setScreen('appendBank') }}>Ajouter un thème ou module</button>
          {configured && <button onClick={() => { setAppendError(''); setScreen('appendSheet') }}>Ajouter une fiche</button>}
        </div>}
        {(draft.current || fromLibrary) && <button onClick={returnToSource}>
          {fromLibrary ? 'Retour à la bibliothèque' : 'Retour à la fiche'}
        </button>}
        {draft.source && <>
          <p>Copie de la fiche · L’original reste inchangé.</p>
        </>}
        {undo?.after === draft && <button onClick={() => {
          setDraft(undo.before)
          if (undo.before.questions.some(quizOnly)) setKind('quiz')
          setUndo(undefined)
          setShareError('')
          confirmSelection(false)
        }}>Annuler la modification</button>}
        {(draft.source?.redraw || draft.bank && !pq) && <button disabled={checking} onClick={() => redraw(draft)}>
          Nouveau tirage <small>Voir les nouvelles questions avant de remplacer la série.</small></button>}
        {!pq && !draft.chapter.context && canShuffle(draft.questions) &&
          <button disabled={checking} onClick={() => mixQuestions(draft)}>Mélanger l’ordre</button>}
        {drawFailed && <p role="alert">Nouveau tirage indisponible. Ta préparation est conservée.</p>}
        {draft.tasks && draft.tasks.length > 0 &&
          <button onClick={() => guarded(async () => { if (await verify(draft)) setScreen('workshop') })}>Atelier guidé · {draft.tasks.length} activité{draft.tasks.length > 1 ? 's' : ''}</button>}
        {issues.length > 0 && <div className="fg-warn">
            <details><summary>À travailler à part · {issues.length}</summary>
              <ul>{issues.map((issue, i) => <li key={i}>{issue.source} · {issue.reason}</li>)}</ul>
            </details>
            {count > 0 ? <label className="fg-unit"><input type="checkbox" checked={confirmed}
              onChange={e => confirmSelection(e.target.checked)} /> Jouer seulement les questions compatibles</label>
              : <p>{draft.tasks?.length ? 'Consulte les activités disponibles dans l’atelier guidé.' : 'Aucune question jouable. Reviens aux fiches pour en choisir une autre.'}</p>}
          </div>}
        {authoring && pq ? <>
          <label>Situation de travail<textarea rows={4} maxLength={800} value={draft.chapter.context ?? ''}
            onChange={e => setDraft({ ...draft, modified: true, chapter: { ...draft.chapter, context: e.target.value } })} /></label>
          <p>Décris un cas fictif et son lieu de travail. Ajoute les décisions dans l’ordre des gestes, sans nom d’élève ni sujet d’examen.</p>
        </> : draft.chapter.context && <p className="fg-note">{draft.chapter.context}</p>}
        {draft.chapter.domain === 'logistique-pq' && <p>Mission pratique entière. La réussite du jeu ne valide pas les gestes en atelier.</p>}
        {draft.origin === 'fiche' && draft.ids.includes('salutations') && <details className="fg-warn">
          <summary>Voir le dialogue · À travailler à part</summary>
          <p>Vous arrivez en cours. Saluez votre professeur, puis présentez un ami à la classe. Jouez les deux rôles.</p>
        </details>}
        {count > 0 && <details><summary>Voir les questions</summary>
          {!pq && !draft.chapter.context && canShuffle(draft.questions) &&
            <button onClick={() => setScreen('arrange')}>Organiser les questions</button>}
          <PreviewQuestions questions={draft.questions}
            edit={(pq || draft.chapter.context) && !authoring ? undefined : i => { edit(i); setScreen('editor') }}
            remove={i => changeDraft({ ...draft, modified: true, order: undefined, questions: draft.questions.filter((_, j) => i !== j) })} />
        </details>}
        {!draft.chapter.context && !pq && <button disabled={authoring && count >= 100} onClick={() => setScreen('editor')}>+ Ajouter une question</button>}
        {authoring && pq && <button disabled={!draft.chapter.context?.trim() || count >= 6} onClick={() => setScreen('editor')}>
          + Ajouter une décision ({count} / 6)</button>}
        {authoring && count > 0 && (!pq || !!draft.chapter.context?.trim()) && <SaveGame allowed={create} scope={scope}
          questions={draft.questions} chapter={draft.chapter} title={draft.title} rename={(title, authoredId) => setDraft({ ...draft, title, authoredId, modified: false, order: undefined })} />}
        {canSaveComposition(draft) && <SaveComposition scope={scope} allowed={create} draft={draft}
          saved={(title, compositionId) => setDraft(current => current === draft
            ? { ...current, title, compositionId, modified: false, order: undefined } : current)} />}
      </section>
      {count > 0 && <><h2>Comment jouer ?</h2>
      {listening && <p className="fg-note">Les questions d’écoute se jouent en quiz. La correction arrive après la dernière question du document.</p>}
      {delayed && <p className="fg-note">Les réponses de cet exercice sont liées. Joue au tableau ou en solo. La correction attend la dernière question du groupe.</p>}
      {!listening && !delayed && (draft.source || draft.bank || draft.parts || missing >= 0 || authoring) && count > 0 && <div className="fg-note">
        {help && <>
          <p role="status">{revealsAnswer(help)
            ? 'L’indice de la question ' + (missing + 1) + ' donne la réponse.'
            : 'Il manque ' + (target === 'hint' ? 'un indice' : 'une explication') + ' pour la question ' + (missing + 1) + '.'}</p>
          <div className="fg-line">
            <button onClick={editFeedback}>{target === 'explanation' ? 'Ajouter une explication'
              : revealsAnswer(help) ? 'Modifier l’indice' : 'Ajouter un indice'}</button>
            <button onClick={() => { setKind('quiz'); quizButton.current?.focus() }}>Jouer en quiz</button>
          </div>
        </>}
        <details ref={feedback}><summary>Compléter les questions pour Figaro</summary>
          {draft.questions.map((q, i) => <div key={i} className="fg-panel">
            <strong>{i + 1}. {q.prompt}</strong>
            {(['hint', 'explanation'] as const).map(field => <label key={field}>
              {field === 'hint' ? 'Indice' : 'Explication'} {i + 1}
              <input value={q[field]} data-help={field + '-' + i} aria-invalid={field === 'hint' && revealsAnswer(q) || undefined}
                maxLength={q.unit === 'Questions ajoutées' ? field === 'hint' ? 180 : 240 : 350} onChange={e => setDraft({ ...draft, modified: true, questions: draft.questions.map((item, j) =>
                i === j ? editCopy(item, { ...item, [field]: e.target.value }) : item) })} />
            </label>)}
          </div>)}
        </details>
      </div>}
      {!sizes.length && <p className="fg-note">Les documents liés doivent rester entiers. Choisis le quiz ou modifie la sélection.</p>}
      <div className="fg-cards">
        <button ref={quizButton} aria-pressed={kind === 'quiz'} onClick={() => setKind('quiz')}><Icon name="card" />
          <span>Quiz<small>{solo ? 'Une réponse par question.' : 'Révèle la réponse au tableau.'}</small></span></button>
        <button disabled={listening || delayed || !sizes.length || missing >= 0} aria-pressed={kind === 'figaro'} onClick={() => setKind('figaro')}><Icon name="mascot" />
          <span>Figaro<small>{solo ? 'Défie le dragon.' : 'Unissez vos forces contre le dragon.'}</small></span></button>
      </div>
      <details>
        <summary>Options du jeu</summary>
        <label className="fg-unit"><input type="checkbox" checked={!!options.contrast}
          onChange={e => configure({ ...options, contrast: e.target.checked })} /> Renforcer le contraste</label>
        {!solo && <CardSettings set={setPalette} count={Math.max(...draft.questions.map(q => q.choices.length))} />}
        {(listening || draft.questions.some(q => q.images || q.choiceImages || q.fractionFigure)) &&
          <p>Les supports du quiz sont chargés avant la première question. Garde cet onglet ouvert pour continuer sans connexion.</p>}
        {[draft, ...draft.parts ?? []].some(part => part.source && !part.current) &&
          <p>Après une pause, reconnecte-toi pour vérifier l’accès aux fiches enregistrées.</p>}
        {listening ? <p>Les écoutes se jouent sans chrono, dans l’ordre du document.</p> :
        kind === 'figaro' ? <div className="fg-line">
          <Mascot hero={options.mascot} />
          <label>Ta mascotte<select value={options.mascot} onChange={e => configure({ ...options, mascot: e.target.value as MascotKind })}>
            {MASCOTS.filter(m => m.id !== 'dragon').map(m =>
              <option key={m.id} value={m.id}>{m.id === 'owl' ? 'Chouette dorée' : m.label}</option>)}
          </select></label>
        </div> : <>
          <label>Temps par question<select value={options.seconds} onChange={e => configure({ ...options, seconds: Number(e.target.value) })}>
            {secondsOptions.map(n => <option key={n} value={n}>{n ? n + ' secondes' : 'Sans chrono'}</option>)}
          </select></label>
          {solo && <label className="fg-unit"><input type="checkbox" checked={options.automatic}
            onChange={e => configure({ ...options, automatic: e.target.checked })} /> Passer à la suite après 6 secondes de correction</label>}
        </>}
      </details>
      {canShare && <section className="fg-stack">
        {!batches.length && <p>Un document dépasse la limite du partage. La série entière reste disponible au tableau.</p>}
        {batches.length > 1 && <>
          <h3>Sur les téléphones ou en défi local</h3>
          <p>Choisis une manche de 100 questions et 16 types au maximum. Reviens ici pour la suivante.
            Chaque manche a son propre bilan. Le tableau conserve la série complète.</p>
        </>}
        {batches.map(({ first, questions }, i) => <button key={first}
          disabled={checking || Boolean(issues.length && !confirmed)} onClick={() => openShared(draft, i)}>
          {batches.length === 1 ? 'Sur les téléphones ou en défi local' : <>
            Manche {i + 1} · {questions.length} question{questions.length > 1 ? 's' : ''}
            <small>Du numéro {first} au numéro {first + questions.length - 1}</small>
          </>}
        </button>)}
        {shareError && <p role="alert">{shareError}</p>}
      </section>}
      <div className="fg-row">
        <button onClick={home}>Retour</button>
        <span>{kind === 'figaro' && (count < 3 ? 'Entraînement sans combat' : 'Manches · ' + sizes.join(' + '))}</span>
        <button className="fg-primary" disabled={!count || (pq && !draft.chapter.context?.trim()) || checking || Boolean(issues.length && !confirmed) || (kind === 'figaro' && (listening || delayed || !sizes.length || missing >= 0))} onClick={() => launch(draft)}>
          {kind === 'quiz' ? 'Lancer le quiz' : count < 3 ? 'Commencer l’entraînement' : 'Lancer Figaro'}
        </button>
      </div></>}
      {!count && <button onClick={home}>Retour</button>}
    </>}
    <footer className="fg-row">
      {!solo && <div className="fg-line"><a href="/interactif/rejoindre" target="_blank" rel="noreferrer">Rejoindre avec un code</a>
        <a href="/interactif/cartes" target="_blank" rel="noreferrer">Imprimer les cartes</a></div>}
      <small>{draft && (draft.source || draft.bank || draft.authoredId || draft.compositionId) && !draft.current && !draft.modified
        ? 'Reprise locale de la partie pendant sept jours' : 'Essais et modifications temporaires'}</small>
    </footer>
  </div></PrintedCards>
}
