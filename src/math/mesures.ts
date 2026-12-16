import { calcBound, noWorksheetValues, pickInRange, type NumberRange } from './difficulty'
import { createRng, int, pick, shuffle, type Rng } from './rng'
import { fmt as preciseMeasure } from './column-arith'
import type { Difficulty, Figure, FigureDims, MathItem } from './types'

const PI = 3.14
export const PERIMETER_FIGURES = 'perimetres-figures'
export const PERIMETER_MISSING = 'perimetres-cotes-manquants'
export const PERIMETER_CIRCLE = 'perimetres-cercle'
export const PERIMETER_CIRCLE_RADIUS = 'perimetres-cercle-manquant'
export const PERIMETER_DEFAULT_RANGE = { min: 1, max: 10, decimals: true, places: 1 } satisfies NumberRange
const namedPerimeterFigureLabels = {
  triangle: 'Triangle', trapeze: 'Trapèze', carre: 'Carré', rectangle: 'Rectangle',
  parallelogramme: 'Parallélogramme', losange: 'Losange',
} as const
export const PERIMETER_FIGURE_VARIANTS = { ...namedPerimeterFigureLabels, mixte: 'Mixte' }
export const PERIMETER_MISSING_VARIANTS = { ...namedPerimeterFigureLabels, polygone: 'Polygone', mixte: 'Mixte' }
export const PERIMETER_CIRCLE_VARIANTS = { perimetre: 'Périmètre', rayon: 'Rayon' }

export const legacyNamedPerimeterVariants = new Map(Object.keys(namedPerimeterFigureLabels).map(variant =>
  [`perimetres-${variant}`, variant]))
export const legacyMissingPerimeterVariants = new Map(Object.keys(namedPerimeterFigureLabels).map(variant =>
  [`perimetres-${variant}-manquant`, variant]))

function measureDimensions(difficulty: Difficulty, kind: 'perimeter' | 'area' | 'volume'): NumberRange {
  if (kind === 'perimeter') return PERIMETER_DEFAULT_RANGE
  const limit = calcBound(difficulty)
  const max = kind === 'area' ? Math.sqrt(limit / PI) : Math.cbrt(limit / (4 * PI / 3))
  return { min: 1, max: Math.floor(max), decimals: difficulty === 'avance', places: 1 }
}

export const PERI_QUAD_FIGURES: Figure[] = ['square', 'rectangle', 'parallelogram', 'rhombus', 'trapezoid']
export const AREA_QUAD_FIGURES: Figure[] = ['square', 'rectangle', 'parallelogram', 'rhombus', 'trapezoid']
export const VOLUME_QUAD_FIGURES: Figure[] = ['cube', 'cuboid']

export const QUAD_SHAPE_LABELS: Partial<Record<Figure, string>> = {
  square: 'Carré',
  rectangle: 'Rectangle',
  parallelogram: 'Parallélogramme',
  rhombus: 'Losange',
  trapezoid: 'Trapèze',
  cube: 'Cube',
  cuboid: 'Pavé',
}

function val(rng: Rng, difficulty: Difficulty, range?: NumberRange): number {
  if (range) {
    const n = pickInRange(rng, range)
    if (n > 0) return n
    return 10 ** -(range.decimals ? range.places ?? 1 : 0)
  }
  if (difficulty === 'facile') return int(rng, 1, 10)
  if (difficulty === 'moyen') return int(rng, 10, 1000)
  return int(rng, 10, 1000) / 10
}

function fmt(n: number): string {
  return String(Math.round(n * 1000) / 1000).replace('.', ',')
}

function round2(n: number): number {
  return Math.round(n * 100) / 100
}

function geo(partial: {
  prompt: string
  figure: Figure
  dims: FigureDims
  calc: string
  response: string
}): MathItem {
  return {
    layout: 'geo',
    prompt: partial.prompt,
    figure: partial.figure,
    dims: partial.dims,
    calcAnswer: partial.calc,
    responseAnswer: partial.response,
    answer: partial.response,
  }
}

function triangleSides(rng: Rng, difficulty: Difficulty, range?: NumberRange): [number, number, number] {
  for (let i = 0; i < 24; i++) {
    const sides = [val(rng, difficulty, range), val(rng, difficulty, range), val(rng, difficulty, range)].sort((a, b) => a - b)
    if (sides[0]! + sides[1]! > sides[2]!) return [sides[0]!, sides[1]!, sides[2]!]
  }
  if (range?.resultMax !== undefined) {
    const side = val(rng, difficulty, range)
    return [side, side, side]
  }
  return difficulty === 'facile' ? [3, 4, 5] : [30, 40, 50]
}

const perimeterTools = {
  square: { keys: ['side'], unknown: 'side', factor: 4 },
  rectangle: { keys: ['length', 'width'], unknown: 'width', factor: 2 },
  triangle: { keys: ['a', 'b', 'c'], unknown: 'c', factor: 1 },
  parallelogram: { keys: ['base', 'side'], unknown: 'side', factor: 2 },
  rhombus: { keys: ['side'], unknown: 'side', factor: 4 },
  trapezoid: { keys: ['top', 'bottom', 'a', 'b'], unknown: 'b', factor: 1 },
  circle: { keys: ['radius'], unknown: 'radius', factor: 2 },
} satisfies Partial<Record<Figure, { keys: (keyof FigureDims)[]; unknown: FigureDims['ask']; factor: number }>>

type PlanarMeasureFigure = keyof typeof perimeterTools
type PerimeterDimension = (typeof perimeterTools)[PlanarMeasureFigure]['keys'][number]
type PolygonSideKey = `polygonSide${number}`
type PerimeterKey = PerimeterDimension | 'perimeter' | 'perimeterPi'
type PerimeterValues = Partial<Record<PerimeterKey, number>> & { unit?: string }
type PolygonValues = Partial<Record<PolygonSideKey, number>>
const polygonSideKey = (index: number): PolygonSideKey => `polygonSide${index}`
const perimeterNames: Record<PerimeterKey, string> = {
  side: 'Côté', length: 'Longueur', width: 'Largeur', a: 'Côté A', b: 'Côté B', c: 'Côté C',
  base: 'Base', top: 'Base supérieure', bottom: 'Base inférieure', radius: 'Rayon',
  perimeter: 'Périmètre donné', perimeterPi: 'Valeur de π',
}

export function isPerimeterExercise(type: string): boolean {
  return /^perimetres-(?:carre|rectangle|triangle|parallelogramme|losange|trapeze|quadrilatere|cercle)(?:-manquant)?$/.test(type) ||
    type === 'perimetres-melange' || type === PERIMETER_FIGURES || type === PERIMETER_MISSING
}

export function isGroupedPerimeterExercise(type: string) {
  return type === PERIMETER_FIGURES || type === PERIMETER_MISSING || type === PERIMETER_CIRCLE
}

function planarMeasureFigure(item: MathItem): PlanarMeasureFigure | undefined {
  const figure = item.figure
  return item.layout === 'geo' && figure && Object.hasOwn(perimeterTools, figure) ? figure as PlanarMeasureFigure : undefined
}

function perimeterGiven(item: MathItem): number {
  const match = item.prompt?.match(/Le périmètre mesure ([0-9]+(?:[,.][0-9]+)?)/u)
  return item.dims?.perimeter ?? Number(match?.[1]?.replace(',', '.'))
}

export function perimeterInputs(item: MathItem): { key: PerimeterKey | PolygonSideKey; label: string; value: number }[] {
  if (item.dims?.polygon) {
    const { sides, missing } = item.dims.polygon
    return [
      ...(missing === undefined ? [] : [{ key: 'perimeter' as const, label: perimeterNames.perimeter, value: perimeterGiven(item) }]),
      ...sides.flatMap((value, i) => i === missing ? [] : [{ key: polygonSideKey(i), label: `Côté ${i + 1}`, value }]),
    ]
  }
  const figure = planarMeasureFigure(item)
  const dims = item.dims
  if (!figure || !dims) return []
  const keys: PerimeterKey[] = perimeterTools[figure].keys.filter((key) => key !== dims.ask)
  if (dims.ask) keys.unshift('perimeter')
  if (figure === 'circle') keys.push('perimeterPi')
  return keys.map((key) => ({
    key, label: perimeterNames[key],
    value: key === 'perimeter' ? perimeterGiven(item) : key === 'perimeterPi' ? dims.perimeterPi ?? PI : dims[key]!,
  }))
}

function perimeterItem(figure: PlanarMeasureFigure, dims: FigureDims, missing: boolean, given?: number): MathItem {
  const { keys, unknown, factor } = perimeterTools[figure]
  const pi = dims.perimeterPi ?? PI
  const unit = dims.unit ?? 'cm'
  const circle = figure === 'circle'
  const coefficient = factor * (circle ? pi : 1)
  const piLabel = String(pi).replace('.', ',')
  const known = keys.filter((key) => key !== unknown)
  const sum = (dimensions: PerimeterDimension[]) => dimensions.map((key) => fmt(dims[key]!)).join(' + ')
  const fixed = known.reduce((total, key) => total + (dims[key] ?? 0), 0)
  const size = given === undefined ? dims[unknown]! : given / coefficient - fixed
  const product = (fixed + size) * coefficient
  const total = given ?? (circle && missing ? product : round2(product))
  const totalLabel = circle && missing ? preciseMeasure(total) : fmt(total)
  const piText = circle ? ` Prenez π = ${piLabel}.` : ''
  const result = missing ? size : total
  const labeled: FigureDims = { ...dims, unit }
  if (figure === 'triangle') labeled.triangleKind = 'scalene'
  let calculation: string
  let prompt: string
  if (missing) {
    delete labeled[unknown]
    labeled.ask = unknown
    const base = coefficient === 1 ? totalLabel : `${totalLabel} ÷ ${circle ? `(2 × ${piLabel})` : factor}`
    calculation = [base, ...known.map((key) => fmt(dims[key]!))].join(' − ')
    const directive = figure === 'rectangle' ? `La longueur mesure ${fmt(dims.length!)} ${unit}. Calculez la largeur.`
      : figure === 'parallelogram' ? `La base mesure ${fmt(dims.base!)} ${unit}. Calculez l’autre côté.`
      : circle ? 'Calculez le rayon.'
      : known.length ? 'Calculez le côté marqué ?.'
      : 'Calculez le côté.'
    prompt = `Le périmètre mesure ${totalLabel} ${unit}. ${directive}${piText}`
  } else {
    const parts = sum(keys)
    calculation = circle ? `2 × ${piLabel} × ${parts}`
      : factor === 1 ? parts : `${factor} × ${keys.length > 1 ? `(${parts})` : parts}`
    prompt = `Calculez le périmètre.${piText}`
  }
  return geo({ prompt, figure, dims: labeled, calc: calculation, response: `${fmt(result)} ${unit}` })
}

function validTrapezoidSides(top: number, bottom: number, left: number, right: number) {
  const difference = Math.abs(top - bottom)
  return difference < left + right && (difference > Math.abs(left - right) + 1e-9 ||
    difference < 1e-9 && Math.abs(left - right) < 1e-9)
}

export function editPerimeter(item: MathItem, values: PerimeterValues & PolygonValues): MathItem | undefined {
  const polygon = item.dims?.polygon
  if (polygon) {
    const sides = polygon.sides.map((side, i) => values[polygonSideKey(i)] ?? side)
    if (polygon.missing !== undefined) {
      const known = sides.reduce((sum, side, i) => i === polygon.missing ? sum : sum + side, 0)
      sides[polygon.missing] = Math.round(((values.perimeter ?? perimeterGiven(item)) - known) * 1000) / 1000
    }
    if (!validPolygonSides(sides)) return undefined
    return { ...item, ...polygonPerimeterItem(polygon.vertices, sides, values.unit ?? item.dims?.unit, polygon.missing) }
  }
  const figure = planarMeasureFigure(item)
  if (!figure || !item.dims) return undefined
  const { keys, unknown, factor } = perimeterTools[figure]
  const missing = Boolean(item.dims.ask)
  const dims = { ...item.dims, ...values }
  const given = missing ? values.perimeter ?? perimeterGiven(item) : undefined
  if (Object.keys(values).length === 1 && values.unit !== undefined) {
    return { ...item, ...perimeterItem(figure, dims, missing, given) }
  }
  const pi = dims.perimeterPi ?? PI
  if (figure === 'circle' && !(pi >= 3 && pi <= 4)) return undefined
  const fixed = keys.filter((key) => key !== unknown).reduce((total, key) => total + (dims[key] ?? 0), 0)
  const dimensions = keys.map((key) => key === unknown && given !== undefined
    ? given / (factor * (figure === 'circle' ? pi : 1)) - fixed : dims[key]!)
  if (dimensions.some((value) => !Number.isFinite(value) || round2(value) <= 0)) return undefined
  if (figure === 'triangle' && Math.max(...dimensions) * 2 >= dimensions.reduce((sum, value) => sum + value, 0)) return undefined
  if (figure === 'trapezoid') {
    const [top, bottom, left, right] = dimensions as [number, number, number, number]
    if (!validTrapezoidSides(top, bottom, left, right)) return undefined
  }
  return { ...item, ...perimeterItem(figure, dims, missing, given) }
}

function periSquare(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return perimeterItem('square', { side: val(rng, difficulty, range) }, missing)
}

function periRectangle(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  const length = val(rng, difficulty, range)
  let width = val(rng, difficulty, range)
  if (width === length && !range) width = round2(width + (difficulty === 'avance' ? 0.5 : 1))
  return perimeterItem('rectangle', { length, width }, missing)
}

function periTriangle(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  const [a, b, c] = triangleSides(rng, difficulty, range)
  return perimeterItem('triangle', { a, b, c }, missing)
}

function periParallelogram(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  const base = val(rng, difficulty, range)
  const side = val(rng, difficulty, range)
  return perimeterItem('parallelogram', { base, side }, missing)
}

function periRhombus(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return perimeterItem('rhombus', { side: val(rng, difficulty, range) }, missing)
}

function periTrapezoid(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  for (let attempt = 0; attempt < 32; attempt++) {
    const top = val(rng, difficulty, range), bottom = val(rng, difficulty, range)
    const a = val(rng, difficulty, range), b = val(rng, difficulty, range)
    if (top !== bottom && validTrapezoidSides(top, bottom, a, b)) {
      return perimeterItem('trapezoid', { top, bottom, a, b }, missing)
    }
  }
  const factor = 10 ** (range?.decimals ? range.places ?? 1 : 0)
  const smallest = Math.max(1, Math.ceil((range?.min ?? 1) * factor - 1e-9))
  if (Math.floor((range?.max ?? 100) * factor + 1e-9) <= smallest) return noWorksheetValues()
  return perimeterItem('trapezoid', { top: smallest / factor, bottom: (smallest + 1) / factor,
    a: (smallest + 1) / factor, b: (smallest + 1) / factor }, missing)
}

function periCircle(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return perimeterItem('circle', { radius: val(rng, difficulty, range) }, missing)
}

const perimeterPolygonBank = Array.from({ length: 100 }, (_, index) => {
  const rng = createRng((index + 1) * 7919)
  const count = 5 + index % 4
  const step = 2 * Math.PI / count
  const start = 2 * Math.PI * rng()
  while (true) {
    // Des sommets rangés autour du centre donnent un contour fermé sans croisement.
    const vertices = Array.from({ length: count }, (_, i): [number, number] => {
      const angle = start + step * (i + (rng() - .5) * .24)
      const radius = .64 + rng() * .36
      return [Math.cos(angle) * radius, Math.sin(angle) * radius]
    })
    if (vertices.every(([x, y], i) => {
      const [a, b] = vertices[(i + count - 1) % count]!
      const [c, d] = vertices[(i + 1) % count]!
      const turn = Math.abs((x - a) * (d - y) - (y - b) * (c - x))
      return turn > .17 * Math.hypot(x - a, y - b) * Math.hypot(c - x, d - y)
    })) return vertices
  }
})

function validPolygonSides(sides: number[]) {
  return sides.every(side => Number.isFinite(side) && side >= .001) &&
    2 * Math.max(...sides) < sides.reduce((sum, side) => sum + side, 0) - 1e-9
}

function polygonPerimeterItem(vertices: [number, number][], sides: number[], unit = 'cm', missing?: number): MathItem {
  const total = fmt(sides.reduce((sum, side) => sum + side, 0))
  const visible = sides.filter((_, index) => index !== missing).map(fmt).join(' + ')
  return geo({ prompt: missing === undefined ? 'Calculez le périmètre.' : `Le périmètre mesure ${total} ${unit}. Calculez le côté marqué ?.`,
    figure: 'polygon', dims: { polygon: { vertices, sides, missing }, unit, perimeter: missing === undefined ? undefined : Number(total.replace(',', '.')) },
    calc: missing === undefined ? visible : `${total} − (${visible})`,
    response: `${missing === undefined ? total : fmt(sides[missing]!)} ${unit}` })
}

function drawPerimeterPolygon(vertices: [number, number][], dimensions: NumberRange, rng: Rng, difficulty: Difficulty, missing = false) {
  const count = vertices.length
  const sides = Array.from({ length: count }, () => val(rng, difficulty, dimensions))
  if (rng() < .6) {
    const first = int(rng, 0, count - 1)
    sides[(first + int(rng, 2, count - 2)) % count] = sides[first]!
  }
  return polygonPerimeterItem(vertices, validPolygonSides(sides) ? sides : sides.fill(Math.min(...sides)),
    undefined, missing ? int(rng, 0, count - 1) : undefined)
}

const areaTools = {
  square: { keys: ['side'], unknown: 'side' },
  rectangle: { keys: ['length', 'width'], unknown: 'width' },
  triangle: { keys: ['base', 'height'], unknown: 'height' },
  parallelogram: { keys: ['base', 'height'], unknown: 'height' },
  rhombus: { keys: ['side', 'height'], unknown: 'height' },
  trapezoid: { keys: ['top', 'bottom', 'height'], unknown: 'height' },
  circle: { keys: ['radius'], unknown: 'radius' },
} satisfies Record<PlanarMeasureFigure, { keys: (keyof FigureDims)[]; unknown: FigureDims['ask'] }>

type AreaKey = (typeof areaTools)[PlanarMeasureFigure]['keys'][number] | 'area' | 'areaPi'
type AreaValues = Partial<Record<AreaKey, number>> & { unit?: string }
export type FigureMeasureValues = PerimeterValues & AreaValues & VolumeValues & PolygonValues

const areaNames: Record<AreaKey, string> = {
  side: 'Côté', length: 'Longueur', width: 'Largeur', base: 'Base', height: 'Hauteur',
  radius: 'Rayon', top: 'Base supérieure', bottom: 'Base inférieure', area: 'Aire donnée', areaPi: 'Valeur de π',
}

export function isAreaExercise(type: string): boolean {
  return /^aires-(?:carre|rectangle|triangle|parallelogramme|losange|trapeze|quadrilatere|disque)(?:-manquant)?$/.test(type) ||
    type === 'aires-melange'
}

function areaGiven(item: MathItem): number {
  const match = item.prompt?.match(/L’aire mesure ([0-9]+(?:[,.][0-9]+)?)/u)
  return item.dims?.area ?? Number(match?.[1]?.replace(',', '.'))
}

export function areaInputs(item: MathItem): { key: AreaKey; label: string; value: number }[] {
  const figure = planarMeasureFigure(item)
  const dims = item.dims
  if (!figure || !dims) return []
  const keys: AreaKey[] = areaTools[figure].keys.filter((key) => key !== dims.ask)
  if (dims.ask) keys.unshift('area')
  if (figure === 'circle') keys.push('areaPi')
  return keys.map((key) => ({
    key, label: areaNames[key],
    value: key === 'area' ? areaGiven(item) : key === 'areaPi' ? dims.areaPi ?? PI : dims[key]!,
  }))
}

function areaTerms(figure: PlanarMeasureFigure, dims: FigureDims) {
  if (figure === 'square') return { base: 1, text: '', divisor: 1 }
  if (figure === 'circle') {
    const pi = dims.areaPi ?? PI
    return { base: pi, text: String(pi).replace('.', ','), divisor: 1 }
  }
  if (figure === 'trapezoid') {
    return { base: dims.top! + dims.bottom!, text: `(${fmt(dims.top!)} + ${fmt(dims.bottom!)})`, divisor: 2 }
  }
  const first = areaTools[figure].keys[0]!
  return { base: dims[first]!, text: fmt(dims[first]!), divisor: figure === 'triangle' ? 2 : 1 }
}

function areaSize(figure: PlanarMeasureFigure, dims: FigureDims, given?: number): number {
  if (given === undefined) return dims[areaTools[figure].unknown]!
  const { base, divisor } = areaTerms(figure, dims)
  const size = given * divisor / base
  return figure === 'square' || figure === 'circle' ? Math.sqrt(size) : size
}

function areaItem(figure: PlanarMeasureFigure, dims: FigureDims, missing: boolean, given?: number): MathItem {
  const { unknown } = areaTools[figure]
  const unit = dims.unit ?? 'cm'
  const { base, text, divisor } = areaTerms(figure, dims)
  const size = areaSize(figure, dims, given)
  const square = figure === 'square'
  const circle = figure === 'circle'
  const total = given ?? round2((square || circle ? base * size * size : base * size) / divisor)
  const piText = circle ? ` Prenez π = ${text}.` : ''
  const labeled: FigureDims = { ...dims, unit }
  if (figure === 'triangle') labeled.triangleKind = 'scalene'
  let calculation: string
  let prompt: string
  if (missing) {
    delete labeled[unknown]
    labeled.ask = unknown
    calculation = square ? `√${fmt(total)}`
      : circle ? `√(${fmt(total)} ÷ ${text})`
      : divisor === 2 ? `(${fmt(total)} × 2) ÷ ${text}` : `${fmt(total)} ÷ ${text}`
    const directive = square ? 'Calculez le côté.'
      : circle ? 'Calculez le rayon.'
      : figure === 'rectangle' ? `La longueur mesure ${text} ${unit}. Calculez la largeur.`
      : figure === 'rhombus' ? `Le côté mesure ${text} ${unit}. Calculez la hauteur.`
      : figure === 'trapezoid' ? `Les bases mesurent ${fmt(dims.top!)} ${unit} et ${fmt(dims.bottom!)} ${unit}. Calculez la hauteur.`
      : `La base mesure ${text} ${unit}. Calculez la hauteur.`
    prompt = `L’aire mesure ${fmt(total)} ${unit}². ${directive}${piText}`
  } else {
    const product = `${text} × ${fmt(size)}`
    calculation = square ? `${fmt(size)} × ${fmt(size)}`
      : circle ? `${product}²`
      : figure === 'triangle' ? `(${product}) ÷ 2`
      : divisor === 2 ? `${product} ÷ 2` : product
    prompt = `Calculez l’aire.${piText}`
  }
  return geo({ prompt, figure, dims: labeled, calc: calculation, response: missing ? `${fmt(size)} ${unit}` : `${fmt(total)} ${unit}²` })
}

export function editArea(item: MathItem, values: AreaValues): MathItem | undefined {
  const figure = planarMeasureFigure(item)
  if (!figure || !item.dims) return undefined
  const missing = Boolean(item.dims.ask)
  const dims = { ...item.dims, ...values }
  const given = missing ? values.area ?? areaGiven(item) : undefined
  if (Object.keys(values).length === 1 && values.unit !== undefined) {
    return { ...item, ...areaItem(figure, dims, missing, given) }
  }
  const pi = dims.areaPi ?? PI
  const { unknown, keys } = areaTools[figure]
  const size = areaSize(figure, dims, given)
  const dimensions = keys.map((key) => key === unknown ? size : dims[key]!)
  if (figure === 'circle' && !(pi >= 3 && pi <= 4)) return undefined
  if (dimensions.some((value) => !Number.isFinite(value) || round2(value) <= 0)) return undefined
  if (figure === 'rhombus' && size > dims.side!) return undefined
  return { ...item, ...areaItem(figure, dims, missing, given) }
}

function areaSquare(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return areaItem('square', { side: val(rng, difficulty, range) }, missing)
}

function areaRectangle(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return areaItem('rectangle', { length: val(rng, difficulty, range), width: val(rng, difficulty, range) }, missing)
}

function areaTriangle(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return areaItem('triangle', { base: val(rng, difficulty, range), height: val(rng, difficulty, range) }, missing)
}

function areaParallelogram(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return areaItem('parallelogram', { base: val(rng, difficulty, range), height: val(rng, difficulty, range) }, missing)
}

function areaRhombus(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  const side = val(rng, difficulty, range)
  const height = val(rng, difficulty, range?.resultMax === undefined ? range : { ...range, max: side })
  return areaItem('rhombus', { side, height }, missing)
}

function areaTrapezoid(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return areaItem('trapezoid', {
    top: val(rng, difficulty, range), bottom: val(rng, difficulty, range), height: val(rng, difficulty, range),
  }, missing)
}

function areaDisk(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return areaItem('circle', { radius: val(rng, difficulty, range) }, missing)
}

const volumeTools = {
  cube: { keys: ['side'], unknown: 'side' },
  cuboid: { keys: ['length', 'width', 'height'], unknown: 'height' },
  cylinder: { keys: ['radius', 'height'], unknown: 'height' },
  cone: { keys: ['radius', 'height'], unknown: 'height' },
  sphere: { keys: ['radius'], unknown: 'radius' },
} satisfies Partial<Record<Figure, { keys: (keyof FigureDims)[]; unknown: FigureDims['ask'] }>>

type VolumeFigure = keyof typeof volumeTools
type VolumeKey = (typeof volumeTools)[VolumeFigure]['keys'][number] | 'volume' | 'volumePi'
type VolumeValues = Partial<Record<VolumeKey, number>> & { unit?: string }

const volumeNames: Record<VolumeKey, string> = {
  side: 'Arête', length: 'Longueur', width: 'Largeur', height: 'Hauteur',
  radius: 'Rayon', volume: 'Volume donné', volumePi: 'Valeur de π',
}

export function isVolumeExercise(type: string): boolean {
  return /^volumes-(?:cube|pave|quadrilatere|cylindre|cone)(?:-manquant)?$/.test(type) ||
    type === 'volumes-sphere' || type === 'volumes-melange'
}

function volumeFigure(item: MathItem): VolumeFigure | undefined {
  const figure = item.figure
  return item.layout === 'geo' && figure && Object.hasOwn(volumeTools, figure) ? figure as VolumeFigure : undefined
}

function volumeGiven(item: MathItem): number {
  const match = item.prompt?.match(/Le volume mesure ([0-9]+(?:[,.][0-9]+)?)/u)
  return item.dims?.volume ?? Number(match?.[1]?.replace(',', '.'))
}

function volumeUsesPi(figure: VolumeFigure): boolean {
  return figure === 'cylinder' || figure === 'cone' || figure === 'sphere'
}

export function volumeInputs(item: MathItem): { key: VolumeKey; label: string; value: number }[] {
  const figure = volumeFigure(item)
  const dims = item.dims
  if (!figure || !dims) return []
  const keys: VolumeKey[] = volumeTools[figure].keys.filter((key) => key !== dims.ask)
  if (dims.ask) keys.unshift('volume')
  if (volumeUsesPi(figure)) keys.push('volumePi')
  return keys.map((key) => ({
    key, label: volumeNames[key],
    value: key === 'volume' ? volumeGiven(item) : key === 'volumePi' ? dims.volumePi ?? PI : dims[key]!,
  }))
}

function volumeBase(figure: VolumeFigure, dims: FigureDims): number {
  if (figure === 'cuboid') return dims.length! * dims.width!
  const pi = dims.volumePi ?? PI
  if (figure === 'sphere') return (4 / 3) * pi
  if (figure === 'cylinder' || figure === 'cone') return pi * dims.radius! * dims.radius!
  return 1
}

function volumeSize(figure: VolumeFigure, dims: FigureDims, given?: number): number {
  if (given === undefined) return dims[volumeTools[figure].unknown]!
  if (figure === 'cube') return Math.cbrt(given)
  return given * (figure === 'cone' ? 3 : 1) / volumeBase(figure, dims)
}

function volumeItem(figure: VolumeFigure, dims: FigureDims, missing: boolean, given?: number): MathItem {
  const { unknown } = volumeTools[figure]
  const unit = dims.unit ?? 'cm'
  const base = volumeBase(figure, dims)
  const size = volumeSize(figure, dims, given)
  const cube = figure === 'cube'
  const cone = figure === 'cone'
  const cuboid = figure === 'cuboid'
  const sphere = figure === 'sphere'
  const total = given ?? round2(cube || sphere ? base * size * size * size : base * size / (cone ? 3 : 1))
  const piLabel = String(dims.volumePi ?? PI).replace('.', ',')
  const piText = volumeUsesPi(figure) ? ` Prenez π = ${piLabel}.` : ''
  const baseLine = cube || sphere ? '' : cuboid ? `${fmt(dims.length!)} × ${fmt(dims.width!)}`
    : `${piLabel} × ${fmt(dims.radius!)}²`
  const labeled: FigureDims = { ...dims, unit }
  let calculation: string
  let prompt: string
  if (missing) {
    delete labeled[unknown]
    labeled.ask = unknown
    const start = cone ? `(${fmt(total)} × 3)` : fmt(total)
    calculation = cube ? `∛${fmt(total)}` : `${start} ÷ (${baseLine})`
    const directive = cube ? 'Calculez l’arête.'
      : cuboid ? `La longueur mesure ${fmt(dims.length!)} ${unit} et la largeur ${fmt(dims.width!)} ${unit}. Calculez la hauteur.`
      : `Le rayon mesure ${fmt(dims.radius!)} ${unit}. Calculez la hauteur.`
    prompt = `Le volume mesure ${fmt(total)} ${unit}³. ${directive}${piText}`
  } else {
    const product = `${baseLine} × ${fmt(size)}`
    calculation = cube ? `${fmt(size)}³`
      : sphere ? `(4 ÷ 3) × ${piLabel} × ${fmt(size)}³`
      : cone ? `(${product}) ÷ 3` : product
    prompt = `Calculez le volume.${piText}`
  }
  return geo({ prompt, figure, dims: labeled, calc: calculation, response: missing ? `${fmt(size)} ${unit}` : `${fmt(total)} ${unit}³` })
}

export function editVolume(item: MathItem, values: VolumeValues): MathItem | undefined {
  const figure = volumeFigure(item)
  if (!figure || !item.dims) return undefined
  const missing = Boolean(item.dims.ask) && figure !== 'sphere'
  const dims = { ...item.dims, ...values }
  const given = missing ? values.volume ?? volumeGiven(item) : undefined
  const pi = dims.volumePi ?? PI
  const { unknown, keys } = volumeTools[figure]
  const size = volumeSize(figure, dims, given)
  const dimensions = keys.map((key) => key === unknown ? size : dims[key]!)
  if (volumeUsesPi(figure) && !(pi >= 3 && pi <= 4)) return undefined
  if (dimensions.some((value) => !Number.isFinite(value) || round2(value) <= 0)) return undefined
  return { ...item, ...volumeItem(figure, dims, missing, given) }
}

function volCube(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return volumeItem('cube', { side: val(rng, difficulty, range) }, missing)
}

function volCuboid(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return volumeItem('cuboid', {
    length: val(rng, difficulty, range), width: val(rng, difficulty, range), height: val(rng, difficulty, range),
  }, missing)
}

function volCylinder(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return volumeItem('cylinder', { radius: val(rng, difficulty, range), height: val(rng, difficulty, range) }, missing)
}

function volCone(rng: Rng, difficulty: Difficulty, missing: boolean, range?: NumberRange): MathItem {
  return volumeItem('cone', { radius: val(rng, difficulty, range), height: val(rng, difficulty, range) }, missing)
}

function volSphere(rng: Rng, difficulty: Difficulty, range?: NumberRange): MathItem {
  return volumeItem('sphere', { radius: val(rng, difficulty, range) }, false)
}

const perimeterGenerators: Record<PlanarMeasureFigure, MeasureFn> = {
  square: periSquare, rectangle: periRectangle, triangle: periTriangle, parallelogram: periParallelogram,
  rhombus: periRhombus, trapezoid: periTrapezoid, circle: periCircle,
}

const areaGenerators: Record<PlanarMeasureFigure, MeasureFn> = {
  square: areaSquare, rectangle: areaRectangle, triangle: areaTriangle, parallelogram: areaParallelogram,
  rhombus: areaRhombus, trapezoid: areaTrapezoid, circle: areaDisk,
}

type MeasureFn = (rng: Rng, d: Difficulty, missing: boolean, range?: NumberRange) => MathItem

export function perimeterChoices(type: string): { figure: Figure; label: string }[] {
  const figures = type === 'perimetres-melange' ? Object.keys(perimeterGenerators) as PlanarMeasureFigure[]
    : type === PERIMETER_FIGURES ? ['triangle', ...PERI_QUAD_FIGURES] as Figure[]
      : type === PERIMETER_MISSING ? ['triangle', ...PERI_QUAD_FIGURES, 'polygon'] as Figure[]
    : type.startsWith('perimetres-quadrilatere') ? PERI_QUAD_FIGURES : []
  return figures.map(figure => ({ figure, label: QUAD_SHAPE_LABELS[figure] ??
    (figure === 'triangle' ? 'Triangle' : figure === 'polygon' ? 'Polygone' : 'Cercle') }))
}

export function withPerimeterFigure(item: MathItem, figure: Figure, rng: Rng, difficulty: Difficulty): MathItem {
  if (figure === item.figure) return item
  const missing = Boolean(item.dims?.ask || item.dims?.polygon?.missing !== undefined)
  if (figure === 'polygon') {
    const polygon = drawPerimeterPolygon(pick(rng, perimeterPolygonBank), PERIMETER_DEFAULT_RANGE, rng, difficulty, missing)
    return { ...item, ...(editPerimeter(polygon, { unit: item.dims?.unit ?? 'cm' }) ?? polygon) }
  }
  if (!Object.hasOwn(perimeterGenerators, figure)) return item
  const next = perimeterGenerators[figure as PlanarMeasureFigure](rng, difficulty, missing, PERIMETER_DEFAULT_RANGE)
  return { ...item, ...(editPerimeter(next, { unit: item.dims?.unit ?? 'cm' }) ?? next) }
}

export function areaChoices(type: string): { figure: Figure; label: string }[] {
  const figures = type === 'aires-melange' ? Object.keys(areaGenerators) as PlanarMeasureFigure[]
    : type.startsWith('aires-quadrilatere') ? AREA_QUAD_FIGURES : []
  return figures.map((figure) => ({ figure, label: QUAD_SHAPE_LABELS[figure] ?? (figure === 'triangle' ? 'Triangle' : 'Disque') }))
}

export function withAreaFigure(item: MathItem, figure: Figure, rng: Rng, difficulty: Difficulty): MathItem {
  if (!Object.hasOwn(areaGenerators, figure) || figure === item.figure) return item
  const next = areaGenerators[figure as PlanarMeasureFigure](rng, difficulty, Boolean(item.dims?.ask), measureDimensions(difficulty, 'area'))
  return { ...item, ...(editArea(next, { unit: item.dims?.unit ?? 'cm' }) ?? next) }
}

const volumeGenerators: Record<VolumeFigure, MeasureFn> = {
  cube: volCube, cuboid: volCuboid, cylinder: volCylinder, cone: volCone,
  sphere: (rng, difficulty, _missing, range) => volSphere(rng, difficulty, range),
}

export function volumeChoices(type: string): { figure: Figure; label: string }[] {
  if (type.startsWith('volumes-quadrilatere')) {
    return VOLUME_QUAD_FIGURES.map((figure) => ({ figure, label: QUAD_SHAPE_LABELS[figure]! }))
  }
  if (type !== 'volumes-melange') return []
  return [
    { figure: 'cube', label: 'Cube' },
    { figure: 'cuboid', label: 'Pavé' },
    { figure: 'cylinder', label: 'Cylindre' },
    { figure: 'cone', label: 'Cône' },
    { figure: 'sphere', label: 'Sphère' },
  ]
}

export function withVolumeFigure(item: MathItem, figure: Figure, rng: Rng, difficulty: Difficulty): MathItem {
  if (!Object.hasOwn(volumeGenerators, figure) || figure === item.figure) return item
  const next = volumeGenerators[figure as VolumeFigure](rng, difficulty, Boolean(item.dims?.ask), measureDimensions(difficulty, 'volume'))
  return { ...item, ...(editVolume(next, { unit: item.dims?.unit ?? 'cm' }) ?? next) }
}

function allowedFigures(all: Figure[], chosen?: Figure[]): Figure[] {
  if (!chosen?.length) return all
  const keep = chosen.filter((figure) => all.includes(figure))
  return keep.length ? keep : all
}

const measureFigures: Readonly<Record<string, Figure>> = {
  carre: 'square', rectangle: 'rectangle', triangle: 'triangle', parallelogramme: 'parallelogram',
  losange: 'rhombus', trapeze: 'trapezoid', cercle: 'circle', disque: 'circle',
  cube: 'cube', pave: 'cuboid', cylindre: 'cylinder', cone: 'cone', sphere: 'sphere',
}

const measureFactors = {
  perimeter: { square: 4, rectangle: 4, triangle: 3, parallelogram: 4, rhombus: 4, trapezoid: 4, circle: 2 * PI },
  area: { square: 1, rectangle: 1, triangle: 0.5, parallelogram: 1, rhombus: 1, trapezoid: 1, circle: PI },
  volume: { cube: 1, cuboid: 1, cylinder: PI, cone: PI / 3, sphere: 4 * PI / 3 },
} satisfies Record<string, Partial<Record<Figure, number>>>

function boundedDimensions(kind: keyof typeof measureFactors, figure: Figure, range: NumberRange): NumberRange | undefined {
  const power = kind === 'area' ? 2 : kind === 'volume' ? 3 : 1
  const factors: Partial<Record<Figure, number>> = measureFactors[kind]
  return boundedMeasureRange(range, factors[figure]!, power)
}

function boundedMeasureRange(range: NumberRange, factor: number, power = 1, precision = 100): NumberRange | undefined {
  if (range.resultMax === undefined) return range
  const scale = 10 ** (range.decimals ? range.places ?? 1 : 0)
  const resultMax = Math.floor(range.resultMax * precision + 1e-9) / precision
  const max = Math.min(range.max, (resultMax / factor) ** (1 / power))
  const min = Math.max(1 / scale, range.min)
  if (Math.ceil(min * scale - 1e-9) > Math.floor(max * scale + 1e-9)) return undefined
  return { ...range, min, max }
}

export function perimeterFigureItems(
  rng: Rng, count: number, difficulty: Difficulty, variant?: string, range: NumberRange = PERIMETER_DEFAULT_RANGE, missing = false,
): MathItem[] {
  const names = variant === 'mixte' || (!missing && variant === 'polygone') ? Object.keys(namedPerimeterFigureLabels)
    : variant === 'polygone' ? []
      : [variant && Object.hasOwn(namedPerimeterFigureLabels, variant) ? variant : 'triangle']
  const generators = names.flatMap(name => {
    const figure = measureFigures[name] as PlanarMeasureFigure
    const dimensions = boundedDimensions('perimeter', figure, range)
    return dimensions ? [() => perimeterGenerators[figure](rng, difficulty, missing, dimensions)] : []
  })
  if (missing && (variant === 'polygone' || variant === 'mixte')) {
    const templates = shuffle(rng, perimeterPolygonBank.flatMap(vertices => {
      const dimensions = boundedMeasureRange(range, vertices.length, 1, 1000)
      return dimensions ? [{ vertices, dimensions }] : []
    }))
    if (templates.length) {
      let index = 0
      generators.push(() => {
        const { vertices, dimensions } = templates[index++ % templates.length]!
        return drawPerimeterPolygon(vertices, dimensions, rng, difficulty, missing)
      })
    }
  }
  const pool = generators.length ? shuffle(rng, generators) : [noWorksheetValues]
  return Array.from({ length: count }, (_, index) => pool[index % pool.length]!())
}

export function perimeterWorksheetItem(item: MathItem): MathItem {
  const prompt = item.prompt?.replace(/(?:^| )Calculez (?:le périmètre|le côté marqué \?|le côté|le rayon|la largeur|l’autre côté)\.(?: Prenez π = [\d,]+\.)?$/u, '')
  return { ...item, hideItemNumber: true, prompt }
}

export function tryGenerateMesure(
  typeId: string, rng: Rng, difficulty: Difficulty, range?: NumberRange, shapes?: Figure[],
): MathItem | null {
  const [family, name, part] = typeId.split('-')
  if (family !== 'perimetres' && family !== 'aires' && family !== 'volumes') return null
  const kind = family === 'perimetres' ? 'perimeter' : family === 'aires' ? 'area' : 'volume'
  const table: Partial<Record<Figure, MeasureFn>> =
    kind === 'perimeter' ? perimeterGenerators : kind === 'area' ? areaGenerators : volumeGenerators
  const quad = kind === 'perimeter' ? PERI_QUAD_FIGURES : kind === 'area' ? AREA_QUAD_FIGURES : VOLUME_QUAD_FIGURES
  const mixture = name === 'melange'
  const figure = name && measureFigures[name]
  const figures = mixture ? Object.keys(table) as Figure[]
    : name === 'quadrilatere' ? allowedFigures(quad, shapes) : figure ? [figure] : []
  const options = figures.flatMap(shape => {
    const make = table[shape]
    return make ? [{ shape, make, dimensions: boundedDimensions(kind, shape, range ?? measureDimensions(difficulty, kind)) }] : []
  })
  if (!options.length) return null
  const available = options.filter(option => option.dimensions)
  if (!available.length) return noWorksheetValues()
  const choice = available.length === 1 ? available[0]! : pick(rng, available)
  return choice.make(rng, difficulty, part === 'manquant' || (mixture && rng() < 0.45), choice.dimensions)
}
