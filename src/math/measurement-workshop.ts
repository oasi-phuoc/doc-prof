import { int, pick, shuffle, type Rng } from './rng'
import { geometryPractice, geometryPracticeDefinitions, twoUnitMeasurements } from './geometry-curriculum-practice'
import { CONTOURS_PER_SHEET, FIGURE_CONTOURS } from './geometry-contours'
import { areaPracticeDefinitions, type AreaPracticeValues } from './area-practice'
import { volumeWorkshopDefinitions } from './volume-workshops'
import { calcBound } from './difficulty'
import { SHAPE_PROPERTIES_TOPIC } from './shape-properties'
import type { Difficulty, ExerciseType, MathItem } from './types'

type Point = readonly [number, number]
export const SPLIT_PRODUCTS = 'multiplication-rectangle-decoupe'
export const MEASURE_SQUARE_UNITS = 'grandeurs-carreaux'
export const MEASURE_ELAPSED_TIME = 'grandeurs-durees'
export const BALANCE_WEIGHTS = 'grandeurs-masses-equilibre'
export const MEASURE_UNIT_STRIP = 'grandeurs-petits-traits'
export const UNIT_STRIPS_PER_SHEET = 2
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
  | { kind: 'line' | 'polygon'; points: Point[]; fill?: string; endMarks?: boolean; dashed?: boolean; solution?: boolean; emphasis?: boolean }
  | { kind: 'text'; at: Point; text: string; align?: 'start' | 'middle' | 'end'; solution?: boolean }
  | { kind: 'circle'; at: Point; radius: number; fill?: string; solution?: boolean; outline?: boolean }
  | { kind: 'path'; at: Point; d: string; solution?: boolean }

export type MeasurementWorkshop = {
  width: number
  height: number
  physical?: boolean
  calculationDraft?: true
  values?: number[]
  areaPractice?: AreaPracticeValues
  grid?: { step: number; x: number; y: number }
  marks: DrawingMark[]
  questions: { prompt: string; solution: string; choices?: string[]; choiceTable?: { letters: string[]; checked: string[] } }[]
  splitProducts?: { colors: SplitProductColors; expressions: [string, string] }
  unitStrip?: { variant: number; labels: [string, string] }
  twoUnits?: { lengths: [number, number]; multiple: number; index: number }
}

const line = (points: Point[], options: Partial<Omit<Extract<DrawingMark, { points: Point[] }>, 'kind' | 'points'>> = {}): DrawingMark =>
  ({ kind: 'line', points, ...options })
const polygon = (points: Point[], fill = 'none', solution = false): DrawingMark => ({ kind: 'polygon', points, fill, solution })
const text = (x: number, y: number, label: string, solution = false): DrawingMark => ({ kind: 'text', at: [x, y], text: label, solution })
const circle = (x: number, y: number, radius: number, fill: string, solution = false): DrawingMark => ({ kind: 'circle', at: [x, y], radius, fill, solution })
const question = (prompt: string, solution: string) => ({ prompt, solution })
const format = (n: number) => String(Number(n.toFixed(2))).replace('.', ',')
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

function balanceWeights(rng: Rng): MeasurementWorkshop {
  const weights = shuffle(rng, [20, 50, 100, 200]).slice(0, 3)
  return buildBalanceWeights(weights, int(rng, 0, 1) === 0)
}

export function buildBalanceWeights(weights: number[], objectOnLeft: boolean): MeasurementWorkshop {
  const objectX = objectOnLeft ? 28 : 92
  const weightsX = objectOnLeft ? 92 : 28
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  return {
    values: [...weights, Number(objectOnLeft)],
    width: 120, height: 45,
    marks: [
      polygon([[60, 23], [53, 42], [67, 42]]),
      line([[28, 22], [92, 22]]),
      line([[10, 20], [46, 20]]), line([[74, 20], [110, 20]]),
      polygon(rectangle(objectX - 12, 7, 24, 13), colors[1]),
      text(objectX, 15, 'Objet'),
      ...weights.flatMap((weight, i) => {
        const x = weightsX - 16 + i * 11
        return [polygon(rectangle(x, 11, 10, 9), colors[0]), text(x + 5, 17, String(weight))]
      }),
      text(weightsX, 30, 'Masses en g'),
    ],
    questions: [
      question('Quelle est la masse totale des trois poids ?', `${weights.join(' + ')} = ${total} g.`),
      question('La balance est en équilibre. Quelle est la masse de l’objet ?', `L’objet a la même masse que les poids réunis. Il a une masse de ${total} g.`),
    ],
  }
}

function measureSegments(rng: Rng): MeasurementWorkshop {
  const sizes = shuffle(rng, [35, 50, 65, 80])
  return buildMeasuredSegments(sizes, sizes.map(() => int(rng, 15, 29)))
}

export function buildMeasuredSegments(sizes: readonly number[], starts: readonly number[]): MeasurementWorkshop {
  const labels = ['A', 'B', 'C', 'D']
  const marks = sizes.flatMap((size, index) => {
    const x = starts[index]!, y = 9 + index * 9
    return [text(x - 5, y + 1, labels[index]!), line([[x, y], [x + size, y]], { endMarks: true })]
  })
  const ordered = labels.slice().sort((a, b) => sizes[labels.indexOf(a)]! - sizes[labels.indexOf(b)]!)
  return { width: 119, height: 43, physical: true, marks, questions: [
    question('Mesure chaque segment en millimètres.', labels.map((label, i) => label + ' = ' + sizes[i] + ' mm').join(' · ')),
    question('Range les segments du plus court au plus long.', ordered.join(' < ')),
    question('Combien de centimètres le plus long mesure-t-il de plus que le plus court ?',
      `${format((Math.max(...sizes) - Math.min(...sizes)) / 10)} cm`),
  ] }
}

function unitStrip(rng: Rng, _level: Difficulty, index: number): MeasurementWorkshop {
  const unit = pick(rng, [12, 14, 15, 16, 18])
  const [a, b] = shuffle(rng, [3, 4, 5, 6]).slice(0, 2) as [number, number]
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
      text(22, 6, 'Bande unité'), polygon(rectangle(12, 9, unit, 4), unitStripColors[variant % unitStripColors.length]),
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

function drawSegments(rng: Rng): MeasurementWorkshop {
  const length = pick(rng, [6, 7, 8, 9])
  const shorter = pick(rng, [25, 32, 45])
  return buildDrawnSegments(length * 10, shorter, 100)
}

export function buildDrawnSegments(ab: number, cd: number, ef: number): MeasurementWorkshop {
  return { width: 119, height: 65, physical: true, marks: [
    circle(12, 20, .65, '#233950'), text(12, 16, 'A'),
    circle(12, 40, .65, '#233950'), text(12, 36, 'C'),
    circle(12, 60, .65, '#233950'), text(12, 56, 'E'),
    line([[12, 20], [12 + ab, 20]], { solution: true, endMarks: true }),
    line([[12, 40], [12 + cd, 40]], { solution: true, endMarks: true }),
    line([[12, 60], [12 + ef, 60]], { solution: true, endMarks: true }),
    text(12 + ab, 16, 'B', true), text(12 + cd, 36, 'D', true), text(12 + ef, 56, 'F', true),
  ], questions: [
    question(`Trace à droite de chaque point.   AB = ${format(ab / 100)} dm · CD = ${cd} mm · EF = ${format(ef / 100)} dm.`,
      `AB = ${format(ab / 10)} cm · CD = ${format(cd / 10)} cm · EF = ${format(ef / 10)} cm`),
  ] }
}

function pointsAtDistance(rng: Rng, level: Difficulty): MeasurementWorkshop {
  const horizontal = pick(rng, [20, 25, 30, 35])
  const vertical = pick(rng, [15, 20, 25])
  return buildPointsAtDistance(horizontal, level !== 'facile' ? vertical : undefined)
}

export function buildPointsAtDistance(horizontal: number, vertical?: number): MeasurementWorkshop {
  const x = 59, y = 34
  const cross = vertical !== undefined
  const points: { x: number; y: number; label: string }[] = [
    { x: x - horizontal, y, label: 'A' }, { x: x + horizontal, y, label: 'B' },
    ...(cross ? [{ x, y: y - vertical, label: 'C' }, { x, y: y + vertical, label: 'D' }] : []),
  ]
  return { width: 119, height: cross ? 69 : 49, physical: true, marks: [
    line([[6, y], [113, y]]), text(113, y - 3, 'd'),
    ...(cross ? [line([[x, 4], [x, 65]]), text(x + 4, 6, 'e')] : []),
    circle(x, y, .7, '#233950'), text(x + 4, y - 3, 'O'),
    ...points.flatMap(point => [circle(point.x, point.y, .7, '#135b44', true), text(point.x + (cross && point.x === x ? 5 : 0), point.y - 3, point.label, true)]),
  ], questions: [
    question(`Sur d, place A à ${format(horizontal / 10)} cm à gauche de O. Place B à la même distance à droite de O.`, `AB = ${format(2 * horizontal / 10)} cm.`),
    ...(cross ? [question(`Sur e, place C et D à ${vertical} mm de O. Mets C au-dessus de O.`, `C au-dessus de O. D au-dessous. CD = ${2 * vertical} mm.`)] : []),
  ] }
}

function brokenRoutes(rng: Rng): MeasurementWorkshop {
  const a = pick(rng, [15, 20, 25])
  const b = pick(rng, [16, 24, 32])
  return buildBrokenRoutes(a, b, a + b - int(rng, 4, 8))
}

export function buildBrokenRoutes(a: number, b: number, shortest: number): MeasurementWorkshop {
  const x = 15, y = 13
  const inner = [x + .6 * a, y + .8 * a] as const
  const end = [inner[0] + b, inner[1]] as const
  return { values: [a, b, shortest], width: 119, height: 64, physical: true, marks: [
    text(8, y + 1, 'A'), line([[x, y], inner, end], { endMarks: true }),
    text(8, 47, 'B'), line([[x, 46], [x + shortest - 15, 46], [x + shortest - 15, 61]], { endMarks: true }),
  ], questions: [
    question('Mesure les deux lignes brisées. Quelle est la plus longue ?', `A = ${a + b} mm · B = ${shortest} mm. A est la plus longue.`),
    question('De combien dois-tu prolonger la plus courte pour obtenir la même longueur ?', `${a + b - shortest} mm`),
  ] }
}

function floorboards(rng: Rng): MeasurementWorkshop {
  const measure = pick(rng, [1, 1.2, 1.4])
  const lengths = shuffle(rng, [25, 35, 40, 48]).map(length => Math.round(length * measure))
  const first = Math.round(25 * measure), second = Math.round(48 * measure)
  return buildFloorboards(lengths, first + second, lengths.map(() => 17 + int(rng, 0, 14)))
}

export function buildFloorboards(lengths: number[], target: number, starts: number[]): MeasurementWorkshop {
  const names = ['A', 'B', 'C', 'D']
  const pairs = lengths.flatMap((length, i) => lengths.flatMap((other, j) =>
    j > i && length + other === target ? [[i, j]] : []))
  return {
    values: [target, ...lengths, ...starts],
    width: 119, height: 64, physical: true,
    marks: [
      text(15, 6, 'Espace'), line([[16, 10], [16 + target, 10]], { endMarks: true }),
      ...lengths.flatMap((length, i) => {
        const x = starts[i]!, y = 18 + 11 * i
        return [text(x - 5, y + 4, names[i]!), polygon(rectangle(x, y, length, 6), colors[1])]
      }),
    ],
    questions: [
      question('Mesure l’espace et les planches. Trouve deux planches qui remplissent exactement l’espace.', pairs.map(([i, j]) =>
        `${names[i!]} et ${names[j!]} · ${lengths[i!]} + ${lengths[j!]} = ${target} mm.`).join(' · ')),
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

function angles(rng: Rng): MeasurementWorkshop {
  const angles = shuffle(rng, [25, 45, 70, 105])
  const rays = angles.map(() => ({ rotation: pick(rng, [-35, -20, 5, 20]), size: int(rng, 17, 27) }))
  return buildAngleComparison(angles, rays)
}

export function buildAngleComparison(angles: readonly number[], rays: readonly { rotation: number; size: number }[]): MeasurementWorkshop {
  const marks = angles.flatMap((angle, i) => {
    const center: Point = [22 + (i % 2) * 60, 25 + Math.floor(i / 2) * 35]
    const { rotation, size } = rays[i]!
    const point = (phi: number, length: number): Point => {
      const rad = phi * Math.PI / 180
      return [center[0] + length * Math.cos(rad), center[1] - length * Math.sin(rad)]
    }
    return [
      polygon([center, ...Array.from({ length: 19 }, (_, i) => point(rotation + angle * i / 18, 9))], colors[i]),
      line([point(rotation, size), center, point(rotation + angle, 41 - size)]),
      text(center[0] - 5, center[1] + 5, ['A', 'B', 'C', 'D'][i]!),
    ]
  })
  const labels = ['A', 'B', 'C', 'D']
  return { width: 119, height: 72, marks, questions: [
    question('Quel angle est le plus petit entre A et B ? Entre C et D ?', `${angles[0]! < angles[1]! ? 'A' : 'B'} et ${angles[2]! < angles[3]! ? 'C' : 'D'}`),
    question('Range les quatre angles du plus petit au plus grand. Vérifie avec un gabarit.', labels.slice().sort((a, b) => angles[labels.indexOf(a)]! - angles[labels.indexOf(b)]!).join(' < ')),
  ] }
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

function hiddenSides(rng: Rng, difficulty: Difficulty): MeasurementWorkshop {
  const square = pick(rng, [3, 4, 5])
  const width = int(rng, 2, 3), length = width + 2
  const green = length + 1
  const unit = difficulty === 'facile' ? 1 : difficulty === 'moyen' ? 10 : 100
  return buildHiddenSides(square * unit, length * unit, width * unit, green * unit)
}

export function buildHiddenSides(square: number, length: number, width: number, green: number): MeasurementWorkshop {
  const redX = 70, redY = 8
  const scale = Math.min(7, 39 / Math.max(square, length, width, green))
  return { values: [square, length, width, green], width: 120, height: 57, marks: [
    polygon(rectangle(redX, redY, square * scale, square * scale), colors[1]),
    polygon(rectangle(9, 8, length * scale, width * scale), colors[3]),
    polygon(rectangle(28, 36, green * scale, Math.min(14, (length + width - green) * scale)), colors[2]),
    polygon([[35, 12], [43, 8], [54, 9], [66, 5], [77, 10], [82, 18], [85, 29], [80, 39], [74, 43], [59, 44], [53, 50], [42, 45], [33, 47], [25, 41], [25, 27], [30, 19]], '#c5e5f1'),
    text(16, 5, `${format(length)} cm`), text(16, 20, `${format(width)} cm`),
    text(redX + square * scale + 6, redY + square * scale / 2, `${format(square)} cm`),
    text(28 + green * scale / 2, 55, `${format(green)} cm`),
  ], questions: [
    question('Quel est le périmètre du carré orange ?', `4 × ${format(square)} = ${format(4 * square)} cm`),
    question('Quel est le périmètre du rectangle violet ?', `2 × (${format(length)} + ${format(width)}) = ${format(2 * (length + width))} cm`),
    question('Le rectangle vert a le même périmètre que le violet. Quelle est sa largeur ?', `${format(length + width)} − ${format(green)} = ${format(length + width - green)} cm`),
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

type Builder = (rng: Rng, level: Difficulty, index: number) => MeasurementWorkshop
type Definition = readonly [topic: string, label: string, instruction: string, builder: Builder]
const definitions = {
  ...geometryPracticeDefinitions,
  ...areaPracticeDefinitions,
  ...volumeWorkshopDefinitions,
  'grandeurs-segments-a-mesurer': ['grandeurs-mesures', 'Segments à mesurer et à comparer', 'Imprime à 100 %. Utilise une règle.', measureSegments],
  [MEASURE_UNIT_STRIP]: ['grandeurs-mesures', 'Petits traits et bande unité', '', unitStrip],
  'grandeurs-trace-et-mesure': ['grandeurs-mesures', 'Trace et mesure', 'Imprime à 100 %. Commence chaque segment au point donné.', drawSegments],
  'grandeurs-sur-la-ligne': ['grandeurs-mesures', 'Sur la ligne', 'Imprime à 100 %. Place les points à la bonne distance.', pointsAtDistance],
  'grandeurs-comparer-trajets': ['grandeurs-mesures', 'Deux lignes brisées', 'Imprime à 100 %. Compare les longueurs des trajets.', brokenRoutes],
  'grandeurs-mesurer-plancher': ['grandeurs-mesures', 'Planches pour le plancher', 'Imprime à 100 %. Mesure les longueurs avec une règle.', floorboards],
  [MEASURE_SQUARE_UNITS]: ['grandeurs-mesures', 'Compter les carreaux et les demi-carreaux', 'Un carreau entier couvre 1 cm². Deux demi-carreaux font un carreau entier.', areaInSquares],
  [MEASURE_ELAPSED_TIME]: ['grandeurs-mesures', 'Calculer la durée d’un trajet', 'Lisez les heures sur la frise. Calculez le temps qui passe.', durationOnTimeline],
  [BALANCE_WEIGHTS]: ['grandeurs-mesures', 'Trouver la masse sur une balance en équilibre', 'Observez la balance. Lisez les masses des poids en grammes.', balanceWeights],
  'figures-comparer-angles': [SHAPE_PROPERTIES_TOPIC, 'Comparer des angles', 'Compare l’ouverture des angles. Vérifie avec un gabarit ou du papier calque.', angles],
  'figures-droites-a-comparer': [SHAPE_PROPERTIES_TOPIC, 'Parallèles, perpendiculaires ou sécantes', 'Observe les paires de droites. Aide-toi de l’équerre.', lineRelationships],
  'figures-points-et-intersection': [SHAPE_PROPERTIES_TOPIC, 'Points alignés et intersection', 'Trace les droites à la règle.', alignedPoints],
  'figures-familles-quadrilateres': [SHAPE_PROPERTIES_TOPIC, 'Classer les quadrilatères', 'Observe les longueurs des côtés, les angles et les côtés parallèles.', classifyFigures],
  'mesures-perimetres-caches': ['perimetres', 'Périmètres sous le nuage', 'Utilise les longueurs données pour répondre.', hiddenSides],
  'mesures-perimetres-segments': ['perimetres', 'Mesurer le périmètre à la règle', 'Imprime à 100 %. Mesure le contour de chaque figure.', polygonMeasures],
  'mesures-aires-decompositions': ['aires', 'Décompositions', 'Imprime à 100 %. Tous les angles de la figure sont droits.', cutout],
  'mesures-aires-papiers-a-trier': ['aires', 'Papiers à trier', 'Imprime à 100 %. Les figures sont des rectangles.', areasToSort],
  'mesures-aires-metamorphoses': ['aires', 'Métamorphoses', 'Découpe ou déplace des parties de la figure pour former un rectangle.', metamorphosis],
  [SPLIT_PRODUCTS]: ['multiplication', 'Calculs organisés sur un quadrillage', 'Utilisez les deux rectangles pour décomposer le produit.', splitProducts],
} satisfies Record<string, Definition>

export const measurementWorkshopTypes: ExerciseType[] = Object.entries(definitions).map(([id, [topic, label, instruction]]) => ({
  id, topic, label, description: id === MEASURE_UNIT_STRIP ? 'Mesurez et comparez deux segments avec une bande unité.' : instruction,
  instruction, visual: 'geo', supportsNumberRange: false, preferredColumns: 1,
  preferredCount: id === FIGURE_CONTOURS ? CONTOURS_PER_SHEET
    : id === MEASURE_UNIT_STRIP || id === geometryPractice.units ? UNIT_STRIPS_PER_SHEET : 1,
  maxCount: 8,
}))

export function isMeasurementWorkshop(type: string): boolean {
  return Object.hasOwn(definitions, type)
}

export function measurementWorkshopItems(type: string, count: number, rng: Rng, level: Difficulty): MathItem[] | undefined {
  if (!isMeasurementWorkshop(type)) return undefined
  const [, , , build] = definitions[type as keyof typeof definitions]
  const variants = shuffle(rng, [0, 1, 2, 3])
  const size = Math.min(count, 8)
  const workshops = type === geometryPractice.units ? twoUnitMeasurements(rng, size) : Array.from({ length: size }, (_, index) =>
    type === 'mesures-aires-metamorphoses' ? metamorphosis(rng, level, variants[index % variants.length]) : build(rng, level, index))
  return workshops.map(measurementWorkshop => {
    return { layout: 'picture-math', hideItemNumber: true, measurementWorkshop,
      answer: measurementWorkshop.questions.map(({ solution }) => solution).join(' · ') }
  })
}
