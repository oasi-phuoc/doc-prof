import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { pick, shuffle, type Rng } from './rng'

type Point = readonly [number, number]
type Contour = { name: string; family: 'convex' | 'concave' | 'open' | 'curved'; mark: DrawingMark }

export const FIGURE_CONTOURS = 'figures-contours-polygones'
export const CONTOURS_PER_SHEET = 2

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

const openPolygons: Point[][] = [
  [[-11, -10], [11, -2], [8, 9], [-11, 12]],
  ...convex,
  ...concave,
  [[-11, -11], [11, -11], [11, 11], [-11, 11]],
  [[-7, -9], [13, -9], [7, 9], [-13, 9]],
  [[-11, 11], [-11, -3], [0, -13], [11, -3], [11, 11]],
  [[-11, -9], [5, -9], [12, -3], [12, 7], [-4, 11], [-12, 3]],
  [[-11, -9], [4, -9], [4, -3], [12, -3], [12, 10], [-11, 10]],
  [[-12, -11], [12, -11], [12, 11], [5, 11], [5, -4], [-5, -4], [-5, 11], [-12, 11]],
]

function gapInSide(points: readonly Point[], side: number): Point[] {
  const next = (side + 1) % points.length
  const [x1, y1] = points[side]!
  const [x2, y2] = points[next]!
  const halfGap = 1.6 / Math.hypot(x2 - x1, y2 - y1)
  const along = (ratio: number): Point => [x1 + ratio * (x2 - x1), y1 + ratio * (y2 - y1)]
  // Follow the whole perimeter, apart from a 3.2-unit gap inside a side.
  return [along(.5 + halfGap), ...points.slice(next), ...points.slice(0, next), along(.5 - halfGap)]
}

const openContours: Contour[] = openPolygons.flatMap((points, index) => {
  const sides = points.map(([x, y], side) => {
    const [u, v] = points[(side + 1) % points.length]!
    return { side, length: Math.hypot(u - x, v - y) }
  }).sort((a, b) => b.length - a.length)
  return sides.slice(0, 2).map(({ side }, variant) => {
    const opened = gapInSide(points, side)
    const angle = (index % 2 ? -1 : 1) * Math.PI / 9
    const cos = Math.cos(angle)
    const sin = Math.sin(angle)
    return {
      name: `Ligne ouverte ${index * 2 + variant + 1}`,
      family: 'open',
      mark: { kind: 'line', points: variant === 0 ? opened : opened.map(([x, y]) => [x * cos - y * sin, x * sin + y * cos]) },
    }
  })
})

// These affine transforms preserve corners, convexity and which ends meet.
const variations = [
  [1, 1, 0, 0], [.82, 1.07, .13, 0], [1.1, .76, -.12, 0],
  [1.04, .95, 0, .17], [.93, 1.02, -.14, -.13], [1.02, .81, .22, .07],
] as const

function polygonVariants(templates: Point[][], family: 'convex' | 'concave', count: number, name: string): Contour[] {
  return templates.flatMap((points, i) => variations.slice(0, count).map(([sx, sy, skewX, skewY], j) => ({
    name: `${name} ${i * count + j + 1}`,
    family,
    mark: { kind: 'polygon', fill: 'none',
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

// Rounded silhouettes remain closed even when some sides are straight.
const roundedProfiles = [
  ['Goutte', 11, 1, (height: number) => `M 0 ${-height} C 3 -8 10 -4 10 3 C 10 9 5 12 0 12 C -5 12 -10 9 -10 3 C -10 -4 -3 -8 0 ${-height} Z`],
  ['Cœur', -7, 1, (dip: number) => `M 0 ${dip} C -4 -14 -13 -12 -13 -5 C -13 2 -5 8 0 12 C 5 8 13 2 13 -5 C 13 -12 4 -14 0 ${dip} Z`],
  ['Haricot', 1, 1, (notch: number) => `M -12 -1 C -13 -8 -6 -13 0 -9 C 5 ${notch} 7 ${notch} 10 -4 C 15 -7 13 7 8 10 C 1 14 -11 8 -12 -1 Z`],
  ['Nuage', -12, 1, (rise: number) => `M -12 1 C -14 -4 -10 -8 -6 -7 C -5 ${rise} 2 ${rise} 5 -7 C 12 -9 15 -1 11 3 C 13 8 6 11 2 8 C -3 12 -11 9 -12 1 Z`],
  ['Capsule', 4, .6, (height: number) => `M -7 ${-height} H 7 A ${height} ${height} 0 0 1 7 ${height} H -7 A ${height} ${height} 0 0 1 -7 ${-height} Z`],
] as const

const roundedContours: Contour[] = roundedProfiles.flatMap(([name, start, step, outline]) =>
  Array.from({ length: 5 }, (_, index) => ({
    name: `${name} ${index + 1}`, family: 'curved',
    mark: { kind: 'path', at: [0, 0], d: outline(start + index * step) },
  })),
)

// Keep these first four indices for previously saved figures and the theory diagram.
const original: Contour[] = [
  { name: 'Triangle', family: 'convex', mark: { kind: 'polygon', points: [[-6, -12], [12, 7], [-13, 11]], fill: '#d7e4b7' } },
  { name: 'Cercle', family: 'curved', mark: { kind: 'circle', at: [0, 0], radius: 11, fill: 'none', outline: true } },
  openContours[0]!,
  { name: 'Pentagone', family: 'convex', mark: { kind: 'polygon', points: [[-13, -3], [-3, -13], [12, -7], [10, 8], [-9, 11]], fill: '#f4cdb6' } },
]

export const contourBank: readonly Contour[] = [
  ...original,
  ...polygonVariants(convex, 'convex', 6, 'Polygone convexe'),
  ...polygonVariants(concave, 'concave', 5, 'Polygone non convexe'),
  ...openContours.slice(1, 25),
  ...ovals, ...puddles,
  // Append the new shapes after the original entries so saved indices keep their family.
  ...openContours.slice(25),
  ...roundedContours,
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
