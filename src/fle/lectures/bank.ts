import { greetingReadings } from '../salutations-texts'
import type { A2Unit } from '../dossier/a2'
import { a1Readings, plannedIllustrations } from './a1/index'
import { logement } from './logement'
import { visite } from './visite'
import { demenagement } from './demenagement'
import { offres } from './offres'
import { magasin } from './magasin'
import { paiement } from './paiement'
import { colis } from './colis'
import { sav } from './sav'
import { auto } from './auto'
import { transports } from './transports'
import { location } from './location'
import { commune } from './commune'
import { sejour } from './sejour'
import { banque } from './banque'
import { forfait } from './forfait'

// La première proposition est la clé éditoriale, avant permutation.
// Le signe ~ insère cette proposition dans la phrase du corrigé.
export type Question = [consigne:string, phrase:string, réponse:string, distracteurA:string, distracteurB:string]
export type Lecture = [titre:string, facile:string, avancé:string, ...questions:Question[]]
export const lectures: Partial<Record<A2Unit | keyof typeof a1Readings,Lecture[]>> = {
  ...a1Readings,
  'a2-l01': offres,
  demenagementA2: demenagement,
  visiteA2: visite,
  'a2-l03': logement,
  achatA2: magasin,
  paiementA2: paiement,
  livraisonA2: colis,
  savA2: sav,
  autoA2: auto,
  'a2-l02': transports,
  locationAutoA2: location,
  'a2-l04': commune,
  sejourA2: sejour,
  banqueA2: banque,
  forfaitA2: forfait,
}

export function readingBank(unit:string) {
  if (unit==='salutations') return greetingReadings
  return lectures[unit as keyof typeof lectures]
}

export const formats = ['qcm_texte','qcm_image','lignes'] as const
export function readingFormats(unit:string) {
  return unit==='salutations' || plannedIllustrations(unit) ? formats.filter(mode => mode !== 'qcm_image') : formats
}
export const formatNames = {qcm_texte:'QCM texte',qcm_image:'QCM image',lignes:'Phrase'} as const

export function questionsOf([,,, ...questions]:Lecture, advanced = false) {
  // Les deux dernières questions portent sur des informations propres à la seconde version.
  return advanced ? questions : questions.slice(0,-2)
}
