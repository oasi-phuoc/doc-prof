import type { A2Unit } from '../dossier/a2'
import { magasin } from './magasin'
import { offres } from './offres'

// La première proposition est la clé éditoriale, avant permutation.
// Le signe ~ insère cette proposition dans la phrase du corrigé.
export type Question = [consigne:string, phrase:string, réponse:string, distracteurA:string, distracteurB:string]
export type Lecture = [titre:string, facile:string, avancé:string, ...questions:Question[]]
export const lectures: Partial<Record<A2Unit,Lecture[]>> = {
  'a2-l01': offres,
  achatA2: magasin,
}

export function readingBank(unit:string) {
  return lectures[unit as A2Unit]
}

export const formats = ['qcm_texte','qcm_image','lignes'] as const
export const formatNames = {qcm_texte:'QCM texte',qcm_image:'QCM image',lignes:'Phrase'} as const

export function questionsOf([,,, ...questions]:Lecture, advanced = false) {
  // Les deux dernières questions portent sur des informations propres à la seconde version.
  return advanced ? questions : questions.slice(0,-2)
}
