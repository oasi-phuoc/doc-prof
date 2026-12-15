import genevaLandmarks from './media/spatial/swiss/geneve-reperes.json'
import towns from './media/spatial/swiss/towns.json'
import historicSion from './media/spatial/swiss/sion-historique-reperes.json'
import capitalCities from './media/spatial/capital-cities/plans.json'
import continentalPlans from './media/spatial/world/plans.json'
import imaginaryPlans from './media/spatial/imaginary/plans.json'
import { pick, type Rng } from './rng'

export type MapPoint = { name: string; x: number; y: number; country?: string }
export type GridPoint = MapPoint & { column: number; row: number; code: string }
export type RealMapGrid = { columns: number; rows: number }
export const realMapFamilies = [
  { id: 'swiss', label: 'Villes de Suisse' },
  { id: 'capital-cities', label: 'Capitales du monde' },
] as const
export type RealMapFamily = (typeof realMapFamilies)[number]['id'] | 'europe' | 'world' | 'imaginary'

export type RealMapPlan = {
  id: string
  label: string
  family: RealMapFamily
  country?: string
  grid: RealMapGrid
  places: GridPoint[]
}

export const GENEVA_MAP_ID = 'geneve-reperes'
export const SION_GRID = { columns: 8, rows: 5 }
export const DEFAULT_REAL_MAP_ID = 'sion-historique'
export const REAL_MAP_COLUMNS = 'ABCDEFGHIJKL'
export const REAL_MAP_GRID_LIMITS = { minColumns: 4, maxColumns: 12, minRows: 3, maxRows: 9 }

export function realMapGrid(columns?: number, rows?: number, initial = SION_GRID): RealMapGrid {
  const { minColumns, maxColumns, minRows, maxRows } = REAL_MAP_GRID_LIMITS
  const clamp = (value: number | undefined, min: number, max: number, fallback: number) =>
    typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : fallback
  return { columns: clamp(columns, minColumns, maxColumns, initial.columns), rows: clamp(rows, minRows, maxRows, initial.rows) }
}

export function mapBackgroundLabels(family: RealMapFamily) {
  return family === 'europe' || family === 'world'
    ? { simplified: 'Carte à repères', colored: 'Carte en couleurs' }
    : { simplified: 'Plan à repères', colored: 'Plan en couleurs' }
}

function withGrid(place: MapPoint, { columns, rows }: RealMapGrid): GridPoint {
  const { x, y } = place
  const column = Math.max(0, Math.min(columns - 1, Math.floor(x * columns)))
  const row = Math.max(0, Math.min(rows - 1, Math.floor(y * rows)))
  return { ...place, column, row, code: `${REAL_MAP_COLUMNS[column]}${row + 1}` }
}

export const SION_PLACES = historicSion.map(place => withGrid(place, SION_GRID))

const sion: RealMapPlan = {
  id: DEFAULT_REAL_MAP_ID,
  label: 'Sion',
  family: 'swiss',
  grid: SION_GRID,
  places: SION_PLACES,
}

function cataloguePlans(entries: Array<{ id: string; label: string; country?: string; places: MapPoint[] }>, family: RealMapFamily): RealMapPlan[] {
  return entries.map(({ id, label, country, places }) => ({ id, label, family, country, grid: SION_GRID, places: places.map(place => withGrid(place, SION_GRID)) }))
}

const geneva: RealMapPlan = {
  id: GENEVA_MAP_ID, label: 'Genève', family: 'swiss', grid: SION_GRID,
  places: genevaLandmarks.map(place => withGrid(place, SION_GRID)),
}

export const realMapPlans: RealMapPlan[] = [
  sion,
  geneva,
  ...cataloguePlans(towns.filter(town => town.id !== 'geneve'), 'swiss'),
  ...cataloguePlans(capitalCities, 'capital-cities'),
  ...cataloguePlans(continentalPlans.filter(plan => plan.family === 'europe'), 'europe'),
  ...cataloguePlans(continentalPlans.filter(plan => plan.family === 'world'), 'world'),
  ...cataloguePlans(imaginaryPlans, 'imaginary'),
]

const swissCityIds = new Set([
  DEFAULT_REAL_MAP_ID, GENEVA_MAP_ID, 'bale', 'berne', 'bienne', 'brigue', 'fribourg', 'lausanne', 'lucerne',
  'martigny', 'monthey', 'neuchatel', 'sierre', 'viege', 'zurich',
])

export const selectableRealMapPlans = realMapPlans.filter(({ id, family }) => family === 'capital-cities' || swissCityIds.has(id))

export function pickOtherRealMap(currentId: string | undefined, rng: Rng): RealMapPlan {
  const current = realMapPlan(currentId)
  const bank = realMapFamilies.some(({ id }) => id === current.family) ? selectableRealMapPlans : realMapPlans
  const alternatives = bank.filter(({ id, family }) => id !== current.id && family === current.family)
  return pick(rng, alternatives.length ? alternatives : selectableRealMapPlans.filter(({ id }) => id !== current.id))
}

export function realMapPlan(id?: string, grid?: RealMapGrid): RealMapPlan {
  const plan = realMapPlans.find((plan) => plan.id === (id === 'geneve' ? GENEVA_MAP_ID : id)) ?? sion
  if (!grid || grid.columns === plan.grid.columns && grid.rows === plan.grid.rows) return plan
  return { ...plan, grid, places: plan.places.map(place => withGrid(place, grid)) }
}
