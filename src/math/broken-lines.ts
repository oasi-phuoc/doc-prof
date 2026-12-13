import { fmt } from './column-arith'
import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { createRng, int, shuffle, type Rng } from './rng'

export const BROKEN_LINES = 'grandeurs-comparer-trajets'
export const BROKEN_LINES_INSTRUCTION = 'Mesurez les deux lignes.'
export const BROKEN_LINE_MIN_SEGMENTS = 5
export const BROKEN_LINE_MAX_SEGMENTS = 10

export type BrokenLines = {
  seed: number
  counts: [number, number]
  unit: 'cm' | 'mm'
  shortest: boolean
  difference: boolean
  compact: boolean
  expanded?: boolean
  colors?: [string, string]
}

type Point = readonly [number, number]
type Route = { points: Point[]; length: number }
const routeColors = ['#196c96', '#ac442f', '#27704e', '#7547a8', '#a35a14', '#a0366f', '#00747a', '#474a9c']

function foldedRoute(rng: Rng, across: number, along: number, count: number, spread: number, varied: boolean): Route {
  const step = (along - 18) / count
  const firstSide = int(rng, 0, 1)
  const fold = varied ? int(rng, 2, count - 1) : -1
  const targetX = (i: number) => {
    const inset = Math.max(3, (1 - spread) * across / 2 + (varied ? int(rng, -4, 4) : 0) + (i === fold ? across * .15 : 0))
    return (i + firstSide) % 2 ? across - inset : inset
  }
  const heights = Array.from({ length: count + 1 }, (_, i) =>
    9 + i * step + (varied && i > 0 && i < count ? (rng() - .5) * 1.32 * step : 0))
  if (varied) heights[fold] = Math.max(heights[fold - 2]! + step * .36, heights[fold - 1]! + int(rng, -4, 4))
  const points: Point[] = [[targetX(0), heights[0]!]]
  let length = 0
  for (let i = 1; i <= count; i++) {
    const [x, y] = points[i - 1]!
    const nextY = heights[i]!
    const dx = targetX(i) - x, dy = nextY - y
    const measure = Math.max(Math.floor(Math.abs(dy)) + 1, Math.round(Math.hypot(dx, dy)))
    const exactDx = Math.sign(dx) * Math.sqrt(measure * measure - dy * dy)
    points.push([x + exactDx, nextY])
    length += measure
  }
  return { points, length }
}

function crossing(points: readonly Point[]) {
  const side = ([ax, ay]: Point, [bx, by]: Point, [x, y]: Point) => (bx - ax) * (y - ay) - (by - ay) * (x - ax)
  return points.slice(1).some((b, i) => {
    const a = points[i]!
    return points.slice(i + 3).some((d, j) => {
      const c = points[i + j + 2]!
      return side(a, b, c) * side(a, b, d) <= 0 && side(c, d, a) * side(c, d, b) <= 0
    })
  })
}

function drawRoute(rng: Rng, across: number, along: number, count: number, spread: number) {
  for (let i = 0; i < 16; i++) {
    const route = foldedRoute(rng, across, along, count, spread, true)
    if (!crossing(route.points)) return route
  }
  return foldedRoute(rng, across, along, count, spread, false)
}

export function buildBrokenLines(brokenLines: BrokenLines, previousColors?: readonly string[]): MeasurementWorkshop {
  const { seed, counts, unit, shortest, difference, compact, expanded } = brokenLines
  const rng = createRng(seed)
  const palette = shuffle(createRng(seed + 37), routeColors.filter(color => !previousColors?.includes(color)))
  const colors = !previousColors && brokenLines.colors ? brokenLines.colors : [palette[0]!, palette[1]!] as [string, string]
  const width = compact ? 128 : 168
  const height = compact ? (expanded ? 94 : 68) : (expanded ? 168 : 120)
  const vertical = int(rng, 0, 1) === 0
  const along = vertical ? height : width
  const frameAcross = vertical ? width : height
  const across = frameAcross * (int(rng, 63, 77) / 100)
  const first = drawRoute(rng, across, along, counts[0], .65 + rng() * .16)
  let second = drawRoute(rng, across, along, counts[1], .65 + rng() * .16)
  if (Math.abs(first.length - second.length) < 12) {
    // Un écart visible évite qu’une petite imprécision de mesure change le classement.
    const shorterRoute = drawRoute(rng, across, along, counts[1], .45)
    const longerRoute = drawRoute(rng, across, along, counts[1], .81)
    second = Math.abs(first.length - shorterRoute.length) > Math.abs(first.length - longerRoute.length) ? shorterRoute : longerRoute
  }
  const marks = [first, second].flatMap((route, i): DrawingMark[] => {
    const backwards = int(rng, 0, 1) === 1
    const color = colors[i]!
    const points = route.points.map(([u, v]): Point => {
      const x = u + (frameAcross - across) * i, y = backwards ? along - v : v
      return vertical ? [x, y] : [y, x]
    })
    const [x, y] = points[0]!
    const offset = backwards ? 5 : -5
    return [
      { kind: 'line', points, stroke: color, emphasis: true },
      ...points.map((at): DrawingMark => ({ kind: 'circle', at, radius: .8, fill: color })),
      { kind: 'text', at: vertical ? [x, y + offset + 1] : [x + offset, y + 1], text: i === 0 ? 'A' : 'B', fill: color },
    ]
  })
  const measured = (mm: number) => fmt(unit === 'mm' ? mm : mm / 10)
  const answer = (first.length < second.length) === shortest ? 'A' : 'B'
  const result = difference ? Math.abs(first.length - second.length) : first.length + second.length
  return { width, height, physical: true, brokenLines: { ...brokenLines, colors }, marks, questions: [
    { prompt: 'La ligne A mesure', solution: measured(first.length) },
    { prompt: 'La ligne B mesure', solution: measured(second.length) },
    { prompt: `Quelle ligne est la plus ${shortest ? 'courte' : 'longue'} ?`, solution: answer },
    { prompt: `Quelle est la ${difference ? 'différence' : 'somme'} des longueurs des deux lignes ?`, solution: measured(result) },
  ] }
}

export function drawBrokenLines(rng: Rng, compact: boolean) {
  return buildBrokenLines({ seed: int(rng, 1, 1_000_000), compact,
    counts: [int(rng, BROKEN_LINE_MIN_SEGMENTS, BROKEN_LINE_MAX_SEGMENTS), int(rng, BROKEN_LINE_MIN_SEGMENTS, BROKEN_LINE_MAX_SEGMENTS)],
    unit: int(rng, 0, 1) ? 'cm' : 'mm', shortest: int(rng, 0, 1) === 1, difference: int(rng, 0, 1) === 1 })
}
