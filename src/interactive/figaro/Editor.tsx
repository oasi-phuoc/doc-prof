import { useEffect, useId, useImperativeHandle, useState, useRef, type Ref } from 'react'
import { questionIssue, revealsAnswer, type Question, type QuestionIssue } from './catalog'
import { Attachments, Picture } from './Attachments'
import { PictureField } from './PictureField'
import type { Subject } from './policy'
import { Choices } from './Match'

export function Editor({ back, domain, questions, cancel, save, practical = false, editing }: {
  back: Ref<() => void>; domain: Subject; practical?: boolean; editing?: number; questions: Question[]; cancel: () => void; save: (q: Question) => void
}) {
  const [q, set] = useState<Question>(editing === undefined ? { unit: 'Questions ajoutées', prompt: '', correct: -1,
    choices: ['', '', '', ''], hint: '', explanation: '' } : questions[editing])
  const original = editing === undefined ? undefined : questions[editing]
  const copied = !!original && (original.unit !== 'Questions ajoutées' || !!original.origin)
  const [error, warn] = useState<QuestionIssue>()
  const feedbackId = useId()
  const form = useRef<HTMLFormElement>(null)
  useEffect(() => {
    if (error) form.current?.querySelector<HTMLInputElement>('input[aria-invalid=true]')?.focus()
  }, [error])
  const invalid = (field: QuestionIssue['field']) => error?.field === field
    ? { 'aria-invalid': true, 'aria-describedby': feedbackId } : undefined
  const feedback = (field: QuestionIssue['field']) => error?.field === field &&
    <p id={feedbackId} role="alert" className="fg-warn">{error.message}</p>
  const [preview, show] = useState(false)
  const previewButton = useRef<HTMLButtonElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const last = useRef(false)
  useImperativeHandle(back, () => () => preview ? show(false) : cancel())
  useEffect(() => {
    if (preview) title.current?.focus()
    else if (last.current) previewButton.current?.focus()
    last.current = preview
  }, [preview])
  function submit(accept: boolean) {
    // Two figures or two source documents can legitimately have the same prompt.
    const compare = copied && original?.prompt === q.prompt ? [] : questions.filter((_, i) => i !== editing)
    const problem = questionIssue(q, compare, practical)
    if (problem) warn(problem)
    else if (revealsAnswer(q)) warn({ field:'hint', message:'Donne un indice sans recopier la réponse.' })
    else {
      warn(undefined)
      if (accept) save(q)
      else show(true)
    }
  }
  if (preview) return <>
    <h1 ref={title} tabIndex={-1}>Aperçu élève</h1>
    <section className="fg-panel">
      {q.context && <p className="fg-document">{q.context}</p>}
      <h2>{q.prompt}</h2><Attachments q={q} /><Choices q={q} /><button onClick={() => show(false)}>Retour à la question</button>
    </section>
  </>
  const n = q.choices.length
  return <>
    <h1>{practical ? 'Décision ' + ((editing ?? questions.length) + 1) : copied ? 'Corriger la copie' : 'Écrire une question'}</h1>
    {copied && <>
      <p>Seule la copie de cet onglet change. Vérifie que la bonne réponse, l’indice et l’explication correspondent au support.</p>
      {q.context && <p className="fg-document">{q.context}</p>}
      {q.audio && <p>Le document sonore et le nombre d’écoutes restent inchangés.</p>}
      <Attachments q={q} />
    </>}
    {practical && <p>Demande une décision concrète. Justifie la bonne réponse à partir d’un fait, d’un document ou d’une consigne de travail.</p>}
    <form ref={form} className="fg-panel" onChange={() => warn(undefined)} onSubmit={e => { e.preventDefault(); submit(true) }}>
      <label>Question<input {...invalid('prompt')} maxLength={260} value={q.prompt} onChange={e => set({ ...q, prompt: e.target.value })} /></label>
      {feedback('prompt')}
      {!copied && <PictureField domain={domain} value={q.images?.[0]} change={src => set(previous => ({
        ...previous, images: src ? [src] : undefined,
      }))} />}
      <strong>Coche la bonne réponse.</strong>
      {feedback('answer')}
      {q.choices.map((c, i) => <div key={i}>
        <div className="fg-line">
        <input {...invalid(q.choiceImages?.[i] && error?.field === i ? i : 'answer')}
          type="radio" name="answer" aria-label={'Réponse ' + (i + 1)} checked={q.correct === i}
          onChange={() => set({ ...q, correct: i })} />
        {q.choiceImages?.[i] ? <Picture src={q.choiceImages[i]} alt={'Proposition ' + (i + 1)} /> :
          <input {...invalid(i)} aria-label={'Proposition ' + (i + 1)} maxLength={140} value={c}
            onChange={e => set({ ...q, choices: q.choices.map((v, j) => i === j ? e.target.value : v) })} />}
        </div>
        {feedback(i)}
      </div>)}
      {!copied && <div className="fg-line">
        <button type="button" disabled={n >= 6} onClick={() => set({ ...q, choices: [...q.choices, ''] })}>Ajouter un choix</button>
        <button type="button" disabled={n <= 2} onClick={() => set({ ...q, correct: q.correct === n - 1 ? -1 : q.correct,
          choices: q.choices.slice(0, -1) })}>Retirer le dernier choix</button>
      </div>}
      {!practical && <p>Pour jouer à Figaro, ajoute aussi un indice et une explication. Ces deux champs sont facultatifs pour le quiz.</p>}
      <label>Indice<input {...invalid('hint')} maxLength={180} value={q.hint} onChange={e => set({ ...q, hint: e.target.value })} /></label>
      {feedback('hint')}
      <label>Explication<input {...invalid('explanation')} maxLength={240} value={q.explanation} onChange={e => set({ ...q, explanation: e.target.value })} /></label>
      {feedback('explanation')}
      <div className="fg-line">
        <button type="button" onClick={cancel}>Annuler</button>
        <button ref={previewButton} type="button" onClick={() => submit(false)}>Aperçu élève</button>
        <button type="submit" className="fg-primary">{editing === undefined ? 'Ajouter' : 'Valider la modification'}</button>
      </div>
    </form>
  </>
}
