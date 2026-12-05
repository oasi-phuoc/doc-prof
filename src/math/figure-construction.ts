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
export type FigureConstruction = { kind: 'grid'; squares: Point[][] } |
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

function square([a, b]: Side, direction = 1): Point[] {
  const perpendicular: Point = [(a[1] - b[1]) * direction, (b[0] - a[0]) * direction]
  return [a, b, add(b, perpendicular), add(a, perpendicular)]
}

export function figureConstructionItems(type: string, count: number, rng: Rng, target: TargetShape = 'square', variant?: FigureCompletionVariant): MathItem[] | undefined {
  if (type === SHAPE_REASONS) {
    const candidates = shuffle(rng, target === 'rectangle' ? rectangleCandidates : target === 'rhombus' ? rhombusCandidates : squareCandidates)
    return Array.from({ length: count }, (_, i) => {
      const { kind, reason } = candidates[i % candidates.length]!
      return { layout: 'geo', figure: kind, answer: reason,
        figureAppearance: { color: '#303b45', scale: .93, angle: int(rng, -70, 70),
          proportion: int(rng, 50, 74) / 100, outline: true } }
    })
  }
  if (type === COMPLETE_GRID_SQUARES) {
    const sides: { edge: Side; direction?: number }[] = [
      { edge: [[3, 1], [6, 4]] },
      { edge: [[10, 2], [14, 3]] },
      { edge: [[21, 1], [21, 5]] },
      { edge: [[1, 9], [7, 8]] },
      { edge: [[16, 9], [18, 13]], direction: -1 },
      { edge: [[5, 19], [4, 24]], direction: -1 },
      { edge: [[13, 19], [16, 24]], direction: -1 },
    ]
    return Array.from({ length: count }, () => {
      const reflect = rng() < .5
      const squares = sides.map(({ edge, direction }) => square(edge, direction)
        .map(([x, y]) => [reflect ? 22 - x : x, y] as Point))
      return { layout: 'text', figureConstruction: { kind: 'grid', squares }, answer: 'Sept carrés complétés dans le corrigé.' }
    })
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
    return situations.slice(0,count).map(({ prompt, points, visibleSides, cloud }) => ({
      layout: 'text', prompt, answer: 'Un tracé possible dans le corrigé.',
      figureConstruction: { kind: 'figure', points, visibleSides, cloud },
    }))
  }
  if (type === COMPLETE_FIGURES) {
    const angle = int(rng, 7, 16)
    const rectangle: Point[] = [[14, 15 + angle], [83, 15], [83 + angle / 3, 38], [14 + angle / 3, 38 + angle]]
    const start: Side = [[38, 9], [26, 38]]
    const rotation = rng() < .5
    const mirror = (points: Point[]) => points.map(([x, y]) => [rotation ? 100 - x : x, y] as Point)
    const rightTriangle: Point[] = [[76, 14], [70, 44], [25, 35]]
    return [
      { layout: 'text', prompt: 'Dessine les deux côtés qui manquent pour fermer le rectangle.', answer: 'Les côtés opposés sont parallèles et de même longueur.',
        figureConstruction: { kind: 'figure', points: mirror(rectangle), visibleSides: 2 } },
      { layout: 'text', prompt: 'Dessine les deux côtés qui manquent pour fermer le carré.', answer: 'Les quatre côtés sont de même longueur. Les quatre angles sont droits.',
        figureConstruction: { kind: 'figure', points: mirror(square(start, -1)), visibleSides: 2 } },
      { layout: 'text', prompt: 'Dessine les deux côtés qui manquent pour former un triangle rectangle. Place le troisième sommet dans le rond gris.',
        answer: 'Le troisième sommet se place dans le rond, sur la perpendiculaire au côté donné.',
        figureConstruction: { kind: 'figure', points: mirror(rightTriangle), visibleSides: 1,
          target: { x: rotation ? 75 : 25, y: 35, radius: 6 } } },
    ].slice(0, count) as MathItem[]
  }
}
