import { createRng, int, shuffle, type Rng } from './rng'
import solidModels from './media/solid-views/models.json'
import { solidProjections } from './geometry-measurement'
import { COORD_SHAPES, DEFAULT_COORD_BOARD_LAYOUT, resolveCaseBoardGrid } from './coord-reperage'
import type { CoordBoardLayout, CoordShape, Difficulty, MathItem, PageConfig, SpatialPoint } from './types'

export const SIDE_VIEW = 'vues-solides-cote'
export const TOP_VIEW = 'vues-solides-dessus'
export const CAMERA_VIEWS = 'vues-solides-fleches'
export const DRAW_SOLID_VIEWS = 'vues-solides-dessiner'
export const ASSEMBLE_SOLID = 'vues-solides-assembler'
export const LABEL_SOLID_VIEWS = 'figures-vues-solide'
export const CHOOSE_SOLID = 'figures-solide-depuis-vues'
export const COMPLETE_SOLID_PLAN = 'vues-solides-completer-plan'
export const ASSEMBLE_SOLID_PLAN = 'vues-solides-dessiner-depuis-plan'
export const COMPARE_SOLID_PLANS = 'vues-solides-comparer-plans'
export const SOLID_PLAN_SIZE = 5
export const MAX_SOLID_PLAN_PILES = SOLID_PLAN_SIZE ** 2
export const OBLIQUE_GRID = 'reperage-grille-oblique'
export const CIRCULAR_GRID = 'reperage-grille-circulaire'
export const GRID_COORDINATE_INSTRUCTION = 'Observez le quadrillage et répondez aux questions.'
export const spatialGrids = {
  'reperage-grille-carree': 'square',
  'reperage-grille-rectangulaire': 'rectangle',
  [OBLIQUE_GRID]: 'oblique',
  [CIRCULAR_GRID]: 'circle',
} as const

export function isSpatialFullPageType(type: string) {
  return type === SIDE_VIEW || type === TOP_VIEW || type === CAMERA_VIEWS || type === LABEL_SOLID_VIEWS ||
    type === CHOOSE_SOLID || type === DRAW_SOLID_VIEWS || type === ASSEMBLE_SOLID || type === COMPLETE_SOLID_PLAN ||
    type === ASSEMBLE_SOLID_PLAN || type === COMPARE_SOLID_PLANS || type === 'figures-plan-piles' || Object.hasOwn(spatialGrids, type)
}

export const viewingSides = [2, 4, 6, 8] as const
export type ViewingSide = (typeof viewingSides)[number]
export type Camera = ViewingSide | 1 | 3 | 5 | 7
export type CubeColor = 'red' | 'green' | 'blue' | 'yellow' | 'orange' | 'cream'
export type Board = CubeColor[][][]
export type FlatView = (CubeColor | null)[][]
export type GridKind = (typeof spatialGrids)[keyof typeof spatialGrids]
export type GridSymbol = CoordShape | 'dot'
export const symbolNames: Record<GridSymbol, string> = {
  point: 'le point', circle: 'le disque', triangle: 'le triangle', square: 'le carré', diamond: 'le losange',
  star: 'l’étoile', plus: 'le signe plus', heart: 'le cœur', pentagon: 'le pentagone', hexagon: 'l’hexagone',
  oval: 'l’ovale', crescent: 'la lune', arrow: 'la flèche', cross: 'la croix', trapezoid: 'le trapèze',
  house: 'la maison', dot: 'le rond',
}
export type GridMark = SpatialPoint & { symbol: GridSymbol }
export const solidViewNames = { face: 'Face', right: 'Côté droit', top: 'Dessus' } as const
export type SolidView = keyof typeof solidViewNames
export const solidViews: readonly SolidView[] = ['face', 'right', 'top']

export type GridPractice = {
  kind: 'grid'; grid: GridKind; columns: number; rows: number
  boardLayout?: CoordBoardLayout
  caseMm?: number
  read: GridMark[]; place: GridMark[]
}
export type SolidPlanPractice =
  | { kind: 'complete-plan'; board: Board }
  | { kind: 'assemble-plan'; board: Board }
  | { kind: 'compare-plans'; boards: [Board, Board] }
export type SpatialReasoning =
  | { kind: 'side' | 'top'; board: Board; side: ViewingSide; choices: FlatView[]; correct: number }
  | { kind: 'cameras'; board: Board; cameras: Camera[] }
  | { kind: 'label-solid'; board: Board; order: SolidView[] }
  | { kind: 'choose-solid'; boards: Board[]; shown: SolidView[]; correct: number }
  | { kind: 'draw-solid'; board: Board }
  | { kind: 'assemble-solid'; board: Board }
  | SolidPlanPractice
  | GridPractice

const stackColors: readonly CubeColor[] = ['red', 'green', 'blue', 'yellow']

export function rotateGrid<T>(grid: T[][], turns: number): T[][] {
  let rotated = grid
  for (let i = 0; i < turns; i++) {
    rotated = rotated[0]!.map((_, column) => rotated.map(row => row[column]!).reverse())
  }
  return rotated
}

export function sideTurns(side: ViewingSide) {
  return { 2: 2, 4: 1, 6: 0, 8: 3 }[side]
}

export function cameraCorner(board: Board, camera: 1 | 3 | 5 | 7) {
  return rotateGrid(board, { 1: 2, 3: 1, 5: 0, 7: 3 }[camera])
}

export function heightOf(board: Board) {
  return Math.max(...board.flat().map(pile => pile.length))
}

export function solidPlanPileCount(count?: number) {
  return Number.isFinite(count) ? Math.max(1, Math.min(MAX_SOLID_PLAN_PILES, Math.round(count!))) : 4
}

export function topView(board: Board): FlatView {
  return board.map(row => row.map(pile => pile.at(-1) ?? null))
}

export function sideView(board: Board, side: ViewingSide): FlatView {
  const rows = [...rotateGrid(board, sideTurns(side))].reverse()
  const height = heightOf(board)
  return Array.from({ length: height }, (_, i) => rows[0]!.map((_, x) => {
    const z = height - i - 1
    return rows.find(row => row[x]!.length > z)?.[x]?.[z] ?? null
  }))
}

export function cubeView(board: Board, view: SolidView): FlatView {
  return view === 'top' ? topView(board) : sideView(board, view === 'face' ? 6 : 4)
}

function colorModel(heights: number[][], colorAt = (x: number, y: number) => stackColors[(x + y * 2) % stackColors.length]!): Board {
  return heights.map((row, y) => row.map((height, x) => Array<CubeColor>(height).fill(colorAt(x, y))))
}

const introductoryDrawingModels = [
  [[2, 0, 1], [1, 2, 0]],
  [[1, 1, 0], [2, 0, 2]],
  [[0, 2, 1], [1, 1, 0]],
  [[1, 0, 2], [0, 2, 1]],
]

function drawSolidViews(rng: Rng, count: number, difficulty: Difficulty): MathItem[] {
  const models = shuffle(rng, difficulty === 'facile' ? introductoryDrawingModels : solidModels)
  return Array.from({ length: count }, (_, index) => {
    const model = models[index % models.length]!
    const heights = difficulty === 'avance' ? model.map((row, y) => [...row, y === 0 ? 4 : int(rng, 1, 3)]) : model
    const board = colorModel(heights)
    return {
      layout: 'text', spatialReasoning: { kind: 'draw-solid', board },
      answer: solidViews.map(view => `${solidViewNames[view]} : ${cubeView(board, view).flat().filter(Boolean).length} cases coloriées`).join(' · '),
    }
  })
}

const assemblyModels: Record<Difficulty, number[][][]> = {
  facile: [...introductoryDrawingModels, [[2, 1, 0], [1, 0, 2]]],
  moyen: solidModels,
  avance: [
    [[2, 0, 2, 0], [1, 3, 1, 1], [0, 1, 0, 4]],
    [[1, 1, 0, 0], [0, 2, 1, 0], [0, 3, 1, 4]],
    [[2, 1, 0, 0], [3, 0, 3, 4], [0, 1, 0, 2]],
    [[0, 0, 1, 0], [2, 0, 3, 4], [1, 3, 0, 0]],
    [[3, 3, 3, 0], [1, 0, 1, 0], [0, 1, 2, 4]],
    [[0, 2, 1, 1], [1, 0, 0, 0], [0, 2, 0, 4]],
  ],
}

// Le sommet de chaque pile doit apparaître de face ou du côté droit.
function readableAssembly(heights: number[][]) {
  return heights.every((row, y) => row.every((height, x) => height === 0 ||
    heights.slice(y + 1).every(inFront => inFront[x]! < height) || row.slice(x + 1).every(onRight => onRight < height)))
}

function assembleSolid(rng: Rng, count: number, difficulty: Difficulty): MathItem[] {
  const models = shuffle(rng, assemblyModels[difficulty].filter(readableAssembly))
  return Array.from({ length: count }, (_, index) => {
    const heights = models[index % models.length]!
    const palette = shuffle(rng, stackColors)
    // Les piles d'une même colonne ou rangée ont des couleurs distinctes.
    const board = colorModel(heights, (x, y) => palette[(x + y) % palette.length]!)
    return { layout: 'text', spatialReasoning: { kind: 'assemble-solid', board },
      answer: `${heights.flat().reduce((total, height) => total + height, 0)} cubes` }
  })
}

function viewKey(board: Board, shown: readonly SolidView[]) {
  return JSON.stringify(shown.map(view => cubeView(board, view)))
}

export function plansShareView([a, b]: [Board, Board], view: SolidView): boolean {
  return viewKey(a, [view]) === viewKey(b, [view])
}

export function cubeCount(board: Board): number {
  return board.flat().reduce((sum, pile) => sum + pile.length, 0)
}

const heightPlanModels = [
  [[2, 0, 3], [1, 2, 0]],
  [[0, 3, 1], [2, 0, 1]],
  [[3, 0, 2], [2, 1, 0]],
  [[3, 0, 2], [0, 2, 1]],
]

const comparingPlanModels: [number[][], number[][]][] = [
  [[[1, 2], [2, 2]], [[2, 2], [2, 2]]],
  [[[0, 2], [2, 1]], [[0, 2], [2, 3]]],
  [[[1, 2, 1], [0, 2, 1]], [[1, 2, 1], [0, 3, 1]]],
  [[[0, 2, 1], [1, 1, 0]], [[0, 2, 0], [1, 1, 1]]],
  [[[1, 3], [3, 0]], [[2, 3], [3, 0]]],
]

export function solidPlanExample(): Board {
  return colorModel(heightPlanModels[0]!)
}

export function hiddenCubesExample(): [Board, Board] {
  const [a, b] = comparingPlanModels[0]!
  return [colorModel(a, () => 'cream'), colorModel(b, () => 'cream')]
}

function solidPlanItem(question: SolidPlanPractice): MathItem {
  const answer = question.kind !== 'compare-plans'
    ? [...question.board.flatMap((row, y) => row.flatMap((pile, x) =>
      pile.length ? [`${gridCode({ x, y })} = ${pile.length}`] : [])), `${cubeCount(question.board)} cubes`]
    : [...solidViews.map(view => `${solidViewNames[view]} : ${plansShareView(question.boards, view) ? 'même vue' : 'vue différente'}`),
      ...question.boards.map((board, i) => `Solide ${choiceLetter(i)} : ${cubeCount(board)} cubes`)]
  return { layout: 'text', spatialReasoning: question, answer: answer.join(' · ') }
}

export function expandSolidPlanGrid(practice: SpatialReasoning | undefined): Board | undefined {
  if (practice?.kind !== 'complete-plan' && practice?.kind !== 'assemble-plan') return
  const { board } = practice
  const rows = Math.max(board.length, SOLID_PLAN_SIZE)
  const columns = Math.max(board[0]!.length, SOLID_PLAN_SIZE)
  if (rows === board.length && columns === board[0]!.length) return
  return Array.from({ length: rows }, (_, y) => Array.from({ length: columns }, (_, x) => board[y]?.[x] ?? []))
}

function labelSolid(board: Board, order: SolidView[]): MathItem {
  return { layout: 'text', spatialReasoning: { kind: 'label-solid', board, order },
    answer: solidViews.map(view => `${solidViewNames[view]} : ${choiceLetter(order.indexOf(view))}`).join(' · ') }
}

function chooseSolid(boards: Board[], shown: SolidView[], correct: number): MathItem {
  return { layout: 'text', spatialReasoning: { kind: 'choose-solid', boards, shown, correct }, answer: choiceLetter(correct) }
}

function oldModel(id: string) {
  return solidModels[Number(id) - 1]
}

export function upgradeLegacySolid(item: MathItem, type: string): MathItem | undefined {
  if (type === LABEL_SOLID_VIEWS && item.solidViews) {
    const heights = oldModel(item.solidViews.image)
    if (!heights) return undefined
    const original = solidProjections(heights).map(cells => JSON.stringify(cells))
    const knownOrder = item.solidViews.views.map(({ cells }) => solidViews[original.indexOf(JSON.stringify(cells))])
    const order = new Set(knownOrder).size === 3 && knownOrder.every(view => view !== undefined) ? knownOrder : [...solidViews]
    return { ...item, ...labelSolid(colorModel(heights), order), solidViews: undefined }
  }
  if (type === CHOOSE_SOLID && item.spatial && 'models' in item.spatial) {
    const models = item.spatial.models.map(oldModel)
    if (models.some(model => !model)) return undefined
    const projections = item.spatial.projections
    const shown = projections.map(({ label }) => solidViews[['Face', 'Côté', 'Dessus'].indexOf(label)])
    if (!shown.length || !shown.every(view => view !== undefined)) return undefined
    const keys = projections.map(({ cells }) => JSON.stringify(cells))
    const matching = models.map((model, index) => ({ index, views: solidProjections(model!).map(cells => JSON.stringify(cells)) }))
      .filter(({ views }) => shown.every((view, index) => views[solidViews.indexOf(view)] === keys[index]))
    if (matching.length !== 1) return undefined
    return { ...item, ...chooseSolid(models.map(model => colorModel(model!)), shown, matching[0]!.index), spatial: undefined }
  }
  return undefined
}

function existingSolidPractice(type: string, rng: Rng, count: number, difficulty: Difficulty): MathItem[] {
  const boards = shuffle(rng, solidModels.map(heights => colorModel(heights)))
  if (type === LABEL_SOLID_VIEWS) {
    const distinct = boards.filter(board => new Set(solidViews.map(view => viewKey(board, [view]))).size === solidViews.length)
    return Array.from({ length: count }, (_, i) => labelSolid(distinct[i % distinct.length]!, shuffle(rng, solidViews)))
  }
  const shown = difficulty === 'facile' ? solidViews.slice(1) : [...solidViews]
  return Array.from({ length: count }, (_, i) => {
    const target = boards[i % boards.length]!
    const used = new Set([viewKey(target, shown)])
    const alternatives = boards.filter(board => {
      const key = viewKey(board, shown)
      if (used.has(key)) return false
      used.add(key)
      return true
    }).slice(0, 2)
    const candidates = shuffle(rng, [target, ...alternatives])
    return chooseSolid(candidates, shown, candidates.indexOf(target))
  })
}

function stackBoard(rng: Rng, side: ViewingSide, size: number, height: number): Board {
  const aligned = Array.from({ length: size }, () => Array.from({ length: size }, (): CubeColor[] => []))
  const [shared, c2, c3] = shuffle(rng, Array.from({ length: size }, (_, i) => i))
  const [far, near] = [int(rng, 0, 1), int(rng, size - 2, size - 1)]
  const colors = shuffle(rng, stackColors)
  aligned[far]![shared!] = Array<CubeColor>(height).fill(colors[0]!)
  aligned[near]![shared!] = Array<CubeColor>(height - 2).fill(colors[1]!)
  aligned[int(rng, 0, size - 1)]![c2!] = Array<CubeColor>(height - 1).fill(colors[2]!)
  aligned[int(rng, 0, size - 1)]![c3!] = [colors[3]!]
  return rotateGrid(aligned, (4 - sideTurns(side)) % 4)
}

function matchView(kind: 'side' | 'top', rng: Rng, difficulty: Difficulty): MathItem {
  const side = viewingSides[int(rng, difficulty === 'facile' ? 1 : 0, viewingSides.length - 1)]!
  const size = difficulty === 'avance' ? 6 : 5
  const board = stackBoard(rng, side, size, difficulty === 'facile' ? 3 : 4)
  return viewChoices(kind, board, side, rng)
}

function viewChoices(kind: 'side' | 'top', board: Board, side: ViewingSide, rng: Rng): MathItem {
  const exact = kind === 'top' ? topView(board) : sideView(board, side)
  const candidates = kind === 'top' ? [1, 2, 3].map(turn => rotateGrid(exact, turn)) : [
    ...shuffle(rng, viewingSides.filter(other => other !== side)).map(other => sideView(board, other)),
    exact.map(row => [...row].reverse()),
    ...[1, 2, 3].map(shift => exact.map(row => row.map(color =>
      color ? stackColors[(stackColors.indexOf(color) + shift) % stackColors.length]! : null))),
  ]
  const seen = new Set([JSON.stringify(exact)])
  const distractors = candidates.filter(candidate => {
    const key = JSON.stringify(candidate)
    if (seen.has(key)) return false
    seen.add(key)
    return true
  }).slice(0, 3)
  const choices = shuffle(rng, [exact, ...distractors])
  const correct = choices.indexOf(exact)
  return { layout: 'text', spatialReasoning: { kind, side, board, choices, correct }, answer: choiceLetter(correct) }
}

export function spatialQuestionWithPayload(question: Exclude<SpatialReasoning, GridPractice>): MathItem | string {
  const item = (answer: string): MathItem => ({ layout: 'text', spatialReasoning: question, answer })
  switch (question.kind) {
    case 'side':
    case 'top': {
      const next = viewChoices(question.kind, question.board, question.side, createRng(863))
      const p = next.spatialReasoning
      return p && (p.kind === 'side' || p.kind === 'top') && p.choices.length > 1
        ? next : 'Il doit rester au moins deux vues différentes parmi les choix.'
    }
    case 'cameras':
      return item(question.cameras.map((camera, i) => `${choiceLetter(i)} : ${camera}`).join(' · '))
    case 'label-solid':
      return labelSolid(question.board, question.order)
    case 'choose-solid':
      return chooseSolid(question.boards, question.shown, question.correct)
    case 'draw-solid':
      return item(solidViews.map((view) =>
        `${solidViewNames[view]} : ${cubeView(question.board, view).flat().filter(Boolean).length} cases coloriées`).join(' · '))
    case 'assemble-solid': {
      const heights = question.board.map((row) => row.map((pile) => pile.length))
      return readableAssembly(heights)
        ? item(`${heights.flat().reduce((total, height) => total + height, 0)} cubes`)
        : 'Le sommet de chaque pile doit rester visible de face ou du côté droit.'
    }
    case 'complete-plan':
    case 'assemble-plan':
    case 'compare-plans':
      return solidPlanItem(question)
  }
}

export function cameraBoard(colors: readonly CubeColor[]): Board {
  return Array.from({ length: 4 }, (_, y) => Array.from({ length: 5 }, (_, x) => {
    const edge = y === 0 ? colors[0]! : y === 3 ? colors[1]! : x === 0 ? colors[2]! : x === 4 ? colors[3]! : 'cream'
    return [edge, 'orange', edge]
  }))
}

function matchCameras(rng: Rng, difficulty: Difficulty): MathItem {
  const board = cameraBoard(shuffle(rng, stackColors))
  const sides = shuffle(rng, viewingSides)
  const corners = shuffle<Camera>(rng, [1, 3, 5, 7])
  const cameras = difficulty === 'facile' ? sides
    : shuffle(rng, [...sides.slice(0, 2), ...corners.slice(0, 2)])
  return { layout: 'text', spatialReasoning: { kind: 'cameras', board, cameras },
    answer: cameras.map((camera, i) => `${choiceLetter(i)} : ${camera}`).join(' · ') }
}

export function choiceLetter(index: number) {
  return String.fromCharCode(65 + index)
}

export function gridCode({ x, y }: SpatialPoint) {
  return `${choiceLetter(x)}${y + 1}`
}

export function gridMarksAnswer(marks: readonly GridMark[]) {
  return marks.map(mark => `${symbolNames[mark.symbol]} en ${gridCode(mark)}`).join(' · ')
}

const simpleGridSymbols = ['star', 'triangle', 'cross', 'diamond', 'dot'] as const

export function resolveCircularGrid(config: Pick<PageConfig, 'coordCols' | 'coordRows' | 'difficulty'>) {
  const advanced = config.difficulty === 'avance'
  return {
    branches: Math.min(12, Math.max(3, Math.round(config.coordCols || (advanced ? 8 : 7)))),
    circles: Math.min(10, Math.max(2, Math.round(config.coordRows || (advanced ? 5 : 4)))),
  }
}

export const MAX_GRID_TASK_SHAPES = 6

export function gridTaskCounts(config: Pick<PageConfig, 'coordReadCount' | 'coordPlaceCount'>, capacity: number) {
  const count = (value = 4) => Math.min(MAX_GRID_TASK_SHAPES, Math.max(1, Math.round(value)))
  const read = Math.min(count(config.coordReadCount), capacity - 1)
  const place = Math.min(count(config.coordPlaceCount), capacity - read)
  return { read, place }
}

function readGrid(grid: GridKind, rng: Rng, difficulty: Difficulty, custom?: {
  columns: number; rows: number; caseMm?: number; boardLayout?: CoordBoardLayout
}, config: Pick<PageConfig, 'coordReadCount' | 'coordPlaceCount'> = {}): MathItem {
  const size = difficulty === 'avance' ? 6 : 5
  const columns = custom?.columns ?? (grid === 'circle' ? size + 2 : grid === 'rectangle' ? size + 1 : size)
  const rows = custom?.rows ?? (grid === 'circle' ? size - 1 : grid === 'rectangle' ? size - 1 : size)
  const spots = shuffle(rng, Array.from({ length: columns * rows }, (_, index) => ({ x: index % columns, y: Math.floor(index / columns) })))
  const coordinateGrid = grid === 'circle' || grid === 'oblique'
  const symbols = coordinateGrid ? COORD_SHAPES : simpleGridSymbols
  const counts = coordinateGrid ? gridTaskCounts(config, spots.length)
    : { read: 2, place: difficulty === 'avance' ? 3 : 2 }
  const markCount = counts.read + counts.place
  const marks = shuffle<GridSymbol>(rng, symbols).slice(0, Math.min(markCount, spots.length))
    .map((symbol, i) => ({ ...spots[i]!, symbol }))
  const place = marks.slice(counts.read)
  const read = marks.slice(0, counts.read)
  return { layout: 'text', spatialReasoning: { kind: 'grid', grid, columns, rows, read, place, ...custom },
    answer: gridMarksAnswer([...read, ...place]) }
}

export function circularGridItem(config: PageConfig, rng: Rng): MathItem {
  const { branches, circles } = resolveCircularGrid(config)
  return readGrid('circle', rng, config.difficulty ?? 'moyen', { columns: branches, rows: circles }, config)
}

export function obliqueGridItem(config: PageConfig, rng: Rng): MathItem {
  const { cols, rows, cellMm } = resolveCaseBoardGrid(config)
  const boardLayout = config.coordBoardLayout ?? { ...DEFAULT_COORD_BOARD_LAYOUT, columnLabels: 'top', rowLabels: 'left' }
  return readGrid('oblique', rng, config.difficulty ?? 'moyen', { columns: cols, rows, caseMm: cellMm * 2, boardLayout }, config)
}

export function tryGenerateSpatialReasoning(
  type: string, rng: Rng, count: number, difficulty: Difficulty, variant?: string, piles?: number,
): MathItem[] | undefined {
  if (type === LABEL_SOLID_VIEWS || type === CHOOSE_SOLID) return existingSolidPractice(type, rng, count, difficulty)
  if (type === DRAW_SOLID_VIEWS) return drawSolidViews(rng, count, difficulty)
  if (type === ASSEMBLE_SOLID) return assembleSolid(rng, count, difficulty)
  if (type === COMPLETE_SOLID_PLAN) {
    const kind = variant === 'dessiner' ? 'assemble-plan' : 'complete-plan'
    const positions = shuffle(rng, Array.from({ length: MAX_SOLID_PLAN_PILES }, (_, i) => i))
    const heights = Array.from({ length: SOLID_PLAN_SIZE }, () => Array<number>(SOLID_PLAN_SIZE).fill(0))
    for (const cell of positions.slice(0, solidPlanPileCount(piles))) {
      heights[Math.floor(cell / SOLID_PLAN_SIZE)]![cell % SOLID_PLAN_SIZE] = int(rng, 1, 4)
    }
    return [solidPlanItem({ kind, board: colorModel(heights) })]
  }
  if (type === ASSEMBLE_SOLID_PLAN) return shuffle(rng, difficulty === 'facile' ? heightPlanModels : assemblyModels[difficulty]).slice(0, count).map(heights =>
    solidPlanItem({ kind: 'assemble-plan', board: colorModel(heights) }))
  if (type === COMPARE_SOLID_PLANS) return shuffle(rng, comparingPlanModels).slice(0, count).map(([a, b]) =>
    solidPlanItem({ kind: 'compare-plans', boards: [colorModel(a, () => 'cream'), colorModel(b, () => 'cream')] }))
  if (type === SIDE_VIEW || type === TOP_VIEW) {
    const kind = type === TOP_VIEW || variant === 'dessus' ? 'top' : 'side'
    return Array.from({ length: count }, () => matchView(kind, rng, difficulty))
  }
  if (type === CAMERA_VIEWS) return [matchCameras(rng, difficulty)]
  if (Object.hasOwn(spatialGrids, type)) return [readGrid(spatialGrids[type as keyof typeof spatialGrids], rng, difficulty)]
  return undefined
}
