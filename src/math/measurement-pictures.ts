import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'
import { drawPetanque, PETANQUE, petanqueBallCount, petanqueItem, type PetanqueBoard } from './petanque'
import { BEACH, beachItem, beachSwimmerCount, drawBeach, type BeachBoard } from './beach'

export const MEASUREMENT_TOPIC = 'grandeurs-mesures'
export const TIME_MEASUREMENT_TOPIC = 'heures-durees'
export const WEIGHT_CLUES_INSTRUCTION = 'Lisez les indices.'
export const measurementTypes = {
  petanque: PETANQUE,
  beach: BEACH,
  liquid: 'grandeurs-recipients',
  paper: 'comparaison-aire-papier',
  dough: 'comparaison-balance-pate',
  paint: 'comparaison-peintures',
  seesaw: 'comparaison-balancoires',
  weights: 'comparaison-masses-formes',
} as const

export const DOUGH_BALANCE_COUNTS = [2, 3, 4, 5, 6] as const
export const doughVariants = {
  lourde: 'La plus lourde', legere: 'La plus légère',
  decroissant: 'De la plus lourde à la plus légère', croissant: 'De la plus légère à la plus lourde',
} as const
export type DoughVariant = keyof typeof doughVariants
export function doughBalanceCount(value?: number) {
  return DOUGH_BALANCE_COUNTS.find(count => count === value) ?? 3
}

type ShapeComparison = { left: string; right: string; heavier: string }
type DoughQuestion = { variant: DoughVariant; comparisons: ShapeComparison[]; choices: string[]; order: string[] }

export type MeasurementPicture =
  | PetanqueBoard
  | { kind: 'petanque'; balls: { color: string; name: string; x: number; y: number; distance: number }[] }
  | BeachBoard
  | { kind: 'beach'; children: { label: string; distance: number; shore: number }[]; order: string[] }
  | { kind: 'liquid'; heights: number[]; order: string[] }
  | { kind: 'paper'; mirror?: boolean; pair?: [number, number] }
  | { kind: 'dough'; groups: { shape: string; weight: number }[][]; question?: never }
  | { kind: 'dough'; question: DoughQuestion; groups?: never }
  | { kind: 'paint'; pictures: number[]; answer: number }
  | { kind: 'seesaw'; names: string[]; pairs: { left: string; right: string; heavier: string }[] }
  | { kind: 'weights'; order: string[]; ascending?: boolean; choices?: string[]; comparisons: { left: string; right: string; heavier: boolean }[] }

export const isSingleMeasurementScene = (type: string) => type === BEACH || type === PETANQUE

export function measurementSceneItem(previous: MathItem | undefined, generated: MathItem, count: number) {
  const saved = previous?.measurement
  const fresh = generated.measurement
  if (fresh?.kind === 'petanque' && 'targetOffset' in fresh) {
    const picture = saved?.kind === 'petanque' && 'targetOffset' in saved ? saved : fresh
    const slots = new Set(picture.slots.map(({ hue }) => hue)).size === picture.slots.length ? picture.slots
      : picture.slots.map((slot, i) => ({ ...slot, hue: fresh.slots[i]!.hue }))
    return petanqueItem({ ...picture, slots, ballCount: petanqueBallCount(count) }, previous)
  }
  if (fresh?.kind === 'beach' && 'swimmers' in fresh) {
    const picture = saved?.kind === 'beach' && 'swimmers' in saved ? saved : fresh
    return beachItem({ ...picture, swimmerCount: beachSwimmerCount(count), shoreRight: picture.shoreRight ?? fresh.shoreRight }, previous)
  }
  return generated
}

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

export const weightShapes = ['disque', 'carré', 'triangle', 'croix', 'cœur']
const rankingShapes = [...weightShapes, 'étoile']
const doughShapes = [...rankingShapes, 'losange']

export function doughQuestionAnswer({ variant, order }: DoughQuestion): string {
  return variant === 'lourde' ? order[0]! : variant === 'legere' ? order.at(-1)! : order.join(' · ')
}

export function resizeDoughQuestion(question: DoughQuestion, count: number): DoughQuestion {
  const size = doughBalanceCount(count) + 1
  const ascending = question.variant === 'croissant'
  const heavyFirst = ascending ? question.order.toReversed() : question.order
  const added = doughShapes.filter(shape => !heavyFirst.includes(shape)).slice(0, Math.max(0, size - heavyFirst.length))
  const shapes = [...heavyFirst, ...added].slice(0, size)
  const comparisons = question.comparisons.filter(({ left, right }) => shapes.includes(left) && shapes.includes(right))
  added.forEach((shape, index) => {
    const heavier = shapes[heavyFirst.length + index - 1]!
    const [left, right] = index % 2 === 0 ? [heavier, shape] : [shape, heavier]
    comparisons.push({ left, right, heavier })
  })
  return { ...question, choices: [...question.choices.filter(shape => shapes.includes(shape)), ...added],
    comparisons, order: ascending ? shapes.toReversed() : shapes }
}

// Les cinq comparaisons consécutives fixent l’ordre. Dix indices supplémentaires
// et deux sens de lecture donnent vingt modèles.
const consecutiveWeights = rankingShapes.slice(1).map((_, i) => [i, i + 1] as const)
const additionalWeights = rankingShapes.flatMap((_, heavy) =>
  rankingShapes.slice(heavy + 2).map((_, index) => [heavy, heavy + 2 + index] as const))
const weightTemplates = [false, true].flatMap(reverse => additionalWeights.map(extra =>
  [...consecutiveWeights, extra].map(([higher, lower], i) => ({ higher, lower, heavier: (i % 2 === 0) !== reverse }))))

export function measurementPictures(type: string, count: number, rng: Rng, variant?: string, balanceCount?: number): MathItem[] | undefined {
  const entry = Object.entries(measurementTypes).find(([, id]) => id === type)
  if (!entry) return
  const kind = entry[0] as keyof typeof measurementTypes
  if (kind === 'petanque') return [drawPetanque(count, rng)]
  if (kind === 'beach') return [drawBeach(count, rng)]
  const templates = kind === 'weights' ? shuffle(rng, weightTemplates) : weightTemplates
  const lightestFirst = kind === 'weights' && rng() < .5
  return Array.from({ length: count }, (_, index) => {
    function item(measurement: MeasurementPicture, answer: string): MathItem {
      return { layout: 'measurement-picture', measurement, answer }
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
      const selected = (variant && Object.hasOwn(doughVariants, variant) ? variant : 'lourde') as DoughVariant
      const shapes = shuffle(rng, doughShapes).slice(0, doughBalanceCount(balanceCount) + 1)
      // Les comparaisons voisines suffisent à déduire un seul ordre pour toutes les formes.
      const comparisons = shuffle(rng, shapes.slice(0, -1).map((heavier, index) => {
        const lighter = shapes[index + 1]!
        const [left, right] = shuffle(rng, [heavier, lighter]) as [string, string]
        return { left, right, heavier }
      }))
      const order = selected === 'croissant' ? shapes.toReversed() : shapes
      const question = { variant: selected, comparisons, choices: shuffle(rng, shapes), order }
      return { ...item({ kind, question }, doughQuestionAnswer(question)), hideItemNumber: true }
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
    const heavyFirst = shuffle(rng, rankingShapes)
    const comparisons = shuffle(rng, templates[index % templates.length]!.map(({ higher, lower, heavier }) => ({
      left: heavyFirst[heavier ? higher : lower]!, right: heavyFirst[heavier ? lower : higher]!, heavier,
    })))
    const ascending = lightestFirst !== (index % 2 === 1)
    const order = ascending ? heavyFirst.toReversed() : heavyFirst
    return item({ kind, order, ascending, choices: shuffle(rng, heavyFirst), comparisons }, order.join(' · '))
  })
}
