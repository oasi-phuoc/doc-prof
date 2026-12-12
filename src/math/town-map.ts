import { pick, shuffle, type Rng } from './rng'
import { mapCellCode, shortestMapPath } from './spatial-practice'
import { TOWN_MAP_RELIEF, townMapReliefTask, townReliefPointIds, type TownMapReliefQuestion } from './town-map-relief'
import { originalTownMap, townMapGrid, townMapScenes, townMapSize, type TownMapPoint, type TownMapScene } from './town-map-scenes'
import type { Difficulty, MathItem, SpatialPoint } from './types'

export const TOWN_MAP = 'reperage-plan-vallee'
export const TOWN_MAP_VARIANTS = {
  cases: 'Lire les cases',
  orientation: 'S’orienter avec les points cardinaux',
  trajet: 'Trouver le trajet le plus court',
  mixte: 'Mission mixte',
  [TOWN_MAP_RELIEF]: 'Courbes de niveau et dénivelé',
} as const

export const townMapLayerLabels = {
  routes: 'Routes',
  chemins: 'Chemins',
  eau: 'Eau',
  foret: 'Forêt',
  relief: 'Relief',
} as const

export type TownMapLayer = keyof typeof townMapLayerLabels
export type TownMapPresentation = {
  background: 'photo' | 'traits'
  layers: TownMapLayer[]
  pins?: boolean
}

export const townMapLayers = Object.keys(townMapLayerLabels) as TownMapLayer[]
export const defaultTownMapPresentation: TownMapPresentation = { background: 'photo', layers: [] }

export function townMapPresentationFor(presentation = defaultTownMapPresentation, relief = false): TownMapPresentation {
  return relief && !presentation.layers.includes('relief')
    ? { ...presentation, layers: [...presentation.layers, 'relief'] }
    : presentation
}

export const townLandmarks = {
  cabane: { name: 'Cabane forestière', image: 'cabane' },
  cinema: { name: 'Cinéma', image: 'cinema' },
  bibliotheque: { name: 'Bibliothèque', image: 'bibliotheque' },
  ecole: { name: 'École', image: 'ecole' },
  stade: { name: 'Terrain de sport', image: 'stade' },
  'pont-nord': { name: 'Pont du Nord', image: 'pont' },
  'pont-sud': { name: 'Pont du Sud', image: 'pont' },
} as const

type LandmarkId = keyof typeof townLandmarks
export const townLandmarkIds = Object.keys(townLandmarks) as LandmarkId[]
const bridgeIds: readonly LandmarkId[] = ['pont-nord', 'pont-sud']
const cellWidth = townMapSize.width / townMapGrid.columns
const cellHeight = townMapSize.height / townMapGrid.rows

function intersectStreamAt(stream: readonly TownMapPoint[], y: number): number {
  const end = stream.findIndex((point, index) => index > 0 && point[1] >= y)
  const [x1, y1] = stream[end - 1]!
  const [x2, y2] = stream[end]!
  return x1 + (x2 - x1) * (y - y1) / (y2 - y1)
}

function prepareTownMap(scene: TownMapScene) {
  const bridgeCells = scene.bridges.map(([x, y]): TownMapPoint => [Math.floor(x / cellWidth), Math.floor(y / cellHeight)])
  const cells = [...scene.markerCells, ...bridgeCells]
  const places = townLandmarkIds.map((id, index) => {
    const [x, y] = cells[index]!
    return { id, ...townLandmarks[id], x, y }
  })
  const byId = new Map(places.map(place => [place.id, place]))
  const water = new Set<string>()
  const banks = Array.from({ length: townMapGrid.rows }, (_, row) => {
    const top = row * cellHeight
    const bottom = top + cellHeight
    const streamXs = scene.id === originalTownMap.id ? [4.5 * cellWidth] : [
      intersectStreamAt(scene.stream, top),
      ...scene.stream.flatMap(([x, y]) => y > top && y < bottom ? [x] : []),
      intersectStreamAt(scene.stream, bottom),
    ]
    const left = Math.floor(Math.min(...streamXs) / cellWidth)
    const right = Math.floor(Math.max(...streamXs) / cellWidth)
    for (let x = left; x <= right; x++) water.add(mapCellCode({ x, y: row }))
    return { left, right }
  })
  const bridgePlaces = bridgeIds.map(id => byId.get(id)!)
  for (const bridge of bridgePlaces) water.delete(mapCellCode(bridge))
  return { ...scene, places, byId, bridgePlaces, water, banks }
}

const preparedTownMaps = new Map([originalTownMap, ...townMapScenes].map(scene => [scene.id, prepareTownMap(scene)]))

export function townPlan(id?: string) {
  return preparedTownMaps.get(id ?? originalTownMap.id) ?? preparedTownMaps.get(originalTownMap.id)!
}

type TownMapTrip = { from: LandmarkId; to: LandmarkId }

export type TownMapQuestion =
  | { kind: 'case' | 'lieu'; place: LandmarkId }
  | ({ kind: 'direction' | 'trajet' } & TownMapTrip)
  | TownMapReliefQuestion

export function isTownMapReliefQuestion(question: TownMapQuestion): question is TownMapReliefQuestion {
  return question.kind === 'altitude' || question.kind === 'comparer-altitudes' || question.kind === 'denivele'
}

export type TownMapPractice = {
  questions: TownMapQuestion[]
  sceneId?: string
  presentation?: TownMapPresentation
  reliefOrder?: ReadonlyArray<typeof townReliefPointIds[number]>
}

function mapDirections(from: SpatialPoint, to: SpatialPoint) {
  const vertical = to.y < from.y ? 'nord' : to.y > from.y ? 'sud' : ''
  const horizontal = to.x < from.x ? 'ouest' : to.x > from.x ? 'est' : ''
  if (vertical && horizontal) return `Au ${vertical}-${horizontal}.`
  return horizontal === 'est' || horizontal === 'ouest' ? `À l’${horizontal}.` : `Au ${vertical}.`
}

type TownMapTask = { prompt: string; answer: string; path?: SpatialPoint[] }

export function townMapTask(question: TownMapQuestion, plan = townPlan(), reliefOrder?: TownMapPractice['reliefOrder']): TownMapTask {
  if (isTownMapReliefQuestion(question)) return townMapReliefTask(question, plan.relief, reliefOrder)
  if ('place' in question) {
    const place = plan.byId.get(question.place)!
    const code = mapCellCode(place)
    return question.kind === 'case'
      ? { prompt: `Dans quelle case se trouve le repère « ${place.name} » ?`, answer: code }
      : { prompt: `Quel repère se trouve en ${code} ?`, answer: place.name }
  }
  const from = plan.byId.get(question.from)!
  const to = plan.byId.get(question.to)!
  if (question.kind === 'direction') return {
    prompt: `Depuis « ${from.name} », dans quelle direction se situe le repère « ${to.name} » ?`,
    answer: mapDirections(from, to),
  }
  const path = shortestMapPath(from, to, plan.water, townMapGrid.columns, townMapGrid.rows)
  const prompt = `Tracez un trajet le plus court possible de « ${from.name} » à « ${to.name} ». Combien de déplacements faites-vous ?`
  if (!path.length) return { prompt, answer: 'Aucun trajet possible.' }
  const length = path.length - 1
  const bridge = plan.bridgePlaces.find(place => path.some(cell => cell.x === place.x && cell.y === place.y))
  return {
    prompt,
    answer: `${length} déplacement${length === 1 ? '' : 's'}.${bridge ? ` Le tracé passe par le ${bridge.name.toLowerCase()}.` : ''} Le corrigé montre un trajet possible.`,
    path,
  }
}

export function townMapItem(questions: TownMapQuestion[], sceneId?: string, presentation?: TownMapPresentation,
  reliefOrder?: TownMapPractice['reliefOrder']): MathItem {
  const plan = townPlan(sceneId)
  return { layout: 'text', hideItemNumber: true, townMap: { questions, sceneId, presentation, reliefOrder },
    answer: questions.map(question => townMapTask(question, plan, reliefOrder).answer).join(' · ') }
}

export function townMapItems(rng: Rng, difficulty: Difficulty, variant?: string, sceneId?: string): MathItem[] {
  const relief = variant === TOWN_MAP_RELIEF
  const selected = sceneId && preparedTownMaps.has(sceneId) && !(relief && sceneId === originalTownMap.id)
  const scene = townPlan(selected ? sceneId : pick(rng, townMapScenes).id)
  if (relief) {
    const reliefOrder = shuffle(rng, [...townReliefPointIds])
    const [a, b, c] = shuffle(rng, [...townReliefPointIds])
    return [townMapItem([
      { kind: 'altitude', point: a! },
      { kind: 'altitude', point: b! },
      { kind: 'comparer-altitudes', from: a!, to: c! },
      { kind: 'denivele', from: b!, to: c! },
    ], scene.id, undefined, reliefOrder)]
  }
  const locations: TownMapQuestion[] = shuffle(rng, townLandmarkIds).slice(0, 6)
    .map((place, index) => ({ kind: index % 2 === 0 ? 'case' : 'lieu', place }))
  const trips = scene.places.flatMap(from => scene.places.filter(to => to !== from).map(to => ({ from, to })))
  const cardinalTrips = trips.filter(({ from, to }) => from.x === to.x || from.y === to.y)
  const directions: TownMapQuestion[] = shuffle(rng, difficulty === 'facile' ? cardinalTrips : trips).slice(0, 5)
    .map(({ from, to }) => ({ kind: 'direction', from: from.id, to: to.id }))
  const riverbank = ({ x, y }: SpatialPoint) => x < scene.banks[y]!.left ? -1 : Number(x > scene.banks[y]!.right)
  const riverTrips = trips.filter(({ from, to }) => riverbank(from) * riverbank(to) === -1)
  const routeTrip = pick(rng, riverTrips)
  const route: TownMapQuestion = { kind: 'trajet', from: routeTrip.from.id, to: routeTrip.to.id }
  const { from, to } = route
  const questions: TownMapQuestion[] = variant === 'orientation' ? directions
    : variant === 'trajet' ? [{ kind: 'case', place: from }, { kind: 'case', place: to }, route]
    : variant === 'mixte' ? [...locations.slice(0, 2), ...directions.slice(0, 2), route]
    : locations
  return [townMapItem(questions, scene.id)]
}
