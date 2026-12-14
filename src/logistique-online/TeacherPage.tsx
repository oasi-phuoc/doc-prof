import { useEffect, useState, type FormEvent } from 'react'
import { Header } from '@/components/generator/Header'
import { CatalogPageTools } from '@/components/generator/CatalogNavigation'
import { listFiches, request } from '@/fiches/api'
import type { SavedFiche } from '@/fiches/recipe'
import { LOGISTIQUE_EVALUATION_DOMAIN } from '@/logistique/domains'
import { labelsForAttempt, onlineLogistiquePath, type OnlineMarkingQuestion, type StaffAttempt, type StaffEvaluation } from './model'
import { QuestionContent, showAnswer } from './Question'
import './online.css'

type Detail = { questions: OnlineMarkingQuestion[]; attempts: StaffAttempt[] }
type OnlineDraft = { sourceId: string; title: string; questions: OnlineMarkingQuestion[] }
const base = `${onlineLogistiquePath}/evaluations`

export default function TeacherPage({ onOpenGenerator, onLogout }: { onOpenGenerator: () => void; onLogout: () => void }) {
  const [evaluations, setEvaluations] = useState<StaffEvaluation[]>([])
  const [fiches, setFiches] = useState<SavedFiche[]>([])
  const [sourceId, setSourceId] = useState('')
  const [half, setHalf] = useState<'left' | 'right'>('left')
  const [draft, setDraft] = useState<OnlineDraft | null>(null)
  const [selected, setSelected] = useState<string | null>(null)
  const [detail, setDetail] = useState<Detail | null>(null)
  const [reviewing, setReviewing] = useState<StaffAttempt | null>(null)
  const [busy, setBusy] = useState(true)
  const [access, setAccess] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const readList = async () => (await request(base) as { evaluations: StaffEvaluation[] }).evaluations
  useEffect(() => {
    let current = true
    void readList().then(async list => {
      if (!current) return
      setEvaluations(list); setAccess(true)
      const saved = await listFiches()
      if (current) setFiches(saved.filter(fiche => !fiche.readOnly && fiche.recipe.evalMode && fiche.domains.includes(LOGISTIQUE_EVALUATION_DOMAIN)))
    }).catch(caught => { if (current) setError(caught.message) }).finally(() => { if (current) setBusy(false) })
    return () => { current = false }
  }, [])

  const act = async (work: () => Promise<void>) => {
    setBusy(true); setError(''); setMessage('')
    try { await work() }
    catch (caught) { setError(caught instanceof Error ? caught.message : 'La demande n’a pas abouti.') }
    finally { setBusy(false) }
  }
  const open = async (id: string) => {
    const data = await request(`${base}/${id}`) as Detail
    setSelected(id); setDetail(data); setReviewing(null)
  }
  const preview = () => act(async () => {
    const fiche = fiches.find(entry => entry.id === sourceId)
    if (!fiche) return
    const { prepareOnlineEvaluation } = await import('./prepare')
    const questions = await prepareOnlineEvaluation(fiche, half)
    setDraft({ sourceId, title: fiche.name, questions })
  })
  const validate = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!reviewing || !detail || !selected) return
    const data = new FormData(event.currentTarget)
    const marks = detail.questions.map((_, index) => Number(data.get(`mark-${index}`)))
    const notes = detail.questions.map((_, index) => String(data.get(`note-${index}`) ?? ''))
    const comment = String(data.get('comment') ?? '')
    void act(async () => {
      await request(`${base}/${selected}/${reviewing.studentId}/valider`, {
        method: 'POST', body: JSON.stringify({ marks, notes, comment }),
      })
      await open(selected)
      setMessage('Copie validée. L’élève peut maintenant consulter ses points et le corrigé.')
    })
  }

  return <div><Header onCreate={onOpenGenerator} rightSlot={<CatalogPageTools onLogout={onLogout} />} />
    <main className="online-main">
      <h1>Évaluations Logistique en ligne</h1>
      {busy && <p role="status">Chargement…</p>}
      {message && <p role="status">{message}</p>}
      {error && <p className="access-error" role="alert">{error}</p>}
      {access && <>
        <section className="online-panel">
          <h2>Publier une fiche d’évaluation</h2>
          <p>Enregistrez la fiche dans le domaine « Logistique Évaluation ». Les élèves voient l’évaluation dès sa publication.</p>
          <div className="online-actions">
            <label className="access-field">Fiche enregistrée<select value={sourceId} onChange={event => { setSourceId(event.target.value); setHalf('left'); setDraft(null) }} disabled={busy}>
              <option value="">Choisissez une fiche</option>
              {fiches.filter(fiche => !evaluations.some(evaluation => evaluation.sourceId === fiche.id)).map(fiche => <option key={fiche.id} value={fiche.id}>{fiche.name}</option>)}
            </select></label>
            {fiches.find(fiche => fiche.id === sourceId)?.recipe.sheetFormat === 'a5-double-landscape' &&
              <label className="access-field">Version du double A5<select value={half} onChange={event => { setHalf(event.target.value === 'right' ? 'right' : 'left'); setDraft(null) }}>
                <option value="left">Gauche</option><option value="right">Droite</option>
              </select></label>}
            <button className="button" type="button" disabled={busy || !sourceId} onClick={() => void preview()}>Préparer la publication</button>
          </div>
          {draft && <form onSubmit={event => {
            event.preventDefault()
            void act(async () => {
              await request(base, { method: 'POST', body: JSON.stringify(draft) })
              setDraft(null); setSourceId(''); setEvaluations(await readList()); setMessage('L’évaluation est disponible pour les élèves.')
            })
          }}>
            <label className="access-field">Titre pour les élèves<input value={draft.title} onChange={event => setDraft({ ...draft, title: event.target.value })} maxLength={180} required /></label>
            <details><summary>Vérifier les {draft.questions.length} questions</summary>
              {draft.questions.map((question, index) => <section key={index} className="online-panel"><h3>Question {index + 1} · {question.points} pt</h3>
                <QuestionContent question={question} />
                {question.options && <ul>{question.options.map(option => <li key={option}>{option}</li>)}</ul>}
                <p className="online-text"><strong>Corrigé</strong><br />{question.correction}</p>
              </section>)}
            </details>
            <button className="button" disabled={busy}>Publier pour les élèves</button>
          </form>}
        </section>
        <h2>Évaluations publiées</h2>
        {!evaluations.length && <p>Aucune évaluation publiée.</p>}
        {evaluations.map(evaluation => <section className="online-panel" key={evaluation.id}>
          <div className="online-header"><div><h3>{evaluation.title}</h3><p>{evaluation.published ? 'Disponible' : 'Fermée aux nouveaux passages'}</p></div>
            <div className="online-actions">
              <button className="button" type="button" disabled={busy} onClick={() => void act(() => open(evaluation.id))}>{selected === evaluation.id ? 'Actualiser les copies' : 'Voir les copies'}</button>
              <button className="button" type="button" disabled={busy} onClick={() => void act(async () => {
                await request(`${base}/${evaluation.id}`, { method: 'PUT', body: JSON.stringify({ published: !evaluation.published }) })
                setEvaluations(await readList())
              })}>{evaluation.published ? 'Fermer aux nouveaux passages' : 'Rendre disponible'}</button>
            </div>
          </div>
          {selected === evaluation.id && detail && <>
            {!detail.attempts.length && <p>Aucun élève n’a encore commencé.</p>}
            <ul className="online-students">{detail.attempts.map(copy => <li key={copy.studentId} className="online-header">
              <span>{copy.givenName} {copy.familyName} ({copy.username}) · {labelsForAttempt[copy.status]}</span>
              {copy.status === 'locked' && <button className="button" type="button" disabled={busy} onClick={() => void act(async () => {
                await request(`${base}/${selected}/${copy.studentId}/debloquer`, { method: 'POST' })
                await open(evaluation.id); setMessage(`L’évaluation est débloquée pour ${copy.givenName}.`)
              })}>Débloquer</button>}
              {(copy.status === 'submitted' || copy.status === 'validated') && <button className="button" type="button" disabled={busy} onClick={() => setReviewing(copy)}>{copy.status === 'validated' ? 'Voir la correction' : 'Corriger'}</button>}
            </li>)}</ul>
            {reviewing && <form onSubmit={validate} key={reviewing.studentId}>
              <h3>Copie de {reviewing.givenName} {reviewing.familyName}</h3>
              {detail.questions.map((question, index) => <section className="online-panel" key={index}>
                <h4>Question {index + 1}</h4><QuestionContent question={question} />
                <p className="online-text"><strong>Réponse</strong><br />{showAnswer(reviewing.answers[index])}</p>
                <p className="online-text"><strong>Corrigé</strong><br />{question.correction}</p>
                <label className="access-field">Points sur {question.points}<input name={`mark-${index}`} type="number" min={0} max={question.points} step="0.01" required readOnly={Boolean(reviewing.review)} defaultValue={reviewing.review?.marks[index] ?? ''} /></label>
                <label className="access-field">Remarque<textarea name={`note-${index}`} maxLength={1500} readOnly={Boolean(reviewing.review)} defaultValue={reviewing.review?.notes[index]} /></label>
              </section>)}
              <label className="access-field">Commentaire général<textarea name="comment" maxLength={4000} readOnly={Boolean(reviewing.review)} defaultValue={reviewing.review?.comment} /></label>
              {reviewing.review ? <p><strong>Note {reviewing.review.grade} / 6</strong></p> : <p>La note sur 6 sera calculée à partir des points.</p>}
              <div className="online-actions">
                {!reviewing.review && <button className="button" disabled={busy}>Valider et publier le corrigé</button>}
                <button className="button" type="button" onClick={() => setReviewing(null)}>Fermer la copie</button>
              </div>
            </form>}
          </>}
        </section>)}
      </>}
    </main>
  </div>
}
