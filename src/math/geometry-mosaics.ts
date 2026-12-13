import type { WorkshopPath, WorkshopPoint } from './geometry-workshop'

type Tile = { family: 'square' | 'rectangle' | 'triangle'; path: WorkshopPath }

const silhouettes = [
  ['..#..', '.###.', '#####', '#####', '.###.'],
  ['.###.', '#####', '#####', '.###.', '..#..'],
  ['..#..', '..#..', '#####', '#####', '.#.#.'],
  ['#....', '##...', '###..', '####.', '#####'],
  ['.###.', '.###.', '#####', '..#..', '..#..'],
  ['.#.#.', '#####', '#####', '.###.', '..#..'],
  ['##...', '###..', '.###.', '..###', '...##'],
  ['..#..', '.###.', '#####', '.###.', '#####'],
  ['#####', '#####', '.###.', '.###.', '.#.#.'],
  ['.##..', '.###.', '#####', '###..', '.##..'],
]

const box = (x: number, y: number, width = 1, height = 1): WorkshopPath =>
  [[x, y], [x + width, y], [x + width, y + height], [x, y + height]]

function mosaic(cells: WorkshopPoint[], variant: number): Tile[] {
  const occupied = new Set(cells.map(String))
  const pairs = cells.flatMap(([x, y]) => [
    ...occupied.has(String([x + 1, y])) ? [{ x, y, w: 2, h: 1 }] : [],
    ...occupied.has(String([x, y + 1])) ? [{ x, y, w: 1, h: 2 }] : [],
  ])
  const { x, y, w, h } = pairs[variant % pairs.length]!
  const singles = cells.filter(([u, v]) => u < x || u >= x + w || v < y || v >= y + h)
  const diagonalCells = new Set(Array.from({ length: 1 + variant % 3 }, (_, i) => (variant + i * 3) % singles.length))
  const tips: WorkshopPath[] = cells.flatMap(([u, v]) => [
    ...!occupied.has(String([u, v - 1])) ? [[[u, v], [u + .5, v - .8], [u + 1, v]] as WorkshopPath] : [],
    ...!occupied.has(String([u + 1, v])) ? [[[u + 1, v], [u + 1.8, v + .5], [u + 1, v + 1]] as WorkshopPath] : [],
    ...!occupied.has(String([u, v + 1])) ? [[[u, v + 1], [u + .5, v + 1.8], [u + 1, v + 1]] as WorkshopPath] : [],
    ...!occupied.has(String([u - 1, v])) ? [[[u, v], [u - .8, v + .5], [u, v + 1]] as WorkshopPath] : [],
  ])
  return [
    { family: 'rectangle', path: box(x, y, w, h) },
    { family: 'triangle', path: tips[variant]! },
    ...singles.flatMap(([u, v], i): Tile[] => {
      const [a, b, c, d] = box(u, v) as readonly [WorkshopPoint, WorkshopPoint, WorkshopPoint, WorkshopPoint]
      if (!diagonalCells.has(i)) return [{ family: 'square', path: [a, b, c, d] }]
      return (variant % 2 ? [[a, b, d], [b, c, d]] : [[a, b, c], [a, c, d]])
        .map(path => ({ family: 'triangle', path }))
    }),
  ]
}

export const geometryMosaics = silhouettes.flatMap(rows => {
  const cells = rows.flatMap((row, y) => [...row].flatMap((cell, x): WorkshopPoint[] => cell === '#' ? [[x, y]] : []))
  return Array.from({ length: 10 }, (_, variant) => mosaic(cells, variant))
})
