import towns from './media/spatial/swiss/towns.json'
import historicSion from './media/spatial/swiss/sion-historique-reperes.json'
import capitalPlans from './media/spatial/world/plans.json'
import imaginaryPlans from './media/spatial/imaginary/plans.json'

export type MapPoint = { name: string; x: number; y: number; country?: string }
export type GridPoint = MapPoint & { column: number; row: number; code: string }
export type RealMapGrid = { columns: number; rows: number }
export const realMapFamilies = [
  { id: 'swiss', label: 'Suisse · villes et villages' },
  { id: 'europe', label: 'Europe · capitales' },
  { id: 'world', label: 'Monde · capitales' },
  { id: 'imaginary', label: 'Plans imaginaires' },
] as const
export type RealMapFamily = (typeof realMapFamilies)[number]['id']

export type RealMapPlan = {
  id: string
  label: string
  family: RealMapFamily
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
  if (family === 'imaginary') return { photo: 'Vue aérienne dessinée', annotated: 'Dessin avec routes et chemins', simplified: 'Plan à repères' }
  if (family === 'europe' || family === 'world') return { photo: 'Image satellite', annotated: 'Image satellite avec les frontières', simplified: 'Carte à repères' }
  return { photo: 'Photo aérienne réelle', annotated: 'Photo avec routes et chemins', simplified: 'Plan à repères' }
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
  label: 'Sion · centre historique',
  family: 'swiss',
  grid: SION_GRID,
  places: SION_PLACES,
}

function cataloguePlans(entries: Array<{ id: string; label: string; places: MapPoint[] }>, family: RealMapFamily): RealMapPlan[] {
  return entries.map(({ id, label, places }) => ({ id, label, family, grid: SION_GRID, places: places.map(place => withGrid(place, SION_GRID)) }))
}

const genevaGrid = { columns: 6, rows: 6 }
const genevaPoints: readonly [string, number, number][] = [
  ['Jet d’eau', .615, .527], ['Palexpo', .14, .09], ['Aéroport', .065, .163],
  ['Château de Penthes', .413, .117], ['Jardin botanique', .466, .197], ['ONU', .383, .224],
  ['Balexert', .091, .265], ['Perle du Lac', .534, .314], ['Bouchet', .134, .362],
  ['Servette', .249, .405], ['Charmilles', .215, .465], ['Gare Cornavin', .409, .445],
  ['Genève-Plage', .801, .409], ['Bains des Pâquis', .564, .449], ['Saint-Jean', .217, .55],
  ['Bois de la Bâtie', .211, .638], ['Bel-Air', .414, .554], ['Cathédrale', .478, .601],
  ['Rive', .555, .588], ['Gare des Eaux-Vives', .733, .617], ['Vernets', .306, .71],
  ['Uni Mail', .394, .721], ['Hôpital', .47, .76], ['Stade de Genève', .224, .925], ['Cité universitaire', .63, .86],
]
const geneva: RealMapPlan = {
  id: GENEVA_MAP_ID, label: 'Plan de Genève', family: 'swiss', grid: genevaGrid,
  places: genevaPoints.map(([name,x,y]) => withGrid({ name,x,y },genevaGrid)),
}

export const realMapPlans: RealMapPlan[] = [
  sion,
  geneva,
  ...cataloguePlans(towns, 'swiss'),
  ...cataloguePlans(capitalPlans.filter(plan => plan.family === 'europe'), 'europe'),
  ...cataloguePlans(capitalPlans.filter(plan => plan.family === 'world'), 'world'),
  ...cataloguePlans(imaginaryPlans, 'imaginary'),
]

export function realMapPlan(id?: string, grid?: RealMapGrid): RealMapPlan {
  const plan = realMapPlans.find((plan) => plan.id === id) ?? sion
  if (!grid || grid.columns === plan.grid.columns && grid.rows === plan.grid.rows) return plan
  return { ...plan, grid, places: plan.places.map(place => withGrid(place, grid)) }
}
