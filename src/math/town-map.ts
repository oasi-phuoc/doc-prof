import { pick, shuffle, type Rng } from './rng'
import { mapCellCode, shortestMapPath } from './spatial-practice'
import type { Difficulty, MathItem, SpatialPoint } from './types'

export const TOWN_MAP = 'reperage-plan-vallee'
export const TOWN_MAP_VARIANTS = {
  cases: 'Lire les cases',
  orientation: 'S’orienter avec les points cardinaux',
  trajet: 'Trouver le trajet le plus court',
  mixte: 'Mission mixte',
} as const

export const townMapImageDirectory = '/lib/images/maths/reperage-vallee/'
export const townMapGrid = { columns: 9, rows: 6, streamColumn: 4 } as const

export const townLandmarks = {
  cabane: { name: 'Cabane forestière', image: 'cabane', x: 1, y: 0 },
  cinema: { name: 'Cinéma', image: 'cinema', x: 1, y: 3 },
  bibliotheque: { name: 'Bibliothèque', image: 'bibliotheque', x: 2, y: 2 },
  ecole: { name: 'École', image: 'ecole', x: 7, y: 0 },
  stade: { name: 'Terrain de sport', image: 'stade', x: 7, y: 2 },
  'pont-nord': { name: 'Pont du Nord', image: 'pont', x: 4, y: 1 },
  'pont-sud': { name: 'Pont du Sud', image: 'pont', x: 4, y: 4 },
} as const

type LandmarkId = keyof typeof townLandmarks
export const townLandmarkIds = Object.keys(townLandmarks) as LandmarkId[]

const bridges = [townLandmarks['pont-nord'], townLandmarks['pont-sud']]
const water = new Set(Array.from({ length: townMapGrid.rows }, (_, y) => y)
  .filter(y => bridges.every(bridge => bridge.y !== y))
  .map(y => mapCellCode({ x: townMapGrid.streamColumn, y })))

export function isTownWater(cell: SpatialPoint): boolean {
  return water.has(mapCellCode(cell))
}

type TownMapTrip = { from: LandmarkId; to: LandmarkId }

export type TownMapQuestion =
  | { kind: 'case' | 'lieu'; place: LandmarkId }
  | ({ kind: 'direction' | 'trajet' } & TownMapTrip)

export type TownMapPractice = { questions: TownMapQuestion[] }

function mapDirections(from: SpatialPoint, to: SpatialPoint) {
  const vertical = to.y < from.y ? 'nord' : to.y > from.y ? 'sud' : ''
  const horizontal = to.x < from.x ? 'ouest' : to.x > from.x ? 'est' : ''
  if (vertical && horizontal) return `Au ${vertical}-${horizontal}.`
  return horizontal === 'est' || horizontal === 'ouest' ? `À l’${horizontal}.` : `Au ${vertical}.`
}

type TownMapTask = { prompt: string; answer: string; path?: SpatialPoint[] }

export function townMapTask(question: TownMapQuestion): TownMapTask {
  if ('place' in question) {
    const place = townLandmarks[question.place]
    const code = mapCellCode(place)
    return question.kind === 'case'
      ? { prompt: `Dans quelle case se trouve le repère « ${place.name} » ?`, answer: code }
      : { prompt: `Quel repère se trouve en ${code} ?`, answer: place.name }
  }
  const from = townLandmarks[question.from]
  const to = townLandmarks[question.to]
  if (question.kind === 'direction') return {
    prompt: `Depuis « ${from.name} », dans quelle direction se situe le repère « ${to.name} » ?`,
    answer: mapDirections(from, to),
  }
  const path = shortestMapPath(from, to, water, townMapGrid.columns, townMapGrid.rows)
  const length = path.length - 1
  const bridge = bridges.find(place => path.some(cell => cell.x === place.x && cell.y === place.y))
  return {
    prompt: `Tracez un trajet le plus court possible de « ${from.name} » à « ${to.name} ». Combien de déplacements faites-vous ?`,
    answer: `${length} déplacement${length === 1 ? '' : 's'}.${bridge ? ` Le tracé passe par le ${bridge.name.toLowerCase()}.` : ''} Le corrigé montre un trajet possible.`,
    path,
  }
}

export function townMapItem(questions: TownMapQuestion[]): MathItem {
  return { layout: 'text', hideItemNumber: true, townMap: { questions },
    answer: questions.map(question => townMapTask(question).answer).join(' · ') }
}

const trips = townLandmarkIds.flatMap(from => townLandmarkIds.filter(to => to !== from).map(to => ({ from, to })))
const cardinalTrips = trips.filter(({ from, to }) => townLandmarks[from].x === townLandmarks[to].x || townLandmarks[from].y === townLandmarks[to].y)
const riverTrips = trips.filter(({ from, to }) =>
  (townLandmarks[from].x - townMapGrid.streamColumn) * (townLandmarks[to].x - townMapGrid.streamColumn) < 0)

export function townMapItems(rng: Rng, difficulty: Difficulty, variant?: string): MathItem[] {
  const locations: TownMapQuestion[] = shuffle(rng, townLandmarkIds).slice(0, 6)
    .map((place, index) => ({ kind: index % 2 === 0 ? 'case' : 'lieu', place }))
  const directions: TownMapQuestion[] = shuffle(rng, difficulty === 'facile' ? cardinalTrips : trips).slice(0, 5)
    .map(trip => ({ kind: 'direction', ...trip }))
  const route: TownMapQuestion = { kind: 'trajet', ...pick(rng, riverTrips) }
  const { from, to } = route
  const questions: TownMapQuestion[] = variant === 'orientation' ? directions
    : variant === 'trajet' ? [{ kind: 'case', place: from }, { kind: 'case', place: to }, route]
    : variant === 'mixte' ? [...locations.slice(0, 2), ...directions.slice(0, 2), route]
    : locations
  return [townMapItem(questions)]
}
