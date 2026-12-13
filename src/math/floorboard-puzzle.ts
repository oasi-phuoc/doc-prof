import type { DrawingMark, MeasurementWorkshop } from './measurement-workshop'
import { createRng, int, pick, shuffle, type Rng } from './rng'

export const FLOORBOARD_PUZZLE = 'grandeurs-mesurer-plancher'
export const FLOORBOARD_INSTRUCTION = 'Entourez les planches qui remplissent exactement l’espace noir.'
export const FLOORBOARD_MAX_CORRECT = 4
export const FLOORBOARD_MAX_DISTRACTORS = 16
const DISTRACTOR_OFFSET_MM = 2.5

export type FloorboardPuzzle = {
  seed: number
  correctCount: number
  distractorCount: number
  compact?: boolean
}

type Point = readonly [number, number]
type Piece = { length: number; depth: number; fits: boolean; color: string }
type OrientedPiece = Piece & { rotation: number; halfWidth: number; halfHeight: number }
type PlacedPiece = OrientedPiece & { at: Point }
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

function orient(piece: Piece, rotation: number): OrientedPiece {
  const [x, y] = turn([1, 0], rotation)
  const margin = piece.fits ? 3.6 : 0
  const length = piece.length + margin
  const depth = piece.depth + margin
  return { ...piece, rotation,
    halfWidth: (length * Math.abs(x) + depth * Math.abs(y)) / 2,
    halfHeight: (length * Math.abs(y) + depth * Math.abs(x)) / 2 }
}

function scatterPieces(pieces: Piece[], width: number, top: number, bottom: number, rng: Rng): PlacedPiece[] {
  for (const angle of [30, 20, 10, 5]) {
    const vertical = int(rng, 0, pieces.length - 1)
    const oriented = pieces.map((piece, i) => orient(piece, i === vertical && angle > 10 ? 90 : int(rng, -angle, angle)))
      .sort((a, b) => b.halfWidth * b.halfHeight - a.halfWidth * a.halfHeight)
    const placed: PlacedPiece[] = []
    for (const piece of oriented) {
      const { halfWidth, halfHeight } = piece
      const freeWidth = width - 2 - 2 * halfWidth
      const freeHeight = bottom - top - 2 * halfHeight
      let best: Point | undefined
      let clearance = -1
      for (let attempt = 0; attempt < 55; attempt++) {
        const x = 1 + halfWidth + rng() * freeWidth
        const y = top + halfHeight + rng() * freeHeight
        if (placed.some(other => Math.abs(other.at[0] - x) < other.halfWidth + halfWidth + 1 &&
          Math.abs(other.at[1] - y) < other.halfHeight + halfHeight + 1)) continue
        const distance = Math.min(...placed.map(other => Math.hypot(other.at[0] - x, other.at[1] - y)))
        if (distance > clearance) {
          clearance = distance
          best = [x, y]
        }
      }
      if (!best) break
      placed.push({ ...piece, at: best })
    }
    if (placed.length === pieces.length) return placed
  }

  // Les plus grands tirages peuvent nécessiter des rangées. Les espacements restent irréguliers.
  const rows = Array.from({ length: Math.ceil(pieces.length / 5) }, (_, i) =>
    pieces.slice(i * 5, i * 5 + 5).map(piece => orient(piece, 0)))
  const heights = rows.map(row => 2 * Math.max(...row.map(piece => piece.halfHeight)))
  const verticalGap = (bottom - top - heights.reduce((sum, height) => sum + height, 0)) / (rows.length + 1)
  let y = top + verticalGap
  return rows.flatMap((row, i) => {
    const height = heights[i]!
    const free = width - 2 - 2 * row.reduce((sum, piece) => sum + piece.halfWidth, 0) - row.length + 1
    const gaps = Array.from({ length: row.length + 1 }, () => .25 + rng())
    const gapSum = gaps.reduce((sum, gap) => sum + gap, 0)
    let x = 1
    const placed = row.map((piece, col): PlacedPiece => {
      x += free * gaps[col]! / gapSum + piece.halfWidth
      const at: Point = [x, y + piece.halfHeight + rng() * (height - 2 * piece.halfHeight)]
      x += piece.halfWidth + 1
      return { ...piece, at }
    })
    y += height + verticalGap
    return placed
  })
}

export function buildFloorboardPuzzle(floorboardPuzzle: FloorboardPuzzle, height = floorboardPuzzle.compact ? 108 : 164): MeasurementWorkshop {
  const { seed, correctCount, distractorCount, compact } = floorboardPuzzle
  const rng = createRng(seed)
  const length = compact ? int(rng, 13, 15) : int(rng, 23, 26)
  const width = compact ? 130.5 : 170
  const rowCount = 6, gap = .55
  const panelEnd = height / 2
  const depth = (panelEnd - (rowCount - 1) * gap) / rowCount
  const holeRow = int(rng, 1, rowCount - 2)
  const marks: DrawingMark[] = [board([width / 2, panelEnd / 2], width, panelEnd, '#f1dec8')]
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
    const y = row * (depth + gap) + depth / 2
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
  const palette = shuffle(rng, pieceColors)
  const pieces = shuffle(rng, [...correct, ...distractors]).map((piece, i) => ({ ...piece, color: palette[i]! }))
  const placed = scatterPieces(pieces, width, panelEnd + 2, height - 1, rng)
    .sort((a, b) => a.at[1] - b.at[1] || a.at[0] - b.at[0])
  for (const { at, length, depth, rotation, color, fits } of placed) {
    marks.push(board(at, length, depth, color, rotation))
    if (fits) marks.push(ring(at, length, depth, rotation))
  }

  return { width, height, physical: true, floorboardPuzzle, marks,
    questions: [{ prompt: FLOORBOARD_INSTRUCTION,
      solution: `Planches à entourer, de haut en bas · ${placed.flatMap(({ fits }, i) => fits ? [i + 1] : []).join(', ')}.` }] }
}

export function floorboardPuzzle(rng: Rng, compact = false): MeasurementWorkshop {
  return buildFloorboardPuzzle({ seed: int(rng, 1, 1_000_000), correctCount: 3, distractorCount: 12, compact })
}
