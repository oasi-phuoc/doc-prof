import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { editedQuestion, type Question, type QuestionEdit } from './questions'

export function QuestionEditor({ target, number, original, edit, save, close }: {
  target: HTMLDivElement
  number: number
  original: Question
  edit?: QuestionEdit
  save: (edit?: QuestionEdit) => void
  close: () => void
}) {
  const initial = editedQuestion(original, edit)
  const [prompt, setPrompt] = useState(initial.prompt)
  const [answer, setAnswer] = useState(initial.answer)
  const input = useRef<HTMLTextAreaElement>(null)
  const patch: QuestionEdit = {}
  if (prompt.trim() !== original.prompt) patch.prompt = prompt.trim()
  if (answer.trim() !== original.answer) patch.answer = answer.trim()
  const changed = Object.keys(patch).length > 0
  const losesImages = original.images && !editedQuestion(original, patch).images
  useLayoutEffect(() => {
    input.current?.focus({ preventScroll: true })
    const frame = requestAnimationFrame(() => input.current?.scrollIntoView({ block: 'nearest' }))
    return () => cancelAnimationFrame(frame)
  }, [])
  return createPortal(
    <form className="fq-editor" aria-label={'Modifier la question '+number}
      onKeyDown={event => {
        if (event.key === 'Escape') { event.preventDefault(); close() }
      }}
      onSubmit={event => {
        event.preventDefault()
        if (prompt.trim() && answer.trim()) save(changed ? patch : undefined)
      }}>
      <h4>Question {number}</h4>
      <label>Énoncé de la question
        <textarea ref={input} required rows={3} value={prompt} onChange={e=>setPrompt(e.target.value)}/>
      </label>
      <label>Réponse attendue
        <textarea required rows={2} value={answer} onChange={e=>setAnswer(e.target.value)}/>
      </label>
      {losesImages && <p>Cette réponse n’a pas d’image associée. Le QCM sera proposé en texte.</p>}
      <div className="fq-editor-actions">
        <button type="submit" className="button primary" disabled={!prompt.trim() || !answer.trim()}>Enregistrer</button>
        <button type="button" className="button secondary" onClick={close}>Annuler</button>
      </div>
      {edit && <button type="button" className="fq-reset" onClick={()=>save()}>Rétablir la question et la réponse d’origine</button>}
    </form>,
    target,
  )
}
