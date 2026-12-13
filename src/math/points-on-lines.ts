import { createRng, int, pick, shuffle, type Rng } from './rng'
import { segmentColors } from './measured-segments'
import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import type { Difficulty } from './types'

export const POINTS_ON_LINES = 'grandeurs-sur-la-ligne'
export const POINT_FIGURES_PER_SHEET = 2
export const POINT_DISTANCE_MIN = 5
export const POINT_DISTANCE_MIN_CROSS = 11
export const POINT_DISTANCE_MAX_CROSS = 30
export const POINT_DISTANCE_MAX_STRAIGHT = 50

type Point = readonly [number, number]
type Pair<T> = [T, T]
export type PointsOnLines = {
  crossing: boolean
  distances: Pair<number>
  points: Pair<string>
  lines: Pair<string>
  rotation: number
  opening?: number
  compact?: boolean
}

const cm = (mm: number) => `${String(Number((mm / 10).toFixed(2))).replace('.', ',')} cm`

export function buildPointsOnLines(settings: PointsOnLines, crossingHeight = settings.compact ? 67 : 75): MeasurementWorkshop {
  const { crossing, points, lines, distances, rotation, opening = 90, compact } = settings
  const width = compact ? 119 : 164, height = crossing ? crossingHeight : 12
  const angle = rotation * Math.PI / 180
  const angles = crossing ? [angle, angle - opening * Math.PI / 180] : [Math.PI, 0]
  const shortLength = 10
  const relative = (direction: number, length: number): Point => [Math.cos(direction) * length, Math.sin(direction) * length]
  const span = (lineLength: number) => angles.flatMap(direction => [relative(direction, -shortLength), relative(direction, lineLength)])
  const min = (points: Point[], axis: 0 | 1) => Math.min(...points.map(point => point[axis]))
  const max = (points: Point[], axis: 0 | 1) => Math.max(...points.map(point => point[axis]))
  let longLength = Math.max(width, height)
  if (crossing) {
    for (let endpoints = span(longLength);
      max(endpoints, 0) - min(endpoints, 0) > width - 18 || max(endpoints, 1) - min(endpoints, 1) > height - 12;
      endpoints = span(--longLength)) { /* Réserve la place pour les lettres des droites. */ }
  }
  const extremes = span(longLength)
  const center: Point = crossing
    ? [(width - min(extremes, 0) - max(extremes, 0)) / 2, (height - min(extremes, 1) - max(extremes, 1)) / 2]
    : [width / 2, height / 2]
  const marks: DrawingMark[] = []
  const dot = (at: Point, fill: string, solution = false): DrawingMark => ({ kind: 'circle', at, fill, radius: .7, solution })
  const label = (at: Point, text: string, fill?: string, solution = false): DrawingMark => ({ kind: 'text', at, text, fill, solution })
  const dark = '#16283a'
  const endpoint = (angle: number, length: number): Point =>
    [center[0] + Math.cos(angle) * length, center[1] + Math.sin(angle) * length]

  if (crossing) {
    angles.forEach((direction, i) => {
      const color = segmentColors[i]
      const end = endpoint(direction, longLength)
      marks.push({ kind: 'line', points: [endpoint(direction, -shortLength), end], stroke: color, emphasis: true },
        label([end[0] + Math.cos(direction) * 4, end[1] + Math.sin(direction) * 1.5 + 1], lines[i]!, color))
    })
  } else {
    marks.push({ kind: 'line', points: [[6, center[1]], [width - 6, center[1]]], stroke: segmentColors[0], emphasis: true },
      label([width - 7, center[1] - 3], lines[0], segmentColors[0]))
  }
  marks.push(dot(center, dark), label(crossing ? [center[0] - 4.5, center[1] + 1] : [center[0], center[1] - 2.8], 'O'))

  const pair = angles.map((direction, i) => endpoint(direction, distances[i]!))
  pair.forEach(([x, y], i) => {
    const color = segmentColors[crossing ? i : 0]!
    const direction = angles[i]!
    marks.push(dot([x, y], color, true),
      label([x + (crossing ? Math.sin(direction) * 3.4 : 0), y - (crossing ? Math.cos(direction) * 3.4 : 3)], points[i]!, color, true))
  })

  const distance = Math.hypot(pair[1]![0] - pair[0]![0], pair[1]![1] - pair[0]![1])
  const rounded = Math.round(distance * 10) / 10
  return { width, height, physical: true, pointDistances: settings, marks, questions: [
    ...points.map((point, i) => ({
      prompt: crossing
        ? `Placez ${point} sur la droite ${lines[i]} à ${cm(distances[i]!)} de O${distances[i]! <= shortLength ? ', du côté de la lettre ' + lines[i] : ''}.`
        : `Placez ${point} sur la droite ${lines[0]} à ${cm(distances[i]!)} ${i === 0 ? 'à gauche' : 'à droite'} de O.`,
      solution: `${point} est placé sur la droite ${lines[crossing ? i : 0]}.`,
    })),
    { prompt: 'Quelle est la distance entre les deux points ?',
      solution: `${points.join('')} ${Math.abs(distance - rounded) < 1e-6 ? '=' : '≈'} ${cm(rounded)}.` },
  ] }
}

export function pointsAtDistance(rng: Rng, _level: Difficulty, index: number, compact = false): MeasurementWorkshop {
  const crossing = index % 2 === 1
  const straight = pick(rng, [20, 25, 30, 35])
  const [first, second] = shuffle(rng, pick(rng, [[15, 20], [18, 24], [20, 21], [21, 28]]))
  const [a, b] = shuffle(rng, [...'ABCDEFGHJKLMNPQRSTUVWXYZ'])
  const [d, p] = shuffle(rng, [...'abcdefghkmnpqrstuvxyz'])
  return buildPointsOnLines({ crossing, distances: crossing ? [first!, second!] : [straight, straight],
    points: [a!, b!], lines: [d!, p!], rotation: crossing ? int(rng, -180, 179) : 0,
    opening: crossing ? pick(rng, [40, 55, 70, 90, 110, 125, 140]) : undefined, compact })
}

export function restorePointsOnLines(workshop: MeasurementWorkshop, generated?: PointsOnLines): MeasurementWorkshop {
  if (workshop.pointDistances) {
    const compact = generated?.compact ?? workshop.pointDistances.compact
    return workshop.pointDistances.compact === compact && compact !== undefined ? workshop
      : buildPointsOnLines({ ...workshop.pointDistances, compact: compact ?? false })
  }
  const fallback = generated ?? pointsAtDistance(createRng(27), 'facile', 0).pointDistances!
  const [a, b, c, d] = workshop.marks.flatMap(mark => mark.kind === 'circle' && mark.solution ? [mark.at] : [])
  if (!a || !b) return buildPointsOnLines(fallback)
  const horizontal = Math.abs(b[0] - a[0]) / 2
  const distances: Pair<number> = c && d ? [Math.min(horizontal, POINT_DISTANCE_MAX_CROSS), Math.abs(d[1] - c[1]) / 2]
    : [horizontal, horizontal]
  return buildPointsOnLines({ ...fallback, distances, crossing: Boolean(c && d), rotation: fallback.rotation || 30 })
}
