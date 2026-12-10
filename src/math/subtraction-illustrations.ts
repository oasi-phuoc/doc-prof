import { withoutWrittenProblemTitle } from './falc-problems'
import { SHORT_PROBLEM_HOURS } from './short-problems'
import type { MathItem } from './types'

const subtractionIds = new Set([
  ...[
    'altitude-au-parking-et-au-belvedere',
    'boites-reservees-pour-un-atelier',
    'desistements-a-la-visite-du-jardin',
    'deux-livres-en-retour-a-la-bibliotheque',
    'deux-musiques-pour-le-spectacle',
    'difference-de-longueur-entre-deux-rubans',
    'ecart-de-score-au-jeu-d-adresse',
    'fin-d-inventaire-des-tabliers',
    'l-argent-des-courses-pour-le-gouter',
    'l-avance-du-train-regional',
    'l-objectif-du-carnet-de-croquis',
    'la-cible-du-prochain-tour',
    'la-collecte-des-deux-immeubles',
    'la-derniere-livraison-de-pains',
    'la-difference-de-prix-au-marche',
    'la-longueur-des-deux-parcours-a-velo',
    'la-reserve-de-velos-pour-les-prets',
    'le-jeu-des-quilles-au-dernier-lancer',
    'le-papier-apres-le-tirage-des-menus',
    'le-pont-le-plus-long-de-la-vallee',
    'le-reste-d-une-bande-de-tissu',
    'le-tiroir-des-cartes-vierges',
    'les-affiches-retirees-de-la-vitrine',
    'les-bouteilles-a-reunir-pour-le-tri',
    'les-gobelets-apres-le-repas',
    'les-perles-du-bracelet-de-vacances',
    'les-petites-annonces-a-corriger',
    'les-pinceaux-a-nettoyer',
    'les-savons-mis-a-secher',
    'poids-de-deux-sacs-de-materiel',
    'une-reserve-d-eau-apres-l-arrosage',
    'une-salle-videe-de-ses-tables',
  ].map(id => `illustration-${id}`),
  ...[2, 4, 6, 7, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 30]
    .map(number => `problemes-falc-addition-soustraction-${number}`),
  ...[5, 8, 16].map(number => `problemes-falc-plusieurs-etapes-${number}`),
  ...['departure', 'duration'].flatMap(question => [1, 2, 3].map(variant => `${SHORT_PROBLEM_HOURS}-${question}-${variant}`)),
  'wp-autre-en-a-moins',
  'wp-avant',
  'wp-blocs-de-plus',
  'wp-caches',
  'wp-de-moins',
  'wp-difference',
  'wp-fille-garcon',
  'wp-rendre',
  'wp-reste-donne',
  'wp2-apres-achat',
  'wp2-archet',
  'wp2-boucherie',
  'wp2-chemin',
  'wp2-collection-moins',
  'wp2-couleur-manquante',
  'wp2-de-plus-dans',
  'wp2-de-plus-que-lui',
  'wp2-depense-rendu',
  'wp2-ecart-mesures',
  'wp2-efface',
  'wp2-etages',
  'wp2-fiction-manquante',
  'wp2-garcons-ecole',
  'wp2-glacier',
  'wp2-main-oeuvre',
  'wp2-manque-pour-acheter',
  'wp2-pages-restantes',
  'wp2-part-de-lautre',
  'wp2-pas-du-groupe',
  'wp2-porte-monnaie',
  'wp2-prets',
  'wp2-prix-de-moins',
  'wp2-restaurant-rendre',
  'wp2-reste-ailleurs',
  'wp2-salaire',
  'wp2-tickets',
  'wp2-trajet',
  'wp2-trouvailles',
])

// Some sentences give two useful facts. Give each action its own caption.
const sentenceSplits = new Map<string, readonly [pattern: RegExp, first: string, second: string]>([
  ['illustration-altitude-au-parking-et-au-belvedere', [/^(.+) et le parking à (.+)\.$/u, '$1.', 'Le parking est à $2 d’altitude.']],
  ['illustration-ecart-de-score-au-jeu-d-adresse', [/^(.+) et Lev en obtient (.+)\.$/u, '$1.', 'Lev obtient $2 points.']],
  ['illustration-l-avance-du-train-regional', [/^(.+) et celui en train (.+)\.$/u, '$1.', 'Le trajet en train prend $2 minutes.']],
  ['illustration-la-collecte-des-deux-immeubles', [/^(.+), le second (.+)\.$/u, '$1.', 'Le second immeuble a réuni $2 paniers.']],
  ['illustration-la-difference-de-prix-au-marche', [/^(.+) et (.+) au suivant\.$/u, '$1.', 'Au stand suivant, un panier coûte $2.']],
  ['illustration-la-longueur-des-deux-parcours-a-velo', [/^(.+) et le (.+)\.$/u, '$1.', 'Le $2.']],
  ['problemes-courts-horaires-duration-3', [/^(.+) et arrive (.+)\.$/u, '$1.', 'Le tram arrive $2.']],
  ['wp2-ecart-mesures', [/^(.+), l’autre (.+)\.$/u, '$1.', 'L’autre chaussure mesure $2.']],
  ['wp2-etages', [/^(.+), puis continue (.+)\.$/u, '$1.', 'L’ascenseur continue $2.']],
  ['wp2-garcons-ecole', [/^(.+), dont (.+)\.$/u, '$1.', 'On compte $2 dans cette école.']],
  ['wp2-porte-monnaie', [/^(.+), l’autre (.+)\.$/u, '$1.', 'L’autre a $2.']],
])

const imageRoot = '/lib/images/maths/collections/problemes-illustres/actions/soustraction'
const sceneCounts = new Map([
  ['problemes-falc-plusieurs-etapes-5', 1],
  ['wp2-couleur-manquante', 1],
  ['problemes-falc-plusieurs-etapes-8', 3],
  ['wp2-boucherie', 3],
  ['wp2-de-plus-dans', 3],
  ['wp2-fiction-manquante', 3],
])

export function subtractionActionSequence(item: MathItem) {
  const short = item.shortProblem
  const id = item.problemTemplateId ?? (short?.type === SHORT_PROBLEM_HOURS
    ? `${SHORT_PROBLEM_HOURS}-${short.hourQuestion ?? 'duration'}-${short.variant + 1}` : '')
  if (!subtractionIds.has(id) || !item.prompt) return

  const statement = withoutWrittenProblemTitle(item.prompt)
  const sentences = statement.trim().split(/(?<=[.!?])\s+/u)
  const questionIndex = sentences.findIndex(sentence => sentence.endsWith('?'))
  if (questionIndex < 1) return

  const actionEnd = id === 'problemes-courts-horaires-duration-3' && sentences[1]?.startsWith('Pour écrire une information')
    ? 1 : questionIndex
  const facts = sentences.slice(0, actionEnd)
  const split = sentenceSplits.get(id)
  if (split) {
    const [pattern, first, second] = split
    if (pattern.test(facts[0])) facts.splice(0, 1, facts[0].replace(pattern, first), facts[0].replace(pattern, second))
  }
  if (facts.length !== (sceneCounts.get(id) ?? 2)) return

  return {
    scenes: facts.map((label, index) => ({
      image: `${imageRoot}/${id}-${index + 1}.webp`,
      label,
      scene: true as const,
    })),
    question: sentences.slice(actionEnd).join(' '),
  }
}
