import { int, pick, shuffle, type Rng } from './rng'
import { fmt } from './column-arith'
import { geometryPractice, geometryPracticeDefinitions, PROTRACTOR_QUESTIONS_PER_SHEET, readProtractor, sharedPerimeter, TWO_UNITS_PER_SHEET, twoUnitMeasurements } from './geometry-curriculum-practice'
import { CONTOURS_PER_SHEET, FIGURE_CONTOURS } from './geometry-contours'
import { areaPracticeDefinitions, type AreaPracticeValues } from './area-practice'
import { volumeWorkshopDefinitions } from './volume-workshops'
import { MEASURE_SEGMENTS, MEASURE_SEGMENTS_INSTRUCTION, measuredSegmentFigures, SEGMENT_FIGURES_PER_SHEET, type MeasuredSegments } from './measured-segments'
import { drawSegments, TRACE_SEGMENTS, TRACE_FIGURES_PER_SHEET, type DrawnSegments } from './trace-segments'
import { pointsAtDistance, POINTS_ON_LINES, POINT_FIGURES_PER_SHEET, type PointsOnLines } from './points-on-lines'
import { FLOORBOARD_INSTRUCTION, FLOORBOARD_PUZZLE, floorboardPuzzle, type FloorboardPuzzle } from './floorboard-puzzle'
import { BROKEN_LINES, BROKEN_LINES_INSTRUCTION, drawBrokenLines, type BrokenLines } from './broken-lines'
import { calcBound, pickInRange, type NumberRange } from './difficulty'
import { PERIMETER_DEFAULT_RANGE } from './mesures'
import { SHAPE_PROPERTIES_TOPIC } from './shape-properties'
import { TIME_MEASUREMENT_TOPIC } from './measurement-pictures'
import type { Difficulty, ExerciseType, MathItem } from './types'

type Point = readonly [number, number]
export const SPLIT_PRODUCTS = 'multiplication-rectangle-decoupe'
export const MEASURE_SQUARE_UNITS = 'grandeurs-carreaux'
export const MEASURE_ELAPSED_TIME = 'grandeurs-durees'
export const BALANCE_WEIGHTS = 'grandeurs-masses-equilibre'
export const BALANCE_QUESTIONS_PER_SHEET = 2
export const MEASURE_UNIT_STRIP = 'grandeurs-petits-traits'
export const UNIT_STRIPS_PER_SHEET = 2
export const COMPARE_ANGLES = 'figures-comparer-angles'
export const COMPARE_ANGLE_MAX = 10
const angleComparisonColors = ['#245895', '#922651', '#216a55', '#8d451c', '#583888', '#185d72', '#9e3b2f', '#496628', '#3d4c91', '#70334e']
export const comparisonAngleCount = (count = 5) => Math.min(COMPARE_ANGLE_MAX, Math.max(2, Math.round(count) || 5))
const splitProductColors = [
  { name: 'Rouge', plural: 'rouges', fill: '#f3b6ac' },
  { name: 'Bleu', plural: 'bleues', fill: '#a8cee8' },
  { name: 'Vert', plural: 'vertes', fill: '#b9daa6' },
  { name: 'Violet', plural: 'violettes', fill: '#d8bee8' },
  { name: 'Orange', plural: 'orange', fill: '#f4c291' },
  { name: 'Jaune', plural: 'jaunes', fill: '#f1dc94' },
] as const
type SplitProductColors = readonly [typeof splitProductColors[number], typeof splitProductColors[number]]
export type DrawingMark =
  | { kind: 'line' | 'polygon'; points: Point[]; fill?: string; stroke?: string; endMarks?: boolean; dashed?: boolean; solution?: boolean; emphasis?: boolean }
  | { kind: 'text'; at: Point; text: string; align?: 'start' | 'middle' | 'end'; fill?: string; solution?: boolean }
  | { kind: 'circle'; at: Point; radius: number; fill?: string; solution?: boolean; outline?: boolean }
  | { kind: 'path'; at: Point; d: string; solution?: boolean }
  | { kind: 'perimeter-cloud'; at: Point; variant: number; solution?: boolean }

export const HIDDEN_PERIMETERS = 'mesures-perimetres-caches'

export type MeasurementWorkshop = {
  width: number
  height: number
  physical?: boolean
  calculationDraft?: true
  hiddenPerimeter?: { scenario: number; cloud: number; colors: [string, string, string] }
  values?: number[]
  areaPractice?: AreaPracticeValues
  grid?: { step: number; x: number; y: number }
  marks: DrawingMark[]
  questions: { prompt: string; solution: string; choices?: string[]; choiceTable?: { letters: string[]; checked: string[] } }[]
  splitProducts?: { colors: SplitProductColors; expressions: [string, string] }
  unitStrip?: { variant: number; labels: [string, string] }
  twoUnits?: { lengths: [number, number]; multiple: number; index: number }
  measuredSegments?: MeasuredSegments
  drawnSegments?: DrawnSegments
  pointDistances?: PointsOnLines
  floorboardPuzzle?: FloorboardPuzzle
  brokenLines?: BrokenLines
  balanceMasses?: { weights: number[]; objectOnLeft: boolean; missing: number; appearance: number }
  angleComparison?: {
    figures: { label: string; degrees: number; rotation: number; lengths: number[]; color: string }[]
    descending: boolean
    order: string[]
  }
  protractor?: true
}

const line = (points: Point[], options: Partial<Omit<Extract<DrawingMark, { points: Point[] }>, 'kind' | 'points'>> = {}): DrawingMark =>
  ({ kind: 'line', points, ...options })
const polygon = (points: Point[], fill = 'none', solution = false): DrawingMark => ({ kind: 'polygon', points, fill, solution })
const text = (x: number, y: number, label: string, solution = false, align?: 'start' | 'end'): DrawingMark => ({ kind: 'text', at: [x, y], text: label, solution, align })
const circle = (x: number, y: number, radius: number, fill: string, solution = false): DrawingMark => ({ kind: 'circle', at: [x, y], radius, fill, solution })
const question = (prompt: string, solution: string) => ({ prompt, solution })
const colors = ['#c9dcea', '#f4cdb6', '#d7e4b7', '#dcd1e9', '#edccd7', '#bce2d9']

function rectangle(x: number, y: number, width: number, height: number): Point[] {
  return [[x, y], [x + width, y], [x + width, y + height], [x, y + height]]
}

export function squareUnits(width: number, height: number): MeasurementWorkshop {
  const x = 8, y = 8, size = 8
  const corner = x + width * size, bottom = y + height * size
  const areaA = width * height
  const widthB = width + 2
  const wholeB = widthB * (height - 1) - 2
  const areaB = wholeB + 1
  const startB = corner + 2 * size, endB = startB + widthB * size
  return {
    values: [width, height],
    width: endB + 8, height: bottom + 8, grid: { step: size, x: 0, y: 0 },
    marks: [
      text(x + width * size / 2, y - 3, 'A'), polygon(rectangle(x, y, width * size, height * size), colors[0]),
      text(startB + widthB * size / 2, y - 3, 'B'),
      polygon([[startB, y], [endB - size, y], [endB, y + size], [endB, y + (height - 1) * size],
        [startB + size, y + (height - 1) * size], [startB, y + (height - 2) * size]], colors[2]),
    ],
    questions: [
      question('Comptez les carreaux entiers et les demi-carreaux. Donnez l’aire de A et de B.',
        `A = ${areaA} cm². B = ${wholeB} + 0,5 + 0,5 = ${areaB} cm².`),
      question('Comparez les deux aires avec <, = ou >.', `A ${areaA === areaB ? '=' : areaA < areaB ? '<' : '>'} B.`),
    ],
  }
}

function areaInSquares(rng: Rng): MeasurementWorkshop {
  const height = int(rng, 3, 4)
  return squareUnits(int(rng, 2, 5), height)
}

export function elapsedTime(hour: number, startMinutes: number, endMinutes: number): MeasurementWorkshop {
  const first = 60 - startMinutes
  const length = first + endMinutes
  const midpoint = 9 + 106 * first / length
  const start = `${hour} h ${startMinutes}`
  const end = `${hour + 1} h ${String(endMinutes).padStart(2, '0')}`
  return {
    values: [hour, startMinutes, endMinutes],
    width: 124, height: 33, marks: [
      line([[9, 15], [115, 15]]),
      line([[9, 12], [9, 18]]), line([[midpoint, 12], [midpoint, 18]]), line([[115, 12], [115, 18]]),
      text(9, 23, start), text(midpoint, 23, `${hour + 1} h`), text(115, 23, end),
      text((9 + midpoint) / 2, 10, `${first} min`, true), text((115 + midpoint) / 2, 10, `${endMinutes} min`, true),
    ],
    questions: [
      question(`Combien de minutes passent de ${start} à ${hour + 1} h ?`, `${first} min`),
      question('Combien de temps dure le trajet en tout ?', `${first} + ${endMinutes} = ${length} min.`),
    ],
  }
}

function durationOnTimeline(rng: Rng): MeasurementWorkshop {
  return elapsedTime(int(rng, 7, 17), pick(rng, [35, 40, 45, 50]), pick(rng, [10, 15, 20, 25]))
}

function balanceWeights(rng: Rng, _level: Difficulty, index: number): MeasurementWorkshop {
  const weights = shuffle(rng, [60, 85, 100, 120, 150, 180, 200]).slice(0, 3)
  return buildBalanceWeights(weights, int(rng, 0, 1) === 0, index % 2 === 0 ? 3 : int(rng, 0, 2), int(rng, 0, 5))
}

export const balanceKilograms = (grams: number) => fmt(grams / 1000)

export function buildBalanceWeights(weights: number[], objectOnLeft: boolean, missing = 3, appearance = 0): MeasurementWorkshop {
  const whole = missing === 3
  const result = whole ? weights.reduce((sum, weight) => sum + weight, 0) : weights[missing]!
  return {
    balanceMasses: { weights, objectOnLeft, missing, appearance },
    width: 120, height: 45, marks: [],
    questions: [question(whole ? 'Quelle est la masse totale des trois poids ?' : 'Quelle est la masse de l’objet marqué « ? » ?', `${balanceKilograms(result)} kg`)],
  }
}

export function restoreBalanceWeights(saved: MeasurementWorkshop, fallback?: MeasurementWorkshop['balanceMasses']) {
  if (saved.balanceMasses) {
    const { weights, objectOnLeft, missing, appearance } = saved.balanceMasses
    return saved.questions[0]?.solution.endsWith(' kg') ? saved : buildBalanceWeights(weights, objectOnLeft, missing, appearance)
  }
  const old = saved.values ?? [...saved.marks.flatMap(mark => mark.kind === 'text' && /^\d+$/.test(mark.text) ? [Number(mark.text)] : []),
    Number(saved.marks.some(mark => mark.kind === 'text' && mark.text === 'Objet' && mark.at[0] === 28))]
  const weights = old.slice(0, 3)
  if (weights.length === 3 && weights.every(weight => Number.isFinite(weight) && weight > 0)) {
    return buildBalanceWeights(weights, Boolean(old[3]), fallback?.missing, fallback?.appearance)
  }
  return fallback ? buildBalanceWeights(fallback.weights, fallback.objectOnLeft, fallback.missing, fallback.appearance) : saved
}

const availableStripUnits = [11, 12, 13, 14, 15, 16, 17, 18]

function unitStrip(rng: Rng, index: number, unit: number): MeasurementWorkshop {
  const [a, b] = shuffle(rng, [3, 4, 5, 6].filter(amount => amount * unit <= 105)).slice(0, 2) as [number, number]
  return buildUnitStrip(unit, a, b, index)
}

const unitStripColors = ['#ec9c9a', ...colors]
const unitStripLabels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

export function unitStripValues(activity: MeasurementWorkshop): [unit: number, first: number, second: number] | undefined {
  type Stroke = Extract<DrawingMark, { points: Point[] }>
  const band = activity.marks.find((mark): mark is Stroke => mark.kind === 'polygon')
  const segments = activity.marks.filter((mark): mark is Stroke => mark.kind === 'line')
  if (!band || band.points.length < 2 || segments.length !== 2 || segments.some(mark => mark.points.length !== 2)) return undefined
  const length = (mark: { points: Point[] }) => mark.points[1]![0] - mark.points[0]![0]
  const unit = length(band)
  const a = length(segments[0]!) / unit, b = length(segments[1]!) / unit
  return unit > 0 && a > 0 && b > 0 && Number.isInteger(a) && Number.isInteger(b) ? [unit, a, b] : undefined
}

export function buildUnitStrip(unit: number, a: number, b: number, variant = 0): MeasurementWorkshop {
  const offset = variant * 2 % unitStripLabels.length
  const first = unitStripLabels[offset]!, second = unitStripLabels[offset + 1]!
  const start = Math.min(15, 115 - Math.max(a, b) * unit)
  return {
    width: 119, height: 38, physical: true, unitStrip: { variant, labels: [first, second] },
    marks: [
      text(22, 6, 'Bande unité'), polygon(rectangle(12, 9, unit, 4), unitStripColors[(variant + unit) % unitStripColors.length]),
      text(start - 6, 23, first), line([[start, 22], [start + a * unit, 22]], { endMarks: true }),
      text(start - 6, 33, second), line([[start, 32], [start + b * unit, 32]], { endMarks: true }),
    ],
    questions: [
      question(`Combien de bandes couvrent ${first} ?`, String(a)),
      question(`Combien de bandes couvrent ${second} ?`, String(b)),
      variant % 2 === 0
        ? question('Combien de bandes séparent les deux longueurs ?', String(Math.abs(a - b)))
        : question(`Combien de bandes couvrent ${first} et ${second} en tout ?`, String(a + b)),
    ],
  }
}

function splitProducts(rng: Rng, difficulty: Difficulty): MeasurementWorkshop {
  const tens = difficulty === 'facile' ? 10 : 20
  const rest = int(rng, 2, 8)
  const rows = int(rng, 3, Math.min(8, Math.floor(calcBound(difficulty) / (tens + rest))))
  const [first, second] = shuffle(rng, splitProductColors)
  return buildSplitProducts(rows, tens, rest, [first!, second!])
}

export function splitProductSize(activity: MeasurementWorkshop) {
  const [left, right] = activity.marks.filter((mark): mark is Extract<DrawingMark, { points: Point[] }> => mark.kind === 'polygon')
  if (!left || !right) return
  const columns = (points: Point[]) => (points[1]![0] - points[0]![0]) / 4
  return [(left.points[2]![1] - left.points[0]![1]) / 4, columns(left.points), columns(right.points)] as const
}

export function buildSplitProducts(rows: number, tens: number, rest: number,
  colors: SplitProductColors = [splitProductColors[0], splitProductColors[1]]): MeasurementWorkshop {
  const cols = tens + rest
  const step = 4
  const x = 1, y = 1
  const expressions: [string, string] = [`${rows} × ${tens}`, `${rows} × ${rest}`]
  return {
    width: cols * step + 2, height: rows * step + 2, splitProducts: { colors, expressions }, marks: [
      polygon(rectangle(x, y, tens * step, rows * step), colors[0].fill),
      polygon(rectangle(x + tens * step, y, rest * step, rows * step), colors[1].fill),
      ...Array.from({ length: cols - 1 }, (_, index) => line([[x + (index + 1) * step, y], [x + (index + 1) * step, y + rows * step]])),
      ...Array.from({ length: rows - 1 }, (_, index) => line([[x, y + (index + 1) * step], [x + cols * step, y + (index + 1) * step]])),
    ],
    questions: [
      question(`Écrivez le produit des cases ${colors[0].plural} et ${colors[1].plural}.`, expressions.join(' · ')),
      question('Écrivez le résultat des deux calculs et additionnez les deux résultats.', `${rows * tens} + ${rows * rest} = ${rows * cols}`),
    ],
  }
}

function angles(rng: Rng, count?: number): MeasurementWorkshop {
  const angles = shuffle(rng, Array.from({ length: 15 }, (_, index) => 18 + index * 10)).slice(0, comparisonAngleCount(count))
  const rays = angles.map(() => ({ rotation: pick(rng, [-35, 10, 45, 90, 165]), size: int(rng, 22, 36) }))
  return buildAngleComparison(angles, rays, rng() < .5)
}

export function buildAngleComparison(angles: readonly number[], rays: readonly { rotation: number; size: number }[], descending = false): MeasurementWorkshop {
  const figures = angles.map((degrees, i) => {
    const { rotation, size } = rays[i]!
    return { label: String.fromCharCode(65 + i), degrees, rotation, lengths: [size, 60 - size], color: angleComparisonColors[i]! }
  })
  const order = figures.toSorted((a, b) => descending ? b.degrees - a.degrees : a.degrees - b.degrees).map(({ label }) => label)
  return { width: 119, height: 72, marks: [], angleComparison: { figures, descending, order }, questions: [
    question(`Rangez les ${figures.length} angles du plus ${descending ? 'grand au plus petit' : 'petit au plus grand'}. Écrivez les lettres.`,
      order.join(descending ? ' > ' : ' < ')),
  ] }
}

export function restoreAngleComparison(activity: MeasurementWorkshop) {
  if (activity.angleComparison) return activity
  const rays = activity.marks.flatMap(mark => mark.kind === 'line' && mark.points.length === 3 ? [mark.points] : [])
  if (rays.length < 2 || rays.length > COMPARE_ANGLE_MAX) return activity
  const figures = rays.map(([start, center, end]) => {
    const direction = ([x, y]: Point) => Math.atan2(center![1] - y, x - center![0]) * 180 / Math.PI
    const rotation = direction(start!)
    return { degrees: Math.round((direction(end!) - rotation + 360) % 360), rotation: -rotation - Math.round((direction(end!) - rotation + 360) % 360), size: 30 }
  })
  return buildAngleComparison(figures.map(({ degrees }) => degrees), figures)
}

export const lineRelationshipNames = ['parallèles', 'perpendiculaires', 'sécantes sans angle droit'] as const

function lineRelationships(rng: Rng): MeasurementWorkshop {
  const relationships = shuffle(rng, [0, 1, 2, 0])
  return buildLineRelationships(relationships, relationships.map(() => pick(rng, [-35, -20, 15, 32])))
}

export function buildLineRelationships(relationships: number[], angles: number[]): MeasurementWorkshop {
  const labels = ['A', 'B', 'C', 'D']
  const marks = relationships.flatMap((kind, i) => {
    const x = 30 + (i % 2) * 60, y = 24 + Math.floor(i / 2) * 42
    const angle = angles[i]!
    const parallel = kind === 0
    const alpha = parallel ? angle : angle + (kind === 1 ? 90 : 51)
    const reference = rotated([[-19, 0], [19, 0]], x, y, angle)
    const compared = parallel ? rotated([[-16, 7], [21, 7]], x, y, alpha)
      : rotated([[-16, 0], [16, 0]], x, y, alpha)
    const square = rotated([[0, 4], [4, 4], [4, 0]], x, y, angle)
    return [text(x - 21, y - 13, labels[i]!), line(reference), line(compared),
      ...(kind === 1 ? [line(square, { solution: true })] : [])]
  })
  const right = labels.filter((_, i) => relationships[i] === 1)
  return { values: [...relationships, ...angles], width: 119, height: 87, marks, questions: [
    question('Pour chaque paire, indique si les droites sont parallèles, perpendiculaires ou sécantes sans angle droit.',
      relationships.map((kind, i) => `${labels[i]} · ${lineRelationshipNames[kind]}`).join('   ')),
    question('Vérifie avec l’équerre et marque les angles droits.', right.length ? `Angles droits dans ${right.join(' et ')}.` : 'Aucun angle droit.'),
  ] }
}

function alignedPoints(rng: Rng): MeasurementWorkshop {
  return buildAlignedPoints(pick(rng, [-1, 1]), [1, -1, 2, 1, -2, 0])
}

export function buildAlignedPoints(slope: number, points: number[]): MeasurementWorkshop {
  const step = 8
  const x = 58, y = 34
  const families = [
    { start: 'A', end: 'B', guide: [[x - 3 * step, y + 3 * step * slope], [x + 3 * step, y - 3 * step * slope]] as Point[],
      axis: [[x - 4 * step, y + 4 * step * slope], [x + 4 * step, y - 4 * step * slope]] as Point[] },
    { start: 'C', end: 'D', guide: [[x - 4 * step, y - 2 * step * slope], [x + 4 * step, y + 2 * step * slope]] as Point[],
      axis: [[x - 6 * step, y - 3 * step * slope], [x + 6 * step, y + 3 * step * slope]] as Point[] },
  ]
  const other = ['E', 'F', 'G'].map((label, i) => ({ label, u: points[2 * i]!, v: points[2 * i + 1]! }))
  return { values: [slope, ...points], width: 119, height: 69, grid: { step, x: x % step, y: y % step }, marks: [
    ...families.flatMap(({ start, end, guide, axis }) => [
      line(axis, { solution: true }),
      ...guide.flatMap(([px, py], i) => [circle(px, py, .7, '#233950'), text(px + 3, py - 2, i === 0 ? start : end)]),
    ]),
    ...other.flatMap(({ label, u, v }) => [
      circle(x + u * step, y + v * slope * step, .7, '#233950'), text(x + u * step + 3, y + v * slope * step - 2, label),
    ]),
    circle(x, y, .75, '#135b44', true), text(x + 3, y - 2, 'I', true),
  ], questions: [
    question('Trace les droites AB et CD. Écris I à leur intersection.', 'I est le point commun aux deux droites.'),
    question('Quels points E, F et G sont sur AB ou sur CD ?', other.map(({ label, u, v }) =>
      label + (v === -u ? ' est sur AB.' : 2 * v === u ? ' est sur CD.' : ' est en dehors des deux droites.')).join(' ')),
  ] }
}

type HiddenShape = {
  name: string
  points: Point[]
  sides: number
  separateSide?: boolean
}

const hiddenShapes = {
  square: { name: 'carré', points: rectangle(1, 0, 34, 34), sides: 4 },
  rectangle: { name: 'rectangle', points: rectangle(0, 0, 38, 29), sides: 4, separateSide: true },
  triangle: { name: 'triangle équilatéral', points: [[19, 0], [38, 33], [0, 33]], sides: 3 },
  rhombus: { name: 'losange', points: [[19, 0], [38, 17], [19, 34], [0, 17]], sides: 4 },
  hexagon: { name: 'hexagone régulier', points: [[9, 0], [29, 0], [38, 17], [29, 34], [9, 34], [0, 17]], sides: 6 },
  parallelogram: { name: 'parallélogramme', points: [[7, 0], [38, 0], [31, 30], [0, 30]], sides: 4, separateSide: true },
  pentagon: { name: 'pentagone régulier', points: [[19, 0], [37, 13], [30, 35], [8, 35], [1, 13]], sides: 5 },
} satisfies Record<string, HiddenShape>

const hiddenLeft: HiddenShape[] = [hiddenShapes.square, hiddenShapes.triangle, hiddenShapes.rhombus, hiddenShapes.hexagon, hiddenShapes.rectangle]
const hiddenRight: HiddenShape[] = [hiddenShapes.rectangle, hiddenShapes.parallelogram, hiddenShapes.triangle, hiddenShapes.pentagon, hiddenShapes.hexagon]
const hiddenRelations = [
  { text: 'le même périmètre que A', half: (a: number) => a / 2, calculation: 'P(A) ÷ 2' },
  { text: 'le même périmètre que B', half: (_a: number, b: number) => b / 2, calculation: 'P(B) ÷ 2' },
  { text: 'un périmètre égal à la somme de ceux de A et B', half: (a: number, b: number) => (a + b) / 2, calculation: '(P(A) + P(B)) ÷ 2' },
  { text: 'un périmètre égal au double de celui de A', half: (a: number) => a, calculation: 'P(A)' },
] as const
const hiddenScenarios = hiddenLeft.flatMap(left => hiddenRight.flatMap(right =>
  hiddenRelations.map(relation => ({ left, right, relation }))))
const hiddenOutlineColors = ['#255997', '#903054', '#24684d', '#71439b', '#a64412', '#126978', '#935f13', '#a5363a']

const formatHidden = (n: number) => String(Number(n.toFixed(5))).replace('.', ',')

function hiddenPerimeter(shape: HiddenShape, side: number, other: number) {
  return shape.separateSide ? 2 * (side + other) : shape.sides * side
}

function hiddenSides(rng: Rng, scenarioIndex: number, range: NumberRange): MeasurementWorkshop {
  const { left, right, relation } = hiddenScenarios[scenarioIndex]!
  const a = pickInRange(rng, range), b = pickInRange(rng, range)
  const otherA = pickInRange(rng, range), otherB = pickInRange(rng, range)
  const half = relation.half(hiddenPerimeter(left, a, otherA), hiddenPerimeter(right, b, otherB))
  const maxLength = Math.min(range.max, half - Math.max(range.min, range.decimals ? .1 : 1))
  const c = maxLength >= range.min ? pickInRange(rng, { ...range, max: maxLength })
    : half / 2
  const palette = shuffle(rng, hiddenOutlineColors)
  return buildHiddenSides(a, b, otherB, c,
    { scenario: scenarioIndex, cloud: int(rng, 0, 2), colors: [palette[0]!, palette[1]!, palette[2]!] }, otherA)
}

export function hiddenRectangleWidth(a: number, b: number, otherB: number, c: number, scenario = 1, otherA = a) {
  const { left, right, relation } = hiddenScenarios[scenario]!
  return relation.half(hiddenPerimeter(left, a, otherA), hiddenPerimeter(right, b, otherB)) - c
}

export function buildHiddenSides(a: number, b: number, otherB: number, c: number,
  appearance: NonNullable<MeasurementWorkshop['hiddenPerimeter']> = {
    scenario: 1, cloud: 0, colors: ['#a64412', '#71439b', '#24684d'],
  }, otherA = a,
): MeasurementWorkshop {
  const { left, right, relation } = hiddenScenarios[appearance.scenario]!
  const perimeterA = hiddenPerimeter(left, a, otherA)
  const perimeterB = hiddenPerimeter(right, b, otherB)
  const half = relation.half(perimeterA, perimeterB)
  const outline = (points: Point[], stroke: string): DrawingMark => ({ kind: 'polygon', points, fill: 'none', stroke })
  const labeledShape = (shape: HiddenShape, offset: number, color: string) =>
    outline(shape.points.map(([x, y]) => [x + offset, y + 13]), color)
  const calculation = (shape: HiddenShape, side: number, other: number, total: number) =>
    `${shape.separateSide ? `2 × (${formatHidden(side)} + ${formatHidden(other)})` : `${shape.sides} × ${formatHidden(side)}`} = ${formatHidden(total)} cm`
  const askPerimeter = (shape: HiddenShape, letter: string) =>
    `Quel est le périmètre ${shape === hiddenShapes.hexagon ? 'de l’' : 'du '}${shape.name} ${letter} ?`
  const [colorA, colorB, colorC] = appearance.colors
  return { hiddenPerimeter: appearance, values: [a, b, otherB, c, otherA], width: 148, height: 76, calculationDraft: true, marks: [
    labeledShape(left, 23, colorA),
    labeledShape(right, 88, colorB),
    outline(rectangle(45, 45, 58, 20), colorC),
    { kind: 'perimeter-cloud', at: [37, 17], variant: appearance.cloud },
    text(42, 6, `A · ${left.separateSide ? '' : 'côté '}${formatHidden(a)} cm`),
    text(107, 6, `B · ${right.separateSide ? '' : 'côté '}${formatHidden(b)} cm`),
    ...(left.separateSide ? [text(20, 27, `${formatHidden(otherA)} cm`, false, 'end')] : []),
    ...(right.separateSide ? [text(129, 27, `${formatHidden(otherB)} cm`, false, 'start')] : []),
    text(74, 72, `C · ${formatHidden(c)} cm`),
  ], questions: [
    question(askPerimeter(left, 'A'), calculation(left, a, otherA, perimeterA)),
    question(askPerimeter(right, 'B'), calculation(right, b, otherB, perimeterB)),
    question(`Le rectangle C a ${relation.text}.\nQuelle est la mesure de son côté vertical ?`,
      `${relation.calculation} − ${formatHidden(c)} = ${formatHidden(half)} − ${formatHidden(c)} = ${formatHidden(half - c)} cm`),
  ] }
}

function polygonMeasures(rng: Rng): MeasurementWorkshop {
  const a = int(rng, 2, 4)
  const b = int(rng, 1, 3)
  return buildPolygonMeasures(a, a + 2, 2 * b + 1)
}

export function buildPolygonMeasures(a: number, x: number, y: number): MeasurementWorkshop {
  const triangle = [[9, 9], [9 + 6 * a, 9], [9, 9 + 8 * a]] as Point[]
  const rect = rectangle(56, 9, 10 * x, 10 * y)
  return { values: [a, x, y], width: 119, height: Math.max(9 + 8 * a, 9 + 10 * y) + 4, physical: true, marks: [
    polygon(triangle, colors[0]), text(13, 16, 'A'),
    polygon(rect, colors[1]), text(61, 16, 'B'),
  ], questions: [
    question('Mesure les côtés et donne le périmètre de A en millimètres.', `${6 * a} + ${8 * a} + ${10 * a} = ${24 * a} mm`),
    question('Donne le périmètre de B en centimètres.', `2 × (${x} + ${y}) = ${2 * (x + y)} cm`),
  ] }
}

function cutout(rng: Rng): MeasurementWorkshop {
  const w = int(rng, 7, 10), h = int(rng, 6, 9)
  const cutW = int(rng, 2, w - 3), cutH = int(rng, 2, h - 3)
  return buildAreaCutout(w, h, cutW, cutH)
}

export function buildAreaCutout(w: number, h: number, cutW: number, cutH: number): MeasurementWorkshop {
  const x = 8, y = 7, left = y + 10, right = left + cutH * 10
  return { width: 119, height: y + 10 * h + 5, physical: true, marks: [
    polygon([[x, y], [x + 10 * w, y], [x + 10 * w, y + h * 10], [x, y + h * 10], [x, right],
      [x + cutW * 10, right], [x + cutW * 10, left], [x, left]], colors[2]),
    line([[x + cutW * 10, y], [x + cutW * 10, y + h * 10]], { solution: true, dashed: true }),
  ], questions: [
    question('Mesure les longueurs. Trouve l’aire en découpant la figure en rectangles que tu additionnes.',
      `(${w - cutW} × ${h}) + (${cutW} × 1) + (${cutW} × ${h - cutH - 1}) = ${w * h - cutW * cutH} cm²`),
    question('Trouve la même aire sans addition.', `(${w} × ${h}) − (${cutW} × ${cutH}) = ${w * h - cutW * cutH} cm²`),
  ] }
}

function rotated(points: Point[], cx: number, cy: number, angle: number): Point[] {
  const phi = angle * Math.PI / 180
  return points.map(([x, y]) => [cx + x * Math.cos(phi) - y * Math.sin(phi), cy + x * Math.sin(phi) + y * Math.cos(phi)])
}

const quadrilaterals: { name: string; points: Point[] }[] = [
    { name: 'carré', points: rectangle(-8, -8, 16, 16) },
    { name: 'rectangle', points: rectangle(-12, -7, 24, 14) },
    { name: 'losange', points: [[-6, 0], [0, -11], [6, 0], [0, 11]] },
    { name: 'parallélogramme', points: [[-13, 7], [-8, -7], [13, -7], [8, 7]] },
    { name: 'trapèze', points: [[-13, 8], [-8, -8], [8, -8], [13, 8]] },
    { name: 'cerf-volant', points: [[-7, 0], [0, -6], [7, 0], [0, 13]] },
    { name: 'flèche (cerf-volant concave)', points: [[-9, 8], [0, -12], [9, 8], [0, 3]] },
    { name: 'quadrilatère quelconque', points: [[-11, -8], [7, -9], [11, 8], [-6, 5]] },
]

export const quadrilateralNames = quadrilaterals.map(({ name }) => name)

function classifyFigures(rng: Rng): MeasurementWorkshop {
  const order = shuffle(rng, quadrilaterals.map((_, i) => i))
  return buildQuadrilateralClassification(order, order.map(() => int(rng, -27, 27)))
}

export function buildQuadrilateralClassification(order: number[], angles: number[]): MeasurementWorkshop {
  const figures = order.map(index => quadrilaterals[index]!)
  const labels = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
  return { values: [...order, ...angles], width: 119, height: 68, marks: figures.flatMap(({ points }, i) => {
    const x = 15 + 29.5 * (i % 4), y = 18 + 34 * Math.floor(i / 4)
    return [polygon(rotated(points, x, y, angles[i]!), colors[i % colors.length]), text(x, y + 15, labels[i]!)]
  }), questions: [
    question('Écris le nom le plus précis de chaque quadrilatère.', figures.map(({ name }, i) => `${labels[i]} · ${name}`).join('   ')),
    question('Quelle figure a quatre côtés égaux et quatre angles droits ?', `Le carré ${labels[figures.findIndex(figure => figure.name === 'carré')]}.`),
  ] }
}

function areasToSort(rng: Rng): MeasurementWorkshop {
  const sizes = shuffle(rng, [[2, 2], [2, 3], [2, 4], [3, 3], [2, 5], [3, 4]])
  return buildAreasToSort(sizes)
}

export function buildAreasToSort(sizes: number[][]): MeasurementWorkshop {
  const labels = ['A', 'B', 'C', 'D', 'E', 'F']
  return { values: sizes.flat(), width: 119, height: 117, physical: true, marks: sizes.flatMap(([w, h], i) => {
    const cx = i % 2 ? 88 : 30, cy = 20 + Math.floor(i / 2) * 38
    return [
      polygon(rotated(rectangle(-5 * h!, -5 * w!, 10 * h!, 10 * w!), cx, cy, i % 2 ? 10 : -12), colors[i]),
      text(cx, cy + 1, labels[i]!),
    ]
  }), questions: [
    question('Mesure les côtés. Calcule l’aire de chaque figure.', sizes.map(([w, h], i) => `${labels[i]} : ${w} × ${h} = ${w! * h!} cm²`).join(' · ')),
    question('Range les rectangles de la plus petite aire à la plus grande.', sizes.map(([w, h], i) => ({ label: labels[i], area: w! * h! }))
      .sort((a, b) => a.area - b.area).map(entry => entry.label).join(' < ')),
  ] }
}

function metamorphosis(rng: Rng, level: Difficulty, variant?: number): MeasurementWorkshop {
  const a = int(rng, 4, 6), b = pick(rng, [4, 6])
  const mode = variant ?? int(rng, 0, level === 'facile' ? 1 : 3)
  return buildMetamorphosis(a, b, mode, level === 'facile' ? 1 : level === 'moyen' ? 10 : 100)
}

export function buildMetamorphosis(a: number, b: number, mode: number, areaPerCell: number): MeasurementWorkshop {
  const cell = 8, y = 12, x = 10
  const points: Point[][] = [
    [[x + 2 * cell, y], [x + (a + 2) * cell, y], [x + a * cell, y + b * cell], [x, y + b * cell]],
    [[x + 3 * cell, y], [x + 6 * cell, y + b * cell / 2], [x + 3 * cell, y + b * cell], [x, y + b * cell / 2]],
    [[x + a * cell / 2, y], [x + a * cell, y + b * cell], [x, y + b * cell]],
    [[x, y], [x + a * cell, y + b * cell], [x, y + b * cell]],
  ]
  const width = mode === 1 ? 6 : a, height = mode === 0 ? b : b / 2
  const calculation = [width, height, ...(areaPerCell === 1 ? [] : [areaPerCell])].join(' × ')
  const base = y + b * cell
  const cutX = x + 2 * cell
  const cutY = y + b * cell / 2
  const cut: Point[] = mode === 0 ? [[cutX, y], [cutX, base]] : mode === 1
    ? [[x, cutY], [x + 6 * cell, cutY]]
    : [[mode === 2 ? x + .25 * a * cell : x, cutY], [x + (mode === 2 ? .75 : .5) * a * cell, cutY]]
  const instructions = [
    'Découpe le triangle à gauche. Déplace-le de l’autre côté.',
    'Coupe le long de la diagonale horizontale. Partage un des deux triangles au milieu et déplace ses moitiés aux deux coins.',
    'Coupe à mi-hauteur. Partage la pointe en deux, puis tourne chaque morceau pour remplir un des coins.',
    'Coupe à mi-hauteur. Tourne le triangle du haut d’un demi-tour et place-le dans le coin.',
  ]
  return { values: [a, b, mode, areaPerCell], width: 138, height: base + 14, grid: { step: cell, x: x % cell, y: y % cell }, marks: [
    polygon(points[mode]!, '#e0eef4'), line(cut, { solution: true, dashed: true }),
    polygon(rectangle(82, y, width * cell, height * cell), 'none', true),
  ], questions: [
    question(`Transforme la figure en rectangle. Chaque carreau vaut ${areaPerCell} cm². Donne l’aire de la figure.`,
      `${instructions[mode]} Le rectangle mesure ${width} sur ${height} carreaux. Aire = ${calculation} = ${width * height * areaPerCell} cm².`),
  ] }
}

type Builder = (rng: Rng, level: Difficulty, index: number, compact: boolean) => MeasurementWorkshop
type Definition = readonly [topic: string, label: string, instruction: string, builder: Builder]
const definitions = {
  ...geometryPracticeDefinitions,
  ...areaPracticeDefinitions,
  ...volumeWorkshopDefinitions,
  [MEASURE_SEGMENTS]: ['grandeurs-mesures', 'Segments à mesurer et à comparer', MEASURE_SEGMENTS_INSTRUCTION,
    (rng: Rng) => measuredSegmentFigures(rng, 1)[0]!],
  [MEASURE_UNIT_STRIP]: ['grandeurs-mesures', 'Petits traits et bande unité', 'Mesurez les longueurs et répondez aux questions.',
    (rng, _level, index) => unitStrip(rng, index, pick(rng, availableStripUnits))],
  [TRACE_SEGMENTS]: ['grandeurs-mesures', 'Trace et mesure', 'Tracez la longueur de chaque segment.',
    (rng, _level, _index, compact) => drawSegments(rng, compact)],
  [POINTS_ON_LINES]: ['grandeurs-mesures', 'Sur les lignes', 'Placez les points à la bonne distance.', pointsAtDistance],
  [BROKEN_LINES]: ['grandeurs-mesures', 'Deux lignes brisées', BROKEN_LINES_INSTRUCTION,
    (rng: Rng, _level: Difficulty, _index: number, compact: boolean) => drawBrokenLines(rng, compact)],
  [FLOORBOARD_PUZZLE]: ['grandeurs-mesures', 'Planches pour le plancher', FLOORBOARD_INSTRUCTION,
    (rng: Rng, _level: Difficulty, _index: number, compact: boolean) => floorboardPuzzle(rng, compact)],
  [MEASURE_SQUARE_UNITS]: ['aires', 'Compter les carreaux et les demi-carreaux', 'Un carreau entier couvre 1 cm². Deux demi-carreaux font un carreau entier.', areaInSquares],
  [MEASURE_ELAPSED_TIME]: [TIME_MEASUREMENT_TOPIC, 'Calculer la durée d’un trajet', 'Lisez les heures sur la frise. Calculez le temps qui passe.', durationOnTimeline],
  [BALANCE_WEIGHTS]: ['grandeurs-mesures', 'Trouver la masse sur une balance en équilibre',
    'Quelle est la masse de chaque objet en kilogrammes ?', balanceWeights],
  [COMPARE_ANGLES]: [SHAPE_PROPERTIES_TOPIC, 'Comparer les angles', 'Observez l’ouverture des angles.', rng => angles(rng)],
  'figures-droites-a-comparer': [SHAPE_PROPERTIES_TOPIC, 'Parallèles, perpendiculaires ou sécantes', 'Observe les paires de droites. Aide-toi de l’équerre.', lineRelationships],
  'figures-points-et-intersection': [SHAPE_PROPERTIES_TOPIC, 'Points alignés et intersection', 'Trace les droites à la règle.', alignedPoints],
  'figures-familles-quadrilateres': [SHAPE_PROPERTIES_TOPIC, 'Classer les quadrilatères', 'Observe les longueurs des côtés, les angles et les côtés parallèles.', classifyFigures],
  [HIDDEN_PERIMETERS]: ['perimetres', 'Périmètres sous le nuage', 'Utilisez les longueurs données pour répondre.',
    rng => hiddenSides(rng, int(rng, 0, hiddenScenarios.length - 1), PERIMETER_DEFAULT_RANGE)],
  'mesures-perimetres-segments': ['perimetres', 'Mesurer le périmètre à la règle', 'Mesure le contour de chaque figure.', polygonMeasures],
  'mesures-aires-decompositions': ['aires', 'Décompositions', 'Tous les angles de la figure sont droits.', cutout],
  'mesures-aires-papiers-a-trier': ['aires', 'Papiers à trier', 'Les figures sont des rectangles.', areasToSort],
  'mesures-aires-metamorphoses': ['aires', 'Métamorphoses', 'Découpe ou déplace des parties de la figure pour former un rectangle.', metamorphosis],
  [SPLIT_PRODUCTS]: ['multiplication', 'Calculs organisés sur un quadrillage', 'Utilisez les deux rectangles pour décomposer le produit.', splitProducts],
} satisfies Record<string, Definition>

export const measurementWorkshopTypes: ExerciseType[] = Object.entries(definitions).map(([id, [topic, label, instruction]]) => ({
  id, topic, label, description: id === MEASURE_UNIT_STRIP ? 'Mesurez et comparez deux segments avec une bande unité.'
    : id === MEASURE_SEGMENTS ? 'Mesurez et comparez quatre segments à la règle.' : instruction,
  instruction, visual: 'geo', supportsNumberRange: false, preferredColumns: 1,
  preferredCount: id === BALANCE_WEIGHTS ? BALANCE_QUESTIONS_PER_SHEET : id === FIGURE_CONTOURS ? CONTOURS_PER_SHEET
    : id === geometryPractice.units ? TWO_UNITS_PER_SHEET : id === geometryPractice.protractor ? PROTRACTOR_QUESTIONS_PER_SHEET
      : id === MEASURE_UNIT_STRIP ? UNIT_STRIPS_PER_SHEET
      : id === MEASURE_SEGMENTS ? SEGMENT_FIGURES_PER_SHEET
        : id === TRACE_SEGMENTS ? TRACE_FIGURES_PER_SHEET
          : id === POINTS_ON_LINES ? POINT_FIGURES_PER_SHEET : 1,
  maxCount: id === FLOORBOARD_PUZZLE || id === COMPARE_ANGLES ? 1 : 8,
}))

export function isMeasurementWorkshop(type: string): boolean {
  return Object.hasOwn(definitions, type)
}

export function measurementWorkshopItems(type: string, count: number, rng: Rng, level: Difficulty, compact = false, figureCount?: number, range?: NumberRange): MathItem[] | undefined {
  if (!isMeasurementWorkshop(type)) return undefined
  const [, , , build] = definitions[type as keyof typeof definitions]
  const variants = shuffle(rng, [0, 1, 2, 3])
  const size = type === FLOORBOARD_PUZZLE ? 1 : Math.min(count, 8)
  const workshops = type === COMPARE_ANGLES ? [angles(rng, figureCount)]
    : type === geometryPractice.protractor ? shuffle(rng, Array.from({ length: 13 }, (_, i) => 30 + 10 * i)).slice(0, size)
      .map((degrees, index) => readProtractor(degrees, index % 2 === variants[0]! % 2))
    : type === geometryPractice.units ? twoUnitMeasurements(rng, size)
    : type === MEASURE_UNIT_STRIP ? shuffle(rng, [...availableStripUnits]).slice(0, size).map((unit, index) => unitStrip(rng, index, unit))
    : type === MEASURE_SEGMENTS ? measuredSegmentFigures(rng, size, compact)
    : type === HIDDEN_PERIMETERS ? shuffle(rng, hiddenScenarios.map((_, index) => index)).slice(0, size)
      .map(scenario => hiddenSides(rng, scenario, range ?? PERIMETER_DEFAULT_RANGE))
    : type === geometryPractice.sharedPerimeter && range ? Array.from({ length: size }, () =>
      sharedPerimeter(pickInRange(rng, range), pickInRange(rng, range), pickInRange(rng, range)))
      : Array.from({ length: size }, (_, index) => type === 'mesures-aires-metamorphoses'
        ? metamorphosis(rng, level, variants[index % variants.length]) : build(rng, level, index, compact))
  return workshops.map(measurementWorkshop => {
    return { layout: 'picture-math', hideItemNumber: true, measurementWorkshop,
      answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
  })
}
