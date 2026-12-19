import { noWorksheetValues, type NumberRange } from './difficulty'
import { geometryProblemAreaSceneCount, geometryProblemSituations } from './geometry-problem-situations'
import { int, shuffle, type Rng } from './rng'
import type { ProblemNumber } from './fixed-problem-values'
import type { ExerciseType, MathItem } from './types'
import { volumeVariants, type Solid } from './volume-story-situations'
import { VOLUME_STORIES, drawVolumeStory, volumeStoryCatalogue, volumeStoryNumberSource, type VolumePlan } from './volume-story-problems'

export const PERIMETER_STORIES = 'perimetres-problemes'
export const AREA_STORIES = 'aires-problemes'
const STORIES_PER_VARIANT = geometryProblemSituations.length
const WORDING_REVISION = 7
const PI = 3.14
const commonShapes = {
  carre: 'Carré', rectangle: 'Rectangle', triangle: 'Triangle', parallelogramme: 'Parallélogramme',
  losange: 'Losange', trapeze: 'Trapèze', disque: 'Disque', 'demi-disque': 'Demi-disque',
} as const
const areaVariants = { ...commonShapes, combine: 'Formes combinées' } as const
const perimeterVariants = { ...commonShapes, disque: 'Cercle', polygone: 'Polygone', combine: 'Formes combinées' } as const
const variantLabels = { [PERIMETER_STORIES]: perimeterVariants, [AREA_STORIES]: areaVariants, [VOLUME_STORIES]: volumeVariants }

type StoryType = keyof typeof variantLabels
type PlaneType = Exclude<StoryType, typeof VOLUME_STORIES>
type StoryVariant = keyof typeof perimeterVariants
type SimpleShape = Exclude<StoryVariant, 'combine'>
type Point = readonly [number, number]
type Dimension = { along: [Point, Point]; text: string; corrected?: string; offset?: number; at?: number; guide?: boolean }
export type StoryShape = { points: Point[]; hole?: boolean } | { center: Point; radius: number; half?: boolean | 'right'; hole?: boolean }
export type StoryMeasure = { from: Point; to: Point; text: string; corrected?: string; guide?: boolean }
export type StorySketch = {
  shapes: StoryShape[]
  guides?: [Point, Point][]
  labels?: { at: Point; text: string; preferred?: Point }[]
  dimensions?: Dimension[]
  measurements?: StoryMeasure[]
  seams?: [Point, Point][]
}
type Unit = 'm' | 'cm'
type Fact = readonly [name: string, value: number]
type Inverse = { index: number; expression: string }
type Measurement = { facts: Fact[]; value: number; expression: string; inverse?: Inverse }
type Case = { plan: StorySketch; perimeter: Measurement; area: Measurement }
type Answer = { question: string; calcAnswer: string; responseAnswer: string; answer: string }
type StoryContent = { plan: StorySketch; facts: string[]; parts: Answer[] }
type StoryMeasurements = { size?: number; length?: number; shared?: number; cutDepth?: number }
export type GeometryStoryProblem = {
  wordingRevision?: number
  title: string
  falc: string[]
  a2: string
  illustration: string
  parts: Answer[]
} & (
  | { source: { type: PlaneType; variant: StoryVariant; index: number }; plan: StorySketch }
  | { source: { type: typeof VOLUME_STORIES; variant: Solid; index: number }; volumePlan: VolumePlan }
)

export function isGeometryStoryProblem(type: string): type is StoryType {
  return Object.hasOwn(variantLabels, type)
}

export function geometryStoryVariants(type: string): Readonly<Partial<Record<StoryVariant | Solid | 'mixte', string>>> | undefined {
  if (isGeometryStoryProblem(type)) return { mixte: 'Toutes les variantes · aléatoire', ...variantLabels[type] }
}

function variantsFor(type: PlaneType): StoryVariant[] {
  return Object.keys(variantLabels[type]) as StoryVariant[]
}

function storyId(type: StoryType, variant: StoryVariant, index: number) {
  return `${type}-${variant}-${index + 1}`
}

function catalogue(type: StoryType, variant?: string) {
  if (type === VOLUME_STORIES) return variant && Object.hasOwn(volumeVariants, variant)
    ? volumeStoryCatalogue.filter(entry => entry.key === variant) : volumeStoryCatalogue
  return variantsFor(type).filter(key => !variant || variant === 'mixte' || !Object.hasOwn(variantLabels[type], variant) || key === variant)
    .flatMap(key => geometryProblemSituations.map(([title], index) => ({ id: storyId(type, key, index), key, title, index })))
}

export function geometryStoryOptions(type: string, variant?: string) {
  if (!isGeometryStoryProblem(type)) return
  const mix = !variant || variant === 'mixte'
  const labels: Partial<Record<StoryVariant | Solid, string>> = variantLabels[type]
  return catalogue(type, variant).map(({ id, key, title }) => ({ id, label: mix ? `${title} · ${labels[key]}` : title }))
}

export function geometryStoryQuestionLimit(type: string, variant?: string, selection?: string) {
  if (!isGeometryStoryProblem(type)) return
  if (selection && catalogue(type, variant).some(({ id }) => id === selection)) return 1
  if (type === VOLUME_STORIES) return catalogue(type, variant).length
  return variant && Object.hasOwn(variantLabels[type], variant) ? STORIES_PER_VARIANT : variantsFor(type).length * STORIES_PER_VARIANT
}

export const geometryStoryTypes: ExerciseType[] = ([PERIMETER_STORIES, AREA_STORIES, VOLUME_STORIES] as const).map(id => ({
  id, topic: id === PERIMETER_STORIES ? 'perimetres' : id === AREA_STORIES ? 'aires' : 'volumes', label: 'Problèmes', visual: 'texte',
  description: id === PERIMETER_STORIES ? 'Résoudre des problèmes de périmètre dans des situations concrètes.'
    : id === VOLUME_STORIES ? 'Calculer le volume ou la contenance d’objets du quotidien à partir de leurs mesures.'
    : 'Résoudre des problèmes d’aire dans des situations concrètes.',
  instruction: 'Lisez la situation. Écrivez vos calculs et répondez à chaque question.',
  preferredColumns: 1, preferredCount: 3, maxCount: geometryStoryQuestionLimit(id), supportsNumberRange: false,
}))

const format = new Intl.NumberFormat('fr-CH', { maximumFractionDigits: 6, useGrouping: false })
const n = (value: number) => format.format(value).replace('.', ',')
const piText = 'Prenez π = 3,14.'
const rectangle = (x: number, y: number, w: number, h: number): StoryShape => ({ points: [[x, y], [x + w, y], [x + w, y + h], [x, y + h]] })
const polygon = (...points: Point[]): StorySketch => ({ shapes: [{ points }] })
const measured = (facts: Fact[], value: number, expression: string, missing?: number, inverse?: string): Measurement => ({
  facts, value, expression, inverse: missing !== undefined && inverse ? { index: missing, expression: inverse } : undefined,
})

export function areaStoryIllustration(index: number): string {
  if (index >= geometryProblemAreaSceneCount && geometryProblemSituations[index]?.[4]) return perimeterStoryIllustration(index)!
  return `/lib/images/maths/aires/problemes-actions/scene-${String(index + 1).padStart(2, '0')}.webp`
}

function areaDimension(unit: Unit, value: number | undefined, along: [Point, Point], options?: Omit<Dimension, 'along' | 'text'>): Dimension {
  return { along, text: value === undefined ? '?' : `${n(value)} ${unit}`, ...options }
}

function withAreaDimensions(plan: StorySketch, shape: SimpleShape, unit: Unit, facts: Fact[], missing?: number): StorySketch {
  const figure = plan.shapes[0]!
  const measure = (index: number, a: Point, b: Point, options?: Omit<Dimension, 'along' | 'text'>) => {
    const value = facts[index]![1]
    return index === missing
      ? areaDimension(unit, undefined, [a, b], { ...options, corrected: `${n(value)} ${unit}` })
      : areaDimension(unit, value, [a, b], options)
  }
  if (!('points' in figure)) {
    const [x, y] = figure.center
    const left: Point = [x - figure.radius, y], right: Point = [x + figure.radius, y]
    const dimensions = figure.half ? [measure(0, right, left)] : [measure(0, figure.center, right, { guide: true })]
    return { ...plan, guides: undefined, dimensions }
  }

  const [a, b, c, d] = figure.points as [Point, Point, Point, Point]
  let dimensions: Dimension[]
  switch (shape) {
    case 'carre': dimensions = [measure(0, a, b)]; break
    case 'rectangle': dimensions = [measure(0, a, b), measure(1, d, a)]; break
    case 'triangle': dimensions = [measure(0, a, b), measure(1, c, a)]; break
    case 'parallelogramme': dimensions = [measure(0, b, a), measure(1, d, [d[0], a[1]], { guide: true, offset: 9 })]; break
    case 'losange': dimensions = [measure(0, a, c, { guide: true, at: .35 }), measure(1, b, d, { guide: true, at: .72 })]; break
    case 'trapeze': dimensions = [measure(0, d, c), measure(1, b, a), measure(2, d, [d[0], a[1]], { guide: true, offset: 9 })]; break
    default: return plan
  }
  return { ...plan, guides: undefined, dimensions }
}

function measureOnPlan(from: Point, to: Point, length: number, unit: Unit, missing = false, guide = false): StoryMeasure {
  const value = `${n(length)} ${unit}`
  return { from, to, text: missing ? `? ${unit}` : value, corrected: missing ? value : undefined, guide }
}

// Each label shares the exact measurement used to write the statement.
const perimeterEdges = {
  carre: [0], rectangle: [0, 1], triangle: [0, 2, 1], parallelogramme: [0, 1],
  losange: [0], trapeze: [2, 0, 1], polygone: [0, 1, 2, 3, 4],
} as const

function labelSimplePerimeter(plan: StorySketch, shape: SimpleShape, facts: Fact[], unit: Unit, missing?: number): StorySketch {
  const figure = plan.shapes[0]!
  if ('points' in figure && shape !== 'disque' && shape !== 'demi-disque') {
    const points = figure.points
    return { ...plan, guides: undefined, measurements: facts.map(([, length], index) => {
      const edge = perimeterEdges[shape][index]!
      return measureOnPlan(points[edge]!, points[(edge + 1) % points.length]!, length, unit, missing === index)
    }) }
  }
  if ('center' in figure) {
    const { center: [x, y], radius, half } = figure
    return { ...plan, guides: undefined, measurements: [
      measureOnPlan([half ? x - radius : x, y], [x + radius, y], facts[0]![1], unit, missing === 0, !half),
    ] }
  }
  return plan
}

function shapeCase(shape: SimpleShape, scale: number, span: number, measurements: StoryMeasurements): Case {
  const side = measurements.size ?? 3 * scale + span
  const long = measurements.length ?? side + span + 3
  switch (shape) {
    case 'carre':
      return {
        plan: { shapes: [rectangle(0, 0, side, side)] },
        perimeter: measured([['Le côté', side]], 4 * side, `4 × ${side}`, 0, `${4 * side} ÷ 4`),
        area: measured([['Le côté', side]], side ** 2, `${side} × ${side}`),
      }
    case 'rectangle':
      return {
        plan: { shapes: [rectangle(0, 0, long, side)] },
        perimeter: measured([['La longueur', long], ['La largeur', side]], 2 * (long + side), `2 × (${long} + ${side})`, 1, `${2 * (long + side)} ÷ 2 − ${long}`),
        area: measured([['La longueur', long], ['La largeur', side]], long * side, `${long} × ${side}`, 1, `${long * side} ÷ ${long}`),
      }
    case 'triangle': {
      const a = measurements.length ?? 4 * scale, b = measurements.size ?? 3 * scale, c = 5 * scale
      return {
        plan: polygon([0, 0], [a, 0], [0, b]),
        perimeter: measured([['La base', a], ['Le côté vertical', b], ['Le côté oblique', c]], a + b + c, `${a} + ${b} + ${c}`, 2, `${a + b + c} − ${a} − ${b}`),
        area: measured([['La base', a], ['La hauteur', b]], a * b / 2, `${a} × ${b} ÷ 2`, 1, `${a * b / 2} × 2 ÷ ${a}`),
      }
    }
    case 'parallelogramme': {
      const offset = measurements.length === undefined ? 3 * scale : Math.min(3 * scale, long / 2)
      const h = measurements.size ?? 4 * scale, slant = 5 * scale
      const skew = measurements.length !== undefined && offset ** 2 + h ** 2 === long ** 2 ? offset / 2 : offset
      return {
        plan: { ...polygon([0, h], [long, h], [long + skew, 0], [skew, 0]), guides: [[[skew, 0], [skew, h]]] },
        perimeter: measured([['La base', long], ['Le côté oblique', slant]], 2 * (long + slant), `2 × (${long} + ${slant})`, 1, `${2 * (long + slant)} ÷ 2 − ${long}`),
        area: measured([['La base', long], ['La hauteur', h]], long * h, `${long} × ${h}`, 1, `${long * h} ÷ ${long}`),
      }
    }
    case 'losange': {
      const a = (measurements.size ?? 6 * scale) / 2, b = (measurements.length ?? 8 * scale) / 2, edge = 5 * scale
      return {
        plan: { ...polygon([-a, 0], [0, -b], [a, 0], [0, b]), guides: [[[-a, 0], [a, 0]], [[0, -b], [0, b]]] },
        perimeter: measured([['Le côté', edge]], 4 * edge, `4 × ${edge}`, 0, `${4 * edge} ÷ 4`),
        area: measured([['La petite diagonale', 2 * a], ['La grande diagonale', 2 * b]], 2 * a * b, `${2 * a} × ${2 * b} ÷ 2`, 1, `${2 * a * b} × 2 ÷ ${2 * a}`),
      }
    }
    case 'trapeze': {
      const small = side, large = measurements.length ?? small + 6 * scale
      const h = measurements.shared ?? 4 * scale, slant = 5 * scale, inset = (large - small) / 2
      const perimeter = small + large + 2 * slant, area = (small + large) * h / 2
      return {
        plan: { ...polygon([0, h], [large, h], [large - inset, 0], [inset, 0]), guides: [[[inset, 0], [inset, h]]] },
        perimeter: measured([['La petite base', small], ['La grande base', large], ['Chaque côté oblique', slant]], perimeter, `${small} + ${large} + 2 × ${slant}`, 1, `${perimeter} − ${small} − 2 × ${slant}`),
        area: measured([['La petite base', small], ['La grande base', large], ['La hauteur', h]], area, `(${small} + ${large}) × ${h} ÷ 2`, 2, `${area} × 2 ÷ (${small} + ${large})`),
      }
    }
    case 'disque':
      return {
        plan: { shapes: [{ center: [0, 0], radius: side }], guides: [[[0, 0], [side, 0]]] },
        perimeter: measured([['Le rayon', side]], 2 * PI * side, `2 × 3,14 × ${side}`, 0, `${n(2 * PI * side)} ÷ (2 × 3,14)`),
        area: measured([['Le rayon', side]], PI * side ** 2, `3,14 × ${side} × ${side}`),
      }
    case 'demi-disque':
      return {
        plan: { shapes: [{ center: [0, 0], radius: side, half: true }] },
        perimeter: measured([['Le diamètre', 2 * side]], (PI + 2) * side, `3,14 × ${side} + ${2 * side}`),
        area: measured([['Le diamètre', 2 * side]], PI * side ** 2 / 2, `3,14 × ${side} × ${side} ÷ 2`),
      }
    case 'polygone': {
      if (span % 2 === 0) {
        const horizontal = 3 * scale, vertical = 4 * scale, diagonal = 5 * scale
        const height = vertical + span
        const sides = [long - horizontal, diagonal, span, long, height]
        const perimeter = sides.reduce((sum, length) => sum + length, 0)
        return {
          plan: polygon([0, 0], [long - horizontal, 0], [long, vertical], [long, height], [0, height]),
          perimeter: measured([
            ['Le côté du haut', sides[0]!], ['Le côté oblique', diagonal], ['Le côté droit', span],
            ['Le côté du bas', long], ['Le côté gauche', height],
          ], perimeter, sides.join(' + '), 1, `${perimeter} − (${sides[0]} + ${span} + ${long} + ${height})`),
          area: measured([], long * height - horizontal * vertical / 2, `${long} × ${height} − ${horizontal} × ${vertical} ÷ 2`),
        }
      }
      const sides = 5 + span % 4
      const radius = side / (2 * Math.sin(Math.PI / sides))
      const points = Array.from({ length: sides }, (_, i): Point => {
        const angle = i * 2 * Math.PI / sides - Math.PI / 2
        return [radius * Math.cos(angle), radius * Math.sin(angle)]
      })
      return {
        plan: { shapes: [{ points }] },
        perimeter: measured([['Chaque côté', side]], sides * side, `${sides} × ${side}`, 0, `${sides * side} ÷ ${sides}`),
        area: measured([], sides * side * radius * Math.cos(Math.PI / sides) / 2, ''),
      }
    }
  }
}

function answer(question: string, expression: string, value: number, unit: string, subject?: string): Answer {
  const result = `${n(value)} ${unit}`
  return { question, calcAnswer: `${expression} = ${result}`, responseAnswer: `${subject ?? 'La mesure demandée'} est de ${result}.`, answer: result }
}

function simpleStory(type: StoryType, shape: SimpleShape, index: number, unit: Unit, scale: number, span: number, measurements: StoryMeasurements): StoryContent {
  const area = type === AREA_STORIES
  const model = shapeCase(shape, scale, span, measurements)
  const measure = area ? model.area : model.perimeter
  const name = area ? 'aire' : 'périmètre'
  const article = area ? 'l’aire' : 'le périmètre'
  const measureUnit = area ? `${unit}²` : unit
  const task = index % 6
  const inverse = task === 1 ? measure.inverse : undefined
  const plan = area ? withAreaDimensions(model.plan, shape, unit, measure.facts, inverse?.index)
    : labelSimplePerimeter(model.plan, shape, measure.facts, unit, inverse?.index)
  const facts = measure.facts.flatMap(([label, value], i) => inverse?.index === i ? [] : [`${label} mesure ${n(value)} ${unit}.`])
  const shapeName = (area && shape !== 'polygone' ? commonShapes[shape] : perimeterVariants[shape]).toLowerCase()
  const subject = geometryProblemSituations[index]![5].subject
  let description = `${subject} a la forme d’un ${shapeName}.`
  if (shape === 'disque' && !area) description = `${subject} a un contour circulaire.`
  if (shape === 'polygone' && 'points' in model.plan.shapes[0]!) {
    description = `${subject} a ${model.plan.shapes[0].points.length} côtés${measure.facts.length === 1 ? ' de même longueur' : ''}.`
  }
  const rules = shape === 'disque' || shape === 'demi-disque' ? [piText] : []
  const base = [...facts, ...rules]
  if (inverse) {
    const [label, value] = measure.facts[inverse.index]!
    return { plan, facts: [description, `La figure a ${area ? 'une aire' : 'un périmètre'} de ${n(measure.value)} ${measureUnit}.`, ...base],
      parts: [answer(`Retrouvez la mesure indiquée par « ${label.toLowerCase()} ».`, inverse.expression, value, unit)] }
  }
  if (task === 2) {
    const factor = span % 2 + 2
    const multiplier = area ? factor ** 2 : factor
    return { plan, facts: [description, ...base, `Sur le grand modèle, chaque longueur est multipliée par ${factor}.`],
      parts: [answer(`Calculez ${article} du grand modèle.`, `(${measure.expression}) × ${multiplier}`, measure.value * multiplier, measureUnit)] }
  }
  if (task === 3) {
    const outputUnit = unit === 'cm' ? 'dm' : 'cm'
    const output = area ? `${outputUnit}²` : outputUnit
    const factor = unit === 'cm' ? area ? 100 : 10 : area ? 10000 : 100
    const operation = unit === 'cm' ? '÷' : '×'
    return { plan, facts: [description, ...base],
      parts: [answer(`Calculez ${article} de la figure. Donnez la mesure en ${output}.`, `(${measure.expression}) ${operation} ${factor}`,
        unit === 'cm' ? measure.value / factor : measure.value * factor, output)] }
  }
  if (task === 4) {
    const copies = 2 + span % 3
    const word = area ? 'surface totale' : 'longueur totale de bordure'
    return { plan, facts: [description, ...base, `Il faut préparer ${copies} modèles identiques. Les modèles restent séparés.`],
      parts: [answer(`Calculez la ${word} pour les ${copies} modèles.`, `(${measure.expression}) × ${copies}`, measure.value * copies, measureUnit, `La ${word}`)] }
  }
  if (task === 5) {
    const difference = 2 + span
    const other = measure.value + (index % 2 ? difference : -difference)
    if (other > 0) return { plan, facts: [description, ...base, `Sur un autre modèle, ${article} mesure ${n(other)} ${measureUnit}.`],
      parts: [answer(`Calculez la différence de ${name} entre les deux modèles.`, index % 2 ? `${n(other)} − (${measure.expression})` : `(${measure.expression}) − ${n(other)}`,
        difference, measureUnit, 'La différence')] }
  }
  return { plan, facts: [description, ...base], parts: [answer(`Calculez ${article} de la figure.`, measure.expression, measure.value, measureUnit)] }
}

// The original banks alternate five constructions, with four illustrated exceptions.
export function combinedStoryKind(index: number) {
  if (index === 1) return 'pizzas'
  if (index === 9) return 'track'
  if (index === 2 || index === 42) return 'house'
  return (['triangle', 'half', 'notch', 'hole', 'attached'] as const)[index % 5]!
}

type CombinedKind = ReturnType<typeof combinedStoryKind>

function combinedDefaults(kind: CombinedKind, scale: number, span: number) {
  const side = 5 * scale, extra = 2 + span
  const length = side + extra, size = 2 * (scale + 1)
  switch (kind) {
    case 'pizzas': return { size: 2 * (scale + 5), length: 2 * (scale + 7) }
    case 'track': return { size: 2 * (scale + 3), length: 3 * (scale + 3) + span }
    case 'triangle': return { size: 4 * scale, length, shared: 3 * scale }
    case 'half': return { size, length }
    case 'notch': return { size, length, shared: span, cutDepth: scale }
    case 'hole': return { size, length, shared: scale }
    case 'attached':
    case 'house': return { size: side, length: extra, shared: Math.min(side - 1, extra - 1) }
  }
}

function combinedStory(type: StoryType, index: number, unit: Unit, scale: number, span: number, measurements: StoryMeasurements): StoryContent {
  const area = type === AREA_STORIES
  const { subject } = geometryProblemSituations[index]![5]
  const dimension = (from: Point, to: Point, value: number, guide = false) => measureOnPlan(from, to, value, unit, false, guide)
  const dimensions = (measurements: StoryMeasure[], seams?: StorySketch['seams']) =>
    area ? { seams } : { measurements, seams }
  const resultUnit = area ? `${unit}²` : unit
  const kind = combinedStoryKind(index)
  const values = { ...combinedDefaults(kind, scale, span), ...measurements }
  const { length, size: width } = values
  const cote = (value: number | undefined, a: Point, b: Point, options?: Omit<Dimension, 'along' | 'text'>) =>
    areaDimension(unit, value, [a, b], options)
  const planWith = (plan: StorySketch, ...dimensions: Dimension[]): StorySketch => area ? { ...plan, dimensions } : plan

  if (kind === 'pizzas') {
    const small = width / 2, large = length / 2
    const second = small + large + 3
    const smallValue = area ? PI * small ** 2 : 2 * PI * small
    const largeHalf = area ? PI * large ** 2 / 2 : (PI + 2) * large
    const largeValue = area ? PI * large ** 2 : 2 * PI * large
    const formula = (radius: number) => area ? `3,14 × ${n(radius)} × ${n(radius)}` : `2 × 3,14 × ${n(radius)}`
    const halfFormula = area ? `${formula(large)} ÷ 2` : `3,14 × ${n(large)} + ${2 * large}`
    const difference = smallValue >= largeHalf ? `(${formula(small)}) − (${halfFormula})` : `(${halfFormula}) − (${formula(small)})`
    return {
      plan: planWith({ shapes: [{ center: [0, 0], radius: small }, { center: [second, 0], radius: large, half: true }],
        labels: [
          { at: [0, -small], preferred: [0, -1.32 * small], text: 'Petite' },
          { at: [second, -large], preferred: [second, -1.32 * large], text: 'Moitié' },
        ],
        ...dimensions([
          dimension([-small, 0], [small, 0], 2 * small, true),
          dimension([second - large, 0], [second + large, 0], 2 * large),
        ]) },
      cote(2 * small, [small, 0], [-small, 0], { guide: true, offset: 16 }),
      cote(2 * large, [second + large, 0], [second - large, 0])),
      facts: [`La petite pizza a un diamètre de ${2 * small} ${unit}. La grande a un diamètre de ${2 * large} ${unit}.`,
        'Samir coupe la grande pizza en deux parts de même taille. Il en garde une moitié.', piText],
      parts: [answer('Retrouvez le rayon de la grande pizza.', `${2 * large} ÷ 2`, large, unit, 'Le rayon'),
        answer(`Calculez ${area ? 'l’aire' : 'le tour'} de la grande pizza entière.`, formula(large), largeValue, resultUnit),
        answer(`Calculez ${area ? 'la différence d’aire' : 'la différence de périmètre'} entre la petite pizza et la moitié de la grande.`,
          difference, Math.abs(smallValue - largeHalf), resultUnit, 'La différence')],
    }
  }

  if (kind === 'track') {
    const radius = width / 2, straight = length
    const cap = (left: boolean): StoryShape => ({ points: Array.from({ length: 33 }, (_, i): Point => {
      const angle = -Math.PI / 2 + i * Math.PI / 32
      return [left ? -radius * Math.cos(angle) : straight + radius * Math.cos(angle), radius + radius * Math.sin(angle)]
    }) })
    const curve = 2 * PI * radius, disk = PI * radius ** 2
    return {
      plan: planWith({ shapes: [rectangle(0, 0, straight, 2 * radius), cap(true), cap(false)],
        ...dimensions([
          dimension([0, 0], [straight, 0], straight),
          dimension([0, 2 * radius], [straight, 2 * radius], straight),
          dimension([straight, 0], [straight, 2 * radius], 2 * radius),
        ], [[[0, 0], [0, 2 * radius]], [[straight, 0], [straight, 2 * radius]]]) },
      cote(straight, [0, 0], [straight, 0]), cote(2 * radius, [0, 0], [0, 2 * radius], { offset: 18, guide: true })),
      facts: [`Le terrain a une piste autour. Les deux lignes droites mesurent chacune ${straight} ${unit}.`,
        `Les virages sont deux demi-cercles. Leur diamètre mesure ${2 * radius} ${unit}.`, piText],
      parts: [
        answer('Retrouvez le rayon d’un virage.', `${2 * radius} ÷ 2`, radius, unit, 'Le rayon'),
        ...(area ? [answer('Calculez l’aire des deux demi-disques réunis.', `3,14 × ${n(radius)} × ${n(radius)}`, disk, resultUnit, 'L’aire des deux demi-disques'),
          answer('Calculez l’aire à l’intérieur de la piste.', `${straight} × ${2 * radius} + ${n(disk)}`, straight * 2 * radius + disk, resultUnit, 'L’aire à l’intérieur de la piste')]
          : [answer('Calculez la longueur des deux virages réunis.', `2 × 3,14 × ${n(radius)}`, curve, resultUnit, 'La longueur des virages'),
            answer('Calculez la distance parcourue en deux tours.', `2 × (2 × ${straight} + ${n(curve)})`, 2 * (2 * straight + curve), resultUnit, 'La distance parcourue')]),
      ],
    }
  }

  if (kind === 'house') {
    const side = width, extra = length, depth = values.shared!
    const gableLeft = 3 * side / 5, gableRight = 4 * side / 5
    const gableHeight = 12 * side / 25, gableApex = 9 * side / 25
    const gableBottom = -2 * side / 5, gableTop = gableBottom - gableHeight
    const house: StorySketch = {
      shapes: [rectangle(0, 0, side, side), rectangle(side, side - depth, extra, depth),
        { points: [[0, gableBottom], [side, gableBottom], [gableApex, gableTop]] }],
      seams: [[[side, side - depth], [side, side]]],
      labels: [
        { at: [0, side / 2], preferred: [-.34 * side, side / 2], text: 'Maison' },
        { at: [side + extra / 2, side - depth], preferred: [side + extra / 2, side - depth - .28 * side], text: 'Garage' },
        { at: [gableApex, gableTop], preferred: [gableApex, gableTop - .32 * side], text: 'Pignon' },
      ],
    }
    if (!area) {
      house.measurements = [
        measureOnPlan([0, 0], [side, 0], side, unit, true),
        dimension([gableApex, gableTop], [0, gableBottom], gableLeft),
        dimension([side, gableBottom], [gableApex, gableTop], gableRight),
        dimension([side, side], [side + extra, side], extra),
        dimension([side + extra, side - depth], [side + extra, side], depth),
      ]
    }
    const other = area ? side ** 2 : 4 * side
    return {
      plan: planWith(house,
        cote(undefined, [side, side], [0, side], { corrected: `${n(side)} ${unit}` }),
        cote(gableHeight, [gableApex, gableTop], [gableApex, gableBottom], { guide: true, offset: 54 }),
        cote(extra, [side + extra, side], [side, side]),
        cote(depth, [side + extra, side - depth], [side + extra, side])),
      facts: [
        `La maison est carrée. ${area ? 'Son aire au sol' : 'Son périmètre'} est de ${other} ${resultUnit}.`,
        `Le pignon du toit est un triangle. Sa base est un côté de la maison. ${area ? `Sa hauteur est de ${n(gableHeight)} ${unit}.` : `Les autres côtés mesurent ${n(gableLeft)} ${unit} et ${n(gableRight)} ${unit}.`}`,
        `Le garage au sol mesure ${extra} ${unit} sur ${depth} ${unit}. Il touche la maison sur ${depth} ${unit}.`,
      ],
      parts: [
        answer('Retrouvez la longueur d’un côté de la maison.', area ? `√${other}` : `${other} ÷ 4`, side, unit, 'La longueur du côté'),
        area ? answer('Calculez l’aire du pignon.', `${side} × ${n(gableHeight)} ÷ 2`, side * gableHeight / 2, resultUnit, 'L’aire du pignon')
          : answer('Calculez le périmètre du pignon.', `${side} + ${n(gableLeft)} + ${n(gableRight)}`, side + gableLeft + gableRight, resultUnit, 'Le périmètre du pignon'),
        area ? answer('Calculez l’aire au sol de la maison avec le garage.', `${other} + ${extra} × ${depth}`, other + extra * depth, resultUnit, 'L’aire au sol')
          : answer('Calculez le tour du plan au sol avec le garage.', `${other} + 2 × (${extra} + ${depth}) − 2 × ${depth}`, other + 2 * extra, resultUnit, 'Le périmètre au sol'),
      ],
    }
  }

  if (kind === 'triangle') {
    // For perimeter the attached triangle stays a scaled 3-4-5 right triangle.
    const b = width, a = area ? values.shared! : 3 * b / 4, c = 5 * b / 4
    const rectArea = length * b, rectPerimeter = 2 * (length + b), triangleArea = a * b / 2, trianglePerimeter = a + b + c
    return {
      plan: planWith({ shapes: [rectangle(0, 0, length, b), { points: [[length, 0], [length + a, b], [length, b]] }],
        labels: [
          { at: [length * .3, b], preferred: [length * .3, b * 1.23], text: 'A' },
          { at: [length + a * .75, b * .75], preferred: [length + 1.2 * a, b * .75], text: 'B' },
        ],
        ...dimensions([
          dimension([0, 0], [length, 0], length),
          dimension([0, b], [0, 0], b),
          dimension([length, b], [length + a, b], a),
          dimension([length + a, b], [length, 0], c),
        ], [[[length, 0], [length, b]]]) },
      cote(length, [0, 0], [length, 0]), cote(b, [0, b], [0, 0]), cote(a, [length + a, b], [length, b])),
      facts: [`${subject} comporte deux parties. Le rectangle A mesure ${length} ${unit} sur ${b} ${unit}.`,
        `Le triangle rectangle B touche toute la largeur de A. Sa base commune mesure ${b} ${unit}. ${area ? `Sa hauteur est de ${n(a)} ${unit}.` : `Ses deux autres côtés mesurent ${n(a)} ${unit} et ${n(c)} ${unit}.`}`],
      parts: area ? [
        answer('Calculez l’aire du rectangle A.', `${length} × ${b}`, rectArea, resultUnit, 'L’aire du rectangle'),
        answer('Calculez l’aire du triangle B.', `${b} × ${n(a)} ÷ 2`, triangleArea, resultUnit, 'L’aire du triangle'),
        answer('Calculez l’aire de tout le plan.', `${rectArea} + ${n(triangleArea)}`, rectArea + triangleArea, resultUnit, 'L’aire totale'),
      ] : [
        answer('Calculez le périmètre du rectangle A.', `2 × (${length} + ${b})`, rectPerimeter, resultUnit, 'Le périmètre du rectangle'),
        answer('Calculez le périmètre du triangle B.', `${b} + ${n(a)} + ${n(c)}`, trianglePerimeter, resultUnit, 'Le périmètre du triangle'),
        answer('Calculez la longueur du contour extérieur.', `${rectPerimeter} + ${n(trianglePerimeter)} − 2 × ${b}`, rectPerimeter + trianglePerimeter - 2 * b, resultUnit, 'La longueur du contour'),
      ],
    }
  }

  if (kind === 'half') {
    const radius = width / 2
    const curve = PI * radius, halfArea = PI * radius ** 2 / 2, rectArea = length * width
    return {
      plan: planWith({ shapes: [rectangle(0, 0, length, width), { center: [length, radius], radius, half: 'right' }],
        labels: [
          { at: [length / 2, width], preferred: [length / 2, width * 1.3], text: 'A' },
          { at: [length + radius, radius], preferred: [length + 1.65 * radius, radius], text: 'B' },
        ],
        ...dimensions([
          dimension([0, 0], [length, 0], length),
          dimension([0, width], [0, 0], width),
        ], [[[length, 0], [length, width]]]) },
      cote(length, [0, 0], [length, 0]), cote(width, [0, width], [0, 0])),
      facts: [`${subject} comporte deux parties. La partie A est un rectangle de ${length} ${unit} sur ${width} ${unit}.`,
        'La partie B est un demi-disque. Son diamètre correspond à la largeur du rectangle.', piText],
      parts: [answer('Retrouvez le rayon de la partie B.', `${width} ÷ 2`, radius, unit, 'Le rayon'), ...(area ? [
        answer('Calculez l’aire de la partie B.', `3,14 × ${n(radius)} × ${n(radius)} ÷ 2`, halfArea, resultUnit, 'L’aire du demi-disque'),
        answer('Calculez l’aire des deux parties réunies.', `${rectArea} + ${n(halfArea)}`, rectArea + halfArea, resultUnit, 'L’aire totale'),
      ] : [
        answer('Calculez la longueur du bord arrondi de B.', `3,14 × ${n(radius)}`, curve, resultUnit, 'La longueur du bord arrondi'),
        answer('Calculez la longueur du contour extérieur.', `2 × ${length} + ${width} + ${n(curve)}`, 2 * length + width + curve, resultUnit, 'La longueur du contour'),
      ])],
    }
  }

  if (kind === 'notch') {
    const rectArea = length * width, rectPerimeter = 2 * (length + width)
    const cutWidth = values.shared!, cutDepth = values.cutDepth!
    const corner = (length - cutWidth) / 2
    return {
      plan: planWith({ ...polygon([0, 0], [corner, 0], [corner, cutDepth], [corner + cutWidth, cutDepth], [corner + cutWidth, 0], [length, 0], [length, width], [0, width]),
        ...dimensions([
          dimension([0, width], [length, width], length),
          dimension([0, 0], [0, width], width),
          dimension([corner, 0], [corner + cutWidth, 0], cutWidth, true),
          dimension([corner + cutWidth, 0], [corner + cutWidth, cutDepth], cutDepth),
        ]) },
      cote(length, [length, width], [0, width]), cote(width, [0, width], [0, 0]),
        cote(cutWidth, [corner, 0], [corner + cutWidth, 0], { guide: true }),
        cote(cutDepth, [corner + cutWidth, 0], [corner + cutWidth, cutDepth])),
      facts: [`Le modèle de départ est un rectangle de ${length} ${unit} sur ${width} ${unit}.`,
        `On fait une encoche ${cutWidth === cutDepth ? 'carrée' : 'rectangulaire'} au milieu d’un des grands côtés. Elle mesure ${cutWidth} ${unit} de large et ${cutDepth} ${unit} de profondeur.`],
      parts: area ? [
        answer('Calculez l’aire du rectangle de départ.', `${length} × ${width}`, rectArea, resultUnit, 'L’aire de départ'),
        answer('Calculez l’aire enlevée.', `${cutWidth} × ${cutDepth}`, cutWidth * cutDepth, resultUnit, 'L’aire enlevée'),
        answer('Calculez l’aire qui reste.', `${rectArea} − ${cutWidth * cutDepth}`, rectArea - cutWidth * cutDepth, resultUnit, 'L’aire qui reste'),
      ] : [
        answer('Calculez le périmètre du rectangle de départ.', `2 × (${length} + ${width})`, rectPerimeter, resultUnit, 'Le périmètre de départ'),
        answer('Calculez la longueur des trois nouveaux bords.', `${cutWidth} + 2 × ${cutDepth}`, cutWidth + 2 * cutDepth, resultUnit, 'La longueur des nouveaux bords'),
        answer('Calculez le périmètre après la découpe.', `${rectPerimeter} − ${cutWidth} + ${cutWidth + 2 * cutDepth}`, rectPerimeter + 2 * cutDepth, resultUnit, 'Le nouveau périmètre'),
      ],
    }
  }

  if (kind === 'hole') {
    const radius = values.shared!, rectArea = length * width, rectPerimeter = 2 * (length + width)
    const circleArea = PI * radius ** 2, circlePerimeter = 2 * PI * radius
    return {
      plan: planWith({ shapes: [rectangle(0, 0, length, width), { center: [length / 2, width / 2], radius, hole: true }],
        ...dimensions([
          dimension([0, 0], [length, 0], length),
          dimension([0, width], [0, 0], width),
          dimension([length / 2, width / 2], [length / 2 + radius, width / 2], radius, true),
        ]) },
      cote(length, [0, 0], [length, 0]), cote(width, [0, width], [0, 0]),
        cote(radius, [length / 2, width / 2], [length / 2 + radius, width / 2], { guide: true, offset: -9 })),
      facts: [`Le contour extérieur forme un rectangle de ${length} ${unit} sur ${width} ${unit}.`,
        `Il y a une ouverture ronde au milieu. Son rayon mesure ${n(radius)} ${unit}.`, piText],
      parts: area ? [
        answer('Calculez l’aire du rectangle entier.', `${length} × ${width}`, rectArea, resultUnit, 'L’aire du rectangle'),
        answer('Calculez l’aire de la partie vide.', `3,14 × ${n(radius)} × ${n(radius)}`, circleArea, resultUnit, 'L’aire de la partie vide'),
        answer('Calculez l’aire qui reste autour du disque.', `${rectArea} − ${n(circleArea)}`, rectArea - circleArea, resultUnit, 'L’aire restante'),
      ] : [
        answer('Calculez la longueur du bord extérieur.', `2 × (${length} + ${width})`, rectPerimeter, resultUnit, 'La longueur du bord extérieur'),
        answer('Calculez le tour de l’ouverture ronde.', `2 × 3,14 × ${n(radius)}`, circlePerimeter, resultUnit, 'Le tour de l’ouverture'),
        answer('Calculez la longueur de bordure pour les deux contours.', `${rectPerimeter} + ${n(circlePerimeter)}`, rectPerimeter + circlePerimeter, resultUnit, 'La longueur totale'),
      ],
    }
  }

  const side = width, extra = length, depth = values.shared!
  const squareArea = side ** 2, squarePerimeter = 4 * side
  const rectangleArea = extra * depth, rectanglePerimeter = 2 * (extra + depth)
  return {
    plan: planWith({ shapes: [rectangle(0, 0, side, side), rectangle(side, side - depth, extra, depth)],
      labels: [
        { at: [0, side / 2], preferred: [-.3 * side, side / 2], text: 'A' },
        { at: [side + extra / 2, side - depth], preferred: [side + extra / 2, side - depth - .28 * side], text: 'B' },
      ],
      ...dimensions([
        measureOnPlan([0, 0], [side, 0], side, unit, true),
        dimension([side, side], [side + extra, side], extra),
        dimension([side + extra, side - depth], [side + extra, side], depth),
      ], [[[side, side - depth], [side, side]]]) },
      cote(undefined, [0, 0], [side, 0], { corrected: `${n(side)} ${unit}` }), cote(extra, [side + extra, side], [side, side]),
    cote(depth, [side + extra, side - depth], [side + extra, side])),
    facts: [...(geometryProblemSituations[index]![4] === 'motif-de-la-carte' ? ['Il assemble deux pièces de papier.'] : []),
      `Le carré A a ${area ? 'une aire' : 'un périmètre'} de ${area ? squareArea : squarePerimeter} ${resultUnit}.`,
      `Le rectangle B mesure ${extra} ${unit} de long et ${depth} ${unit} de large.`,
      `Le petit côté de B, qui mesure ${depth} ${unit}, est accolé au carré A.`],
    parts: [
      answer('Retrouvez la longueur du côté du carré A.', area ? `√${squareArea}` : `${squarePerimeter} ÷ 4`, side, unit, 'La longueur du côté'),
      ...(area ? [
        answer('Calculez l’aire du rectangle B.', `${extra} × ${depth}`, rectangleArea, resultUnit, 'L’aire du rectangle'),
        answer('Calculez l’aire de la figure entière.', `${squareArea} + ${rectangleArea}`, squareArea + rectangleArea, resultUnit, 'L’aire totale'),
      ] : [
        answer('Calculez le périmètre du rectangle B.', `2 × (${extra} + ${depth})`, rectanglePerimeter, resultUnit, 'Le périmètre du rectangle'),
        answer('Calculez la longueur du tour extérieur.', `${squarePerimeter} + ${rectanglePerimeter} − 2 × ${depth}`, squarePerimeter + 2 * extra, resultUnit, 'La longueur du tour extérieur'),
      ]),
    ],
  }
}

export function perimeterStoryIllustration(index: number): string | undefined {
  const scene = geometryProblemSituations[index]?.[4]
  return scene ? `/lib/images/maths/perimetres/scenes/${scene}.webp`
    : scene === '' ? areaStoryIllustration(index) : undefined
}

const combinedContexts: Partial<Record<number, [string, string]>> = {
  1: ['Samir prépare deux pizzas.', 'Samir prépare deux pizzas de tailles différentes à partager avec ses amis.'],
  2: ['Noé dessine sa cabane et son garage.', 'Noé dessine le plan de sa cabane et du petit garage qui sera construit contre elle.'],
  9: ['Idris mesure la piste autour du terrain.', 'Idris relève les dimensions de la piste qui entoure le terrain où il va jouer au ballon.'],
  42: ['Rami dessine la maison et le garage.', 'Rami reporte les dimensions de la maison et du garage sur le plan de sa propriété.'],
}

function buildStory(type: PlaneType, key: StoryVariant, index: number, scale: number, span: number, measurements: StoryMeasurements = {}): MathItem {
  const [title, introduction, context, unit] = geometryProblemSituations[index]!
  const { plan, facts, parts } = key === 'combine' ? combinedStory(type, index, unit, scale, span, measurements)
    : simpleStory(type, key, index, unit, scale, span, measurements)
  const combinedContext = key === 'combine' ? combinedContexts[index] : undefined
  const geometryStory: GeometryStoryProblem = {
    source: { type, variant: key, index }, wordingRevision: WORDING_REVISION,
    title, falc: [combinedContext?.[0] ?? introduction, ...facts], a2: [combinedContext?.[1] ?? context, ...facts].join(' '),
    illustration: type === AREA_STORIES ? areaStoryIllustration(index) : perimeterStoryIllustration(index)!, plan, parts,
  }
  return {
    layout: 'text', problemTemplateId: storyId(type, key, index), geometryStory, problemVars: { scale, span, ...measurements },
    prompt: [title, ...geometryStory.falc, ...parts.map(({ question }) => question)].join('\n'),
    calcAnswer: parts.map(part => part.calcAnswer).join('\n'), responseAnswer: parts.map(part => part.responseAnswer).join('\n'),
    answer: parts.map(part => part.answer).join(' ; '),
  }
}

const storyControls: ProblemNumber[] = [
  { key: 'scale', label: 'Facteur des longueurs de base', places: 0, min: 1, max: 30 },
  { key: 'span', label: 'Longueur supplémentaire', places: 0, min: 3, max: 30 },
]
const areaShapeFields = {
  triangle: ['length', 'size'], parallelogramme: ['length', 'size'],
  losange: ['size', 'length'], trapeze: ['size', 'length', 'shared'],
} as const

function combinedFields(kind: CombinedKind, area: boolean): [keyof StoryMeasurements, string][] {
  switch (kind) {
    case 'pizzas': return [['size', 'Diamètre de la petite pizza'], ['length', 'Diamètre de la grande pizza']]
    case 'track': return [['size', 'Diamètre des virages'], ['length', 'Longueur de la ligne droite']]
    case 'triangle': {
      const fields: [keyof StoryMeasurements, string][] = [['size', 'Largeur commune'], ['length', 'Longueur du rectangle A']]
      if (area) fields.push(['shared', 'Hauteur du triangle B'])
      return fields
    }
    case 'half': return [['size', 'Diamètre du demi-disque B'], ['length', 'Longueur du rectangle A']]
    case 'notch': return [
      ['size', 'Largeur du rectangle'], ['length', 'Longueur du rectangle'],
      ['shared', 'Largeur de l’encoche'], ['cutDepth', 'Profondeur de l’encoche'],
    ]
    case 'hole': return [['size', 'Largeur du rectangle'], ['length', 'Longueur du rectangle'], ['shared', 'Rayon de l’ouverture']]
    case 'house': return [['size', 'Côté de la maison'], ['length', 'Longueur du garage'], ['shared', 'Largeur du garage']]
    case 'attached': return [['size', 'Côté du carré A'], ['length', 'Longueur du rectangle B'], ['shared', 'Largeur du rectangle B']]
  }
}

function validCombinedSizes(kind: CombinedKind, { size, length, shared, cutDepth }: Record<string, number>) {
  if (kind === 'house' || kind === 'attached') return shared! < Math.min(size!, length!)
  if (kind === 'track') return true
  if (size! >= length!) return false
  if (kind === 'notch') return shared! < length! && cutDepth! < size!
  if (kind === 'hole') return 2 * shared! < size!
  return true
}

export function geometryStoryNumberSource(item: MathItem) {
  if (!item.geometryStory || !item.problemVars) return
  if ('volumePlan' in item.geometryStory) {
    const { variant, index } = item.geometryStory.source
    return volumeStoryNumberSource(variant, index, item.problemVars)
  }
  const { type, variant, index } = item.geometryStory.source
  const { scale: factor, span: offset } = item.problemVars
  const unit = geometryProblemSituations[index]?.[3]
  if (factor === undefined || offset === undefined || !unit) return
  const rebuildBase = ({ scale, span }: Record<string, number>) => {
    if (scale === undefined || span === undefined || !Number.isInteger(scale) || !Number.isInteger(span) || scale < 1 || scale > 30 || span < 3 || span > 30) return
    return buildStory(type, variant, index, scale, span)
  }
  if (type === AREA_STORIES && Object.hasOwn(areaShapeFields, variant)) {
    const shape = variant as keyof typeof areaShapeFields
    const fields = areaShapeFields[shape]
    const facts = shapeCase(shape, factor, offset, item.problemVars).area.facts
    const controls: ProblemNumber[] = facts.map(([label], i) => ({
      key: fields[i]!, label: `${label.replace(/^(?:Le|La) (.)/u, (_, initial: string) => initial.toUpperCase())} en ${unit}`,
      places: 0, min: 1, max: 250,
    }))
    const values = Object.fromEntries(fields.map((field, i) => [field, facts[i]![1]]))
    return { controls, values, build: (next: Record<string, number>) => {
      if (next.size === undefined && next.scale !== undefined) return rebuildBase(next)
      if (fields.some(field => !Number.isInteger(next[field]) || next[field]! < 1 || next[field]! > 250)) return
      if ((shape === 'losange' || shape === 'trapeze') && next.size! >= next.length!) return
      return buildStory(type, variant, index, factor, offset, Object.fromEntries(fields.map(field => [field, next[field]!])))
    } }
  }
  if (variant === 'combine') {
    const kind = combinedStoryKind(index)
    const fields = combinedFields(kind, type === AREA_STORIES)
    const defaults = combinedDefaults(kind, factor, offset)
    const controls = fields.map(([key, label]) => ({
      key, label: `${label} en ${unit}`, places: 0,
      min: (kind === 'house' || kind === 'attached') && key !== 'shared' ? 2 : 1, max: 999,
    }))
    const values = Object.fromEntries(fields.map(([key]) => [key, item.problemVars![key] ?? defaults[key]!]))
    return { controls, values, build: (next: Record<string, number>) => {
      if (next.size === undefined && next.scale !== undefined) return rebuildBase(next)
      if (!controls.every(({ key, min, max }) => Number.isInteger(next[key]) && next[key]! >= min && next[key]! <= max)) return
      if (!validCombinedSizes(kind, next)) return
      const measurements = Object.fromEntries(fields.map(([key]) => [key, next[key]!]))
      return buildStory(type, variant, index, factor, offset, measurements)
    } }
  }
  const editableSize = { carre: 'Côté', rectangle: 'Largeur', disque: 'Rayon', 'demi-disque': 'Rayon' } as const
  const sizeLabel = editableSize[variant as keyof typeof editableSize]
  if (sizeLabel) {
    const { size = 3 * factor + offset, length = size + offset + 3 } = item.problemVars
    const controls: ProblemNumber[] = [{ key: 'size', label: `${sizeLabel} en ${unit}`, places: 0, min: 1, max: 999 }]
    const values: Record<string, number> = { size }
    if (variant === 'rectangle') {
      controls.push({ key: 'length', label: `Longueur en ${unit}`, places: 0, min: 1, max: 999 })
      values.length = length
    }
    return { controls, values, build: (next: Record<string, number>) => {
      if (next.size === undefined && next.scale !== undefined) return rebuildBase(next)
      if (!controls.every(({ key, min, max }) => Number.isInteger(next[key]) && next[key]! >= min! && next[key]! <= max!)) return
      if (variant === 'rectangle' && next.length! <= next.size!) return
      const measurements = Object.fromEntries(controls.map(({ key }) => [key, next[key]!]))
      return buildStory(type, variant, index, factor, offset, measurements)
    } }
  }
  return { controls: storyControls, values: item.problemVars, build: rebuildBase }
}

export function reviseSavedGeometryStory(item: MathItem): MathItem {
  if (!item.geometryStory || 'volumePlan' in item.geometryStory || item.geometryStory.wordingRevision === WORDING_REVISION) return item
  const numberSource = geometryStoryNumberSource(item)
  const revised = numberSource?.build(numberSource.values)
  return revised ? { ...item, ...revised } : item
}

export function geometryStoryItems(type: StoryType, count: number, rng: Rng, variant?: string, selection?: string, range?: NumberRange): MathItem[] {
  const draw = (key: StoryVariant | Solid, index: number) => {
    if (type === VOLUME_STORIES) return drawVolumeStory(key as Solid, index, rng, range)
    const item = buildStory(type, key as StoryVariant, index, int(rng, 1, 4), int(rng, 3, 8))
    if (!range) return item
    const source = geometryStoryNumberSource(item)
    if (!source) return noWorksheetValues()
    const bounds = source.controls.map(({ key: name, min, max }) => ({
      name, min: Math.max(min ?? 1, Math.ceil(range.min)), max: Math.min(max ?? 999, Math.floor(range.max)),
    }))
    if (bounds.some(({ min, max }) => min > max)) return noWorksheetValues()
    for (let attempt = 0; attempt < 40; attempt++) {
      const values = Object.fromEntries(bounds.map(({ name, min, max }, position) => [
        name, attempt === 0 && min <= source.values[name]! && source.values[name]! <= max
          ? source.values[name]
          : attempt === 39 ? position === 1 ? max : min : int(rng, min, max),
      ]))
      const rebuilt = source.build(values)
      if (rebuilt) return rebuilt
    }
    return noWorksheetValues()
  }

  const candidates = catalogue(type, variant)
  const selected = candidates.find(({ id }) => id === selection)
  if (selected) return [draw(selected.key, selected.index)]
  // Le premier tour inclut un problème de chaque variante avant d’y revenir.
  const order = shuffle(rng, [...new Set(candidates.map(({ key }) => key))])
  const banks = order.map(key => shuffle(rng, candidates.filter(candidate => candidate.key === key)))
  return Array.from({ length: Math.min(count, candidates.length) }, (_, i) => {
    const { key, index } = banks[i % banks.length]![Math.floor(i / banks.length)]!
    return draw(key, index)
  })
}
