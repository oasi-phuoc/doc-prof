import type { MathItem } from './types'
import { int, pick, shuffle, type Rng } from './rng'
import { squareConstellations } from './square-constellations'

export const RIGHT_ANGLE_WORKSHOP = 'figures-atelier-angles-droits'
export const CIRCLE_SHAPE_WORKSHOP = 'figures-entourer'
export const MOSAIC_WORKSHOP = 'figures-colorier-mosaique'
export const DESCRIPTION_WORKSHOP = 'figures-relier-description'
export const POINT_CLOUD_WORKSHOP = 'figures-constellations'
export const COPY_FIGURES_WORKSHOP = 'figures-six-sur-quadrillage'
export const SUPERPOSITION_WORKSHOP = 'mesures-superposables'
export const SYMMETRY_WORKSHOP = 'transformations-atelier-symetrie'

export const WORKSHOP_VARIANTS = {
  [RIGHT_ANGLE_WORKSHOP]: { voir: 'À vue d’œil', reperer: 'Marquer les angles droits', robot: 'Les virages du robot', tracer: 'Tracer un angle droit' },
  [CIRCLE_SHAPE_WORKSHOP]: { rectangles: 'Rectangles', carres: 'Carrés', parmi: 'Carrés parmi les rectangles', triangles: 'Triangles rectangles', cercles: 'Cercles' },
  [POINT_CLOUD_WORKSHOP]: { carres: 'Constellations de carrés', rectangles: 'Nuage de rectangles' },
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
  grid?: number
  points?: WorkshopPath
  letterPoints?: boolean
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
  variant?: string
}

export function isGeometryWorkshop(type: string): boolean {
  return Object.hasOwn(WORKSHOP_VARIANTS, type) || [MOSAIC_WORKSHOP, DESCRIPTION_WORKSHOP, COPY_FIGURES_WORKSHOP].includes(type)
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

function instruction(type: string, variant?: string): string {
  switch (type) {
    case RIGHT_ANGLE_WORKSHOP:
      switch (variant) {
        case 'reperer': return 'Cherche les angles droits. Dessine un petit carré dans chaque angle droit.'
        case 'robot': return 'Le robot part d’un point coloré. Il peut tourner si le virage est un angle droit. Entoure les virages qu’il doit éviter.'
        case 'tracer': return 'Trace un nouveau trait à une extrémité du trait de couleur. Ton trait doit traverser la tache et former un angle droit.'
        default: return 'Regarde chaque angle. Coche « oui » si tu penses que c’est un angle droit. Sinon, coche « non ».'
      }
    case CIRCLE_SHAPE_WORKSHOP:
      if (variant === 'cercles') return 'Entoure les cercles. Observe bien la forme et vérifie que le contour est fermé.'
      if (variant === 'parmi') return 'Regarde les rectangles. Entoure ceux qui sont aussi des carrés.'
      return 'Entoure ' + (variant === 'carres' ? 'les carrés.' : variant === 'triangles' ? 'les triangles rectangles.' : 'les rectangles.')
    case DESCRIPTION_WORKSHOP: return 'Lis chaque description. Écris la lettre de la figure qui correspond.'
    case POINT_CLOUD_WORKSHOP:
      return variant === 'rectangles' ? 'Relie quatre points pour dessiner un rectangle. Trouve tous les rectangles de chaque constellation.' :
        'Relie des points pour trouver tous les carrés. Deux carrés peuvent partager des points.'
    case COPY_FIGURES_WORKSHOP: return 'Recopie les six figures dans le quadrillage. Pose chaque sommet sur un croisement. Espace les figures.'
    case SUPERPOSITION_WORKSHOP:
      return variant === 'retourner' ? 'Entoure les figures rouges que tu dois retourner pour les superposer à la figure bleue.' :
        'Entoure les figures rouges que tu peux superposer à la figure bleue. Tu peux tourner ou retourner les figures.'
    case SYMMETRY_WORKSHOP:
      return variant === 'tracer' ? 'Trace à la règle les axes de symétrie des figures qui en ont. Utilise un miroir pour vérifier.' :
        'À vue d’œil, est-ce que la figure a un axe de symétrie ? Coche « oui » ou « non ».'
    default: return ''
  }
}

function workshop(type: string, variant: string | undefined, rng: Rng, index: number): Workshop {
  if (type === RIGHT_ANGLE_WORKSHOP) {
    if (variant === 'robot') {
      const templates: WorkshopPath[] = [
        [[-29,29],[-29,0],[-3,0],[-3,-29],[21,-16],[25,22]],
        [[-27,29],[-2,9],[-18,-11],[7,-31],[28,-4],[11,14]],
        [[-32,18],[-25,-8],[-1,-1],[5,-29],[28,-23],[19,17]],
        [[-29,-25],[-29,15],[0,15],[0,28],[27,28],[22,-22]],
      ]
      return { columns: 2, plotSize: 'medium', panels: templates.map((path, i) => {
        const points = transform(path, int(rng, -20, 20), 1, [50, 50], rng() < .5)
        return { paths: [points], color: tones[i], points: [points[0]!, points.at(-1)!],
          mark: { kind: 'turn', path: points, indices: points.flatMap((_, j) => j > 0 && j < points.length - 1 && !rightAngle(points, j, false) ? [j] : []) } }
      }) }
    }
    if (variant === 'tracer') {
      return { columns: 3, panels: tones.map((color, i) => {
        const reference = transform([[-26,13],[15,13],[15,-23]], int(rng, -70, 70))
        return { paths: [reference.slice(0,2)], target: reference[2], color,
          solution: [[reference[1]!, reference[2]!]], mark: { kind: 'right', path: reference, indices: [1] }, label: String(i + 1) }
      }) }
    }
    if (variant === 'reperer') {
      return { columns: 3, panels: shuffle(rng, [right, square, trapezoid, rectangle, rightTrap, rhombus, rightIso, irregular, parallelogram]).map((path, i) => {
        const points = transform(path, int(rng, -75, 75))
        return { label: String(i + 1), paths: [points], closed: true,
          mark: { kind: 'right', path: points, indices: points.flatMap((_, j) => rightAngle(points, j, true) ? [j] : []) } }
      }) }
    }
    return { columns: 3, panels: shuffle(rng, [90, 111, 87, 92, 90, 90, 86, 95, 90]).map((angle, i) => {
      const points = transform([[31,0],[0,0],[32 * Math.cos(angle*Math.PI/180),32 * Math.sin(angle*Math.PI/180)]],
        int(rng, -160, 160))
      return { label: String(i+1), paths: [points], choice: angle === 90,
        mark: { kind: 'right', path: points, indices: angle === 90 ? [1] : [] } }
    }) }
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
  if (type === SUPERPOSITION_WORKSHOP) {
    const flip = variant === 'retourner'
    const source = (flip ? [triangle, irregular, rightTrap] : [rectangle,right,parallelogram,irregular])[index % (flip ? 3 : 4)]!
    const flags = shuffle(rng, [true, false, true, false, false])
    return { columns: 3, panels: [
      { label: 'Modèle', paths: [transform(source)], grid: flip ? undefined : 10, closed: true, fill: blue },
      ...flags.map((selected,i) => {
        const changed = flip || selected ? source : source.map(([x,y]) => [x*(i%2 ? .8 : 1.19),y] as WorkshopPoint)
        return { label: String.fromCharCode(65+i), paths: [transform(changed,int(rng,-90,90),1,[50,50],flip ? selected : i%2 === 0)],
          closed: true, fill: '#ef806d', selected }
      }),
    ] }
  }
  const symmetricArrow: WorkshopPath = [[0,-32],[28,23],[0,8],[-28,23]]
  const data: { path: WorkshopPath; axes: WorkshopPath[] }[] = [
    { path: square, axes: [[[-30,0],[30,0]],[[0,-30],[0,30]],[[-30,-30],[30,30]],[[-30,30],[30,-30]]] },
    { path: rectangle, axes: [[[-36,0],[36,0]],[[0,-25],[0,25]]] },
    { path: parallelogram, axes: [] }, { path: symmetricArrow, axes: [[[0,-37],[0,32]]] },
    { path: trapezoid, axes: [[[0,-28],[0,26]]] }, { path: irregular, axes: [] },
    { path: triangle, axes: [] }, { path: rhombus, axes: [[[-28,0],[28,0]],[[0,-34],[0,34]]] },
    { path: right, axes: [] },
  ]
  return { columns: 3, panels: shuffle(rng,data).map(({path, axes}, i) => {
    const angle = variant === 'tracer' ? [0, 90, 180, 270][i%4] : int(rng,-50,50)
    return { label: String(i+1), paths: [transform(path,angle)], grid: variant === 'tracer' ? 10 : undefined,
      closed: true, fill: variant === 'tracer' ? undefined : blue, choice: variant === 'tracer' ? undefined : axes.length > 0,
      solution: axes.map(axis => transform(axis,angle)) }
  }) }
}

export function workshopFigureCount(type: string, count?: number) {
  const outlineSearch = type === CIRCLE_SHAPE_WORKSHOP
  const minimum = outlineSearch ? 4 : 1
  const maximum = outlineSearch ? 30 : 8
  const preferred = outlineSearch ? 12 : type === POINT_CLOUD_WORKSHOP ? 4 : 3
  return Math.min(maximum, Math.max(minimum, count != null && Number.isFinite(count) ? Math.round(count) : preferred))
}

function oval(ratio: number, angle = 360): WorkshopPoint[] {
  return Array.from({ length: 73 }, (_, index) => {
    const radians = index * angle * Math.PI / (180 * 72)
    return [30 * Math.cos(radians), 30 * ratio * Math.sin(radians)]
  })
}

type SearchShape = { path: WorkshopPath; selected: boolean; closed: boolean }

export function searchShapes(variant?: string) {
  const polygon = (path: WorkshopPath, selected: boolean): SearchShape => ({ path, selected, closed: true })
  const alternatives = variant === 'cercles'
    ? [polygon(oval(.94), false), polygon(oval(.87), false), polygon(oval(.91), false),
        { path: oval(1, 322), closed: false, selected: false }, polygon(oval(1, 180), false)]
    : (variant === 'triangles' ? [triangle, equilateral]
      : variant === 'parmi' ? [rectangle]
      : variant === 'carres' ? [rectangle, trapezoid, rhombus, parallelogram, rightTrap]
      : [trapezoid, rhombus, parallelogram, rightTrap]).map(path => polygon(path, false))
  const targets = variant === 'cercles' ? [oval(1)]
    : variant === 'triangles' ? [right, rightIso]
    : variant === 'carres' || variant === 'parmi' ? [square] : [square, rectangle]
  return [...targets.map(path => polygon(path, true)), ...alternatives]
}

function outlineSearch(variant: string | undefined, count: number, rng: Rng): MathItem {
  const selectedCount = Math.max(1, Math.round(count / 3))
  const available = searchShapes(variant)
  const targets = available.filter(shape => shape.selected)
  const alternatives = available.filter(shape => !shape.selected)
  const shapes = shuffle(rng, [
    ...Array.from({ length: selectedCount }, () => pick(rng, targets)),
    ...Array.from({ length: count - selectedCount }, (_, index) => alternatives[index % alternatives.length]!),
  ])
  const columns = Math.min(4, Math.ceil(Math.sqrt(count * .75))) as Workshop['columns']
  const rows = Math.ceil(count / columns)
  let index = 0
  const panels = Array.from({ length: rows }, (_, row) => {
    const inRow = Math.floor(count / rows) + Number(row < count % rows)
    return Array.from({ length: inRow }, (_, col): WorkshopPanel => {
      const shape = shapes[index++]!
      const { path, selected, closed } = shape
      const color = pick(rng, tones)
      const position: WorkshopPoint = [(col + .5 + int(rng, -6, 6) / 100) * 100 / inRow, (row + .5 + int(rng, -6, 6) / 100) * 100 / rows]
      const angle = int(rng, -160, 160), scale = int(rng, 78, 117) / 100
      return {
        selected, closed, color, position, shape: available.indexOf(shape), angle, scale,
        paths: [transform(path, angle, scale)],
      }
    })
  }).flat()
  return { layout: 'text', hideItemNumber: true, geometryWorkshop: { columns, panels, scattered: { rows }, variant: variant ?? 'rectangles' },
    answer: selectedCount + (selectedCount === 1 ? ' figure à entourer.' : ' figures à entourer.') }
}

const mosaicPalettes = [
  [['violet', violet], ['orange', '#f5a756'], ['vert', green]],
  [['bleu', blue], ['rose', '#d77ba6'], ['jaune', '#eac555']],
  [['vert', green], ['rouge', '#e0837a'], ['bleu', blue]],
] as const

function coloringMosaics(count: number, rng: Rng) {
  const [squares, rectangles, triangles] = pick(rng, mosaicPalettes)
  const tiles: WorkshopPath[] = [
    [[8,18],[35,18],[35,45],[8,45]], [[35,18],[67,18],[67,45],[35,45]],
    [[67,18],[91,45],[67,45]], [[8,45],[35,45],[8,72]], [[8,72],[35,45],[35,72]],
    [[35,45],[67,45],[67,72],[35,72]], [[67,45],[91,45],[91,72],[67,72]],
    [[15,72],[67,72],[40,96]], [[67,72],[91,72],[91,96],[67,96]],
  ]
  const colors = [squares[1], rectangles[1], triangles[1], triangles[1], triangles[1],
    rectangles[1], rectangles[1], triangles[1], squares[1]]
  const geometryWorkshop: Workshop = { columns: count === 1 ? 1 : 2, fillPage: true, panels:
    Array.from({ length: count }, () => {
      const angle = int(rng, -48, 48)
      const mirrored = rng() < .5
      return { closed: true,
        paths: tiles.map(path => transform(path.map(([x,y]) => [x - 50, y - 55]), angle, .82, [50,50], mirrored)),
        solutionFill: colors }
    }),
  }
  const instructions = [
    `Colorie les carrés en ${squares[0]}.`,
    `Colorie les autres rectangles en ${rectangles[0]}.`,
    `Colorie les triangles en ${triangles[0]}.`,
  ]
  const item: MathItem = { layout: 'text', hideItemNumber: true, geometryWorkshop, answer: instructions.join(' ') }
  return { instruction: instructions.join('\n'), items: [item] }
}

function constellationSheet(count: number, rng: Rng, rectangles: boolean): MathItem {
  const rectangleCloud: WorkshopPath = [
    [12,16],[38,16],[62,16],[86,16],[12,39],[38,39],[86,39],[16,66],
    [39,66],[62,39],[76,58],[12,82],[38,82],[62,82],[86,82],[62,58],
  ]
  const templates = rectangles
    ? Array.from({ length: count }, (): WorkshopPath => [...rectangleCloud, [int(rng, 54, 70), int(rng, 46, 54)]])
    : shuffle(rng, squareConstellations).slice(0, count)
  const panels = templates.map(template => {
    const points = varyPointCloud(template, rng)
    const solution = squaresOrRectangles(points, !rectangles)
    return { points, solution, closed: true, solutionLabel: `${solution.length} ${rectangles ? 'rectangles' : 'carrés'}` }
  })
  return { layout: 'text', hideItemNumber: true, geometryWorkshop: { columns: count === 1 ? 1 : 2, panels, fillPage: true, variant: rectangles ? 'rectangles' : 'carres' },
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

export function geometryWorkshopItems(type: string, count: number, rng: Rng, variant?: string, figureCount?: number): { instruction: string; items: MathItem[] } | undefined {
  if (!isGeometryWorkshop(type)) return undefined
  if (type === MOSAIC_WORKSHOP) return coloringMosaics(workshopFigureCount(type, figureCount), rng)
  if (type === COPY_FIGURES_WORKSHOP) return { instruction: instruction(type, variant), items: [copyOnGrid(rng)] }
  if (type === POINT_CLOUD_WORKSHOP) return {
    instruction: instruction(type, variant), items: [constellationSheet(workshopFigureCount(type, figureCount), rng, variant === 'rectangles')],
  }
  if (type === CIRCLE_SHAPE_WORKSHOP) return {
    instruction: instruction(type, variant), items: [outlineSearch(variant, workshopFigureCount(type, figureCount), rng)],
  }
  return { instruction: instruction(type, variant), items: Array.from({ length: count }, (_, index) => {
    const geometryWorkshop = { ...workshop(type, variant, rng, index), variant }
    const keys = geometryWorkshop.panels.flatMap(panel => panel.selected ? [panel.label] :
      panel.choice !== undefined ? [panel.choice ? 'oui' : 'non'] : [])
    return { layout: 'text', geometryWorkshop, answer: geometryWorkshop.clues?.map(clue => clue.answer).join(' · ') ||
      keys.join(' · ') || 'Tracés dans le corrigé.' }
  }) }
}
