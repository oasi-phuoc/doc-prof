import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { createRng, int, pick, shuffle, type Rng } from './rng'

export const FLOORBOARD_PUZZLE = 'grandeurs-mesurer-plancher'
export const FLOORBOARD_INSTRUCTION = 'Entourez les planches qui remplissent exactement l’espace noir.'
export const FLOORBOARD_MAX_CORRECT = 4
export const FLOORBOARD_MAX_DISTRACTORS = 8
const DISTRACTOR_OFFSET_MM = 2.5

export type FloorboardPuzzle = {
  seed: number
  correctCount: number
  distractorCount: number
}

type Point = readonly [number, number]
const wood = ['#e2b88a', '#c89661', '#d6a571', '#edc99e', '#b78351', '#dbb78f']
const pieceColors = ['#d68a77', '#e3b15d', '#86b4c9', '#a3ba81', '#ac96c5', '#b7a18a',
  '#b9825d', '#82b8b1', '#d49db8', '#dabf86', '#8d9fcd', '#a4c6a1']

function turn([x, y]: Point, degrees: number): Point {
  const angle = degrees * Math.PI / 180
  return [x * Math.cos(angle) - y * Math.sin(angle), x * Math.sin(angle) + y * Math.cos(angle)]
}

function board(center: Point, length: number, depth: number, fill: string, degrees = 0): DrawingMark {
  const a = length / 2, b = depth / 2
  const corners: Point[] = [[-a, -b], [a, -b], [a, b], [-a, b]]
  return { kind: 'polygon', fill, stroke: 'none', points: corners.map(point => {
    const [x, y] = turn(point, degrees)
    return [center[0] + x, center[1] + y]
  }) }
}

function ring(at: Point, length: number, depth: number, rotation: number): DrawingMark {
  const a = length / 2 + 1.5, b = depth / 2 + 1.5, r = 3
  const p = (x: number, y: number) => turn([x, y], rotation).join(' ')
  return { kind: 'path', at, solution: true,
    d: `M ${p(-a + r, -b)} L ${p(a - r, -b)} Q ${p(a, -b)} ${p(a, -b + r)} ` +
      `L ${p(a, b - r)} Q ${p(a, b)} ${p(a - r, b)} L ${p(-a + r, b)} Q ${p(-a, b)} ${p(-a, b - r)} ` +
      `L ${p(-a, -b + r)} Q ${p(-a, -b)} ${p(-a + r, -b)} Z` }
}

export function buildFloorboardPuzzle(floorboardPuzzle: FloorboardPuzzle): MeasurementWorkshop {
  const { seed, correctCount, distractorCount } = floorboardPuzzle
  const rng = createRng(seed)
  const length = int(rng, 21, 25), depth = int(rng, 10, 14)
  const width = 128, columns = 4, cell = width / columns
  const left = 4, right = width - 4, top = 2
  const rowCount = 4, gap = .55
  const panelEnd = top + rowCount * (depth + gap) - gap
  const holeRow = int(rng, 1, rowCount - 2)
  const marks: DrawingMark[] = [board([width / 2, (top + panelEnd) / 2], right - left, panelEnd - top, '#f1dec8')]
  function rowBoards(start: number, end: number, y: number) {
    let from = start
    while (end - from > 41) {
      const span = int(rng, 18, 28)
      marks.push(board([from + span / 2, y], span, depth, pick(rng, wood)))
      from += span + gap
    }
    marks.push(board([(from + end) / 2, y], end - from, depth, pick(rng, wood)))
  }
  for (let row = 0; row < rowCount; row++) {
    const y = top + row * (depth + gap) + depth / 2
    if (row === holeRow) {
      const start = int(rng, 39, 66)
      rowBoards(left, start - gap, y)
      marks.push(board([start + length / 2, y], length, depth, '#000'))
      rowBoards(start + length + gap, right, y)
    } else {
      rowBoards(left, right, y)
    }
  }

  const correct = Array.from({ length: correctCount }, () => ({ length, depth, fits: true }))
  const offsets = shuffle(rng, [[1, 0], [-1, 0], [0, 1], [0, -1]] as const)
  const distractors = Array.from({ length: distractorCount }, (_, i) => {
    const [dl, dd] = offsets[i % offsets.length]!
    return { length: length + dl * DISTRACTOR_OFFSET_MM, depth: depth + dd * DISTRACTOR_OFFSET_MM, fits: false }
  })
  const pieces = shuffle(rng, [...correct, ...distractors])
  const palette = shuffle(rng, pieceColors)
  const angles = shuffle(rng, [0, 90, -12, 12])
  const rows = Math.ceil(pieces.length / columns), rowHeight = 33
  pieces.forEach(({ length, depth, fits }, i) => {
    const rowStart = i - i % columns
    const piecesInRow = Math.min(columns, pieces.length - rowStart)
    const center: Point = [width / 2 + (i % columns - (piecesInRow - 1) / 2) * cell,
      panelEnd + 3 + rowHeight * (Math.floor(i / columns) + .5)]
    const rotation = angles[i % angles.length]!
    marks.push(board(center, length, depth, palette[i]!, rotation))
    if (fits) marks.push(ring(center, length, depth, rotation))
  })

  return { width, height: panelEnd + 3 + rows * rowHeight, physical: true, floorboardPuzzle, marks,
    questions: [{ prompt: FLOORBOARD_INSTRUCTION,
      solution: `Planches à entourer, de gauche à droite et de haut en bas · ${pieces.flatMap(({ fits }, i) => fits ? [i + 1] : []).join(', ')}.` }] }
}

export function floorboardPuzzle(rng: Rng): MeasurementWorkshop {
  return buildFloorboardPuzzle({ seed: int(rng, 1, 1_000_000), correctCount: 2, distractorCount: 4 })
}
