import { int, pick, shuffle, type Rng } from './rng'
import { calcBound, MULTIPLICATION_TABLE_RANGE, noWorksheetValues, valuesInRange, type NumberRange } from './difficulty'
import { keyDoorAnswer, keyDoorPuzzle, type KeyDoorPuzzle, type KeyDoorSettings } from './key-doors'
import { FISHING_DIVISION, FISHING_MULTIPLICATION, SUBTRACTION_TARGETS } from './illustrated-arithmetic'
import { mentalTypes } from './mental-practice'
import { SHEEP_PEN_SUBTRACTION } from './subtraction-objects'
import { PETANQUE } from './petanque'
import { BEACH } from './beach'
import type { DivisionPicture } from './illustrated-division'
import type { Difficulty, ExerciseBlock, MathItem } from './types'

export const pictureMathTypes = {
  bee: 'addition-images-abeille',
  pyramid: 'addition-images-pyramides',
  productPyramid: 'multiplication-pyramide-apicole',
  bricks: 'addition-images-briques',
  thirty: 'addition-images-somme-30',
  blackjackSubtract: 'soustraction-images-blackjack',
  twenty: 'addition-images-cartes-20',
  maze: 'addition-images-labyrinthe',
  birds: 'addition-images-mangeoires',
  paths: 'soustraction-images-chemins',
  keys: 'soustraction-images-cles',
  pirates: 'soustraction-images-pirates',
  addBridge: 'addition-decompose-dizaine',
  addRound: 'addition-decompose-compenser',
  subBridge: 'soustraction-decompose-dizaine',
  subRound: 'soustraction-decompose-compenser',
  multiplicationImages: 'multiplication-images',
  dessertTrays: 'multiplication-images-petits-gateaux',
  eggs: 'multiplication-images-oeufs',
  counters: 'multiplication-images-jetons',
  grids: 'multiplication-images-quadrillages',
  patio: 'multiplication-images-terrasses',
  chocolate: 'multiplication-images-chocolat',
  chocolateDivision: 'division-plaques-chocolat',
} as const

export const MULTIPLICATION_IMAGE_VARIANTS = {
  eggs: 'Boîtes d’œufs',
  counters: 'Sacs de jetons',
  marbles: 'Billes de couleur',
} as const
export const MULTIPLICATION_GRID_VARIANTS = {
  grids: 'Quadrillage sans parasol',
  patio: 'Pavés avec parasol',
} as const
export const MULTIPLICATION_DESSERT_VARIANTS = {
  pastries: 'Petits gâteaux sur un plateau',
  chocolates: 'Boîtes de chocolats',
} as const
export type MultiplicationImageForm = keyof typeof MULTIPLICATION_IMAGE_VARIANTS
type MultiplicationDessertForm = keyof typeof MULTIPLICATION_DESSERT_VARIANTS
export const MULTIPLICATION_PICTURE_LIMIT = MULTIPLICATION_TABLE_RANGE.max
export const MULTIPLICATION_BAG_STYLES = 10
const MULTIPLICATION_MARBLE_LETTERS = 12
export const DESSERT_TRAY_MAX_ROWS = 12
export const DESSERT_TRAY_MAX_COLUMNS = 12
export function dessertTrayLayout(pieces: number) {
  const columns = Math.min(pieces, Math.ceil(Math.sqrt(2 * pieces)))
  return { columns, rows: Math.ceil(pieces / columns) }
}
export const CHOCOLATE_BAR_MIN_SIDE = 6
export const CHOCOLATE_BAR_MAX_STACK = 10
export const CHOCOLATE_DIVISION_PORTRAITS = 10
export const CHOCOLATE_PORTION_MAX = 12
const chocolateBarSides = Array.from({ length: MULTIPLICATION_PICTURE_LIMIT - CHOCOLATE_BAR_MIN_SIDE + 1 },
  (_, i) => CHOCOLATE_BAR_MIN_SIDE + i)
const chocolateStacks = [2, 3].flatMap(groups => chocolateBarSides.flatMap(rows => chocolateBarSides.map(columns => ({
  groups, rows, columns, total: rows * columns * groups,
})))).filter(({ total }) => total <= MULTIPLICATION_TABLE_RANGE.resultMax)
export const multiplicationImageMinObjects = (form: MultiplicationImageForm) => form === 'marbles' ? 7 : 1
export const multiplicationImageForm = (variant?: string): MultiplicationImageForm =>
  variant === 'counters' || variant === 'marbles' ? variant : 'eggs'

export function fillsPictureActivityPage(type: string): boolean {
  return type === pictureMathTypes.paths || type === pictureMathTypes.keys || type === pictureMathTypes.pirates ||
    type === SUBTRACTION_TARGETS || type === SHEEP_PEN_SUBTRACTION || type === PETANQUE || type === BEACH ||
    type === FISHING_MULTIPLICATION || type === FISHING_DIVISION || type === mentalTypes.butterfly || type === mentalTypes.ladybugs
}

export const ADDITION_MENTAL = 'addition-decompose'
export const SUBTRACTION_MENTAL = 'soustraction-decompose'
export const ADDITION_MENTAL_VARIANTS = {
  decomposition: {
    label: 'Décomposition',
    instruction: 'Effectue les calculs comme dans l’exemple.',
    pictureType: undefined,
    example: undefined,
  },
  compenser: {
    label: 'Ajouter 10 puis soustraire',
    instruction: 'Ajoute 10. Soustrais ce que tu as ajouté en trop. Complète les traits.',
    pictureType: pictureMathTypes.addRound,
    example: '24 + 9 = 24 + 10 − 1 = 33',
  },
  dizaine: {
    label: 'Passer à la dizaine',
    instruction: 'Ajoute ce qui manque pour atteindre la dizaine. Ajoute ensuite le reste. Complète les traits.',
    pictureType: pictureMathTypes.addBridge,
    example: '24 + 9 = 24 + 6 + 3 = 33',
  },
} as const
export type AdditionMentalVariant = keyof typeof ADDITION_MENTAL_VARIANTS

const SUBTRACTION_MENTAL_VARIANTS = {
  decomposition: ADDITION_MENTAL_VARIANTS.decomposition,
  compenser: {
    label: 'Soustraire 10 puis ajouter',
    instruction: 'Soustrayez 10. Ajoutez ce que vous avez enlevé en trop. Complétez les traits.',
    pictureType: pictureMathTypes.subRound,
    example: '36 − 9 = 36 − 10 + 1 = 27',
  },
  dizaine: {
    label: 'Passer à la dizaine précédente',
    instruction: 'Soustrayez d’abord les unités pour arriver sur une dizaine. Soustrayez ensuite le reste. Complétez les traits.',
    pictureType: pictureMathTypes.subBridge,
    example: '34 − 9 = 34 − 4 − 5 = 25',
  },
} as const

export const isMentalArithmetic = (type: string) => type === ADDITION_MENTAL || type === SUBTRACTION_MENTAL

export function mentalArithmeticVariants(type: string) {
  return type === SUBTRACTION_MENTAL ? SUBTRACTION_MENTAL_VARIANTS : ADDITION_MENTAL_VARIANTS
}

export function mentalArithmeticVariant(value?: string): AdditionMentalVariant {
  return value === 'dizaine' || value === 'compenser' ? value : 'decomposition'
}

export function mentalArithmeticSettings(type: string, value?: string) {
  return mentalArithmeticVariants(type)[mentalArithmeticVariant(value)]
}

export function normalizeLegacyMentalBlock<T extends ExerciseBlock>(block: T): T {
  if (block.exerciseType === pictureMathTypes.subBridge) {
    return { ...block, exerciseType: SUBTRACTION_MENTAL, additionMentalVariant: 'dizaine' }
  }
  if (block.exerciseType !== pictureMathTypes.addRound && block.exerciseType !== pictureMathTypes.addBridge) return block
  return { ...block, exerciseType: ADDITION_MENTAL,
    additionMentalVariant: block.exerciseType === pictureMathTypes.addRound ? 'compenser' : 'dizaine' }
}

export const BEE_COLUMNS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const
export const BEE_ROWS = [4, 5, 6, 7, 8] as const
export const SUBTRACTION_PATH_COLUMNS = [4, 5, 6, 7, 8, 9, 10, 11, 12] as const
export const SUBTRACTION_PATH_ROWS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const
export const SUBTRACTION_PATH_MAX_TARGET = 10
export const PYRAMID_LEVELS = [3, 4, 5] as const
export const BLACKJACK_MAX_TARGET = 100
export const BLACKJACK_MAX_START = BLACKJACK_MAX_TARGET + 64
export const BLACKJACK_OUTLINES = ['bleu', 'prune', 'foret', 'ocre', 'sarcelle',
  'rouge', 'indigo', 'ardoise', 'bronze', 'rose'] as const
export const LEGACY_HEXAGON_ADDITION = 'addition-pyramide-apicole'
export type PyramidVariant = 'base' | 'trous'
export type PyramidShape = 'carre' | 'hexagone'

export type PictureMathSettings = KeyDoorSettings & {
  beeColumns?: number
  beeRows?: number
  subtractionPathColumns?: number
  subtractionPathRows?: number
  feederBagCount?: number
  feederDecoyCount?: number
  pyramidLevels?: number
  pyramidVariant?: PyramidVariant
  blackjackTarget?: number
  blackjackCards?: 2 | 4
  additionMentalVariant?: AdditionMentalVariant
  numeracyVariant?: string
  divisionWithRemainder?: boolean
}

export function beeMazeSize(columns?: number, rows?: number) {
  return {
    width: columns != null && Number.isFinite(columns) ? Math.max(BEE_COLUMNS[0], Math.min(BEE_COLUMNS.at(-1)!, Math.trunc(columns))) : 5,
    height: rows != null && Number.isFinite(rows) ? Math.max(BEE_ROWS[0], Math.min(BEE_ROWS.at(-1)!, Math.trunc(rows))) : BEE_ROWS.at(-1)!,
  }
}

export const beeColorTargets = (max: number) => [max - 2, max - 1, max]
export function subtractionPathSize(columns = 8, rows = 6) {
  return {
    width: Number.isFinite(columns) ? Math.max(SUBTRACTION_PATH_COLUMNS[0], Math.min(12, Math.trunc(columns))) : 8,
    height: Number.isFinite(rows) ? Math.max(SUBTRACTION_PATH_ROWS[0], Math.min(12, Math.trunc(rows))) : 6,
  }
}

export function beeMazeInstruction(max = 10) {
  const [green, yellow, blue] = beeColorTargets(max)
  return [
    'Calcule les additions.',
    `Entoure en vert les résultats ${green}.`,
    `Entoure en jaune les résultats ${yellow}.`,
    `Entoure en bleu les résultats ${blue}.`,
    'Trace le chemin de l’abeille à sa ruche en passant par les cases entourées.',
  ].join('\n')
}

export const FEEDER_BAG_COUNTS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const
export const FEEDER_DECOY_COUNTS = [0, 1, 2, 3, 4, 5, 6] as const

export function feederBagCount(value = 9) {
  return Math.max(FEEDER_BAG_COUNTS[0], Math.min(FEEDER_BAG_COUNTS.at(-1)!, Math.trunc(value) || 9))
}

export function feederDecoyCount(value = 0) {
  return Math.max(0, Math.min(FEEDER_DECOY_COUNTS.at(-1)!, Math.trunc(value) || 0))
}

export function feederInstruction(decoys = 0) {
  return [
    'Lisez le total voulu dans la bulle de chaque oiseau.',
    'Comptez les graines dans ses sacs déjà reçus.',
    'Reliez chaque oiseau aux sacs qui lui manquent, au-dessus ou au-dessous.',
    'Utilisez chaque sac une seule fois.',
    ...(decoys ? ['Certains sacs ne sont pas utilisés.'] : []),
  ].join('\n')
}

export const previousFeederInstruction = 'Lis le total dans le grand sac à côté de chaque oiseau. Les petits sacs montrent les graines qu’il a déjà. Relie chaque oiseau aux sacs du haut qui lui manquent. Utilise chaque sac du haut une seule fois.'

export function isFeederDefaultInstruction(instruction: string) {
  return [previousFeederInstruction, feederInstruction(), feederInstruction(1)].includes(instruction) ||
    instruction.startsWith('Lisez le total voulu dans la bulle de chaque oiseau.\nComptez les graines dans ses sacs déjà reçus.\nReliez chaque oiseau aux sacs du haut qui lui manquent.\nUtilisez chaque sac du haut une seule fois.')
}

export function blackjackTarget(value = 30) {
  return Number.isFinite(value) ? Math.max(0, Math.min(BLACKJACK_MAX_TARGET, Math.trunc(value))) : 30
}

export function isBlackjackType(type: string) {
  return type === pictureMathTypes.thirty || type === pictureMathTypes.blackjackSubtract
}

export function blackjackInstruction(value?: number, subtract = false) {
  const target = blackjackTarget(value)
  return subtract
    ? `Partez du nombre sur la première carte. Soustrayez les nombres des cartes suivantes. Complétez la dernière carte pour obtenir ${target}.`
    : `Additionne les nombres sur les cartes. Complète la dernière carte pour faire ${target}.`
}

export function isPicturePyramid(type: string): boolean {
  return type === pictureMathTypes.pyramid || type === pictureMathTypes.productPyramid
}

export function productPyramidBaseMax(levels: number): number {
  return Math.min(12, Math.floor(999_999 ** (1 / 2 ** (levels - 1))))
}

export function pyramidRows(base: number[], multiply = false) {
  const rows = [base]
  while (rows.at(-1)!.length > 1) {
    const below = rows.at(-1)!
    rows.push(below.slice(1).map((value, index) => multiply ? below[index]! * value : below[index]! + value))
  }
  return rows
}

export function pyramidLevelCount(value?: number) {
  return PYRAMID_LEVELS.find(level => level === value) ?? 3
}

export function normalizeLegacyPyramidBlock<T extends ExerciseBlock>(block: T): T {
  const multiply = block.exerciseType === pictureMathTypes.productPyramid
  const previousProduct = multiply && block.libreItems?.find(item => item.worksheetPractice?.pyramid)?.worksheetPractice?.pyramid
  if (block.exerciseType === LEGACY_HEXAGON_ADDITION || previousProduct) {
    return {
      ...block,
      exerciseType: multiply ? pictureMathTypes.productPyramid : pictureMathTypes.pyramid,
      pyramidShape: block.pyramidShape ?? 'hexagone',
      pyramidLevels: block.pyramidLevels ?? (previousProduct ? previousProduct.values.length : 4),
      pyramidVariant: block.pyramidVariant ?? (block.difficulty && block.difficulty !== 'facile' ? 'trous' : 'base'),
      libreItems: block.libreItems?.map(item => {
        const { worksheetPractice, ...rest } = item
        const previous = worksheetPractice?.pyramid
        if (!previous) return item
        const given = previous.visible.map(([row, col]) =>
          previous.values.slice(0, row).reduce((offset, values) => offset + values.length, col))
        return { ...rest, hideItemNumber: undefined,
          pictureMath: { kind: 'pyramid', rows: previous.values, given, example: false, shape: 'hexagone', multiply } }
      }),
    }
  }
  if (block.exerciseType !== pictureMathTypes.bricks) return block
  const first = block.libreItems?.find(item => item.pictureMath?.kind === 'pyramid')?.pictureMath
  return { ...block, exerciseType: pictureMathTypes.pyramid, pyramidVariant: 'trous',
    pyramidLevels: block.pyramidLevels ?? (first?.kind === 'pyramid' ? first.rows.length : 4) }
}

export function normalizeLegacyDessertBlock(block: ExerciseBlock): ExerciseBlock {
  if (block.exerciseType !== pictureMathTypes.dessertTrays || !block.libreItems) return block
  const obsoleteInstruction = /^Compte(?:z)? les contenants, puis les pièces dans un contenant\. Écri(?:s|vez) la multiplication et le nombre total de pièces\.$/u
  const previousItems = block.libreItems
  const libreItems = previousItems.map(item => {
    const picture = item.pictureMath
    if (picture?.kind !== 'multiply' || (picture.form !== 'pastries' && picture.form !== 'chocolates')) return item
    const { groupSize, ...tray } = picture
    if (groupSize === undefined) return item
    return { ...item, pictureMath: { ...tray, rows: tray.groups, columns: groupSize, groups: 1 } }
  })
  const libreInstruction = obsoleteInstruction.test(block.libreInstruction ?? '') ? undefined : block.libreInstruction
  if (libreInstruction === block.libreInstruction && libreItems.every((item, i) => item === previousItems[i])) return block
  return { ...block, libreInstruction, libreItems }
}

type Calculation = { text: string; result: number }
type MazeCell = { text: string; route?: number; color?: number }
export type PictureMathActivity =
  | { kind: 'bee' | 'paths' | 'maze'; width: number; height: number; cells: MazeCell[]; route: number[];
      target?: number; beeTargetMax?: number; pathTargets?: [number, number] }
  | { kind: 'pyramid'; rows: number[][]; given: number[]; example: boolean; shape?: PyramidShape; multiply?: boolean }
  | { kind: 'thirty'; values: number[]; hidden: number; target?: number; outline?: typeof BLACKJACK_OUTLINES[number]; subtract?: boolean }
  | { kind: 'twenty'; values: number[]; hidden: number }
  | { kind: 'decompose'; formula: (number | string)[]; missing: number[]; example?: string }
  | KeyDoorPuzzle
  | { kind: 'birds'; bags: number[]; birds: { name: string; given: number[]; bags: number[]; total: number }[] }
  | { kind: 'pirates'; code: number[]; scrolls: { name: string; calculations: Calculation[]; valid: boolean }[] }
  | { kind: 'multiply'; form: MultiplicationImageForm | MultiplicationDessertForm | 'grids' | 'patio' | 'chocolate';
      rows: number; columns: number; groups: number; groupSize?: number; bagStyle?: number;
      marbleLetter?: number; scatterSeed?: number }
  | { kind: 'chocolate-division'; rows: number; columns: number; groups: number; squares: number; portrait: number; allowRemainder: boolean }
  | DivisionPicture

const names = ['Iris', 'Yanis', 'Mina', 'Noham', 'Lina', 'Sam', 'Awa', 'Nina']
const sum = (numbers: readonly number[]) => numbers.reduce((total, n) => total + n, 0)

function activity(pictureMath: PictureMathActivity, answer: string): MathItem {
  return { layout: 'picture-math', pictureMath, answer }
}

export function chocolateDivisionInstruction(allowRemainder = false) {
  return [
    'Comptez les carrés de chocolat sur toutes les plaques.',
    'Lisez combien de carrés l’adolescente mange à la fois.',
    'Combien de fois peut-elle manger cette quantité ?',
    ...(allowRemainder ? ['Indiquez le nombre de carrés qui restent.'] : []),
  ].join('\n')
}

export function chocolateDivisionResult({ rows, columns, groups, squares, allowRemainder }: Extract<PictureMathActivity, { kind: 'chocolate-division' }>) {
  const total = rows * columns * groups
  const whole = Math.floor(total / squares)
  const remainder = total % squares
  return {
    calculation: `${total} ÷ ${squares} = ${whole}${remainder ? ` (reste ${remainder})` : ''}`,
    answer: `${whole} fois${allowRemainder && remainder ? ` et il reste ${remainder} carré${remainder > 1 ? 's' : ''}` : ''}`,
  }
}

export function normalizeChocolateDivision(picture: Extract<PictureMathActivity, { kind: 'chocolate-division' }>) {
  let squares = Math.max(1, Math.min(CHOCOLATE_PORTION_MAX, Math.trunc(picture.squares)))
  const total = picture.rows * picture.columns * picture.groups
  if (!picture.allowRemainder) {
    while (squares > 1 && total % squares !== 0) squares--
  }
  return { ...picture, squares }
}

export function mentalStrategy(a: number, b: number, subtract: boolean, round: boolean, example?: string) {
  const op = subtract ? ' − ' : ' + '
  const bridge = subtract ? a % 10 : 10 - a % 10
  const result = subtract ? a - b : a + b
  const secondOp = round ? subtract ? ' + ' : ' − ' : op
  return activity({ kind: 'decompose',
    formula: [a, op, b, ' = ', a, op, round ? 10 : bridge, secondOp, round ? 10 - b : b - bridge, ' = ', result],
    missing: [6, 8, 10], example,
  }, String(result))
}

export function normalizeMentalStrategy(item: MathItem, exerciseType: string): MathItem {
  const picture = item.pictureMath
  if (picture?.kind !== 'decompose') return item
  const [a, , b] = picture.formula
  if (exerciseType === SUBTRACTION_MENTAL && picture.formula.length === 15 && typeof a === 'number' && typeof b === 'number') {
    return { ...item, ...mentalStrategy(a, b, true, false) }
  }
  return picture.example ? { ...item, pictureMath: { ...picture, example: undefined } } : item
}

function calculation(rng: Rng, result: number, minus: boolean, small = false): Calculation {
  const extra = int(rng, small ? 0 : 1, small ? 10 - result : 9)
  const first = minus ? result + extra : int(rng, Math.max(0, result - (small ? 10 : 99)), result)
  return { text: minus ? `${first} − ${extra}` : `${first} + ${result - first}`, result }
}

function bee(rng: Rng, difficulty: Difficulty, settings: PictureMathSettings) {
  const { width, height } = beeMazeSize(settings.beeColumns, settings.beeRows)
  const max = calcBound(difficulty)
  let column = Math.floor(width / 2)
  const route = Array.from({ length: height }, (_, row) => {
    if (row > 0) column = Math.max(1, Math.min(width - 2, column + (row % 2 ? -int(rng, 0, 1) : int(rng, 0, 1))))
    return row * width + column
  })
  const targets = beeColorTargets(max)
  const colors = shuffle(rng, Array.from({ length: height }, (_, row) => targets[row % targets.length]!))
  const cells = Array.from({ length: width * height }, (_, index) => {
    const onPath = route.indexOf(index)
    const color = onPath >= 0 ? colors[onPath] : undefined
    const total = color ?? int(rng, 0, max - targets.length)
    const first = int(rng, 0, total)
    return { text: `${first} + ${total - first}`, color }
  })
  return activity({ kind: 'bee', width, height, cells, route, beeTargetMax: max }, colors.join(' → '))
}

export function subtractionPathTargets({ target = 3, pathTargets }: { target?: number; pathTargets?: [number, number] }): [number, number] {
  return pathTargets ?? [target, target === 3 ? 5 : 3]
}

function subtractionPaths(rng: Rng, width: number, height: number, targets: [number, number]) {
  const middle = Math.floor(width / 2)
  const paths = ([[0, middle - 1], [middle, width - 1]] as const).map(([left, right]) => {
    let column = int(rng, left, right)
    let previousMove = 0
    const path: number[] = []
    for (let row = 0; row < height; row++) {
      path.push(row * width + column)
      if (row === 0 || row === height - 1) continue
      // Éviter deux virages inverses d’affilée, qui ouvriraient un raccourci.
      const moves = [0]
      if (column > left && previousMove !== 1) moves.push(-1)
      if (column < right && previousMove !== -1) moves.push(1)
      const move = pick(rng, moves)
      column += move
      if (move !== 0) path.push(row * width + column)
      previousMove = move
    }
    return path
  })
  const other = Array.from({ length: SUBTRACTION_PATH_MAX_TARGET + 1 }, (_, value) => value)
    .filter(value => !targets.includes(value))
  const cells = Array.from({ length: width * height }, (_, index) => {
    const route = paths.findIndex((path) => path.includes(index))
    const target = targets[route] ?? other[int(rng, 0, other.length - 1)]!
    return { text: calculation(rng, target, true, true).text, route: route >= 0 ? route : undefined }
  })
  return { ...activity({ kind: 'paths', width, height, cells, route: paths.flat(), target: targets[0], pathTargets: targets },
    targets.join(' et ')), hideItemNumber: true }
}

export function resizeSubtractionPaths(item: MathItem, rng: Rng, settings: PictureMathSettings): MathItem {
  const picture = item.pictureMath
  if (picture?.kind !== 'paths') return item
  const { width, height } = subtractionPathSize(settings.subtractionPathColumns ?? picture.width, settings.subtractionPathRows ?? picture.height)
  if (width === picture.width && height === picture.height) return item.hideItemNumber ? item : { ...item, hideItemNumber: true }
  return { ...item, ...subtractionPaths(rng, width, height, subtractionPathTargets(picture)) }
}

export function resizeKeyDoorPuzzle(item: MathItem, rng: Rng, settings: KeyDoorSettings): MathItem {
  const picture = item.pictureMath
  if (picture?.kind !== 'keys') return item
  const next = keyDoorPuzzle(rng, settings, picture)
  return next === picture && item.hideItemNumber ? item : {
    ...item, pictureMath: next, answer: keyDoorAnswer(next), hideItemNumber: true,
  }
}

type PirateScroll = Extract<PictureMathActivity, { kind: 'pirates' }>['scrolls'][number]

function matchesPirateCode(scroll: PirateScroll, code: number[]): boolean {
  return scroll.calculations.length === code.length && code.every(value =>
    scroll.calculations.some(({ result }) => result === value))
}

function pirateCalculationKey({ text }: Calculation) {
  const operands = text.split(' + ').map(Number)
  return operands.length === 2 ? operands.sort((a, b) => a - b).join(' + ') : text
}

function makePiratePuzzle(rng: Rng, code: number[], previous: PirateScroll[] = []): MathItem {
  const complete = previous.filter(scroll => scroll.calculations.length === code.length)
  const winners = complete.filter(scroll => matchesPirateCode(scroll, code)).slice(0, 2)
  const distractors = complete.filter(scroll => !matchesPirateCode(scroll, code)).slice(0, 4)
  const retained = [...winners, ...distractors]
  const usedCalculations = new Set<string>()
  const distinctCalculation = (result: number, subtract: boolean, saved?: Calculation): Calculation => {
    if (saved && !usedCalculations.has(pirateCalculationKey(saved))) {
      usedCalculations.add(pirateCalculationKey(saved))
      return saved
    }
    const choices = (minus: boolean) => Array.from({
      length: minus ? 9 : Math.min(9, Math.floor((result - 1) / 2)),
    }, (_, index) => {
      const term = index + 1
      return { result, text: minus ? `${result + term} − ${term}` : `${result - term} + ${term}` }
    }).filter(entry => !usedCalculations.has(pirateCalculationKey(entry)))
    const preferred = choices(subtract)
    const fresh = pick(rng, preferred.length ? preferred : choices(!subtract))
    usedCalculations.add(pirateCalculationKey(fresh))
    return fresh
  }
  const scrolls = retained.map(scroll => ({
    ...scroll,
    valid: winners.includes(scroll),
    calculations: scroll.calculations.map(entry => distinctCalculation(entry.result, entry.text.includes('−'), entry)),
  }))
  const availableNames = shuffle(rng, names.filter(name => !retained.some(scroll => scroll.name === name)))
  const start = Math.min(...code)
  const wrongNumbers = shuffle(rng, Array.from({ length: 12 }, (_, i) => start + i + 1).filter(n => !code.includes(n)))
  for (let index = scrolls.length; index < 6; index++) {
    const valid = index - retained.length < 2 - winners.length
    const values = valid ? [...code] : code.map((value, position) => position === index % code.length ? wrongNumbers.pop()! : value)
    const calculations = shuffle(rng, values).map((value, position) => distinctCalculation(value, (position + index) % 2 === 0))
    scrolls.push({ name: availableNames.pop()!, calculations, valid })
  }
  const mixed = shuffle(rng, scrolls)
  return { ...activity({ kind: 'pirates', code, scrolls: mixed }, mixed.filter(({ valid }) => valid).map(({ name }) => name).join(', ')), hideItemNumber: true }
}

export function completePirateScrolls(item: MathItem, rng: Rng): MathItem {
  const picture = item.pictureMath
  if (picture?.kind !== 'pirates') return item
  const { code, scrolls } = picture
  const calculations = scrolls.flatMap(scroll => scroll.calculations.map(pirateCalculationKey))
  if (scrolls.length === 6 && scrolls.filter(({ valid }) => valid).length === 2 &&
    scrolls.every(scroll => scroll.calculations.length === 4 && scroll.valid === matchesPirateCode(scroll, code)) &&
    new Set(calculations).size === calculations.length) return item.hideItemNumber ? item : { ...item, hideItemNumber: true }
  return { ...item, ...makePiratePuzzle(rng, code, scrolls) }
}

export function mazePaths(width: number, height: number, finish: number): number[][] {
  const paths: number[][] = []
  function walk(position: number, path: number[]) {
    if (position === finish) {
      paths.push(path)
      return
    }
    const x = position % width, y = Math.floor(position / width)
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]] as const) {
      const xx = x + dx, yy = y + dy, next = yy * width + xx
      if (xx >= 0 && xx < width && yy >= 0 && yy < height && !path.includes(next)) walk(next, [...path, next])
    }
  }
  walk(0, [0])
  return paths
}

function sumMaze(rng: Rng, max: number) {
  const width = 4, height = 3, finish = 7
  const paths = mazePaths(width, height, finish)
  for (let attempt = 0; attempt < 80; attempt++) {
    const numbers = Array.from({ length: width * height }, () => int(rng, 1, Math.floor(max * .18)))
    const totals = new Map<number, number[][]>()
    for (const path of paths) {
      const value = sum(path.map((position) => numbers[position]!))
      const current = totals.get(value) ?? []
      current.push(path)
      totals.set(value, current)
    }
    const choices = [...totals].filter(([target, candidates]) => target <= max && candidates.length === 1 && candidates[0]!.length >= 6)
    if (!choices.length) continue
    const [target, [route]] = choices[int(rng, 0, choices.length - 1)]!
    return activity({ kind: 'maze', width, height, cells: numbers.map(String).map((text) => ({ text })), route: route!, target }, String(target))
  }
  const numbers = [9, 80, 18, 75, 7, 11, 8, 14, 95, 71, 90, 90].map(n => n * max / 100)
  const target = 49 * max / 100
  return activity({ kind: 'maze', width, height, cells: numbers.map(String).map((text) => ({ text })), route: [0, 4, 5, 6, 7], target }, String(target))
}

export function pictureMathItems(type: string, count: number, rng: Rng,
  difficulty: Difficulty = 'moyen', settings: PictureMathSettings = {}, range?: NumberRange): MathItem[] | undefined {
  const entry = Object.entries(pictureMathTypes).find(([, id]) => id === type)
  if (!entry) return
  const kind = entry[0] as keyof typeof pictureMathTypes
  const pairs = (leftMin: number, leftMax: number, rightMin: number, rightMax: number) =>
    range ? Array.from({ length: leftMax - leftMin + 1 }, (_, a) => a + leftMin)
      .flatMap(a => Array.from({ length: rightMax - rightMin + 1 }, (_, b): [number, number] => [a, b + rightMin]))
      .filter(([a, b]) => valuesInRange(range, [a, b], [a * b])) : undefined
  if (kind === 'multiplicationImages') {
    const form = multiplicationImageForm(settings.numeracyVariant)
    const available = pairs(1, MULTIPLICATION_PICTURE_LIMIT, multiplicationImageMinObjects(form), MULTIPLICATION_PICTURE_LIMIT)
    if (available?.length === 0) return [noWorksheetValues()]
    return Array.from({ length: count }, () => {
      const [groups, groupSize] = available ? pick(rng, available) :
        [int(rng, 1, MULTIPLICATION_PICTURE_LIMIT), int(rng, multiplicationImageMinObjects(form), MULTIPLICATION_PICTURE_LIMIT)]
      const rows = form === 'counters' ? 3 : 2
      const bagStyle = form === 'counters' ? int(rng, 0, MULTIPLICATION_BAG_STYLES - 1) : undefined
      const marbleLetter = form === 'marbles' ? int(rng, 0, MULTIPLICATION_MARBLE_LETTERS - 1) : undefined
      return activity({ kind: 'multiply', form, groups, groupSize, rows, columns: Math.ceil(groupSize / rows), bagStyle, marbleLetter },
        String(groups * groupSize))
    })
  }
  if (kind === 'grids') {
    const form = settings.numeracyVariant === 'patio' ? 'patio' : 'grids'
    const available = pairs(2, MULTIPLICATION_PICTURE_LIMIT, 2, MULTIPLICATION_PICTURE_LIMIT)
    if (available?.length === 0) return [noWorksheetValues()]
    return Array.from({ length: count }, () => {
      const [rows, columns] = available ? pick(rng, available) :
        [int(rng, 5, MULTIPLICATION_PICTURE_LIMIT), int(rng, 6, MULTIPLICATION_PICTURE_LIMIT)]
      return activity({ kind: 'multiply', form, rows, columns, groups: 1 }, String(rows * columns))
    })
  }
  if (kind === 'dessertTrays') {
    const form = settings.numeracyVariant === 'chocolates' ? 'chocolates' : 'pastries'
    const available = pairs(1, DESSERT_TRAY_MAX_ROWS, 1, DESSERT_TRAY_MAX_COLUMNS)
    if (available?.length === 0) return [noWorksheetValues()]
    const largeTrays = available?.filter(([rows, columns]) => rows >= 5 && columns >= 7)
    return Array.from({ length: count }, (_, index) => {
      const large = index === 0
      const options = large && largeTrays?.length ? largeTrays : available
      const [rows, columns] = options ? pick(rng, options) :
        [int(rng, large ? 5 : 2, DESSERT_TRAY_MAX_ROWS), int(rng, large ? 7 : 2, DESSERT_TRAY_MAX_COLUMNS)]
      return activity({ kind: 'multiply', form, groups: 1, rows, columns,
        scatterSeed: int(rng, 1, 1_000_000) }, String(rows * columns))
    })
  }
  if (kind === 'chocolate') {
    const available = range ? chocolateStacks.filter(({ rows, columns, groups, total }) =>
      valuesInRange(range, [groups, rows, columns], [total])) : chocolateStacks
    if (available.length === 0) return [noWorksheetValues()]
    return Array.from({ length: count }, () => {
      const { rows, columns, groups, total } = pick(rng, available)
      return activity({ kind: 'multiply', form: 'chocolate', rows, columns, groups }, String(total))
    })
  }
  if (kind === 'chocolateDivision') {
    const allowRemainder = settings.divisionWithRemainder ?? false
    const candidates = chocolateStacks.flatMap(({ rows, columns, groups, total }) =>
      Array.from({ length: CHOCOLATE_PORTION_MAX }, (_, i) => i + 1)
        .filter(squares => (allowRemainder || total % squares === 0) &&
          valuesInRange(range, [total, squares], [Math.floor(total / squares)]))
        .map(squares => ({ rows, columns, groups, squares, total })))
    if (!candidates.length) return [noWorksheetValues()]
    const withRemainder = allowRemainder ? candidates.filter(({ squares, total }) => total % squares !== 0) : []
    const choices = shuffle(rng, withRemainder.length ? withRemainder : candidates)
    const portraits = shuffle(rng, Array.from({ length: CHOCOLATE_DIVISION_PORTRAITS }, (_, i) => i + 1))
    return Array.from({ length: count }, (_, index) => {
      const { rows, columns, groups, squares } = choices[index % choices.length]!
      const picture: Extract<PictureMathActivity, { kind: 'chocolate-division' }> = {
        kind: 'chocolate-division', rows, columns, groups, squares, portrait: portraits[index % portraits.length]!, allowRemainder,
      }
      return { ...activity(picture, chocolateDivisionResult(picture).answer), hideItemNumber: true }
    })
  }
  const max = calcBound(difficulty)
  const eggCase = kind === 'eggs' ? int(rng, 0, 29) : 0
  const outlines = isBlackjackType(type) ? shuffle(rng, BLACKJACK_OUTLINES) : BLACKJACK_OUTLINES
  const startOffsets = kind === 'blackjackSubtract' ? shuffle(rng, Array.from({ length: 60 }, (_, i) => i + 5)) : []
  const pyramid = kind === 'pyramid' || kind === 'productPyramid'
  return Array.from({ length: count + (pyramid ? 1 : 0) }, (_, i) => {
    if (kind === 'bee') return bee(rng, difficulty, settings)
    if (kind === 'paths') {
      const { width, height } = subtractionPathSize(settings.subtractionPathColumns, settings.subtractionPathRows)
      const first = rng() < .5 ? 3 : 5
      return subtractionPaths(rng, width, height, [first, first === 3 ? 5 : 3])
    }
    if (kind === 'maze') return sumMaze(rng, max)
    if (pyramid || kind === 'bricks') {
      const example = pyramid && i === 0
      const size = example ? 3 : pyramid ? pyramidLevelCount(settings.pyramidLevels) : i % 2 === 0 ? 4 : 3
      const multiply = kind === 'productPyramid'
      const baseMax = example ? 9 : Math.floor(max / 2 ** (size - 1))
      const factor = 2 ** (size - 1)
      const resultMax = range?.resultMax ?? Infinity
      const customMin = Math.max(multiply ? 1 : 0, Math.ceil(range?.min ?? 0))
      const customMax = Math.floor(Math.min(range?.max ?? Infinity,
        multiply ? productPyramidBaseMax(size) : 999_999 / factor,
        multiply ? resultMax ** (1 / factor) : resultMax / factor))
      if (range && !example && customMax < customMin) return noWorksheetValues()
      const base = range && !example ? Array.from({ length: size }, () => int(rng, customMin, customMax))
        : multiply ? example ? [2, 3, 2] : Array.from({ length: size }, () =>
        int(rng, 1, Math.min(productPyramidBaseMax(size), difficulty === 'facile' ? 5 : difficulty === 'moyen' ? 7 : 9)))
        : Array.from({ length: size }, () => int(rng, 0, baseMax))
      const rows = pyramidRows(base, multiply)
      const given = rows[0]!.map((_, at) => at)
      if (kind === 'bricks' ? i % 3 !== 0 : !example && settings.pyramidVariant === 'trous') {
        const missing = int(rng, 0, size - 1)
        given.splice(missing, 1)
        given.push(size + Math.max(0, missing - 1))
      }
      return {
        ...activity({ kind: 'pyramid', rows, given, example, ...(multiply && { multiply }) }, rows.flat().join(', ')),
        ...(example && { hideItemNumber: true, noPoints: true }),
      }
    }
    if (kind === 'thirty') {
      const target = blackjackTarget(settings.blackjackTarget)
      const hidden = settings.blackjackCards === 4 ? 3 : 1
      // Les coupures répartissent le total entre les cartes, y compris lorsque le total est petit.
      const cuts = Array.from({ length: hidden }, () => int(rng, 0, target)).sort((a, b) => a - b)
      const values = [...cuts, target].map((end, index) => end - (cuts[index - 1] ?? 0))
      const shuffled = shuffle(rng, values)
      return activity({ kind, values: shuffled, hidden, target, outline: outlines[i % outlines.length] }, String(shuffled[hidden]))
    }
    if (kind === 'blackjackSubtract') {
      const target = blackjackTarget(settings.blackjackTarget)
      const offset = startOffsets[i % startOffsets.length]!
      const start = target + offset
      const hidden = settings.blackjackCards === 4 ? 3 : 1
      const cuts = hidden === 3 ? shuffle(rng, Array.from({ length: offset - 1 }, (_, n) => n + 1)).slice(0, 2).sort((a, b) => a - b) : []
      const amounts = [...cuts, offset].map((end, index) => end - (cuts[index - 1] ?? 0))
      return activity({ kind: 'thirty', values: [start, ...amounts], hidden, target, subtract: true, outline: outlines[i % outlines.length] }, String(amounts.at(-1)))
    }
    if (kind === 'twenty') {
      const numbers = [int(rng, 1, 7), int(rng, 1, 7), int(rng, 1, 6)]
      const missing = 20 - sum(numbers)
      const hidden = int(rng, 0, 3)
      numbers.splice(hidden, 0, missing)
      return activity({ kind, values: numbers, hidden }, String(missing))
    }
    if (kind === 'addBridge' || kind === 'addRound' || kind === 'subBridge' || kind === 'subRound') {
      const subtract = kind === 'subBridge' || kind === 'subRound'
      const round = kind === 'addRound' || kind === 'subRound'
      if (range) {
        const candidates = Array.from({ length: 90 }, (_, i) => i + 10).flatMap(a => {
          const bridge = subtract ? a % 10 : 10 - a % 10
          return Array.from({ length: 9 }, (_, j) => j + 1)
            .filter(b => (round || b >= bridge) && valuesInRange(range, [a, b], [subtract ? a - b : a + b]))
            .map(b => [a, b] as const)
        })
        if (!candidates.length) return noWorksheetValues()
        const [a, b] = pick(rng, candidates)
        return mentalStrategy(a, b, subtract, round)
      }
      const tens = int(rng, 2, max / 10 - (subtract ? 1 : 2)) * 10
      const a = tens + (subtract ? int(rng, 2, 8) : int(rng, 4, 9))
      const b = int(rng, subtract ? round ? 7 : a % 10 + 1 : Math.max(7, 11 - a % 10), 9)
      const variants = mentalArithmeticVariants(subtract ? SUBTRACTION_MENTAL : ADDITION_MENTAL)
      const example = i === 0 && !settings.additionMentalVariant ? variants[round ? 'compenser' : 'dizaine'].example : undefined
      return mentalStrategy(a, b, subtract, round, example)
    }
    if (kind === 'keys') {
      const picture = keyDoorPuzzle(rng, settings)
      return { ...activity(picture, keyDoorAnswer(picture)), hideItemNumber: true }
    }
    if (kind === 'birds') {
      const neededCount = feederBagCount(settings.feederBagCount)
      const decoys = feederDecoyCount(settings.feederDecoyCount)
      const bags = shuffle(rng, Array.from({ length: Math.floor(max / 6) - 1 },
        (_, n) => n + 2)).slice(0, neededCount)
      const birds = ['Paco', 'Lali', 'Nino'].map((name, index) => {
        const given = index === 0 ? [int(rng, 2, max * .08), int(rng, 2, max * .08)] : index === 2 ? [int(rng, 3, max * .09)] : []
        const needed = bags.slice(Math.ceil(index * neededCount / 3), Math.ceil((index + 1) * neededCount / 3))
        return { name, given, bags: needed, total: sum([...given, ...needed]) }
      })
      const maxNeeded = Math.max(...birds.map(bird => sum(bird.bags)))
      const decoyBags = shuffle(rng, Array.from({ length: Math.min(20, max - maxNeeded) }, (_, index) => maxNeeded + index + 1)).slice(0, decoys)
      return activity({ kind, bags: shuffle(rng, [...bags, ...decoyBags]), birds }, birds.map(({ name, bags }) => `${name} : ${bags.join(' + ')}`).join(' ; '))
    }
    if (kind === 'pirates') {
      const numbers = shuffle(rng, Array.from({ length: max - 24 }, (_, n) => n + 15))
      return makePiratePuzzle(rng, numbers.slice(0, 4))
    }
    const dimensions = int(rng, 0, 41)
    const counterCase = kind === 'counters' ? int(rng, 0, 31) : 0
    const groupSize = kind === 'eggs' ? 4 + (i + Math.floor(eggCase / 10)) % 3 :
      kind === 'counters' ? 5 + Math.floor(counterCase / 8) : undefined
    const rows = groupSize ? 2 : 4 + Math.floor(dimensions / 7)
    const columns = groupSize ? Math.ceil(groupSize / rows) : 4 + dimensions % 7
    const groups = kind === 'eggs' ? 2 + (i === 0 ? eggCase % 10 : int(rng, 0, 9)) :
      kind === 'counters' ? 2 + counterCase % 8 : 1
    return activity({ kind: 'multiply', form: kind, rows, columns, groups, groupSize }, String((groupSize ?? rows * columns) * groups))
  })
}
