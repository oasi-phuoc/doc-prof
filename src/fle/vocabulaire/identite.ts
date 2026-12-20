import { people, type Person } from '../enchante/inscription'
import images from '../enchante/images.json'

export const identityLexicons = {
  alphabetWords: 'L’alphabet et les signes',
  numberWords: 'Les nombres de 0 à 100',
  identityWords: 'Les mots de l’identité',
  contactWords: 'Les coordonnées',
  documentWords: 'Les documents de l’inscription',
  schoolWords: 'Le matériel du cours',
  dateWords: 'Les jours, les mois et les dates',
  countryWords: 'La Suisse et les pays voisins',
  nationalityWords: 'Les pays, les nationalités et les langues',
  jobWords: 'Les métiers en images',
}
export const identitySheets = {
  spellSheet: 'J’épelle mon prénom',
  phoneSheet: 'Je donne mon âge et mon numéro',
  registerSheet: 'Je lis un formulaire',
  originSheet: 'Je présente mon pays et mes langues',
  jobSheet: 'Je parle de mon métier',
}
export const identityExercises = {
  badgeQuiz: 'Corriger les badges',
  digitQuiz: 'Noter les numéros de téléphone',
  registrationQuiz: 'Compléter une fiche d’inscription',
  documentQuiz: 'Préparer son dossier',
  calendarQuiz: 'Retrouver la date du cours',
  languageQuiz: 'Distinguer pays, nationalité et langue',
  jobQuiz: 'Associer une activité à un métier',
  introduceQuiz: 'Présenter un camarade de cours',
}
export const identityPages = { ...identityLexicons, ...identitySheets, ...identityExercises }
export type IdentityPage = keyof typeof identityPages
export const identityOrder = Object.keys(identityPages) as IdentityPage[]
export const isIdentityPage = (id: string): id is IdentityPage => Object.hasOwn(identityPages, id)
export const identitySection = (page: IdentityPage) =>
  Object.hasOwn(identityLexicons, page) ? 'Vocabulaire' : Object.hasOwn(identitySheets, page) ? 'Fiche' : 'Exercice'

const fle = '/lib/images/grammaire/fle/'
const drawing = (file: string) => fle + 'parcours/a2-mot-' + file + '.webp'
type Job = { picture: string, action: string, verb: string, masculine: string, feminine: string }
const jobs: Record<string, Job> = {
  'couturière': { picture: fle + 'identite/sara.webp', action: 'Elle coud des vêtements.',
    verb: 'coudre', masculine: 'couturier', feminine: 'couturière' },
  'mécanicien': { picture: fle + 'identite/noe.webp', action: 'Il répare des voitures.',
    verb: 'réparer une voiture', masculine: 'mécanicien', feminine: 'mécanicienne' },
  'vendeuse': { picture: fle + 'identite/lina.webp', action: 'Elle vend des articles dans un magasin.',
    verb: 'vendre', masculine: 'vendeur', feminine: 'vendeuse' },
  'boulanger': { picture: fle + 'identite/sami.webp', action: 'Il prépare du pain.',
    verb: 'faire du pain', masculine: 'boulanger', feminine: 'boulangère' },
  'infirmière': { picture: fle + 'identite/mila.webp', action: 'Elle soigne des patients.',
    verb: 'soigner', masculine: 'infirmier', feminine: 'infirmière' },
  'jardinier': { picture: fle + 'identite/alex.webp', action: 'Il plante des fleurs.',
    verb: 'planter des fleurs', masculine: 'jardinier', feminine: 'jardinière' },
}
export const jobPicture = (person: Person) => jobs[person.job].picture
export const documents = {
  'la carte d’identité': 'carte-didentite', 'le passeport': 'passeport', 'le badge': 'badge',
  'le formulaire': 'formulaire', 'le dossier': 'dossier', 'l’attestation': 'attestation',
  'le permis de séjour': 'permis-de-sejour', 'le diplôme': 'diplome', 'la photocopie': 'photocopie',
}
export const supplies = {
  'le stylo': 'stylo', 'le crayon': 'crayon', 'le cahier': 'cahier',
  'le livre': 'livre', 'la feuille de papier': 'feuille-de-papier', 'le classeur': 'classeur',
  'l’agenda': 'agenda', 'l’enveloppe': 'enveloppe', 'le téléphone': 'telephone',
}
export const objectPath = drawing
const noun = (word: string) => word.replace(/^(?:le |la |les |l’|une? )/, '')
const illustrations = new Map(Object.entries({ ...documents, ...supplies,
  'le calendrier': 'calendrier', 'la valise': 'valise', 'la boîte aux lettres': 'boite-aux-lettres',
  'le portefeuille': 'portefeuille',
}).map(([label, file]) => [noun(label), drawing(file)]))
export const registrationImage = (word: string, fallback: string) => illustrations.get(noun(word)) ?? fallback

// Sélectionner les pistes déjà présentes, sans dépendre de leur rang dans la banque.
const clips = (names: string[]) => names.flatMap(name => {
  const entry = images.find(row => noun(row.word) === noun(name))
  return entry ? [[entry.word, '', entry.audio]] : []
})
const jobRecordings: Record<string, string> = {
  'vendeuse': 'achats/vendeuse', 'infirmière': 'sante/infirmière', 'mécanicien': 'metiers/mécanicien',
  'boulanger': 'metiers/boulanger', 'jardinier': 'metiers/jardinier',
}
export const classList = people.map(p => ({
  ...p, ...jobs[p.job], audio: jobRecordings[p.job] ? '/lib/audio/vocabulaire/' + jobRecordings[p.job] + '.mp3' : undefined,
}))
export const identityAudio: Partial<Record<IdentityPage, string[][]>> = {
  alphabetWords: clips(['l’alphabet']),
  documentWords: clips(Object.keys(documents)),
  schoolWords: clips(Object.keys(supplies)),
  jobWords: classList.map(p => [p.job, p.picture, p.audio ?? '']),
}
