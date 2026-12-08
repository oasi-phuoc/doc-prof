import type { TcfExercise, TcfQuestion, TcfReadingSkill } from './types'

export const TCF_CE_DEFAULT_QUESTIONS = 5
export const TCF_CFR_CE_DEFAULT_QUESTIONS = 6
export const TCF_CSC_CE_DEFAULT_QUESTIONS = 6

export function tcfCeDefaultQuestionCount(domain?: string): number {
  if (domain === 'tcf-csc') return TCF_CSC_CE_DEFAULT_QUESTIONS
  if (domain === 'tcf-cfr') return TCF_CFR_CE_DEFAULT_QUESTIONS
  return TCF_CE_DEFAULT_QUESTIONS
}

const readingSkills: ReadonlyArray<[TcfReadingSkill, string]> = [
  ['reperer', 'Repérer une information'],
  ['reformuler', 'Comprendre et reformuler'],
  ['relier', 'Relier et comparer les informations'],
  ['inferer', 'Déduire à partir du texte'],
]

export function tcfCeQuestionGroups(questions: TcfQuestion[]) {
  if (!questions.some(question => question.lecture?.competence)) return [{ label: '', questions }]
  return [
    ...readingSkills.map(([skill, label]) => ({ label, questions: questions.filter(question => question.lecture?.competence === skill) })),
    { label: 'Autres questions', questions: questions.filter(question => !question.lecture?.competence) },
  ].filter(group => group.questions.length > 0)
}

/** Empreinte de la question, conservée quand son énoncé ou sa piste change. */
export function tcfBankQuestionKey(q: TcfQuestion): string {
  return q.libreSourceKey ?? q.sourceKey ?? `${q.type_reponse}|${q.enonce.trim()}`
}

export function tcfQuestionKey(q: TcfQuestion): string {
  return `${q.audio && q.audio > 1 ? `${q.audio}|` : ''}${tcfBankQuestionKey(q)}`
}

/**
 * Limite le nombre de questions CE (ordre de la banque).
 * Un choix explicite peut utiliser toute la banque.
 */
export function limitTcfCeQuestions(
  ex: TcfExercise,
  count: number | undefined,
  defaultCount = TCF_CE_DEFAULT_QUESTIONS,
): TcfExercise {
  if (ex.competence !== 'CE') return ex
  if (count == null || !Number.isFinite(count)) count = defaultCount
  const n = Math.max(1, Math.min(Math.round(count), ex.questions.length))
  if (n >= ex.questions.length) return ex
  return { ...ex, questions: ex.questions.slice(0, n) }
}

/** Questions de `exercise` qui ne viennent pas de la banque. */
export function tcfFreeQuestions(
  exercise: TcfExercise,
  bank: TcfExercise | undefined,
): TcfQuestion[] {
  if (!bank) return exercise.questions
  const bankKeys = new Set(bank.questions.map(tcfQuestionKey))
  return exercise.questions.filter((q) => !bankKeys.has(tcfQuestionKey(q)))
}

/** Questions de banque présentes dans l’exercice courant (ordre banque). */
export function tcfSelectedBankQuestions(
  exercise: TcfExercise,
  bank: TcfExercise,
): TcfQuestion[] {
  const selected = new Set(exercise.questions.map(tcfQuestionKey))
  return bank.questions.filter((q) => selected.has(tcfQuestionKey(q)))
}

/** Questions encore disponibles dans la banque du document en cours. */
export function unusedTcfBankQuestions(exercise: TcfExercise, bank: TcfExercise | undefined): TcfQuestion[] {
  if (!bank) return []
  const selected = new Set(exercise.questions.map(tcfQuestionKey))
  return bank.questions.filter((question) => !selected.has(tcfQuestionKey(question)))
}

/**
 * Active ou désactive une question de banque ; conserve les questions libres à la fin.
 */
export function toggleTcfBankQuestion(
  exercise: TcfExercise,
  bank: TcfExercise,
  bankQuestion: TcfQuestion,
  enable: boolean,
): TcfQuestion[] {
  const key = tcfQuestionKey(bankQuestion)
  const free = tcfFreeQuestions(exercise, bank)
  const selectedKeys = new Set(
    tcfSelectedBankQuestions(exercise, bank).map(tcfQuestionKey),
  )
  if (enable) selectedKeys.add(key)
  else selectedKeys.delete(key)
  const existing = new Map(exercise.questions.map((question) => [tcfQuestionKey(question), question]))
  const selected = bank.questions
    .filter((q) => selectedKeys.has(tcfQuestionKey(q)))
    .map((question) => existing.get(tcfQuestionKey(question)) ?? question)
  return [...selected, ...free]
}
