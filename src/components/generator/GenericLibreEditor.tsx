import { NumberEntry } from '@/components/generator/NumberEntry'
import { ActivityInstruction, ActivityQuestions, UnlockedQuestionsRefresh } from './ActivityQuestions'
import { Fragment, useState } from 'react'
import type { MathItem } from '@/math/types'
import { assignLogistiqueReplacement, logistiqueQuestionModule, newLogistiqueQuestion, reviewableLogistiqueAnswer, type LogistiqueQuestionFormat } from '@/logistique/libre'
import { logistiqueBloomLevels, logistiqueDifficultyLabels, logistiqueQuestionMinutes, type LogistiqueAssessment } from '@/logistique/evaluation'
import { logistiqueCasePoints } from '@/logistique/tables'
import { logistiqueVisualAnswers } from '@/logistique/visual-exercises'
import type { LogistiqueType } from '@/logistique/catalog'
import { LogistiqueImageFields, type LogistiquePhotoChoice } from './LogistiqueImageFields'
import { logistiqueQuestionImages } from '@/logistique/question-images'
import { LogistiqueGapEditor } from './LogistiqueGapEditor'
import { LogistiqueTableEditor } from './LogistiqueTableEditor'
import { LogistiqueResponseEditor } from './LogistiqueResponseEditor'
import { LogistiqueQuestionFormat as QuestionFormatButton } from './LogistiqueQuestionFormat'
import { LogistiqueMatchingEditor } from './LogistiqueMatchingEditor'
import { LogistiqueVisualEditor } from './LogistiqueVisualEditor'
import { SelectBox } from './SelectBox'
import { SantePracticeFields, santePracticeAnswer } from './libre/SantePracticeFields'
import { AudioField, ImageField, TextField as ContentField } from '@/tcf/fields'

/**
 * Éditeur libre générique : consigne + énoncé / réponse / choix pour chaque item.
 * Sert de secours pour tous les domaines sans éditeur spécialisé.
 */
export function GenericLibreEditor({
  instruction,
  items,
  editableCalculation,
  logistique,
  logistiqueReplacements,
  logistiquePhotos,
  onChangeInstruction,
  onChangeItems,
  direct = false,
  fields,
  writeField,
  onRegenerate,
  logistiqueEditView,
  maxQuestions,
}: {
  instruction: string
  items: MathItem[]
  editableCalculation?: boolean
  logistique?: {
    kind: LogistiqueType['kind']
    diploma: LogistiqueType['diploma']
    revision?: string
    wording?: 'falc' | 'normal'
    evaluation: boolean
    story?: boolean
    remainingSlots?: Readonly<Record<string, number>>
    defaultModule: string
    modules: readonly { code: string; label: string }[]
    original: (item: MathItem) => MathItem | undefined
  }
  logistiqueReplacements?: (item: MathItem, existing: readonly MathItem[]) => MathItem[]
  logistiquePhotos?: { defaultModule: string; byModule: ReadonlyMap<string, readonly LogistiquePhotoChoice[]> }
  onChangeInstruction: (value: string) => void
  onChangeItems: (items: MathItem[]) => void
  direct?: boolean
  fields?: Record<string, string>
  writeField?: (id: string, value: string | null) => void
  onRegenerate?: (itemId?: string) => void
  logistiqueEditView?: { questionId?: string }
  maxQuestions?: number
}) {
  const [localModule, setLocalModule] = useState(logistique?.defaultModule)
  const [localFormat, setLocalFormat] = useState<LogistiqueQuestionFormat>('open')
  const [replacement, setReplacement] = useState<{ slot: string; choice?: string }>()
  const questionFormat = logistique?.kind === 'verification' || localFormat === 'qcm' && logistique?.kind === 'situation'
    ? localFormat : 'open'
  const canAddToModule = (code: string) => !logistique?.remainingSlots || (logistique.remainingSlots[code] ?? 0) > 0
  const addableModules = logistique?.modules.filter(({ code }) => canAddToModule(code))
  const module = addableModules?.some(({ code }) => code === localModule)
    ? localModule : addableModules?.[0]?.code

  const patchItem = (index: number, patch: Partial<MathItem>) => {
    const item = items[index]!
    onChangeItems(items.with(index, {
      ...item, ...patch,
      ...(logistique && patch.libreLocked === undefined ? { logistiqueRetained: true } : {}),
    }))
  }

  function moveItem(index: number, offset: number) {
    const next = [...items]
    const [item] = next.splice(index, 1)
    next.splice(index + offset, 0, item!)
    onChangeItems(next)
  }

  function duplicateItem(item: MathItem, index: number) {
    const assessment = item.logistiqueAssessment
    const copy = {
      ...item,
      libreId: `${logistique ? 'log-question-' : ''}${crypto.randomUUID()}`,
      libreLocked: undefined,
      ...(logistique && {
        logistiqueRetained: true,
        logistiqueAssessment: assessment?.pointsLocked ? { ...assessment, pointsLocked: undefined } : assessment,
      }),
    }
    onChangeItems(items.toSpliced(index + 1, 0, copy))
  }

  function removeItem(item: MathItem, index: number) {
    if (logistique && !window.confirm('Supprimer cette question de la fiche ?')) return
    item.options?.forEach((_, position) => writeField?.(`${item.libreId}:choix:${position}`, null))
    onChangeItems(items.toSpliced(index, 1))
  }

  function changeChoices(index: number, options: string[], edited?: { previous: string; next: string }) {
    const item = items[index]!
    const replace = (answer: string) => edited?.previous && edited.previous === answer ? edited.next : answer
    const choice = item.logistiqueChoice
    if (choice?.kind === 'multiple') {
      const correct = choice.correct.map(replace).filter((text) => text && options.includes(text))
      patchItem(index, { options, answer: correct.join('\n'), logistiqueChoice: { ...choice, correct }, libreCorrectionPending: true })
      return
    }
    const answer = replace(item.answer)
    patchItem(index, { options, answer: options.includes(answer) ? answer : '', libreCorrectionPending: true })
  }

  function patchAssessment(index: number, patch: Partial<LogistiqueAssessment>) {
    patchItem(index, { logistiqueAssessment: { ...items[index]!.logistiqueAssessment, ...patch } })
  }

  return (
    <div className={logistiqueEditView ? 'generic-libre-editor logistique-composition-detail' : 'quad-libre-block generic-libre-editor'}>
      {!logistiqueEditView && <>
      <div className="activity-content-heading">
        <b>Questions</b>
        {onRegenerate && items.some(({ libreLocked }) => !libreLocked) &&
          <UnlockedQuestionsRefresh onClick={() => onRegenerate()} />}
      </div>
      {!direct && <p className="type-hint muted">
        Chaque question a son énoncé, puis la réponse du corrigé.
      </p>}
      <ActivityInstruction><label className="libre-field is-line">
        <span>Consigne</span>
        <textarea
          className="libre-line-input is-textarea"
          aria-label="Consigne"
          rows={2}
          value={instruction}
          onChange={(event) => onChangeInstruction(event.target.value)}
        />
      </label></ActivityInstruction>
      </>}
      {(!logistiqueEditView || logistiqueEditView.questionId) && <ActivityQuestions items={items} className="libre-item-list" numbered={!logistiqueEditView}
        question={(item, index) => ({
          id: item.libreId,
          locked: item.libreLocked,
          toggleLock: () => patchItem(index, { libreLocked: !item.libreLocked }),
          actions: {
            previous: index > 0 ? () => moveItem(index, -1) : undefined,
            next: index < items.length - 1 ? () => moveItem(index, 1) : undefined,
            // Le nombre de questions tirables dans la banque ne limite pas une question rédigée ici.
            duplicate: (item.logistiqueLocalModule || maxQuestions === undefined || items.length < maxQuestions) &&
              (!logistique || addableModules?.some(({ code }) => code === logistiqueQuestionModule(item, logistique.defaultModule)))
              ? () => duplicateItem(item, index) : undefined,
            remove: !item.libreLocked && (logistique || items.length > 1) ? () => removeItem(item, index) : undefined,
          },
        })}>
        {(item, index) => {
          if (logistiqueEditView && item.libreId !== logistiqueEditView.questionId) return null
          const multiline = Boolean(logistique) || item.calcAnswer != null || (item.prompt?.includes('\n') ?? false)
          const TextField = multiline ? 'textarea' : 'input'
          const choice = item.logistiqueChoice
          const response = item.logistiqueResponseLines
          const casePoints = logistiqueCasePoints(item.logistiqueTable)
          const modulePhotos = logistiquePhotos?.byModule.get(item.logistiqueSource?.module ?? item.logistiqueLocalModule ?? logistiquePhotos.defaultModule) ?? []
          const choosing = replacement && item.libreId === replacement.slot && !item.libreLocked && logistiqueReplacements
          const candidates = choosing ? logistiqueReplacements(item, items) : []
          const selected = candidates.find((candidate) => candidate.logistiqueSource!.id === replacement?.choice)
          return (
          <li key={item.libreId ?? index} className="libre-item-card is-libre-row">
            <span className="libre-item-num is-accent">{index + 1}.</span>
            <div className="libre-item-body">
              {logistique && !logistiqueEditView && <small className="muted">
                Module {item.logistiqueSource?.module ?? item.logistiqueLocalModule ?? logistique.defaultModule}
                {item.logistiqueSource ? ' · Banque' : ' · Question locale'}
              </small>}
              {logistique?.kind === 'verification' && !logistiqueEditView && <div className="logistique-composition-actions">
                <QuestionFormatButton item={item} number={index + 1} items={items} diploma={logistique.diploma}
                  revision={logistique.revision} wording={logistique.wording} onChange={next => {
                    item.options?.forEach((_, position) => writeField?.(`${item.libreId}:choix:${position}`, null))
                    onChangeItems(items.with(index, next))
                    setReplacement(undefined)
                  }} />
              </div>}
              {item.aliciaVoca ? <>
                <ContentField label="Mot" value={item.aliciaVoca.noun}
                  onChange={(noun) => patchItem(index, { aliciaVoca: { ...item.aliciaVoca!, noun } })} />
                <SelectBox label="Article" value={item.aliciaVoca.article} onChange={(value) =>
                  patchItem(index, { aliciaVoca: { ...item.aliciaVoca!, article: value === 'une' ? 'une' : 'un' } })}>
                  <option value="un">Un</option><option value="une">Une</option>
                </SelectBox>
                <ImageField durable label="Illustration" value={item.aliciaVoca.image}
                  onChange={(image) => patchItem(index, { aliciaVoca: { ...item.aliciaVoca!, image } })} />
              </> : item.vocabEntries ? item.vocabEntries.map((word, position) => <fieldset className="libre-theory-block" key={word.id}>
                <legend>Mot {position + 1}</legend>
                <ContentField label="Mot ou expression" value={word.label}
                  onChange={(label) => patchItem(index, { vocabEntries: item.vocabEntries!.with(position, { ...word, label }) })} />
                <ImageField durable removable label="Image" value={word.imageSrc ?? ''}
                  onChange={(imageSrc) => patchItem(index, { vocabEntries: item.vocabEntries!.with(position, { ...word, imageSrc: imageSrc || undefined }) })} />
                <AudioField label="Prononciation" value={word.audioSrc ?? ''}
                  onChange={(audioSrc) => patchItem(index, { vocabEntries: item.vocabEntries!.with(position, { ...word, audioSrc: audioSrc || undefined }) })} />
              </fieldset>) : item.santePractice ? (
                <SantePracticeFields task={item.santePractice}
                  onChange={(santePractice) => patchItem(index, { santePractice, answer: santePracticeAnswer(santePractice) })} />
              ) : item.logistiqueGaps ? (
                <LogistiqueGapEditor prompt={item.prompt ?? ''} gaps={item.logistiqueGaps}
                  onChange={(patch) => patchItem(index, patch)} />
              ) : <div className="libre-pair">
                <label className="libre-field is-line">
                  <span>Énoncé</span>
                  <TextField
                    className={multiline ? 'libre-line-input is-textarea' : 'libre-line-input'}
                    {...(multiline ? { rows: 3, 'aria-label': 'Énoncé' } : { type: 'text' })}
                    value={item.prompt ?? item.left ?? ''}
                    onChange={(event) =>
                      patchItem(index, {
                        prompt: event.target.value,
                        ...(direct ? { libreCorrectionPending: true } : {}),
                        ...(item.left != null ? { left: event.target.value } : {}),
                      })
                    }
                  />
                </label>
                {!(direct && item.layout === 'select') && item.logistiqueResponseLines?.kind !== 'numbered' &&
                  !item.logistiqueTable?.questions && !item.logistiqueMatching && !item.logistiqueVisualExercise ? <label className="libre-field is-line">
                  <span>Réponse</span>
                  <TextField
                    className={multiline ? 'libre-line-input is-textarea' : 'libre-line-input'}
                    {...(multiline ? { rows: 2, 'aria-label': 'Réponse' } : { type: 'text' })}
                    value={item.answer ?? ''}
                    onChange={(event) => {
                      const answer = event.target.value
                      patchItem(index, {
                        answer,
                        ...(item.responseAnswer != null ? { responseAnswer: answer } : {}),
                      })
                    }}
                  />
                </label> : null}
              </div>}
              {response && <LogistiqueResponseEditor response={response}
                onChange={(logistiqueResponseLines) => patchItem(index, {
                  logistiqueResponseLines,
                  ...(logistiqueResponseLines.kind === 'numbered' && response.kind === 'numbered' &&
                      logistiqueResponseLines.answers !== response.answers && {
                    answer: logistiqueResponseLines.answers.map((text, i) =>
                      logistiqueResponseLines.markers ? `${logistiqueResponseLines.markers[i]}. ${text}` : text).join('\n'),
                    libreCorrectionPending: true,
                  }),
                })} />}
              {item.logistiqueTable && <LogistiqueTableEditor table={item.logistiqueTable} photos={modulePhotos}
                onChange={(logistiqueTable) => !item.libreLocked && patchItem(index, { logistiqueTable, libreCorrectionPending: true,
                  ...(logistiqueTable.questions ? { answer: logistiqueTable.questions.map(({ answer }) => answer).join('\n') } : {}),
                  ...(casePoints !== undefined ? { points: logistiqueCasePoints(logistiqueTable) } : {}),
                })} />}
              {(editableCalculation || direct && item.calcAnswer != null) && (
                <label className="libre-field is-line">
                  <span>Calcul du corrigé</span>
                  <textarea className="libre-line-input is-textarea" rows={2}
                    value={item.calcAnswer ?? ''}
                    onChange={(event) => patchItem(index, {
                      calcAnswer: event.target.value, ...(logistique ? { libreCorrectionPending: true } : {}),
                    })} />
                </label>
              )}
              {item.logistiqueMatching && item.vocabPairs && item.options && <LogistiqueMatchingEditor
                pairs={item.vocabPairs} definitions={item.options} onChange={(patch) => patchItem(index, patch)} />}
              {item.logistiqueVisualExercise && <LogistiqueVisualEditor exercise={item.logistiqueVisualExercise}
                library={modulePhotos} onChange={(logistiqueVisualExercise) => patchItem(index, {
                  logistiqueVisualExercise, answer: logistiqueVisualAnswers(logistiqueVisualExercise), libreCorrectionPending: true,
                })} />}
              {!item.logistiqueMatching && item.options && item.options.length > 0 ? (
                <div className="libre-options">
                  <b>Choix</b>
                  {choice?.kind !== 'true-false' && item.options.map((opt, oi) => {
                    const id = `${item.libreId}:choix:${oi}`
                    const invalid = fields?.[id]
                    return <Fragment key={oi}>
                      <label className="libre-field is-line">
                        <span>{`Choix ${String.fromCharCode(65 + oi)}`}</span>
                        <input
                          className="libre-line-input"
                          type="text"
                          value={invalid ?? opt}
                          aria-invalid={invalid !== undefined}
                          data-applied-value={direct ? opt : undefined}
                          onChange={(event) => {
                            const options = [...(item.options ?? [])]
                            const text = event.target.value
                            if (direct && item.libreId && (!text.trim() || options.some((option, i) => i !== oi && option.trim() === text.trim()))) {
                              writeField?.(id, text)
                              return
                            }
                            options[oi] = text
                            writeField?.(id, null)
                            if (logistique) changeChoices(index, options, { previous: opt, next: text })
                            else patchItem(index, { options, ...(direct && item.answer === opt ? { answer: text } : {}) })
                          }}
                        />
                        {invalid !== undefined && <span role="alert" className="libre-field-error">Saisissez un choix distinct et non vide.</span>}
                      </label>
                      {logistique && item.layout === 'select' && item.options!.length > 2 &&
                        <button type="button" className="button small secondary" aria-label={`Retirer le choix ${oi + 1} de la question ${index + 1}`}
                          onClick={() => {
                            item.options!.forEach((_, position) => writeField?.(`${item.libreId}:choix:${position}`, null))
                            changeChoices(index, item.options!.filter((_, position) => position !== oi))
                          }}>Retirer ce choix</button>}
                      {choice?.kind === 'multiple' && <label>
                        <input type="checkbox" disabled={!opt.trim()} checked={choice.correct.includes(opt)}
                          onChange={(event) => {
                            const correct = event.target.checked ? [...choice.correct, opt] : choice.correct.filter((value) => value !== opt)
                            patchItem(index, { logistiqueChoice: { ...choice, correct }, answer: correct.join('\n'), libreCorrectionPending: true })
                          }} />
                        {`Le choix ${String.fromCharCode(65 + oi)} est correct`}
                      </label>}
                    </Fragment>
                  })}
                  {logistique && item.layout === 'select' && choice?.kind !== 'true-false' && item.options.length < 12 &&
                    <button type="button" className="button small secondary"
                      onClick={() => changeChoices(index, [...item.options!, ''])}>Ajouter un choix</button>}
                  {direct && item.layout === 'select' && choice?.kind !== 'multiple' ? (
                    <label className="libre-field is-line">
                      <span>Bonne réponse</span>
                      <select className="libre-line-input" value={item.answer}
                        onChange={(event) => patchItem(index, { answer: event.target.value,
                          ...(choice ? { libreCorrectionPending: true } : {}),
                        })}>
                        <option value="" disabled>Choisir une réponse</option>
                        {item.options.filter(Boolean).map((option) => <option key={option} value={option}>{option}</option>)}
                      </select>
                    </label>
                  ) : null}
                  {choice?.kind === 'true-false' && <>
                    <label>
                      <input type="checkbox" checked={choice.justification !== undefined}
                        onChange={(event) => patchItem(index, {
                          logistiqueChoice: { ...choice, justification: event.target.checked ? '' : undefined },
                          libreCorrectionPending: true,
                        })} /> Demander une justification
                    </label>
                    {choice.justification !== undefined && <label className="libre-field is-line">
                      <span>Justification du corrigé</span>
                      <textarea className="libre-line-input is-textarea" rows={2} maxLength={400} value={choice.justification}
                        onChange={(event) => patchItem(index, {
                          logistiqueChoice: { ...choice, justification: event.target.value }, libreCorrectionPending: true,
                        })} />
                    </label>}
                  </>}
                </div>
              ) : null}
              {direct && item.libreCorrectionPending ? (
                <div className="libre-unit-actions">
                  <span>Corrigé à vérifier</span>
                  <button type="button" className="button" disabled={logistique
                    ? !reviewableLogistiqueAnswer(item)
                    : !item.prompt?.trim() || !item.answer?.trim()}
                    onClick={() => patchItem(index, { libreCorrectionPending: false })}>Corrigé vérifié</button>
                </div>
              ) : null}
              {logistique && !logistiqueEditView && item.logistiqueSource && <div className="libre-unit-actions">
                <button type="button" className="button small secondary"
                  aria-label={`Restaurer la question ${index + 1}`}
                  onClick={() => {
                    const original = logistique.original(item)
                    if (!original || !window.confirm('Restaurer la question de la banque et remplacer les retouches de cette question ?')) return
                    item.options?.forEach((_, position) => writeField?.(`${item.libreId}:choix:${position}`, null))
                    onChangeItems(items.with(index, {
                      ...original, libreId: item.libreId, libreLocked: item.libreLocked,
                      logistiqueRetained: item.logistiqueRetained,
                      ...(item.logistiqueAssessment?.pointsLocked ? {
                        points: item.points,
                        logistiqueAssessment: { ...original.logistiqueAssessment, pointsLocked: true },
                      } : {}),
                    }))
                  }}>Restaurer</button>
              </div>}
              {logistiquePhotos && <LogistiqueImageFields
                photos={modulePhotos}
                images={logistiqueQuestionImages(item)}
                required={Boolean(item.logistiquePhotoPresentation)}
                onChange={([logistiqueImage, ...additional]) => !item.libreLocked && patchItem(index, { logistiqueImage,
                  logistiqueAdditionalImages: additional.length ? additional : undefined,
                  ...(item.logistiquePhotoPresentation && logistiqueImage?.src !== item.logistiqueImage?.src
                    ? { libreCorrectionPending: true } : {}),
                })} />}
              {logistique?.evaluation && <details>
                <summary>Barème et objectifs</summary>
                <label className="libre-field is-line">
                  <span>Points de la question</span>
                  <NumberEntry className="libre-line-input" min={0} max={1000} step={0.5}
                    value={casePoints ?? item.points ?? ''} readOnly={casePoints !== undefined} placeholder="Barème de l’activité"
                    onChange={(event) => {
                      const points = event.target.valueAsNumber
                      if (!event.target.value || points >= 0 && points <= 1000 && points * 2 % 1 === 0) {
                        patchItem(index, { points: event.target.value ? points : undefined })
                      }
                    }} />
                </label>
                {casePoints === undefined && <label>
                  <input type="checkbox" checked={Boolean(item.logistiqueAssessment?.pointsLocked)}
                    onChange={(event) => patchAssessment(index, { pointsLocked: event.target.checked })} /> Verrouiller les points de cette question
                </label>}
                <SelectBox label="Niveau de Bloom" value={item.logistiqueAssessment?.bloom ?? ''} onChange={(bloom) =>
                  patchAssessment(index, { bloom: bloom ? bloom as LogistiqueAssessment['bloom'] : undefined })}>
                  <option value="">À renseigner</option>
                  {Object.entries(logistiqueBloomLevels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                </SelectBox>
                <SelectBox label="Difficulté de la question" value={item.logistiqueAssessment?.difficulty ?? ''} onChange={(difficulty) =>
                  patchAssessment(index, { difficulty: difficulty ? difficulty as LogistiqueAssessment['difficulty'] : undefined })}>
                  <option value="">À renseigner</option>
                  {Object.entries(logistiqueDifficultyLabels).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                </SelectBox>
                <label className="libre-field is-line">
                  <span>Durée indicative en minutes</span>
                  <NumberEntry className="libre-line-input" min={0.5} max={120} step={0.5}
                    value={item.logistiqueAssessment?.minutes ?? ''}
                    placeholder={String(logistiqueQuestionMinutes(item, logistique.diploma))}
                    onChange={(event) => {
                      const minutes = event.target.valueAsNumber
                      if (!event.target.value || minutes >= 0.5 && minutes <= 120 && minutes * 2 % 1 === 0) {
                        patchAssessment(index, { minutes: event.target.value ? minutes : undefined })
                      }
                    }} />
                </label>
                <label className="libre-field is-line">
                  <span>Objectif de la question</span>
                  <input className="libre-line-input" maxLength={100} value={item.logistiqueAssessment?.objective ?? ''}
                    onChange={(event) => patchAssessment(index, { objective: event.target.value })} />
                </label>
                <label className="libre-field is-line">
                  <span>Critères de correction</span>
                  <textarea className="libre-line-input is-textarea" rows={2} maxLength={400}
                    value={item.logistiqueAssessment?.criteria ?? ''}
                    onChange={(event) => patchAssessment(index, { criteria: event.target.value })} />
                </label>
              </details>}
              {!logistiqueEditView && direct && item.libreId && (onRegenerate || logistique) ? (
                <div className="libre-unit-actions">
                  {onRegenerate && <button type="button" className="button" disabled={item.libreLocked}
                    onClick={() => {
                      item.options?.forEach((_, position) => writeField?.(`${item.libreId}:choix:${position}`, null))
                      onRegenerate(item.libreId!)
                    }}>Régénérer la question</button>}
                  {logistiqueReplacements && <button type="button" className="button"
                    disabled={item.libreLocked} aria-expanded={Boolean(choosing)}
                    aria-label={logistique?.story ? `Choisir une variante pour la question ${index + 1}`
                      : `Choisir dans la banque pour la question ${index + 1}`}
                    onClick={() => setReplacement(choosing ? undefined : { slot: item.libreId! })}>
                    {logistique?.story ? 'Choisir une variante' : 'Choisir dans la banque'}
                  </button>}
                </div>
              ) : null}
              {choosing && (candidates.length ? <div className="logistique-bank">
                <SelectBox label="Nouvelle question" value={selected?.logistiqueSource?.id ?? ''}
                  onChange={(value) => setReplacement({ slot: item.libreId!, choice: value })}>
                  <option value="" disabled>Sélectionnez une question</option>
                  {candidates.map((question) => <option key={question.logistiqueSource!.id} value={question.logistiqueSource!.id}>
                    {question.prompt}
                  </option>)}
                </SelectBox>
                <button type="button" className="button small secondary" disabled={!selected} onClick={() => {
                  if (!selected) return
                  item.options?.forEach((_, position) => writeField?.(`${item.libreId}:choix:${position}`, null))
                  onChangeItems(items.with(index, assignLogistiqueReplacement(item, selected, Boolean(logistique?.evaluation && !logistique.story))))
                  setReplacement(undefined)
                }}>Remplacer par cette question</button>
              </div> : <p className="muted" role="status">{logistique?.story ? 'Aucune autre variante pour cette étape.'
                : 'Aucune autre question compatible dans le module et la banque de la fiche.'}</p>)}
            </div>
          </li>
          )
        }}
      </ActivityQuestions>}
      {logistique ? (!logistiqueEditView?.questionId && <details>
        <summary>Ajouter une question libre</summary>
        {module ? <SelectBox label="Module de la nouvelle question" value={module} onChange={setLocalModule}>
          {addableModules?.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
        </SelectBox> : <p className="muted">{logistique.modules.length
          ? 'Les quotas des modules sont atteints.' : 'Sélectionnez au moins un module.'}</p>}
        {logistique.kind !== 'maths' && <SelectBox label="Format de la nouvelle question" value={questionFormat}
          onChange={(value) => setLocalFormat(value as LogistiqueQuestionFormat)}>
          <option value="open">Réponse ouverte</option>
          <option value="qcm">QCM à réponse unique</option>
          {logistique.kind === 'verification' && <>
            <option value="qcm-multiple">QCM à réponses multiples</option>
            <option value="vrai-faux">Vrai ou faux</option>
            <option value="associer-textes">Associations de termes et définitions</option>
          </>}
        </SelectBox>}
        <button type="button" className="button small secondary" disabled={!module} onClick={() => {
          if (module) onChangeItems([...items, newLogistiqueQuestion(module, logistique.kind, questionFormat)])
        }}>Ajouter à la fiche</button>
      </details>) : items.length === 0 ? (
        <p className="type-hint muted">Aucun item sur cette fiche — générez d’abord un contenu.</p>
      ) : null}
    </div>
  )
}
