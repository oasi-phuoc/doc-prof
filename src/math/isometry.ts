import figures from './isometry-figures.json'
import { ISOMETRY_GRID_SIZE } from './coord-reperage'
import { shuffle, type Rng } from './rng'
import type { MathItem } from './types'

type Point = readonly [number, number]
export type FigurePath = {
  points: readonly Point[]
  /** Pour un cercle, le seul point est son centre sur le quadrillage. */
  radius?: number
  holes?: readonly (readonly Point[])[]
  fill?: number
  stroke?: boolean
}

type FigureModel = {
  id: string
  label: string
  paths: readonly FigurePath[]
  basis?: readonly [Point, Point]
}

const savedFigureModels = figures as unknown as readonly FigureModel[]
// La sélection du catalogue est indépendante de la taille et de la précision
// des tracés source. Conserver les autres modèles pour les fiches enregistrées.
const selection = new Set([
  'voilier-devant-la-ville', 'maison-a-trois-fenetres', 'sapin-a-branches-etagees',
  'chien-de-profil', 'montgolfiere-a-motifs', 'baleine',
  'fusee-quadrillee', 'cerises', 'fusee-a-hublots-carres',
  'champignons-a-damier', 'escargot-en-escaliers', 'tete-dours-sur-un-quadrillage-en-biais',
  'oiseaux-et-montagnes', 'escalier-dans-un-carre', 'eventail-a-chevrons', 'insecte-allonge',
  'papillon-anguleux', 'petite-voiture', 'animal-a-sabots-carres',
  'maison-a-deux-fenetres', 'parapluie-dentele', 'araignee-a-corps-octogonal',
  'pendentif-octogonal', 'maison-avec-cheminee', 'poisson-a-il-carre',
  'tortue-a-carapace-octogonale', 'raquette-octogonale', 'robot-en-cases-grises',
  'fleur-a-petales-octogonaux', 'maison-a-toit-trapezoidal', 'animal-de-profil-sur-grille-oblique',
  'maison-au-soleil-et-palissade',
  'deux-tours-a-losanges', 'maison-a-losange-et-frise', 'patin-a-glace',
  'fusee-a-hublot-rond', 'bateau-a-quatre-hublots', 'tete-de-chat-geometrique',
  'papillon-a-points-sur-les-ailes', 'vaisseau-a-hublot-octogonal',
  'modele-elephant', 'modele-girafe', 'modele-lapin',
  'modele-renard', 'modele-hibou', 'modele-pingouin',
  'modele-canard', 'modele-crabe', 'modele-pieuvre',
  'modele-meduse', 'modele-abeille', 'modele-coccinelle',
  'modele-crocodile', 'modele-cygne', 'modele-chauve-souris',
  'modele-avion-de-ligne', 'modele-helicoptere', 'modele-locomotive-a-vapeur',
  'modele-bus', 'modele-tracteur', 'modele-camion-benne',
  'modele-velo', 'modele-trottinette', 'modele-sous-marin',
  'modele-cabine-de-telepherique', 'modele-moulin-a-vent', 'modele-phare-marin',
  'modele-chateau-fort', 'modele-pont-suspendu', 'modele-pyramides',
  'modele-tasse-fumante', 'modele-theiere', 'modele-reveil-a-deux-cloches',
  'modele-lampe-de-chevet', 'modele-cle', 'modele-cadenas',
  'modele-appareil-photo', 'modele-manette-de-jeu', 'modele-sac-a-dos',
  'modele-crayon', 'modele-livre-ouvert', 'modele-enveloppe',
  'modele-tee-shirt', 'modele-lunettes', 'modele-chaise',
  'modele-pomme-avec-feuille', 'modele-poire', 'modele-ananas',
  'modele-tranche-de-pasteque', 'modele-cornet-de-glace', 'modele-gateau-anniversaire',
  'modele-cactus-en-pot', 'modele-palmier-sur-un-ilot', 'modele-feuille-erable',
  'modele-bonhomme-de-neige', 'modele-cadeau-avec-ruban', 'modele-cerf-volant-a-noeuds',
  'modele-guitare', 'modele-coupe', 'modele-tente-de-camping',
  'modele-lion', 'modele-panda', 'modele-cochon',
  'modele-cerf', 'modele-souris', 'modele-herisson',
  'modele-ecureuil', 'modele-dromadaire', 'modele-lama',
  'modele-rhinoceros', 'modele-zebre', 'modele-koala',
  'modele-paon', 'modele-perroquet', 'modele-flamant',
  'modele-poussin', 'modele-grenouille', 'modele-serpent',
  'modele-etoile-de-mer', 'modele-dauphin',
  'modele-camion-de-pompiers', 'modele-depanneuse', 'modele-pelleteuse',
  'modele-camion-toupie', 'modele-grue-de-chantier', 'modele-ambulance',
  'modele-voiture-de-course', 'modele-tramway', 'modele-camion-de-glaces',
  'modele-caravane', 'modele-canoe', 'modele-bateau-pirate',
  'modele-bouee-de-sauvetage', 'modele-ancre-marine', 'modele-grande-roue',
  'modele-eolienne', 'modele-igloo', 'modele-tipi',
  'modele-pagode', 'modele-arc-de-triomphe',
  'modele-television-a-antennes', 'modele-ordinateur-portable', 'modele-casque-audio',
  'modele-telephone-a-cadran', 'modele-radio-portative', 'modele-montre-bracelet',
  'modele-ventilateur-sur-pied', 'modele-fer-a-repasser', 'modele-lave-linge',
  'modele-refrigerateur', 'modele-canape', 'modele-lit-avec-oreiller',
  'modele-baignoire', 'modele-arrosoir', 'modele-marteau',
  'modele-pinceau', 'modele-seau-de-peinture', 'modele-paire-de-ciseaux',
  'modele-equerre', 'modele-chariot-de-supermarche',
  'modele-fraise', 'modele-banane', 'modele-grappe-de-raisin',
  'modele-rondelle-de-citron', 'modele-carotte', 'modele-potiron',
  'modele-glace-sur-batonnet', 'modele-tablette-de-chocolat', 'modele-muffin',
  'modele-part-de-pizza', 'modele-fromage-a-trous', 'modele-hamburger',
  'modele-oeuf-au-plat', 'modele-verre-a-paille', 'modele-casserole',
  'modele-fourchette-et-couteau', 'modele-rouleau-a-patisserie', 'modele-bouteille-de-lait',
  'modele-grille-pain', 'modele-bol-de-cereales',
  'modele-couronne', 'modele-haut-de-forme', 'modele-bonnet-a-pompon',
  'modele-moufle', 'modele-echarpe', 'modele-noeud-papillon',
  'modele-short', 'modele-robe', 'modele-botte-de-pluie',
  'modele-sac-a-main', 'modele-planche-a-roulettes', 'modele-haltere',
  'modele-panier-de-basket', 'modele-volant-de-badminton', 'modele-ballon-de-football-americain',
  'modele-tambour', 'modele-clavier-de-piano', 'modele-notes-de-musique',
  'modele-clap-de-cinema', 'modele-chapiteau-de-cirque',
  'modele-tigre', 'modele-vache', 'modele-chien-oreilles',
  'modele-raton-laveur', 'modele-mouton', 'modele-chevre',
  'modele-kangourou', 'modele-dinosaure-long-cou', 'modele-stegosaure',
  'modele-coq', 'modele-pelican', 'modele-toucan',
  'modele-phoque', 'modele-requin', 'modele-hippocampe',
  'modele-raie-manta', 'modele-homard', 'modele-fourmi',
  'modele-sauterelle', 'modele-cameleon',
  'modele-tour-eiffel', 'modele-big-ben', 'modele-tour-de-pise',
  'modele-pont-de-pierre', 'modele-eglise-a-clocher', 'modele-kiosque-de-jardin',
  'modele-gare-avec-horloge', 'modele-boutique', 'modele-immeuble-a-balcons',
  'modele-feu-de-circulation', 'modele-lampadaire', 'modele-banc-public',
  'modele-boite-aux-lettres', 'modele-puits', 'modele-fontaine-a-etages',
  'modele-toboggan', 'modele-balancoire', 'modele-montagnes-russes',
  'modele-dirigeable', 'modele-avion-a-helice',
  'modele-tournevis', 'modele-cle-plate', 'modele-scie-a-main',
  'modele-pince-universelle', 'modele-perceuse', 'modele-escabeau',
  'modele-brouette', 'modele-pelle', 'modele-rateau',
  'modele-balai', 'modele-metre-ruban', 'modele-fiole-conique',
  'modele-microscope', 'modele-loupe', 'modele-aimant-en-u',
  'modele-pot-a-crayons', 'modele-stylo-plume', 'modele-calculatrice',
  'modele-globe-terrestre', 'modele-palette-de-peintre',
  'modele-tulipe', 'modele-tournesol', 'modele-bouquet-dans-un-vase',
  'modele-plante-verte-en-pot', 'modele-chene', 'modele-pommier',
  'modele-saule-pleureur', 'modele-gland-et-feuille', 'modele-trefle-quatre-feuilles',
  'modele-bambous', 'modele-sapin-de-noel', 'modele-citrouille-halloween',
  'modele-volcan-eruption', 'modele-nuage-orage', 'modele-arc-en-ciel',
  'modele-flocon-de-neige', 'modele-croissant-de-lune', 'modele-soleil-couchant',
  'modele-planete-a-anneaux', 'modele-etoile-filante',
  'modele-de-a-jouer', 'modele-domino', 'modele-pion-dechecs',
  'modele-piece-de-puzzle', 'modele-ballon-de-football', 'modele-but-de-football',
  'modele-boule-et-quille-de-bowling', 'modele-luge', 'modele-masque-et-tuba',
  'modele-chateau-de-sable', 'modele-medaille', 'modele-masque-de-carnaval',
  'modele-telescope', 'modele-cheval-a-bascule', 'modele-trompette',
  'modele-xylophone', 'modele-microphone', 'modele-ballons-de-fete',
  'modele-bougie', 'modele-coffre-au-tresor',
])
export const isometryFigures = savedFigureModels.filter(({ id }) => selection.has(id))
const figuresById = new Map(savedFigureModels.map(figure => [figure.id, figure]))

type Operation = 'copy' | 'enlarge' | 'reduce' | 'translate' | 'rotate' | 'reflect' | 'half-turn'
export const COPY_GRID_EXERCISE = 'figures-reproduire'
const operations = new Map<string, Operation>([
  [COPY_GRID_EXERCISE, 'copy'],
  ['figures-agrandir', 'enlarge'],
  ['transformations-reduire', 'reduce'],
  ['transformations-translation', 'translate'],
  ['transformations-quart-tour', 'rotate'],
  ['transformations-symetrie-quadrillage', 'reflect'],
  ['transformations-demi-tour-quadrillage', 'half-turn'],
])

const operationFor = (type: string) => operations.get(type)
export const isIsometryExercise = (type: string) => operationFor(type) !== undefined

export type IsometryPractice = {
  modelId: string
  operation: Operation
  variant: string
  reverse?: boolean
}

export const isometryModelsFor = (_operation: Operation) => isometryFigures

const gridVariants = { grille: 'Quadrillage', amorce: 'Avec un premier trait', points: 'Quadrillage à points', repere: 'Repère gradué' }
export const DEFAULT_ISOMETRY_VARIANT = 'grille'

export function isometryVariants(type: string): Record<string, string> | undefined {
  switch (operationFor(type)) {
    case 'copy':
    case 'enlarge': return {
      amorce: gridVariants.amorce,
      repere: gridVariants.repere,
      grille: gridVariants.grille,
      points: gridVariants.points,
    }
    case 'reflect': return { ...gridVariants, horizontal: 'Axe horizontal' }
    case 'reduce':
    case 'rotate':
    case 'translate':
    case 'half-turn': return gridVariants
  }
}

const instructions: Record<Operation, string> = {
  copy: 'Reproduisez le modèle sur le quadrillage de réponse.',
  enlarge: 'Reproduisez le modèle sur le grand quadrillage. Comptez le même nombre de carreaux.',
  reduce: 'Reproduisez le modèle en divisant toutes les longueurs par deux.',
  translate: 'Déplacez chaque point de la figure selon la flèche.\nTracez la figure obtenue.',
  rotate: 'Faites tourner la figure d’un quart de tour autour du point O.\nSuivez le sens indiqué.',
  reflect: 'Dessinez le reflet de la figure de l’autre côté de l’axe.',
  'half-turn': 'Faites tourner la figure d’un demi-tour autour du point O.\nTracez la figure obtenue.',
}

export function isometryItems(type: string, count: number, rng: Rng, requestedVariant?: string) {
  const operation = operationFor(type)
  const variants = isometryVariants(type)
  if (!operation || !variants) return
  const variant = requestedVariant && Object.hasOwn(variants, requestedVariant) ? requestedVariant : DEFAULT_ISOMETRY_VARIANT
  const models = shuffle(rng, isometryModelsFor(operation))
  return {
    instruction: variant === 'amorce' ? `${instructions[operation]}\nAidez-vous du trait déjà tracé.` : instructions[operation],
    items: models.slice(0, count).map((model): MathItem => ({
      layout: 'symmetry-grid',
      answer: '',
      isometry: { modelId: model.id, operation, variant, reverse: operation === 'rotate' && rng() < 0.5 },
    })),
  }
}

type Transform = (point: Point) => Point
export type GridPanel = {
  x: number
  y: number
  columns: number
  rows: number
  basis: readonly [Point, Point]
  label?: string
}

const squareBasis = [[1, 0], [0, 1]] as const
const offset = (x: number, y: number, scale = 1): Transform => ([px, py]) => [x + px * scale, y + py * scale]
export const projectGridPoint = ({ x, y, basis: [u, v] }: GridPanel, [px, py]: Point): Point =>
  [x + px * u[0] + py * v[0], y + px * u[1] + py * v[1]]

const movePaths = (paths: readonly FigurePath[], transform: Transform, scale = 1) => paths.map(path => ({
  ...path,
  radius: path.radius == null ? undefined : path.radius * scale,
  points: path.points.map(transform),
  holes: path.holes?.map(hole => hole.map(transform)),
}))

export function isometryDrawing(practice: IsometryPractice) {
  const model = figuresById.get(practice.modelId)
  if (!model) return
  const { operation, variant, reverse } = practice
  const size = ISOMETRY_GRID_SIZE
  const middle = size / 2
  const panel = (y = 0, label?: string): GridPanel =>
    ({ x: 0, y, columns: size, rows: size, basis: squareBasis, label })
  const pair = operation === 'copy' || operation === 'reduce' || operation === 'enlarge'
  const enlargement = operation === 'enlarge' ? 2 : 1
  const panels = operation === 'enlarge'
    ? [panel(0, 'Modèle'), { ...panel(0, 'Reproduction agrandie'), x: size + 4, basis: [[enlargement, 0], [0, enlargement]] as const }]
    : pair ? [panel(0, 'Modèle'), panel(size + 2.6, 'À tracer')] : [panel()]

  // Reconstituer les silhouettes issues d’une grille oblique dans le plan
  // avant de les centrer. Les contours et leurs évidements restent solidaires.
  const lattice = { ...panel(), basis: model.basis ?? squareBasis }
  const paths = movePaths(model.paths, point => projectGridPoint(lattice, point))
  const vertices = paths.flatMap(({ points, holes = [], radius }) => {
    if (!radius) return [...points, ...holes.flat()]
    const [x, y] = points[0]!
    // Les bords arrondis ne doivent pas décaler les sommets du contour.
    const reach = Math.ceil(radius)
    return [[x - reach, y - reach], [x + reach, y + reach]] as Point[]
  })
  const xs = vertices.map(([x]) => x)
  const ys = vertices.map(([, y]) => y)
  const left = Math.min(...xs), top = Math.min(...ys)
  const width = Math.max(...xs) - left, height = Math.max(...ys) - top
  const horizontal = operation === 'reflect' && variant === 'horizontal'
  const quarter = operation === 'rotate'
  // Garder le même facteur sur les deux axes. Les très grandes silhouettes
  // peuvent toucher l’axe de symétrie, sans empiéter sur l’autre moitié.
  const stacked = horizontal || (operation === 'translate' || operation === 'half-turn') && width > height
  const span = stacked ? height : width
  const across = stacked ? width : height
  const limit = pair ? Math.max(width, height)
    : quarter ? width + height : Math.max(2 * span, across + (operation === 'translate' ? 5 : 0))
  const available = pair ? size : size - 1
  const scale = limit <= available ? 1 : limit <= 2 * size ? .5 : available / limit
  const answerScale = operation === 'reduce' ? scale / 2 : scale
  // Déplacer toute la figure d’un seul bloc. Une largeur impaire exige
  // une case de marge de plus d’un côté pour rester sur les intersections.
  const snap = (value: number, k = scale) => Math.round(value / k) * k
  const centered = (x: number, y: number, k: number) =>
    offset(snap(x - width * k / 2, k) - left * k, snap(y - height * k / 2, k) - top * k, k)
  let source = centered(middle, middle, scale)
  let target = centered(middle, middle, answerScale)
  let axis: [Point, Point] | undefined
  let center: Point | undefined
  let slide: [Point, Point] | undefined

  if (quarter) {
    const w = width * scale, h = height * scale
    const gap = Math.min(2, size - w - h)
    const firstX = snap((size - gap - w - h) / 2) + w / 2
    const firstY = snap(middle - h / 2) + h / 2
    let lastX = Math.min(size - h, snap((size + gap + w - h) / 2)) + h / 2
    let lastY = snap(middle - w / 2) + w / 2
    const direction = reverse ? -1 : 1
    // Les deux coordonnées du pivot ont la même parité sur le quadrillage.
    // Ajuster la place de la réponse d'un pas si O tombe entre deux nœuds.
    if (!Number.isInteger((firstX + lastX - direction * (lastY - firstY)) / (2 * scale))) {
      if (gap > scale) lastX -= scale
      else lastY += lastY > middle ? -scale : scale
    }
    const pivotX = (firstX + lastX - direction * (lastY - firstY)) / 2
    const pivotY = (firstY + lastY + direction * (lastX - firstX)) / 2
    center = [pivotX, pivotY]
    source = centered(firstX, firstY, scale)
    target = point => {
      const [x, y] = source(point)
      return [pivotX - direction * (y - pivotY), pivotY + direction * (x - pivotX)]
    }
  } else if (!pair) {
    const delta = Math.min(middle, Math.ceil(span * scale) + (operation === 'translate' ? 1 : 2 * scale))
    const shift = operation === 'translate' ? Math.min(2, Math.floor(size - across * scale)) : 0
    const dx = stacked ? shift : delta, dy = stacked ? delta : shift
    source = centered(middle - dx / 2, middle - dy / 2, scale)
    if (operation === 'translate') {
      target = point => {
        const [x, y] = source(point)
        return [x + dx, y + dy]
      }
      const a = stacked ? 1 : Math.round(middle - dx / 2)
      const b = stacked ? Math.round(middle - dy / 2) : 1
      slide = [[a, b], [a + dx, b + dy]]
    } else if (operation === 'half-turn') {
      center = [middle, middle]
      target = point => {
        const [x, y] = source(point)
        return [size - x, size - y]
      }
    } else {
      axis = horizontal ? [[0, middle], [size, middle]] : [[middle, 0], [middle, size]]
      target = point => {
        const [x, y] = source(point)
        return horizontal ? [x, size - y] : [size - x, y]
      }
    }
  }
  const original = movePaths(paths, source, scale)
  const solution = movePaths(paths, point => projectGridPoint(panels.at(-1)!, target(point)), answerScale * enlargement)
  const lines = solution.filter(path => path.stroke !== false)
  const segments = (lines.length ? lines : solution).flatMap(({ points }) =>
    points.slice(1).map((end, index) => ({ start: points[index]!, end })))
  const longest = segments.reduce<typeof segments[number] | undefined>((best, segment) => {
    const length = ({ start, end }: typeof segment) => Math.hypot(end[0] - start[0], end[1] - start[1])
    return !best || length(segment) > length(best) ? segment : best
  }, undefined)
  return { label: model.label, panels, original, solution, axis, center, slide,
    starter: variant === 'amorce' ? longest : undefined, dots: variant === 'points', axes: variant === 'repere' }
}
