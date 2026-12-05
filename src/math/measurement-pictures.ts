import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const MEASUREMENT_TOPIC = 'grandeurs-mesures'
export const measurementTypes = {
  petanque: 'grandeurs-petanque',
  beach: 'grandeurs-plage',
  liquid: 'grandeurs-recipients',
  paper: 'comparaison-aire-papier',
  dough: 'comparaison-balance-pate',
  paint: 'comparaison-peintures',
  seesaw: 'comparaison-balancoires',
  weights: 'comparaison-masses-formes',
} as const

export type MeasurementPicture =
  | { kind: 'petanque'; balls: { color: string; name: string; x: number; y: number; distance: number }[] }
  | { kind: 'beach'; children: { label: string; distance: number; shore: number }[]; order: string[] }
  | { kind: 'liquid'; heights: number[]; order: string[] }
  | { kind: 'paper'; mirror?: boolean; pair?: [number, number] }
  | { kind: 'dough'; groups: { shape: string; weight: number }[][] }
  | { kind: 'paint'; pictures: number[]; answer: number }
  | { kind: 'seesaw'; names: string[]; pairs: { left: string; right: string; heavier: string }[] }
  | { kind: 'weights'; order: string[]; comparisons: { left: string; right: string; heavier: boolean }[] }

export const volumeLabels = ['A', 'B', 'C', 'D', 'E']
// Les sommets se trouvent sur un quadrillage de 3 × 3. La même géométrie sert au corrigé.
export const paperFigures = [
  [[1,0],[2,0],[3,1],[3,2],[2,3],[1,3],[0,2],[0,1]],
  [[1,0],[3,0],[3,2],[2,3],[1,3],[1,2],[0,2],[0,1]],
  [[0,0],[3,0],[3,2],[2,3],[0,3]],
  [[1,0],[3,0],[3,1],[2,2],[2,3],[0,3],[0,1]],
  [[0,0],[2,0],[3,1],[3,3],[1,3],[1,2],[0,2]],
  [[0,0],[3,0],[3,1],[2,1],[2,3],[0,3]],
  [[1,0],[3,0],[3,3],[0,3],[0,1]],
] as const

export function paperFigureArea(index: number): number {
  const figure = paperFigures[index] ?? paperFigures[0]
  return Math.abs(figure.reduce((area, [x,y], i) => {
    const [nextX, nextY] = figure[(i + 1) % figure.length]!
    return area + x * nextY - nextX * y
  }, 0)) / 2
}

const colors = [['#bd8405', 'jaune'], ['#087baf', 'bleue'], ['#328922', 'verte'], ['#7847ad', 'violette']] as const
export const weightShapes = ['disque', 'carré', 'triangle', 'croix', 'cœur']

export function measurementPictures(type: string, count: number, rng: Rng): MathItem[] | undefined {
  const entry = Object.entries(measurementTypes).find(([, id]) => id === type)
  if (!entry) return
  const kind = entry[0] as keyof typeof measurementTypes
  return Array.from({ length: count }, () => {
    function item(measurement: MeasurementPicture, answer: string): MathItem {
      return { layout: 'measurement-picture', measurement, answer }
    }
    if (kind === 'petanque') {
      const distances = shuffle(rng, [54, 57, 60, 63].map((n) => n + int(rng, 0, 2)))
      const balls = colors.map(([color, name], i) => {
        const angle = [3.37, 3, 2.53, 1.83][i]!
        const distance = distances[i]!
        return { color, name, distance, x: 82 + Math.cos(angle) * distance, y: 17 + Math.sin(angle) * distance }
      })
      return item({ kind, balls }, balls.find(({ distance }) => distance === Math.min(...distances))!.name)
    }
    if (kind === 'beach') {
      const distances = shuffle(rng, [22, 28, 34, 41, 48].map((n) => n + int(rng, 0, 3)))
      const children = distances.map((distance, i) => ({ label: volumeLabels[i]!, distance, shore: [74, 69, 70, 77, 72][i]! }))
      const order = [...children].sort((a, b) => a.distance - b.distance).map(({ label }) => label)
      return item({ kind, children, order }, order.join(' · '))
    }
    if (kind === 'liquid') {
      const heights = shuffle(rng, [22, 40, 62, 84].map((n) => n + int(rng, 0, 8)))
      const order = heights.map((_, i) => i).sort((a, b) => heights[b]! - heights[a]!).map((i) => volumeLabels[i]!)
      return item({ kind, heights, order }, `${order.at(-1)} contient le moins. ${order.join(' · ')}`)
    }
    if (kind === 'paper') {
      const choices = paperFigures.length - 1
      const selection = int(rng, 0, paperFigures.length * choices - 1)
      const left = Math.floor(selection / choices)
      const other = selection % choices
      const right = other >= left ? other + 1 : other
      const a = paperFigureArea(left), b = paperFigureArea(right)
      const result = a === b ? 'Les deux formes utilisent autant de papier.' : `La forme ${a > b ? 'A' : 'B'} utilise le plus de papier.`
      return item({ kind, pair: [left, right] }, `${result} A couvre ${String(a).replace('.', ',')} carreaux. B couvre ${String(b).replace('.', ',')} carreaux.`)
    }
    if (kind === 'dough') {
      const shapes = shuffle(rng, weightShapes)
      const groups = [[{ shape: shapes[0]!, weight: 7 }, { shape: shapes[1]!, weight: 5 }],
        shuffle(rng, [{ shape: shapes[2]!, weight: 8 }, { shape: shapes[3]!, weight: 5 }, { shape: shapes[4]!, weight: 3 }])]
      return item({ kind, groups }, groups.map((group) => [...group].sort((a, b) => b.weight - a.weight)[0]!.shape).join(' ; '))
    }
    if (kind === 'paint') {
      const pictures = shuffle(rng, [0, 1, 2, 3, 4, 5])
      const answer = pictures.indexOf(4) + 1
      return item({ kind, pictures, answer }, String(answer))
    }
    if (kind === 'seesaw') {
      const names = shuffle(rng, ['Joanne', 'Gil', 'Boris', 'Dina', 'Yanis', 'Léa']).slice(0, 3)
      const pairs = shuffle(rng, [[0, 1], [2, 0], [1, 2]] as const).map(([a, b]) =>
        ({ left: names[a]!, right: names[b]!, heavier: names[Math.min(a, b)]! }))
      return item({ kind, names, pairs }, names[0]!)
    }
    const order = shuffle(rng, weightShapes)
    const comparisons = shuffle(rng, order.slice(0, -1).map((shape, i) => i % 2
      ? { left: order[i + 1]!, right: shape, heavier: false } : { left: shape, right: order[i + 1]!, heavier: true }))
    return item({ kind, order, comparisons }, order.join(' · '))
  })
}
