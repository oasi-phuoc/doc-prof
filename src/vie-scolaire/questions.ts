import { ficheQuestion, type FicheQuestion } from '@/francais/fiches-communication'
import type { TcfQuestion } from '@/tcf/types'

export function schoolQuestion(question: FicheQuestion): TcfQuestion {
  const formatted = ficheQuestion({ ...question, shuffleChoices: true })
  return formatted.type_reponse === 'qcm_texte'
    ? { ...formatted, formes: { lignes: { nb_lignes: 1, reponse_modele: question.answer } } }
    : formatted
}
