import { buildPage } from './generate'
import { FRACTION_PRIORITIES } from './fraction-priorities'
import { NUMBER_CROSSWORDS } from './number-crosswords'
import { PERCENTAGE_COLLECTION, PERCENTAGE_DISCOUNT, percentageCollectionDetails, percentageProductIndex } from './percentage-practice'
import { PAGE_SEED_STEP } from './rng'
import type { AlgebraGiven, MathItem, PageConfig } from './types'

export function hasNumericWorksheetBank(type: string): boolean {
  return type === NUMBER_CROSSWORDS || type === FRACTION_PRIORITIES || /^(?:racines-|puissances-|priorites-|expressions-|equations-|proportion-|fonctions-|graphiques-)/.test(type)
}

export function worksheetItemNumbers(item: MathItem): number[] {
  const practice = item.worksheetPractice
  if (practice?.power?.kind === 'notation') return [practice.power.base, practice.power.exponent]
  const crossword = item.worksheetPractice?.numberCrossword?.grids[0]
  if (crossword) return crossword.cells.map(cell => cell ?? -1)
  const percentage = item.worksheetPractice?.percentage
  if (percentage?.kind === 'collection') {
    const { count, total } = percentageCollectionDetails(percentage)
    return [count, total - count]
  }
  if (percentage?.kind === 'discount') return [percentage.initial, percentage.rate]
  const chart = item.readingChart
  const visible = [item.prompt, item.a, item.b, item.left, item.right, practice?.powerQuestion?.lines ?? practice,
    item.functionExercise, item.functionPairs, item.graphPractice, item.expressionPractice,
    item.algebraEvaluationTable?.inputs, item.algebraEvaluationTable?.expression,
    chart?.context, chart?.kind === 'lines' ? chart.series.map(({ points }) => points)
      : chart?.kind === 'grouped' ? chart.groups : chart?.kind === 'pie' ? [chart.sectors, chart.total] : chart?.bars,
  ]
  const numbers = (value: unknown): number[] => {
    if (typeof value === 'number') return [value]
    if (typeof value === 'string') return (value.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, digits =>
      ' ' + [...digits].map(digit => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(digit)).join('')).match(/[+−-]?\d+(?:[,.]\d+)?/g) ?? [])
      .map(part => Number(part.replace('−', '-').replace(',', '.')))
    return value && typeof value === 'object' ? Object.values(value).flatMap(numbers) : []
  }
  const values = visible.flatMap(numbers)
  return chart || practice?.powerQuestion ? values : values.sort((a, b) => a - b)
}

type Draw = { items: readonly MathItem[]; givens?: readonly AlgebraGiven[] }

export function hasRenewedNumbers(previous: Draw, next: Draw): boolean {
  if (previous.items.length !== next.items.length) return false
  const signature = ({ items, givens }: Draw) => JSON.stringify([
    givens?.map(({ value }) => value) ?? [],
    items.map(worksheetItemNumbers),
  ])
  return signature(previous) !== signature(next)
}

export function renewedWorksheetSeed(config: PageConfig, seed: number, worksheetSeed: number, candidate: number, previous: Draw): number | undefined {
  const fresh = { ...config, extraBlocks: undefined, contentSeedTwin: undefined, libreItems: undefined, libreInstruction: undefined, a5RightLibre: undefined }
  const previousProducts = new Set(config.exerciseType === PERCENTAGE_DISCOUNT ? previous.items.flatMap(item => {
    const percentage = item.worksheetPractice?.percentage
    return percentage?.kind === 'discount' ? [percentageProductIndex(percentage.product)] : []
  }) : [])
  // A shared drawing or table must stay coherent. Compare entire draws, position by position.
  const numeric = hasNumericWorksheetBank(config.exerciseType) || config.exerciseType === PERCENTAGE_COLLECTION
  const key = (item: MathItem) => {
    const numbers = numeric && worksheetItemNumbers(item)
    if (numbers && numbers.length) return JSON.stringify(numbers)
    const { libreId, libreLocked, hideItemNumber, points, noPoints, ...data } = item
    return JSON.stringify(data)
  }
  const before = previous.items.map(key)
  let best: number | undefined
  let changed = 0
  for (let attempt = 0; attempt < 40; attempt++) {
    const contentSeed = candidate + attempt * PAGE_SEED_STEP
    const draw = buildPage({ ...fresh, contentSeed }, seed, 1, worksheetSeed).blocks[0]
    if (!draw || draw.items.length !== before.length) continue
    if (previousProducts.size && draw.items.some(item => {
      const percentage = item.worksheetPractice?.percentage
      return percentage?.kind === 'discount' && previousProducts.has(percentageProductIndex(percentage.product))
    })) continue
    const score = draw.items.reduce((n, item, index) => {
      if (item.propertyShape && !config.propertyShapes?.[index]) {
        return n + Number(item.propertyShape !== previous.items[index]?.propertyShape)
      }
      const picture = item.pictureMath
      const example = picture?.kind === 'pyramid' && picture.example
      return n + Number(example || key(item) !== before[index])
    }, 0)
    if (score === before.length) return contentSeed
    if (score > changed) {
      best = contentSeed
      changed = score
    }
  }
  // Fixed examples or a restricted number range can leave no full replacement.
  return best
}
