import { ISOMETRY_GRID_SIZE as size } from './coord-reperage'
import type { WorkshopPanel, WorkshopPath, WorkshopPoint } from './geometry-workshop'
import { shuffle, type Rng } from './rng'
import { symmetryGridFigures } from './symmetry-grid-figures'

const mid = size / 2
// Les modèles centrés de cette banque utilisent les deux médianes et les deux diagonales.
const candidates: { axis: WorkshopPath; reflect: (p: WorkshopPoint) => WorkshopPoint }[] = [
  { axis: [[mid, 0], [mid, size]], reflect: ([x, y]) => [size - x, y] },
  { axis: [[0, mid], [size, mid]], reflect: ([x, y]) => [x, size - y] },
  { axis: [[0, 0], [size, size]], reflect: ([x, y]) => [y, x] },
  { axis: [[0, size], [size, 0]], reflect: ([x, y]) => [size - y, size - x] },
]

function axesOf(points: WorkshopPath) {
  // Une réflexion parcourt le même contour en sens inverse, arête par arête.
  return candidates.filter(({ reflect }) => {
    const [x, y] = reflect(points[0]!)
    const start = points.findIndex(p => p[0] === x && p[1] === y)
    return start >= 0 && points.every((point, i) => {
      const [u, v] = reflect(point)
      const other = points[(start + points.length - i) % points.length]!
      return u === other[0] && v === other[1]
    })
  }).map(({ axis }) => axis)
}

const models = symmetryGridFigures.map(({ points }, shape) => ({ shape, points, axes: axesOf(points) }))

export function symmetryGridPanel(shape: number, turns = 0): WorkshopPanel {
  const { points, axes } = models[shape]!
  // Repartir des sommets entiers à chaque édition, puis passer aux coordonnées de l’atelier.
  const project = (path: WorkshopPath) => path.map(([x, y]): WorkshopPoint => {
    for (let i = 0; i < turns; i++) [x, y] = [size - y, x]
    return [x * 100 / size, y * 100 / size]
  })
  return {
    shape, angle: turns * 90, grid: size, closed: true,
    paths: [project(points)], solution: axes.map(project),
    solutionLabel: axes.length === 0 ? 'Aucun axe' : axes.length === 1 ? '1 axe' : axes.length + ' axes',
  }
}

export function symmetryGridPanels(count: number, rng: Rng) {
  // Former des séries variées, sans remettre un modèle dans le tirage avant épuisement.
  const pool = shuffle(rng, models)
  const result: WorkshopPanel[] = []
  while (result.length < count) {
    if (!pool.length) pool.push(...shuffle(rng, models))
    const batch = []
    for (const n of [0, 1, 2, 4]) {
      const index = pool.findIndex(model => model.axes.length === n)
      if (index >= 0) batch.push(pool.splice(index, 1)[0]!)
    }
    for (const { shape } of shuffle(rng, batch)) {
      if (result.length === count) break
      result.push(symmetryGridPanel(shape))
    }
  }
  return result
}
