// L’ordre des trois groupes est aussi celui du dossier imprimé.
export const lexiques = {
  familyWords: 'Les membres de la famille',
  kinWords: 'La famille élargie',
  circleWords: 'Les personnes autour de Mila',
  faceWords: 'Les parties du visage',
  looksWords: 'Les cheveux et les yeux',
  statusWords: 'La situation familiale',
  lifeWords: 'La vie de famille',
  clothingWords: 'Les vêtements',
  outsideWords: 'Pour sortir',
  detailsWords: 'Les bijoux et les accessoires',
} as const
export const fiches = {
  familySheet: 'La famille de Mila',
  kinSheet: 'Je change de point de vue',
  faceSheet: 'Je décris une personne',
  outfitSheet: 'Je décris une tenue',
  askSheet: 'Je pose des questions sur la famille',
} as const
export const exercices = {
  familyTree: 'Compléter un arbre généalogique',
  kinLinks: 'Qui est-ce pour moi ?',
  circleClues: 'Les invités de la fête',
  matchPortraits: 'Associer une description à un portrait',
  labelFace: 'Légender le visage',
  familyLinks: 'Retrouver les liens de parenté',
  presentFamily: 'Compléter une présentation familiale',
  lifeClues: 'Comprendre une situation familiale',
  clothingQuiz: 'Reconnaître les vêtements',
  outsideQuiz: 'Choisir les bons accessoires',
  detailsQuiz: 'Les objets retrouvés',
  findOutfit: 'Retrouver une personne à sa tenue',
  describeGuest: 'Présenter un proche à la fête',
} as const
export const familyPages = { ...lexiques, ...fiches, ...exercices }
export type FamilyPage = keyof typeof familyPages
export const familyOrder = Object.keys(familyPages) as FamilyPage[]
// Les portraits de Mila sont communs à quatre leçons. Une page appartient
// à un seul dossier, quelle que soit la façon dont on l’ouvre.
export const familySections = {
  'a1-l02': ['familyWords', 'circleWords', 'familySheet', 'askSheet', 'familyTree', 'circleClues', 'familyLinks', 'presentFamily'],
  etatCivil: ['statusWords', 'lifeWords', 'lifeClues'],
  parente: ['kinWords', 'kinSheet', 'kinLinks'],
  portrait: ['looksWords', 'faceSheet', 'matchPortraits'],
  monVisage: ['faceWords', 'labelFace'],
  tenue: ['clothingWords', 'outsideWords', 'detailsWords', 'outfitSheet', 'clothingQuiz', 'outsideQuiz', 'detailsQuiz', 'findOutfit', 'describeGuest'],
} as const satisfies Record<string, readonly FamilyPage[]>
export const familyTopics = {
  'a1-l02': ['a1-l02', 'etatCivil', 'parente'],
  'a1-l21': ['portrait'],
  'a1-l23': ['monVisage'],
  'a1-l10': ['tenue'],
} as const
export function familyUnit(page: FamilyPage) {
  return (Object.keys(familySections) as (keyof typeof familySections)[])
    .find(key => (familySections[key] as readonly FamilyPage[]).includes(page))!
}
export function familyViews(id: string) {
  const units: readonly string[] = familyTopics[id as keyof typeof familyTopics] ?? []
  return familyOrder.filter(page => units.includes(familyUnit(page)))
}
export const isFamilyPage = (id: string): id is FamilyPage => Object.hasOwn(familyPages, id)
export const isLexicon = (id: string): id is keyof typeof lexiques => Object.hasOwn(lexiques, id)
export const familySection = (id: FamilyPage) =>
  isLexicon(id) ? 'Vocabulaire' : Object.hasOwn(fiches, id) ? 'Fiche' : 'Exercice'

export const portraits = {
  mila: 'Mila', jean: 'Jean', rosa: 'Rosa', marc: 'Marc', nina: 'Nina', leo: 'Léo', ines: 'Inès',
}
export type Person = keyof typeof portraits
export const portrait = (id: Person) => '/lib/images/grammaire/fle/famille/' + id + '.webp'

export const relatives = {
  rosa: ['la grand-mère', 'grand-mere'], jean: ['le grand-père', 'grand-pere'],
  nina: ['la mère', 'mere'], marc: ['le père', 'pere'],
  ines: ['la sœur', 'sœur'], leo: ['le frère', 'frère'],
} as const
export type Relative = keyof typeof relatives
export const relativeByWord = new Map<string, Relative>(
  (Object.keys(relatives) as Relative[]).map(id => [relatives[id][0], id]),
)
export const generations = [
  ['les grands-parents', 'grands-parents', 'rosa', 'jean'],
  ['les parents', 'parents', 'nina', 'marc'],
  ['la sœur et le frère', '', 'ines', 'leo'],
] as const

// Les six repères sont communs à la planche légendée et à la fiche muette.
// Coordonnées en pourcentage du portrait carré de Mila, sans recadrage.
export const landmarks = [
  { label: 'les cheveux', audio: 'objets/cheveux', x: 42, y: 19, left: true, line: 17 },
  { label: 'l’œil', audio: 'sante/oeil', x: 58, y: 44, left: false, line: 31 },
  { label: 'l’oreille', audio: 'corps/oreille', x: 32, y: 50, left: true, line: 45 },
  { label: 'le nez', audio: 'corps/nez', x: 51, y: 53, left: false, line: 54 },
  { label: 'la bouche', audio: 'corps/bouche', x: 46, y: 59, left: true, line: 70 },
  { label: 'le menton', audio: 'corps/menton', x: 51, y: 68, left: false, line: 79 },
]
export const features = [
  ['jean', 'la moustache', 'corps/moustache'], ['marc', 'la barbe', 'corps/barbe'],
  ['leo', 'les cheveux', 'objets/cheveux'], ['mila', 'le chignon', 'corps/chignon'],
] as const

// La situation est déclarée par la personne. Elle ne se déduit pas de son portrait.
export const statuses = [
  ['ines', 'célibataire', 'celibataire', 'Je suis célibataire. Je ne suis pas en couple.'],
  ['leo', 'en couple', 'en-couple', 'Je suis en couple avec Ana depuis deux ans.'],
  ['mila', 'fiancé / fiancée', 'fiance', 'Je suis fiancée. On se marie en juin.'],
  ['jean', 'marié / mariée', 'marie', 'Je suis marié avec Rosa depuis cinquante ans.'],
  ['marc', 'divorcé / divorcée', 'divorce', 'Nina et moi, nous ne sommes plus mariés. Je suis divorcé.'],
  ['rosa', 'le couple', 'couple', 'Jean et moi, nous formons un couple.'],
] as const

function clip(label: string, path: string) {
  return [label, '', '/lib/audio/vocabulaire/' + path + '.mp3']
}
export const familyAudio: Partial<Record<keyof typeof lexiques, string[][]>> = {
  familyWords: generations.flatMap(([group, file, a, b]) => [
    ...(file ? [clip(group, 'famille-personnes/' + file)] : []),
    ...[a, b].map(id => clip(relatives[id][0], 'famille-personnes/' + relatives[id][1])),
  ]),
  faceWords: [...landmarks.map(p => clip(p.label, p.audio)), ...features.map(([, word, file]) => clip(word, file))],
  statusWords: statuses.map(([, label, file]) => clip(label.split(' / ')[0], (file === 'couple' ? 'famille-personnes/' : 'famille/') + file)),
}
