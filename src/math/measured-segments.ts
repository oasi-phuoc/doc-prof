import type { MeasurementWorkshop } from './measurement-workshop'
import { createRng, int, shuffle, type Rng } from './rng'

type Point = readonly [number, number]
type Box = { x: number; y: number; w: number; h: number }
type Segment = { start: Point; end: Point; label: Point; answer: Point }
type Options = { seed: number; unit: 'cm' | 'mm'; descending: boolean; width?: number; colors?: string[] }

export const MEASURE_SEGMENTS = 'grandeurs-segments-a-mesurer'
export const MEASURE_SEGMENTS_INSTRUCTION = 'Utilisez une règle. Mesurez les segments dans l’unité indiquée.'
export const MEASURED_SEGMENT_DIFFERENCE_PROMPT = 'Quelle est la différence entre le segment le plus long et le plus court ?'
export const MEASURED_SEGMENT_ANSWER_PADDING = 10
export const SEGMENT_FIGURES_PER_SHEET = 2
export const MAX_MEASURED_SEGMENT_MM = 100
export const SEGMENT_ANSWER_WIDTH = 15
export const SEGMENT_ANSWER_HEIGHT = 8
export const MEASURED_SEGMENT_DRAWING_HEIGHT = 44
export const segmentLabels = ['A', 'B', 'C', 'D'] as const
export const segmentColors = ['#a62e45', '#225f94', '#247053', '#72459b'] as const
const measurementColors = [...segmentColors, '#9b501b', '#167784', '#8e336e', '#62561d']
export const measuredSegmentWidth = (compact: boolean) => compact ? 124 : 164

export type MeasuredSegments = Options & {
  answers: { at: Point; label: string; color: string; value: string }[]
  order: string[]
}

function centered([x, y]: Point, w: number, h: number): Box {
  return { x: x - w / 2, y: y - h / 2, w, h }
}

function protectedAreas({ start, end, label, answer }: Segment): Box[] {
  return [
    centered(start, 3.5, 3.5), centered(end, 3.5, 3.5), centered(label, 6, 6),
    centered(answer, SEGMENT_ANSWER_WIDTH + 1.5, SEGMENT_ANSWER_HEIGHT + 1.5),
  ]
}

function touchesBox(segment: Segment, box: Box) {
  let near = 0, far = 1
  for (const [axis, min, max] of [[0, box.x, box.x + box.w], [1, box.y, box.y + box.h]] as const) {
    const from = segment.start[axis], delta = segment.end[axis] - from
    if (delta === 0) {
      if (from < min || from > max) return false
      continue
    }
    const a = (min - from) / delta, b = (max - from) / delta
    near = Math.max(near, Math.min(a, b))
    far = Math.min(far, Math.max(a, b))
    if (near > far) return false
  }
  return true
}

function boxesOverlap(a: Box, b: Box) {
  return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
}

function randomPlacement(length: number, width: number, height: number, rng: Rng): Segment | undefined {
  const angle = int(rng, 0, 359) * Math.PI / 180
  const u = Math.cos(angle), v = Math.sin(angle)
  const gap = Math.min(SEGMENT_ANSWER_WIDTH / 2 / Math.abs(u), SEGMENT_ANSWER_HEIGHT / 2 / Math.abs(v)) + 3
  const relative: Segment = {
    start: [0, 0], end: [length * u, length * v], label: [-4.5 * u, -4.5 * v],
    answer: [(length + gap) * u, (length + gap) * v],
  }
  const areas = protectedAreas(relative)
  const left = 1 - Math.min(...areas.map(({ x }) => x))
  const right = width - 1 - Math.max(...areas.map(({ x, w }) => x + w))
  const top = 1 - Math.min(...areas.map(({ y }) => y))
  const bottom = height - 1 - Math.max(...areas.map(({ y, h }) => y + h))
  if (left > right || top > bottom) return undefined
  const x = left + rng() * (right - left), y = top + rng() * (bottom - top)
  const shift = ([dx, dy]: Point): Point => [x + dx, y + dy]
  return { start: shift(relative.start), end: shift(relative.end), label: shift(relative.label), answer: shift(relative.answer) }
}

function placeSegments(lengths: readonly number[], width: number, height: number, rng: Rng): Segment[] {
  const indices = lengths.map((_, index) => index).sort((a, b) => lengths[b]! - lengths[a]!)
  for (let attempt = 0; attempt < 5; attempt++) {
    const placed = new Map<number, Segment>()
    for (const index of indices) {
      for (let tries = 0; tries < 60; tries++) {
        const candidate = randomPlacement(lengths[index]!, width, height, rng)
        if (!candidate) continue
        const areas = protectedAreas(candidate)
        const clear = [...placed.values()].every(other => {
          const otherAreas = protectedAreas(other)
          return areas.every(area => !touchesBox(other, area) && otherAreas.every(box => !boxesOverlap(area, box))) &&
            otherAreas.every(area => !touchesBox(candidate, area))
        })
        if (!clear) continue
        placed.set(index, candidate)
        break
      }
      if (!placed.has(index)) break
    }
    if (placed.size === lengths.length) return lengths.map((_, index) => placed.get(index)!)
  }

  // Les quatre longueurs peuvent être proches du maximum dans une fiche personnalisée.
  return lengths.map((length, index) => {
    const y = 7 + (height - 14) * index / (lengths.length - 1)
    return { start: [5, y], end: [5 + length, y], label: [4, y - 4], answer: [5 + length + 10.5, y] }
  })
}

export function measuredSegmentLengths(workshop: MeasurementWorkshop) {
  if (workshop.measuredSegments && workshop.values) return workshop.values
  const lengths = workshop.marks.flatMap(mark => {
    if (mark.kind !== 'line' || mark.points.length !== 2) return []
    const [[x1, y1], [x2, y2]] = mark.points as [Point, Point]
    return [Math.round(Math.hypot(x2 - x1, y2 - y1))]
  })
  return lengths.length === segmentLabels.length ? lengths : undefined
}

export function buildMeasuredSegments(lengths: readonly number[], options: Options, height = MEASURED_SEGMENT_DRAWING_HEIGHT): MeasurementWorkshop {
  const { seed, unit, descending, width = measuredSegmentWidth(false),
    colors = shuffle(createRng(seed + 31), [...measurementColors]).slice(0, 4) } = options
  const placed = placeSegments(lengths, width, height, createRng(seed))
  const measured = (length: number, inUnit: 'cm' | 'mm') => String(inUnit === 'cm' ? length / 10 : length).replace('.', ',')
  const answers = placed.map(({ answer }, i) => ({
    at: answer, label: segmentLabels[i]!, color: colors[i]!, value: measured(lengths[i]!, unit),
  }))
  const order = lengths.map((_, i) => i).sort((a, b) =>
    descending ? lengths[b]! - lengths[a]! : lengths[a]! - lengths[b]!).map(i => segmentLabels[i]!)
  const differenceUnit = unit === 'cm' ? 'mm' : 'cm'
  const difference = Math.max(...lengths) - Math.min(...lengths)
  return {
    width, height, physical: true, values: [...lengths],
    marks: placed.flatMap(({ start, end, label }, i) => [
      { kind: 'line' as const, points: [start, end], stroke: colors[i], endMarks: true },
      { kind: 'text' as const, at: [label[0], label[1] + 1] as Point, text: segmentLabels[i]! },
    ]),
    measuredSegments: { ...options, width, colors, answers, order },
    questions: [
      { prompt: `Mesures en ${unit}`,
        solution: answers.map(({ label, value }) => `${label} = ${value} ${unit}`).join(' · ') },
      { prompt: descending ? 'Rangez les segments du plus long au plus court.' : 'Rangez les segments du plus court au plus long.',
        solution: order.join(descending ? ' > ' : ' < ') },
      { prompt: MEASURED_SEGMENT_DIFFERENCE_PROMPT,
        solution: `${measured(difference, differenceUnit)} ${differenceUnit}` },
    ],
  }
}

export function measuredSegmentFigures(rng: Rng, count: number, compact = false) {
  const cmFirst = int(rng, 0, 1) === 0
  const descendingFirst = int(rng, 0, 1) === 0
  const colors = shuffle(rng, [...measurementColors])
  return Array.from({ length: count }, (_, index) => {
    const first = index % 2 === 0
    const lengths = shuffle(rng, [int(rng, 28, 39), int(rng, 42, 52), int(rng, 55, 66), int(rng, 69, 83)])
    return buildMeasuredSegments(lengths, {
      seed: int(rng, 1, 1_000_000), unit: first === cmFirst ? 'cm' : 'mm', descending: first === descendingFirst,
      width: measuredSegmentWidth(compact), colors: colors.slice(first ? 0 : 4, first ? 4 : 8),
    })
  })
}
