import { int, shuffle, type Rng } from './rng'
import type { Figure, FigureDims, MathItem } from './types'

export const FIGURE_PROPERTIES = 'figures-proprietes'
export const FIGURE_PROPERTY_LABELS = ['Angles', 'Côtés', 'Paires de côtés parallèles', 'Axes de symétrie', 'Sommets'] as const

const NAMES: { figure: Figure; answer: string; dims?: FigureDims }[] = [
  { figure: 'square', answer: 'carré' },
  { figure: 'rectangle', answer: 'rectangle' },
  { figure: 'triangle', answer: 'triangle', dims: { triangleKind: 'scalene' } },
  { figure: 'triangle', answer: 'triangle équilatéral', dims: { triangleKind: 'equilateral' } },
  { figure: 'triangle', answer: 'triangle isocèle', dims: { triangleKind: 'isosceles' } },
  { figure: 'triangle', answer: 'triangle rectangle', dims: { triangleKind: 'right' } },
  { figure: 'trapezoid', answer: 'trapèze', dims: { trapezoidKind: 'isosceles' } },
  { figure: 'parallelogram', answer: 'parallélogramme' },
  { figure: 'rhombus', answer: 'losange' },
  { figure: 'pentagon', answer: 'pentagone' },
  { figure: 'circle', answer: 'cercle' },
  { figure: 'oval', answer: 'ovale' },
]

const NAMING_FORMS = [
  ['square', 'carré'], ['rectangle', 'rectangle'], ['triangle', 'triangle'], ['rhombus', 'losange'],
  ['circle', 'cercle'], ['oval', 'ovale'], ['trapezoid', 'trapèze'], ['pentagon', 'pentagone'],
  ['hexagon', 'hexagone'], ['parallelogram', 'parallélogramme'], ['dart', 'fer de lance'], ['kite', 'cerf-volant'],
] as const satisfies readonly (readonly [Figure, string])[]

export const SCHOOL_NAMING_COUNT = NAMING_FORMS.length
export const SCHOOL_NAMING_INK = '#333333'
const namingColors = ['#285c9e', '#008175', '#904286', '#b45124', '#9c2745', '#536d20',
  '#663ca6', '#3c8599', '#976c12', '#bd305f', '#2d7452', '#3559ab']
export const schoolNamedPolygons = {
  pentagon: [[0, -1], [.95, -.31], [.59, .81], [-.59, .81], [-.95, -.31]],
  hexagon: [[-1, 0], [-.5, -.866], [.5, -.866], [1, 0], [.5, .866], [-.5, .866]],
  dart: [[0, -1.05], [1, .72], [0, .24], [-1, .72]],
  kite: [[0, -1], [.8, -.35], [0, 1], [-.8, -.35]],
} as const

type PropertyFigure = {
  figure: Figure
  name: string
  corners: number
  pairs: number
  axes: number | '∞'
  dims?: FigureDims
}

const PROPERTIES: readonly PropertyFigure[] = [
  { figure: 'square', name: 'Carré', corners: 4, pairs: 2, axes: 4 },
  { figure: 'triangle', dims: { triangleKind: 'equilateral' }, name: 'Triangle équilatéral', corners: 3, pairs: 0, axes: 3 },
  { figure: 'trapezoid', dims: { trapezoidKind: 'scalene' }, name: 'Trapèze quelconque', corners: 4, pairs: 1, axes: 0 },
  { figure: 'rectangle', name: 'Rectangle', corners: 4, pairs: 2, axes: 2 },
  { figure: 'triangle', dims: { triangleKind: 'right' }, name: 'Triangle rectangle', corners: 3, pairs: 0, axes: 0 },
  { figure: 'oval', name: 'Ellipse', corners: 0, pairs: 0, axes: 2 },
  { figure: 'trapezoid', dims: { trapezoidKind: 'isosceles' }, name: 'Trapèze isocèle', corners: 4, pairs: 1, axes: 1 },
  { figure: 'rhombus', name: 'Losange', corners: 4, pairs: 2, axes: 2 },
  { figure: 'parallelogram', name: 'Parallélogramme', corners: 4, pairs: 2, axes: 0 },
  { figure: 'triangle', dims: { triangleKind: 'isosceles' }, name: 'Triangle isocèle', corners: 3, pairs: 0, axes: 1 },
  { figure: 'trapezoid', dims: { trapezoidKind: 'rectangle' }, name: 'Trapèze rectangle', corners: 4, pairs: 1, axes: 0 },
  { figure: 'triangle', dims: { triangleKind: 'scalene' }, name: 'Triangle quelconque', corners: 3, pairs: 0, axes: 0 },
  { figure: 'circle', name: 'Cercle', corners: 0, pairs: 0, axes: '∞' },
]

export function figurePropertyLines(item: Pick<MathItem, 'figure' | 'dims'>): NonNullable<MathItem['propertyLines']> {
  const { figure, dims } = item
  const model = PROPERTIES.find(model => model.figure === figure &&
    (figure !== 'triangle' || model.dims?.triangleKind === (dims?.triangleKind ?? 'scalene')) &&
    (figure !== 'trapezoid' || model.dims?.trapezoidKind === (dims?.trapezoidKind ?? 'scalene')))
  if (!model) return []
  const { corners, pairs, axes } = model
  return [corners, corners, pairs, axes === '∞' ? 'Une infinité' : axes, corners]
    .map((answer, i) => ({ label: FIGURE_PROPERTY_LABELS[i]!, answer: String(answer) }))
}

function propertyItem(fig: PropertyFigure): MathItem {
  const item: Pick<MathItem, 'figure' | 'dims'> = { figure: fig.figure, dims: fig.dims }
  const propertyLines = figurePropertyLines(item)
  return { ...item, layout: 'geo', propertyLines, answer: propertyLines.map(({ label, answer }) => label + ' : ' + answer).join(' · ') }
}

export function tryGenerateFigure(typeId: string, index: number): MathItem | null {
  if (typeId === 'figures-nommer') {
    const fig = NAMES[index % NAMES.length]!
    return {
      layout: 'geo',
      figure: fig.figure,
      dims: fig.dims,
      answer: fig.answer,
    }
  }
  if (typeId === FIGURE_PROPERTIES) return propertyItem(PROPERTIES[index % PROPERTIES.length]!)
  return null
}

export function schoolFigureChoices(typeId: string): { label: string; item: MathItem }[] {
  if (typeId === 'figures-nommer') return NAMING_FORMS.map(([figure, answer]) => ({ label: answer, item: { layout: 'geo', figure, answer } }))
  if (typeId !== FIGURE_PROPERTIES) return []
  return PROPERTIES.map(fig => ({ label: fig.name, item: propertyItem(fig) }))
}

export type FigureAppearance = { color: string; scale: number; angle: number; proportion: number; outline?: boolean; offsetX?: number; offsetY?: number }

export function schoolNamingFigures(count: number, rng: Rng): MathItem[] {
  const scales = shuffle(rng, [.48, .53, .57, .61, .65, .7, .74, .78, .82, .86, .9, .94])
  const outlines = shuffle(rng, NAMING_FORMS.map((_, index) => index < NAMING_FORMS.length / 2))
  const figures = shuffle(rng, NAMING_FORMS).slice(0, count).map(([figure, answer], index) => ({
    layout: 'geo' as const, figure, answer,
    figureAppearance: {
      scale: scales[index]!,
      angle: int(rng, -170, 170),
      proportion: int(rng, 49, 75) / 100,
      outline: outlines[index],
      offsetX: int(rng, -18, 18), offsetY: int(rng, -18, 18),
    },
  }))
  const colors = shuffle(rng, namingColors)
  return figures.map(({ figureAppearance, ...figure }, index) => ({
    ...figure, figureAppearance: { ...figureAppearance, color: colors[index]! },
  }))
}
