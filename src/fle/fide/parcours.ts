import { achats } from './achats'
import { transport } from './transport'

export type Questions = [consigne:string, réponse:string][]
type Step = [minutes:number, étape:string, enseignant:string, élèves:string, organisation:string]
export type Session = {
  title:string
  goal:string
  material:string
  steps:Step[]
  support:string
  challenge:string
  check:string
}
export type Scenario = {
  theme:string
  start:string
  scenes:[string,string,string,string]
  firstClue:string
  goals:string[]
  priority:string
  words:[nom:string,image:string,définition:string][]
  listening: { scene:number, script:string, questions:Questions, numbers:string[], dictation:string[] }
  reading:Questions
  forms:Questions
  partner:string
  reply:string
  success:string
  cards:[string,string,string]
  roles:[string,string]
  twist:string
  outcome:string
  transfer:{ image:string, alt:string, task:string, model:string }
  field:string
  fieldQuestion:string
  sessions:Session[]
  criteria:string[]
  follow:string
}

export const scenarios = {retour:achats, vue:transport}
export type Situation = keyof typeof scenarios

// Les références des plans renvoient aux feuilles du parcours, même dans un dossier mixte.
const labels = {
  story:'Je découvre la situation', words:'Je choisis mon objectif',
  defects:'Je décris un défaut', receipt:'Je lis le ticket de caisse',
  conditions:'Je vérifie les conditions de retour', listening:'J’écoute le dialogue',
  ads:'Je choisis un opticien', appointment:'Je fixe un rendez-vous',
  directions:'Je comprends les consignes', returnForm:'Je remplis le formulaire de retour',
  agenda:'Je note le rendez-vous', rehearsal:'Je prépare le dialogue',
  roles:'Je joue la situation', review:'Je me débrouille seul',
}
export type Activity = keyof typeof labels
export const activities:Record<Situation,Activity[]> = {
  retour:['story','words','defects','receipt','conditions','listening','returnForm','rehearsal','roles','review'],
  vue:['story','words','listening','ads','appointment','agenda','directions','rehearsal','roles','review'],
}
export function activityTitle(activity:Activity) {
  return labels[activity]
}
export function sheetCounts(id:Situation) {
  const student=activities[id].length
  const guides=scenarios[id].sessions.length+1
  return {student,guides,total:student+guides}
}
