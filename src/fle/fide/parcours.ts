import { parente } from './parente'
import { etat } from './etat'
import { famille } from './famille'
import { missions, withoutArt, type MissionId } from './catalogue'
import { prepareMission } from './prepareMission'
import { canari } from './canari'
import { horlogere } from './metiers/horlogere'
import { affichepro } from './metiers/affichepro'
import { menuisier } from './metiers/menuisier'
import { jardinage } from './metiers/jardinage'
import { boulangerie } from './boulangerie'
import { identity } from './identite'
import { portraits } from './nationalites/portraits'
import { cafe } from './nationalites/cafe'
import { binomes } from './nationalites/binomes'
import { interprete } from './nationalites/interprete'
import { carte } from './nationalites/carte'
import { workshopScenario, workshopActivities, type Workshop } from './workshop'
import { greetingScenario } from './greetings'
import { achats } from './achats'
import { transport } from './transport'

export type Accompagnement = 'guided' | 'standard' | 'independent'
export type Questions = [consigne:string, réponse:string][]
type Step = [minutes:number, étape:string, enseignant:string, élèves:string, organisation:string, imprévu?:boolean]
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
  level?:'A1'|'A2'|'B1'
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

// Un atelier enregistré ici fournit son contenu, ses titres et son ordre de feuilles.
// Les clés littérales restent les identifiants utilisés dans les fiches sauvegardées.
function mapEntries<K extends string,T,R>(items:Record<K,T>, make:(item:T,id:K)=>R):Record<K,R> {
  const result={} as Record<K,R>
  for (const id in items) result[id]=make(items[id],id)
  return result
}

const originalWorkshops = {
  canari:{...canari,theme:'La description du lieu',languageTitle:'Je situe le canari'},
  ...mapEntries(identity, lesson=>({
    ...lesson, theme:'L’identité', languageTitle:'Je parle de mon identité',
  })),
  ...mapEntries(famille, lesson=>({ ...lesson, theme:'La famille' })),
  ...mapEntries(etat, lesson=>({ ...lesson, theme:'La situation familiale' })),
  ...mapEntries(parente, lesson=>({ ...lesson, theme:'La famille élargie' })),
  boulangerie:{...boulangerie, theme:'Les métiers', languageTitle:'Je présente un métier'},
  horlogere:{...horlogere, theme:'Les métiers', languageTitle:'Je précise le métier'},
  affichepro:{...affichepro, theme:'Les métiers', languageTitle:'Je présente les intervenantes'},
  menuisier:{...menuisier, theme:'Les métiers', languageTitle:'Je présente un artisan'},
  jardinage:{...jardinage, theme:'Les métiers', languageTitle:'Je réserve pour deux'},
  portraits:{...portraits, theme:'Les nationalités', languageTitle:'Je présente une personne'},
  cafe:{...cafe, theme:'Les nationalités', languageTitle:'Je présente une personne au groupe'},
  binomes:{...binomes, theme:'Les nationalités', languageTitle:'Je cherche une langue commune'},
  interprete:{...interprete, theme:'Les nationalités', languageTitle:'Je demande un interprète'},
  carte:{...carte, theme:'Les nationalités', languageTitle:'Je présente notre carte'},
} satisfies Record<string,Workshop & {theme:string, languageTitle:string}>

// Reporter la préparation du lexique, des feuilles et du guide à la première ouverture.
function withMissions<Base extends object,T>(base:Base,create:(id:MissionId)=>T) {
  const table={...base} as Base & Record<MissionId,T>
  for(const id of missions.keys()) {
    let value:T | undefined
    Object.defineProperty(table,id,{enumerable:true,get:()=>value ??= create(id)})
  }
  return table
}
export const workshops=withMissions(originalWorkshops,prepareMission)

export function isWorkshop(id:string):id is keyof typeof workshops {
  return Object.hasOwn(workshops,id)
}

const baseScenarios = {
  ...mapEntries(originalWorkshops,(lesson,id)=>workshopScenario(id,lesson.theme,lesson,withoutArt.has(id))),
  retour:achats, vue:transport,
  ecole:greetingScenario('ecole'), visiteur:greetingScenario('visiteur'),
  nouvelles:greetingScenario('nouvelles'), fermeture:greetingScenario('fermeture'),
  amis:greetingScenario('amis'),
}
export const scenarios=withMissions(baseScenarios,id=>
  workshopScenario(id,workshops[id].theme,workshops[id],withoutArt.has(id)))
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
  read:'Je lis le document', language:'Je choisis les mots utiles',
  writing:'Je vérifie et j’écris', dialogue:'Je reconstruis le dialogue',
  roles:'Je joue la situation', review:'Je me débrouille seul',
}
export type Activity = keyof typeof labels
const greetingActivities:Activity[] = [
  'story','words','listening','document','register','message','exchange','rehearsal','roles','review',
]
const baseActivities:Record<keyof typeof baseScenarios,Activity[]> = {
  ...mapEntries(originalWorkshops,workshopActivities),
  ecole:greetingActivities, visiteur:greetingActivities, nouvelles:greetingActivities,
  fermeture:greetingActivities, amis:greetingActivities,
  retour:['story','words','defects','receipt','conditions','listening','returnForm','rehearsal','roles','review'],
  vue:['story','words','listening','ads','appointment','agenda','directions','rehearsal','roles','review'],
}
export const activities:Record<Situation,Activity[]>=withMissions(baseActivities,id=>workshopActivities(workshops[id]))
export function activityTitle(activity:Activity,id?:Situation) {
  if (id && isWorkshop(id)) {
    const lesson=workshops[id]
    if (activity==='language') return lesson.languageTitle
    if (activity==='listening' || activity==='read' || activity==='writing' || activity==='dialogue') {
      return lesson.titles?.[activity] ?? labels[activity]
    }
  }
  return labels[activity]
}
export function sheetCounts(id:Situation) {
  const student=activities[id].length
  const guides=scenarios[id].sessions.length+1
  return {student,guides,total:student+guides}
}
