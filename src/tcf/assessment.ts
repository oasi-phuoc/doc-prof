import type { ExerciseBlock, PageConfig } from '@/math/types'
import { isTcfConsignesType, isTpfFamilyDomain, tpfDocumentTitle } from './catalog'
import type { TcfExercise, TcfQuestion } from './types'

export function frenchAssessmentFormat(pages: readonly PageConfig[], evaluation: boolean) {
  const first = pages[0]
  if (!evaluation || pages.length < 2 || !first || !isTpfFamilyDomain(first.domain) ||
      !isTcfConsignesType(first.exerciseType) || !pages.every((page) => page.domain === first.domain)) return null
  return { title: tpfDocumentTitle(first.domain), custom: first.customFrenchAssessment === true }
}

export function markFrenchAssessmentCopy(pages: PageConfig[]): PageConfig[] {
  return pages.map((page, index) => index === 0 ? { ...page, customFrenchAssessment: true } : page)
}

export function standardTcfStructure(exercise: TcfExercise) {
  const { support } = exercise
  return JSON.stringify([
    exercise.type_exercice,
    exercise.points,
    exercise.questions.map((question) => [question.libreId, question.type_reponse, question.audio, question.points]),
    'audios' in support ? support.audios?.length : null,
    'nb_dialogues' in support ? support.nb_dialogues : null,
    'situations' in exercise ? exercise.situations.length : null,
    'score' in exercise ? exercise.score : null,
    'images' in exercise ? exercise.images.length : null,
    'champs' in support ? support.champs.map(({ type }) => type) : null,
    'mots' in support ? support.mots.length : null,
    'repliques' in support ? support.repliques.map(({ locuteur }) => locuteur) : null,
    'grille' in support ? support.grille?.points : null,
    'themes' in support ? support.themes.length : null,
  ])
}

export function moveTcfQuestion<T extends TcfQuestion>(questions: T[], index: number, direction: -1 | 1) {
  const question = questions[index]
  if (!question) return questions
  let target = index + direction
  while (target >= 0 && target < questions.length && questions[target]?.audio !== question.audio) target += direction
  if (target < 0 || target >= questions.length) return questions
  const next = [...questions]
  next.splice(target, 0, next.splice(index, 1)[0]!)
  return next
}

export function moveSixCourtsAudio(exercise: Extract<TcfExercise, { type_exercice: 'six_courts' }>, index: number, direction: -1 | 1) {
  const nextIndex = index + direction
  const audios = [...exercise.support.audios]
  if (index < 0 || index >= audios.length || nextIndex < 0 || nextIndex >= audios.length) return exercise
  const original = audios[index]!
  audios[index] = audios[nextIndex]!
  audios[nextIndex] = original
  const questions = exercise.questions.map((question, position) => {
    const audio = question.audio ?? position + 1
    return { ...question, audio: audio === index + 1 ? nextIndex + 1 : audio === nextIndex + 1 ? index + 1 : audio }
  }).sort((a, b) => a.audio - b.audio)
  return { ...exercise, questions, support: { ...exercise.support, audios } }
}

type QuestionSettings = Pick<ExerciseBlock, 'tcfFormModes' | 'tcfPageBreakAfter' | 'tcfQuestionPageBreakBefore' | 'tcfQuestionPoints'>

function questionGroups(exercise: TcfExercise): TcfQuestion[][] {
  const { questions } = exercise
  if (exercise.type_exercice === 'complet' && (exercise.support.audios?.filter((audio) => audio.trim()).length ?? 0) <= 1) return [questions]
  if (exercise.type_exercice !== 'trois_moyens' && exercise.type_exercice !== 'complet') return questions.map((question) => [question])
  const groups = new Map<number, TcfQuestion[]>()
  for (const question of questions) {
    const audio = question.audio ?? groups.size + 1
    const group = groups.get(audio)
    if (group) group.push(question)
    else groups.set(audio, [question])
  }
  return [...groups.values()]
}

/** Les réglages de la feuille suivent les questions, même quand leur indice change. */
export function keepTcfQuestionSettings(previous: TcfExercise, next: TcfExercise, settings: QuestionSettings): QuestionSettings {
  if (!previous.questions.length || !Object.values(settings).some((value) => value?.length)) return {}
  const before = questionGroups(previous)
  const after = questionGroups(next)
  const old = before.flat()
  const updated = after.flat()
  const indices = new Map(old.map(({ libreId }, index) => [libreId, index] as const))
  const { tcfFormModes, tcfPageBreakAfter, tcfQuestionPageBreakBefore, tcfQuestionPoints } = settings
  const pointsByQuestion = previous.type_exercice !== 'association_images' && previous.type_exercice !== 'images_a_reconnaitre'
    ? tcfQuestionPoints : undefined
  const indicesById = new Map(previous.questions.map(({ libreId }, index) => [libreId, index] as const))
  return {
    ...(pointsByQuestion?.length ? {
      tcfQuestionPoints: next.questions.map((question) => {
        const index = indicesById.get(question.libreId)
        const points = index != null ? pointsByQuestion[index] : undefined
        return points === undefined ? question.points ?? null : points
      }),
    } : {}),
    ...(tcfFormModes ? {
      tcfFormModes: [tcfFormModes[0], ...updated.map((question) => {
        const index = indices.get(question.libreId)
        return index != null && old[index]?.type_reponse === question.type_reponse ? tcfFormModes[index + 1] : undefined
      })],
    } : {}),
    ...(tcfPageBreakAfter ? {
      tcfPageBreakAfter: [Boolean(tcfPageBreakAfter[0]), ...after.map((group) => before.some((previousGroup, index) =>
        tcfPageBreakAfter[index + 1] && group.some((question) => previousGroup.some(({ libreId }) => libreId === question.libreId))))],
    } : {}),
    ...(tcfQuestionPageBreakBefore ? {
      tcfQuestionPageBreakBefore: updated.flatMap(({ libreId }, index) => {
        const previousIndex = indices.get(libreId)
        return index > 0 && previousIndex != null && tcfQuestionPageBreakBefore.includes(previousIndex + 1) ? [index + 1] : []
      }),
    } : {}),
  }
}
