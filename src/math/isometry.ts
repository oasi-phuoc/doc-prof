import figures from './isometry-figures.json'
import { shuffle, type Rng } from './rng'
import type { MathItem } from './types'

type Point = readonly [number, number]
export type FigurePath = {
  points: readonly Point[]
  holes?: readonly (readonly Point[])[]
  fill?: number
  stroke?: boolean
}

type FigureModel = {
  id: string
  label: string
  paths: readonly FigurePath[]
  basis?: readonly [Point, Point]
}

const savedFigureModels = figures as unknown as readonly FigureModel[]
const retiredFigureIds = new Set([
  'triangle-rectangle', 'fleche-en-zigzag', 'fleche-concave', 'navette-a-ailette',
  'rectangle-vertical', 'losange-vertical', 'losange-horizontal', 'triangle-oblique',
  'trapeze-rectangle', 'triangle-renverse', 'polygone-a-encoche', 'pentagone-a-pointe-laterale',
  'frise-a-segments-inclines', 'pentagone-irregulier', 'lettre-t-sur-quadrillage',
])
const modelVertices = ({ paths }: FigureModel) => paths.flatMap(({ points, holes = [] }) =>
  [...points, ...holes.flat()])
export const isometryFigures = savedFigureModels.filter(figure =>
  !retiredFigureIds.has(figure.id) && figure.paths.some(({ fill }) => fill == null) &&
  modelVertices(figure).every(point => point.every(coordinate => Number.isInteger(coordinate) && coordinate >= 0)))
const figuresById = new Map(savedFigureModels.map(figure => [figure.id, figure]))
const copyGridSize = 14
const copyFigures = isometryFigures.filter(figure => modelVertices(figure).every(point =>
  point.every(coordinate => coordinate < copyGridSize)))
const copyFigureIds = new Set(copyFigures.map(({ id }) => id))

type Operation = 'copy' | 'enlarge' | 'reduce' | 'translate' | 'rotate' | 'reflect' | 'half-turn'
export const COPY_GRID_EXERCISE = 'figures-reproduire'
const operations = new Map<string, Operation>([
  [COPY_GRID_EXERCISE, 'copy'],
  ['figures-agrandir', 'enlarge'],
  ['transformations-reduire', 'reduce'],
  ['transformations-translation', 'translate'],
  ['transformations-quart-tour', 'rotate'],
  ['transformations-symetrie-quadrillage', 'reflect'],
  ['transformations-demi-tour-quadrillage', 'half-turn'],
])

const operationFor = (type: string) => operations.get(type)
export const isIsometryExercise = (type: string) => operationFor(type) !== undefined

export type IsometryPractice = {
  modelId: string
  operation: Operation
  variant: string
  reverse?: boolean
}

export const isometryModelsFor = (operation: Operation) => operation === 'copy' ? copyFigures : isometryFigures

const gridVariants = { grille: 'Quadrillage', amorce: 'Avec un premier trait', points: 'Quadrillage à points', repere: 'Repère gradué' }
export function isometryVariants(type: string): Record<string, string> | undefined {
  switch (operationFor(type)) {
    case 'reflect': return { ...gridVariants, horizontal: 'Axe horizontal' }
    case 'copy':
    case 'enlarge':
    case 'reduce':
    case 'rotate':
    case 'translate':
    case 'half-turn': return gridVariants
  }
}

const instructions: Record<Operation, string> = {
  copy: 'Reproduisez le modèle sur le quadrillage de réponse.',
  enlarge: 'Reproduisez le modèle en doublant toutes les longueurs.',
  reduce: 'Reproduisez le modèle en divisant toutes les longueurs par deux.',
  translate: 'Déplacez chaque point de la figure selon la flèche.\nTracez la figure obtenue.',
  rotate: 'Faites tourner la figure d’un quart de tour autour du point O.\nSuivez le sens indiqué.',
  reflect: 'Dessinez le reflet de la figure de l’autre côté de l’axe.',
  'half-turn': 'Faites tourner la figure d’un demi-tour autour du point O.\nTracez la figure obtenue.',
}

export function isometryItems(type: string, count: number, rng: Rng, requestedVariant?: string) {
  const operation = operationFor(type)
  const variants = isometryVariants(type)
  if (!operation || !variants) return
  const variant = requestedVariant && Object.hasOwn(variants, requestedVariant) ? requestedVariant : 'grille'
  const models = shuffle(rng, isometryModelsFor(operation))
  return {
    instruction: variant === 'amorce' ? `${instructions[operation]}\nAidez-vous du trait déjà tracé.` : instructions[operation],
    items: models.slice(0, count).map((model): MathItem => ({
      layout: 'symmetry-grid',
      answer: '',
      isometry: { modelId: model.id, operation, variant, reverse: operation === 'rotate' && rng() < 0.5 },
    })),
  }
}

type Transform = (point: Point) => Point
export type GridPanel = {
  x: number
  y: number
  columns: number
  rows: number
  basis: readonly [Point, Point]
  label?: string
}

const squareBasis = [[1, 0], [0, 1]] as const
const offset = (x: number, y: number, scale = 1): Transform => ([px, py]) => [x + px * scale, y + py * scale]
export const projectGridPoint = ({ x, y, basis: [u, v] }: GridPanel, [px, py]: Point): Point =>
  [x + px * u[0] + py * v[0], y + px * u[1] + py * v[1]]

const movePaths = (paths: readonly FigurePath[], transform: Transform) => paths.map(path => ({
  ...path,
  points: path.points.map(transform),
  holes: path.holes?.map(hole => hole.map(transform)),
}))

export function isometryDrawing(practice: IsometryPractice) {
  const model = figuresById.get(practice.modelId)
  if (!model) return
  const { operation, variant, reverse } = practice
  const uniformCopyGrid = operation === 'copy' && copyFigureIds.has(model.id)
  const basis = squareBasis
  const modelBasis = model.basis
  let modelPaths = model.paths
  if (modelBasis && !uniformCopyGrid) {
    const [u, v] = modelBasis
    const skew = u[0] * v[0] + u[1] * v[1]
    if (Math.abs(skew) > .05) {
      const lattice = { x: 0, y: 0, columns: 0, rows: 0, basis: modelBasis }
      const projected = movePaths(modelPaths, point => projectGridPoint(lattice, point))
      const vertices = projected.flatMap(path => path.points)
      const left = Math.min(...vertices.map(([x]) => x))
      const top = Math.min(...vertices.map(([, y]) => y))
      modelPaths = movePaths(projected, offset(-left, -top))
    }
  }
  const vertices = modelPaths.flatMap(path => path.points)
  const width = Math.max(...vertices.map(([x]) => x))
  const height = Math.max(...vertices.map(([, y]) => y))
  const w = Math.ceil(width)
  const h = Math.ceil(height)
  const sourceScale = operation === 'reduce' ? 2 : 1
  const answerScale = operation === 'enlarge' ? 2 : 1
  const panels: GridPanel[] = []
  let source = offset(1, 1, sourceScale)
  let target = offset(1, 1, answerScale)
  let axis: [Point, Point] | undefined
  let center: Point | undefined
  let slide: [Point, Point] | undefined

  if (uniformCopyGrid) {
    panels.push(
      { x: 0, y: 0, columns: copyGridSize, rows: copyGridSize, basis, label: 'Modèle' },
      { x: 0, y: copyGridSize + 2.2, columns: copyGridSize, rows: copyGridSize, basis, label: 'À tracer' },
    )
    source = target = offset(Math.floor((copyGridSize - w) / 2), Math.floor((copyGridSize - h) / 2))
  } else if (operation === 'copy' || operation === 'reduce' || operation === 'enlarge') {
    const cols = (scale: number) => Math.ceil(width * scale) + 2
    const rows = (scale: number) => Math.ceil(height * scale) + 2
    const tall = Math.max(rows(sourceScale), rows(answerScale))
    const sideWidth = cols(sourceScale) + cols(answerScale) + 2
    const stacked = operation === 'copy' || sideWidth > Math.max(34, 2.2 * tall)
    panels.push(
      { x: 0, y: 0, columns: cols(sourceScale), rows: rows(sourceScale), basis, label: 'Modèle' },
      { x: stacked ? 0 : cols(sourceScale) + 1.5,
        y: stacked ? rows(sourceScale) + 2.2 : 0,
        columns: cols(answerScale), rows: rows(answerScale), basis, label: 'À tracer' },
    )
  } else {
    const x = w + 2
    const y = h + 2
    let columns = 2 * x
    let rows = 2 * y
    if (operation === 'reflect') {
      if (variant === 'horizontal') {
        columns = w + 2
        axis = [[0, y], [columns, y]]
        target = ([px, py]) => [px + 1, 2 * y - 1 - py]
      } else {
        rows = h + 2
        axis = [[x, 0], [x, rows]]
        target = ([px, py]) => [2 * x - 1 - px, py + 1]
      }
    } else if (operation === 'translate') {
      const dx = w + 2
      const dy = 2
      rows = h + dy + 4
      slide = [[1, rows - dy - 1], [1 + dx, rows - 1]]
      target = offset(1 + dx, 1 + dy)
    } else if (operation === 'half-turn') {
      center = [x, y]
      target = ([px, py]) => [2 * x - 1 - px, 2 * y - 1 - py]
    } else {
      center = [x, y]
      target = reverse
        ? ([px, py]) => [x - y + 1 + py, y + x - 1 - px]
        : ([px, py]) => [x + y - 1 - py, y - x + 1 + px]
      columns = reverse ? Math.max(w, h) + 4 : w + h + 4
      rows = reverse ? h + w + 4 : Math.max(w, h) + 4
      if (reverse && h > w) {
        const shift = h - w
        center = [x + shift, y]
        source = offset(1 + shift, 1)
        const rotate = target
        target = point => {
          const [rx, ry] = rotate(point)
          return [rx + shift, ry]
        }
      } else if (!reverse && w > h) {
        const shift = w - h
        center = [x, y + shift]
        source = offset(1, 1 + shift)
        const rotate = target
        target = point => {
          const [rx, ry] = rotate(point)
          return [rx, ry + shift]
        }
      }
    }
    panels.push({ x: 0, y: 0, columns, rows, basis })
  }

  const sourcePanel = panels[0]!
  const targetPanel = panels[1] ?? sourcePanel
  const original = movePaths(modelPaths, point => projectGridPoint(sourcePanel, source(point)))
  const solution = movePaths(modelPaths, point => projectGridPoint(targetPanel, target(point)))
  const lines = solution.filter(path => path.stroke !== false)
  const segments = (lines.length ? lines : solution).flatMap(({ points }) =>
    points.slice(1).map((end, index) => ({ start: points[index]!, end })))
  const longest = segments.reduce<typeof segments[number] | undefined>((best, segment) => {
    const length = ({ start, end }: typeof segment) => Math.hypot(end[0] - start[0], end[1] - start[1])
    return !best || length(segment) > length(best) ? segment : best
  }, undefined)
  return { label: model.label, panels, original, solution, axis, center, slide,
    starter: variant === 'amorce' ? longest : undefined, dots: variant === 'points', axes: variant === 'repere' }
}
