import rewrites from './content/falc-question-wording.json'
import type { TcfExercise, TcfQuestion } from './types'

const revisedPrompts: Readonly<Partial<Record<string, string>>> = rewrites

/** Les formulations sont relues pour un énoncé précis et son corrigé. */
export function tcfFalcPrompt(text: string): string {
  const key = text.trim().replaceAll("'", '’').replace(/[\u00a0\u202f]/g, ' ')
  return Object.hasOwn(revisedPrompts, key) ? revisedPrompts[key]! : text
}

export function tcfFalcQuestion(question: TcfQuestion): TcfQuestion {
  const enonce = tcfFalcPrompt(question.enonce)
  if (enonce === question.enonce) return question
  return {
    ...question,
    enonce,
    // Les fiches enregistrées peuvent référencer une question par son ancien texte.
    sourceKey: question.sourceKey ?? `${question.type_reponse}|${question.enonce.trim()}`,
  }
}

export function tcfFalcExercise(exercise: TcfExercise): TcfExercise {
  const questions = exercise.questions.map(tcfFalcQuestion)
  const withQuestions = questions.some((question, index) => question !== exercise.questions[index])
    ? { ...exercise, questions }
    : exercise
  switch (withQuestions.type_exercice) {
    case 'entretien':
      return {
        ...withQuestions,
        support: {
          ...withQuestions.support,
          questions: withQuestions.support.questions.map(tcfFalcPrompt),
          echanges: withQuestions.support.echanges?.map(exchange => ({
            ...exchange, question: tcfFalcPrompt(exchange.question),
          })),
        },
      }
    case 'mots_theme':
      return { ...withQuestions, support: {
        ...withQuestions.support, exemples_questions: withQuestions.support.exemples_questions.map(tcfFalcPrompt),
      } }
    case 'trois_themes':
      return { ...withQuestions, support: {
        ...withQuestions.support, themes: withQuestions.support.themes.map(theme => ({
          ...theme, exemples_questions: theme.exemples_questions.map(tcfFalcPrompt),
        })),
      } }
    case 'image_interaction':
      return { ...withQuestions, support: {
        ...withQuestions.support, questions: withQuestions.support.questions.map(tcfFalcPrompt),
      } }
    case 'image_unique':
      return withQuestions.support.questions ? { ...withQuestions, support: {
        ...withQuestions.support, questions: withQuestions.support.questions.map(tcfFalcPrompt),
      } } : withQuestions
    default:
      return withQuestions
  }
}
