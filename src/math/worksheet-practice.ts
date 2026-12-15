import { isRootCardPractice } from './root-practice'
import { FRACTION_STRIPS, fractionStripInstruction } from './fraction-exercises'
import { fmt, fmtOperand, gcd } from './column-arith'
import { int, pick, shuffle, type Rng } from './rng'
import { calcBound, multiplicationTableProducts, noWorksheetValues, valuesInRange, type NumberRange } from './difficulty'
import { DECIMAL_SURFACES, NUMBER_SEQUENCES_TOPIC, type DECIMAL_SURFACE_VARIANTS } from './numeracy-workshop'
import { arithmeticMosaics, DIVISION_MOSAIC, DIVISION_MOSAIC_COUNT, isArithmeticMosaic, PRODUCT_MOSAIC, type ProductMosaic } from './product-mosaic'
import type { Difficulty, ExerciseType, MathItem } from './types'
import { isPercentagePractice, percentagePracticeItems, percentagePracticeTypes, type PercentagePractice } from './percentage-practice'
import { isOperationPropertyPractice, operationPropertyItems, operationPropertyTypes, type OperationPropertyPractice } from './operation-properties'
import { isVisualShapesPractice, visualShapesItems, visualShapesTypes, type VisualShapesPractice } from './visual-shapes'
import { isPythagorasPractice, pythagorasItems, pythagorasTypes, type PythagorasPractice } from './pythagoras'
import { isPowerPractice, powerPracticeItems, powerPracticeTypes, type PowerPractice } from './power-practice'
import { isPowerTemplate, POWER_COMPARE, powerTemplateItems, powerTemplateTypes, type PowerQuestion } from './power-templates'
import { FRACTION_PRIORITIES, fractionPrioritiesType, fractionPriorityItems, type FractionPriorityQuestion } from './fraction-priorities'
import { NUMBER_CROSSWORDS, drawNumberCrossword, numberCrosswordAnswers, numberCrosswordExercise, type NumberCrosswordSeries } from './number-crosswords'

export const PLACE_LARGE_NUMBERS = 'nombres-placer-entiers'
export const ESTIMATE_PRODUCTS_ON_TRACK = 'multiplication-placer-produits'
export const ESTIMATE_QUOTIENTS_ON_TRACK = 'division-placer-quotients'
export const TRACK_QUESTION_EXTRA_GAP = 25
export const DECIMAL_PLACE_VALUE = 'decimaux-valeur-chiffres'
export const DECIMAL_PLACE_PAGE_CAPACITY = 2
export const DECIMAL_EQUAL_RESULTS = 'decimaux-enchainements'
export const EQUAL_RESULTS_MIN_CARDS = 3
const EQUAL_RESULTS_DEFAULT_CARDS = 5
export const EQUAL_RESULTS_MAX_CARDS = 8
export const LEGACY_EQUAL_RESULTS_INSTRUCTION = 'Suis les flèches. Dans les autres lignes, repère les deux résultats égaux.'
const DECIMAL_UNIT_GUIDE = 'Un carré vaut 1 et chaque petite case vaut 0,01.'
export const DECIMAL_SURFACE_DECOMPOSITION = 'Écrivez le résultat sous forme de somme de fractions.'
const DECIMAL_SURFACE_MAX = 9
export const DECIMAL_SURFACE_CALCULATION_CAPACITY = 2
export const DECIMAL_SURFACE_OPERAND_MAX = 3
export const DECIMAL_SURFACE_SUM_MAX = DECIMAL_SURFACE_OPERAND_MAX * 2

export function isDecimalSurfaceCalculation(type: string): boolean {
  return type === 'decimaux-surfaces-addition' || type === 'decimaux-surfaces-soustraction'
}
export const DECIMAL_DIGIT_PLACES = ['Centaine', 'Dizaine', 'Unité', 'Dixième', 'Centième'] as const
export const CROSSED_NUMBERS = 'multiplication-nombres-croises'
export const CROSSED_DIVISIONS = 'division-nombres-croises'
export const CROSSED_NUMBERS_INSTRUCTION = 'Complétez les cases pour obtenir les résultats indiqués à droite et en bas.'
export const INTEGER_TRACK_RANGES: Readonly<Partial<Record<string, NumberRange>>> = {
  [PLACE_LARGE_NUMBERS]: { min: 0, max: 100, decimals: false },
  [ESTIMATE_PRODUCTS_ON_TRACK]: { min: 0, max: 150, decimals: false },
  [ESTIMATE_QUOTIENTS_ON_TRACK]: { min: 0, max: 100, decimals: false },
}

export function isIntegerTrackPractice(type: string): boolean {
  return Object.hasOwn(INTEGER_TRACK_RANGES, type)
}

export function isCrossedNumbers(type: string): boolean {
  return type === CROSSED_NUMBERS || type === CROSSED_DIVISIONS
}

export type PracticeTrack = {
  start: number
  end: number
  step?: number
  labelEvery: number
  labels: { at: number; text: string; solution?: boolean }[]
  points: { at: number; label: string; given?: boolean }[]
}
export type PracticeGrid = { units: number; parts: number; bands: number; given?: boolean; removed?: number; secondColor?: boolean; color?: number }
export type FractionStrip = { parts: number; numerator: number; color: number; precolored: boolean }
type ExerciseRow = { question: string; answer: string; response?: 'digit-place' | 'fraction' | 'decimal-comma' }
export type DecimalPlacesPractice = {
  numberHundredths: number
  place: number
  fractionHundredths: number
  commaDigits: number
  commaAfter: number
  endingDigits: number
}
type DecimalSurfaceVariant = keyof typeof DECIMAL_SURFACE_VARIANTS
type EqualResults = {
  cards: { text: string; result: number }[]
  count: number
  result: number
}
export type WorksheetPractice = {
  grids?: PracticeGrid[]
  decimalSurface?: DecimalSurfaceVariant
  fractionStrip?: FractionStrip
  equalResults?: EqualResults
  percentage?: PercentagePractice
  power?: PowerPractice
  powerQuestion?: PowerQuestion
  numberCrossword?: NumberCrosswordSeries
  fractionPriority?: FractionPriorityQuestion
  pythagoras?: PythagorasPractice
  visualShapes?: VisualShapesPractice
  operationProperty?: OperationPropertyPractice
  partitions?: { widths: number[]; correct: boolean; label: string; shade: number }[]
  rows?: ExerciseRow[]
  track?: PracticeTrack
  fractionTrack?: true
  fractionChoice?: true
  compactTrack?: boolean
  decimalTrackScale?: number
  trackProducts?: [number, number][]
  trackOperator?: '÷'
  tracks?: PracticeTrack[]
  arithmeticGrid?: {
    values: number[][]
    rowTotals: number[]
    columnTotals: number[]
    operator?: '÷'
  }
  pyramid?: { values: number[][]; visible: [number, number][] }
  priority?: { values: number[]; printed: number[]; decimals: boolean }
  mosaic?: ProductMosaic | { values: { filled: boolean; text: string }[][] }
}

const decimal = (n: number) => String(n / 100).replace('.', ',')
const product = (values: number[]) => values.reduce((total, value) => total * value, 1)
const mixed = (n: number) => `${Math.floor(n / 100)} + ${Math.floor(n / 10) % 10}/10 + ${n % 10}/100`
const grid = (parts: number, bands: number, given = false, removed = 0): PracticeGrid => ({
  parts, bands, units: Math.max(1, Math.ceil((bands + removed) / parts)), given, removed,
})
const row = (question: string, answer: string | number): ExerciseRow => ({ question, answer: String(answer) })

export function decimalSurfaceInstruction(variant?: string): string {
  const direction = variant === 'fraction' ? 'Coloriez la fraction et écrivez le nombre décimal.'
    : variant === 'decimal' ? 'Coloriez le nombre et écrivez la fraction.'
      : 'Lisez la surface coloriée et écrivez le nombre sous les deux formes.'
  return `Chaque grand carré vaut une unité.\n${direction}`
}

export function decimalSurfacePractice(parts: number, bands: number, variant: DecimalSurfaceVariant, color?: number): WorksheetPractice {
  const fraction = `${bands}/${parts}`
  const value = fmt(bands / parts)
  return {
    decimalSurface: variant,
    grids: [{ ...grid(parts, bands, variant === 'lire'), color }],
    rows: [row(variant === 'fraction' ? fraction : variant === 'decimal' ? value : '', `${fraction} = ${value}`)],
  }
}

function decimalComparison(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const whole = int(rng, 0, 2) * 100
  const n = whole + 10 * int(rng, 2, 8)
  const delta = difficulty === 'facile' ? pick(rng, [-20, 0, 20]) : pick(rng, [-11, -1, 0, 1, 19])
  return decimalComparisonPractice(n, n + delta)
}

export function decimalSurfaceComparisonValues(n: number, m: number): [string, string] {
  return [decimal(n), n === m ? fmtOperand(m / 100, m % 100 === 0 ? 1 : m % 10 === 0 ? 2 : 3) : decimal(m)]
}

export function decimalComparisonPractice(n: number, m: number): WorksheetPractice {
  const [left, right] = decimalSurfaceComparisonValues(n, m)
  return {
    grids: [grid(100, n), grid(100, m)],
    rows: [
      row(left, `${n}/100 = ${left}`),
      row(right, `${m}/100 = ${right}`),
      row(`Comparez ${left} et ${right}.`, `${left} ${n < m ? '<' : n > m ? '>' : '='} ${right}`),
    ],
    track: {
      start: n - 25, end: n + 25, labelEvery: 5,
      labels: [n - 20, n + 20].map(at => ({ at, text: decimal(at) })),
      points: n === m ? [{ at: n, label: 'A et B' }] : [{ at: n, label: 'A' }, { at: m, label: 'B' }],
    },
  }
}

function decimalCalculation(rng: Rng, subtract: boolean): WorksheetPractice {
  const a = int(rng, 0, DECIMAL_SURFACE_OPERAND_MAX * 100)
  const b = int(rng, 0, DECIMAL_SURFACE_OPERAND_MAX * 100)
  return subtract ? decimalCalculationPractice(a + b, b, true, int(rng, 0, 5))
    : decimalCalculationPractice(a, b, false)
}

export function decimalCalculationPractice(a: number, b: number, subtract: boolean, color?: number): WorksheetPractice {
  const value = subtract ? a - b : a + b
  const symbol = subtract ? '−' : '+'
  const lower = Math.floor(Math.min(a, value) / 10) * 10
  const upper = Math.ceil(Math.max(a, value) / 10) * 10
  const start = lower === upper && lower > 0 ? lower - 10 : lower
  const end = Math.max(start + 10, upper)
  return {
    grids: subtract ? [{ ...grid(100, value, true, b), units: DECIMAL_SURFACE_SUM_MAX, color }]
      : [grid(100, a), { ...grid(100, b), secondColor: true }],
    rows: [
      row(`Calcule ${decimal(a)} ${symbol} ${decimal(b)}.`, `${decimal(a)} ${symbol} ${decimal(b)} = ${decimal(value)}`),
      row(DECIMAL_SURFACE_DECOMPOSITION, mixed(value)),
    ],
    track: {
      start, end, labels: [start, end].map(at => ({ at, text: decimal(at) })),
      labelEvery: 10, step: 1,
      points: [{ at: a, label: 'Départ', given: true }, { at: value, label: 'Arrivée' }],
    },
  }
}

export function decimalDigitPlace(answer: string) {
  const label = answer.trim().toLowerCase().replace(/^le chiffre des /u, '').replace(/s?\.$|s$/u, '')
  return DECIMAL_DIGIT_PLACES.find(choice => choice.toLowerCase() === label)
}

export function decimalCommaParts(answer: string) {
  const parts = /^(\d+)[,.](\d+)$/u.exec(answer.trim().replace(/[\s'’]/gu, ''))
  return parts ? { integer: parts[1]!, decimal: parts[2]! } : undefined
}

export function withDecimalPlaceAnswerFormats(practice: WorksheetPractice): WorksheetPractice {
  const savedRows = practice.rows
  if (!savedRows) return practice
  const rows = savedRows.map<ExerciseRow>((entry, index) => {
    if (entry.response) return entry
    if ((index === 0 || index === 3) && decimalDigitPlace(entry.answer)) return { ...entry, response: 'digit-place' }
    if (index === 1 && /^\d+\s*\/\s*100$/u.test(entry.answer.trim())) return { ...entry, response: 'fraction' }
    if (index === 2 && decimalCommaParts(entry.answer)) return { ...entry, response: 'decimal-comma' }
    return entry
  })
  return rows.some((entry, index) => entry !== savedRows[index]) ? { ...practice, rows } : practice
}

export function decimalPlaceRows(values: DecimalPlacesPractice): ExerciseRow[] {
  const { numberHundredths, place, fractionHundredths, commaDigits, commaAfter, endingDigits } = values
  const digits = String(numberHundredths).padStart(3, '0')
  const placeIndex = digits.length - place - 1
  const comma = String(commaDigits)
  return [
    { question: `Dans ${digits.slice(0, -2)},${digits.slice(-2)}, que représente le chiffre ${digits[placeIndex]} ?`,
      answer: [...DECIMAL_DIGIT_PLACES].reverse()[place]!, response: 'digit-place' },
    { question: `Écrivez ${decimal(fractionHundredths)} en centièmes.`, answer: `${fractionHundredths}/100`, response: 'fraction' },
    { question: `Placez une virgule dans ${comma}. Le chiffre ${comma[commaAfter]} doit être celui des dixièmes.`,
      answer: comma.slice(0, commaAfter) + ',' + comma.slice(commaAfter), response: 'decimal-comma' },
    { question: `Dans ${endingDigits}, ajoutez un zéro à droite. Que représente maintenant le chiffre ${String(endingDigits).at(-1)} ?`,
      answer: 'Dizaine', response: 'digit-place' },
  ]
}

export function readDecimalPlaceRows(rows?: readonly ExerciseRow[]): DecimalPlacesPractice | undefined {
  const number = rows?.[0]?.question.match(/^Dans (\d+),(\d{2}),/u)
  const fraction = rows?.[1]?.answer.match(/^(\d+)\/100$/u)
  const comma = decimalCommaParts(rows?.[2]?.answer ?? '')
  const ending = rows?.[3]?.question.match(/^Dans (\d+),/u)
  const label = decimalDigitPlace(rows?.[0]?.answer ?? '')
  if (!number || !fraction || !comma || !ending || !label) return undefined
  return { numberHundredths: Number(number[1]! + number[2]!), place: DECIMAL_DIGIT_PLACES.length - 1 - DECIMAL_DIGIT_PLACES.indexOf(label),
    fractionHundredths: Number(fraction[1]), commaDigits: Number(comma.integer + comma.decimal),
    commaAfter: comma.integer.length, endingDigits: Number(ending[1]) }
}

function decimalPlace(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const whole = String(calcBound(difficulty) - 1).length
  const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, whole + 2)
  const place = whole + 1 - int(rng, whole === 4 ? 1 : 0, whole + 1)
  const seq = Number(digits.slice(0, whole).join(''))
  const hundredths = int(rng, 12, calcBound(difficulty) - 1)
  return { rows: decimalPlaceRows({ numberHundredths: Number(digits.join('')), place,
    fractionHundredths: hundredths, commaDigits: seq, commaAfter: 1, endingDigits: seq }) }
}

function decimalConversions(rng: Rng): WorksheetPractice {
  return { rows: Array.from({ length: 8 }, (_, index) => {
    const amount = int(rng, 2, 469)
    return index < 4
      ? row(`Écris sous forme décimale.   ${index % 2 ? mixed(amount) : amount + '/100'}`, decimal(amount))
      : row(`Décompose ${decimal(amount)} en unités, dixièmes et centièmes.`, `${mixed(amount)} = ${amount}/100`)
  }) }
}

export function fractionStripPractice(fractionStrip: FractionStrip): WorksheetPractice {
  const { numerator, parts } = fractionStrip
  const whole = Math.floor(numerator / parts)
  return { fractionStrip, rows: [row('', `${numerator}/${parts} = ${whole} + ${numerator % parts}/${parts}`)] }
}

export const FRACTION_DENOMINATORS = [2, 3, 4, 5, 6, 7, 8, 9, 10] as const

function fractionDenominator(rng: Rng, variant?: string) {
  return FRACTION_DENOMINATORS.find(parts => String(parts) === variant) ?? pick(rng, FRACTION_DENOMINATORS)
}

function fractionPartitions(rng: Rng, variant?: string): WorksheetPractice {
  const parts = fractionDenominator(rng, variant)
  const piece = int(rng, 1, parts - 1)
  const equal = Array<number>(parts).fill(2)
  const different = [1, 3, ...equal.slice(2)]
  const otherParts = parts === FRACTION_DENOMINATORS.at(-1) ? parts - 1 : parts + 1
  const options = shuffle(rng, [
    { widths: equal, correct: true },
    { widths: shuffle(rng, different), correct: false },
    { widths: Array<number>(otherParts).fill(2), correct: false },
  ]).map((option, index) => ({ ...option, label: ['A', 'B', 'C'][index]!, shade: option.correct ? piece : 0 }))
  return {
    partitions: options,
    rows: [row(`Choisis la bande qui permet de représenter ${piece}/${parts}. Colorie ${piece} part${piece > 1 ? 's' : ''} sur cette bande.`,
      `Bande ${options.find(option => option.correct)!.label} · ${parts} parts égales · ${piece} part${piece > 1 ? 's' : ''} à colorier.`)],
  }
}

export const FRACTION_PARTITION = 'fractions-choisir-le-partage'
export const FRACTION_NUMBER_LINE = 'fractions-sur-droite'
export const FRACTION_CHOICE_TRACK = 'fractions-choisir-la-droite'
export const FRACTION_CHOICE_MAX = 6
export const FRACTION_TRACK_PAGE_CAPACITY = 3

function fractionPointLetter(index: number) {
  let label = ''
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26)) {
    label = String.fromCharCode(65 + (n - 1) % 26) + label
  }
  return label
}

export function fractionTrackPractice(track: PracticeTrack, index?: number): WorksheetPractice {
  const points = index === undefined ? track.points : track.points.map((point, position) => ({
    ...point, label: fractionPointLetter(index * 4 + position),
  }))
  const read = points.filter(point => point.given)
  const place = points.filter(point => !point.given)
  const answer = (entries: typeof points) => entries.map(point => point.label + ' = ' + point.at + '/' + track.labelEvery).join(' · ')
  return { fractionTrack: true, track: { ...track, points }, rows: [
    row('Écris les fractions qui correspondent à ' + read.map(point => point.label).join(' et ') + '.', answer(read)),
    row('Place les fractions ' + place.map(point => point.label).join(' et ') + ' sur la droite.', answer(place)),
  ] }
}

function fractionTrack(rng: Rng, index: number, variant?: string): WorksheetPractice {
  const parts = fractionDenominator(rng, variant)
  const positions = Array.from({ length: 9 * parts - 1 }, (_, offset) => parts + offset + 1).filter(at => at % parts)
  const selected: number[] = []
  for (const at of shuffle(rng, positions)) {
    if (selected.some(other => Math.abs(at - other) < Math.ceil(parts / 2))) continue
    selected.push(at)
    if (selected.length === 4) break
  }
  return fractionTrackPractice({
    start: parts, end: 10 * parts, labelEvery: parts,
    labels: Array.from({ length: 10 }, (_, i) => ({ at: (i + 1) * parts, text: String(i + 1) })),
    points: selected.sort((a, b) => a - b).map((at, i) => ({ at, label: '', given: i < 2 || undefined })),
  }, index)
}

export function fractionChoiceAxis(start: number, end: number, parts: number): PracticeTrack {
  return { start: start * parts, end: end * parts, labelEvery: parts, points: [],
    labels: Array.from({ length: end - start + 1 }, (_, offset) => ({
      at: (start + offset) * parts, text: String(start + offset),
    })) }
}

function fractionFits(numerator: number, denominator: number, line: PracticeTrack) {
  const at = numerator * line.labelEvery / denominator
  return Number.isInteger(at) && at >= line.start && at <= line.end
}

export function fractionChoiceTracksAreDistinct(tracks: PracticeTrack[]) {
  return tracks.every(({ points, labelEvery }, i) => points.length === 1 &&
    tracks.every((track, j) => fractionFits(points[0]!.at, labelEvery, track) === (i === j)))
}

export function fractionChoiceItem(track: PracticeTrack, previous?: MathItem): MathItem {
  const { label, at } = track.points[0]!
  const answer = label + ' = ' + at + '/' + track.labelEvery
  return { ...previous, layout: 'picture-math', hideItemNumber: true, answer,
    worksheetPractice: { fractionChoice: true, track, rows: [row('Place ' + answer + '.', answer)] } }
}

const axisWindows = Array.from({ length: 4 }, (_, start) =>
  Array.from({ length: 4 - start }, (_, i) => [start, start + i + 2] as const)).flat()
const denominators = Array.from({ length: 11 }, (_, i) => i + 2)
const reducedPositions = (line: PracticeTrack) => Array.from({ length: line.end - line.start - 1 }, (_, i) => line.start + i + 1)
  .filter(at => gcd(at, line.labelEvery) === 1)

function chooseFractionTracks(rng: Rng, count: number): MathItem[] {
  const size = Math.max(1, Math.min(FRACTION_CHOICE_MAX, count))
  const bounds = shuffle(rng, axisWindows).slice(0, size)
  const names = shuffle(rng, Array.from({ length: size }, (_, i) => fractionPointLetter(i)))
  for (let attempt = 0; attempt < 12; attempt++) {
    const parts = shuffle(rng, attempt === 11 ? denominators.slice(-6) : denominators)
    const tracks = bounds.map(([start, end], i) => fractionChoiceAxis(start, end, parts[i]!))
    const positions = tracks.map((line, i) => reducedPositions(line).filter(at =>
      tracks.every((other, j) => i === j || !fractionFits(at, line.labelEvery, other))))
    if (!positions.every(values => values.length)) continue
    return tracks.map((line, i) => fractionChoiceItem({ ...line, points: [{ label: names[i]!, at: pick(rng, positions[i]!) }] }))
  }
  return []
}

export function drawFractionChoiceTrack(tracks: PracticeTrack[], index: number, rng: Rng) {
  const previous = tracks[index]
  const point = previous?.points[0]
  const label = point?.label ?? Array.from({ length: FRACTION_CHOICE_MAX }, (_, i) => fractionPointLetter(i))
    .find(name => tracks.every(track => track.points[0]?.label !== name))
  if (!label) return
  for (const [start, end] of shuffle(rng, axisWindows)) {
    for (const parts of shuffle(rng, denominators)) {
      const line = fractionChoiceAxis(start, end, parts)
      for (const at of shuffle(rng, reducedPositions(line))) {
        if (previous && previous.start === line.start && previous.end === line.end && previous.labelEvery === parts && point?.at === at) continue
        const next = { ...line, points: [{ at, label }] }
        if (fractionChoiceTracksAreDistinct(tracks.toSpliced(index, previous ? 1 : 0, next))) return next
      }
    }
  }
}

function placeDecimalsOnTrack(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const major = 5
  const divisions = 25
  const unit = pick(rng, [10, 100])
  const step = 1
  const base = int(rng, 1, difficulty === 'avance' ? 100 : 12) * unit + int(rng, 0, 4)
  const display = (n: number) => fmt(n / unit)
  const letters = ['A', 'B', 'C', 'D', 'E']
  const points = shuffle(rng, Array.from({ length: divisions - 1 }, (_, index) => base + step * (index + 1))
    .filter(n => (n - base) % major !== 0)).slice(0, 5).map((at, i) => ({ at, label: letters[i]! }))
  return {
    compactTrack: true, decimalTrackScale: unit,
    track: {
      start: base, end: base + divisions * step, step, labelEvery: major, points,
      labels: integerTrackLabels(base, base + divisions * step, step).map(({ at }) => ({ at, text: display(at) })),
    },
    rows: [row('Placez ' + points.map(({ at, label }) => label + ' = ' + display(at)).join(' · ') + '.',
      [...points].sort((a, b) => a.at - b.at).map(({ label }) => label).join(' · ') + ' (de gauche à droite)')],
  }
}

const placementLetters = ['A', 'B', 'C', 'D', 'E']

export function integerTrackLabels(start: number, end: number, step: number): PracticeTrack['labels'] {
  const intervals = Math.round((end - start) / step)
  const stride = intervals >= 20 ? 5 * Math.ceil(intervals / 30) : Math.max(1, Math.ceil(intervals / 5))
  const marks = [start]
  for (let index = stride; index < intervals; index += stride) {
    if (intervals - index >= stride / 2) marks.push(start + index * step)
  }
  marks.push(end)
  return marks.map(at => ({ at, text: String(at) }))
}

function integerTrack(range: NumberRange): PracticeTrack | undefined {
  const start = Math.ceil(range.min)
  const max = Math.floor(range.max)
  const span = max - start
  if (!Number.isSafeInteger(max) || span < 2) return
  const maxStep = Math.max(1, Math.floor(span / 20))
  const magnitude = 10 ** Math.floor(Math.log10(maxStep))
  const step = [5, 2, 1].map(value => value * magnitude).find(value => value <= maxStep)!
  const end = start + step * Math.floor(span / step)
  return { start, end, step, labelEvery: step * 5, labels: integerTrackLabels(start, end, step), points: [] }
}

export function largeNumberPlacementRows(points: PracticeTrack['points'], scale = 1): NonNullable<WorksheetPractice['rows']> {
  const prompt = points.map(({ at, label }) => `${label} = ${fmt(at / scale)}`).join(' · ')
  const answer = points.toSorted((a, b) => a.at - b.at).map(({ label }) => label).join(' · ')
  return [row(`Place ${prompt}.`, `${answer} (de gauche à droite)`)]
}

export function calculationPlacementRows(operands: [number, number][], points: PracticeTrack['points'], operator = '×'): NonNullable<WorksheetPractice['rows']> {
  return [row(operands.map(([left, right], i) => `${points[i]!.label} = ${left} ${operator} ${right}`).join(' · '),
    points.map(({ at, label }) => `${label} = ${at}`).join(' · '))]
}

function placeIntegersOnTrack(rng: Rng, range = INTEGER_TRACK_RANGES[PLACE_LARGE_NUMBERS]!): WorksheetPractice | undefined {
  const track = integerTrack(range)
  if (!track) return
  const step = track.step!
  const positions = Array.from({ length: (track.end - track.start) / step - 1 }, (_, i) => track.start + step * (i + 1))
  track.points = shuffle(rng, positions).slice(0, placementLetters.length).map((at, i) => ({ at, label: placementLetters[i]! }))
  return { track, compactTrack: true, rows: largeNumberPlacementRows(track.points) }
}

function placeCalculationsOnTrack(rng: Rng, type: string, range?: NumberRange): WorksheetPractice | undefined {
  const track = integerTrack(range ?? INTEGER_TRACK_RANGES[type]!)
  if (!track) return
  const divide = type === ESTIMATE_QUOTIENTS_ON_TRACK
  const candidates = divide
    ? Array.from({ length: 24 }, (_, i) => {
      const total = int(rng, Math.floor(track.start + i * (track.end - track.start) / 24),
        Math.floor(track.start + (i + 1) * (track.end - track.start) / 24))
      const right = int(rng, 2, 12)
      return { left: total * right, right, total }
    })
    : shuffle(rng, multiplicationTableProducts)
  const byResult = new Map(candidates
    .filter(({ total }) => total >= track.start && total <= track.end).map(calculation => [calculation.total, calculation]))
  const ordered = [...byResult.values()].sort((a, b) => a.total - b.total)
  const size = Math.min(4, ordered.length)
  if (!size) return
  // Un produit par tranche pour répartir les réponses le long de la droite.
  const selected = Array.from({ length: size }, (_, i) =>
    pick(rng, ordered.slice(Math.floor(i * ordered.length / size), Math.floor((i + 1) * ordered.length / size))))
  const calculations = shuffle(rng, selected)
  const trackProducts = calculations.map(({ left, right }): [number, number] => [left, right])
  track.points = calculations.map(({ total }, i) => ({ at: total, label: placementLetters[i]! }))
  return {
    track,
    compactTrack: true,
    trackProducts,
    trackOperator: divide ? '÷' : undefined,
    rows: calculationPlacementRows(trackProducts, track.points, divide ? '÷' : '×'),
  }
}

function numberIntervals(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const max = calcBound(difficulty)
  const step = max / 10
  const unit = difficulty === 'facile' ? 'dizaines consécutives' : difficulty === 'moyen' ? 'centaines consécutives' : 'milliers consécutifs'
  const low = step * int(rng, 0, 9)
  const number = low + int(rng, 1, step - 1)
  const digits = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, String(max - 1).length)
  const ordered = digits.slice().sort((a, b) => a - b)
  const a = Number(ordered.join(''))
  const c = Number([...ordered].reverse().join(''))
  const example = digits.length > 2 ? `Écris un nombre entre ${a} et ${c}.` : `Écris les deux nombres possibles.`
  const b = Number([ordered[1], ordered[0], ...ordered.slice(2)].join(''))
  const base = int(rng, 0, 5) * step
  const tenth = step / 10
  return {
    rows: [
      row(`Encadre ${number} entre deux ${unit}.`, `${low} < ${number} < ${low + step}`),
      row(`Utilise chacun de ces chiffres une fois.   ${digits.join(' · ')}. ${example}`, digits.length > 2 ? `${b} convient.` : `${a} et ${c}.`),
      row(`Écris tous les entiers compris strictement entre ${base + 27} et ${base + 32}.`, [28, 29, 30, 31].map(n => base + n).join(' · ')),
      row(`Suis les flèches.   ${base} → + ${step} → … → − ${tenth} → … → + ${Math.max(1, tenth / 10)} → …`,
        [base + step, base + step - tenth, base + step - tenth + Math.max(1, tenth / 10)].join(' → ')),
    ],
  }
}

function trackClues(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const pas = calcBound(difficulty) / 100
  const first = int(rng, 2, 5) * 10 * pas
  const tracks = [pas, 10 * pas].map(pas => ({
    start: 0, end: 8, labelEvery: 2,
    labels: [{ at: 2, text: String(first) }, { at: 6, text: String(first + 4 * pas), solution: true }],
    points: [{ at: 4, label: 'A', given: true }],
  }))
  return { tracks, rows: [
    row('Peux-tu trouver une seule valeur pour A sur la droite du haut ? Explique.', 'Deux graduations numérotées permettent de calculer le pas.'),
    row(`Imagine que le pas vaut ${pas} sur la première droite et ${10 * pas} sur la deuxième. Lis A dans les deux cas.`, `En haut A = ${first + 2 * pas}. En bas A = ${first + 20 * pas}.`),
  ] }
}

function rounding(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const max = calcBound(difficulty)
  const scale = max / 10
  return { rows: Array.from({ length: 6 }, (_, i) => {
    const second = int(rng, 1, 4 * scale - 1)
    const first = int(rng, second + 1, max - second - scale)
    const op = i % 2 ? '−' : '+'
    const x = Math.round(first / scale) * scale
    const y = Math.round(second / scale) * scale
    return row(`${first} ${op} ${second} ≈ … ${op} … ≈ …`, `${x} ${op} ${y} = ${op === '+' ? x + y : x - y}`)
  }) }
}

function targets(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const max = calcBound(difficulty)
  const target = pick(rng, [max / 5, max / 2, max * 3 / 4])
  return { rows: Array.from({ length: 8 }, (_, i) => {
    const n = int(rng, Math.ceil(target / 6), Math.min(max - target, 4 * target / 5))
    return i % 2 ? row(`${target + n} − … = ${target}`, n) : row(`${n} + … = ${target}`, target - n)
  }) }
}

function estimateOnTrack(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const max = calcBound(difficulty)
  const results = shuffle(rng, [1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4).map(part => part * max / 10)
  const names = ['A', 'B', 'C', 'D']
  const calculations = results.map((result, index) => {
    const offset = int(rng, 1, Math.min(result - 1, max - result, max / 5))
    return { text: index % 2 ? `${result + offset} − ${offset}` : `${result - offset} + ${offset}`, value: result }
  })
  return {
    track: { start: 0, end: max, labelEvery: max / 10, step: max / 100,
      labels: [0, .25, .5, .75, 1].map(part => ({ at: part * max, text: String(part * max) })),
      points: calculations.map(({ value: at }, index) => ({ at, label: names[index]! })),
    },
    rows: [row(calculations.map(({ text }, index) => names[index] + ' = ' + text).join(' · '),
      calculations.map(({ value }, index) => names[index] + ' = ' + value).join(' · '))],
  }
}

function multiplicativePractice(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const divisor = int(rng, 3, 9)
  const amounts = shuffle(rng, [divisor * 4, divisor * 7, divisor * 10, divisor * 9 + 1, divisor * 4 - 1, divisor * 3 + 2])
  const a = int(rng, 4, 9)
  const b = int(rng, 4, 9)
  const swiss = pick(rng, [2, 5, 10, 20])
  const coins = int(rng, 3, difficulty === 'facile' ? 9 : 16)
  return { rows: [
    row(`Entoure les multiples de ${divisor}.   ${amounts.join(' · ')}`, amounts.filter(n => n % divisor === 0).join(' · ')),
    row(`${divisor * b + 1} est un multiple de ${divisor}. Vrai ou faux ?`, 'Faux.'),
    row(`Écris les trois premiers multiples non nuls de ${divisor}.`, [divisor, 2 * divisor, 3 * divisor].join(' · ')),
    row(`Complète.   … × ${a} = ${a * b}   et   ${a} × ${b + 1} = …`, `${b} et ${a * (b + 1)}`),
    row(`Tu paies ${swiss * coins} francs avec des pièces ou billets de ${swiss} francs. Combien en faut-il ?`, coins),
  ] }
}

export function crossedNumberGrid(values: number[][], operator?: '÷'): NonNullable<WorksheetPractice['arithmeticGrid']> {
  const result = operator === '÷' ? ([first, ...rest]: number[]) => first! / product(rest) : product
  return { values, operator, rowTotals: values.map(result),
    columnTotals: values[0]!.map((_, column) => result(values.map(line => line[column]!))) }
}

export function crossedNumberAnswer(grid: NonNullable<WorksheetPractice['arithmeticGrid']>) {
  return grid.values.map(line => line.join(` ${grid.operator ?? '×'} `)).join(' et ')
}

function crossedDivisions(rng: Rng, _difficulty: Difficulty, range?: NumberRange): WorksheetPractice | undefined {
  const base = [1, 2, 3, 4, 5, 6]
  const min = range?.min ?? 2
  const max = range?.max ?? 999
  const pool = base.filter(value => value >= min && value <= max)
  if (!pool.length) return
  const transpose = rng() < .5
  for (let attempt = 0; attempt < 100; attempt++) {
    const [b, c, rowQuotient, e, f, multiplier] = [
      pick(rng, pool), pick(rng, pool), pick(rng, base), pick(rng, base), pick(rng, base), pick(rng, base),
    ] as const
    const start = b * c * rowQuotient
    const first = [start * e * f * multiplier, b * e, c * f]
    const second = [start, b, c]
    const grid = crossedNumberGrid(transpose ? first.map((n, i) => [n, second[i]!]) : [first, second], '÷')
    if (Math.max(...grid.values.flat()) <= max &&
        valuesInRange(range, grid.values.flat(), [...grid.rowTotals, ...grid.columnTotals])) return { arithmeticGrid: grid }
  }
}

function arithmeticGrid(rng: Rng, _difficulty: Difficulty, range?: NumberRange): WorksheetPractice | undefined {
  const width = pick(rng, [2, 3])
  const height = 6 / width
  const min = Math.max(1, Math.ceil(range?.min ?? 2))
  const max = Math.min(999, Math.floor(range?.max ?? 12), Math.floor((range?.resultMax ?? Infinity) / min ** 2))
  const pool = Array.from({ length: Math.max(0, max - min + 1) }, (_, i) => i + min)
  if (pool.length < 6) return undefined
  for (let attempt = 0; attempt < 72; attempt++) {
    const numbers = shuffle(rng, attempt < 48 ? pool : pool.slice(0, 6)).slice(0, 6)
    const grid = crossedNumberGrid(Array.from({ length: height }, (_, row) => numbers.slice(row * width, (row + 1) * width)))
    if (valuesInRange(range, numbers, [...grid.rowTotals, ...grid.columnTotals])) return { arithmeticGrid: grid }
  }
}

function pyramid(rng: Rng, difficulty: Difficulty, multiply: boolean): WorksheetPractice {
  const width = multiply && difficulty === 'facile' ? 3 : 4
  const max = calcBound(difficulty)
  const baseMax = multiply ? Math.floor(max ** (1 / (2 ** (width - 1)))) : Math.floor(max / 8)
  const values = [Array.from({ length: width }, () => int(rng, 1, baseMax))]
  for (let size = width - 1; size > 0; size--) {
    const lower = values.at(-1)!
    values.push(Array.from({ length: size }, (_, index) => multiply ? lower[index]! * lower[index + 1]! : lower[index]! + lower[index + 1]!))
  }
  const visible: [number, number][] = difficulty === 'facile' ? Array.from({ length: width }, (_, index) => [0, index])
    : difficulty === 'moyen' ? [[0, 0], [1, 0], [1, 1], [1, 2]] : [[0, 0], [2, 0], [2, 1], [1, 1]]
  return { pyramid: { values, visible } }
}

function money(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  const limits = difficulty === 'facile' ? [5, 10, 20] : difficulty === 'moyen' ? [50, 100, 200] : [200, 500, 1000]
  return { rows: [...limits, ...limits].map(francsPaid => {
    const payment = francsPaid * 100
    const cost = int(rng, 10, payment / 5 - 1) * 5
    const francs = (n: number) => decimal(n) + ' CHF'
    return row(`Prix ${francs(cost)}. Tu donnes ${francs(payment)}. Quelle monnaie reçois-tu ?`, francs(payment - cost))
  }) }
}

export const PRIORITY_SUMS = [
  [0, 1, 5], [1, 3, 4], [2, 1, 7], [5, 3, 8], [6, 3, 4, 8, 9], [7, 4, 9], [10, 5, 11], [11, 8, 9], [12, 7, 11],
] as const
const priorityPositions = Array.from({ length: 13 }, (_, index) => index)
const priorityBase = [3, 4, 8, 9]
export const PRIORITY_INSTRUCTION = 'Additionnez les nombres indiqués par les flèches. Si la somme est déjà écrite, soustrayez les nombres connus pour trouver celui qui manque.'

export function completePriorityGrid(positions: readonly number[], clues: readonly number[]): number[] | undefined {
  const values = Array<number | undefined>(priorityPositions.length).fill(undefined)
  positions.forEach((position, index) => { values[position] = clues[index] })
  for (let pass = 0; pass < values.length; pass++) {
    let progressed = false
    for (const [total, ...inputs] of PRIORITY_SUMS) {
      const missing = inputs.filter(index => values[index] === undefined)
      const known = inputs.reduce((sum, index) => sum + (values[index] ?? 0), 0)
      const target = values[total]
      if (target === undefined && missing.length === 0) values[total] = known
      else if (target !== undefined && missing.length === 1) values[missing[0]!] = target - known
      else continue
      progressed = true
    }
    if (!progressed) break
  }
  if (values.some(value => value === undefined || value < 0) ||
      PRIORITY_SUMS.some(([total, ...inputs]) => values[total] !== inputs.reduce((sum, index) => sum + values[index]!, 0))) return
  return values as number[]
}

const priorityCluePatterns = priorityPositions.flatMap(a => priorityPositions.slice(a + 1).flatMap(b =>
  priorityPositions.slice(b + 1).flatMap(c => priorityPositions.slice(c + 1).map(d => [a, b, c, d]))))
  .filter(positions => positions.filter(position => priorityBase.includes(position)).length >= 2 &&
    completePriorityGrid(positions, [0, 0, 0, 0]) !== undefined)

function priorityNumbers(rng: Rng, decimals: boolean, range?: NumberRange): WorksheetPractice | undefined {
  const scale = decimals ? 100 : 1
  const min = range ? Math.ceil(range.min * scale) : 2
  const max = range ? Math.floor(Math.min(range.max, (range.resultMax ?? Infinity) / 4, 999) * scale) : decimals ? 90 : 23
  if (max < min) return undefined
  const base = priorityBase.map(() => int(rng, min, max))
  return { priority: { values: completePriorityGrid(priorityBase, base)!, printed: pick(rng, priorityCluePatterns), decimals } }
}

export function equalResultCards({ cards, count, result }: EqualResults) {
  const distractors = cards.filter(card => card.result !== result).slice(0, count - 2)
  return cards.filter(card => card.result === result || distractors.includes(card))
}

function equalResultsPractice(rng: Rng, difficulty: Difficulty): WorksheetPractice {
  // Les calculs sont faits en centièmes pour comparer les résultats exactement.
  const step = difficulty === 'facile' ? 10 : 1
  const target = int(rng, 60 / step, 150 / step)
  const offsets = shuffle(rng, [-3, -2, -1, 1, 2, 3])
  const cards = shuffle(rng, [target, target, ...offsets.map(offset => target + offset)].map((outcome, i) => {
    const term = int(rng, 1, Math.min(outcome - 1, 60 / step)) * step
    const result = outcome * step
    const text = i % 2 === 0 ? `${decimal(result - term)} + ${decimal(term)}`
      : `${decimal(result + term)} − ${decimal(term)}`
    return { text, result }
  }))
  const result = target * step
  const pair = cards.filter(card => card.result === result).map(card => card.text)
  return {
    equalResults: { cards, count: EQUAL_RESULTS_DEFAULT_CARDS, result },
    rows: [row('', `${pair.join(' et ')} donnent ${decimal(result)}.`)],
  }
}

function deliveries(rng: Rng): WorksheetPractice {
  const a = int(rng, 4, 7), b = int(rng, 4, 7)
  const sizes = [[a, b], [a + 2, b], [a + 2, b + 2]]
  const boxes = sizes.map(([x, y]) => x! * y!)
  const demand = int(rng, boxes[0]! + 1, boxes[2]!)
  const selected = boxes.findIndex(size => size >= demand)
  return { rows: [
    row(`Il y a ${demand} pots à livrer. Voici les caisses et leurs rangées de places.   A : ${a} × ${b} · B : ${a + 2} × ${b} · C : ${a + 2} × ${b + 2}. Quelle est la plus petite caisse qui contient tous les pots ?`,
      `Caisse ${['A', 'B', 'C'][selected]}, ${boxes[selected]} places.`),
    row(`Un carrelage forme un rectangle de ${a + 2} rangées de ${b + 2} carreaux. Dans un coin, il manque un rectangle de 2 rangées de ${b} carreaux. Combien de carreaux restent ?`,
      `(${a + 2} × ${b + 2}) − (2 × ${b}) = ${boxes[2]! - 2 * b}`),
  ] }
}

type Builder = (rng: Rng, difficulty: Difficulty, range?: NumberRange) => WorksheetPractice | undefined
type Definition = readonly [topic: string, label: string, instruction: string, builder?: Builder]
const definitions = {
  [DECIMAL_SURFACES]: ['decimaux', 'Décimaux sur des surfaces', decimalSurfaceInstruction()],
  'decimaux-surfaces-comparer': ['decimaux', 'Comparer des surfaces et des décimaux', 'Coloriez chaque nombre et écrivez sa fraction en centièmes.\nÉcrivez <, > ou = et placez A et B sur la droite graduée.', decimalComparison],
  'decimaux-surfaces-addition': ['decimaux', 'Additionner avec des carrés unités', `${DECIMAL_UNIT_GUIDE}\nColoriez les deux nombres avec deux couleurs.`, rng => decimalCalculation(rng, false)],
  'decimaux-surfaces-soustraction': ['decimaux', 'Soustraire avec des carrés unités', `${DECIMAL_UNIT_GUIDE}\nBarrez le nombre à enlever.`, rng => decimalCalculation(rng, true)],
  [DECIMAL_PLACE_VALUE]: ['decimaux', 'La position des chiffres', 'Observez la place des chiffres de chaque côté de la virgule.', decimalPlace],
  'decimaux-correspondances': ['decimaux', 'Dixièmes et centièmes', 'Passe d’une écriture à l’autre.', decimalConversions],
  'decimaux-placer-droite': ['decimaux', 'Placer les décimaux sur une droite', 'Trouvez la valeur d’un petit intervalle avant de placer les lettres.', placeDecimalsOnTrack],
  'decimaux-monnaie-rendue': ['decimaux', 'Rendre la monnaie', 'Calcule de tête. Écris la somme à rendre en francs.', money],
  [DECIMAL_EQUAL_RESULTS]: ['decimaux', 'Résultats égaux', 'Calculez. Pour chaque question, coloriez les deux cartes qui donnent le même résultat.', equalResultsPractice],
  [FRACTION_STRIPS]: ['fractions', 'Représenter plusieurs unités', fractionStripInstruction()],
  [FRACTION_PARTITION]: ['fractions', 'Choisir un partage', 'Vérifie le nombre et la taille des parts.'],
  [FRACTION_NUMBER_LINE]: ['fractions', 'Lire et placer sur une droite', 'Utilise le partage de l’unité pour retrouver le dénominateur.'],
  [FRACTION_CHOICE_TRACK]: ['fractions', 'Sur quelle droite ?', 'Place chaque fraction sur la droite qui convient. Utilise chaque droite une fois.'],
  [PLACE_LARGE_NUMBERS]: [NUMBER_SEQUENCES_TOPIC, 'Placer les grands nombres', 'Calcule le pas entre deux graduations puis place les lettres.', (rng, _level, range) => placeIntegersOnTrack(rng, range)],
  'nombres-encadrements-et-intervalles': ['nombres', 'Encadrements et intervalles', 'Lis les bornes. Les nombres cherchés se trouvent strictement entre les bornes.', numberIntervals],
  'nombres-droite-indice-manquant': ['nombres', 'Une graduation suffit-elle ?', 'Observe le repère déjà écrit sur les deux droites.', trackClues],
  'estimation-remplacer-nombres-ronds': ['estimation', 'Remplacer par des nombres ronds', 'En CSC, arrondis à la dizaine. En CFR, arrondis à la centaine. En CAP, arrondis au millier.', rounding],
  'estimation-nombres-cibles': ['estimation', 'Atteindre un nombre cible', 'Complète chaque calcul pour atteindre le résultat indiqué.', targets],
  'estimation-placer-resultats': ['estimation', 'Estimer et placer les résultats', 'Place chaque lettre près de la valeur du résultat. Vérifie ensuite par le calcul.', estimateOnTrack],
  [ESTIMATE_PRODUCTS_ON_TRACK]: ['multiplication', 'Estime les produits sur une droite', 'Coloriez l’intervalle où se trouve chaque produit.', (rng, _level, range) => placeCalculationsOnTrack(rng, ESTIMATE_PRODUCTS_ON_TRACK, range)],
  [ESTIMATE_QUOTIENTS_ON_TRACK]: ['division', 'Estimer les quotients sur une droite', 'Coloriez l’intervalle où se trouve chaque quotient.', (rng, _level, range) => placeCalculationsOnTrack(rng, ESTIMATE_QUOTIENTS_ON_TRACK, range)],
  [PRODUCT_MOSAIC]: ['multiplication', 'Motif caché dans les produits', 'Calculez chaque produit. Coloriez les cases selon la légende.'],
  [DIVISION_MOSAIC]: ['division', 'Motif caché dans les quotients', 'Calculez chaque quotient. Coloriez les cases selon la légende.'],
  'multiplication-multiples-et-trous': ['multiplication', 'Bouts de tables et multiples', 'Vérifie les produits et les multiples.', multiplicativePractice],
  [CROSSED_NUMBERS]: ['multiplication', 'Nombres croisés', CROSSED_NUMBERS_INSTRUCTION, arithmeticGrid],
  [CROSSED_DIVISIONS]: ['division', 'Nombres croisés', CROSSED_NUMBERS_INSTRUCTION, crossedDivisions],
  'addition-pyramide-apicole': ['addition', 'Pyramide apicole des sommes', 'Écris dans chaque alvéole la somme des deux nombres juste en dessous.', (rng, level) => pyramid(rng, level, false)],
  'addition-nombres-prioritaires': ['addition', 'Nombres prioritaires', PRIORITY_INSTRUCTION, (rng, _, range) => priorityNumbers(rng, false, range)],
  'decimaux-nombres-prioritaires': ['decimaux', 'Nombres à virgule prioritaires', PRIORITY_INSTRUCTION, (rng, _, range) => priorityNumbers(rng, true, range)],
  'multiplication-livraisons-carrelage': ['multiplication', 'Livraisons et carrelage', 'Écris les produits qui t’aident à répondre.', deliveries],
} satisfies Record<string, Definition>

export function isMathCardPractice(type: string): boolean {
  return isPercentagePractice(type) || isPowerPractice(type) || isPowerTemplate(type) || isRootCardPractice(type) || isOperationPropertyPractice(type) || isPythagorasPractice(type) || isVisualShapesPractice(type)
}

export function isWorksheetPractice(type: string): boolean {
  return isMathCardPractice(type) || type === NUMBER_CROSSWORDS || type === FRACTION_PRIORITIES || Object.hasOwn(definitions, type)
}

const otherWorksheetPracticeTypes: ExerciseType[] = Object.entries(definitions).map(([id, [topic, label, instruction]]) => ({
  id, topic, label, description: instruction, instruction,
  visual: 'texte', supportsNumberRange: isIntegerTrackPractice(id) || id === CROSSED_DIVISIONS || id === DIVISION_MOSAIC ? undefined : false,
  preferredColumns: id === DECIMAL_SURFACES || isCrossedNumbers(id) || id.endsWith('-nombres-prioritaires') ? 2 : 1,
  preferredCount: id === FRACTION_NUMBER_LINE ? FRACTION_TRACK_PAGE_CAPACITY : id === FRACTION_CHOICE_TRACK ? FRACTION_CHOICE_MAX
    : id === DECIMAL_PLACE_VALUE ? DECIMAL_PLACE_PAGE_CAPACITY
    : id === DECIMAL_EQUAL_RESULTS ? 6
    : isDecimalSurfaceCalculation(id) ? DECIMAL_SURFACE_CALCULATION_CAPACITY
    : id === DECIMAL_SURFACES || id === FRACTION_STRIPS ? 6 : id === FRACTION_PARTITION ? 7 : id === 'decimaux-placer-droite' ? 2 : isCrossedNumbers(id) || isIntegerTrackPractice(id) || id.endsWith('-nombres-prioritaires') ? 4 : 1,
  maxCount: id === DECIMAL_SURFACES ? DECIMAL_SURFACE_MAX
    : id === DIVISION_MOSAIC ? DIVISION_MOSAIC_COUNT : id === PRODUCT_MOSAIC ? 15 : id === FRACTION_CHOICE_TRACK ? FRACTION_CHOICE_MAX : 12,
}))

export const worksheetPracticeTypes = [...otherWorksheetPracticeTypes, numberCrosswordExercise, fractionPrioritiesType,
  ...percentagePracticeTypes, ...powerTemplateTypes, ...powerPracticeTypes, ...operationPropertyTypes, ...pythagorasTypes, ...visualShapesTypes]

export function worksheetPracticeItems(type: string, count: number, rng: Rng, level: Difficulty, range?: NumberRange, variant?: string, templateRng?: Rng): MathItem[] | undefined {
  if (isPercentagePractice(type)) return percentagePracticeItems(type, count, rng, level, variant)
  if (isOperationPropertyPractice(type)) return operationPropertyItems(type, count, rng, level, variant)
  if (isVisualShapesPractice(type)) return visualShapesItems(type, count, rng)
  if (isPythagorasPractice(type)) return pythagorasItems(type, count, rng, level, variant, range)
  if (isPowerPractice(type)) return powerPracticeItems(type, count, rng, level, variant)
  if (isPowerTemplate(type)) {
    const items = powerTemplateItems(type, count, rng, level)
    if (type !== POWER_COMPARE) return items
    return items.map(({ worksheetPractice, answer }) => {
      const parts = worksheetPractice!.powerQuestion!.lines[0]!
      return { layout: 'compare', left: String(parts[0]), right: String(parts.at(-1)), answer }
    })
  }
  if (type === FRACTION_PRIORITIES) return fractionPriorityItems(count, rng, level, templateRng)
  if (type === NUMBER_CROSSWORDS) {
    const series = drawNumberCrossword(rng)
    return [{ layout: 'picture-math', hideItemNumber: true, worksheetPractice: { numberCrossword: series }, answer: numberCrosswordAnswers(series) }]
  }
  if (isArithmeticMosaic(type)) {
    const mosaics = arithmeticMosaics(type, rng, count, range)
    return mosaics.length ? mosaics.map(mosaic => ({
      layout: 'picture-math', hideItemNumber: true, worksheetPractice: { mosaic }, answer: mosaic.name,
    })) : [noWorksheetValues()]
  }
  if (type === FRACTION_CHOICE_TRACK) return chooseFractionTracks(rng, count)
  if (!isWorksheetPractice(type)) return undefined
  if (type === DECIMAL_SURFACES) {
    const mode = variant === 'fraction' || variant === 'decimal' ? variant : 'lire'
    const denominators = shuffle(rng, [10, 100])
    const amounts = new Map([10, 100].map(parts => [parts, shuffle(rng, Array.from({ length: parts - 1 }, (_, i) => i + 1))]))
    const colors = shuffle(rng, [0, 1, 2, 3, 4, 5])
    return Array.from({ length: Math.max(1, Math.min(count, DECIMAL_SURFACE_MAX)) }, (_, i) => {
      const parts = denominators[i % denominators.length]!
      const worksheetPractice = decimalSurfacePractice(parts, amounts.get(parts)!.pop()!, mode, colors[i % colors.length])
      return { layout: 'picture-math', hideItemNumber: true, worksheetPractice, answer: worksheetPractice.rows![0]!.answer }
    })
  }
  if (type === FRACTION_STRIPS) {
    const colors = shuffle(rng, [0, 1, 2, 3, 4, 5])
    const denominators = shuffle(rng, [...FRACTION_DENOMINATORS])
    return Array.from({ length: Math.min(count, 12) }, (_, index) => {
      const parts = denominators[index % denominators.length]!
      const numerator = int(rng, 1, 2) * parts + int(rng, 1, parts - 1)
      const worksheetPractice = fractionStripPractice({
        parts, numerator, color: colors[index % colors.length]!, precolored: variant !== 'colorier',
      })
      return { layout: 'picture-math', worksheetPractice, answer: worksheetPractice.rows![0]!.answer }
    })
  }
  const [, , , builder]: Definition = definitions[type as keyof typeof definitions]
  return Array.from({ length: Math.min(count, 12) }, (_, index) => {
    const worksheetPractice = type === FRACTION_PARTITION ? fractionPartitions(rng, variant)
      : type === FRACTION_NUMBER_LINE ? fractionTrack(rng, index, variant) : builder?.(rng, level, range)
    if (!worksheetPractice) return noWorksheetValues()
    return { layout: 'picture-math', hideItemNumber: !isIntegerTrackPractice(type) && !isDecimalSurfaceCalculation(type) &&
      type !== FRACTION_PARTITION && type !== FRACTION_NUMBER_LINE && type !== DECIMAL_PLACE_VALUE && type !== DECIMAL_EQUAL_RESULTS,
      worksheetPractice,
      answer: worksheetPractice.rows?.map(({ answer }) => answer).join(' · ') ??
        (worksheetPractice.arithmeticGrid && crossedNumberAnswer(worksheetPractice.arithmeticGrid)) ??
        worksheetPractice.pyramid?.values.map(line => line.join(' · ')).join(' / ') ??
        worksheetPractice.priority?.values.map(n => worksheetPractice.priority!.decimals ? decimal(n) : n).join(' · ') ?? '' }
  })
}
