import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { drawContours, FIGURE_CONTOURS } from './geometry-contours'
import { fmt, lcm } from './column-arith'
import { int, pick, shuffle, type Rng } from './rng'
import { CELL_MM_OPTIONS, READING_GRID_CELL_MM, READING_GRID_SIZE, formatAxesCoord } from './coord-reperage'
import type { CoordMark, CoordQuestion, CoordScene, MathItem, PageConfig } from './types'

type Point = readonly [number, number]

const blue = '#c9dcea'
const green = '#d7e4b7'
const coral = '#f4cdb6'
const ink = '#30455a'

const line = (points: Point[], options: Pick<Extract<DrawingMark, { points: Point[] }>, 'dashed' | 'endMarks' | 'solution'> = {}): DrawingMark =>
  ({ kind: 'line', points, ...options })
const label = (x: number, y: number, text: string, align: 'start' | 'middle' | 'end' = 'middle', solution = false): DrawingMark =>
  ({ kind: 'text', at: [x, y], text, align, solution })
const dot = (x: number, y: number, radius = 0.9, solution = false): DrawingMark =>
  ({ kind: 'circle', at: [x, y], radius, fill: ink, solution })
const polygon = (points: Point[], fill = 'none'): DrawingMark => ({ kind: 'polygon', points, fill })
const rectangle = (x: number, y: number, w: number, h: number, fill = 'none') =>
  polygon([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill)
const answer = (prompt: string, solution: string, choices?: string[]) => ({ prompt, solution, choices })
const format = (value: number) => String(value).replace('.', ',')

function grid(x: number, y: number, columns: number, rows: number, step: number): DrawingMark[] {
  return [
    ...Array.from({ length: columns + 1 }, (_, i) => line([[x + step * i, y], [x + step * i, y + rows * step]])),
    ...Array.from({ length: rows + 1 }, (_, i) => line([[x, y + step * i], [x + columns * step, y + step * i]])),
  ]
}

export function squareConstruction(): MeasurementWorkshop {
  const level: Point[] = [[19, 36], [37, 36], [37, 18], [19, 18]]
  const turned: Point[] = [[95, 36], [113, 30], [107, 12], [89, 18]]
  return { width: 144, height: 49, marks: [
    ...grid(7, 6, 10, 6, 6), ...grid(77, 6, 10, 6, 6),
    polygon(level, blue), polygon(turned, green),
    line(level.slice(0, 2), { endMarks: true }), line(turned.slice(0, 2), { endMarks: true }),
    ...level.map(([x, y]) => dot(x, y)), ...turned.map(([x, y]) => dot(x, y)),
    label(37, 46, 'Côté horizontal'), label(107, 46, 'Côté oblique'),
  ], questions: [] }
}

export const TWO_UNITS_MAX_LENGTH = 108
export const TWO_UNITS_MAX_REFERENCE_LENGTH = 87
export const TWO_UNITS_PER_SHEET = 5
const referenceColors = [blue, green]
const measuredStripColors = [coral, '#dcd1e9', '#c7e0d3', '#efd677', '#e9c6d8']
const referencePairs: [number, number][] = [[4, 10], [6, 9], [4, 6], [6, 12], [9, 18], [7, 14], [10, 20], [8, 16]]

export function twoUnitTheoryDiagram(): MeasurementWorkshop {
  const strips = (size: number, count: number, y: number, fill: string) =>
    Array.from({ length: count }, (_, i) => rectangle(31 + i * size, y, size, 6, fill))
  return {
    width: 150, height: 54, marks: [
      label(75, 6, 'Longueur à mesurer'),
      line([[31, 12], [119, 12]], { endMarks: true }),
      label(75, 22, 'Avec la petite unité'), ...strips(11, 8, 26, blue),
      label(75, 42, 'Avec la grande unité'), ...strips(22, 4, 46, green),
    ],
    questions: [],
  }
}

export function twoUnitReferences(lengths: [number, number]): MeasurementWorkshop {
  const sideBySide = lengths.every(length => length <= 32)
  return {
    width: 119, height: sideBySide ? 11 : 20, physical: true,
    marks: lengths.flatMap((size, index) => {
      const x = sideBySide ? index * 58 : 0
      const y = sideBySide ? 2 : 2 + index * 9
      return [label(x + 5, y + 4, index === 0 ? 'Unité A' : 'Unité B', 'start'),
        rectangle(x + 27, y, size, 6, referenceColors[index])]
    }),
    questions: [],
  }
}

export function measureWithTwoUnits(lengths: [number, number], multiple: number, index = 0): MeasurementWorkshop {
  const [unitA, unitB] = lengths
  const step = lcm(unitA, unitB)
  const fittedMultiple = Math.max(1, Math.min(Math.floor(TWO_UNITS_MAX_LENGTH / step), multiple))
  const length = step * fittedMultiple
  return {
    twoUnits: { lengths, multiple: fittedMultiple, index }, width: 119, height: 12, physical: true,
    marks: [rectangle(5, 3, length, 6, measuredStripColors[index % measuredStripColors.length])],
    questions: [
      answer('Combien d’unités A ?', String(length / unitA)),
      answer('Combien d’unités B ?', String(length / unitB)),
    ],
  }
}

export function twoUnitMeasurements(rng: Rng, count: number): MeasurementWorkshop[] {
  const lengths = pick(rng, referencePairs)
  const step = lcm(...lengths)
  const multiples = Array.from({ length: Math.floor(TWO_UNITS_MAX_LENGTH / step) }, (_, index) => index + 1)
  return Array.from({ length: Math.ceil(count / TWO_UNITS_PER_SHEET) }, (_, page) => {
    const start = page * TWO_UNITS_PER_SHEET
    return shuffle(rng, multiples).slice(0, Math.min(count - start, TWO_UNITS_PER_SHEET))
      .map((multiple, index) => measureWithTwoUnits(lengths, multiple, start + index))
  }).flat()
}

export function twoUnitWorkshopData(workshop: MeasurementWorkshop) {
  if (workshop.twoUnits) return workshop.twoUnits
  const [multiple, ratio] = workshop.values ?? []
  if (!multiple || !ratio) return undefined
  const unitA = Math.max(1, Math.min(11, Math.floor(TWO_UNITS_MAX_LENGTH / (multiple * ratio)),
    Math.floor(TWO_UNITS_MAX_REFERENCE_LENGTH / ratio)))
  return { lengths: [unitA, unitA * ratio] as [number, number], multiple, index: 0 }
}

export const PROTRACTOR_QUESTIONS_PER_SHEET = 3

export function readProtractor(degrees: number, fromRight: boolean): MeasurementWorkshop {
  const x = 73, y = 62
  const at = (angle: number, radius: number): Point => [
    x + radius * Math.cos(angle * Math.PI / 180),
    y - radius * Math.sin(angle * Math.PI / 180),
  ]
  const arc = (radius: number) => line(Array.from({ length: 61 }, (_, i) => at(i * 3, radius)))
  const ticks = Array.from({ length: 37 }, (_, i) => {
    const angle = i * 5
    return line([at(angle, 46), at(angle, angle % 10 === 0 ? 43 : 44.5)])
  })
  const numbers = Array.from({ length: 7 }, (_, i) => i * 30).flatMap(angle => [
    label(...at(angle, 51), String(angle)), label(...at(angle, 37), String(180 - angle)),
  ])
  const base = at(fromRight ? 0 : 180, 58)
  const ray = at(fromRight ? degrees : 180 - degrees, 60)
  return {
    values: [degrees, Number(fromRight)], protractor: true, width: 146, height: 69, marks: [
    arc(46), arc(42), ...ticks, ...numbers, line([at(0, 55), at(180, 55)]),
    { kind: 'line', points: [base, [x, y], ray], emphasis: true }, dot(x, y),
  ], questions: [
    answer('De quel côté lis-tu le 0° pour mesurer cet angle ?',
      fromRight ? 'À droite' : 'À gauche', ['À gauche', 'À droite']),
    answer('Mesure l’angle en degrés.', degrees + '°'),
    answer('Comment s’appelle cet angle ?', degrees < 90 ? 'Aigu' : degrees === 90 ? 'Droit' : 'Obtus', ['Aigu', 'Droit', 'Obtus']),
  ] }
}

function missingPile(rng: Rng): MeasurementWorkshop {
  const heights = shuffle(rng, [0, 0, 1, 1, 2, 2, 3, int(rng, 2, 4), int(rng, 1, 4)])
  const hidden = pick(rng, heights.flatMap((height, i) => height > 0 ? [i] : []))
  return buildMissingPile(heights, hidden)
}

export function buildMissingPile(heights: number[], hidden: number): MeasurementWorkshop {
  const total = heights.reduce((sum, height) => sum + height, 0)
  const step = 13
  return { values: [...heights, hidden], width: 125, height: 55, marks: [
    label(62.5, 7, 'Total : ' + total + ' cubes'),
    ...grid(43, 12, 3, 3, step),
    ...heights.flatMap((height, index) => {
      const x = 43 + index % 3 * step, y = 12 + Math.floor(index / 3) * step
      return [
        ...(height ? [rectangle(x, y, step, step, blue)] : []),
        label(x + step / 2, y + 8, index === hidden ? '?' : String(height)),
      ]
    }),
  ], questions: [
    answer('Combien de cases du plan sont occupées ?', heights.filter(Boolean).length + ' cases'),
    answer('Combien de cubes y a-t-il dans la pile marquée d’un point d’interrogation ?', String(heights[hidden]) + ' cubes'),
  ] }
}

export function planScale(scale: number, ab: number, bc: number): MeasurementWorkshop {
  const step = Math.min(12, 120 / (ab + bc))
  const middle = 15 + ab * step, end = middle + bc * step
  return {
    values: [scale, ab, bc], width: 150, height: 53, marks: [
    label(12, 10, 'Échelle : 1 cm représente ' + scale + ' m', 'start'),
    line([[15, 30], [middle, 30], [end, 30]]),
    ...[15, middle, end].flatMap((x, i) => [dot(x, 30, 1.2), label(x, 24, ['A', 'B', 'C'][i]!)]),
    label((15 + middle) / 2, 39, ab + ' cm'),
    label((middle + end) / 2, 39, bc + ' cm'),
  ], questions: [
    answer('Quelle distance réelle sépare A et B ?', ab + ' × ' + scale + ' = ' + (ab * scale) + ' m'),
    answer('Quelle distance réelle sépare A et C en passant par B ?', '(' + ab + ' + ' + bc + ') × ' + scale + ' = ' + ((ab + bc) * scale) + ' m'),
    answer('Quelle longueur représente ' + (3 * scale) + ' m sur ce plan ?', '3 cm'),
  ] }
}

export function sharedPerimeter(a: number, b: number, h: number): MeasurementWorkshop {
  const scale = Math.min(116 / (a + b), 28 / h)
  const left = (146 - (a + b) * scale) / 2, shared = left + a * scale, right = shared + b * scale
  const top = 14, bottom = top + h * scale
  return {
    values: [a, b, h], width: 146, height: 56, marks: [
    rectangle(left, top, a * scale, h * scale, green), rectangle(shared, top, b * scale, h * scale, blue),
    label((left + shared) / 2, 10, fmt(a) + ' m'), label((shared + right) / 2, 10, fmt(b) + ' m'),
    label(left - 2, (top + bottom) / 2 + 1, fmt(h) + ' m', 'end'),
    label((left + shared) / 2, (top + bottom) / 2 + 1, 'A'),
    label((shared + right) / 2, (top + bottom) / 2 + 1, 'B'),
  ], questions: [
    answer('Quel est le périmètre de chaque enclos ?', `A : ${fmt(2 * (a + h))} m · B : ${fmt(2 * (b + h))} m`),
    answer('On enlève la séparation. Quelle longueur de clôture reste-t-il ?', `2 × (${fmt(a + b)} + ${fmt(h)}) = ${fmt(2 * (a + b + h))} m`),
    answer('Pourquoi la somme des deux périmètres est-elle plus grande ?', 'La séparation y est comptée deux fois.'),
  ] }
}

export function areaHalfCells(size: number, mirrored: boolean): MeasurementWorkshop {
  const step = 8, side = size * step, x = (114 - side) / 2, y = 8
  return {
    values: [size, Number(mirrored)], width: 114, height: side + 25, marks: [
    polygon([[x, y + side], [x + side, y + side], [mirrored ? x + side : x, y]], blue),
    ...grid(x, y, size, size, step),
    label(57, y + side + 9, 'Un carreau entier vaut 1 cm².'),
  ], questions: [
    answer('Combien de carreaux sont entièrement coloriés ?', String(size * (size - 1) / 2)),
    answer('Combien de carreaux sont coloriés à moitié ?', String(size)),
    answer('Quelle est l’aire de la partie coloriée ?', format(size ** 2 / 2) + ' cm²'),
  ] }
}

export function cubeLayers(rows: number, middle: number, upper: number): MeasurementWorkshop {
  const step = 8
  const counts = [rows * 4, middle, upper]
  return {
    values: [rows, middle, upper], width: 144, height: Math.max(53, 21 + rows * step), marks: [
    ...counts.flatMap((count, index) => {
      const x = 4 + index * 47, y = 12
      return [
        label(x + 16, 7, ['Couche du bas', 'Couche du milieu', 'Couche du haut'][index]!),
        ...Array.from({ length: count }, (_, i) => rectangle(x + i % 4 * step, y + Math.floor(i / 4) * step, step, step, [blue, green, coral][index])),
        ...grid(x, y, 4, rows, step),
      ]
    }),
    label(72, Math.max(50, 18 + rows * step), 'Une case coloriée représente un cube de 1 cm³.'),
  ], questions: [
    answer('Compte les cubes de chaque couche, de bas en haut.', counts.join(' · ')),
    answer('Quel est le volume total de la construction ?', counts.join(' + ') + ' = ' + counts.reduce((sum, count) => sum + count, 0) + ' cm³'),
    answer('Combien de cubes une pile peut-elle contenir au maximum dans cette construction ?', '3 cubes'),
  ] }
}

export const QUADRANT_INSTRUCTION = 'Pour chaque point, coloriez ses coordonnées.'
export const QUADRANT_RECOGNITION_INSTRUCTION = 'Pour chaque point, coloriez son cadran.'
export const QUADRANT_DEFAULT_POINTS = 4
export const QUADRANT_MAX_POINTS = 8
export const quadrantVariants = {
  'cadran-1': { label: 'Cadran I', x: 1, y: 1 },
  'cadran-2': { label: 'Cadran II', x: -1, y: 1 },
  'cadran-3': { label: 'Cadran III', x: -1, y: -1 },
  'cadran-4': { label: 'Cadran IV', x: 1, y: -1 },
} as const

export function quadrantSettings(config: Pick<PageConfig, 'reperageVariant' | 'coordCols' | 'coordRows' | 'coordCellMm'>) {
  const variant = config.reperageVariant && Object.hasOwn(quadrantVariants, config.reperageVariant)
    ? config.reperageVariant as keyof typeof quadrantVariants : 'cadran-1'
  const cellMm = CELL_MM_OPTIONS.find(size => size === config.coordCellMm) ?? READING_GRID_CELL_MM
  const max = Math.floor(140 / cellMm)
  const dimension = (value = READING_GRID_SIZE) => Math.min(max, Math.max(4, Math.round(value)))
  return { variant, cellMm, max, cols: dimension(config.coordCols), rows: dimension(config.coordRows) }
}

function quadrantPointCount(count: number) {
  return Math.min(QUADRANT_MAX_POINTS, Math.max(1, Math.round(count || QUADRANT_DEFAULT_POINTS)))
}

function coordinateQuestionBoard(coordScene: CoordScene, coordQuestions: CoordQuestion[]): MathItem {
  return { layout: 'coord', hideItemNumber: true, coordTask: 'read', coordScene, coordQuestions,
    answer: coordQuestions.map(({ prompt, answer }) => `${prompt} ${answer}`).join(' · ') }
}

export function quadrantMarksFit(scene: CoordScene, marks: CoordMark[]): boolean {
  const xMin = -(scene.originCol ?? 0), yMin = -(scene.originRow ?? 0)
  return marks.every(({ x, y }) => x !== 0 && y !== 0 && x > xMin && y > yMin &&
    x < scene.cols + xMin && y < scene.rows + yMin)
}

export function restoreQuadrantBoard(generated: MathItem, saved?: MathItem): MathItem {
  const scene = generated.coordScene
  if (!scene || !saved?.coordScene || !saved.coordQuestions || saved === generated) return generated
  const next = saved.coordScene.marks.flatMap((mark, position) => {
    const question = saved.coordQuestions?.[position]
    return question?.choices?.length && quadrantMarksFit(scene, [mark]) ? [{ mark, question }] : []
  }).slice(0, scene.marks.length)
  if (!next.length) return generated
  scene.marks.forEach((mark, index) => {
    const question = generated.coordQuestions?.[index]
    if (!question || next.length >= scene.marks.length || next.some(entry => entry.mark.x === mark.x && entry.mark.y === mark.y)) return
    next.push({ mark, question })
  })
  const marks = next.map(({ mark }, index) => ({ ...mark, label: String.fromCharCode(65 + index) }))
  const questions = next.map(({ question }, index) => ({ ...question, prompt: `Point ${marks[index]!.label}` }))
  return { ...saved, ...coordinateQuestionBoard({ ...scene, marks }, questions) }
}

export function editQuadrantMark(item: MathItem, index: number, x: number, y: number, recognition: boolean): Partial<MathItem> | string {
  const scene = item.coordScene!
  const marks = scene.marks.map((mark, position) => position === index ? { ...mark, x, y } : mark)
  if (!quadrantMarksFit(scene, marks)) return 'Placez le point à l’intérieur d’un cadran.'
  if (new Set(marks.map(mark => `${mark.x};${mark.y}`)).size !== marks.length) return 'Choisissez une intersection libre.'
  const quadrants = ['I', 'II', 'III', 'IV']
  const answer = recognition ? quadrants[y > 0 ? Number(x < 0) : x < 0 ? 2 : 3]! : formatAxesCoord(x, y)
  const distractors = [[x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1]]
    .filter(([nx, ny]) => quadrantMarksFit(scene, [{ x: nx!, y: ny!, kind: 'point' }]))
    .slice(0, 2).map(([nx, ny]) => formatAxesCoord(nx!, ny!))
  const questions = item.coordQuestions!.map((question, position) => {
    if (index !== position) return question
    const choices = recognition ? quadrants : [...distractors]
    if (!recognition) choices.splice(Math.max(0, question.choices?.indexOf(question.answer) ?? 0), 0, answer)
    return { ...question, answer, choices }
  })
  return coordinateQuestionBoard({ ...scene, marks }, questions)
}

export function quadrantCoordinateItem(config: PageConfig, rng: Rng): MathItem {
  const { variant, cols, rows, cellMm } = quadrantSettings(config)
  const signs = quadrantVariants[variant]
  const candidates = Array.from({ length: (cols - 1) * (rows - 1) }, (_, index) => ({
    x: signs.x * (index % (cols - 1) + 1),
    y: signs.y * (Math.floor(index / (cols - 1)) + 1),
  }))
  const count = quadrantPointCount(config.count)
  const marks: CoordMark[] = shuffle(rng, candidates).slice(0, count)
    .map(({ x, y }, index) => ({ x, y, kind: 'point', label: String.fromCharCode(65 + index) }))
  const coordQuestions = marks.map(({ x, y, label }) => {
    const answer = formatAxesCoord(x, y)
    const nearby = candidates.filter(point => Math.abs(point.x - x) + Math.abs(point.y - y) === 1)
    const distractors = shuffle(rng, nearby).slice(0, 2).map(point => formatAxesCoord(point.x, point.y))
    return { prompt: `Point ${label}`, answer, choices: shuffle(rng, [answer, ...distractors]) }
  })
  return coordinateQuestionBoard({ variant: 'axes', axis: 'numeric', cols, rows, marks, originCol: signs.x < 0 ? cols : 0,
      originRow: signs.y < 0 ? rows : 0, step: 1, unitSquares: 1, axisArrows: true, showOrigin: true,
      cellMm, gridSizeMm: cols * cellMm }, coordQuestions)
}

export function quadrantRecognitionItem(config: PageConfig, rng: Rng): MathItem {
  const settings = quadrantSettings(config)
  const { cellMm } = settings
  const extentX = Math.max(3, Math.floor(settings.cols / 2))
  const extentY = Math.max(3, Math.floor(settings.rows / 2))
  const pointLimit = extentX - 1
  const choices = ['I', 'II', 'III', 'IV']
  const quadrants = shuffle(rng, Object.values(quadrantVariants).map(({ x, y }, index) => ({
    answer: choices[index]!,
    points: shuffle(rng, Array.from({ length: pointLimit * (extentY - 1) }, (_, i) => ({
      x: x * (i % pointLimit + 1), y: y * (Math.floor(i / pointLimit) + 1),
    }))),
  })))
  const points = Array.from({ length: quadrantPointCount(config.count) }, (_, index) => {
    const quadrant = quadrants[index % quadrants.length]!
    return { ...quadrant.points[Math.floor(index / quadrants.length)]!, label: String.fromCharCode(65 + index), answer: quadrant.answer }
  })
  const marks = points.map(({ x, y, label }): CoordMark => ({ x, y, kind: 'point', label }))
  const questions = points.map(({ label, answer }) => ({ prompt: `Point ${label}`, answer, choices }))
  return coordinateQuestionBoard({ variant: 'axes', axis: 'numeric', cols: extentX * 2, rows: extentY * 2, marks,
    originCol: extentX, originRow: extentY, step: 1, unitSquares: 1, showOrigin: true, axisArrows: true, cellMm, gridSizeMm: extentX * 2 * cellMm }, questions)
}

export function reduceOnGrid(divisor: number, direction: number): MeasurementWorkshop {
  const cells = 6, step = 7
  const first = 11, second = 84, y = 11
  const sourcePoint = ([u, v]: Point): Point => [first + (direction === 1 ? u : cells - u) * step, y + v * step]
  const targetPoint = ([u, v]: Point): Point => [second + (direction === 1 ? u : cells - u) * step, y + v * step]
  const reduced: Point[] = [[0, 0], [2, 0], [2, 1], [1, 2], [0, 2]]
  const source = reduced.map(([u, v]) => sourcePoint([u * divisor, v * divisor]))
  const target = reduced.map(targetPoint)
  return {
    values: [divisor, direction], width: 138, height: 61, marks: [
    label(first + 21, 7, 'Figure de départ'), label(second + 21, 7, 'Figure réduite'),
    polygon(source, blue),
    ...grid(first, y, cells, cells, step), ...grid(second, y, cells, cells, step),
    line([...target, target[0]!], { solution: true }),
    dot(...source[0]!, 1.15), dot(...target[0]!, 1.15),
  ], questions: [
    answer('Le côté du haut mesure ' + (2 * divisor) + ' carreaux. Combien en mesure-t-il après la réduction ?', '2 carreaux'),
    answer('Réduis la figure. Commence au point marqué et divise les déplacements par ' + divisor + '.', 'La figure réduite est tracée sur le quadrillage.'),
  ] }
}

export const geometryPractice = {
  contours: FIGURE_CONTOURS,
  units: 'grandeurs-deux-unites',
  protractor: 'figures-lire-rapporteur',
  piles: 'vues-solides-pile-manquante',
  scale: 'conversions-echelle-plan',
  sharedPerimeter: 'perimetres-contours-partages',
  halfCells: 'aires-demi-carreaux',
  layers: 'volumes-couches-de-cubes',
  coordinates: 'reperage-premier-quadrant',
  reduction: 'transformations-reduire',
} as const

export const geometryPracticeDefinitions = {
  [geometryPractice.contours]: ['figures', 'Contours ouverts et polygones', 'Observez les contours. Cochez ou écrivez vos réponses.', drawContours],
  [geometryPractice.units]: ['grandeurs-mesures', 'Une longueur, deux unités', 'Mesurez chaque longueur avec les unités A et B.',
    (rng: Rng) => twoUnitMeasurements(rng, 1)[0]!],
  [geometryPractice.protractor]: ['proprietes-formes', 'Lire un rapporteur', 'Suivez le côté de l’angle placé sur le rapporteur. Choisissez la graduation qui commence à 0°.',
    (rng: Rng) => readProtractor(int(rng, 3, 15) * 10, int(rng, 0, 1) === 1)],
  [geometryPractice.piles]: ['vues-solides', 'Retrouver une pile de cubes', 'Les nombres indiquent la hauteur des piles. Une case avec 0 est vide.', missingPile],
  [geometryPractice.scale]: ['conversions', 'Distances sur un plan à l’échelle', 'Utilisez l’échelle écrite sur le plan et les longueurs indiquées.',
    (rng: Rng) => planScale(pick(rng, [20, 25, 50, 100]), int(rng, 2, 5), int(rng, 2, 5))],
  [geometryPractice.sharedPerimeter]: ['perimetres', 'Deux enclos, un seul contour', 'Observez la séparation commune. Calculez les longueurs de clôture.',
    (rng: Rng) => sharedPerimeter(int(rng, 6, 9), int(rng, 10, 15), int(rng, 5, 8))],
  [geometryPractice.halfCells]: ['aires', 'Aire en demi-carreaux', 'Comptez les carreaux entiers et les demi-carreaux, puis calculez l’aire.',
    (rng: Rng) => areaHalfCells(int(rng, 3, 7), int(rng, 0, 1) === 1)],
  [geometryPractice.layers]: ['volumes', 'Compter les cubes par couche', 'Les trois dessins montrent les couches d’une même construction.',
    (rng: Rng) => {
      const rows = int(rng, 3, 4)
      const middle = int(rng, 7, rows * 4 - 2)
      return cubeLayers(rows, middle, int(rng, 2, middle - 2))
    }],
  [geometryPractice.reduction]: ['transformations', 'Réduire une figure sur quadrillage', 'Reproduisez le modèle sur le petit quadrillage. Comptez le même nombre de carreaux.',
    (rng: Rng) => reduceOnGrid(int(rng, 2, 3), pick(rng, [-1, 1]))],
} as const
