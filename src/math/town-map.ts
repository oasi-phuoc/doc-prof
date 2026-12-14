import { pick, shuffle, type Rng } from './rng'
import { mapCellCode, shortestMapPath } from './spatial-practice'
import { townMapReliefTask, type townReliefPointIds, type TownMapReliefQuestion } from './town-map-relief'
import { originalTownMap, townMapCurve, townMapGrid, townMapScenes, townMapSize, townMapStream, type TownMapPoint, type TownMapScene } from './town-map-scenes'
import type { Difficulty, MathItem, SpatialPoint } from './types'

export const TOWN_MAP = 'reperage-plan-vallee'
export const townMapQuestionLabels = {
  case: 'Lire le code d’une case',
  lieu: 'Trouver le lieu indiqué par un code',
  direction: 'S’orienter avec les points cardinaux',
  trajet: 'Trouver le trajet le plus court',
} as const

export type TownMapQuestionKind = keyof typeof townMapQuestionLabels
export const TOWN_MAP_DEFAULT_QUESTIONS = 5

export function townMapQuestionCount(value?: number) {
  return value != null && Number.isFinite(value) ? Math.max(1, Math.min(TOWN_MAP_MAX_QUESTIONS, Math.round(value)))
    : TOWN_MAP_DEFAULT_QUESTIONS
}

export const townMapLayerLabels = {
  routes: 'Routes',
  chemins: 'Chemins',
  eau: 'Eau',
  foret: 'Forêt',
  relief: 'Relief',
} as const

export type TownMapLayer = keyof typeof townMapLayerLabels
export type TownMapPresentation = {
  background: 'photo' | 'traits' | 'color'
  layers: TownMapLayer[]
  pins?: boolean
}

export const townMapLayers = ['routes', 'chemins', 'eau', 'foret'] as const
const defaultTownMapPresentation: TownMapPresentation = { background: 'traits', layers: [...townMapLayers], pins: false }

export function townMapPresentationFor(presentation = defaultTownMapPresentation): TownMapPresentation {
  return {
    background: presentation.background === 'color' || presentation.background === 'photo' ? 'color' : 'traits',
    layers: presentation.background === 'photo' && presentation.layers.every(layer => layer === 'relief')
      ? [...townMapLayers] : presentation.layers.filter(layer => layer !== 'relief'),
    pins: presentation.pins ?? false,
  }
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
export const TOWN_MAP_MAX_QUESTIONS = townLandmarkIds.length
const bridgeIds: readonly LandmarkId[] = ['pont-nord', 'pont-sud']
const cellWidth = townMapSize.width / townMapGrid.columns
const cellHeight = townMapSize.height / townMapGrid.rows

function intersectStreamAt(stream: ReturnType<typeof townMapCurve>, y: number): number {
  const { from, to, firstX, secondX } = stream.find(segment => segment.to[1] >= y)!
  const t = (y - from[1]) / (to[1] - from[1])
  const remaining = 1 - t
  return remaining ** 3 * from[0] + 3 * remaining ** 2 * t * firstX + 3 * remaining * t ** 2 * secondX + t ** 3 * to[0]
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
  const stream = townMapStream(scene)
  const river = townMapCurve(stream, true)
  const banks = Array.from({ length: townMapGrid.rows }, (_, row) => {
    const top = row * cellHeight
    const bottom = top + cellHeight
    const streamXs = [intersectStreamAt(river, top),
      ...stream.flatMap(([x, y]) => y > top && y < bottom ? [x] : []),
      intersectStreamAt(river, bottom)]

    const left = Math.floor(Math.min(...streamXs) / cellWidth)
    const right = Math.floor(Math.max(...streamXs) / cellWidth)
    for (let x = left; x <= right; x++) water.add(mapCellCode({ x, y: row }))
    return { left, right }
  })
  const bridgePlaces = bridgeIds.map(id => byId.get(id)!)
  for (const bridge of bridgePlaces) {
    const { left, right } = banks[bridge.y]!
    for (let x = left; x <= right; x++) water.delete(mapCellCode({ x, y: bridge.y }))
  }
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

export const townCardinals = { nord: 'N', est: 'E', sud: 'S', ouest: 'O' } as const
type TownCardinal = keyof typeof townCardinals

function mapDirections(from: SpatialPoint, to: SpatialPoint): { answer: string; directions: TownCardinal[] } {
  const vertical = to.y < from.y ? 'nord' : to.y > from.y ? 'sud' : ''
  const horizontal = to.x < from.x ? 'ouest' : to.x > from.x ? 'est' : ''
  if (vertical && horizontal) return { answer: `Au ${vertical}-${horizontal}.`, directions: [vertical, horizontal] }
  if (horizontal) return { answer: `À l’${horizontal}.`, directions: [horizontal] }
  return { answer: `Au ${vertical}.`, directions: vertical ? [vertical] : [] }
}

type TownMapTask = {
  prompt: string; answer: string; path?: SpatialPoint[]
  coordinate?: readonly [string, number]
  directions?: TownCardinal[]
}

export function townMapTask(question: TownMapQuestion, plan = townPlan(), reliefOrder?: TownMapPractice['reliefOrder']): TownMapTask {
  if (isTownMapReliefQuestion(question)) return townMapReliefTask(question, plan.relief, reliefOrder)
  if ('place' in question) {
    const place = plan.byId.get(question.place)!
    const code = mapCellCode(place)
    return question.kind === 'case'
      ? { prompt: `Dans quelle case est « ${place.name} » ?`, answer: code, coordinate: [code[0]!, place.y + 1] }
      : { prompt: `Quel lieu est en ${code} ?`, answer: place.name }
  }
  const from = plan.byId.get(question.from)!
  const to = plan.byId.get(question.to)!
  if (question.kind === 'direction') return {
    prompt: `Où est « ${to.name} » par rapport à « ${from.name} » ? Coloriez la ou les directions.`,
    ...mapDirections(from, to),
  }
  const path = shortestMapPath(from, to, plan.water, townMapGrid.columns, townMapGrid.rows)
  const prompt = `Combien de déplacements au minimum de « ${from.name} » à « ${to.name} » ?`
  if (!path.length) return { prompt, answer: 'Aucun trajet possible.' }
  const length = path.length - 1
  const bridge = plan.bridgePlaces.find(place => path.some(cell => cell.x === place.x && cell.y === place.y))
  return {
    prompt,
    answer: `${length} déplacement${length === 1 ? '' : 's'}.${bridge ? ` Le tracé passe par le ${bridge.name.toLowerCase()}.` : ''}`,
    path,
  }
}

export function townMapItem(questions: TownMapQuestion[], sceneId?: string, presentation?: TownMapPresentation,
  reliefOrder?: TownMapPractice['reliefOrder']): MathItem {
  const plan = townPlan(sceneId)
  return { layout: 'text', hideItemNumber: true, townMap: { questions, sceneId, presentation, reliefOrder },
    answer: questions.map(question => townMapTask(question, plan, reliefOrder).answer).join(' · ') }
}

export function townMapItems(rng: Rng, difficulty: Difficulty, sceneId?: string,
  questionCount?: number, questionTypes?: (TownMapQuestionKind | null)[]): MathItem[] {
  const scene = townPlan(sceneId && preparedTownMaps.has(sceneId) ? sceneId : pick(rng, townMapScenes).id)
  const locations = shuffle(rng, townLandmarkIds)
  const trips = scene.places.flatMap(from => scene.places.filter(to => to !== from).map(to => ({ from, to })))
  const cardinalTrips = trips.filter(({ from, to }) => from.x === to.x || from.y === to.y)
  const riverbank = ({ x, y }: SpatialPoint) => x < scene.banks[y]!.left ? -1 : Number(x > scene.banks[y]!.right)
  const riverTrips = trips.filter(({ from, to }) =>
    riverbank(from) * riverbank(to) === -1 && shortestMapPath(from, to, scene.water, townMapGrid.columns, townMapGrid.rows).length > 0)
  const toTripQuestions = (kind: 'trajet' | 'direction', candidates: typeof trips): TownMapQuestion[] =>
    shuffle(rng, candidates).map(({ from, to }) => ({ kind, from: from.id, to: to.id }))
  const pools: Record<TownMapQuestionKind, TownMapQuestion[]> = {
    case: locations.map(place => ({ kind: 'case', place })),
    lieu: locations.map(place => ({ kind: 'lieu', place })),
    direction: [...toTripQuestions('direction', cardinalTrips),
      ...toTripQuestions('direction', trips.filter(trip => !cardinalTrips.includes(trip)))],
    trajet: toTripQuestions('trajet', riverTrips.length ? riverTrips : trips),
  }
  if (difficulty !== 'facile') pools.direction = shuffle(rng, pools.direction)
  const count = townMapQuestionCount(questionCount)
  const defaults: TownMapQuestionKind[] = count <= 2 ? ['case', 'direction'] : count <= 4
    ? ['case', 'direction', 'trajet', 'lieu']
    : ['case', 'lieu', 'direction', 'direction', 'trajet', 'case', 'lieu']
  const questions = Array.from({ length: count }, (_, index) => {
    const kind = questionTypes?.[index]
    const pool = pools[kind && Object.hasOwn(pools, kind) ? kind : defaults[index]!]
    const question = pool.shift()!
    pool.push(question)
    return question
  })
  return [townMapItem(questions, scene.id)]
}
