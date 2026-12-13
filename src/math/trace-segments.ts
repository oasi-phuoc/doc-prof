import { fmt } from './column-arith'
import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { segmentColors } from './measured-segments'
import { createRng, int, pick, shuffle, type Rng } from './rng'

type Point = readonly [number, number]
type Unit = 'mm' | 'cm' | 'dm'
type Placement = { start: Point; end: Point; startLabel: Point; endLabel: Point }
export type SegmentToDraw = { unit: Unit; lengthMm: number; startsAtSecond: boolean }
export type DrawnSegments = { seed: number; segments: SegmentToDraw[] }

export const TRACE_SEGMENTS = 'grandeurs-trace-et-mesure'
export const TRACE_FIGURES_PER_SHEET = 2
export const traceSegmentNames = ['AB', 'CD', 'EF', 'GH'] as const
export const traceUnitFactors = { mm: 1, cm: 10, dm: 100 } as const
export const traceUnitBounds = { mm: [.5, 12.5], cm: [.1, 12.5], dm: [.01, 1.25] } as const
export const traceDrawingWidth = (compact: boolean) => compact ? 128 : 164

function placement(length: number, angle: number, [x, y]: Point): Placement {
  const u = Math.cos(angle), v = Math.sin(angle)
  const labelGap = length < 8 ? 3.8 : 0
  return {
    start: [x, y], end: [x + length * u, y + length * v],
    startLabel: [x + 3.3 * v - labelGap * u, y - 3.3 * u - labelGap * v],
    endLabel: [x + 3.3 * v + (length + labelGap) * u, y - 3.3 * u + (length + labelGap) * v],
  }
}

function randomPlacement(length: number, width: number, height: number, rng: Rng): Placement | undefined {
  const angle = int(rng, 0, 359) * Math.PI / 180
  const relative = placement(length, angle, [0, 0])
  const points = Object.values(relative)
  const [left, top] = [0, 1].map(axis => 3 - Math.min(...points.map(p => p[axis]!)))
  const [right, bottom] = [width, height].map((size, axis) => size - 3 - Math.max(...points.map(p => p[axis]!)))
  if (left! > right! || top! > bottom!) return undefined
  return placement(length, angle, [left! + rng() * (right! - left!), top! + rng() * (bottom! - top!)])
}

function tooCloseToSegment([x, y]: Point, { start: [ax, ay], end: [bx, by] }: Placement) {
  const dx = bx - ax, dy = by - ay
  const offset = ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)
  const t = Math.max(0, Math.min(1, offset))
  return Math.hypot(x - ax - t * dx, y - ay - t * dy) < 2
}

function placeSegments(segments: SegmentToDraw[], width: number, height: number, rng: Rng): Placement[] {
  const indices = segments.map((_, index) => index).sort((a, b) => segments[b]!.lengthMm - segments[a]!.lengthMm)
  for (let attempt = 0; attempt < 4; attempt++) {
    const placed = new Map<number, Placement>()
    for (const index of indices) {
      const length = segments[index]!.lengthMm
      for (let tries = 0; tries < 55; tries++) {
        const candidate = randomPlacement(length, width, height, rng)
        if (!candidate) continue
        const points = Object.values(candidate)
        const clear = [...placed.values()].every(other => {
          const existing = Object.values(other)
          return points.every(p => !tooCloseToSegment(p, other) &&
            existing.every(q => Math.hypot(p[0] - q[0], p[1] - q[1]) >= 6)) &&
            existing.every(p => !tooCloseToSegment(p, candidate))
        })
        if (!clear) continue
        placed.set(index, candidate)
        break
      }
      if (!placed.has(index)) break
    }
    if (placed.size === segments.length) return segments.map((_, index) => placed.get(index)!)
  }

  // Un tracé oblique reste possible pour quatre segments de 125 mm dans une fiche personnalisée.
  return segments.map(({ lengthMm }, index) => width === traceDrawingWidth(true)
    ? placement(lengthMm, Math.PI / 10, [lengthMm < 8 ? 9 : 4, 7 + 7 * index])
    : placement(lengthMm, 0, [lengthMm < 8 ? 9 : 6, 8 + (height - 16) * index / (segments.length - 1)]))
}

export function traceSegmentValue(task: SegmentToDraw): string {
  return fmt(task.lengthMm / traceUnitFactors[task.unit])
}

export function buildDrawnSegments(drawnSegments: DrawnSegments, width = traceDrawingWidth(false),
  height = width === traceDrawingWidth(true) ? 68 : 50): MeasurementWorkshop {
  const { segments, seed } = drawnSegments
  const placed = placeSegments(segments, width, height, createRng(seed))
  const questions = segments.map((task, i) => {
    const name = traceSegmentNames[i]!
    const first = name[Number(task.startsAtSecond)]
    const second = name[Number(!task.startsAtSecond)]
    const prompt = `${name} = ${traceSegmentValue(task)} ${task.unit}`
    return { prompt, solution: `${prompt}, tracé de ${first} à ${second}` }
  })
  const marks = placed.flatMap(({ start, end, startLabel, endLabel }, i): DrawingMark[] => {
    const { startsAtSecond, lengthMm } = segments[i]!
    const name = traceSegmentNames[i]!
    const color = segmentColors[i]!
    const radius = Math.min(.65, lengthMm * .36)
    return [
      { kind: 'line', points: [start, end], solution: true, stroke: color },
      { kind: 'circle', at: start, radius, fill: color },
      { kind: 'text', at: [startLabel[0], startLabel[1] + 1], text: name[Number(startsAtSecond)]!, fill: color },
      { kind: 'circle', at: end, radius, fill: color, solution: true },
      { kind: 'text', at: [endLabel[0], endLabel[1] + 1], text: name[Number(!startsAtSecond)]!, fill: color, solution: true },
    ]
  })
  return { width, height, physical: true, marks, questions, drawnSegments }
}

function randomLength(unit: Unit, rng: Rng) {
  if (unit === 'mm') return int(rng, 0, 12) + .5
  if (unit === 'cm') return int(rng, 1, 11) * 10 + int(rng, 1, 9)
  return int(rng, 20, 125)
}

export function drawSegments(rng: Rng, compact = false) {
  const units = shuffle(rng, ['mm', 'cm', 'dm', pick<Unit>(rng, ['mm', 'cm', 'dm'])] as const)
  const starts = shuffle(rng, [false, true, int(rng, 0, 1) === 1, int(rng, 0, 1) === 1])
  return buildDrawnSegments({
    seed: int(rng, 1, 1_000_000),
    segments: units.map((unit, index) => ({ unit, lengthMm: randomLength(unit, rng), startsAtSecond: starts[index]! })),
  }, traceDrawingWidth(compact))
}

export function restoreDrawnSegments(workshop: MeasurementWorkshop, generated?: DrawnSegments) {
  if (workshop.drawnSegments) return workshop
  const lengths = workshop.marks.flatMap(mark => mark.kind === 'line' && mark.points.length === 2
    ? [Math.hypot(mark.points[1]![0] - mark.points[0]![0], mark.points[1]![1] - mark.points[0]![1])] : [])
  if (lengths.length !== 3) return workshop
  const defaultSegments = generated ?? drawSegments(createRng(27)).drawnSegments!
  return buildDrawnSegments({
    seed: defaultSegments.seed,
    segments: [
      { unit: 'dm', lengthMm: lengths[0]!, startsAtSecond: false },
      { unit: 'cm', lengthMm: lengths[1]!, startsAtSecond: false },
      { unit: 'cm', lengthMm: lengths[2]!, startsAtSecond: false },
      { unit: 'mm', lengthMm: defaultSegments.segments.find(task => task.unit === 'mm')!.lengthMm, startsAtSecond: true },
    ],
  })
}

export const traceSegmentExample: MeasurementWorkshop = {
  width: 63, height: 23, physical: true, questions: [],
  marks: [
    { kind: 'polygon', points: [[5, 10], [58, 10], [58, 22], [5, 22]], fill: '#fff3d9' },
    ...Array.from({ length: 46 }, (_, i): DrawingMark => ({
      kind: 'line', points: [[9 + i, 10], [9 + i, 10 + (i % 10 === 0 ? 5 : i % 5 === 0 ? 3.5 : 2)]],
    })),
    ...Array.from({ length: 5 }, (_, i): DrawingMark => ({ kind: 'text', at: [9 + 10 * i, 20], text: String(i) })),
    { kind: 'text', at: [53, 20], text: 'cm' },
    { kind: 'line', points: [[9, 7], [49, 7]], stroke: segmentColors[1] },
    { kind: 'circle', at: [9, 7], radius: .65, fill: segmentColors[1] },
    { kind: 'circle', at: [49, 7], radius: .65, fill: segmentColors[1] },
    { kind: 'text', at: [9, 4], text: 'X', fill: segmentColors[1] },
    { kind: 'text', at: [49, 4], text: 'Y', fill: segmentColors[1] },
  ],
}
