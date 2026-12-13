import { int, shuffle, type Rng } from './rng'
import type { Figure, FigureDims, MathItem } from './types'

type Line = { label: string; answer: string }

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

function lines(rows: Line[]): MathItem['propertyLines'] {
  return rows
}

const PROPERTIES: { figure: Figure; dims?: FigureDims; rows: Line[] }[] = [
  {
    figure: 'square',
    rows: [
      { label: 'Nom', answer: 'carré' },
      { label: 'Côtés égaux', answer: '4' },
      { label: 'Angles droits', answer: '4' },
      { label: 'Axes de symétrie', answer: '4' },
    ],
  },
  {
    figure: 'rectangle',
    rows: [
      { label: 'Nom', answer: 'rectangle' },
      { label: 'Côtés égaux', answer: 'côtés opposés' },
      { label: 'Angles droits', answer: '4' },
      { label: 'Axes de symétrie', answer: '2' },
    ],
  },
  {
    figure: 'rhombus',
    rows: [
      { label: 'Nom', answer: 'losange' },
      { label: 'Côtés égaux', answer: '4' },
      { label: 'Angles opposés', answer: 'égaux' },
      { label: 'Axes de symétrie', answer: '2' },
    ],
  },
  {
    figure: 'parallelogram',
    rows: [
      { label: 'Nom', answer: 'parallélogramme' },
      { label: 'Côtés égaux', answer: 'côtés opposés' },
      { label: 'Angles droits', answer: '0' },
      { label: 'Axes de symétrie', answer: '0' },
    ],
  },
  {
    figure: 'circle',
    rows: [
      { label: 'Nom', answer: 'cercle' },
      { label: 'Côtés', answer: '0' },
      { label: 'Angles droits', answer: '0' },
      { label: 'Axes de symétrie', answer: 'une infinité' },
    ],
  },
  {
    figure: 'oval',
    rows: [
      { label: 'Nom', answer: 'ovale' },
      { label: 'Côtés', answer: '0' },
      { label: 'Axes de symétrie', answer: '2' },
    ],
  },
  {
    figure: 'triangle',
    dims: { triangleKind: 'equilateral' },
    rows: [
      { label: 'Nom', answer: 'triangle équilatéral' },
      { label: 'Côtés égaux', answer: '3' },
      { label: 'Angles droits', answer: '0' },
      { label: 'Axes de symétrie', answer: '3' },
    ],
  },
  {
    figure: 'triangle',
    dims: { triangleKind: 'isosceles' },
    rows: [
      { label: 'Nom', answer: 'triangle isocèle' },
      { label: 'Côtés égaux', answer: '2' },
      { label: 'Angles droits', answer: '0' },
      { label: 'Axes de symétrie', answer: '1' },
    ],
  },
  {
    figure: 'triangle',
    dims: { triangleKind: 'right' },
    rows: [
      { label: 'Nom', answer: 'triangle rectangle' },
      { label: 'Côtés égaux', answer: '0' },
      { label: 'Angles droits', answer: '1' },
      { label: 'Axes de symétrie', answer: '0' },
    ],
  },
  {
    figure: 'triangle',
    dims: { triangleKind: 'scalene' },
    rows: [
      { label: 'Nom', answer: 'triangle quelconque' },
      { label: 'Côtés égaux', answer: '0' },
      { label: 'Angles droits', answer: '0' },
      { label: 'Axes de symétrie', answer: '0' },
    ],
  },
  {
    figure: 'trapezoid',
    dims: { trapezoidKind: 'rectangle' },
    rows: [
      { label: 'Nom', answer: 'trapèze rectangle' },
      { label: 'Côtés parallèles', answer: '1 paire' },
      { label: 'Angles droits', answer: '2' },
      { label: 'Axes de symétrie', answer: '0' },
    ],
  },
  {
    figure: 'trapezoid',
    dims: { trapezoidKind: 'isosceles' },
    rows: [
      { label: 'Nom', answer: 'trapèze isocèle' },
      { label: 'Côtés parallèles', answer: '1 paire' },
      { label: 'Côtés non parallèles', answer: 'égaux' },
      { label: 'Angles droits', answer: '0' },
      { label: 'Axes de symétrie', answer: '1' },
    ],
  },
  {
    figure: 'trapezoid',
    dims: { trapezoidKind: 'scalene' },
    rows: [
      { label: 'Nom', answer: 'trapèze quelconque' },
      { label: 'Côtés parallèles', answer: '1 paire' },
      { label: 'Angles droits', answer: '0' },
      { label: 'Axes de symétrie', answer: '0' },
    ],
  },
]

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
  if (typeId === 'figures-proprietes') {
    const fig = PROPERTIES[index % PROPERTIES.length]!
    return {
      layout: 'geo',
      figure: fig.figure,
      dims: fig.dims,
      propertyLines: lines(fig.rows),
      answer: fig.rows.map((row) => `${row.label} : ${row.answer}`).join(' · '),
    }
  }
  return null
}

export function schoolFigureChoices(typeId: string): { label: string; item: MathItem }[] {
  if (typeId === 'figures-nommer') return NAMING_FORMS.map(([figure, answer]) => ({ label: answer, item: { layout: 'geo', figure, answer } }))
  if (typeId !== 'figures-proprietes') return []
  return PROPERTIES.map((_, index) => {
    const item = tryGenerateFigure(typeId, index)!
    return { label: item.propertyLines?.[0]?.answer ?? item.answer, item }
  })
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
