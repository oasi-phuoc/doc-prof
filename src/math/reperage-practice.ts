import { COUNT_PICTURES } from './counting-collections'
import { formatAxesCoord } from './coord-reperage'
import { arrows } from './reperage-games'
import { int, pick, shuffle, type Rng } from './rng'
import type { CoordScene, Difficulty, ExerciseType, MathItem } from './types'
import { positionSceneInstruction, type PositionScene } from './position-scenes'

export const reperageExercises = {
  positions: 'reperage-positions-images',
  missingArrow: 'reperage-fleche-manquante',
  positiveAxes: 'reperage-axes-positifs',
  quadrants: 'reperage-identifier-cadran',
  alignment: 'reperage-points-alignes',
} as const

const type = (id: string, label: string, instruction: string, preferredCount: number, preferredColumns = 2): ExerciseType => ({
  id, topic: 'reperage', label, instruction, description: instruction, visual: 'geo',
  preferredCount, preferredColumns, maxCount: 12, supportsNumberRange: false,
})

export const reperagePracticeTypes = [
  type(reperageExercises.positions, 'Situer les objets en images', positionSceneInstruction('image'), 3, 1),
  type(reperageExercises.missingArrow, 'Trouver la flèche manquante', 'Suivez les flèches du départ à l’arrivée. Corrigez la flèche soulignée. Entourez la flèche manquante.', 4, 1),
  type(reperageExercises.positiveAxes, 'Lire un repère à axes positifs', 'Lisez d’abord l’axe horizontal, puis l’axe vertical. Entourez les coordonnées de P.', 4),
  type(reperageExercises.quadrants, 'Reconnaître les cadrans et les axes', 'Situez chaque point. Entourez la réponse qui convient.', 6),
  type(reperageExercises.alignment, 'Repérer les points alignés', 'Repérez les trois points qui sont sur une même droite. Entourez la lettre du point qui reste.', 4),
]

export const positionPictures = {
  house: { name: 'la maison', src: COUNT_PICTURES.house },
  apple: { name: 'la pomme', src: COUNT_PICTURES.apple },
  basket: { name: 'le panier', src: COUNT_PICTURES.appleBasket },
  fish: { name: 'le poisson', src: COUNT_PICTURES.fish },
  hat: { name: 'le bonnet', src: COUNT_PICTURES.hat },
  star: { name: 'l’étoile', src: COUNT_PICTURES.star },
  moon: { name: 'la lune', src: COUNT_PICTURES.moon },
  brush: { name: 'le pinceau', src: COUNT_PICTURES.brush },
} as const

type Picture = keyof typeof positionPictures
type Arrow = typeof arrows[number]
type Point = { x: number; y: number }

export const pictureDirections = ['au-dessus', 'à gauche', 'à droite', 'au-dessous'] as const
export const missingArrowBoard = { columns: 6, rows: 5 } as const

export type ReperageVisual =
  | { kind: 'positions'; center: Picture; neighbors: Picture[] }
  | PositionScene
  | { kind: 'arrows'; cells: Point[]; steps: Arrow[]; missing: number; wrong?: { index: number; shown: Arrow } }
  | { kind: 'axes'; scene: CoordScene }

export const positionExample: ReperageVisual = {
  kind: 'positions', center: 'house', neighbors: ['star', 'apple', 'basket', 'fish'],
}

function choice(rng: Rng, visual: ReperageVisual, prompt: string, answer: string, distractors: readonly string[]): MathItem {
  return { layout: 'select', reperageVisual: visual, prompt, answer, options: shuffle(rng, [answer, ...distractors]) }
}

function positions(rng: Rng, direction: number): MathItem {
  const [center, ...rest] = shuffle(rng, Object.keys(positionPictures) as Picture[])
  const neighbors = rest.slice(0, pictureDirections.length)
  return choice(rng, { kind: 'positions', center: center!, neighbors },
    `Quel objet est ${pictureDirections[direction]} de l’objet du milieu ?`, positionPictures[neighbors[direction]!].name,
    neighbors.filter((_, i) => i !== direction).map(picture => positionPictures[picture].name))
}

const moves: Record<Arrow, Point> = { '↑': { x: 0, y: -1 }, '→': { x: 1, y: 0 }, '↓': { x: 0, y: 1 }, '←': { x: -1, y: 0 } }
const arrowRoutes: readonly (readonly number[])[] = [
  [0, 1, 0, 1, 2, 1, 0, 1], [1, 1, 2, 2, 3, 2, 1, 1],
  [1, 0, 0, 3, 0, 1, 1, 2], [2, 1, 1, 0, 1, 2, 1, 0],
  [0, 1, 1, 2, 1, 2, 3, 2], [1, 1, 2, 1, 0, 0, 3, 0],
]

function missingArrow(rng: Rng, missing: number): MathItem {
  const turn = int(rng, 0, arrows.length - 1)
  const direction = pick(rng, [-1, 1])
  const steps = pick(rng, arrowRoutes).map(index => arrows[(index * direction + turn + arrows.length) % arrows.length]!)
  const cells: Point[] = [{ x: 0, y: 0 }]
  for (const step of steps) {
    const previous = cells.at(-1)!
    cells.push({ x: previous.x + moves[step].x, y: previous.y + moves[step].y })
  }
  const offsetX = int(rng, -Math.min(...cells.map(({ x }) => x)), missingArrowBoard.columns - 1 - Math.max(...cells.map(({ x }) => x)))
  const offsetY = int(rng, -Math.min(...cells.map(({ y }) => y)), missingArrowBoard.rows - 1 - Math.max(...cells.map(({ y }) => y)))
  const answer = steps[missing]!
  // Two unknown steps have one solution if they match, or if they are perpendicular
  // and swapping them would leave the underlined arrow unchanged.
  const wrongIndex = pick(rng, steps.flatMap((step, index) =>
    index !== missing && (step === answer || moves[step].x * moves[answer].x + moves[step].y * moves[answer].y === 0) ? [index] : []))
  const wrong = { index: wrongIndex, shown: steps[wrongIndex] === answer ? pick(rng, arrows.filter(arrow => arrow !== answer)) : answer }
  return { ...choice(rng, {
    kind: 'arrows', cells: cells.map(({ x, y }) => ({ x: x + offsetX, y: y + offsetY })), steps, missing, wrong,
  }, '', answer, arrows.filter(arrow => arrow !== answer)), hideItemNumber: true }
}

function axesScene(points: readonly Point[], positive = false): CoordScene {
  return {
    variant: 'axes', axis: 'numeric', cols: 8, rows: 8, cellMm: 4, step: 1, unitSquares: 1,
    originCol: positive ? 0 : 4, originRow: positive ? 0 : 4, axisArrows: true,
    showOrigin: !points.some(({ x, y }) => x === 0 && y === 0),
    marks: points.map(({ x, y }, index) => ({ x, y, kind: 'point', label: points.length === 1 ? 'P' : String.fromCharCode(65 + index) })),
  }
}

function coordinates(rng: Rng, { x, y }: Point): MathItem {
  return choice(rng, { kind: 'axes', scene: axesScene([{ x, y }], true) }, '', formatAxesCoord(x, y),
    [formatAxesCoord(y, x), formatAxesCoord(x + 1, y), formatAxesCoord(x, y + 1)])
}

const quadrants = ['Cadran I', 'Cadran II', 'Cadran III', 'Cadran IV'] as const
const axisOptions = ['Sur l’axe horizontal', 'Sur l’axe vertical', 'À l’origine', 'Dans un cadran'] as const

function pointArea(rng: Rng, area: number): MathItem {
  const n = int(rng, 1, 3)
  const m = int(rng, 1, 3)
  const locations = [{ x: n, y: m }, { x: -n, y: m }, { x: -n, y: -m }, { x: n, y: -m },
    { x: pick(rng, [-n, n]), y: 0 }, { x: 0, y: pick(rng, [-m, m]) }, { x: 0, y: 0 }]
  const location = locations[area]!
  const signed = area < 4
  const labels = signed ? quadrants : axisOptions
  const answer = labels[signed ? area : area - 4]!
  return choice(rng, { kind: 'axes', scene: axesScene([location]) }, `Où se trouve P ${formatAxesCoord(location.x, location.y)} ?`,
    answer, labels.filter(label => label !== answer))
}

const alignmentVectors: readonly Point[] = [{ x: 1, y: 0 }, { x: 0, y: 1 }, { x: 1, y: 1 }, { x: 1, y: -1 }]

export function updatedReperageVisual(item: MathItem, type: string, visual: ReperageVisual, direction?: number): MathItem | string {
  if (visual.kind === 'position-scene') return item
  const question = (next: ReperageVisual, prompt: string, answer: string, options: readonly string[]) => ({
    ...item, reperageVisual: next, prompt, answer,
    options: [...new Set(options)].map((_, i, all) => all[(i + all.length - (item.options?.indexOf(item.answer) ?? 0) % all.length) % all.length]!),
  })
  if (visual.kind === 'positions') {
    const index = direction ?? pictureDirections.findIndex(label => item.prompt?.includes(label))
    const target = visual.neighbors[index]
    const names = visual.neighbors.map(picture => positionPictures[picture].name)
    if (!target || new Set([visual.center, ...visual.neighbors]).size !== 5) return 'Choisissez cinq objets différents.'
    return question(visual, `Quel objet est ${pictureDirections[index]} de l’objet du milieu ?`, positionPictures[target].name,
      [names[index]!, ...names.filter((_, i) => i !== index)])
  }
  if (visual.kind === 'arrows') {
    const cells = [visual.cells[0]!]
    for (const step of visual.steps) {
      const previous = cells.at(-1)!
      cells.push({ x: previous.x + moves[step].x, y: previous.y + moves[step].y })
    }
    if (cells.some(({ x, y }) => x < 0 || x >= missingArrowBoard.columns || y < 0 || y >= missingArrowBoard.rows)) {
      return 'Le parcours doit rester dans la grille.'
    }
    const answer = visual.steps[visual.missing]!
    const flagged = visual.wrong
    const corrected = flagged && visual.steps[flagged.index]
    if (flagged && corrected && (flagged.index === visual.missing || flagged.shown === corrected ||
      corrected !== answer && (flagged.shown !== answer || moves[corrected].x * moves[answer].x + moves[corrected].y * moves[answer].y !== 0))) {
      return 'Le code doit permettre de retrouver une seule flèche manquante.'
    }
    return question({ ...visual, cells }, item.prompt ?? '', answer, [answer, ...arrows.filter(arrow => arrow !== answer)])
  }
  const points = visual.scene.marks
  const positive = type === reperageExercises.positiveAxes
  if (type === reperageExercises.alignment) {
    if (new Set(points.map(({ x, y }) => `${x},${y}`)).size !== points.length) return 'Placez les points à quatre positions différentes.'
    const matches = points.flatMap((_, index) => {
      const [a, b, c] = points.filter((_, i) => i !== index)
      return (b!.x - a!.x) * (c!.y - a!.y) === (c!.x - a!.x) * (b!.y - a!.y) ? [{ index, a, b, c }] : []
    })
    if (matches.length !== 1) return 'Il doit y avoir exactement trois points sur une même droite.'
    const { index, a, b, c } = matches[0]!
    const order = [a!, b!, c!].sort((u, v) => u.x - v.x || u.y - v.y)
    const scene = { ...visual.scene, paths: [{ id: 'alignement', kind: 'segment' as const, points: [order[0]!, order[2]!], reveal: 'answer' as const }] }
    const labels = points.map(mark => mark.label!)
    return question({ ...visual, scene }, item.prompt ?? '', labels[index]!, [labels[index]!, ...labels.filter((_, i) => i !== index)])
  }
  const { x, y } = points[0]!
  const next = { ...visual, scene: { ...visual.scene, showOrigin: x !== 0 || y !== 0 } }
  if (positive) {
    const answer = formatAxesCoord(x, y)
    const nearby = [{ x: y, y: x }, { x: x < 8 ? x + 1 : x - 1, y }, { x, y: y < 8 ? y + 1 : y - 1 }, { x: x < 8 ? x + 1 : x - 1, y: y < 8 ? y + 1 : y - 1 }]
    const options = [...new Set([answer, ...nearby.map(point => formatAxesCoord(point.x, point.y))])].slice(0, 4)
    return question(next, item.prompt ?? '', answer, options)
  }
  const axis = x === 0 || y === 0
  const options = axis ? axisOptions : quadrants
  const answer = options[axis ? x === 0 && y === 0 ? 2 : y === 0 ? 0 : 1 : y > 0 ? Number(x < 0) : x < 0 ? 2 : 3]!
  return question(next, `Où se trouve P ${formatAxesCoord(x, y)} ?`, answer, [answer, ...options.filter(option => option !== answer)])
}

function alignment(rng: Rng): MathItem {
  const center = { x: int(rng, -2, 2), y: int(rng, -2, 2) }
  const vector = pick(rng, alignmentVectors)
  const aligned = [-1, 0, 1].map(scale => ({ x: center.x + scale * vector.x, y: center.y + scale * vector.y }))
  const candidates = Array.from({ length: 49 }, (_, i) => ({ x: i % 7 - 3, y: Math.floor(i / 7) - 3 }))
  const other = pick(rng, candidates.filter(({ x, y }) => (x - center.x) * vector.y !== (y - center.y) * vector.x))
  const points = shuffle(rng, [...aligned, other])
  const scene = axesScene(points)
  scene.paths = [{ id: 'alignement', kind: 'segment', points: [aligned[0]!, aligned[2]!], reveal: 'answer' }]
  const labels = scene.marks.map(mark => mark.label!)
  const answer = labels[points.indexOf(other)]!
  return choice(rng, { kind: 'axes', scene }, '', answer, labels.filter(label => label !== answer))
}

export function reperagePracticeItems(id: string, count: number, rng: Rng, _difficulty: Difficulty): MathItem[] | undefined {
  switch (id) {
    case reperageExercises.positions: {
      const directions = shuffle(rng, [0, 1, 2, 3])
      return Array.from({ length: count }, (_, i) => positions(rng, directions[i % directions.length]!))
    }
    case reperageExercises.missingArrow: {
      const positions = shuffle(rng, Array.from({ length: 8 }, (_, index) => index))
      return Array.from({ length: count }, (_, index) => missingArrow(rng, positions[index % positions.length]!))
    }
    case reperageExercises.positiveAxes: {
      const points = Array.from({ length: 49 }, (_, i) => ({ x: i % 7, y: Math.floor(i / 7) }))
      return shuffle(rng, points.filter(({ x, y }) => x !== y)).slice(0, count).map(point => coordinates(rng, point))
    }
    case reperageExercises.quadrants: {
      const areas = [...shuffle(rng, [0, 1, 2, 3]), ...shuffle(rng, [4, 5, 6])]
      return Array.from({ length: count }, (_, i) => pointArea(rng, areas[i % areas.length]!))
    }
    case reperageExercises.alignment:
      return Array.from({ length: count }, () => alignment(rng))
  }
}
