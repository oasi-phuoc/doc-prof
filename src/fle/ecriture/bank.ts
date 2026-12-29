import { greetingWriting } from '../salutations-texts'
import { readingBank } from '../lectures/bank'
import { identite } from './a1/identite'
import { nationalites } from './a1/nationalites'
import { metiers } from './a1/metiers'
import { famille } from './a1/famille'
import { etatCivil } from './a1/etatCivil'
import { parente } from './a1/parente'
import { descriptionLieu, caractere } from './a1/description'
import { portrait } from './a1/portrait'
import { dateInvitation } from './a1/dateInvitation'
import { saisons } from './a1/saisons'
import { heureInvitation } from './a1/heureInvitation'
import { invitations } from './a1/invitations'
import { buffet } from './a1/buffet'
import { adresse } from './a1/adresse'
import { logements } from './a1/logements'
import { pieces } from './a1/pieces'
import { appareils } from './a1/appareils'
import { reparateurs } from './a1/reparateurs'
import { pannes } from './a1/pannes'
import { immeuble } from './a1/immeuble'
import { qualites } from './a1/qualites'
import { voisinage } from './a1/voisinage'
import { animaux } from './a1/animaux'
import { vieClasse } from './a1/vieClasse'
import { cours } from './a1/cours'
import { campus } from './a1/campus'
import { materiel } from './a1/materiel'
import { devoirs } from './a1/devoirs'
import { inscription } from './a1/inscription'
import { tempsJournee } from './a1/tempsJournee'
import { rituels } from './a1/rituels'
import { toilette } from './a1/toilette'
import { troisRepas } from './a1/troisRepas'
import { quotidien } from './a1/quotidien'
import { outilsBureau } from './a1/outilsBureau'
import { collegues } from './a1/collegues'
import { entreprise } from './a1/entreprise'
import { essayage } from './a1/essayage'
import { cadeaux } from './a1/cadeaux'
import { couleurs } from './a1/couleurs'
import { accessoires } from './a1/accessoires'
import { matieres } from './a1/matieres'
import { tenue } from './a1/tenue'

// Le titre relie la tâche au bon document, même après un changement d’ordre.
// Les deux consignes et les deux corrigés sont rédigés séparément.
export type Missions = [consigne: string, exemple: string, consigneAvancee: string, exempleAvance: string]
type Cadran = '2h30' | '5h10' | '8h15' | '9h45'
export type Ecrit = [titre: string, situation: string, situationAvancee: string, ...suite: [...Missions, cadran?: Cadran]]

function fromReadings(unit: string, tasks: Record<string, Missions>): Ecrit[] {
  return readingBank(unit)!.map(([title, easy, advanced]) => {
    if (!Object.hasOwn(tasks, title)) throw Error('Production écrite manquante pour « ' + title + ' »')
    return [title, easy, advanced, ...tasks[title]]
  })
}

const banks: Record<string, Ecrit[]> = {
  identite: fromReadings('identite', identite),
  nationalites: fromReadings('nationalites', nationalites),
  metiers: fromReadings('metiers', metiers),
  'a1-l02': fromReadings('a1-l02', famille),
  etatCivil,
  parente,
  portrait, descriptionLieu, caractere,
  dateInvitation,
  saisons,
  heureInvitation,
  'a1-l03': invitations,
  buffet,
  adresse,
  logements,
  'a1-l04': pieces,
  'a1-l05': appareils,
  reparateurs,
  pannes,
  'a1-l06': immeuble,
  qualites,
  voisinage,
  animaux,
  vieClasse,
  'a1-l07': cours,
  campus,
  materiel,
  devoirs,
  inscription,
  tempsJournee,
  rituels,
  'a1-l08': toilette,
  troisRepas,
  quotidien,
  outilsBureau,
  'a1-l09': collegues,
  entreprise,
  'a1-l10': essayage,
  cadeaux,
  couleurs,
  accessoires,
  matieres,
  tenue,
}

export function writingBank(unit: string): Ecrit[] | undefined {
  if (unit==='salutations') return greetingWriting
  return Object.hasOwn(banks, unit) ? banks[unit] : undefined
}

export function writingVersion(unit: string) {
  return writingBank(unit) ? { writingRevision: 1 as const } : {}
}
