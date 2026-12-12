import { COUNT_PICTURES } from './counting-collections'
import { formatAxesCoord } from './coord-reperage'
import { mathGlossaryBank, MATH_TOPIC_GLOSSARY_PREFIX } from './glossary-banks'
import { arrows } from './reperage-games'
import { int, pick, shuffle, type Rng } from './rng'
import type { CoordScene, Difficulty, ExerciseType, MathItem } from './types'

export const reperageExercises = {
  positions: 'reperage-positions-images',
  missingArrow: 'reperage-fleche-manquante',
  positiveAxes: 'reperage-axes-positifs',
  quadrants: 'reperage-identifier-cadran',
  alignment: 'reperage-points-alignes',
  glossary: 'reperage-completer',
} as const

export const reperageGlossary = `${MATH_TOPIC_GLOSSARY_PREFIX}reperage`
const vocabulary = mathGlossaryBank(reperageGlossary)!

const type = (id: string, label: string, instruction: string, preferredCount: number, preferredColumns = 2): ExerciseType => ({
  id, topic: 'reperage', label, instruction, description: instruction, visual: 'geo',
  preferredCount, preferredColumns, maxCount: 12, supportsNumberRange: false,
})

export const reperagePracticeTypes = [
  type(reperageExercises.positions, 'Situer les objets en images', 'Observez les objets. Entourez le nom de l’objet demandé.', 6),
  type(reperageExercises.missingArrow, 'Trouver la flèche manquante', 'Suivez les flèches du départ à l’arrivée. Entourez la flèche manquante.', 4),
  type(reperageExercises.positiveAxes, 'Lire un repère à axes positifs', 'Lisez d’abord l’axe horizontal, puis l’axe vertical. Entourez les coordonnées de P.', 4),
  type(reperageExercises.quadrants, 'Reconnaître les cadrans et les axes', 'Situez chaque point. Entourez la réponse qui convient.', 6),
  type(reperageExercises.alignment, 'Repérer les points alignés', 'Repérez les trois points qui sont sur une même droite. Entourez la lettre du point qui reste.', 4),
  { ...type(reperageExercises.glossary, 'Compléter le glossaire', 'Lisez chaque définition. Écrivez le mot qui convient.', 8, 1),
    maxCount: vocabulary.length },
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
  | { kind: 'arrows'; cells: Point[]; steps: Arrow[]; missing: number }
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
const routes = [[0, 1, 0, 1, 2], [1, 1, 2, 2, 3], [1, 0, 0, 3, 0], [2, 1, 1, 0, 1]] as const

function missingArrow(rng: Rng, length: number): MathItem {
  const turn = int(rng, 0, arrows.length - 1)
  const steps = pick(rng, routes).slice(0, length).map(index => arrows[(index + turn) % arrows.length]!)
  const cells: Point[] = [{ x: 0, y: 0 }]
  for (const step of steps) {
    const previous = cells.at(-1)!
    cells.push({ x: previous.x + moves[step].x, y: previous.y + moves[step].y })
  }
  const offsetX = int(rng, -Math.min(...cells.map(({ x }) => x)), missingArrowBoard.columns - 1 - Math.max(...cells.map(({ x }) => x)))
  const offsetY = int(rng, -Math.min(...cells.map(({ y }) => y)), missingArrowBoard.rows - 1 - Math.max(...cells.map(({ y }) => y)))
  const missing = int(rng, 0, steps.length - 1)
  const answer = steps[missing]!
  return choice(rng, { kind: 'arrows', cells: cells.map(({ x, y }) => ({ x: x + offsetX, y: y + offsetY })), steps, missing },
    '', answer, arrows.filter(arrow => arrow !== answer))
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

export function reperagePracticeItems(id: string, count: number, rng: Rng, difficulty: Difficulty): MathItem[] | undefined {
  switch (id) {
    case reperageExercises.positions: {
      const directions = shuffle(rng, [0, 1, 2, 3])
      return Array.from({ length: count }, (_, i) => positions(rng, directions[i % directions.length]!))
    }
    case reperageExercises.missingArrow:
      return Array.from({ length: count }, () => missingArrow(rng, difficulty === 'facile' ? 3 : difficulty === 'avance' ? 5 : 4))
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
    case reperageExercises.glossary:
      return shuffle(rng, [...vocabulary]).slice(0, count).map(({ id, term, definition }) => ({
        layout: 'glossary', glossary: { sourceId: id, term, definition, figure: '', completeTerm: true }, answer: term,
      }))
  }
}
