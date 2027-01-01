import { affiches } from './a1/spectacles'
import { artistes } from './a1/artistes'
import { positionsHotel } from './a1/positionsHotel'
import { sejourHotel } from './a1/hotel'
import { covoiturage } from './a1/route'
import { trains } from './a1/horairesEtTitres'
import { busEtVille } from './a1/villeBus'
import { temoignages } from './a1/temoignages'
import { pharmacie } from './a1/pharmacie'
import { cabinet } from './a1/cabinet'
import { gestes } from './a1/gestes'
import { reperes } from './a1/repere'
import { invitationsEtBuffet } from './a1/fete'
import { matinees } from './a1/habitudes'
import { tempsEtRepas } from './a1/horaires'
import { travailScolaire } from './a1/classe'
import { ecole } from './a1/renseignements'
import { attitudes } from './a1/attitudes'
import { bureau } from './a1/bureau'
import { adresses } from './a1/adresses'
import { depannage } from './a1/depannage'
import { ordres } from './a1/ordres'
import { consignes } from './a1/consignes'
import { pratiqueSportive } from './a1/sports'
import { vol, formalites, valises } from './a1/aeroport'
import { soignants, centres } from './a1/soins'
import { sandwichs } from './a1/sandwichs'
import { viennoiseries } from './a1/viennoiseries'
import { patisseries } from './a1/patisseries'
import { marche, recette } from './a1/mesures'
import { carte } from './a1/menu'
import { boissons } from './a1/comptoir'
import { essayage } from './a1/essayage'
import { tenues } from './a1/vestiaire'
import { trouves } from './a1/trouves'
import { teintes } from './a1/couleurs'
import { cadeaux } from './a1/cadeaux'
import { matieres } from './a1/matieres'
import { meteo } from './a1/meteo'
import { portraitsPhysiques } from './a1/portraits'
import { b1Banks, secondB1, updatedB1 } from './b1'
import { a2Banks, a2Lesson, originalA2 } from './a2'
import { a1Banks, a1Lesson } from './a1'
import { descriptionsV3 } from './a1/descriptionsV3'
import { tempsV3 } from './a1/tempsV3'
import { jours, horaires } from './a1/rendez-vous'
import { saisons } from './a1/saisons'
import { visage } from './a1/visage'
import { etatCivil } from './a1/etat-civil'
import { mois } from './a1/mois'
import { lieuxCulturels } from './a1/lieux-culturels'
import { caractere } from './a1/caractere'
import { makeBank, type SituationBank } from './model'
import { identity } from './identite'
import { invitations } from './invitations'

const banks = [
  ...a1Banks,
  makeBank('identite', 'Regardez de qui on parle. Pour le nom, vous pouvez dire « je m’appelle ». Pour l’âge, dites « j’ai ».', 'Écrivez une phrase. Vous pouvez inventer.', identity),
  makeBank('a1-l03', 'Placez ne avant le verbe et pas après. Devant une voyelle, ne devient n’. Je viens → Je ne viens pas.', 'Répondez par une phrase avec ne … pas.', invitations),
  ...originalA2,
  ...b1Banks,
]
// Les positions des exercices et des corrections sont liées à la révision
// enregistrée. Seul un nouveau tirage adopte la révision courante.
const originalBanks = new Map(banks.map(bank => [bank.unit, bank]))
export const situationBanks = new Map(originalBanks)
for (const current of [caractere, mois, lieuxCulturels, ...secondB1.values(), etatCivil, visage, saisons, jours, horaires, portraitsPhysiques, meteo, cadeaux, matieres, trouves, teintes, essayage, tenues, carte, boissons, marche, recette, sandwichs, viennoiseries, patisseries, soignants, centres, vol, formalites, valises, pratiqueSportive, ...consignes, ...ordres, ...depannage, ...adresses, ...bureau, ...attitudes, ...ecole, ...travailScolaire, ...tempsEtRepas, ...matinees, ...invitationsEtBuffet, reperes, gestes, ...cabinet, ...pharmacie, ...temoignages, ...busEtVille, ...trains, ...covoiturage, ...sejourHotel, ...positionsHotel, ...affiches, artistes, ...a2Banks]) situationBanks.set(current.unit,current)

// Les fiches mémorisent des positions, jamais migrées entre deux banques.
const secondBanks = new Map(situationBanks)
for (const current of [...descriptionsV3, ...tempsV3, ...updatedB1.values()]) situationBanks.set(current.unit,current)

export function situationBank(unit:string, revision:1|2|3 = 3) {
  return revision===1 ? originalBanks.get(unit) : revision===2 ? secondBanks.get(unit) : situationBanks.get(unit)
}

export function grammarVersion(unit: string) {
  const bank=situationBanks.get(unit)
  return bank ? { grammarRevision:bank.revision } : {}
}

export function lessonSituations(series: string, revision?:1|2|3): SituationBank | undefined {
  // La première fiche d’invitations traite les verbes du buffet.
  if (series === 'fle-a1-l03-2') return situationBank('a1-l03',revision ?? 2)
  if (series.startsWith('fle-a2-')) return a2Lesson(series.slice(4),revision)
  return a1Lesson(series.slice(4),revision)
}
