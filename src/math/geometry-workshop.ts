import type { MathItem } from './types'
import { int, shuffle, type Rng } from './rng'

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
  [CIRCLE_SHAPE_WORKSHOP]: { rectangles: 'Rectangles', carres: 'Carrés', parmi: 'Carrés parmi les rectangles', triangles: 'Triangles rectangles' },
  [POINT_CLOUD_WORKSHOP]: { carres: 'Constellations de carrés', rectangles: 'Nuage de rectangles' },
  [SUPERPOSITION_WORKSHOP]: { formes: 'Figures superposables', retourner: 'Retournements' },
  [SYMMETRY_WORKSHOP]: { voir: 'Y a-t-il un axe ?', tracer: 'Tracer les axes sur un quadrillage' },
} as const
export type GeometryWorkshopType = keyof typeof WORKSHOP_VARIANTS
export type WorkshopPoint = readonly [number, number]
export type WorkshopPath = readonly WorkshopPoint[]
export type WorkshopPanel = {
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
}
export type Workshop = {
  panels: WorkshopPanel[]
  columns: 1 | 2 | 3 | 4
  clues?: { text: string; answer: string }[]
  plotSize?: 'small' | 'medium' | 'large'
}

export function isGeometryWorkshop(type: string): boolean {
  return Object.hasOwn(WORKSHOP_VARIANTS, type) || [MOSAIC_WORKSHOP, DESCRIPTION_WORKSHOP, COPY_FIGURES_WORKSHOP].includes(type)
}

function transform(path: WorkshopPath, angle = 0, scale = 1, center: WorkshopPoint = [50, 50], reflect = false): WorkshopPoint[] {
  const r = angle * Math.PI / 180
  return path.map(([x, y]) => {
    const dx = x * scale * (reflect ? -1 : 1)
    const dy = y * scale
    return [center[0] + dx * Math.cos(r) - dy * Math.sin(r), center[1] + dx * Math.sin(r) + dy * Math.cos(r)]
  })
}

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
const orange = '#f5a756'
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

function squaresOrRectangles(points: WorkshopPath, onlySquare: boolean): WorkshopPath[] {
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
      if (variant === 'parmi') return 'Regarde les rectangles. Entoure ceux qui sont aussi des carrés.'
      return 'Entoure ' + (variant === 'carres' ? 'les carrés.' : variant === 'triangles' ? 'les triangles rectangles.' : 'les rectangles.')
    case MOSAIC_WORKSHOP: return 'Colorie les carrés en violet. Colorie les autres rectangles en orange. Colorie les triangles rectangles en vert.'
    case DESCRIPTION_WORKSHOP: return 'Lis chaque description. Écris la lettre de la figure qui correspond.'
    case POINT_CLOUD_WORKSHOP:
      return variant === 'rectangles' ? 'Relie quatre points pour dessiner un rectangle. Dessine le plus de rectangles possible.' :
        'Dans chaque groupe, relie quatre points pour faire un carré. Dessine trois carrés par groupe.'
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
  if (type === CIRCLE_SHAPE_WORKSHOP) {
    const shapes = variant === 'triangles' ? [right, rightIso, triangle, equilateral, right, triangle, rightIso, equilateral]
      : variant === 'parmi' ? [square, rectangle, square, rectangle, square, square, rectangle, rectangle]
      : [square, rectangle, trapezoid, square, rectangle, rhombus, parallelogram, rightTrap]
    return { columns: 3, panels: shuffle(rng, shapes).map((path, i) => ({
      label: String.fromCharCode(65+i), paths: [transform(path, int(rng,-70,70), int(rng,68,116)/100)],
      closed: true, selected: variant === 'triangles' ? path === right || path === rightIso :
        variant === 'carres' || variant === 'parmi' ? path === square : path === square || path === rectangle,
    })) }
  }
  if (type === MOSAIC_WORKSHOP) {
    const tiles: WorkshopPath[] = [
      [[8,18],[35,18],[35,45],[8,45]], [[35,18],[67,18],[67,45],[35,45]],
      [[67,18],[91,45],[67,45]], [[8,45],[35,45],[8,72]], [[8,72],[35,45],[35,72]],
      [[35,45],[67,45],[67,72],[35,72]], [[67,45],[91,45],[91,72],[67,72]],
      [[15,72],[67,72],[40,96]], [[67,72],[91,72],[77,93]],
    ]
    const colors = [violet,orange,green,green,green,orange,orange,'#ffffff','#ffffff']
    return { columns: 2, plotSize: 'medium', panels: [0,1,2].map((i) => {
      const angle = (i - 1) * 18 + int(rng, -10, 10)
      const mirrored = rng() < .5
      return {
        label: String.fromCharCode(65+i), closed: true,
        paths: tiles.map(path => transform(path.map(([x,y]) => [x-50,y-54]), angle, .8, [50,50], mirrored)),
        solutionFill: colors,
      }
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
  if (type === POINT_CLOUD_WORKSHOP) {
    if (variant === 'rectangles') {
      const base: WorkshopPath = [[12,16],[38,16],[62,16],[86,16],[12,39],[38,39],[86,39],[16,66],
        [39,66],[62,39],[76,58],[12,82],[38,82],[62,82],[86,82],[62,58]]
      const extra: WorkshopPoint = [int(rng, 54, 70), int(rng, 46, 54)]
      const points = varyPointCloud([...base, extra], rng)
      const solution = squaresOrRectangles(points, false)
      return { columns: 1, plotSize: 'large', panels: [{ points, letterPoints: true, solution, closed: true,
        solutionLabel: solution.length + ' rectangles' }] }
    }
    const formations: readonly (readonly (readonly [number,number,number,number])[])[] = [
      [[17,18,22,0],[60,18,18,10],[32,55,19,11]],
      [[20,17,17,13],[66,15,19,0],[42,53,23,4]],
      [[13,29,23,-5],[53,22,19,11],[37,55,18,10]],
      [[12,23,24,8],[65,17,15,11],[37,57,26,0]],
    ]
    return { columns: 2, plotSize: 'medium', panels: formations.map((squares,i) => {
      const raw = squares.flatMap(([x,y,dx,dy]): WorkshopPoint[] =>
        [[x,y],[x+dx,y+dy],[x+dx-dy,y+dy+dx],[x-dy,y+dx]])
      const extra: WorkshopPoint[] = [[int(rng, 44, 50), int(rng, 40, 46)], [int(rng, 83, 87), int(rng, 65, 74)]]
      const points = [...new Map([...raw, ...extra].map(([x,y]) => [`${x},${y}`, [x,y] as WorkshopPoint])).values()]
      const grid = varyPointCloud(points, rng)
      return { label: String.fromCharCode(65+i), points: grid, closed: true, solution: squaresOrRectangles(grid,true).slice(0,3) }
    }) }
  }
  if (type === COPY_FIGURES_WORKSHOP) {
    const original: WorkshopPath[] = [
      [[10,10],[30,10],[30,30]], [[50,10],[60,10],[60,20],[50,20]],
      [[70,10],[90,20],[70,20]], [[10,60],[20,50],[30,60],[20,70]],
      [[40,70],[50,50],[60,70]], [[80,50],[90,50],[90,80],[80,80]],
    ]
    const positions: WorkshopPoint[] = [[0, 10], [30, 10], [70, 10], [0, 50], [30, 50], [70, 50]]
    const paths = shuffle(rng, original).map((shape, i) => {
      const x0 = Math.min(...shape.map(([x]) => x)), y0 = Math.min(...shape.map(([, y]) => y))
      const [left, top] = positions[i]!
      return shape.map(([x, y]): WorkshopPoint => [left + 10 + x - x0, top + y - y0])
    })
    return { columns: 1, plotSize: 'medium', panels: [
      { label: 'Figures à recopier', paths, closed: true },
      { label: 'Ton quadrillage', grid: 10, solution: paths, closed: true },
    ] }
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

export function geometryWorkshopItems(type: string, count: number, rng: Rng, variant?: string): { instruction: string; items: MathItem[] } | undefined {
  if (!isGeometryWorkshop(type)) return undefined
  return { instruction: instruction(type, variant), items: Array.from({ length: count }, (_, index) => {
    const geometryWorkshop = workshop(type, variant, rng, index)
    const keys = geometryWorkshop.panels.flatMap(panel => panel.selected ? [panel.label] :
      panel.choice !== undefined ? [panel.choice ? 'oui' : 'non'] : [])
    return { layout: 'text', geometryWorkshop, answer: geometryWorkshop.clues?.map(clue => clue.answer).join(' · ') ||
      keys.join(' · ') || 'Tracés dans le corrigé.' }
  }) }
}
