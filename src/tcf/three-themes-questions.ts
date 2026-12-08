import { tcfExerciseById } from './loader'
import type { TcfPoTroisThemes } from './types'

/** Les anciennes fiches peuvent contenir les questions automatiques de la banque. */
function legacyQuestions(title: string): string[] {
  const topic = title[0]!.toLowerCase() + title.slice(1)
  const subject = topic.slice(4)
  const about = topic.startsWith('les ') ? `des ${subject}`
    : topic.startsWith('le ') ? `du ${topic.slice(3)}` : `de ${topic}`
  const to = topic.startsWith('les ') ? `aux ${subject}`
    : topic.startsWith('le ') ? `au ${topic.slice(3)}` : `à ${topic}`
  return [
    `Est-ce que vous aimez ${topic} ?`,
    `Aimez-vous ${topic} ?`,
    `Qui aime ${topic} avec vous ?`,
    `Quand est-ce que vous parlez ${about} ?`,
    `Où allez-vous pour ${topic} ?`,
    `Comment est-ce que vous organisez ${topic} ?`,
    `Combien de temps consacrez-vous ${to} ?`,
    `Quel moment préférez-vous pour ${topic} ?`,
  ]
}

export function refreshThreeThemeQuestions(exercise: TcfPoTroisThemes): TcfPoTroisThemes {
  const bank = tcfExerciseById(exercise.id)
  if (bank?.type_exercice !== 'trois_themes' || bank === exercise) return exercise
  const themes = exercise.support.themes.map(theme => {
    const model = bank.support.themes.find(entry => entry.theme === theme.theme.trim())
    if (!model) return theme
    const legacy = legacyQuestions(model.theme)
    const questions = theme.exemples_questions.map(question =>
      model.exemples_questions[legacy.indexOf(question.trim())] ?? question)
    return questions.some((question, index) => question !== theme.exemples_questions[index])
      ? { ...theme, exemples_questions: questions } : theme
  })
  return themes.some((theme, index) => theme !== exercise.support.themes[index])
    ? { ...exercise, support: { ...exercise.support, themes } } : exercise
}
