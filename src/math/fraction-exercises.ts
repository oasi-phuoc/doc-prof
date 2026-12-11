import { frac, simplify } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const FRACTION_STRIPS = 'fractions-bandes-et-unites'
export const FRACTION_STRIP_VARIANTS = { lire: 'Lire la fraction coloriée', colorier: 'Colorier la fraction proposée' } as const

export function fractionStripInstruction(variant?: string): string {
  return variant === 'colorier'
    ? 'Coloriez la fraction proposée et écrivez le nombre d’unités entières et la fraction restante.'
    : 'Lisez la fraction coloriée et écrivez le nombre d’unités entières et la fraction restante.'
}

export const FRACTION_DENOMINATOR_VARIANTS = {
  aleatoire: 'Aléatoire', meme: 'Mêmes dénominateurs', differents: 'Dénominateurs différents',
} as const

export const FRACTION_OPERATIONS = {
  'fractions-add': '+', 'fractions-sub': '−', 'fractions-mul': '×', 'fractions-div': '÷',
} as const

export function fractionOperation(op: typeof FRACTION_OPERATIONS[keyof typeof FRACTION_OPERATIONS],
  n1: number, d1: number, n2: number, d2: number): MathItem {
  const [numerator, denominator] = op === '×' ? simplify(n1 * n2, d1 * d2)
    : op === '÷' ? simplify(n1 * d2, d1 * n2)
      : simplify(n1 * d2 + (op === '−' ? -1 : 1) * n2 * d1, d1 * d2)
  return { layout: 'inline', prompt: frac(n1, d1) + ' ' + op + ' ' + frac(n2, d2) + ' =',
    answer: denominator === 1 ? String(numerator) : frac(numerator, denominator) }
}

export function fractionOperationItems(op: typeof FRACTION_OPERATIONS[keyof typeof FRACTION_OPERATIONS],
  count: number, rng: Rng, variant?: string): MathItem[] {
  const offset = int(rng, 0, 1)
  const variants = shuffle(rng, Array.from({ length: count }, (_, index) => (index + offset) % 2 === 0))
  return variants.map(different => {
    const d1 = int(rng, 2, 12)
    const useDifferent = variant === 'differents' || (variant !== 'meme' && different)
    const other = useDifferent ? int(rng, 2, 11) : d1
    const d2 = useDifferent && other >= d1 ? other + 1 : other
    const n1 = int(rng, 1, d1 - 1), n2 = int(rng, 1, d2 - 1)
    return op === '−' && n1 * d2 < n2 * d1 ? fractionOperation(op, n2, d2, n1, d1) : fractionOperation(op, n1, d1, n2, d2)
  })
}

export function fractionComparisonItems(count: number, rng: Rng): MathItem[] {
  const categories = shuffle(rng, [0, 1, 2])
  return shuffle(rng, Array.from({ length: count }, (_, index): MathItem => {
    const category = categories[index % 3]!
    const d1 = int(rng, 3, 12)
    const drawn = int(rng, 3, 11)
    const d2 = category === 1 ? d1 : drawn + Number(drawn >= d1)
    const n1 = int(rng, 1, Math.min(d1, d2) - 2)
    const n2 = category === 0 ? n1 : int(rng, n1 + 1, d2 - 1)
    const answer = n1 * d2 === n2 * d1 ? '=' : n1 * d2 < n2 * d1 ? '<' : '>'
    return rng() < .5 ? { layout: 'compare', left: frac(n1, d1), right: frac(n2, d2), answer }
      : { layout: 'compare', left: frac(n2, d2), right: frac(n1, d1), answer: answer === '=' ? '=' : answer === '<' ? '>' : '<' }
  }))
}
