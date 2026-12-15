import { VOCAB_IMAGE_THEMES } from '@/jeux/vocab-images'
import { fmt, gcd } from './column-arith'
import { roundToPlaces } from './difficulty'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

export const PERCENTAGE_GRID = 'proportion-grille'
export const PERCENTAGE_NOTION = 'proportion-notion'
export const PERCENTAGE_COLLECTION = 'proportion-collection'
export const PERCENTAGE_BENCHMARKS = 'proportion-reperes'
export const PERCENTAGE_MISSING = 'proportion-taux-total'
export const PERCENTAGE_DISCOUNT = 'proportion-remises-images'
export const PERCENTAGE_GRID_VARIANTS = { lire: 'Lire la grille', colorier: 'Colorier la grille' } as const
export const PERCENTAGE_NOTION_VARIANTS = { versFraction: 'Du pourcentage à la fraction', versPourcentage: 'De la fraction au pourcentage' } as const
export const PERCENTAGE_MISSING_VARIANTS = { taux: 'Trouver le taux', total: 'Retrouver le total' } as const

const vocabImages = '/lib/images/vocabulaire/'
const originalProducts = [
  { name: 'Sac à dos', image: vocabImages + 'accessoires/sac-a-dos.webp' },
  { name: 'Livre', image: vocabImages + 'ecole-bureau/livre.webp' },
  { name: 'Ballon', image: vocabImages + 'sports/ballon.webp' },
  { name: 'Veste', image: vocabImages + 'vetements/veste.webp' },
] as const

const productThemes = new Set(['accessoires', 'cuisine', 'ecole-bureau', 'electromenager', 'objets', 'outils', 'technologie', 'vetements'])
const productsByLabel = new Map<string, { name: string; image: string }>(
  originalProducts.map(article => [article.name.toLowerCase(), article]),
)
for (const { id, words } of VOCAB_IMAGE_THEMES) {
  if (!productThemes.has(id)) continue
  for (const { label, src } of words) {
    const key = label.toLowerCase()
    if (productsByLabel.has(key)) continue
    productsByLabel.set(key, { name: label[0]!.toUpperCase() + label.slice(1), image: src })
  }
}
export const PERCENTAGE_PRODUCTS = [...productsByLabel.values()]

export function percentageProductIndex(product: number | string): number {
  if (typeof product === 'number') return originalProducts[product] ? product : 0
  return Math.max(0, PERCENTAGE_PRODUCTS.findIndex(({ image }) => image === product))
}

export const PERCENTAGE_FRUITS = {
  redApple: { name: 'Pomme rouge', plural: 'pommes rouges', image: null },
  greenApple: { name: 'Pomme verte', plural: 'pommes vertes', image: null },
  orange: { name: 'Orange', plural: 'oranges', image: 'comprendre-probleme/orange.webp' },
  pear: { name: 'Poire', plural: 'poires', image: 'basket-fruit-2.webp' },
  banana: { name: 'Banane', plural: 'bananes', image: 'basket-fruit-3.webp' },
  strawberry: { name: 'Fraise', plural: 'fraises', image: 'basket-fruit-4.webp' },
  fig: { name: 'Figue', plural: 'figues', image: 'basket-fruit-10.webp' },
  lemon: { name: 'Citron', plural: 'citrons', image: 'basket-fruit-6.webp' },
  kiwi: { name: 'Kiwi', plural: 'kiwis', image: 'basket-fruit-7.webp' },
  cherry: { name: 'Cerise', plural: 'cerises', image: 'basket-fruit-8.webp' },
  plum: { name: 'Prune', plural: 'prunes', image: 'basket-fruit-9.webp' },
} as const

type Fruit = keyof typeof PERCENTAGE_FRUITS
const fruits = Object.keys(PERCENTAGE_FRUITS) as Fruit[]
type FruitCollection = { kind: 'collection' } & (
  { apples: boolean[] } | { fruits: Fruit[]; target: Fruit; other: Fruit }
)

export function percentageCollectionDetails(collection: FruitCollection) {
  const target = 'apples' in collection ? 'redApple' : collection.target
  const other = 'apples' in collection ? 'greenApple' : collection.other
  const contents = 'apples' in collection ? collection.apples.map(isRed => isRed ? target : other) : collection.fruits
  return { target, other, contents, count: contents.filter(fruit => fruit === target).length, total: contents.length }
}

export function percentageFruitCollection(rng: Rng, target: Fruit, other: Fruit, total: number, count: number): FruitCollection {
  const fruits = shuffle(rng, Array.from({ length: total }, (_, index) => index < count ? target : other))
  return { kind: 'collection', fruits, target, other }
}

export type PercentagePractice =
  | { kind: 'grid'; rate: number; color: number; colorIn: boolean }
  | FruitCollection
  | { kind: 'benchmarks'; total: number; rate: number }
  | { kind: 'missing'; missing: keyof typeof PERCENTAGE_MISSING_VARIANTS; total: number; part: number; rate: number }
  | { kind: 'discount'; product: number | string; initial: number; rate: number }

const exercises = {
  [PERCENTAGE_GRID]: { label: 'Pourcentages sur une grille', count: 10, columns: 2 },
  [PERCENTAGE_COLLECTION]: { label: 'Pourcentages dans une collection', count: 4, columns: 2 },
  [PERCENTAGE_BENCHMARKS]: { label: 'Calculer à partir de 10 % et de 1 %', count: 5, columns: 1 },
  [PERCENTAGE_MISSING]: { label: 'Trouver le taux ou le total', count: 8, columns: 2 },
  [PERCENTAGE_DISCOUNT]: { label: 'Remises en images', count: 8, columns: 2 },
} as const

export function isPercentagePractice(type: string): type is keyof typeof exercises {
  return Object.hasOwn(exercises, type)
}

export function percentageNotionInstruction(variant?: string): string {
  return variant === 'versPourcentage' ? 'Écrivez chaque fraction sous forme de pourcentage.'
    : 'Écrivez chaque pourcentage sous forme de fraction.'
}

export function percentagePracticeInstruction(type: keyof typeof exercises, variant?: string): string {
  switch (type) {
    case PERCENTAGE_GRID:
      return variant === 'colorier'
        ? 'La grille entière représente 100 %. Coloriez le pourcentage indiqué.'
        : 'Comptez les cases coloriées sur 100. Écrivez la fraction et le pourcentage.'
    case PERCENTAGE_COLLECTION:
      return 'Pour chaque cadre, comptez les fruits demandés et tous les fruits. Calculez le pourcentage correspondant.'
    case PERCENTAGE_BENCHMARKS:
      return 'Complétez les colonnes 10 % et 1 %. Utilisez ces deux repères pour calculer le pourcentage demandé.'
    case PERCENTAGE_MISSING:
      return variant === 'total'
        ? 'Retrouvez le total. Multipliez la part par 100, puis divisez par le nombre indiqué devant %.'
        : 'Calculez le pourcentage. Divisez la part par le total, puis multipliez par 100.'
    case PERCENTAGE_DISCOUNT:
      return 'Calculez le montant de la remise. Soustrayez-le du prix initial, puis écrivez le nouveau prix.'
  }
}

export const percentagePracticeTypes: ExerciseType[] = Object.entries(exercises).map(([id, { label, count, columns }]) => {
  const instruction = percentagePracticeInstruction(id as keyof typeof exercises)
  return {
    id, topic: 'proportionnalite', label, description: instruction, instruction, visual: 'texte',
    preferredCount: count, preferredColumns: columns, maxCount: 12, supportsNumberRange: false,
  }
})

export const percentageOf = (total: number, rate: number) => roundToPlaces(total * rate / 100, 6)

export function percentageBenchmarks({ total, rate }: Extract<PercentagePractice, { kind: 'benchmarks' }>) {
  return [100, 10, 1, rate].map((percent) => ({ percent, amount: percentageOf(total, percent) }))
}

export function percentageBenchmarkCalculation({ total, rate }: Extract<PercentagePractice, { kind: 'benchmarks' }>): string {
  const tens = Math.floor(rate / 10)
  const ones = rate % 10
  return `${tens} × ${fmt(total / 10)} + ${ones} × ${fmt(total / 100)} = ${fmt(percentageOf(total, rate))}`
}

export function percentageDiscount(initial: number, rate: number) {
  const discount = roundToPlaces(percentageOf(initial, rate), 2)
  return { discount, final: roundToPlaces(initial - discount, 2) }
}

export function percentagePracticeAnswer(exercise: PercentagePractice): string {
  switch (exercise.kind) {
    case 'grid':
      return `${exercise.rate}/100 = ${exercise.rate} %`
    case 'collection': {
      const { count, total, target } = percentageCollectionDetails(exercise)
      const { name, plural } = PERCENTAGE_FRUITS[target]
      return `${count} ${count === 1 ? name.toLowerCase() : plural} sur ${total} · ${fmt(count * 100 / total)} %`
    }
    case 'benchmarks':
      return percentageBenchmarks(exercise).slice(1).map(({ percent, amount }) => `${percent} % → ${fmt(amount)}`).join(' · ')
    case 'missing':
      return exercise.missing === 'total' ? fmt(exercise.total) : `${fmt(exercise.rate)} %`
    case 'discount': {
      const { discount, final } = percentageDiscount(exercise.initial, exercise.rate)
      return `Remise de ${fmt(discount)} CHF · Prix de ${fmt(final)} CHF`
    }
  }
}

const familiarRates = [10, 20, 25, 30, 40, 50, 60, 75] as const
const roundRates = Array.from({ length: 19 }, (_, i) => 5 * (i + 1))
const otherRates = Array.from({ length: 99 }, (_, i) => i + 1).filter(rate => rate % 5 !== 0)
const benchmarkRates = [12, 15, 18, 24, 25, 32, 35, 46, 57, 75] as const

function mixedRates(count: number, rng: Rng): number[] {
  const roundCount = Math.floor(count / 2) + (count % 2 ? int(rng, 0, 1) : 0)
  return shuffle(rng, [
    ...shuffle(rng, roundRates).slice(0, roundCount),
    ...shuffle(rng, otherRates).slice(0, count - roundCount),
  ])
}

export function percentagePracticeItems(type: keyof typeof exercises, count: number, rng: Rng, level: Difficulty, variant?: string): MathItem[] {
  const itemCount = Math.min(count, 12)
  const rates = type === PERCENTAGE_GRID || type === PERCENTAGE_DISCOUNT
    ? mixedRates(itemCount, rng) : shuffle(rng, level === 'facile' ? familiarRates : roundRates)
  const colors = shuffle(rng, [0, 1, 2, 3, 4, 5])
  const products = type === PERCENTAGE_DISCOUNT ? shuffle(rng, PERCENTAGE_PRODUCTS) : []
  const fruitOrder = type === PERCENTAGE_COLLECTION ? shuffle(rng, fruits) : []
  return Array.from({ length: itemCount }, (_, index): MathItem => {
    const rate = rates[index % rates.length]!
    let percentage: PercentagePractice
    switch (type) {
      case PERCENTAGE_GRID:
        percentage = { kind: 'grid', rate, color: colors[index % colors.length]!, colorIn: variant === 'colorier' }
        break
      case PERCENTAGE_COLLECTION: {
        const total = pick(rng, [10, 20, 25])
        const target = fruitOrder[index % fruitOrder.length]!
        const other = target === 'redApple' ? 'greenApple' : target === 'greenApple' ? 'redApple'
          : pick(rng, fruits.filter(fruit => fruit !== target))
        percentage = percentageFruitCollection(rng, target, other, total, int(rng, 1, total - 1))
        break
      }
      case PERCENTAGE_BENCHMARKS:
        percentage = { kind: 'benchmarks', total: int(rng, 2, 9) * (level === 'facile' ? 100 : 25),
          rate: pick(rng, benchmarkRates) }
        break
      case PERCENTAGE_MISSING: {
        const total = 100 / gcd(rate, 100) * int(rng, 2, 15)
        percentage = { kind: 'missing', missing: variant === 'total' ? 'total' : 'taux', rate, total, part: percentageOf(total, rate) }
        break
      }
      case PERCENTAGE_DISCOUNT:
        percentage = { kind: 'discount', product: products[index]!.image, initial: int(rng, 4, 24) * 5, rate }
        break
    }
    return { layout: 'picture-math', worksheetPractice: { percentage }, answer: percentagePracticeAnswer(percentage),
      hideItemNumber: percentage.kind === 'collection' || undefined }
  })
}
