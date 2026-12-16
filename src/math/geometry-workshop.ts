import type { MathItem } from './types'
import { createRng, int, pick, shuffle, type Rng } from './rng'
import { squareConstellations } from './square-constellations'
import { geometryMosaics } from './geometry-mosaics'
import { symmetryGridPanels } from './symmetry-grid'
import { schoolNamedPolygons } from './figures-school'

export const RIGHT_ANGLE_WORKSHOP = 'figures-atelier-angles-droits'
export const CIRCLE_SHAPE_WORKSHOP = 'figures-entourer'
export const MOSAIC_WORKSHOP = 'figures-colorier-mosaique'
export const DESCRIPTION_WORKSHOP = 'figures-relier-description'
export const POINT_CLOUD_WORKSHOP = 'figures-constellations'
export const COPY_FIGURES_WORKSHOP = 'figures-six-sur-quadrillage'
export const SUPERPOSITION_WORKSHOP = 'mesures-superposables'
export const SYMMETRY_WORKSHOP = 'transformations-atelier-symetrie'
export const SYMMETRY_QUESTIONS_PER_SHEET = 12
export const RIGHT_ANGLE_MAX = 20

export function rightAngleFigureCount(variant?: string, count?: number) {
  const initial = variant === 'robot' ? 9 : variant === 'tracer' ? 4 : 12
  return Math.min(RIGHT_ANGLE_MAX, Math.max(1, count != null && Number.isFinite(count) ? Math.round(count) : initial))
}

export const WORKSHOP_VARIANTS = {
  [RIGHT_ANGLE_WORKSHOP]: { voir: 'À vue d’œil', reperer: 'Marquer les angles droits', robot: 'Les virages du robot', tracer: 'Tracer un angle droit' },
  [CIRCLE_SHAPE_WORKSHOP]: { rectangles: 'Rectangles', carres: 'Carrés', parmi: 'Carrés parmi les rectangles', triangles: 'Triangles rectangles', cercles: 'Cercles' },
  [SUPERPOSITION_WORKSHOP]: { formes: 'Figures superposables', retourner: 'Retournements' },
  [SYMMETRY_WORKSHOP]: { voir: 'Y a-t-il un axe ?', tracer: 'Tracer les axes sur un quadrillage' },
} as const
export type GeometryWorkshopType = keyof typeof WORKSHOP_VARIANTS
export type WorkshopPoint = readonly [number, number]
export type WorkshopPath = readonly WorkshopPoint[]
export type WorkshopPanel = {
  angle?: number
  scale?: number
  shape?: number
  label?: string
  solutionLabel?: string
  paths?: readonly WorkshopPath[]
  closed?: boolean
  fill?: string
  color?: string
  outline?: boolean
  background?: string
  grid?: number
  points?: WorkshopPath
  letterPoints?: boolean
  pointLabels?: readonly string[]
  mark?: { kind: 'right' | 'turn'; path: WorkshopPath; indices: number[] }
  target?: WorkshopPoint
  solution?: readonly WorkshopPath[]
  solutionFill?: readonly string[]
  selected?: boolean
  choice?: boolean
  position?: WorkshopPoint
  pathColors?: readonly string[]
}
export type Workshop = {
  panels: WorkshopPanel[]
  columns: 1 | 2 | 3 | 4
  clues?: { text: string; answer: string }[]
  plotSize?: 'small' | 'medium' | 'large'
  scattered?: { rows: number }
  fillPage?: boolean
  copyGrid?: boolean
  superposition?: true
  mosaic?: true
  angleCards?: true
  symmetryCard?: true
  variant?: string
}

export function isGeometryWorkshop(type: string): boolean {
  return Object.hasOwn(WORKSHOP_VARIANTS, type) || [MOSAIC_WORKSHOP, DESCRIPTION_WORKSHOP, COPY_FIGURES_WORKSHOP, POINT_CLOUD_WORKSHOP].includes(type)
}

export function transformWorkshopPath(path: WorkshopPath, angle = 0, scale = 1, center: WorkshopPoint = [50, 50], reflect = false): WorkshopPoint[] {
  const r = angle * Math.PI / 180
  return path.map(([x, y]) => {
    const dx = x * scale * (reflect ? -1 : 1)
    const dy = y * scale
    return [center[0] + dx * Math.cos(r) - dy * Math.sin(r), center[1] + dx * Math.sin(r) + dy * Math.cos(r)]
  })
}
const transform = transformWorkshopPath

const square: WorkshopPath = [[-22, -22], [22, -22], [22, 22], [-22, 22]]
const rectangle: WorkshopPath = [[-30, -17], [30, -17], [30, 17], [-30, 17]]
const right: WorkshopPath = [[-25, -19], [-25, 19], [25, 19]]
const rightIso: WorkshopPath = [[-20, -20], [-20, 20], [20, 20]]
const rhombus: WorkshopPath = [[0, -29], [21, 0], [0, 29], [-21, 0]]
const equilateral: WorkshopPath = [[-25, 15], [25, 15], [0, 15 - 25 * Math.sqrt(3)]]
const triangle: WorkshopPath = [[-24, 22], [29, 17], [-5, -23]]
const trapezoid: WorkshopPath = [[-14, -20], [14, -20], [27, 20], [-27, 20]]
const parallelogram: WorkshopPath = [[-20, -19], [29, -19], [20, 19], [-29, 19]]
const irregular: WorkshopPath = [[-26, -23], [22, -14], [28, 20], [-12, 27]]
const rightTrap: WorkshopPath = [[-20, -17], [14, -17], [14, 22], [-30, 22]]
const blue = '#73cbde'
const violet = '#a083ce'
const green = '#5eae7d'
const tones = ['#067f98', '#8c52a8', '#368354', '#bf631e', '#bc4d68']

function fitAngleCard(path: WorkshopPath, rotation: number, mirror = false): WorkshopPath {
  const rotated = transform(path, rotation, 1, [0, 0], mirror)
  const xs = rotated.map(([x]) => x), ys = rotated.map(([, y]) => y)
  const left = Math.min(...xs), top = Math.min(...ys), width = Math.max(...xs) - left, height = Math.max(...ys) - top
  const scale = 84 / Math.max(width, height)
  return rotated.map(([x, y]) => [50 + (x - left - width / 2) * scale, 50 + (y - top - height / 2) * scale])
}

export function angleCardLayout(panels: WorkshopPanel[]): Workshop {
  const columns = panels.length > 12 ? 4 : panels.length > 5 ? 3 : panels.length > 1 ? 2 : 1
  return { columns, panels: panels.map((panel, i) => ({ ...panel, label: String(i + 1) })), angleCards: true }
}

const forwardHeadings = [-60, -30, 0, 30, 60]

export const robotTurnRoutes = (() => {
  const routes = new Map<string, number[]>()
  function complete(headings: number[]) {
    if (headings.length < 6) {
      forwardHeadings.filter(heading => heading !== headings.at(-1)).forEach(heading => complete([...headings, heading]))
      return
    }
    const turns = headings.slice(1).map((heading, i) => heading - headings[i]!)
    const rightCount = turns.filter(turn => Math.abs(turn) === 90).length
    if (rightCount < 2 || rightCount === turns.length) return
    const reflected = turns.map(turn => -turn)
    const key = [turns, reflected, turns.toReversed(), reflected.toReversed()].map(list => list.join(',')).sort()[0]!
    if (!routes.has(key)) routes.set(key, headings)
  }
  complete([])
  return [...routes.values()]
})()

function robotAngleCards(count: number, rng: Rng) {
  return shuffle(rng, robotTurnRoutes).slice(0, count).map((headings, index): WorkshopPanel => {
    const route: WorkshopPoint[] = [[0, 0]]
    for (const heading of headings) {
      const [x, y] = route.at(-1)!
      const radians = heading * Math.PI / 180
      const length = int(rng, 12, 20)
      route.push([x + length * Math.cos(radians), y + length * Math.sin(radians)])
    }
    const points = fitAngleCard(rng() < .5 ? route : route.toReversed(), int(rng, 0, 359), rng() < .5)
    return { paths: [points], color: tones[index % tones.length], points: [points[0]!, points.at(-1)!], pointLabels: ['D', 'A'],
      mark: { kind: 'turn', path: points, indices: points.flatMap((_, i) => i > 0 && i < points.length - 1 && !rightAngle(points, i, false) ? [i] : []) } }
  })
}

const curve = (angle: number, radiusX: number, radiusY: number): WorkshopPath =>
  Array.from({ length: 41 }, (_, i) => [radiusX * Math.cos(i * angle * Math.PI / 7200), radiusY * Math.sin(i * angle * Math.PI / 7200)])

function markAngleCards(count: number, rng: Rng): WorkshopPanel[] {
  const polygons = shuffle(rng, [right, square, rectangle, rightTrap, rightIso, [[0, -22], [25, -22], [25, 24], [-25, 24], [-25, 1], [0, 1]] as WorkshopPath])
  const others = shuffle(rng, [rhombus, trapezoid, parallelogram, equilateral, triangle, irregular])
  const rounded = [curve(180, 28, 28), curve(245, 27, 23), curve(360, 31, 22)]
  const groups = shuffle(rng, [0, 1, 2, 0, 0, 1])
  const used = [0, 0, 0]
  return Array.from({ length: count }, (_, i) => {
    const group = groups[i % groups.length]!
    const shapes = [polygons, others, rounded][group]!
    const next = used[group]!
    used[group] = next + 1
    const shape = shapes[next % shapes.length]!
    const closed = group !== 2
    const points = fitAngleCard(shape, int(rng, 0, 359), rng() < .5)
    const indices = closed ? points.flatMap((_, j) => rightAngle(points, j, true) ? [j] : []) : []
    return { paths: [points], closed, color: tones[i % tones.length], mark: { kind: 'right', path: points, indices } }
  })
}

function varyPointCloud(points: WorkshopPath, rng: Rng): WorkshopPath {
  const transpose = rng() < .5, flipX = rng() < .5, flipY = rng() < .5
  const shiftX = int(rng, -3, 3), shiftY = int(rng, -3, 3)
  return points.map(([x, y]) => {
    const [a, b] = transpose ? [y, x] : [x, y]
    return [(flipX ? 100 - a : a) + shiftX, (flipY ? 100 - b : b) + shiftY]
  })
}

function rightAngle(path: WorkshopPath, index: number, closed: boolean) {
  if (!closed && (index === 0 || index === path.length - 1)) return false
  const a = path[(index + path.length - 1) % path.length]!
  const b = path[index]!
  const c = path[(index + 1) % path.length]!
  return Math.abs((a[0] - b[0]) * (c[0] - b[0]) + (a[1] - b[1]) * (c[1] - b[1])) < 1e-6
}

export function squaresOrRectangles(points: WorkshopPath, onlySquare: boolean): WorkshopPath[] {
  const index = new Map(points.map(([x, y], i) => [`${x},${y}`, i]))
  const solutions = new Map<string, WorkshopPath>()
  points.forEach((a, i) => points.forEach((b, j) => {
    if (i === j) return
    points.forEach((c, k) => {
      if (k === i || k === j) return
      const u: WorkshopPoint = [b[0] - a[0], b[1] - a[1]]
      const v: WorkshopPoint = [c[0] - a[0], c[1] - a[1]]
      if (u[0] * v[0] + u[1] * v[1] !== 0 || onlySquare && u[0] ** 2 + u[1] ** 2 !== v[0] ** 2 + v[1] ** 2) return
      const d = index.get(`${b[0] + v[0]},${b[1] + v[1]}`)
      if (d === undefined) return
      solutions.set([i,j,k,d].sort((x,y) => x - y).join(','), [a,b,points[d]!,c])
    })
  }))
  return [...solutions.values()]
}

export function isSquareCloud(points: WorkshopPath, squares: readonly WorkshopPath[]) {
  const used = new Set(squares.flat().map(String))
  return squares.length === 3 && points.some(point => !used.has(String(point)))
}

function instruction(type: string, variant?: string): string {
  switch (type) {
    case RIGHT_ANGLE_WORKSHOP:
      switch (variant) {
        case 'reperer': return 'Cherchez les angles droits. Dessinez un petit carré dans chaque angle droit. Certaines figures n’en ont pas.'
        case 'robot': return 'Le robot va de D à A. Il peut tourner à angle droit. Entourez les virages qu’il doit éviter.'
        case 'tracer': return 'Trace un nouveau trait à une extrémité du trait de couleur. Ton trait doit traverser la tache et former un angle droit.'
        default: return 'Regarde chaque angle. Coche « oui » si tu penses que c’est un angle droit. Sinon, coche « non ».'
      }
    case CIRCLE_SHAPE_WORKSHOP:
      if (variant === 'cercles') return 'Entourez les cercles.\nVérifiez que le contour est fermé et bien rond.'
      if (variant === 'parmi') return 'Observez les rectangles.\nEntourez ceux qui sont aussi des carrés.'
      return 'Entourez ' + (variant === 'carres' ? 'les carrés.' : variant === 'triangles' ? 'les triangles rectangles.' : 'les rectangles.')
    case DESCRIPTION_WORKSHOP: return 'Lis chaque description. Écris la lettre de la figure qui correspond.'
    case POINT_CLOUD_WORKSHOP: return 'Reliez quatre points pour tracer un carré.\nTrouvez les trois carrés dans chaque nuage.\nCertains points ne servent pas.'
    case COPY_FIGURES_WORKSHOP: return 'Recopie les six figures dans le quadrillage. Pose chaque sommet sur un croisement. Espace les figures.'
    case SUPERPOSITION_WORKSHOP:
      return variant === 'retourner' ? 'Cochez les figures à retourner pour les superposer au modèle.\nAlignez les croix de même forme.' :
        'Cochez les figures de la même forme et de la même taille que le modèle.\nVous pouvez les tourner ou les retourner.'
    case SYMMETRY_WORKSHOP:
      return variant === 'tracer' ? 'Tracez à la règle tous les axes de symétrie. Certaines figures n’en ont pas.' :
        'La figure a-t-elle un axe de symétrie ? Cochez « oui » ou « non ».'
    default: return ''
  }
}

function workshop(type: string, variant: string | undefined, rng: Rng, figureCount?: number): Workshop {
  if (type === RIGHT_ANGLE_WORKSHOP) {
    const count = rightAngleFigureCount(variant, figureCount)
    if (variant === 'robot') return angleCardLayout(robotAngleCards(count, rng))
    if (variant === 'reperer') return angleCardLayout(markAngleCards(count, rng))
    if (variant === 'tracer') {
      return angleCardLayout(Array.from({ length: count }, (_, i) => {
        const reference = fitAngleCard([[-int(rng, 20, 39), 0], [0, 0], [0, -int(rng, 23, 40)]], int(rng, 0, 359), rng() < .5)
        return { paths: [reference.slice(0, 2)], target: reference[2], color: tones[i % tones.length],
          solution: [[reference[1]!, reference[2]!]], mark: { kind: 'right', path: reference, indices: [1] } }
      }))
    }
    const choices = shuffle(rng, Array.from({ length: count }, (_, i) => i % 2 === 0 ? 90 : pick(rng, [64, 73, 81, 85, 96, 103, 115, 128])))
    return angleCardLayout(choices.map((angle, i) => {
      const radians = angle * Math.PI / 180
      const length = int(rng, 23, 37)
      const points = fitAngleCard([[int(rng, 22, 39), 0], [0, 0], [length * Math.cos(radians), length * Math.sin(radians)]], int(rng, 0, 359))
      return { paths: [points], color: tones[i % tones.length], choice: angle === 90,
        mark: { kind: 'right', path: points, indices: angle === 90 ? [1] : [] } }
    }))
  }
  if (type === DESCRIPTION_WORKSHOP) {
    const records: { shape: WorkshopPath; clue: string }[] = [
      {shape: right, clue: 'J’ai un angle droit. Mes trois côtés ont des longueurs différentes.'},
      {shape: equilateral, clue: 'Mes trois côtés ont la même longueur.'},
      {shape: square, clue: 'Mes quatre côtés sont de même longueur. J’ai quatre angles droits.'},
      {shape: rightIso, clue: 'J’ai trois côtés. Deux côtés de même longueur forment un angle droit.'},
      {shape: rhombus, clue: 'Mes quatre côtés sont de même longueur. Mes angles sont aigus ou obtus.'},
      {shape: rectangle, clue: 'J’ai quatre angles droits. Deux de mes côtés sont plus longs que les autres.'},
      {shape: parallelogram, clue: 'Mes côtés opposés sont parallèles. Mes angles sont aigus ou obtus. Deux côtés sont plus longs que les autres.'},
      {shape: trapezoid, clue: 'Deux côtés obliques de même longueur relient mes deux côtés parallèles.'},
      {shape: rightTrap, clue: 'J’ai exactement deux angles droits. Une seule paire de côtés est parallèle.'},
      {shape: irregular, clue: 'J’ai quatre côtés. Aucun de mes côtés n’est parallèle à un autre côté.'},
    ]
    const labelled = shuffle(rng, records).map((entry,i) => ({ ...entry, label: String.fromCharCode(65+i) }))
    return { columns: 4, plotSize: 'small', panels: labelled.map(({ shape, label }) => ({
      label, paths: [transform(shape,int(rng,-65,65))], closed: true,
    })), clues: shuffle(rng,labelled).map(({ clue, label }) => ({ text: clue, answer: label })) }
  }
  return { columns: 1, panels: [] }
}

export function symmetryItem(panel: WorkshopPanel, variant?: string): MathItem {
  return {
    layout: 'text', hideItemNumber: true,
    geometryWorkshop: { columns: 1, panels: [panel], symmetryCard: true, variant },
    answer: panel.choice === undefined ? panel.solutionLabel + ' de symétrie' : panel.choice ? 'Oui' : 'Non',
  }
}

export function expandSavedSymmetryCards(items: MathItem[]): MathItem[] {
  // Les anciennes cartes sur 10 cases utilisaient des sommets hors du quadrillage.
  const legacyCount = items.reduce((n, item) => n + (item.geometryWorkshop?.panels.filter(p => p.grid === 10).length ?? 0), 0)
  const replacements = legacyCount ? symmetryGridPanels(legacyCount, createRng(16)) : []
  return items.flatMap(item => {
    const workshop = item.geometryWorkshop
    if (!workshop || (workshop.symmetryCard && workshop.panels[0]?.grid !== 10)) return [item]
    return workshop.panels.map((panel, i) => ({
      ...item, ...symmetryItem(panel.grid === 10 ? replacements.shift()! : panel, workshop.variant),
      libreId: i > 0 && item.libreId ? `${item.libreId}-${i + 1}` : item.libreId,
    }))
  })
}

function symmetryCards(count: number, variant: string | undefined, rng: Rng) {
  if (variant === 'tracer') return symmetryGridPanels(count, rng).map(panel => symmetryItem(panel, variant))
  const symmetricArrow: WorkshopPath = [[0,-32],[28,23],[0,8],[-28,23]]
  const figures: { path: WorkshopPath; axes: WorkshopPath[] }[] = [
    { path: square, axes: [[[-30,0],[30,0]],[[0,-30],[0,30]],[[-30,-30],[30,30]],[[-30,30],[30,-30]]] },
    { path: rectangle, axes: [[[-36,0],[36,0]],[[0,-25],[0,25]]] },
    { path: parallelogram, axes: [] }, { path: symmetricArrow, axes: [[[0,-37],[0,32]]] },
    { path: trapezoid, axes: [[[0,-28],[0,26]]] }, { path: irregular, axes: [] },
    { path: triangle, axes: [] }, { path: rhombus, axes: [[[-28,0],[28,0]],[[0,-34],[0,34]]] },
    { path: right, axes: [] },
    { path: rightIso, axes: [[[-30,30],[30,-30]]] },
    { path: [[-28,23],[28,23],[0,-29]], axes: [[[0,-36],[0,33]]] },
    { path: [[-26,-22],[10,-28],[29,-6],[23,24],[-13,29],[-32,4]], axes: [] },
  ]
  const ordered = shuffle(rng, figures)
  return Array.from({ length: count }, (_, i) => {
    const { path, axes } = ordered[i % ordered.length]!
    const angle = int(rng, -50, 50)
    const scale = i < ordered.length ? 1 : .82
    return symmetryItem({ paths: [transform(path, angle, scale)],
      closed: true, fill: blue, choice: axes.length > 0,
      solution: axes.map(axis => transform(axis, angle, scale)) }, variant)
  })
}

export function workshopFigureCount(type: string, count?: number) {
  const preferred = type === POINT_CLOUD_WORKSHOP ? 4 : 3
  return Math.min(8, Math.max(1, count != null && Number.isFinite(count) ? Math.round(count) : preferred))
}

const SEARCH_COLUMNS = 4
const SEARCH_ROWS = 5
export const SHAPE_SEARCH_CAPACITY = SEARCH_COLUMNS * SEARCH_ROWS

export function shapeSearchCounts(total?: number, selected?: number, distractors?: number) {
  const bounded = (value: number | undefined, fallback: number, min: number, max: number) =>
    Math.min(max, Math.max(min, value != null && Number.isFinite(value) ? Math.round(value) : fallback))
  const defaultTotal = bounded(total, 20, 1, SHAPE_SEARCH_CAPACITY)
  const correct = bounded(selected, total == null ? 8 : Math.round(defaultTotal / 3), 1, SHAPE_SEARCH_CAPACITY)
  const decoys = bounded(distractors, defaultTotal - correct, 0, SHAPE_SEARCH_CAPACITY - correct)
  return { correct, decoys }
}

function oval(ratio: number, angle = 360): WorkshopPoint[] {
  return Array.from({ length: 73 }, (_, index) => {
    const radians = index * angle * Math.PI / (180 * 72)
    return [30 * Math.cos(radians), 30 * ratio * Math.sin(radians)]
  })
}

const superpositionModels: readonly WorkshopPath[] = [
  square, rectangle, triangle, rhombus, oval(1), oval(.66), trapezoid, parallelogram,
  ...Object.values(schoolNamedPolygons).map(path => path.map(([x, y]): WorkshopPoint => [x * 27, y * 27])),
]
const superpositionColors = ['#f29b69', '#e994a8', '#e8c759', '#aa96d5', '#94c88b'] as const

function superpositionModel(source: WorkshopPath, variant: string | undefined, rng: Rng): Workshop {
  const flip = variant === 'retourner'
  const scale = int(rng, 68, 113) / 100
  const marks: WorkshopPath = [[-8, -8], [8, -3]]
  const flags = shuffle(rng, [true, false, true, false, false])
  const reference: WorkshopPanel = {
    label: 'Modèle', paths: [transform(source, 0, scale)], scale, closed: true, fill: blue,
    points: flip ? transform(marks, 0, scale) : undefined,
  }
  const fills = shuffle(rng, [...superpositionColors])
  return { columns: 3, superposition: true, panels: [reference, ...flags.map((selected, i) => {
    const shape = flip || selected ? source : source.map(([x, y]): WorkshopPoint => [x * (i % 2 ? .8 : 1.19), y])
    const angle = int(rng, -90, 90)
    const reflect = flip ? selected : i % 2 === 0
    return { label: String.fromCharCode(65 + i), angle, paths: [transform(shape, angle, scale, [50, 50], reflect)],
      closed: true, fill: fills[i], selected, points: flip ? transform(marks, angle, scale, [50, 50], reflect) : undefined }
  })] }
}

type SearchShape = { path: WorkshopPath; selected: boolean; closed: boolean; name?: string }
const searchPolygon = (path: WorkshopPath, selected: boolean, name?: string): SearchShape => ({ path, selected, closed: true, name })

const circleSearchShapes: SearchShape[] = [
  searchPolygon(oval(1), true, 'Cercle'),
  searchPolygon(oval(.94), false), searchPolygon(oval(.87), false), searchPolygon(oval(.91), false),
  { path: oval(1, 322), closed: false, selected: false, name: 'Arc ouvert' },
  searchPolygon(oval(1, 180), false, 'Demi-disque'),
  ...Array.from({ length: 44 }, (_, i) => {
    const percent = 24 + i * 1.5
    return { path: oval(1, percent * 3.6), closed: false, selected: false, name: `Arc ouvert (${percent} %)` }
  }),
  ...Array.from({ length: 22 }, (_, i) => searchPolygon([[0, 0], ...oval(1, 67 + i * 10)], false, `Secteur ${i + 1}`)),
  ...Array.from({ length: 12 }, (_, i) => searchPolygon(oval(.51 + i * .03), false, `Ovale ${i + 1}`)),
  ...Array.from({ length: 16 }, (_, i) => {
    const path = oval(.72 + (i % 4) * .05).slice(0, -1).map(([x, y], j): WorkshopPoint => {
      const angle = Math.PI * j / 36
      const distortion = 1 + (.13 + Math.floor(i / 4) * .025) * Math.sin(angle * 3 + i / 4) + .09 * Math.cos(2 * angle)
      return [x * distortion, y * distortion]
    })
    return searchPolygon(path, false, `Flaque ${i + 1}`)
  }),
]

export function searchShapes(variant?: string) {
  if (variant === 'cercles') return circleSearchShapes
  const alternatives = (variant === 'triangles' ? [triangle, equilateral]
      : variant === 'parmi' ? [rectangle]
      : variant === 'carres' ? [rectangle, trapezoid, rhombus, parallelogram, rightTrap]
      : [trapezoid, rhombus, parallelogram, rightTrap]).map(path => searchPolygon(path, false))
  const targets = variant === 'triangles' ? [right, rightIso]
    : variant === 'carres' || variant === 'parmi' ? [square] : [square, rectangle]
  return [...targets.map(path => searchPolygon(path, true)), ...alternatives]
}

function outlineSearch(variant: string | undefined, counts: ReturnType<typeof shapeSearchCounts>, rng: Rng): MathItem {
  const { correct, decoys } = counts
  const available = searchShapes(variant)
  const targets = available.filter(shape => shape.selected)
  const alternatives = shuffle(rng, available.filter(shape => !shape.selected))
  const shapes = shuffle(rng, [
    ...Array.from({ length: correct }, () => pick(rng, targets)),
    ...Array.from({ length: decoys }, (_, index) => alternatives[index % alternatives.length]!),
  ])
  const slots = shuffle(rng, Array.from({ length: SHAPE_SEARCH_CAPACITY }, (_, i) => i)).slice(0, shapes.length).sort((a, b) => a - b)
  const panels = shapes.map((shape, i): WorkshopPanel => {
    const { path, selected, closed } = shape
    const slot = slots[i]!
    const position: WorkshopPoint = [(slot % SEARCH_COLUMNS + .5) * 100 / SEARCH_COLUMNS,
      (Math.floor(slot / SEARCH_COLUMNS) + .5) * 100 / SEARCH_ROWS]
    const color = pick(rng, tones)
    const appearance = closed ? int(rng, 0, 2) : 0
    const angle = int(rng, -180, 180), scale = int(rng, 65, 118) / 100
    return { selected, closed, color, position, shape: available.indexOf(shape), angle, scale,
      outline: appearance !== 1, fill: appearance ? color : undefined,
      paths: [transform(path, angle, scale)],
    }
  })
  return { layout: 'text', hideItemNumber: true,
    geometryWorkshop: { columns: SEARCH_COLUMNS, panels, scattered: { rows: SEARCH_ROWS }, variant: variant ?? 'rectangles' },
    answer: correct + (correct === 1 ? ' figure à entourer.' : ' figures à entourer.') }
}

const mosaicPalettes = [
  [['violet', violet], ['orange', '#f5a756'], ['vert', green], ['bleu', blue], ['rose', '#d77ba6']],
  [['bleu', blue], ['rose', '#d77ba6'], ['jaune', '#eac555'], ['rouge', '#e0837a'], ['vert', green]],
  [['vert', green], ['rouge', '#e0837a'], ['bleu', blue], ['jaune', '#eac555'], ['violet', violet]],
] as const

export function restoreShapeSearch(saved: Workshop, fresh: Workshop): Workshop {
  if (saved.variant !== fresh.variant) return fresh
  const correct = saved.panels.filter(panel => panel.selected)
  const decoys = saved.panels.filter(panel => !panel.selected)
  if (saved.columns === fresh.columns && saved.scattered?.rows === fresh.scattered?.rows &&
    saved.panels.length === fresh.panels.length && correct.length === fresh.panels.filter(panel => panel.selected).length) return saved
  return { ...fresh, panels: fresh.panels.map(panel => {
    const former = (panel.selected ? correct : decoys).shift()
    return former ? { ...former, position: panel.position } : panel
  }) }
}

export function isSimpleColoringMosaic(workshop: Workshop) {
  return workshop.mosaic && workshop.panels.every(({ paths }) => paths && paths.length >= 5 && paths.length <= 7)
}

function coloringMosaics(rng: Rng) {
  const [squares, rectangles, triangles, parallelograms, semicircles] = pick(rng, mosaicPalettes)
  const colors = { square: squares, rectangle: rectangles, triangle: triangles,
    parallelogram: parallelograms, semicircle: semicircles }
  const figures = shuffle(rng, geometryMosaics).slice(0, 2)
  const geometryWorkshop: Workshop = { columns: 1, fillPage: true, mosaic: true, panels:
    figures.map(tiles => {
      const angle = int(rng, -32, 32), mirrored = rng() < .5
      const paths = tiles.map(({ path }) => transform(path, angle, 1, [0, 0], mirrored))
      const xs = paths.flatMap(path => path.map(([x]) => x)), ys = paths.flatMap(path => path.map(([, y]) => y))
      const left = Math.min(...xs), right = Math.max(...xs), top = Math.min(...ys), bottom = Math.max(...ys)
      const size = 88 / Math.max(right - left, bottom - top)
      return { closed: true, paths: paths.map(path => path.map(([x, y]): WorkshopPoint =>
        [50 + (x - (left + right) / 2) * size, 50 + (y - (top + bottom) / 2) * size])),
      solutionFill: tiles.map(({ family }) => colors[family][1]) }
    }),
  }
  const families = new Set(figures.flatMap(tiles => tiles.map(({ family }) => family)))
  const names = { square: 'carrés', rectangle: families.has('square') ? 'autres rectangles' : 'rectangles',
    triangle: 'triangles', parallelogram: 'parallélogrammes sans angle droit', semicircle: 'demi-cercles' }
  const instructions = (Object.keys(colors) as (keyof typeof colors)[]).filter(family => families.has(family))
    .map(family => `Coloriez les ${names[family]} en ${colors[family][0]}.`)
  const item: MathItem = { layout: 'text', hideItemNumber: true, geometryWorkshop, answer: instructions.join(' ') }
  return { instruction: instructions.join('\n'), items: [item] }
}

function constellationSheet(count: number, rng: Rng): MathItem {
  const backgrounds = shuffle(rng, ['#edf5fb', '#f7edf6', '#eef6e8', '#f9f0e3', '#fff7d9', '#f0edfa', '#e4f5f2', '#fae9e7'])
  const panels = shuffle(rng, squareConstellations).slice(0, count).map((template, i) => {
    const points = varyPointCloud(template, rng)
    const solution = squaresOrRectangles(points, true)
    return { points, solution, closed: true, background: backgrounds[i], solutionLabel: '3 carrés' }
  })
  return { layout: 'text', hideItemNumber: true, geometryWorkshop: { columns: count === 1 ? 1 : 2, panels, fillPage: true, variant: 'carres' },
    answer: panels.map(({ solutionLabel }) => solutionLabel).join(' · ') }
}

function copyOnGrid(rng: Rng): MathItem {
  const pieces: WorkshopPath[] = [
    [[0,0],[20,0],[0,20]], [[0,0],[20,0],[20,15],[0,15]],
    [[0,5],[5,0],[20,0],[20,15],[0,15]], [[0,10],[10,0],[20,10],[10,20]],
    [[0,15],[10,0],[20,15]], [[0,0],[10,0],[10,10],[20,10],[20,20],[0,20]],
  ]
  const origins: WorkshopPoint[] = [[5,5],[40,5],[75,5],[5,35],[40,35],[75,35]]
  const paths = shuffle(rng, pieces).map((piece, index) => piece.map(([x,y]) => {
    const [dx,dy] = origins[index]!
    return [x + dx, y + dy] as WorkshopPoint
  }))
  const pathColors = shuffle(rng, [...tones, '#3263a1'])
  return { layout: 'text', hideItemNumber: true, geometryWorkshop: { columns: 1, copyGrid: true, panels: [
    { label: 'Modèle', paths, pathColors },
    { label: 'Ton quadrillage', solution: paths, pathColors },
  ] }, answer: 'Les six figures reproduites dans le corrigé.' }
}

export function geometryWorkshopItems(type: string, count: number, rng: Rng, variant?: string, figureCount?: number,
  searchCounts?: ReturnType<typeof shapeSearchCounts>): { instruction: string; items: MathItem[] } | undefined {
  if (!isGeometryWorkshop(type)) return undefined
  if (type === MOSAIC_WORKSHOP) return coloringMosaics(rng)
  if (type === COPY_FIGURES_WORKSHOP) return { instruction: instruction(type, variant), items: [copyOnGrid(rng)] }
  if (type === SYMMETRY_WORKSHOP) return { instruction: instruction(type, variant), items: symmetryCards(count, variant, rng) }
  if (type === POINT_CLOUD_WORKSHOP) return {
    instruction: instruction(type, variant), items: [constellationSheet(workshopFigureCount(type, figureCount), rng)],
  }
  if (type === CIRCLE_SHAPE_WORKSHOP) return {
    instruction: instruction(type, variant), items: [outlineSearch(variant, searchCounts ?? shapeSearchCounts(figureCount), rng)],
  }
  const models = type === SUPERPOSITION_WORKSHOP ? shuffle(rng, superpositionModels) : undefined
  return { instruction: instruction(type, variant), items: Array.from({ length: count }, (_, index) => {
    const activity = models ? superpositionModel(models[index % models.length]!, variant, rng) : workshop(type, variant, rng, figureCount)
    const geometryWorkshop = { ...activity, variant }
    const keys = geometryWorkshop.panels.flatMap(panel => panel.selected ? [panel.label] :
      panel.choice !== undefined ? [panel.choice ? 'oui' : 'non'] : [])
    return { layout: 'text', geometryWorkshop, hideItemNumber: type === RIGHT_ANGLE_WORKSHOP || undefined, answer: geometryWorkshop.clues?.map(clue => clue.answer).join(' · ') ||
      keys.join(' · ') || 'Tracés dans le corrigé.' }
  }) }
}
