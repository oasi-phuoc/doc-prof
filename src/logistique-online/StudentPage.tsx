import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react'
import { clearAccessAccount } from '@/access'
import { logoutPersonal } from '@/fiches/session'
import { labelsForAttempt, maxOnlineAnswer, type OnlineEvaluation, type OnlineMarkingQuestion, type OnlineQuestion, type OnlineReview } from './model'
import { QuestionContent, showAnswer } from './Question'
import { readStudentToken, storeStudentToken, studentRequest } from './student-api'
import './online.css'

type Paper = { title: string; questions: OnlineQuestion[]; answers: string[]; sequence: number; key: string }
type ActivePaper = Paper & { id: string }
type ReviewedPaper = { title: string; questions: OnlineMarkingQuestion[]; answers: string[]; review: OnlineReview }
const selectionSeparator = '\u001f'

export default function StudentPage() {
  const [connected, setConnected] = useState(() => Boolean(readStudentToken()))
  const [evaluations, setEvaluations] = useState<OnlineEvaluation[]>([])
  const [paper, setPaper] = useState<ActivePaper | null>(null)
  const [reviewed, setReviewed] = useState<ReviewedPaper | null>(null)
  const [answers, setAnswers] = useState<string[]>([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [confirmSubmit, setConfirmSubmit] = useState(false)
  const active = useRef<ActivePaper | null>(null)
  const saveTimer = useRef<number | undefined>(undefined)

  const showError = useCallback((caught: unknown) => {
    setError(caught instanceof Error ? caught.message : 'La connexion a été interrompue.')
    if (!readStudentToken()) setConnected(false)
  }, [])
  const load = useCallback(async () => {
    const data = await studentRequest<{ evaluations: OnlineEvaluation[] }>('/espace')
    setEvaluations(data.evaluations)
  }, [])
  useEffect(() => {
    if (connected) void load().catch(showError)
  }, [connected, load, showError])

  function closePaper() {
    active.current = null
    window.clearTimeout(saveTimer.current)
    setPaper(null)
    setConfirmSubmit(false)
  }

  const lock = useCallback(() => {
    const current = active.current
    if (!current) return
    closePaper()
    setMessage('L’évaluation est bloquée. Demandez à votre enseignant de la débloquer.')
    const snapshot = { key: current.key, sequence: current.sequence, answers: current.answers }
    const body = new TextEncoder().encode(JSON.stringify(snapshot)).length <= 55_000 ? snapshot : { key: current.key }
    void studentRequest(`/espace/${current.id}/bloquer`, body, true).then(load).catch(showError)
  }, [load, showError])

  const save = useCallback(() => {
    const current = active.current
    if (!current) return
    void studentRequest(`/espace/${current.id}/enregistrer`, {
      key: current.key, sequence: current.sequence, answers: current.answers,
    }).catch(caught => {
      // Ignore a response from a window that already closed or another attempt that subsequently opened.
      if (active.current?.key !== current.key) return
      lock()
      showError(caught)
    })
  }, [lock, showError])

  useEffect(() => {
    if (!paper) return
    const visibility = () => { if (document.hidden) lock() }
    window.addEventListener('blur', lock)
    window.addEventListener('pagehide', lock)
    window.addEventListener('popstate', lock)
    document.addEventListener('visibilitychange', visibility)
    const heartbeat = window.setInterval(save, 6000)
    if (document.hidden || !document.hasFocus()) lock()
    return () => {
      window.clearInterval(heartbeat)
      window.removeEventListener('blur', lock)
      window.removeEventListener('pagehide', lock)
      window.removeEventListener('popstate', lock)
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [paper, lock, save])

  const act = async (task: () => Promise<void>) => {
    setBusy(true); setError(''); setMessage('')
    try { await task() }
    catch (caught) { showError(caught) }
    finally { setBusy(false) }
  }
  const login = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    void act(async () => {
      const { token } = await studentRequest<{ token: string }>('/connexion', Object.fromEntries(fields))
      if (!/^cfs_[a-f0-9]{64}$/.test(token)) throw Error('La session reçue est invalide.')
      logoutPersonal(); clearAccessAccount(); storeStudentToken(token)
      setConnected(true)
    })
  }
  const start = (id: string) => act(async () => {
    const data = await studentRequest<Paper>(`/espace/${id}/demarrer`, {})
    const snapshot = data.questions.map((_, index) => data.answers[index] ?? '')
    const current = { ...data, id, answers: snapshot }
    active.current = current
    setAnswers(snapshot)
    setPaper(current)
  })
  const change = (index: number, value: string) => {
    const current = active.current
    if (!current) return
    const next = current.answers.map((answer, i) => i === index ? value : answer)
    active.current = { ...current, sequence: current.sequence + 1, answers: next }
    setAnswers(next)
    window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(save, 400)
  }
  const submit = () => act(async () => {
    const current = active.current
    if (!current) return
    await studentRequest(`/espace/${current.id}/rendre`, { key: current.key, sequence: current.sequence, answers: current.answers })
    closePaper()
    setMessage('Votre évaluation est rendue. Le corrigé sera disponible après validation.')
    await load()
  })

  const logout = async () => {
    try { await studentRequest('/deconnexion', {}) }
    finally { storeStudentToken(null); setConnected(false); setReviewed(null); setEvaluations([]) }
  }

  return <main className="online-main">
    <header className="online-header"><h1>Mes évaluations de logistique</h1>
      {connected && !paper && <button className="button" type="button" onClick={() => void act(logout)} disabled={busy}>Se déconnecter</button>}
    </header>
    {error && <p className="access-error" role="alert">{error}</p>}
    {message && <p role="status">{message}</p>}
    {!connected ? <form className="access-card" onSubmit={login} aria-label="Connexion élève">
      <h2>Connexion élève</h2><p>Utilisez les identifiants donnés par votre enseignant.</p>
      <label className="access-field">Identifiant élève<input name="username" autoComplete="username" required maxLength={40} /></label>
      <label className="access-field">Mot de passe<input type="password" name="password" autoComplete="current-password" required maxLength={128} /></label>
      <button className="button" disabled={busy}>Se connecter</button>
      <a className="text-link" href="/acces">Connexion enseignant</a>
    </form> : paper ? <>
      <div className="online-header"><h2>{paper.title}</h2><button className="button" type="button" onClick={lock}>Quitter l’évaluation</button></div>
      <p>Gardez cette fenêtre ouverte. Si vous la quittez, demandez à votre enseignant de débloquer l’évaluation.</p>
      {paper.questions.map((question, index) => <section className="online-panel" key={index} aria-labelledby={`online-question-${index}`}>
        <h3 id={`online-question-${index}`}>Question {index + 1} · {question.points} pt</h3>
        <QuestionContent question={question} />
        {question.options ? <fieldset disabled={busy}><legend>{question.multiple ? 'Cochez les réponses.' : 'Cochez une réponse.'}</legend>
          {question.options.map(option => <label className="online-option" key={option}>
            <input name={`answer-${index}`} type={question.multiple ? 'checkbox' : 'radio'}
              checked={question.multiple ? answers[index].split(selectionSeparator).includes(option) : answers[index] === option}
              onChange={event => change(index, question.multiple ? question.options!.filter(item => item === option ? event.target.checked : answers[index].split(selectionSeparator).includes(item)).join(selectionSeparator) : option)} />{option}
          </label>)}
        </fieldset> : <label className="access-field">Votre réponse<textarea value={answers[index] ?? ''} maxLength={maxOnlineAnswer} onChange={event => change(index, event.target.value)} rows={3} disabled={busy} /></label>}
      </section>)}
      {confirmSubmit ? <div className="online-panel"><p>Après l’envoi, vous ne pourrez plus changer vos réponses.</p><div className="online-actions">
        <button className="button" type="button" disabled={busy} onClick={() => void submit()}>Confirmer l’envoi</button>
        <button className="button" type="button" disabled={busy} onClick={() => setConfirmSubmit(false)}>Revenir aux réponses</button>
      </div></div> : <button className="button" type="button" onClick={() => setConfirmSubmit(true)}>Rendre mon évaluation</button>}
    </> : reviewed ? <>
      <button className="button" type="button" onClick={() => setReviewed(null)}>Retour à la liste</button>
      <h2>{reviewed.title}</h2>
      <p><strong>Résultat {reviewed.review.marks.reduce((total, mark) => total + mark, 0).toLocaleString('fr-CH')} / {reviewed.questions.reduce((total, item) => total + item.points, 0).toLocaleString('fr-CH')} points</strong></p>
      {reviewed.review.grade && <p><strong>Note {reviewed.review.grade}</strong></p>}
      {reviewed.review.comment && <p className="online-text">{reviewed.review.comment}</p>}
      {reviewed.questions.map((question, index) => <section className="online-panel" key={index}>
        <h3>Question {index + 1} · {reviewed.review.marks[index]} / {question.points} pt</h3>
        <QuestionContent question={question} />
        <p className="online-text"><strong>Votre réponse</strong><br />{showAnswer(reviewed.answers[index])}</p>
        <p className="online-text"><strong>Corrigé</strong><br />{question.correction}</p>
        {reviewed.review.notes[index] && <p className="online-text"><strong>Remarque</strong><br />{reviewed.review.notes[index]}</p>}
      </section>)}
    </> : <>
      <div className="online-header"><h2>Évaluations</h2><button className="button" type="button" disabled={busy} onClick={() => void act(load)}>Actualiser la liste</button></div>
      <p>Vous pouvez faire chaque évaluation une seule fois. Gardez la fenêtre ouverte pendant le test.</p>
      {!evaluations.length && <p>Aucune évaluation à afficher.</p>}
      {evaluations.map(item => <section className="online-panel online-header" key={item.id}>
        <div><h3>{item.title}</h3><p>{item.status ? labelsForAttempt[item.status] : 'Disponible'}</p>{item.status === 'locked' && <p>Demandez à votre enseignant de débloquer le test.</p>}
          {item.status === 'active' && <p>Une fenêtre est déjà ouverte. Si vous l’avez fermée, actualisez la liste après 30 secondes.</p>}</div>
        {(!item.status || item.status === 'ready') && <button className="button" type="button" disabled={busy} onClick={() => void start(item.id)}>{item.status ? 'Reprendre' : 'Commencer'}</button>}
        {item.status === 'validated' && <button className="button" type="button" disabled={busy} onClick={() => void act(async () => setReviewed(await studentRequest<ReviewedPaper>(`/espace/${item.id}`)))}>Voir mon corrigé</button>}
      </section>)}
    </>}
  </main>
}
