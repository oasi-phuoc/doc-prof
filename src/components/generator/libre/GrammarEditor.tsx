import { QuestionPicker } from '@/fle/comprehension/QuestionList'
import { readingQuestion } from '@/fle/comprehension/resources'
import { ActivityInstruction, ActivityQuestions, UnlockedQuestionsRefresh } from '../ActivityQuestions'
import { isGrammarSnapshot } from '@/grammaire/curriculum/validation'
import type { GrammarChoice, GrammarQuestion, GrammarSnapshot, GrammarUnit } from '@/grammaire/curriculum/types'
import type { ChangeEvent, ReactNode } from 'react'
import { GrammarStructuralFields, type GrammarField } from './GrammarStructuralFields'
import { grammarBankFor } from '@/grammaire/curriculum/registry'
import { withGrammarQuestions } from '@/grammaire/curriculum/generate'
import { createGrammarQuestion } from '@/grammaire/curriculum/questions'

type ChangeQuestion = (question: GrammarQuestion, review?: boolean) => GrammarSnapshot
const choiceKey = (value: string) => value.normalize('NFC').trim().replace(/\s+/g, ' ')

function changeChoice(question: GrammarQuestion, changed: GrammarChoice): GrammarQuestion {
  if (question.unit.kind !== 'completion') return question
  const old = question.unit.options.find(({ id }) => id === changed.id)
  if (!old) return question
  const update = (choices: GrammarChoice[]) => choices.map((choice) => choice.id === changed.id ? changed : choice)
  const answers = question.unit.answers.map((answer) => choiceKey(answer) === choiceKey(old.text) ? changed.text : answer)
  return {
    ...question,
    unit: { ...question.unit, options: update(question.unit.options), answers },
    ...(question.options ? { options: update(question.options) } : {}),
  }
}

export type GrammarEditorProps = {
  selection: GrammarSnapshot
  fle?: boolean
  onChange: (selection: GrammarSnapshot) => void
  activityId: string
  fields: Record<string, string>
  writeField: (id: string, value: string | null) => void
  onRegenerate?: (id?: string) => void
  maxQuestions?: number
}

export function GrammarEditor({ fle, selection, onChange, activityId, fields, writeField, onRegenerate, maxQuestions }: GrammarEditorProps) {
  const pending = selection.libreCorrectionsPending ?? []
  const locked = selection.libreLockedQuestionIds ?? []
  const sourceUnits = grammarBankFor(selection.activityId, selection.level, selection.bankRevision)?.units ?? []
  const readingDocuments = selection.presentation === 'document-set' ? sourceUnits.filter((unit) => unit.kind === 'reading') : []
  const productionSubjects = sourceUnits.filter((unit): unit is Extract<GrammarUnit, { kind: 'form' | 'production' }> => {
    if (unit.kind === 'form') return selection.presentation === 'open-written'
    return unit.kind === 'production' && selection.presentation === (unit.mode === 'written' ? 'open-written' : 'open-oral')
  })
  const selectableSupports = readingDocuments.length > 0 ? readingDocuments : productionSubjects
  const supportLabel = readingDocuments.length > 0 ? 'Textes de la banque' : 'Sujets de la banque'
  const chosenDocuments = new Map(selection.questions.map((question) => [question.id, question]))
  const questions = selection.questions
  function changeQuestions(next: GrammarQuestion[]) {
    const updated = withGrammarQuestions(selection, next)
    if (isGrammarSnapshot(updated)) onChange(updated)
  }
  function field(question: GrammarQuestion, name: string, value: string, candidate: (value: string, change: ChangeQuestion) => GrammarSnapshot,
    options?: { multiline?: boolean; error?: string }): ReactNode {
    const id = `${activityId}:${question.id}:${name}`
    const raw = fields[id]
    function change(replacement: GrammarQuestion, review = false): GrammarSnapshot {
      return {
        ...selection, editedInLibre: true,
        libreCorrectionsPending: review && !pending.includes(question.id) ? [...pending, question.id] : pending,
        questions: selection.questions.map((current) => current.id === question.id ? replacement : current),
      }
    }
    function apply(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
      const text = event.target.value
      const next = candidate(text, change)
      if (isGrammarSnapshot(next)) {
        writeField(id, null)
        onChange(next)
      } else {
        writeField(id, text)
      }
    }
    const props = { className: options?.multiline ? 'libre-line-input is-textarea' : 'libre-line-input',
      value: raw ?? value, 'aria-label': name,
      'aria-invalid': raw !== undefined, 'data-applied-value': value, onChange: apply }
    return (
      <label className="libre-field is-line" key={name}>
        <span>{name}</span>
        {options?.multiline ? <textarea {...props} rows={3} /> : <input {...props} type="text" />}
        {raw !== undefined && <span className="libre-field-error" role="alert">
          {options?.error ?? 'La dernière valeur valide reste affichée. Vérifiez le contenu de ce champ.'}
        </span>}
      </label>
    )
  }

  return (
    <div className="quad-libre-block">
      <div className="activity-content-heading">
        <b>Questions</b>
        {onRegenerate && locked.length < selection.questions.length && <UnlockedQuestionsRefresh onClick={() => onRegenerate()} label="Régénérer les unités déverrouillées" />}
      </div>
      <ActivityInstruction><label className="libre-field is-line">
        <span>Consigne de l’activité</span>
        <input className="libre-line-input" value={fields[`${activityId}:instruction`] ?? selection.instruction}
          aria-invalid={fields[`${activityId}:instruction`] !== undefined} data-applied-value={selection.instruction}
          onChange={(event) => {
            const instruction = event.target.value
            writeField(`${activityId}:instruction`, instruction.trim() ? null : instruction)
            if (instruction.trim()) onChange({ ...selection, editedInLibre: true, instruction })
          }} />
        {fields[`${activityId}:instruction`] !== undefined &&
          <span className="libre-field-error" role="alert">Saisissez une consigne.</span>}
      </label></ActivityInstruction>
      {selectableSupports.length > 1 && <details className="libre-theory-block">
        <summary>{supportLabel}</summary>
        <ul className="tcf-bank-question-list" aria-label={supportLabel}>
          {selectableSupports.map((document) => {
            const chosen = chosenDocuments.has(document.id)
            return <li key={document.id}>
              <label className="tcf-bank-question-toggle">
                <input type="checkbox" checked={chosen}
                  disabled={chosen ? locked.includes(document.id) || selection.questions.length === 1
                    : selection.questions.length >= (document.kind === 'reading' ? 20 : 50)}
                  onChange={() => {
                    const next = chosen ? selection.questions.filter(({ id }) => id !== document.id)
                      : [...selection.questions, createGrammarQuestion(document, selection.presentation, selection.seed)]
                    onChange(withGrammarQuestions(selection, next))
                  }} />
                <span>{(document.kind === 'reading' ? `${document.genre} · ${document.text}` : document.task).trim().replace(/\s+/g, ' ').slice(0, 120)}</span>
              </label>
            </li>
          })}
        </ul>
      </details>}
      {fle && selection.questions.map((question, index) => {
        const unit = question.unit
        const bank = readingDocuments.find(doc => doc.id === unit.id)
        if (unit.kind !== 'reading' || !bank || bank.questions.some(child => child.writingTask)) return null
        const current = new Map(unit.questions.map(child => [child.id, child]))
        const children = bank.questions.map(child => current.get(child.id) ?? child)
        const key = selection.activityId + ':' + unit.id
        const ids = unit.questions.map(child => children.findIndex(row => row.id === child.id))
        const edits = Object.fromEntries(children.flatMap((child,i) => {
          const edit = question.readingEdits?.[child.id]
          return edit ? [[i, edit]] : []
        }))
        return <QuestionPicker key={key} title={selection.questions.length > 1 ? 'Texte ' + (index + 1) : 'Questions de lecture'}
          pool={{key, questions:children.map(child => readingQuestion(child,unit.text))}}
          value={{key,ids,edits}} change={next => {
            const rows = next.ids.map(i => children[i]!)
            const readingOptions = Object.fromEntries(rows.flatMap(row => row.response === 'choice'
              ? [[row.id, question.readingOptions?.[row.id] ?? row.options!]] : []))
            const readingEdits = Object.fromEntries(Object.entries(next.edits ?? {}).map(([i, edit]) => [children[Number(i)]!.id, edit]))
            changeQuestions(questions.with(index, {...question, readingOptions, readingEdits, unit:{...unit, questions:rows}}))
          }}/>
      })}
      <ActivityQuestions items={selection.questions} className="libre-item-list"
        question={({ id, unit, ...question }, index) => ({
          id,
          locked: locked.includes(id),
          toggleLock: () => onChange({ ...selection, editedInLibre: true,
            libreLockedQuestionIds: locked.includes(id) ? locked.filter((key) => key !== id) : [...locked, id],
          }),
          actions: {
            previous: index > 0 ? () => changeQuestions(questions.with(index, questions[index - 1]!).with(index - 1, questions[index]!)) : undefined,
            next: index < questions.length - 1 ? () => changeQuestions(questions.with(index, questions[index + 1]!).with(index + 1, questions[index]!)) : undefined,
            duplicate: unit.kind !== 'reading' && unit.kind !== 'scenario' && questions.length < Math.min(maxQuestions ?? 50, 50) ? () => {
              const copyId = crypto.randomUUID()
              changeQuestions(questions.toSpliced(index + 1, 0, { ...question, id: copyId, unit: { ...unit, id: copyId } }))
            } : undefined,
            remove: !locked.includes(id) && questions.length > 1 ? () => changeQuestions(questions.toSpliced(index, 1)) : undefined,
          },
        })}>
        {(question, index) => {
          const unit = question.unit
          const protectedUnit = locked.includes(question.id)
          const originalDocument = readingDocuments.find(({ id }) => id === unit.id)
          const separateReading = fle && originalDocument && !originalDocument.questions.some(child => child.writingTask)
          const edit: GrammarField = (name, value, update, options) => field(question, name, value,
            (text, change) => change(update(text), options?.review), options)
          const correct = unit.kind === 'completion'
            ? unit.options.find(({ text }) => unit.answers.some((answer) => choiceKey(text) === choiceKey(answer)))
            : undefined
          return (
            <li key={question.id} className="libre-item-card">
              <b>
                {index + 1}. {unit.prompt.replace(/\s+/g, ' ').slice(0, 70)}
                {pending.includes(question.id) && ' · À vérifier'}
                {protectedUnit && ' · Verrouillée'}
              </b>
              <div className="libre-item-body" role="group" aria-label={`Question ${index + 1}`}>
                {(unit.kind === 'completion' || unit.kind === 'personal-gap') && edit('Phrase avec une lacune (___)', unit.prompt,
                  (prompt) => ({ ...question, unit: { ...unit, prompt } }), { review: true, error: 'La phrase doit contenir exactement une lacune (___).' })}
                {unit.kind === 'completion' && question.presentation === 'choice' && <>
                  {question.options?.map((choice, position) => field(question, `Choix ${position + 1}`, choice.text,
                    (text, change) => change(changeChoice(question, { ...choice, text }))))}
                  <label className="libre-field is-line">
                    <span>Bonne réponse</span>
                    <select className="libre-line-input" value={correct?.id ?? ''} onChange={(event) => {
                      const answer = unit.options.find(({ id }) => id === event.target.value)
                      if (!answer) return
                      const questions = selection.questions.map((current) => current.id === question.id
                        ? { ...question, unit: { ...unit, answers: [answer.text] } } : current)
                      onChange({ ...selection, editedInLibre: true, questions })
                    }}>
                      {question.options?.map(({ id, text }) => <option key={id} value={id}>{text}</option>)}
                    </select>
                  </label>
                </>}
                {unit.kind === 'completion' && question.presentation === 'gap' && correct &&
                  field(question, 'Réponse attendue', correct.text, (text, change) => change(changeChoice(question, { ...correct, text })))}
                {unit.kind === 'personal-gap' && <>
                  {field(question, 'Information', unit.information, (information, change) => change({ ...question, unit: { ...unit, information } }, true))}
                  {field(question, 'Consigne', unit.task, (task, change) => change({ ...question, unit: { ...unit, task } }, true))}
                  {edit('Exemple de réponse', unit.answers[0] ?? '', (answer) =>
                    ({ ...question, unit: { ...unit, answers: [answer, ...unit.answers.slice(1)] } }))}
                </>}
                {!separateReading && unit.kind === 'reading' && originalDocument && originalDocument.questions.length > 1 &&
                  <details className="libre-theory-block">
                    <summary>Questions du texte</summary>
                    <ul className="tcf-bank-question-list" aria-label="Questions du texte">
                      {originalDocument.questions.map((source) => {
                        const chosen = unit.questions.some(({ id }) => id === source.id)
                        return <li key={source.id}>
                          <label className="tcf-bank-question-toggle">
                            <input type="checkbox" checked={chosen} disabled={chosen && unit.questions.length === 1}
                              onChange={() => {
                                const children = new Map(unit.questions.map((child) => [child.id, child]))
                                if (chosen) children.delete(source.id)
                                else children.set(source.id, source)
                                const questions = originalDocument.questions.flatMap(({ id }) => {
                                  const child = children.get(id)
                                  children.delete(id)
                                  return child ?? []
                                }).concat([...children.values()])
                                const options = { ...question.readingOptions }
                                if (chosen) delete options[source.id]
                                else {
                                  const original = createGrammarQuestion(originalDocument, selection.presentation, selection.seed)
                                  const shuffledChoices = original.readingOptions?.[source.id]
                                  if (shuffledChoices) options[source.id] = shuffledChoices
                                }
                                const next = { ...question, unit: { ...unit, questions }, readingOptions: options }
                                onChange(withGrammarQuestions(selection, selection.questions.map((current) =>
                                  current.id === question.id ? next : current)))
                              }} />
                            <span>{source.prompt}</span>
                          </label>
                        </li>
                      })}
                    </ul>
                  </details>}
                <GrammarStructuralFields separateReading={separateReading} question={question} edit={edit} />
                {field(question, 'Explication du corrigé', unit.explanation, (explanation, change) => change({ ...question, unit: { ...unit, explanation } }))}
                {pending.includes(question.id) && (
                  <div className="libre-unit-actions">
                    <span>Corrigé à vérifier</span>
                    <button type="button" className="button" onClick={() => onChange({ ...selection,
                      libreCorrectionsPending: pending.filter((id) => id !== question.id),
                    })}>Corrigé vérifié</button>
                  </div>
                )}
                <div className="libre-unit-actions">
                  {onRegenerate && <button type="button" className="button secondary small" disabled={protectedUnit}
                    onClick={() => onRegenerate(question.id)}>Régénérer cette unité</button>}
                </div>
              </div>
            </li>
          )
        }}
      </ActivityQuestions>
    </div>
  )
}
