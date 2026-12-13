import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { pick, shuffle, type Rng } from './rng'

type Point = readonly [number, number]
type Contour = { name: string; family: 'convex' | 'concave' | 'open' | 'curved'; mark: DrawingMark }

export const FIGURE_CONTOURS = 'figures-contours-polygones'
export const CONTOURS_PER_SHEET = 2

// Keep these first four indices for previously saved figures and the theory diagram.
const original: Contour[] = [
  { name: 'Triangle', family: 'convex', mark: { kind: 'polygon', points: [[-6, -12], [12, 7], [-13, 11]], fill: '#d7e4b7' } },
  { name: 'Cercle', family: 'curved', mark: { kind: 'circle', at: [0, 0], radius: 11, fill: 'none', outline: true } },
  { name: 'Ligne ouverte', family: 'open', mark: { kind: 'line', points: [[-11, -10], [11, -2], [8, 9], [-11, 12], [-10, 1]] } },
  { name: 'Pentagone', family: 'convex', mark: { kind: 'polygon', points: [[-13, -3], [-3, -13], [12, -7], [10, 8], [-9, 11]], fill: '#f4cdb6' } },
]

const convex: Point[][] = [
  [[-12, 9], [0, -12], [12, 9]],
  [[-10, -9], [12, 9], [-10, 9]],
  [[-12, -7], [12, -7], [12, 7], [-12, 7]],
  [[0, -12], [10, 0], [0, 12], [-10, 0]],
  [[-7, -9], [7, -9], [12, 9], [-12, 9]],
  [[-12, -3], [-4, -11], [8, -8], [12, 3], [5, 10], [-9, 8]],
  [[-12, -4], [-6, -10], [6, -10], [12, -4], [12, 4], [6, 10], [-6, 10], [-12, 4]],
  [[-12, -4], [-5, -11], [5, -11], [12, -4], [9, 6], [0, 12], [-9, 6]],
]

const concave: Point[][] = [
  [[-11, 10], [0, -12], [11, 10], [0, 4]],
  [[-12, -8], [12, -8], [9, 10], [0, 3], [-9, 10]],
  [[-11, -11], [-4, -11], [-4, 4], [11, 4], [11, 11], [-11, 11]],
  [[-12, -10], [-5, -10], [-5, 3], [5, 3], [5, -10], [12, -10], [12, 10], [-12, 10]],
  [[-6, -11], [7, -11], [1, -2], [10, -2], [-6, 12], [-2, 2], [-10, 2]],
  [[-12, -10], [12, -10], [12, -4], [4, -4], [4, 11], [-4, 11], [-4, -4], [-12, -4]],
  [[-4, -12], [4, -12], [4, -4], [12, -4], [12, 4], [4, 4], [4, 12], [-4, 12], [-4, 4], [-12, 4], [-12, -4], [-4, -4]],
  Array.from({ length: 10 }, (_, i) => {
    const angle = (i / 5 - .5) * Math.PI
    const radius = i % 2 ? 6 : 12
    return [radius * Math.cos(angle), radius * Math.sin(angle)]
  }),
  [[-11, 11], [-11, 4], [-4, 4], [-4, -3], [3, -3], [3, -10], [11, -10], [11, 11]],
  [[-11, -5], [0, -5], [0, -11], [12, 0], [0, 11], [0, 5], [-11, 5]],
]

const open: Point[][] = [
  [[-12, 6], [-6, -8], [0, 6], [6, -8], [12, 6]],
  [[-11, 9], [-11, 3], [-4, 3], [-4, -3], [3, -3], [3, -9], [11, -9]],
  [[-7, 9], [-11, 1], [-5, -10], [8, -10], [12, 0], [6, 9]],
  [[-11, -9], [8, -9], [8, 9], [-11, 9], [-11, 1]],
]

// These affine transforms preserve corners, convexity and which ends meet.
const variations = [
  [1, 1, 0, 0], [.82, 1.07, .13, 0], [1.1, .76, -.12, 0],
  [1.04, .95, 0, .17], [.93, 1.02, -.14, -.13], [1.02, .81, .22, .07],
] as const

function polygonVariants(templates: Point[][], family: Contour['family'], count: number, name: string): Contour[] {
  return templates.flatMap((points, i) => variations.slice(0, count).map(([sx, sy, skewX, skewY], j) => ({
    name: `${name} ${i * count + j + 1}`,
    family,
    mark: { kind: family === 'open' ? 'line' : 'polygon', fill: 'none',
      points: points.map(([x, y]) => [sx * x + skewX * y, sy * y + skewY * x]) },
  })))
}

const ovals: Contour[] = Array.from({ length: 8 }, (_, i) => {
  const rx = i < 4 ? 12 : 7 + (i % 4)
  const ry = i < 4 ? 6.5 + i : 12
  return { name: `Ovale ${i + 1}`, family: 'curved', mark: { kind: 'path', at: [0, 0],
    d: `M ${-rx} 0 A ${rx} ${ry} 0 1 0 ${rx} 0 A ${rx} ${ry} 0 1 0 ${-rx} 0 Z` } }
})

const puddles: Contour[] = Array.from({ length: 16 }, (_, i) => {
  const dip = i % 4 + 1, rise = Math.floor(i / 4)
  return { name: `Flaque ${i + 1}`, family: 'curved', mark: { kind: 'path', at: [0, 0],
    d: `M -12 0 C -12 -10 -6 ${-10 - rise} -2 -5 C 1 ${-5 + dip} 3 ${-11 + rise} 8 -9 C 14 -8 14 4 9 7 C 5 12 1 ${5 + dip} -3 8 C -9 13 -12 6 -12 0 Z` } }
})

export const contourBank: readonly Contour[] = [
  ...original,
  ...polygonVariants(convex, 'convex', 6, 'Polygone convexe'),
  ...polygonVariants(concave, 'concave', 5, 'Polygone non convexe'),
  ...polygonVariants(open, 'open', 6, 'Ligne ouverte'),
  ...ovals, ...puddles,
]

const polygon = ({ family }: Contour) => family === 'convex' || family === 'concave'
const indicesWhere = (predicate: (contour: Contour) => boolean) => contourBank.flatMap((contour, i) => predicate(contour) ? [i] : [])
const polygons = indicesWhere(polygon)
const openLines = indicesWhere(({ family }) => family === 'open')
const curvedContours = indicesWhere(({ family }) => family === 'curved')
const closedContours = [...polygons, ...curvedContours]

function place(mark: DrawingMark, x: number): DrawingMark {
  const offset = ([u, v]: Point): Point => [u + x, v + 20]
  return 'points' in mark ? { ...mark, points: mark.points.map(offset) } : { ...mark, at: offset(mark.at) }
}

export function buildContours(values: number[]): MeasurementWorkshop {
  const contours = values.map(i => contourBank[i]!)
  const letters = 'ABCDE'.slice(0, values.length).split('')
  const polygonLetters = letters.filter((_, i) => polygon(contours[i]!))
  const openLetter = letters[contours.findIndex(({ family }) => family === 'open')]!
  const countedIndex = values.length === 4 && values.includes(3) ? values.indexOf(3) : contours.findIndex(polygon)
  const counted = contours[countedIndex]!
  const countedLetter = letters[countedIndex]!
  const sides = 'points' in counted.mark ? counted.mark.points.length : 0
  return {
    values, width: 36 * letters.length, height: 44,
    marks: contours.flatMap(({ mark }, i) => {
      const x = 18 + 36 * i
      return [place(mark, x), { kind: 'text', at: [x, 40], text: letters[i]! } as const]
    }),
    questions: [
      { prompt: 'Quelle ligne est ouverte ?', solution: openLetter, choiceTable: { letters, checked: [openLetter] } },
      { prompt: 'Quels dessins sont des polygones ?', solution: polygonLetters.join(' et '), choiceTable: { letters, checked: polygonLetters } },
      { prompt: `Combien de côtés a le polygone ${countedLetter} ?`, solution: `${sides} côtés` },
    ],
  }
}

export function drawContours(rng: Rng): MeasurementWorkshop {
  const required = [pick(rng, polygons), pick(rng, openLines), pick(rng, curvedContours)]
  const extra = shuffle(rng, closedContours.filter(i => !required.includes(i))).slice(0, 2)
  return buildContours(shuffle(rng, [...required, ...extra]))
}

export function contourValues(workshop: MeasurementWorkshop): number[] {
  return workshop.values ?? workshop.marks.flatMap(mark => mark.kind === 'line' ? [2] : mark.kind === 'circle' ? [1]
    : mark.kind === 'polygon' ? [mark.points.length === 3 ? 0 : 3] : [])
}
