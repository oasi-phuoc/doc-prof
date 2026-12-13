import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { createRng, int, pick, shuffle, type Rng } from './rng'

export const FLOORBOARD_PUZZLE = 'grandeurs-mesurer-plancher'
export const FLOORBOARD_INSTRUCTION = 'Entourez les planches qui remplissent exactement l’espace noir.'
export const FLOORBOARD_MAX_CORRECT = 4
export const FLOORBOARD_MAX_DISTRACTORS = 16
const DISTRACTOR_OFFSET_MM = 2.5
const OPTION_ROWS = 5

export type FloorboardPuzzle = {
  seed: number
  correctCount: number
  distractorCount: number
  compact?: boolean
}

type Point = readonly [number, number]
const wood = ['#e2b88a', '#c89661', '#d6a571', '#edc99e', '#b78351', '#dbb78f']
const pieceColors = ['#d68a77', '#e3b15d', '#86b4c9', '#a3ba81', '#ac96c5', '#b7a18a',
  '#b9825d', '#82b8b1', '#d49db8', '#dabf86', '#8d9fcd', '#a4c6a1',
  '#ddab91', '#7794a0', '#b7aa63', '#c97e92', '#b5afd8', '#95a775', '#c09c69', '#76aa96']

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
  const { seed, correctCount, distractorCount, compact } = floorboardPuzzle
  const rng = createRng(seed)
  const length = compact ? int(rng, 13, 15) : int(rng, 21, 24)
  const depth = compact ? int(rng, 5, 6) : int(rng, 8, 9)
  const width = compact ? 130.5 : 170
  const top = 2
  const rowCount = 4, gap = .55
  const panelEnd = top + rowCount * (depth + gap) - gap
  const holeRow = int(rng, 1, rowCount - 2)
  const marks: DrawingMark[] = [board([width / 2, (top + panelEnd) / 2], width, panelEnd - top, '#f1dec8')]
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
      const start = int(rng, 39, Math.floor(width - length - 39))
      rowBoards(0, start - gap, y)
      marks.push(board([start + length / 2, y], length, depth, '#000'))
      rowBoards(start + length + gap, width, y)
    } else {
      rowBoards(0, width, y)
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
  const quarterTurn = int(rng, 0, pieces.length - 1)
  const angles = shuffle(rng, compact ? [0, -7, 7] : [0, -10, 10])
  const oriented = pieces.map((piece, index) => {
    const rotation = index === quarterTurn && pieces.length > 1 ? (compact ? 25 : 90) : angles[index % angles.length]!
    const [x, y] = turn([1, 0], rotation)
    const height = (piece.length + 3) * Math.abs(y) + (piece.depth + 3) * Math.abs(x)
    return { ...piece, rotation, height, color: palette[index]! }
  })
  const rows = Math.min(OPTION_ROWS, pieces.length)
  const inset = compact ? 16 : 18
  let cursor = 0
  let y = panelEnd + 4
  for (let row = 0; row < rows; row++) {
    const count = Math.floor(pieces.length / rows) + Number(row < pieces.length % rows)
    const options = oriented.slice(cursor, cursor + count)
    const rowHeight = Math.max(compact ? 9 : 17, ...options.map(piece => piece.height))
    options.forEach(({ length, depth, rotation, color, fits }, column) => {
      const x = count === 1 ? width / 2 : inset + column * (width - 2 * inset) / (count - 1)
      const center: Point = [x, y + rowHeight / 2]
      marks.push(board(center, length, depth, color, rotation))
      if (fits) marks.push(ring(center, length, depth, rotation))
    })
    cursor += count
    y += rowHeight + 2
  }

  return { width, height: y, physical: true, floorboardPuzzle, marks,
    questions: [{ prompt: FLOORBOARD_INSTRUCTION,
      solution: `Planches à entourer, de gauche à droite et de haut en bas · ${pieces.flatMap(({ fits }, i) => fits ? [i + 1] : []).join(', ')}.` }] }
}

export function floorboardPuzzle(rng: Rng, compact = false): MeasurementWorkshop {
  return buildFloorboardPuzzle({ seed: int(rng, 1, 1_000_000), correctCount: 3, distractorCount: 10, compact })
}
