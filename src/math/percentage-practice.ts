import { fmt, gcd } from './column-arith'
import { roundToPlaces } from './difficulty'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

export const PERCENTAGE_GRID = 'proportion-grille'
export const PERCENTAGE_COLLECTION = 'proportion-collection'
export const PERCENTAGE_BENCHMARKS = 'proportion-reperes'
export const PERCENTAGE_MISSING = 'proportion-taux-total'
export const PERCENTAGE_DISCOUNT = 'proportion-remises-images'
export const PERCENTAGE_GRID_VARIANTS = { lire: 'Lire la grille', colorier: 'Colorier la grille' } as const
export const PERCENTAGE_MISSING_VARIANTS = { taux: 'Trouver le taux', total: 'Retrouver le total' } as const

const vocabImages = '/lib/images/vocabulaire/'
export const PERCENTAGE_PRODUCTS = [
  { name: 'Sac à dos', image: vocabImages + 'accessoires/sac-a-dos.webp' },
  { name: 'Livre', image: vocabImages + 'ecole-bureau/livre.webp' },
  { name: 'Ballon', image: vocabImages + 'sports/ballon.webp' },
  { name: 'Veste', image: vocabImages + 'vetements/veste.webp' },
] as const

export type PercentagePractice =
  | { kind: 'grid'; rate: number; color: number; colorIn: boolean }
  | { kind: 'collection'; apples: boolean[] }
  | { kind: 'benchmarks'; total: number; rate: number }
  | { kind: 'missing'; missing: keyof typeof PERCENTAGE_MISSING_VARIANTS; total: number; part: number; rate: number }
  | { kind: 'discount'; product: number; initial: number; rate: number }

const exercises = {
  [PERCENTAGE_GRID]: { label: 'Pourcentages sur une grille', count: 6, columns: 2 },
  [PERCENTAGE_COLLECTION]: { label: 'Pourcentages dans une collection', count: 4, columns: 2 },
  [PERCENTAGE_BENCHMARKS]: { label: 'Calculer à partir de 10 % et de 1 %', count: 4, columns: 1 },
  [PERCENTAGE_MISSING]: { label: 'Trouver le taux ou le total', count: 6, columns: 2 },
  [PERCENTAGE_DISCOUNT]: { label: 'Remises en images', count: 4, columns: 2 },
} as const

export function isPercentagePractice(type: string): type is keyof typeof exercises {
  return Object.hasOwn(exercises, type)
}

export function percentagePracticeInstruction(type: keyof typeof exercises, variant?: string): string {
  switch (type) {
    case PERCENTAGE_GRID:
      return variant === 'colorier'
        ? 'La grille entière représente 100 %. Coloriez le pourcentage indiqué.'
        : 'Comptez les cases coloriées sur 100. Écrivez la fraction et le pourcentage.'
    case PERCENTAGE_COLLECTION:
      return 'Comptez les pommes rouges, puis toutes les pommes. Calculez le pourcentage de pommes rouges.'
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

export function percentageApples(rng: Rng, total: number, red: number): boolean[] {
  return shuffle(rng, Array.from({ length: total }, (_, index) => index < red))
}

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
      const red = exercise.apples.filter(Boolean).length
      const total = exercise.apples.length
      return `${red} pommes rouges sur ${total} · ${fmt(red * 100 / total)} %`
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
const benchmarkRates = [12, 15, 18, 24, 25, 32, 35, 46, 57, 75] as const

export function percentagePracticeItems(type: keyof typeof exercises, count: number, rng: Rng, level: Difficulty, variant?: string): MathItem[] {
  const rates = shuffle(rng, level === 'facile' ? familiarRates
    : Array.from({ length: 19 }, (_, i) => 5 * (i + 1)))
  const colors = shuffle(rng, [0, 1, 2, 3, 4, 5])
  const products = shuffle(rng, PERCENTAGE_PRODUCTS.map((_, index) => index))
  return Array.from({ length: Math.min(count, 12) }, (_, index): MathItem => {
    const rate = rates[index % rates.length]!
    let percentage: PercentagePractice
    switch (type) {
      case PERCENTAGE_GRID:
        percentage = { kind: 'grid', rate, color: colors[index % colors.length]!, colorIn: variant === 'colorier' }
        break
      case PERCENTAGE_COLLECTION: {
        const total = pick(rng, [10, 20, 25])
        const red = int(rng, 1, total - 1)
        percentage = { kind: 'collection', apples: percentageApples(rng, total, red) }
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
        percentage = { kind: 'discount', product: products[index % products.length]!, initial: int(rng, 4, 24) * 5, rate }
        break
    }
    return { layout: 'picture-math', worksheetPractice: { percentage }, answer: percentagePracticeAnswer(percentage) }
  })
}
