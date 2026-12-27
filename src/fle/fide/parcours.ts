import { identity } from './identite'
import { workshopScenario, workshopActivities } from './workshop'
import { greetingScenario } from './greetings'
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
  order?:[number,number,number,number]
  firstClue:string
  goals:string[]
  priority:string
  words:[nom:string,image:string,définition:string][]
  listening: { scene:number, script:string, questions:Questions, expressions?:boolean, choices:string[], dictation:string[] }
  reading:Questions
  forms:Questions
  help?:string
  focus?:string
  partner:string
  reply:string
  success:string
  cards:[string,string,string]
  roles:[string,string]
  observation?:string
  twistFor?:'A'|'B'
  twist:string
  outcome:string
  transfer:{ image:string, alt:string, task:string, model:string }
  field:string
  fieldQuestion:string
  sessions:Session[]
  criteria:string[]
  follow:string
}

export const scenarios = {
  cartecours:workshopScenario('cartecours','L’identité',identity.cartecours),
  retrait:workshopScenario('retrait','L’identité',identity.retrait),
  homonymes:workshopScenario('homonymes','L’identité',identity.homonymes),
  agesport:workshopScenario('agesport','L’identité',identity.agesport),
  attestation:workshopScenario('attestation','L’identité',identity.attestation),
  retour:achats, vue:transport,
  ecole:greetingScenario('ecole'), visiteur:greetingScenario('visiteur'),
  nouvelles:greetingScenario('nouvelles'), fermeture:greetingScenario('fermeture'),
  amis:greetingScenario('amis'),
}
export type Situation = keyof typeof scenarios

// Les références des plans renvoient aux feuilles du parcours, même dans un dossier mixte.
const labels = {
  story:'Je découvre la situation', words:'Je choisis mon objectif',
  defects:'Je décris un défaut', receipt:'Je lis le ticket de caisse',
  conditions:'Je vérifie les conditions de retour', listening:'J’écoute le dialogue',
  ads:'Je choisis un opticien', appointment:'Je fixe un rendez-vous',
  directions:'Je comprends les consignes', returnForm:'Je remplis le formulaire de retour',
  agenda:'Je note le rendez-vous', rehearsal:'Je prépare le dialogue',
  document:'Je lis le document', register:'Je choisis entre tu et vous',
  message:'Je prépare mon message', exchange:'Je retrouve le dialogue',
  read:'Je lis le document', language:'Je parle de mon identité',
  writing:'Je vérifie et j’écris', dialogue:'Je reconstruis le dialogue',
  roles:'Je joue la situation', review:'Je me débrouille seul',
}
export type Activity = keyof typeof labels
const greetingActivities:Activity[] = [
  'story','words','listening','document','register','message','exchange','rehearsal','roles','review',
]
export const activities:Record<Situation,Activity[]> = {
  cartecours:workshopActivities(identity.cartecours),
  retrait:workshopActivities(identity.retrait),
  homonymes:workshopActivities(identity.homonymes),
  agesport:workshopActivities(identity.agesport),
  attestation:workshopActivities(identity.attestation),
  ecole:greetingActivities, visiteur:greetingActivities, nouvelles:greetingActivities,
  fermeture:greetingActivities, amis:greetingActivities,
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
