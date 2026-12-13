import type { WorkshopPath, WorkshopPoint } from './geometry-workshop'

type TileFamily = 'square' | 'rectangle' | 'triangle' | 'parallelogram' | 'semicircle'
type Tile = { family: TileFamily; path: WorkshopPath }

function rectangle(x: number, y: number, width: number, height: number): Tile {
  return { family: width === height ? 'square' : 'rectangle',
    path: [[x, y], [x + width, y], [x + width, y + height], [x, y + height]] }
}

const triangle = (a: WorkshopPoint, b: WorkshopPoint, c: WorkshopPoint): Tile =>
  ({ family: 'triangle', path: [a, b, c] })

const parallelogram = (a: WorkshopPoint, b: WorkshopPoint, c: WorkshopPoint, d: WorkshopPoint): Tile =>
  ({ family: 'parallelogram', path: [a, b, c, d] })

function semicircle(x: number, y: number, diameter: number, up: boolean): Tile {
  const radius = diameter / 2
  const arc = Array.from({ length: 31 }, (_, index): WorkshopPoint => {
    const angle = Math.PI * (index + 1) / 32
    return [x + radius * (1 - Math.cos(angle)), y + (up ? -1 : 1) * radius * Math.sin(angle)]
  })
  return { family: 'semicircle', path: [[x, y], ...arc, [x + diameter, y]] }
}

const silhouettes = {
  maison: [
    rectangle(-1, 2, 4, 2), triangle([-1, 2], [1, 0], [3, 2]),
    rectangle(.5, 4, 1, 1), rectangle(-2, 3, 1, 1), rectangle(3, 3, 1, 1),
  ],
  phare: [
    rectangle(2, 2, 1, 3), rectangle(1, 5, 3, 1), rectangle(1.75, 1, 1.5, 1), semicircle(1.75, 1, 1.5, true),
    triangle([1, 5], [1, 6], [.3, 6]), triangle([4, 5], [4, 6], [4.7, 6]),
  ],
  fusee: [
    rectangle(1, 1.6, 2, 2.5), triangle([1, 1.6], [2, 0], [3, 1.6]),
    triangle([1, 3], [1, 4.1], [.2, 4.1]), triangle([3, 3], [3, 4.1], [3.8, 4.1]),
    rectangle(1.55, 4.1, .9, .5), triangle([1.55, 4.6], [2.45, 4.6], [2, 5.5]),
  ],
  voilier: [
    rectangle(1, 3, 3, .7), triangle([0, 3], [1, 3], [1, 3.7]), triangle([4, 3], [5, 3], [4, 3.7]),
    rectangle(2.2, .5, .35, 2.5), triangle([2.2, .7], [2.2, 2.7], [.8, 2.7]),
    triangle([2.55, 1.35], [2.55, 2.7], [3.9, 2.7]),
  ],
  wagon: [
    rectangle(.4, 0, 3.4, 1.9), semicircle(.4, 0, 3.4, true), rectangle(.2, 1.9, 3.8, .35),
    semicircle(.65, 2.25, .85, false), semicircle(2.65, 2.25, .85, false),
  ],
  chateau: [
    rectangle(1, 1.5, 3, 2.5), rectangle(0, .8, 1, 3.2), rectangle(4, .8, 1, 3.2),
    triangle([0, .8], [.5, -.1], [1, .8]), triangle([4, .8], [4.5, -.1], [5, .8]), rectangle(2, .5, 1, 1),
  ],
  pont: [
    rectangle(0, 1, 5, 1), rectangle(.5, 2, .7, 1.8), rectangle(3.8, 2, .7, 1.8),
    triangle([0, 1], [0, 2], [-1, 2]), triangle([5, 1], [5, 2], [6, 2]), semicircle(1.8, 1, 1.4, true),
  ],
  arbre: [
    rectangle(2.1, 2.8, .8, 1.8), rectangle(1.1, 1.25, 2.8, 1.55), semicircle(1.1, 1.25, 2.8, true),
    triangle([1.1, 1.25], [1.1, 2.8], [.35, 2.3]), triangle([3.9, 1.25], [3.9, 2.8], [4.65, 2.3]),
  ],
  sapin: [
    rectangle(1.7, 1, .8, 3), triangle([1.7, 1], [2.1, 0], [2.5, 1]),
    triangle([1.7, 1.1], [1.7, 2.2], [.75, 2.2]), triangle([2.5, 1.1], [2.5, 2.2], [3.45, 2.2]),
    triangle([1.7, 2.3], [1.7, 3.4], [.35, 3.4]), triangle([2.5, 2.3], [2.5, 3.4], [3.85, 3.4]),
    rectangle(1.4, 4, 1.4, .4),
  ],
  champignon: [
    semicircle(.4, 2, 3.2, true), rectangle(.4, 2, 3.2, .5), rectangle(1.55, 2.5, .9, 1.8),
    rectangle(1.2, 4.3, 1.6, .4), triangle([.4, 2], [.4, 2.5], [0, 2.5]),
    triangle([3.6, 2], [3.6, 2.5], [4, 2.5]),
  ],
  parapluie: [
    semicircle(0, 1.6, 4, true), rectangle(0, 1.6, 4, .25), rectangle(1.8, 1.85, .4, 2),
    rectangle(2.2, 3.45, .8, .4), rectangle(2.6, 3.05, .4, .4),
  ],
  poisson: [
    rectangle(1.5, 1.2, 2, 1.6), triangle([3.5, 1.2], [3.5, 2.8], [4.5, 2]),
    triangle([1.5, 1.2], [1.5, 2], [.1, 1]), triangle([1.5, 2], [1.5, 2.8], [.1, 3]),
    triangle([1.8, 1.2], [2.9, 1.2], [2.45, .2]), triangle([2.3, 2.8], [3.2, 2.8], [2.95, 3.55]),
  ],
  tortue: [
    rectangle(1, 1.2, 2.8, 1.2), semicircle(1, 1.2, 2.8, true), rectangle(3.8, 1.38, .85, .85),
    rectangle(1.15, 2.4, .65, .5), rectangle(3.1, 2.4, .65, .5), triangle([1, 1.8], [1, 2.3], [.35, 2.15]),
  ],
  chat: [
    rectangle(1.1, 1.4, 2, 2), rectangle(1.35, .1, 1.3, 1.3),
    triangle([1.35, .1], [1.45, -.48], [1.95, .1]), triangle([2.05, .1], [2.55, -.48], [2.65, .1]),
    parallelogram([3.1, 2.2], [4.2, 1.45], [4.2, 2], [3.1, 2.75]),
    rectangle(1.3, 3.4, .6, .4), rectangle(2.3, 3.4, .6, .4),
  ],
  chien: [
    rectangle(1, 1.3, 2.6, 1.35), rectangle(3.6, 1.15, 1, 1), rectangle(4.6, 1.6, .65, .45),
    triangle([3.6, 1.15], [3.9, .4], [4.25, 1.15]), rectangle(1.2, 2.65, .55, .85), rectangle(2.85, 2.65, .55, .85),
    parallelogram([1, 1.65], [.2, 1.1], [.2, 1.55], [1, 2.1]),
  ],
  papillon: [
    rectangle(2, 1, .75, 2.75), semicircle(2, 1, .75, true),
    triangle([2, 1.55], [2, 2.38], [.05, .15]), triangle([2.75, 1.55], [2.75, 2.38], [4.7, .15]),
    triangle([2, 2.45], [2, 3.2], [.5, 4]), triangle([2.75, 2.45], [2.75, 3.2], [4.25, 4]),
  ],
  robot: [
    rectangle(1.55, .2, 1.4, 1.4), rectangle(1.95, 1.6, .6, .35), rectangle(1.2, 1.95, 2.1, 1.8),
    parallelogram([1.2, 2.25], [.35, 2.8], [.35, 3.5], [1.2, 2.95]),
    parallelogram([3.3, 2.25], [4.15, 2.8], [4.15, 3.5], [3.3, 2.95]),
    rectangle(1.4, 3.75, .6, .85), rectangle(2.5, 3.75, .6, .85),
  ],
  tasse: [
    rectangle(1, 1.3, 2, 1.8), rectangle(.6, 3.1, 2.8, .4),
    rectangle(3, 1.45, .75, .35), rectangle(3, 2.3, .75, .35), rectangle(3.75, 1.45, .35, 1.2),
  ],
  trophee: [
    rectangle(1.75, 1, 1.1, 1.2), triangle([1.75, 1], [1.75, 2.2], [.65, 1]),
    triangle([2.85, 1], [2.85, 2.2], [3.95, 1]), rectangle(2.05, 2.2, .5, 1.2), rectangle(1.15, 3.4, 2.3, .55),
  ],
  avion: [
    rectangle(1, 1.25, 3, .85), triangle([4, 1.25], [4, 2.1], [5.1, 1.675]),
    parallelogram([2.05, 1.25], [1.3, .15], [2.3, .15], [3.05, 1.25]),
    parallelogram([2.05, 2.1], [1.3, 3.2], [2.3, 3.2], [3.05, 2.1]),
    triangle([1, 1.25], [1, 2.1], [.1, 1.25]),
  ],
  camion: [
    rectangle(.3, .7, 2.7, 1.65), rectangle(3, 1.3, 1.4, 1.05), triangle([4.4, 1.3], [4.4, 2.35], [5, 2.35]),
    rectangle(.3, 2.35, 4.7, .28), semicircle(.9, 2.63, .9, false), semicircle(3.4, 2.63, .9, false),
  ],
  train: [
    rectangle(.7, 1.45, 3, 1.15), rectangle(2.5, .45, 1.2, 1), rectangle(.9, .83, .62, .62),
    triangle([.7, 1.85], [.7, 2.6], [.05, 2.6]), semicircle(1, 2.6, .95, false), semicircle(2.55, 2.6, .95, false),
  ],
  eolienne: [
    rectangle(2, 1.6, .8, 2.75), rectangle(1.45, 4.35, 1.9, .4), rectangle(2, .8, .8, .8),
    triangle([2, .8], [2.8, .8], [2.2, -.7]), triangle([2, .95], [2, 1.6], [.4, 2.3]),
    triangle([2.8, .95], [2.8, 1.6], [4.5, 2.3]),
  ],
  couronne: [
    rectangle(.7, 2, 3.6, 1), rectangle(.5, 3, 4, .4),
    triangle([.7, 2], [.72, .75], [1.9, 2]), triangle([1.9, 2], [2.5, .25], [3.1, 2]), triangle([3.1, 2], [4.28, .75], [4.3, 2]),
  ],
  chapeau: [
    rectangle(0, 2.6, 4.6, .55), rectangle(1.4, 1.15, 1.8, 1.45), semicircle(1.4, 1.15, 1.8, true),
    triangle([1.4, 1.15], [1.4, 2.6], [.85, 2.6]), triangle([3.2, 1.15], [3.2, 2.6], [3.75, 2.6]),
  ],
}

export const geometryMosaics = Object.values(silhouettes)
