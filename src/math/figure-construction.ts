import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const SHAPE_REASONS = 'figures-justifier-la-forme'
export const COMPLETE_GRID_SQUARES = 'figures-completer-carres-quadrillage'
export const COMPLETE_FIGURES = 'figures-a-completer'
export type FigureCompletionVariant = 'classique' | 'nuages'

export const TARGET_SHAPES = { square: 'carré', rectangle: 'rectangle', rhombus: 'losange' } as const
export type TargetShape = keyof typeof TARGET_SHAPES
type Point = readonly [number, number]
type Side = readonly [Point, Point]
export type FigureConstruction = { kind: 'grid'; squares: Point[][]; columns?: number; rows?: number } |
  { kind: 'figure'; points: Point[]; visibleSides: number; cloud?: { x: number; y: number; width: number; height: number; conceal?: boolean }; target?: { x: number; y: number; radius: number } }

export function isFigureConstructionType(type: string) {
  return type === SHAPE_REASONS || type === COMPLETE_GRID_SQUARES || type === COMPLETE_FIGURES
}

type NearShape = { kind: 'triangle' | 'rectangle' | 'rhombus' | 'parallelogram' | 'trapezoid'; reason: string }
const nearSquare: NearShape = { kind: 'rhombus', reason: 'Les angles ne sont pas tous droits.' }
const longRectangle: NearShape = { kind: 'rectangle', reason: 'Les quatre côtés n’ont pas la même longueur.' }
const longParallelogram: NearShape = { kind: 'parallelogram', reason: 'Les côtés voisins n’ont pas la même longueur.' }
const trapezoid: NearShape = { kind: 'trapezoid', reason: 'Une seule paire de côtés opposés est parallèle.' }
const triangle: NearShape = { kind: 'triangle', reason: 'La figure a trois côtés. Il en faut quatre.' }
const rectangleCandidates = [nearSquare, { ...longParallelogram, reason: 'Les angles ne sont pas droits.' }, trapezoid, triangle]
const rhombusCandidates = [longRectangle, longParallelogram,
  { ...trapezoid, reason: 'Les quatre côtés n’ont pas la même longueur.' }, triangle]
const squareCandidates = [nearSquare, longRectangle,
  { ...longParallelogram, reason: 'Les angles ne sont pas droits et les côtés voisins n’ont pas la même longueur.' }, trapezoid]

function add([ax, ay]: Point, [bx, by]: Point): Point { return [ax + bx, ay + by] }

export function squareFromSide([a, b]: Side, direction = 1): Point[] {
  const perpendicular: Point = [(a[1] - b[1]) * direction, (b[0] - a[0]) * direction]
  return [a, b, add(b, perpendicular), add(a, perpendicular)]
}
const square = squareFromSide

export function shapeReasonChoices(target: TargetShape) {
  return target === 'rectangle' ? rectangleCandidates : target === 'rhombus' ? rhombusCandidates : squareCandidates
}

export function figureConstructionItems(type: string, count: number, rng: Rng, target: TargetShape = 'square', variant?: FigureCompletionVariant): MathItem[] | undefined {
  if (type === SHAPE_REASONS) {
    const candidates = shuffle(rng, target === 'rectangle' ? rectangleCandidates : target === 'rhombus' ? rhombusCandidates : squareCandidates)
    return Array.from({ length: count }, (_, i) => {
      const { kind, reason } = candidates[i % candidates.length]!
      return { layout: 'geo', figure: kind, answer: reason,
        shapeReasonTarget: target,
        figureAppearance: { color: '#303b45', scale: .93, angle: int(rng, -70, 70),
          proportion: int(rng, 50, 74) / 100, outline: true } }
    })
  }
  if (type === COMPLETE_GRID_SQUARES) {
    const columns = 24, rows = 32
    const centers: Point[] = [[6, 6], [17, 6], [6, 15], [13, 16], [20, 17], [6, 25], [17, 26]]
    const sizes = [9, ...shuffle(rng, [3, 4, 5, 6, 7, 8])]
    const squares = centers.map(([x, y], index) => {
      const size = sizes[index]!
      const diagonal = index > 0 && rng() < .4
      const extent = diagonal ? size * 2 : size
      const origin: Point = [
        Math.max(1, Math.min(columns - extent - 2, x - Math.floor(extent / 2) + int(rng, -1, 1))),
        Math.max(1, Math.min(rows - extent - 2, y - Math.floor(extent / 2) + int(rng, -1, 1))),
      ]
      const points = square(diagonal ? [[0, size], [size, 0]] : [[0, 0], [size, 0]])
      const start = int(rng, 0, 3)
      return [...points.slice(start), ...points.slice(0, start)].map(point => add(origin, point))
    })
    return [{ layout: 'text', hideItemNumber: true, figureConstruction: { kind: 'grid', squares, columns, rows },
      answer: 'Sept carrés complétés dans le corrigé.' }]
  }
  if (type === COMPLETE_FIGURES && variant === 'nuages') {
    const situations: { prompt: string; points: Point[]; visibleSides: number; cloud: NonNullable<Extract<FigureConstruction, { kind: 'figure' }>['cloud']> }[] = [
      { prompt: 'Complète le rectangle. Le côté opposé doit être entièrement dans le nuage.',
        points: [[23,10],[16,38],[76,53],[83,25]], visibleSides: 1, cloud: { x: 79, y: 38, width: 15, height: 18 } },
      { prompt: 'Complète le rectangle. Deux côtés sont en partie cachés par le nuage.',
        points: [[76,8],[28,20],[35,48],[83,36]], visibleSides: 2, cloud: { x: 28, y: 20, width: 17, height: 14, conceal: true } },
      { prompt: 'Dessine un carré entièrement dans le nuage. Un côté est déjà dessiné.',
        points: square([[36,16],[39,34]],-1), visibleSides: 1, cloud: { x: 45, y: 26, width: 22, height: 17 } },
      { prompt: 'Dessine un triangle rectangle autour du nuage. Un côté est déjà dessiné.',
        points: [[14,47],[46,15],[84,53]], visibleSides: 1, cloud: { x: 49, y: 40, width: 10, height: 5 } },
    ]
    return shuffle(rng, situations).slice(0, count).map(({ prompt, points, visibleSides, cloud }) => {
      const shift = int(rng, -4, 4), flip = rng() < .5
      const xAt = (x: number) => (flip ? 100 - x : x) + shift
      return {
        layout: 'text', prompt, answer: 'Un tracé possible dans le corrigé.',
        figureConstruction: { kind: 'figure', points: points.map(([x, y]) => [xAt(x), y]), visibleSides, cloud: { ...cloud, x: xAt(cloud.x) } },
      }
    })
  }
  if (type === COMPLETE_FIGURES) {
    const tilt = int(rng, 6, 16), length = int(rng, 53, 69), height = int(rng, 16, 23)
    const a: Point = [14, 14 + tilt], b: Point = [14 + length, 14]
    const rise: Point = [tilt * height / length, height]
    const rectangle: Point[] = [a, b, add(b, rise), add(a, rise)]
    const start: Side = [[int(rng, 35, 42), 9], [25, int(rng, 31, 39)]]
    const rotation = rng() < .5
    const offset = int(rng, -4, 4)
    const xAt = (x: number) => (rotation ? 100 - x : x) + offset
    const mirror = (points: Point[]) => points.map(([x, y]) => [xAt(x), y] as Point)
    const rightTriangle: Point[] = [[76, 14], [70, 44], [25, 35]]
    return [
      { layout: 'text', prompt: 'Dessine les deux côtés qui manquent pour fermer le rectangle.', answer: 'Les côtés opposés sont parallèles et de même longueur.',
        figureConstruction: { kind: 'figure', points: mirror(rectangle), visibleSides: 2 } },
      { layout: 'text', prompt: 'Dessine les deux côtés qui manquent pour fermer le carré.', answer: 'Les quatre côtés sont de même longueur. Les quatre angles sont droits.',
        figureConstruction: { kind: 'figure', points: mirror(square(start, -1)), visibleSides: 2 } },
      { layout: 'text', prompt: 'Dessine les deux côtés qui manquent pour former un triangle rectangle. Place le troisième sommet dans le rond gris.',
        answer: 'Le troisième sommet se place dans le rond, sur la perpendiculaire au côté donné.',
        figureConstruction: { kind: 'figure', points: mirror(rightTriangle), visibleSides: 1,
          target: { x: xAt(25), y: 35, radius: 6 } } },
    ].slice(0, count) as MathItem[]
  }
}
