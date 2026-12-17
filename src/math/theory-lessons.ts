import { OPERATION_PROPERTIES_TOPIC, type OperationPropertyDiagram } from './operation-properties'
import { operationPropertiesTheory } from './operation-properties-theory'
import { geometryCurriculumLessons } from './geometry-curriculum-lessons'
import { COMPLETE_FIGURES, SHAPE_REASONS } from './figure-construction'
import { DESCRIPTION_WORKSHOP } from './geometry-workshop'
import { visualShapesTheory } from './visual-shapes-theory'
import { PYTHAGORAS_TOPIC } from './pythagoras'
import { pythagorasTheory } from './pythagoras-theory'
import { PRIORITIES_TOPIC } from './power-practice'
import { COMPARISON_THEORY, COMPARISON_TOPIC } from './comparison'
import { CHART_TOPIC, type ReadingChart } from './reading-charts'
import { readingChartTheory } from './reading-chart-theory'
import { MEASUREMENT_TOPIC } from './measurement-pictures'
import { CONNECT_NUMBERS, FRENCH_NUMBER_THEORY } from './number-reading'
import { COUNT_COLLECTIONS } from './counting-collections'
import { countingTypes } from './counting'
import { mathGlossaryBank } from './glossary-banks'
import { mathTheorySupplements as extra } from './theory-supplements'
import { simpleArithmeticTheory as simple } from './simple-arithmetic-theory'
import { equationTheory } from './equation-theory'
import { curriculumTheory } from './curriculum-theory'
import { subtractionTheoryForType, type SubtractionTheoryDetails } from './subtraction-theory'
import { mathTheorySequence } from './theory-sequence'
import { geometryTheoryDetails } from './geometry-theory-content'
import { measurementTheoryParts, solidPlanTheoryParts } from './geometry-foundations-theory'
import { ALL_PROPERTIES_THEORY, MIXED_PROPERTIES, SHAPE_PROPERTIES_REVIEW, SHAPE_PROPERTIES_TOPIC, shapePropertyLesson, shapePropertyType, shapeStudies } from './shape-properties'
import type { Figure, FigureDims, MathItem } from './types'
import { additionTheoryContent } from './addition-theory-content'
import { additionIntroduction } from './addition-theory-introduction'

export type MathTheoryRole = 'given' | 'step' | 'result'

export type MathTheoryExplanationTable = {
  introduction: string
  headers: string[]
  rows: string[][]
  widths?: number[]
}

export type MathTheoryGeometryGuide = {
  examplesTitle?: string
  objectives: readonly string[]
  recall: string
  context: string
  examples: readonly {
    label: string
    text: string
    calculation: string
    ruler?: NonNullable<MathItem['rulerSegment']>
  }[]
}

export type MathTheoryGuideDetails = {
  numeral: string
  warning: string
  takeaway: string
  page?: { number: number; total: number }
  geometry?: MathTheoryGeometryGuide
}

export type MathTheoryLesson = {
  illustratedKey?: string
  shapeSummary?: string[]
  title: string
  heading?: string
  goal: string
  words: Array<[word: string, definition: string, role?: MathTheoryRole, image?: { src: string; alt: string }]>
  steps: string[]
  example: string
  exampleInDiscovery?: true
  studyContextAboveVisual?: true
  studyExplanationTables?: MathTheoryExplanationTable[]
  studyPractice?: Extract<import('@/francais/grammar-theory').GrammarTheoryBlock, { kind: 'practice' }>
  studyTakeaway?: string
  studyWordWidths?: number[]
  visualAlt: string
  visualSrc?: string
  hideVisual?: boolean
  illustration?: string
  illustrations?: readonly { key: string; title: string; alt: string }[]
  studyDiagram?: import('./measurement-workshop').MeasurementWorkshop
  guideFigure?: { type: Figure; dims?: FigureDims }
  guide?: MathTheoryGuideDetails
  subtraction?: SubtractionTheoryDetails
  numberWords?: boolean | 'discovery' | 'writing'
  numberStudy?: { kind: 'place-value' | 'parity'; page: 1 | 2 }
  placeValueWithZero?: true
  singleStudyPage?: true
  additionSheet?: { lesson: AdditionTheoryKind; page: 1 | 2 }
  multiplicationTables?: true
  jumps?: { start: number; moves: number[] }
  operationPropertyImage?: OperationPropertyDiagram
  chart?: ReadingChart
  showChartSolution?: true
}

type MathTheoryCourse = MathTheoryLesson & { continuation?: MathTheoryLesson[] }

const multiplicationTables: MathTheoryLesson = {
  title: 'Tables de multiplication de 1 à 12',
  goal: '', words: [], steps: [], example: '', visualAlt: '',
  multiplicationTables: true, singleStudyPage: true,
}

export const MATH_THEORY_PREFIX = 'math-theorie-'
export const ARCHIVED_WRITE_NUMBERS_THEORY = `${MATH_THEORY_PREFIX}nombres-ecrire`
export const ARCHIVED_COUNT_SHAPES_THEORY = `${MATH_THEORY_PREFIX}nombres-compter`
export const ARCHIVED_NUMBER_COMPARISON_THEORY = `${MATH_THEORY_PREFIX}nombres-comparer`
export const ARCHIVED_TURNED_SHAPES_THEORY = `${MATH_THEORY_PREFIX}figures-formes-tournees`
export const ARCHIVED_OBJECT_SHAPES_THEORY = `${MATH_THEORY_PREFIX}figures-objets`
export const ARCHIVED_CAPACITY_THEORY = `${MATH_THEORY_PREFIX}${MEASUREMENT_TOPIC}-contenance`
export const ARCHIVED_RELIEF_THEORY = `${MATH_THEORY_PREFIX}reperage-courbes-niveau`
const archivedExpressionUnits = new Set(['lire-et-ecrire', 'puissances', 'double-distributivite', 'equivalence'])
const archivedPowerUnits = new Set(['dix', 'chaines', 'situations'])
export const ARCHIVED_POWER_THEORIES = [...archivedPowerUnits].map(id => `${MATH_THEORY_PREFIX}puissances-${id}`)
export const ARCHIVED_EXPRESSION_THEORIES = [...archivedExpressionUnits].map(id => `${MATH_THEORY_PREFIX}expressions-${id}`)
export const ARCHIVED_ROUNDING_HUNDRED_THEORY = `${MATH_THEORY_PREFIX}estimation-centaine`
export const ARCHIVED_SOLID_TOP_THEORY = `${MATH_THEORY_PREFIX}vues-solides-dessus`
export const ARCHIVED_THREE_SOLID_VIEWS_THEORY = `${MATH_THEORY_PREFIX}vues-solides-trois-vues`
export const ARCHIVED_ASSEMBLE_SOLID_THEORY = `${MATH_THEORY_PREFIX}vues-solides-assembler`
export const ARCHIVED_HIDDEN_CUBES_THEORY = `${MATH_THEORY_PREFIX}vues-solides-cubes-caches`
export const ARCHIVED_MULTIPLES_COMMON_THEORY = `${MATH_THEORY_PREFIX}multiples-communs`
export const ARCHIVED_EQUATION_ADDITION_THEORY = `${MATH_THEORY_PREFIX}equations-addition-membres`
export const ARCHIVED_ROOT_CUBIC_THEORY = `${MATH_THEORY_PREFIX}racines-cubiques`
export const ARCHIVED_RELATIVE_OPERATIONS_THEORY = `${MATH_THEORY_PREFIX}relatifs-deplacements`
const archivedConversionUnits = new Set(['regle', 'instruments', 'comparer', 'frises', 'aires-volumes', 'masses-capacites'])
export const ARCHIVED_CONVERSION_THEORIES = [...archivedConversionUnits].map(id => `${MATH_THEORY_PREFIX}conversions-${id}`)

export const ADDITION_THEORY = {
  introduction: { id: `${MATH_THEORY_PREFIX}addition`, content: additionIntroduction },
  decomposition: { id: `${MATH_THEORY_PREFIX}addition-decomposition`, content: additionTheoryContent.decomposition },
  trou: { id: `${MATH_THEORY_PREFIX}addition-trou`, content: additionTheoryContent.trou },
  colonne: { id: `${MATH_THEORY_PREFIX}addition-colonne`, content: additionTheoryContent.colonne },
} as const

type AdditionTheoryKind = keyof typeof ADDITION_THEORY

const additionTheoryByType = new Map<string, AdditionTheoryKind>(
  (Object.keys(ADDITION_THEORY) as AdditionTheoryKind[]).map((lesson) => [ADDITION_THEORY[lesson].id, lesson]),
)

export function additionTheoryCourse(typeId: string): MathTheoryCourse | undefined {
  const lesson = additionTheoryByType.get(typeId)
  if (!lesson) return undefined
  const { content } = ADDITION_THEORY[lesson]
  const { title } = content
  return {
    title,
    example: content.ruleExample,
    goal: content.objectives.join('\n'),
    words: content.words.map(({ term, meaning }) => [term, meaning]),
    steps: [],
    visualAlt: 'Léa et Karim montrent des objets pour expliquer le calcul.',
    additionSheet: { lesson, page: 1 },
    continuation: [{
      title,
      example: '',
      goal: content.summary.join('\n'),
      words: [],
      steps: [...content.worked],
      visualAlt: 'Les étapes du calcul.',
      additionSheet: { lesson, page: 2 },
    }],
  }
}

const baseTheoryLessons: Record<string, MathTheoryCourse> = {
  [PYTHAGORAS_TOPIC]: pythagorasTheory,
  [OPERATION_PROPERTIES_TOPIC]: operationPropertiesTheory,
  [CHART_TOPIC]: readingChartTheory,
  [COMPARISON_TOPIC]: {
    title: 'Comparer des nombres',
    goal: 'Je compare deux nombres.\nJe choisis le signe <, = ou >.',
    words: [
      ['<', 'Est plus petit que.'],
      ['=', 'Est égal à.'],
      ['>', 'Est plus grand que.'],
    ],
    steps: ['Compter les objets de chaque groupe.', 'Compare les deux nombres.', 'Lis la comparaison de gauche à droite.'],
    example: '5 > 4',
    visualAlt: 'Salomé tient cinq livres et Minh en tient quatre.',
  },
  [MEASUREMENT_TOPIC]: {
    title: 'Mesurer avec une règle',
    goal: 'Je mesure la longueur d’un segment en centimètres.',
    words: [
      ['Longueur', 'La distance entre deux points.'],
      ['Centimètre', 'Une unité de longueur. On écrit cm.'],
      ['Graduation', 'Un trait sur la règle.'],
    ],
    steps: ['Pose la règle le long du segment.', 'Place le zéro sous le premier point.', 'Lis la graduation sous le deuxième point.'],
    example: 'Le segment mesure 5 cm.',
    visualAlt: 'Une règle graduée. Le segment commence à zéro et se termine à cinq centimètres.',
  },
  nombres: {
    title: 'Unité, dizaine et centaine',
    goal: 'Une centaine vaut 100 unités. Une dizaine vaut 10 unités.',
    words: [],
    steps: [
      'Je lis les colonnes de gauche à droite. Dans 243, je vois 2 centaines, 4 dizaines et 3 unités.',
      'Dans 203, je vois 2 centaines, 0 dizaine et 3 unités. Le zéro garde la place des dizaines.',
      'Dans 240, le zéro est à droite. Il indique que le nombre contient 0 unité en dehors des dizaines et des centaines.',
    ],
    example: '243 = 200 + 40 + 3. 203 = 200 + 0 + 3. 240 = 200 + 40 + 0.',
    studyTakeaway: 'Le zéro indique une colonne vide. Sa place permet de distinguer 203 et 230.',
    visualAlt: 'Le tableau compare les centaines, les dizaines et les unités de 243, 203 et 240.',
    illustration: 'nombres',
    placeValueWithZero: true,
    continuation: [extra.compareWhole],
  },
  addition: {
    ...simple.addition,
    continuation: [simple.additionGap, {
      title: 'L’addition en colonnes',
      heading: 'Comment additionner ?',
      goal: 'Je réunis deux quantités pour trouver le total.',
      words: [['Retenue', 'La dizaine que j’ajoute à gauche, dans cet exemple.', 'step'], ['Somme', 'Le résultat de l’addition.', 'result']],
      steps: ['Je place les unités sous les unités.', 'Je calcule 7 + 5 = 12.', 'J’écris 2 unités. Je reporte 1 dizaine à gauche.', 'Je calcule 2 + 1 + 1 = 4 dizaines.'],
      example: 'La somme de 27 et 15 est 42.',
      visualAlt: 'Addition posée. Le 1 entouré au-dessus des dizaines est la retenue. Le résultat 42 est encadré.',
      illustration: 'addition',
    }],
  },
  soustraction: {
    ...simple.subtraction,
    continuation: [simple.subtractionGap, {
      title: 'Poser une soustraction',
      heading: 'Que faire quand les unités manquent ?',
      goal: 'Je peux échanger 1 dizaine contre 10 unités.',
      words: [['Échange', 'Je change 1 dizaine en 10 unités.', 'step'], ['Différence', 'Le résultat de la soustraction.', 'result']],
      steps: ['Je place les unités sous les unités.', 'Avec 2 unités, je ne peux pas en enlever 7.', 'J’échange 1 dizaine. Il reste 3 dizaines et j’ai 12 unités.', 'Je calcule 12 − 7 = 5 et 3 − 1 = 2.'],
      example: '42 − 17 = 25. Je vérifie avec 25 + 17 = 42.',
      visualAlt: 'Dans 42, 4 dizaines et 2 unités deviennent 3 dizaines et 12 unités. En enlevant 17, il reste 25.',
      illustration: 'soustraction',
    }, extra.exchangeZero],
  },
  estimation: {
    title: 'Arrondir à la dizaine',
    heading: 'Quelle dizaine est la plus proche ?',
    goal: 'Je cherche la dizaine la plus proche.',
    words: [['Nombre de départ', 'Le nombre que je veux arrondir.', 'step'], ['Nombre arrondi', 'La dizaine que je choisis.', 'result'], ['≈', 'Veut dire « à peu près égal à ».']],
    steps: ['Je place 47 entre 40 et 50.', 'Je compte les pas jusqu’à 40 et jusqu’à 50.', '47 est plus proche de 50. Je choisis 50.'],
    example: '47 ≈ 50. Si le nombre est juste au milieu, je choisis la dizaine du dessus.',
    visualAlt: 'Sur la droite, 47 se trouve à 7 pas de 40 et à 3 pas de 50.',
    illustration: 'estimation',
    continuation: [extra.roundHundred],
  },
  multiplication: {
    ...simple.multiplication,
    continuation: [multiplicationTables, simple.multiplicationGap, extra.multiplyOneDigit, extra.multiplyTwoDigits],
  },
  division: {
    ...simple.division,
    continuation: [simple.divisionGap, {
      title: 'Partager en parts égales',
      heading: 'Combien reçoit chaque groupe ?',
      goal: 'Chaque groupe reçoit la même quantité.',
      words: [['Dividende', 'Le nombre à partager. Ici, 14.', 'given'], ['Diviseur', 'Ici, le nombre de groupes. Il y en a 4.', 'step'], ['Quotient', 'Le nombre reçu dans chaque groupe. Ici, 3.', 'result'], ['Reste', 'Ce qui est encore à côté. Ici, 2.', 'given']],
      steps: ['Je distribue les jetons dans 4 groupes.', 'Chaque groupe reçoit 3 jetons.', 'Je compte les 2 jetons restés à côté.'],
      example: 'Je vérifie avec 4 × 3 + 2 = 14.',
      visualAlt: 'Les 14 jetons forment quatre groupes de trois. Deux jetons, à l’extérieur, forment le reste.',
      illustration: 'division',
    }, extra.longDivision, extra.zeroInQuotient],
  },
  problemes: {
    title: 'Théorie',
    heading: 'Que faut-il trouver ?',
    goal: 'La question me dit ce que je dois trouver.',
    words: [['Données', 'Les informations utiles au calcul.', 'given'], ['Question', 'Ce que je cherche.', 'step'], ['Réponse', 'La phrase qui répond à la question.', 'result']],
    steps: ['Je lis la question.', 'Je repère les nombres utiles : 4 crayons et 3 crayons.', 'Je choisis le calcul et j’écris une réponse.'],
    example: 'Lina a 4 crayons. Elle reçoit 3 crayons. Elle a maintenant 7 crayons.',
    visualAlt: 'Quatre crayons et trois nouveaux crayons sont reliés à la question. La réponse encadrée est 7 crayons.',
    illustration: 'problemes',
    continuation: [simple.more, simple.less, simple.comparison],
  },
  multiples: {
    title: 'Multiples et diviseurs',
    heading: 'Quels nombres sont dans les deux listes ?',
    goal: 'Je choisis la bonne liste pour ce que je cherche.\nJe peux trouver un nombre commun à deux listes.',
    words: [
      ['Multiple', 'Le résultat d’une multiplication par un entier.', 'given'],
      ['Commun', 'Présent dans les deux listes.', 'step'],
      ['PPMC', 'Le plus petit multiple commun positif.', 'result'],
      ['PGDC', 'Le plus grand diviseur commun.', 'step'],
    ],
    steps: [
      'J’écris les multiples de 4 et de 6.',
      'Je choisis le plus petit multiple commun positif, 12. C’est le PPMC.',
      'J’écris les diviseurs de 4 et de 6. Je repère 1 et 2 dans les deux listes.',
      'Je choisis le plus grand diviseur commun, 2. C’est le PGDC.',
    ],
    example: 'Le PPMC de 4 et de 6 est 12. Le PGDC de 4 et de 6 est 2.',
    visualAlt: 'Les multiples de 4 sont 4, 8, 12, 16 et ainsi de suite. Ceux de 6 sont 6, 12, 18, 24 et ainsi de suite. Le PPMC est 12. Le dessin montre les diviseurs 2 et 4 pour 4, puis 2, 3 et 6 pour 6. Le PGDC est 2.',
    illustration: 'multiples',
  },
  fractions: {
    title: 'Lire une fraction',
    heading: 'Combien de parts sont prises ?',
    goal: 'Une fraction peut montrer des parts égales.',
    words: [['Numérateur', 'Le nombre du haut. Il dit combien de parts je prends.', 'step'], ['Dénominateur', 'Le nombre du bas. Il dit combien il y a de parts en tout.', 'result']],
    steps: ['Je vérifie que toutes les parts ont la même taille.', 'Je compte les 4 parts en tout.', 'Je compte les 3 parts hachurées.'],
    example: 'J’écris 3/4. Je lis « trois quarts ».',
    visualAlt: 'Une bande est partagée en quatre parts égales. Les trois parts hachurées sont reliées au 3. La bande entière est reliée au 4.',
    illustration: 'fractions',
  },
  decimaux: {
    title: 'Additionner des décimaux',
    heading: 'Comment aligner les virgules ?',
    goal: 'La virgule sépare les unités des dixièmes.',
    words: [['Virgule', 'Le signe placé après les unités.', 'step'], ['Dixième', 'Une des 10 parts égales d’une unité.', 'given'], ['Centième', 'Une des 100 parts égales d’une unité.', 'result']],
    steps: [
      'J’écris 1,2 sous la forme 1,20. La valeur est la même.',
      'Je pose les nombres l’un sous l’autre. J’aligne les virgules.',
      'Je commence par les centièmes. Je continue vers la gauche.',
      'Je place la virgule du résultat sous les deux autres virgules.',
    ],
    studyExplanationTables: [{
      introduction: 'Je pose aussi 57,9 + 2,4. Cette addition a deux retenues.',
      headers: ['Colonne', 'Ce que je fais'],
      widths: [26, 74],
      rows: [
        ['Dixièmes', '9 + 4 = 13. J’écris 3. Je reporte 1 dans les unités.'],
        ['Unités', '7 + 2 + 1 = 10. J’écris 0. Je reporte 1 dans les dizaines.'],
        ['Dizaines', '5 + 1 = 6. J’écris 6. Je lis 60,3.'],
      ],
    }],
    example: '1,20 + 0,35 = 1,55. 57,9 + 2,4 = 60,3.',
    visualAlt: 'Les virgules de 1,20, 0,35 et 1,55 sont alignées. Les chiffres occupent les colonnes unités, dixièmes et centièmes.',
    illustration: 'decimaux',
    continuation: [extra.decimalLine, extra.compareDecimals, extra.subtractDecimals,
      extra.multiplyDecimals, extra.divideDecimals, extra.decimalDivisor],
  },
  proportionnalite: {
    title: 'Trouver un prix proportionnel',
    heading: 'Combien coûte une seule bouteille ?',
    goal: 'Chaque jus coûte le même prix.',
    words: [['Prix pour un jus', 'Le prix d’une seule bouteille.', 'step'], ['Prix total', 'Le prix de toutes les bouteilles.', 'result']],
    steps: ['Je lis le prix de 2 jus : 6 CHF.', 'Je divise par 2. Un jus coûte 3 CHF.', 'Je multiplie 3 CHF par 4.'],
    studyExplanationTables: [{
      introduction: 'Je peux aussi faire une règle de trois./nJe connais le prix de 2 jus. Je cherche le prix de 4 jus.',
      headers: ['Ce que je fais', 'Mon calcul'],
      widths: [73, 27],
      rows: [
        ['Je multiplie 6 par 4, le nombre de jus cherché.', '6 × 4 = 24'],
        ['Je divise 24 par 2, le nombre de jus de départ.', '24 ÷ 2 = 12'],
        ['J’écris le prix de 4 jus.', '12 CHF'],
      ],
    }],
    example: '4 jus coûtent 12 CHF.',
    visualAlt: 'Tableau de prix : deux jus valent 6 CHF, un jus vaut 3 CHF et quatre jus valent 12 CHF.',
    illustration: 'proportionnalite',
    continuation: [{
      title: 'Lire un pourcentage',
      heading: 'Combien de parts sur 100 ?',
      goal: 'Un pourcentage dit combien de parts je prends sur 100.',
      words: [['100 %', 'Toutes les parts de la grille.', 'given'], ['25 %', '25 parts sur 100.', 'result']],
      steps: ['Je regarde les 100 cases.', 'Je compte les cases hachurées.', 'Je prends un quart de la grille : 25 cases.'],
      example: '25 % = 25/100 = 1/4.',
      visualAlt: 'Une grille de 100 cases. Les 25 cases du bloc supérieur gauche sont hachurées.',
      illustration: 'pourcentage',
    }],
  },
  relatifs: {
    title: 'Lire et comparer des nombres relatifs',
    heading: 'Où se trouvent les nombres par rapport à zéro ?',
    goal: 'Sur la droite, un nombre est plus petit quand il est plus à gauche.',
    words: [['Zéro', 'Le nombre qui sépare positifs et négatifs.', 'given'], ['Négatif', 'Un nombre plus petit que zéro.', 'step'], ['Positif', 'Un nombre plus grand que zéro.', 'result']],
    steps: ['Je repère le zéro. J’écris 0, sans signe.',
      'Je lis un nombre négatif entre parenthèses, par exemple (−3). Il se trouve à gauche de 0.',
      'Je lis un nombre positif entre parenthèses, par exemple (+3). Il se trouve à droite de 0.',
      'Je vois que (−3) est plus à gauche que (−1). Donc (−3) est plus petit que (−1).'],
    example: '(−3) < (−1) < 0 < (+3).',
    visualAlt: 'Sur une droite de moins 4 à 4, moins 3 est à gauche de moins 1. Les nombres positifs sont à droite de zéro.',
    illustration: 'relatifs',
  },
  'nombres-croises': {
    title: 'Compléter une grille de nombres croisés',
    goal: 'Je cherche les nombres qui entrent dans la grille.',
    words: [['Horizontalement', 'De gauche à droite.'], ['Verticalement', 'De haut en bas.'], ['Indice', 'Une information pour trouver le nombre.']],
    steps: ['Je commence par un indice que je sais calculer.', 'Je mets un chiffre dans chaque case à remplir. Je m’arrête devant une case grise.',
      'Je lis un indice dans l’autre sens. Un chiffre déjà écrit m’aide à trouver le nombre.', 'Si une ligne est coupée, A1 est le premier nombre et A2 le deuxième.'],
    example: 'A vaut 12. Le chiffre 1 est aussi le premier chiffre de E. La colonne E vaut 13.',
    visualAlt: 'Grille de deux lignes. La première ligne contient 1 et 2. La première colonne contient 1 et 3.', illustration: 'nombres-croises',
  },
  puissances: {
    title: 'Lire, écrire et calculer une puissance',
    heading: 'Comment lire 3² ?',
    goal: 'Je reconnais la base et l’exposant.',
    words: [['Base', 'Le nombre qui se répète.', 'given'], ['Exposant', 'Le petit nombre en haut. Il indique le nombre de facteurs.', 'step'],
      ['Carré', 'Une puissance avec 2 comme exposant.', 'result'], ['Cube', 'Une puissance avec 3 comme exposant.', 'result']],
    steps: ['Je lis la base. Dans 3², la base vaut 3.', 'Je lis l’exposant 2. J’écris deux facteurs 3.', 'Je calcule 3 × 3. Je trouve 9.',
      'Pour retrouver un exposant, je multiplie la base plusieurs fois et je compte les facteurs.'],
    example: '3² = 3 × 3 = 9. 2³ = 2 × 2 × 2 = 8.',
    visualAlt: 'Un carré de trois carreaux de côté contient neuf carreaux.', illustration: 'puissances',
    continuation: [
      { title: 'Repérer le signe et l’exposant', goal: 'Je distingue la base négative et le signe écrit devant la puissance.',
        words: [['Base négative', 'Si elle est entre parenthèses, le signe − fait partie de la base.'], ['Inverse', 'Le nombre par lequel je multiplie pour obtenir 1.']],
        steps: ['Dans (−3)², je multiplie (−3) par (−3). Le résultat est 9.', 'Dans −3², je calcule le carré de 3, puis je prends son opposé. Le résultat est −9.',
          'Une base non nulle à la puissance 0 donne 1. À la puissance 1, elle garde sa valeur.', 'Avec un exposant négatif, je prends l’inverse. Par exemple 2⁻³ = 1/8.'],
        example: '(−3)² = 9. −3² = −9. 2⁻³ = 1/8.', visualAlt: 'Les parenthèses changent la place du signe moins.', illustration: 'puissances-signes-theorie' },
      { title: 'Suivre une chaîne de calcul', goal: 'Je calcule de gauche à droite en suivant les flèches.',
        words: [['Étape', 'Un calcul dans la chaîne.']], steps: ['Je calcule 2³. Je trouve 8.', 'La flèche indique + 3. J’obtiens 11.', 'Je multiplie 11 par 2. J’obtiens 22.'],
        example: '2³ → 8 → (+ 3) → 11 → (× 2) → 22.', visualAlt: 'Une chaîne montre les résultats 8, 11 et 22.', illustration: 'puissances-chaines-theorie' },
      { title: 'Comparer et ranger des puissances', goal: 'Je compare les résultats des puissances.',
        words: [['<', 'Plus petit que.'], ['=', 'Égal à.'], ['>', 'Plus grand que.']], steps: ['Je calcule 2³ et 3².', 'Je trouve 8 et 9.', 'Comme 8 est plus petit que 9, je note 2³ < 3².'],
        example: '2² < 2³ < 3², car 4 < 8 < 9.', visualAlt: 'Les valeurs 4, 8 et 9 sont rangées dans l’ordre croissant.', illustration: 'puissances-comparer-theorie' },
      { title: 'Calculer une expression avec des puissances', goal: 'Je fais les calculs dans le bon ordre.',
        words: [['Parenthèses', 'Les signes ( ) entourent un calcul à faire en premier.']],
        steps: ['Je calcule l’intérieur des parenthèses. Dans (4 − 2)², cela donne 2².', 'Je calcule 2². Je trouve 4.', 'Je multiplie 4 par 3, puis j’ajoute 1.'],
        example: '1 + 3 × (4 − 2)² = 1 + 3 × 4 = 1 + 12 = 13.', visualAlt: 'Le calcul passe des parenthèses à la puissance, puis au produit et à la somme.', illustration: 'puissances-calculs-theorie' },
      { title: 'Utiliser une puissance dans un problème', goal: 'Je repère les groupes de même taille.',
        words: [['Facteur', 'Un nombre que je multiplie.']],
        steps: ['Il y a 3 caisses. Je prends le premier facteur 3.', 'Il y a 3 boîtes par caisse et 3 jetons par boîte. J’ajoute deux facteurs 3.', 'Je calcule 3³. Il y a 27 jetons.'],
        example: '3 caisses × 3 boîtes par caisse × 3 jetons par boîte = 3³ = 27 jetons.', visualAlt: 'Les trois niveaux de rangement donnent trois facteurs 3.', illustration: 'puissances-situations-theorie' },
      { title: 'Simplifier des puissances de même base', goal: 'Je garde la base et je calcule avec les exposants.',
        words: [['Même base', 'Le même nombre ou la même expression sous les exposants.'], ['Exposant négatif', 'Il indique l’inverse de la puissance positive.']],
        steps: ['Dans x² × x³, j’additionne 2 et 3. J’obtiens x⁵.', 'Dans x⁵ ÷ x², je soustrais 2 de 5. J’obtiens x³ si x est non nul.',
          'Dans (x²)³, je multiplie 2 par 3. J’obtiens x⁶.', 'Quand les exposants sont égaux, je peux regrouper les bases. Par exemple x² × y² = (x × y)².',
          'Si x est non nul, x⁰ vaut 1 et x⁻² vaut 1 ÷ x².'],
        example: 'x² × x³ = x⁵. x⁵ ÷ x² = x³ si x est non nul. (x²)³ = x⁶.', visualAlt: 'Le produit, la division et la puissance de puissance ont chacun leur règle.', illustration: 'puissances-simplifier-theorie' },
    ],
  },
  racines: {
    title: 'Calculer une racine carrée', heading: 'Quel est le côté du carré ?',
    goal: 'Je retrouve la longueur du côté quand je connais le nombre de carreaux.',
    words: [['√', 'Le signe de la racine carrée.', 'given'], ['Carré parfait', 'Un nombre obtenu en multipliant un entier par lui-même.', 'step']],
    steps: ['Je lis le nombre sous le signe √. Dans √9, c’est 9.', 'Je cherche un nombre positif ou nul dont le carré vaut 9.', 'Je vérifie 3 × 3 = 9. Donc √9 = 3.'],
    example: '√9 = 3. La racine carrée de 0 est 0.', visualAlt: 'Neuf carreaux forment un carré de côté 3.', illustration: 'racines',
    continuation: [
      { title: 'Comparer et encadrer des racines', goal: 'Je compare les valeurs des racines.',
        words: [['Encadrer', 'Placer une valeur entre deux nombres.'], ['Radicande', 'Nombre écrit sous le signe radical.']],
        steps: ['Pour des racines carrées, je compare les radicandes. Comme 7 < 10, alors √7 < √10.',
          'Pour comparer √20 à un entier, je repère les carrés parfaits qui encadrent 20. Ce sont 16 et 25.',
          'Comme 4² = 16 et 5² = 25, je place √20 entre 4 et 5.', 'Pour deux racines d’indices différents, je peux d’abord calculer leurs valeurs si elles sont exactes.'],
        example: '16 < 20 < 25. Donc 4 < √20 < 5.', visualAlt: 'La racine de 20 est entre 4 et 5.', illustration: 'racines-encadrer-theorie' },
      { title: 'Calculer une racine cubique', goal: 'Je retrouve la longueur de l’arête d’un cube.',
        words: [['∛', 'Le signe de la racine cubique.'], ['Cube', 'Un nombre utilisé trois fois comme facteur.']],
        steps: ['Je lis 27 sous le signe ∛.', 'Je cherche le nombre qui donne 27 avec trois facteurs égaux.', '3 × 3 × 3 = 27. Donc ∛27 = 3.'],
        example: '∛27 = 3. Pour un nombre négatif, ∛(−8) = −2.', visualAlt: 'Trois couches de neuf cubes donnent vingt-sept cubes.', illustration: 'racines-cubiques-theorie' },
      { title: 'Effectuer des calculs avec des racines', goal: 'Je respecte l’ordre des opérations.',
        words: [['Radical', 'Signe qui indique la racine à calculer.'], ['Indice', 'Le petit nombre qui indique la puissance inverse.']],
        steps: ['Je calcule d’abord l’expression sous chaque radical. Dans √(10 − 1), je trouve 9 sous le radical.',
          'Je cherche la racine de 9. Comme 3² = 9, la racine vaut 3.', 'Je fais ensuite les produits et les quotients, puis les additions et les soustractions.',
          'Si je dois retrouver un radicande, j’élève le résultat à la puissance indiquée par l’indice.'],
        example: '2 + 3 × √(10 − 1) = 2 + 3 × 3 = 11.', visualAlt: '', illustration: 'racines-calculs-theorie' },
      { title: 'Simplifier des racines', goal: 'J’extrais les facteurs carrés et je réduis les racines semblables.',
        words: [['Facteur carré', 'Facteur égal au carré d’un entier.'], ['Racines semblables', 'Racines de même indice et de même radicande après simplification.']],
        steps: ['Je décompose 12 en 4 × 3. Comme √4 = 2, j’écris √12 = 2√3.',
          'De même, √27 = 3√3. Je peux alors additionner les coefficients devant √3.',
          'Pour un quotient de racines carrées, le dénominateur doit être strictement positif.'],
        example: '√12 + √27 = 2√3 + 3√3 = 5√3.', visualAlt: '', illustration: 'racines-simplifier-theorie' },
    ],
  },
  expressions: {
    title: 'Remplacer une lettre et calculer une expression',
    heading: 'Comment calculer 2x + 3 quand x vaut 4 ?',
    goal: 'Quand la valeur de la lettre est donnée, je peux calculer un résultat numérique.',
    words: [['Variable', 'Lettre qui représente un nombre. Ici, x vaut 4.', 'given'],
      ['Substituer', 'Remplacer la lettre par le nombre indiqué.', 'step'], ['Valeur de l’expression', 'Résultat obtenu pour les valeurs données.', 'result']],
    steps: ['Je lis 2x comme 2 × x. Je remplace x par 4.',
      'Je calcule d’abord 2 × 4. J’obtiens 8.', 'J’ajoute 3. J’obtiens 11.',
      'Si x vaut −4, j’écris 2 × (−4) + 3. J’obtiens −5.',
      'Quand il y a des parenthèses, je commence par les calculs qu’elles contiennent.',
      'Pour une puissance, je place la valeur négative entre parenthèses avant d’appliquer l’exposant.'],
    example: 'Pour x = 4, 2x + 3 = 2 × 4 + 3 = 11. Pour x = −3, x² + 2 = (−3)² + 2 = 11 et x³ = (−3)³ = −27.',
    visualAlt: 'Le nombre 4 entre dans le programme. Il est multiplié par 2, puis augmenté de 3. Le résultat est 11.',
    illustration: 'expressions',
  },
  fonctions: {
    title: 'Comprendre une fonction et calculer une image',
    heading: 'Que signifie f(3) ?',
    goal: 'Une fonction associe une seule image à chaque valeur d’entrée autorisée.',
    words: [['Entrée x', 'La valeur que je choisis dans le domaine de définition.', 'given'],
      ['Fonction f', 'La règle qui associe une image à chaque entrée.', 'step'], ['Image f(x)', 'La valeur obtenue pour l’entrée x. On peut écrire y = f(x).', 'result']],
    steps: ['Je lis la règle f(x) = 2x + 1. Pour calculer f(3), je remplace x par 3.',
      'Je calcule 2 × 3 + 1. J’obtiens 7.', 'J’écris f(3) = 7. Je lis « 7 est l’image de 3 par f ».',
      'Pour f(−3), j’écris 2 × (−3) + 1. J’obtiens −5.',
      'Le domaine de définition rassemble les entrées autorisées. Par exemple, la règle 1 ÷ x ne peut pas s’appliquer à x = 0.'],
    example: 'Pour f(x) = 2x + 1, f(3) = 7 et f(−3) = −5.',
    visualAlt: 'La valeur 3 entre dans une boîte. La boîte multiplie par 2, puis ajoute 1. La valeur 7 sort.',
    illustration: 'fonctions',
    continuation: [{
      title: 'Lire une image et des antécédents sur un graphique',
      heading: 'De quel axe dois-je partir ?',
      goal: 'Chaque point de la courbe a pour coordonnées (x ; f(x)).',
      words: [['Abscisse', 'Première coordonnée sur l’axe horizontal. C’est x.', 'given'],
        ['Ordonnée', 'Deuxième coordonnée sur l’axe vertical. C’est f(x).', 'result']],
      steps: ['Pour trouver l’image de 3, je pars de 3 sur l’axe horizontal. Je vais verticalement jusqu’à la courbe.',
        'Depuis le point trouvé, je vais horizontalement vers l’axe vertical et je lis 7.',
        'Pour chercher les antécédents de 7, je pars de 7 sur l’axe vertical. Je suis une ligne horizontale.',
        'À chaque intersection avec la courbe, je vais verticalement vers l’axe horizontal et je lis un antécédent.'],
      example: 'Le point (3 ; 7) indique que f(3) = 7. Le nombre 3 est un antécédent de 7.',
      visualAlt: 'Des pointillés relient le point (3 ; 7) de la droite aux deux axes.',
      illustration: 'fonction-graphique',
    }],
  },
  equations: {
    title: 'Trouver le nombre caché',
    heading: 'Quel nombre rend l’égalité vraie ?',
    goal: 'Une équation est une égalité avec un nombre à trouver.',
    words: [['Inconnue x', 'Le nombre que je cherche.', 'given'], ['Même opération', 'Je retire 3 des deux côtés.', 'step'], ['Solution', 'Le nombre qui rend l’égalité vraie.', 'result']],
    steps: ['Je repère x dans x + 3 = 8.', 'Je retire 3 du côté gauche et du côté droit.', 'Je trouve x = 5. Je vérifie avec 5 + 3 = 8.'],
    example: 'La solution de x + 3 = 8 est 5.',
    visualAlt: 'À gauche et à droite de x plus 3 égale 8, deux flèches indiquent moins 3. Il reste x égale 5.',
    illustration: 'equations',
    continuation: equationTheory,
  },
  figures: {
    title: 'Reconnaître les parties d’une figure',
    heading: 'Où sont les côtés et les sommets ?',
    goal: 'Les côtés, les sommets et les angles aident à reconnaître une forme.',
    words: [['Côté', 'Un trait droit du bord.', 'step'], ['Sommet', 'Le point où deux côtés se rencontrent.', 'given'], ['Angle droit', 'Un angle comme le coin d’une feuille.', 'result']],
    steps: ['Je suis le bord pour compter les côtés.', 'Je marque chaque sommet avec un point.', 'Je cherche un coin qui se ferme comme le coin d’une feuille.'],
    example: 'Un carré a 4 côtés de même longueur et 4 angles droits.',
    visualAlt: 'Sur un carré, un trait épais désigne un côté, un point désigne un sommet et un petit carré marque un angle droit.',
    illustration: 'figures',
    continuation: [extra.nameShapes, ...visualShapesTheory, extra.recognizeAngles, {
      title: 'Reconnaître deux droites',
      heading: 'Comment utiliser une équerre ?',
      goal: 'Je regarde comment les droites sont placées.',
      words: [['Parallèles', 'Deux droites qui gardent le même écart.', 'step'], ['Perpendiculaires', 'Deux droites qui se coupent à angle droit.', 'result']],
      steps: ['Je regarde si les droites se coupent.', 'Si elles se coupent, je pose le coin droit de l’équerre dans l’angle.', 'Si les deux bords suivent les droites, elles sont perpendiculaires.'],
      example: 'Les deux bords opposés d’une feuille sont parallèles. Deux bords qui se touchent forment un angle droit.',
      visualAlt: 'À gauche, deux droites gardent le même écart. À droite, deux droites se coupent et un petit carré marque l’angle droit.',
      illustration: 'droites',
    }],
  },
  conversions: {
    title: 'Convertir des longueurs',
    heading: 'Comment passer des mètres aux centimètres ?',
    goal: 'La longueur reste la même quand j’écris une autre unité.',
    words: [['Mètre (m)', 'Une unité de longueur.', 'given'], ['Centimètre (cm)', 'Il faut 100 cm pour faire 1 m.', 'result'], ['Millimètre (mm)', 'Il faut 10 mm pour faire 1 cm.']],
    steps: ['Je lis les unités de gauche à droite dans le tableau. km, hm, dam, m, dm, cm et mm.',
      'Chaque passage vers une unité plus petite correspond à une multiplication par 10.',
      'Pour aller du mètre au centimètre, je passe par le décimètre. Je multiplie par 100.',
      'Dans le tableau, je place le chiffre des unités dans la colonne de départ, puis les autres chiffres à gauche ou à droite.',
      'Je lis le nombre dans l’unité demandée. Je place la virgule après la colonne de cette unité, si nécessaire.',
      'Pour passer vers une unité plus grande, je divise. Par exemple, 85 mm ÷ 10 donne 8,5 cm.'],
    example: '1,5 m = 150 cm. 85 mm = 8,5 cm. 2,4 km = 2 400 m.',
    visualAlt: 'Dans le tableau de longueur, le chiffre 1 est dans la colonne des mètres, le 5 dans celle des décimètres et le 0 dans celle des centimètres. On lit 150 cm.',
    illustration: 'conversions',
    continuation: [{
      title: 'Lire une longueur sur une règle',
      heading: 'Que faire si le segment commence après zéro ?',
      goal: 'La longueur est la distance entre les deux bouts du segment.',
      words: [['Départ', 'La graduation du premier bout.', 'given'], ['Arrivée', 'La graduation du deuxième bout.', 'step'], ['Longueur', 'La distance entre les deux bouts.', 'result']],
      steps: ['Je lis 2 cm au départ.', 'Je lis 7 cm à l’arrivée.', 'Je calcule 7 − 2 = 5 cm.'],
      example: 'Le segment mesure 5 cm.',
      visualAlt: 'Sur la règle dessinée, un segment commence à la graduation 2 et se termine à la graduation 7.',
      illustration: 'regle',
    }, extra.mixedLengths, extra.readTime],
  },
  perimetres: {
    title: 'Calculer le périmètre',
    heading: 'Comment trouver le périmètre ?',
    goal: 'Le périmètre est la longueur du tour.',
    words: [['Côtés', 'Les traits du bord. Ici, ils mesurent 5 cm et 3 cm.', 'given'], ['Périmètre', 'La longueur de tout le contour.', 'step'], ['cm', 'Centimètres. C’est une unité de longueur.', 'result']],
    steps: ['Je suis le bord du doigt.', 'Je lis les longueurs des quatre côtés.', 'J’additionne ces longueurs en centimètres.'],
    example: '5 + 3 + 5 + 3 = 16 cm.',
    exampleInDiscovery: true,
    visualAlt: 'Le contour épais fait le tour d’un rectangle de 5 cm sur 3 cm.',
    illustration: 'perimetres',
  },
  aires: {
    title: 'Mesurer la surface',
    heading: 'Combien de carreaux couvrent la figure ?',
    goal: 'L’aire mesure la place à l’intérieur d’une figure.',
    words: [['Rangée', 'Une ligne de carreaux.', 'step'], ['Aire', 'La mesure de la surface intérieure.', 'result'], ['cm²', 'L’aire d’un carré de 1 cm de côté.']],
    steps: ['Je compte 5 carreaux dans une rangée.', 'Je compte 3 rangées.', 'Je multiplie 5 par 3 et j’écris cm².'],
    example: '5 × 3 = 15 cm².',
    visualAlt: 'Le même rectangle contient trois rangées hachurées de cinq carreaux. La surface est de quinze centimètres carrés.',
    illustration: 'aires',
  },
  'vues-solides': {
    title: 'Regarder des cubes de côté',
    heading: 'Quels cubes puis-je voir ?',
    goal: 'Une pile proche peut cacher une partie de la pile derrière elle.',
    words: [['Pile', 'Des cubes posés les uns sur les autres.', 'given'], ['Vue de côté', 'Le dessin de ce que je vois depuis un bord du plateau.', 'result']],
    steps: ['Je me place au départ de la flèche.', 'Je regarde dans le sens de la pointe.', 'Je cherche la pile la plus proche. Je regarde ce qui dépasse derrière elle.'],
    example: 'Le cube vert cache le cube bleu du bas. Je vois encore 2 cubes bleus au-dessus.',
    visualAlt: 'La flèche vient de devant. Le cube vert cache le cube bleu du bas.',
    illustration: 'vues-solides-cote',
    continuation: [
      {
        title: 'Regarder des cubes de dessus',
        heading: 'Où sont les piles sur le plateau ?',
        goal: 'Vu d’en haut, chaque pile occupe une seule case.',
        words: [['Vue de dessus', 'Le dessin de ce que je vois quand je regarde droit vers le bas.', 'given'], ['Case occupée', 'Une case avec au moins un cube.', 'result']],
        steps: ['Je regarde le plateau d’en haut.', 'Je garde le fond du plateau en haut du dessin.', 'Pour chaque pile, je repère sa case et la couleur du cube du haut.'],
        example: 'La pile bleue a 3 cubes. Sur le dessin, elle prend une seule case bleue.',
        visualAlt: 'Le plateau et sa vue de dessus. Quatre piles occupent quatre cases.',
        illustration: 'vues-solides-dessus',
      },
      {
        title: 'Associer une vue à une flèche',
        heading: 'D’où regarde-t-on l’assemblage ?',
        goal: 'En changeant de place, je peux voir un autre côté.',
        words: [['Point de vue', 'L’endroit d’où je regarde.', 'given'], ['Coin', 'L’endroit où deux côtés se rencontrent.', 'step']],
        steps: ['Je pars d’une flèche sur le plan.', 'En biais, je vois deux côtés et le dessus.', 'Je compare les couleurs. J’écris le numéro de la flèche.'],
        example: 'La flèche 6 arrive par le bord vert. Je vois le côté vert avec une bande orange.',
        visualAlt: 'Huit flèches entourent l’assemblage en volume. La vue depuis la flèche 6 montre la façade verte et sa bande orange.',
        illustration: 'vues-solides-fleches',
      },
    ],
  },
  volumes: {
    title: 'Compter les cubes',
    heading: 'Combien de cubes dans chaque couche ?',
    goal: 'Le volume indique la place occupée par un solide.',
    words: [['Couche', 'Un étage de petits cubes.', 'step'], ['Volume', 'La place occupée par toutes les couches.', 'result'], ['cm³', 'Le volume d’un cube de 1 cm de côté.']],
    steps: ['Je compte 3 × 2 = 6 cubes dans une couche.', 'Je compte 2 couches identiques.', 'Je multiplie 6 par 2.'],
    example: '3 × 2 × 2 = 12 cm³.',
    visualAlt: 'Deux couches sont dessinées côte à côte. Chaque couche a deux rangées de trois cubes.',
    illustration: 'volumes',
  },
  reperage: {
    title: 'Placer un point dans un repère',
    heading: 'Quel axe faut-il lire en premier ?',
    goal: 'Deux nombres me disent où placer un point.',
    words: [['Origine O', 'L’endroit où les deux axes se croisent.', 'given'], ['Abscisse', 'Le premier nombre. Je vais à gauche ou à droite.', 'step'], ['Ordonnée', 'Le deuxième nombre. Je monte ou je descends.', 'result']],
    steps: ['Je pars de l’origine O.', 'Je vais de 3 carreaux vers la droite.', 'Je monte de 2 carreaux et je place le point A.'],
    example: 'Les coordonnées de A s’écrivent (3 ; 2).',
    visualAlt: 'Dans le repère, une flèche horizontale avance de trois cases et une flèche verticale monte de deux cases jusqu’à A.',
    illustration: 'reperage',
    continuation: [
      {
        title: 'Décrire la position d’un objet',
        heading: 'Où sont les oiseaux par rapport à la cage ?',
        goal: 'Je décris une position à l’aide d’un objet de référence.',
        words: [
          ['Objet de référence', 'L’objet que je choisis pour situer un autre objet.'],
          ['Repère', 'Ce qui m’aide à trouver ou à décrire une position.'],
          ['Côté', 'Une des parties situées autour du repère, par exemple à gauche ou à droite.'],
        ],
        steps: ['Repérez l’objet de référence. Ici, c’est la cage.',
          'Regardez sur les côtés, en hauteur et en profondeur.',
          'Nommez l’objet, sa position et l’objet de référence.'],
        example: '',
        studyContextAboveVisual: true,
        visualAlt: 'Une cage et trois oiseaux : un à gauche, un dans la cage et un au-dessus.',
        illustration: 'reperage-positions-theorie',
      },
      {
        title: 'Lire les cases d’un quadrillage',
        heading: 'Comment trouver une case quand les colonnes penchent ?',
        goal: 'Je lis la lettre de la colonne, puis le numéro de la ligne.',
        words: [['Colonne', 'La suite de cases qui part d’une lettre.', 'given'], ['Ligne', 'La suite de cases qui part d’un numéro.', 'step']],
        steps: ['Je trouve la colonne B.', 'Je suis cette colonne jusqu’à la ligne 2.', 'Je place le symbole au milieu de la case B2.'],
        example: 'L’étoile est en B2 sur les deux quadrillages.',
        visualAlt: 'Une étoile est dans la case B2 sur un quadrillage droit puis sur un quadrillage en biais.',
        illustration: 'reperage-grilles-obliques',
      },
      {
        title: 'Se repérer avec des cercles',
        heading: 'Où la ligne et le cercle se croisent-ils ?',
        goal: 'La lettre indique une ligne. Le numéro indique un cercle.',
        words: [['Rayon', 'Ici, une ligne qui part du centre vers le bord.', 'given'], ['Croisement', 'L’endroit où deux traits se rencontrent.', 'result']],
        steps: ['Je repère la ligne B.', 'Je trouve le cercle numéro 2. Je compte depuis le centre.', 'Je place le symbole où les deux traits se croisent.'],
        example: 'L’étoile est en B2. Le triangle est en E4.',
        visualAlt: 'Sept lignes avec des lettres croisent quatre cercles. L’étoile est sur la ligne B et le cercle 2.',
        illustration: 'reperage-cercles',
      },
    ],
  },
  transformations: {
    title: 'Faire une translation',
    heading: 'De combien de cases faut-il avancer ?',
    goal: 'Je fais glisser toute la figure dans la même direction.',
    words: [['Départ', 'La figure avant le déplacement.', 'given'], ['Déplacement', 'Le sens et le nombre de cases.', 'step'], ['Image', 'La figure obtenue.', 'result']],
    steps: ['Je pars du point A.', 'Je vais 3 cases à droite et 1 vers le haut.', 'Je refais ces pas pour chaque sommet.', 'Je relie les nouveaux points.'],
    example: 'A′ est le point obtenu après le déplacement de A.',
    visualAlt: 'Le triangle garde son orientation. Deux flèches relient A et A′ en allant trois cases à droite et une en haut.',
    illustration: 'translation',
    continuation: [
      {
        title: 'Faire une rotation',
        heading: 'Autour de quel point faut-il tourner ?',
        goal: 'Je tourne la figure autour d’un point.',
        words: [['Centre O', 'Le point autour duquel je tourne.', 'given'], ['Sens', 'La direction indiquée par la flèche courbe.', 'step'], ['Image', 'La figure après le tour.', 'result']],
        steps: ['Je repère le centre O.', 'Je suis la flèche pour tourner A d’un quart de tour.', 'Je garde la même distance entre le centre et le point.', 'Je tourne les autres sommets et je les relie.'],
        example: 'Un quart de tour fait 90°.',
        visualAlt: 'Autour de O, une flèche courbe va du point A situé à gauche au point A′ situé au-dessus, à la même distance.',
        illustration: 'rotation',
      },
      {
        title: 'Construire une symétrie axiale',
        heading: 'Où placer le reflet ?',
        goal: 'Je construis le reflet de l’autre côté d’une ligne.',
        words: [['Figure de départ', 'C’est la figure que je veux refléter.', 'given'], ['Axe', 'La ligne du miroir.', 'step'], ['Reflet', 'La figure obtenue comme dans un miroir.', 'result']],
        steps: ['Je repère l’axe.', 'Depuis A, je compte les carreaux jusqu’à l’axe à angle droit.', 'Je place A′ à la même distance, de l’autre côté.', 'Je fais pareil pour les autres sommets. Je relie les points.'],
        example: 'A et A′ sont à 3 carreaux de l’axe, chacun de son côté.',
        visualAlt: 'Un axe vertical sépare deux triangles en miroir. Un trait horizontal relie A et A′ à trois carreaux de chaque côté.',
        illustration: 'symetrie-axiale',
      },
      {
        title: 'Construire une symétrie centrale',
        heading: 'Où placer le centre et le point image ?',
        goal: 'Je place le point image de l’autre côté du centre.',
        words: [['Point A', 'Le point de départ.', 'given'], ['Centre O', 'Le point qui se trouve au milieu.', 'step'], ['Point A′', 'Le point image de A.', 'result']],
        steps: ['Je trace la ligne de A à O.', 'Je continue sur la même ligne après O.', 'Je place A′ à la même distance de O que A.', 'Je fais pareil pour chaque sommet. Je relie les points.'],
        example: 'A, O et A′ sont sur la même ligne. O est au milieu.',
        visualAlt: 'La diagonale passe par A, le centre O et A′. Les deux morceaux AO et OA′ ont la même longueur.',
        illustration: 'symetrie-centrale',
      },
      {
        title: 'Agrandir une figure',
        heading: 'Comment doubler les longueurs ?',
        goal: 'Je change la taille sans changer la forme.',
        words: [['Modèle', 'La figure de départ.', 'given'], ['Facteur 2', 'Je multiplie les longueurs par 2.', 'step'], ['Agrandissement', 'La figure obtenue, plus grande.', 'result']],
        steps: ['Je choisis le point de départ.', 'Dans le modèle, je compte 2 cases sur la base.', 'Pour agrandir, je trace 4 cases sur la base.', 'Je double aussi la hauteur et je relie les sommets.'],
        example: 'La base passe de 2 à 4 cases. La hauteur passe de 1 à 2 cases.',
        visualAlt: 'Deux triangles de même forme. Le modèle mesure deux cases sur la base et une en hauteur. Le grand triangle mesure quatre et deux cases.',
        illustration: 'agrandissement',
      },
    ],
  },
}

export const mathTheoryLessons: Record<string, MathTheoryCourse> = Object.fromEntries(
  Object.entries(baseTheoryLessons).map(([topic, { continuation = [], ...lesson }]) => [
    topic, { ...lesson, continuation: [...continuation, ...curriculumTheory(topic).filter(part => part.illustration !== 'nombres-compter-formes')] },
  ]),
)

const lessonsByIllustration = new Map<string, MathTheoryLesson>()
for (const lesson of [...measurementTheoryParts, ...solidPlanTheoryParts]) lessonsByIllustration.set(lesson.illustration, lesson)
for (const topic of Object.keys(mathTheorySequence)) {
  const { continuation = [], ...first } = mathTheoryLessons[topic]!
  for (const lesson of [first, ...continuation]) {
    if (lesson.illustration) lessonsByIllustration.set(lesson.illustration, lesson)
  }
}
lessonsByIllustration.set('problemes-groupes', {
  title: 'Problèmes de groupes égaux',
  heading: 'Combien de cahiers pour quatre élèves ?',
  goal: 'Je choisis une multiplication ou une division pour un problème de groupes égaux.',
  words: [['Groupe', 'Une quantité qui se répète.'], ['Total', 'Le nombre d’objets de tous les groupes.']],
  steps: ['Chaque élève reçoit 3 cahiers. Pour trouver le total, je multiplie 4 par 3.',
    'Pour partager 12 cahiers entre 4 élèves, je divise 12 par 4.',
    'Je vérifie que mes groupes ont la même taille.'],
  example: '4 × 3 = 12. 12 ÷ 4 = 3.',
  visualAlt: 'Quatre élèves. Chaque élève a trois cahiers.',
  illustration: 'problemes-groupes',
})

lessonsByIllustration.set('fractions-priorites-theorie', {
  title: 'Priorité des opérations avec des fractions', goal: 'Je choisis le calcul à faire en premier.',
  words: [['Parenthèses', 'Les signes ( ) entourent un calcul.'], ['Irréductible', 'La fraction est déjà écrite sous sa forme la plus simple.']],
  steps: ['Je calcule l’intérieur des parenthèses, puis les puissances.', 'Je fais les multiplications et les divisions, de gauche à droite.',
    'Je mets les fractions au même dénominateur pour additionner ou soustraire.', 'Je simplifie le dernier résultat.'],
  example: '1/2 + 1/3 × 3/4 = 1/2 + 1/4 = 2/4 + 1/4 = 3/4.',
  visualAlt: 'Le produit est calculé avant la somme de fractions.', illustration: 'fractions-priorites-theorie',
})

const theoryNumerals = [
  'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX',
]

function geometryTheoryPart(part: MathTheoryLesson, guide: MathTheoryGuideDetails): MathTheoryLesson {
  const detail = geometryTheoryDetails.get(part.illustration ?? '')
  if (!detail) return { ...part, guide,
    ...(part.illustration === extra.decimalLine.illustration && { exampleInDiscovery: true as const, singleStudyPage: true as const }),
  }
  const lesson = { ...part, ...detail.changes }
  return {
    ...lesson,
    guide: {
      ...guide,
      warning: detail.warning,
      geometry: { ...detail.geometry, objectives: [lesson.goal] },
    },
  }
}

export function savedMathTheoryPart(part: MathTheoryLesson, index: number) {
  const illustration = part.illustration
  if (!illustration) return part
  const unit = Object.values(mathTheorySequence).flat().find(({ lessons }) => lessons.includes(illustration))
  if (!unit) return part
  return geometryTheoryPart(part, {
    numeral: theoryNumerals[index] ?? String(index + 1),
    warning: unit.warning,
    takeaway: unit.takeaway,
  })
}

const geometryPropertiesReview: MathTheoryLesson = {
  title: 'Comparer les propriétés des formes',
  goal: 'Plusieurs propriétés permettent de donner un nom précis.',
  words: [
    ['Figure plane', 'Une forme tracée sur une surface plate.', 'given'],
    ['Solide', 'Une forme qui occupe un volume.', 'step'],
    ['Propriété', 'Une caractéristique que je peux vérifier.', 'result'],
  ],
  steps: ['Je distingue les figures planes et les solides.', 'Je repère les propriétés données.', 'Je choisis le nom le plus précis.'],
  example: 'Quatre côtés égaux et quatre angles droits : je reconnais un carré.',
  illustration: 'figures-familles',
  visualAlt: 'Des figures à trois ou quatre côtés, un cercle et une ellipse.',
  guide: {
    numeral: theoryNumerals[shapeStudies.length] ?? String(shapeStudies.length + 1),
    warning: 'Un rectangle et un carré ont tous les deux quatre angles droits. Compare aussi les longueurs.',
    takeaway: 'Je compare tous les indices avant de nommer la forme.',
    geometry: {
      objectives: ['Choisir le nom d’une forme à partir de ses propriétés.'],
      recall: 'Je compte les côtés d’une figure plane et les faces d’un solide.',
      context: 'L’étiquette d’un objet décrit sa forme sans la nommer.',
      examples: [
        { label: 'Une figure plane', text: 'Trois côtés égaux.', calculation: 'Un triangle équilatéral.' },
        { label: 'Un solide', text: 'Deux bases en forme de disque.', calculation: 'Un cylindre.' },
      ],
    },
  },
}

type MathTheoryUnit = {
  id: string
  topic: string
  label: string
  exercises: readonly string[]
  parts: MathTheoryLesson[]
}

export const ADDITION_BRIDGE_THEORY = `${MATH_THEORY_PREFIX}addition-dizaine-suivante`
export const SUBTRACTION_JUMPS_THEORY = `${MATH_THEORY_PREFIX}soustraction-en-deux-sauts`
export const ARCHIVED_SUBTRACTION_FORWARD_THEORY = `${MATH_THEORY_PREFIX}soustraction-compter-en-avant`

export const mentalStrategyTheories: MathTheoryUnit[] = [
  {
    id: ADDITION_BRIDGE_THEORY, topic: 'addition', label: 'Passer par la dizaine suivante',
    exercises: [], parts: [{
      title: 'Passer par la dizaine suivante', goal: 'Je peux couper un nombre en deux pour additionner de tête.',
      words: [['Dizaine suivante', 'La première dizaine entière au-dessus du nombre. Après 48, c’est 50.'], ['Décomposer', 'Écrire un nombre comme la somme de plusieurs nombres.']],
      visualAlt: 'Deux sauts de 48 à 75, en passant par 50.',
      steps: ['Partez de 48. Pour atteindre 50, ajoutez 2.', 'Séparez 27 en 2 et 25.', 'Vous avez déjà ajouté 2. Ajoutez les 25 qui restent.'],
      example: '48 + 27 = 48 + 2 + 25 = 50 + 25 = 75.',
      studyTakeaway: 'J’ajoute juste assez pour atteindre la dizaine suivante. J’ajoute ensuite ce qu’il reste du nombre.',
      studyPractice: { kind: 'practice', instruction: '', items: [{ prompt: 'Je calcule 39 + 16 en passant par 40.', answer: '55',
        explanation: 'Ajoutez 1 pour atteindre 40. Ajoutez les 15 qui restent.' }] },
      jumps: { start: 48, moves: [2, 25] },
    }],
  },
  {
    id: SUBTRACTION_JUMPS_THEORY, topic: 'soustraction', label: 'Enlever les dizaines puis les unités',
    exercises: [], parts: [{
      title: 'Enlever les dizaines puis les unités', goal: 'Je sépare le nombre que je retire en dizaines et unités.',
      words: [['Dizaine', 'Un groupe de dix unités.'], ['Unité', 'Un objet ou un pas de 1.']],
      visualAlt: 'De 82, on recule de 40 puis de 6.',
      steps: ['Décompose 46 en 40 et 6.', 'Enlève d’abord 40 à 82. Tu arrives à 42.', 'Enlève encore 6. Tu arrives à 36.'],
      example: '82 − 46 = 82 − 40 − 6 = 36.',
      studyTakeaway: 'Je retire d’abord les dizaines, puis les unités. Les deux retraits ensemble valent le nombre à enlever.',
      studyPractice: { kind: 'practice', instruction: '', items: [{ prompt: 'Je calcule 74 − 32 en retirant 30 puis 2.', answer: '42',
        explanation: '74 − 30 = 44, puis 44 − 2 = 42.' }] },
      jumps: { start: 82, moves: [-40, -6] },
    }],
  },
  {
    id: ARCHIVED_SUBTRACTION_FORWARD_THEORY, topic: 'soustraction', label: 'Trouver l’écart en avançant',
    exercises: [], parts: [{
      title: 'Trouver l’écart en avançant', goal: 'J’additionne les sauts pour mesurer l’écart entre deux nombres.',
      words: [['Écart', 'La distance entre deux nombres.'], ['Saut', 'Un déplacement qui fait avancer ou reculer sur la droite des nombres.']],
      visualAlt: 'Les sauts de 3, 10 et 4 relient 47 à 64.',
      steps: ['Pars du plus petit nombre, 47. Avance de 3 jusqu’à 50.', 'Avance de 10 jusqu’à 60, puis de 4 jusqu’à 64.', 'Additionne les trois sauts pour trouver la différence.'],
      example: '64 − 47 = 3 + 10 + 4 = 17.',
      studyTakeaway: 'Je pars du plus petit nombre. J’additionne les sauts qui me mènent au plus grand nombre pour trouver l’écart.',
      studyPractice: { kind: 'practice', instruction: '', items: [{ prompt: 'Je cherche l’écart entre 38 et 53 en passant par 40 puis 50.', answer: '15',
        explanation: 'J’avance de 2, puis de 10, puis de 3. En tout, j’avance de 15.' }] },
      jumps: { start: 47, moves: [3, 10, 4] },
    }],
  },
]

function shapeTheoryUnit(id: string, part: MathTheoryLesson, exercises: readonly string[]): MathTheoryUnit {
  return {
    id: `${MATH_THEORY_PREFIX}${SHAPE_PROPERTIES_TOPIC}-${id}`,
    topic: SHAPE_PROPERTIES_TOPIC,
    label: part.title,
    exercises,
    parts: [part],
  }
}

const archivedCountShapes = curriculumTheory('nombres').find(part => part.illustration === 'nombres-compter-formes')!
lessonsByIllustration.set('nombres-compter-formes', archivedCountShapes)
lessonsByIllustration.set('tables-de-multiplication', multiplicationTables)

const numberStudyIntroductions = {
  'place-value': {
    goal: 'Je repère les centaines, les dizaines et les unités.\nJe décompose un nombre avec des plaques, des barres et des cubes.',
    words: [
      ['Centaine', 'Un groupe de 100 unités.'],
      ['Dizaine', 'Un groupe de 10 unités.'],
      ['Unité', 'Un objet compté seul.'],
    ],
  },
  parity: {
    goal: 'Je reconnais les nombres pairs et impairs.\nJe vérifie en faisant des paires ou en regardant le chiffre des unités.',
    words: [
      ['Paire', 'Un groupe de 2 objets.'],
      ['Pair', 'Tous les objets peuvent être mis par deux.'],
      ['Impair', 'Un objet reste seul quand je fais des paires.'],
    ],
  },
} satisfies Record<NonNullable<MathTheoryLesson['numberStudy']>['kind'], Pick<MathTheoryLesson, 'goal' | 'words'>>

lessonsByIllustration.set('arrondir-dizaine-centaine', {
  title: 'Arrondir à la dizaine et à la centaine',
  goal: 'Je cherche la dizaine ou la centaine la plus proche.',
  words: [['Dizaine', 'Un groupe de 10 unités.'], ['Centaine', 'Un groupe de 100 unités.'], ['≈', 'À peu près égal à.']],
  steps: [
    'À la dizaine, regardez le chiffre des unités. De 0 à 4, gardez la dizaine. De 5 à 9, passez à la dizaine suivante.',
    'À la centaine, regardez le chiffre des dizaines. De 0 à 4, gardez la centaine. De 5 à 9, passez à la centaine suivante.',
    'Remplacez par des zéros les chiffres à droite de la dizaine ou de la centaine choisie.',
  ],
  example: '47 ≈ 50 à la dizaine. 382 ≈ 400 à la centaine.',
  visualAlt: '',
  illustrations: [
    { key: 'estimation', title: 'À la dizaine', alt: '47 est entre 40 et 50, plus près de 50.' },
    { key: 'arrondi-centaine', title: 'À la centaine', alt: '382 est entre 300 et 400, plus près de 400.' },
  ],
  singleStudyPage: true,
})

lessonsByIllustration.set('vues-solides-deux-vues', {
  title: 'Voir de côté et de dessus',
  goal: '',
  words: [],
  steps: [
    'De côté, placez-vous au départ de la flèche. Regardez dans son sens. Dessinez les cubes visibles et ceux qui dépassent derrière.',
    'De dessus, gardez le fond du plateau en haut. Pour chaque pile, dessinez une case de la couleur du cube du haut.',
  ],
  example: 'De côté, le cube vert cache le cube bleu du bas. De dessus, une pile de trois cubes bleus apparaît comme une seule case bleue.',
  exampleInDiscovery: true,
  visualAlt: '',
  illustrations: [
    { key: 'vues-solides-cote', title: 'De côté', alt: 'Une flèche indique le côté à observer. La vue montre les cubes visibles depuis ce bord.' },
    { key: 'vues-solides-dessus', title: 'De dessus', alt: 'Le plan montre une case coloriée par pile.' },
  ],
  singleStudyPage: true,
})

const archivedPerimeterUnits = new Set(['cotes-egaux'])
const archivedFigureUnits = new Set(['silhouettes', 'patrons', 'point-de-vue'])

const theoryUnitsBySourceTopic: Record<string, MathTheoryUnit[]> = Object.fromEntries(Object.entries(mathTheorySequence).map(([topic, plan]) => [
  topic,
  plan.map(({ id, lessons, exercises, warning, takeaway, targetTopic }, index) => {
    // La planche de vocabulaire occupe la place de la théorie II des figures.
    const archived = topic === 'expressions' ? archivedExpressionUnits : topic === 'puissances' ? archivedPowerUnits
      : topic === 'equations' ? new Set(['addition-membres']) : topic === 'conversions' ? archivedConversionUnits : topic === 'perimetres' ? archivedPerimeterUnits : undefined
    const earlierArchived = archived && (topic !== 'conversions' || !archivedConversionUnits.has(id))
      ? plan.slice(0, index).filter(unit => archived.has(unit.id)).length : 0
    const lessonIndex = topic === 'figures' && index > 0 ? index + 1 : index - earlierArchived
    const numeral = targetTopic === PRIORITIES_TOPIC ? 'I' : theoryNumerals[lessonIndex] ?? String(lessonIndex + 1)
    const numberStudy = topic === 'nombres' && (id === 'numeration' || id === 'pair') ? id === 'numeration' ? 'place-value' : 'parity' : undefined
    const parts: MathTheoryLesson[] = numberStudy ? ([1, 2] as const).map(page => ({
      title: lessonsByIllustration.get(lessons[0]!)!.title,
      ...(page === 1 ? numberStudyIntroductions[numberStudy] : { goal: '', words: [] }),
      steps: [], example: '', visualAlt: '', numberStudy: { kind: numberStudy, page }, singleStudyPage: true,
    })) : lessons.map((key, i) => {
      const guide = { numeral, warning, takeaway, ...(lessons.length > 1 && { page: { number: i + 1, total: lessons.length } }) }
      const supplement = geometryCurriculumLessons[key as keyof typeof geometryCurriculumLessons]
      if (supplement) {
        const { geometry, ...part } = supplement
        return { ...part, guide: { ...guide, geometry } }
      }
      return geometryTheoryPart(lessonsByIllustration.get(key)!, guide)
    })
    return {
      id: `${MATH_THEORY_PREFIX}${topic}-${id}`,
      topic: targetTopic ?? topic,
      label: parts[0]!.title,
      exercises,
      parts,
    }
  }),
]))

const archivedTheoryIds = new Set([
  ARCHIVED_OBJECT_SHAPES_THEORY, ARCHIVED_CAPACITY_THEORY, ARCHIVED_TURNED_SHAPES_THEORY, ARCHIVED_COUNT_SHAPES_THEORY,
  ARCHIVED_WRITE_NUMBERS_THEORY, ARCHIVED_NUMBER_COMPARISON_THEORY, ARCHIVED_RELIEF_THEORY,
  ARCHIVED_EQUATION_ADDITION_THEORY,
  ...ARCHIVED_POWER_THEORIES, ...ARCHIVED_EXPRESSION_THEORIES, ...ARCHIVED_CONVERSION_THEORIES,
  ...[...archivedPerimeterUnits].map(id => `${MATH_THEORY_PREFIX}perimetres-${id}`),
  ...[...archivedFigureUnits].map(id => `${MATH_THEORY_PREFIX}figures-${id}`),
])
const archivedTheoryUnits: MathTheoryUnit[] = [
  {
    id: ARCHIVED_ASSEMBLE_SOLID_THEORY, topic: 'vues-solides', label: 'Retrouver un solide à partir de ses vues', exercises: [],
    parts: [geometryTheoryPart(lessonsByIllustration.get('figures-reconstruire-vues')!, {
      numeral: 'VI', warning: 'Plusieurs solides peuvent avoir la même vue de face.',
      takeaway: 'Je vérifie la construction avec toutes les vues données.',
    })],
  },
  {
    id: ARCHIVED_HIDDEN_CUBES_THEORY, topic: 'vues-solides', label: 'Repérer les cubes cachés', exercises: [],
    parts: [geometryTheoryPart(lessonsByIllustration.get('vues-solides-cubes-caches')!, {
      numeral: 'VII', warning: 'Un cube caché compte aussi dans le total.',
      takeaway: 'Le plan chiffré permet de vérifier chaque hauteur.',
    })],
  },
  {
    id: ARCHIVED_THREE_SOLID_VIEWS_THEORY, topic: 'vues-solides', label: 'Dessiner les vues d’un assemblage', exercises: [],
    parts: [geometryTheoryPart(lessonsByIllustration.get('figures-vues-cubes')!, {
      numeral: 'V', warning: 'Gardez les directions indiquées sur le plateau.',
      takeaway: 'Je dessine chaque vue séparément.',
    })],
  },
  {
    id: ARCHIVED_SOLID_TOP_THEORY, topic: 'vues-solides', label: 'Regarder des cubes de dessus', exercises: [],
    parts: [geometryTheoryPart(lessonsByIllustration.get('vues-solides-dessus')!, {
      numeral: 'II', warning: 'Gardez le fond du plateau en haut du dessin.',
      takeaway: 'Chaque pile occupe une seule case dans la vue de dessus.',
    })],
  },
  { id: ARCHIVED_ROOT_CUBIC_THEORY, topic: 'racines', label: 'Calculer une racine cubique', exercises: [],
    parts: [lessonsByIllustration.get('racines-cubiques-theorie')!] },
  ...Object.values(theoryUnitsBySourceTopic).flat().filter(({ id }) => archivedTheoryIds.has(id)),
  {
    id: ARCHIVED_ROUNDING_HUNDRED_THEORY, topic: 'estimation', label: extra.roundHundred.title, exercises: [],
    parts: [geometryTheoryPart(extra.roundHundred, {
      numeral: 'II',
      warning: 'Repère d’abord les deux centaines qui entourent le nombre.',
      takeaway: 'J’arrondis à la centaine la plus proche.',
    })],
  },
]
export const mathTheoryUnitsByTopic: Record<string, MathTheoryUnit[]> = Object.fromEntries(
  Object.entries(theoryUnitsBySourceTopic).map(([sourceTopic, units]) =>
    [sourceTopic, units.filter(unit => unit.topic === sourceTopic && !archivedTheoryIds.has(unit.id))]),
)
for (const [sourceTopic, units] of Object.entries(theoryUnitsBySourceTopic)) {
  for (const unit of units) {
    if (unit.topic !== sourceTopic && !archivedTheoryIds.has(unit.id)) (mathTheoryUnitsByTopic[unit.topic] ??= []).push(unit)
  }
}
(mathTheoryUnitsByTopic[COMPARISON_TOPIC] ??= []).push({
  id: COMPARISON_THEORY,
  topic: COMPARISON_TOPIC,
  label: mathTheoryLessons[COMPARISON_TOPIC]!.title,
  exercises: ['nombres-comparer'],
  parts: [mathTheoryLessons[COMPARISON_TOPIC]!],
})
mathTheoryUnitsByTopic.nombres?.unshift({
  id: FRENCH_NUMBER_THEORY,
  topic: 'nombres',
  label: 'Nombre en français',
  exercises: [CONNECT_NUMBERS, countingTypes.french, COUNT_COLLECTIONS, 'nombres-chiffres', 'nombres-lettres'],
  parts: [
    { title: 'Nombre en français', goal: '', words: [], steps: [], example: '', visualAlt: '', numberWords: 'discovery' },
    {
      title: 'Écrire un nombre en chiffres et en lettres',
      goal: '',
      words: [],
      steps: [
        'Je lis {c}243{/c} en deux parties, {c}200{/c} puis {c}43{/c}./nJ’écris « deux cent quarante-trois ».',
        'Dans « deux cent trois », il n’y a pas de dizaine./nJ’écris {c}203{/c} avec un {c}0{/c} à la place des dizaines.',
        'Pour {c}200{/c}, j’écris « deux cents » avec un « s »./nPour {c}203{/c}, j’écris « deux cent trois ». Il n’y a pas de « s » parce que « trois » suit « cent ».',
      ],
      example: '{c}70{/c} s’écrit septante. {c}80{/c} s’écrit huitante. {c}90{/c} s’écrit nonante.',
      studyTakeaway: 'Pour écrire en chiffres, je place les centaines, les dizaines et les unités dans l’ordre.',
      visualAlt: '',
      numberWords: 'writing',
      singleStudyPage: true,
    },
  ],
})
export const archivedShapeUnits = shapeStudies.map((study, i) =>
  shapeTheoryUnit(study.id, shapePropertyLesson(study, theoryNumerals[i] ?? String(i + 1)), [shapePropertyType(study)]))
mathTheoryUnitsByTopic[SHAPE_PROPERTIES_TOPIC] = [
  ...(mathTheoryUnitsByTopic[SHAPE_PROPERTIES_TOPIC] ?? []),
  {
    id: ALL_PROPERTIES_THEORY, topic: SHAPE_PROPERTIES_TOPIC, label: 'Propriétés des figures planes et des solides',
    exercises: [MIXED_PROPERTIES], parts: archivedShapeUnits.flatMap(unit => unit.parts),
  },
  shapeTheoryUnit('comparer', geometryPropertiesReview, [
    SHAPE_PROPERTIES_REVIEW, 'figures-familles-quadrilateres', SHAPE_REASONS, COMPLETE_FIGURES, DESCRIPTION_WORKSHOP,
  ]),
]
const transformationsOrder = [
  'transformations-copier-agrandir', 'transformations-agrandir', 'transformations-reduction',
  'transformations-axes', 'transformations-axiale', 'transformations-axiale-coordonnees',
  'transformations-translation', 'transformations-rotation', 'transformations-centrale',
]
mathTheoryUnitsByTopic.transformations = mathTheoryUnitsByTopic.transformations
  .sort((a, b) => transformationsOrder.indexOf(a.id.slice(MATH_THEORY_PREFIX.length)) - transformationsOrder.indexOf(b.id.slice(MATH_THEORY_PREFIX.length)))
  .map((unit, index) => ({ ...unit, parts: unit.parts.map(part => part.guide
    ? { ...part, guide: { ...part.guide, numeral: theoryNumerals[index] ?? String(index + 1) } } : part) }))

const mathTheoryUnitById = new Map(
  [...Object.values(mathTheoryUnitsByTopic).flat(), ...mentalStrategyTheories, ...archivedTheoryUnits, ...archivedShapeUnits].map(unit => [unit.id, unit]),
)
mathTheoryUnitById.set(ARCHIVED_MULTIPLES_COMMON_THEORY, mathTheoryUnitsByTopic.multiples[0]!)
const relativeAdditionTheory = mathTheoryUnitById.get(`${MATH_THEORY_PREFIX}relatifs-addition`)!
const relativeSubtractionTheory = mathTheoryUnitById.get(`${MATH_THEORY_PREFIX}relatifs-soustraction`)!
mathTheoryUnitById.set(ARCHIVED_RELATIVE_OPERATIONS_THEORY, {
  id: ARCHIVED_RELATIVE_OPERATIONS_THEORY, topic: 'relatifs', label: 'Additionner et soustraire des nombres relatifs',
  exercises: ['relatifs-add'],
  parts: [...relativeAdditionTheory.parts, ...relativeSubtractionTheory.parts],
})

export function mathTheoryUnitForType(typeId: string) {
  return mathTheoryUnitById.get(typeId)
}

export function mathTheoryTopic(typeId: string): string | undefined {
  if (additionTheoryByType.has(typeId)) return 'addition'
  if (!typeId.startsWith(MATH_THEORY_PREFIX)) return undefined
  if (subtractionTheoryForType(typeId)) return 'soustraction'
  const unit = mathTheoryUnitForType(typeId)
  if (unit) return unit.topic
  const topic = typeId.slice(MATH_THEORY_PREFIX.length)
  return Object.hasOwn(mathTheoryLessons, topic) ? topic : undefined
}

export function isMathReferenceType(typeId: string): boolean {
  return Boolean(mathTheoryTopic(typeId) || mathGlossaryBank(typeId))
}
