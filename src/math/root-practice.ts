import { fmt } from './column-arith'
import { POWER_ROOT_BOUNDS } from './power-practice'
import { int, pick, shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'

export const ROOT_CALCULATE = 'puissances-racine'
export const ROOT_COMPLETE = 'racines-completer'
export const ROOT_ESTIMATE = 'racines-estimer'
export const ROOT_SIGNED = 'racines-relatifs'
export const ROOT_COMBINE = 'racines-assembler'
export const ROOT_SIMPLIFY = 'racines-extraire'
export const ROOT_OPERATIONS = 'racines-operations'

export const ROOT_CALCULATE_VARIANTS = {
  carrees: 'Racines carrées entières', decimales: 'Racines de nombres décimaux',
  indices: 'Racines d’indice 4 ou supérieur', melange: 'Calculs mélangés',
} as const
export const ROOT_BOUNDS_VARIANTS = { carrees: 'Racines carrées', indices: 'Racines d’indices supérieurs' } as const

type Template = (rng: Rng) => readonly [prompt: string, answer: string | number]
const decimal = (value: number) => fmt(Number(value.toPrecision(12)))
const indices = { 3: '∛', 4: '∜', 5: '⁵√', 6: '⁶√', 7: '⁷√', 8: '⁸√' } as const
type Index = keyof typeof indices
const root = (value: number | string, index?: Index) => `${index ? indices[index] : '√'}${typeof value === 'number' ? decimal(value) : value}`
const signed = (value: number) => value < 0 ? `−${decimal(-value)}` : decimal(value)
const simplified = (coefficient: number, radicand: number) => {
  if (!coefficient) return '0'
  const absolute = Math.abs(coefficient)
  return `${coefficient < 0 ? '−' : ''}${absolute === 1 ? '' : absolute}${root(radicand)}`
}
const squareFree = (rng: Rng) => pick(rng, [2, 3, 5, 6, 7, 10, 11, 13, 15])
const twoFactors = (rng: Rng) => [int(rng, 2, 9), int(rng, 2, 7)] as const

const decimalTemplates: readonly Template[] = [
  rng => { const n = int(rng, 2, 9); return [`${root(n ** 2 / 100)} =`, decimal(n / 10)] },
  rng => { const n = int(rng, 2, 9); return [`${root(n ** 2 / 10_000)} =`, decimal(n / 100)] },
  rng => { const n = int(rng, 11, 29); return [`${root(n ** 2 / 100)} =`, decimal(n / 10)] },
  rng => { const n = int(rng, 2, 9); return [`${root(n ** 3 / 1000, 3)} =`, decimal(n / 10)] },
]

const indexedTemplates: readonly Template[] = [
  rng => { const n = int(rng, 2, 8); return [`${root(n ** 4, 4)} =`, n] },
  rng => { const index = pick(rng, [5, 6, 7, 8] as const); const n = int(rng, 2, 5); return [`${root(n ** index, index)} =`, n] },
  rng => { const index = pick(rng, [4, 5, 6, 7] as const); const n = 10 * int(rng, 1, 2); return [`${root(n ** index, index)} =`, n] },
]

const indexedBounds: Template = rng => {
  const index = pick(rng, [3, 4, 5] as const)
  const n = int(rng, 2, 8)
  const radicand = n ** index + int(rng, 1, (n + 1) ** index - n ** index - 1)
  return [`□ < ${root(radicand, index)} < □`, `${n} puis ${n + 1}`]
}

const exercises = {
  [ROOT_COMPLETE]: {
    label: 'Compléter une égalité avec une racine', instruction: 'Complétez chaque égalité.',
    templates: [
      rng => { const n = int(rng, 2, 16); return [`√□ = ${n}`, n ** 2] },
      rng => { const n = int(rng, 2, 9); return [`∛□ = ${n}`, n ** 3] },
      rng => { const n = int(rng, 2, 6); return [`∜□ = ${n}`, n ** 4] },
      rng => { const n = int(rng, 2, 9); return [`√□ = ${decimal(n / 10)}`, decimal(n ** 2 / 100)] },
      rng => { const n = int(rng, 2, 9); return [`∛□ = ${decimal(n / 10)}`, decimal(n ** 3 / 1000)] },
      rng => { const n = int(rng, 2, 5), i = int(rng, 3, 8); return [`Quel est l’indice de la racine de ${decimal(n ** i)} qui vaut ${n} ?`, i] },
      rng => { const n = int(rng, 2, 9), k = int(rng, 2, 6); return [`${k} × √□ = ${k * n}`, n ** 2] },
      rng => { const index = pick(rng, [5, 6, 7, 8] as const), n = int(rng, 2, 5); return [`${root('□', index)} = ${n}`, n ** index] },
      rng => { const n = int(rng, 2, 7); return [`∛□ = −${n}`, signed(-(n ** 3))] },
    ],
  },
  [ROOT_ESTIMATE]: {
    label: 'Estimer une racine', instruction: 'Estimez chaque racine à l’entier le plus proche.',
    templates: [
      rng => { const n = int(rng, 2, 15); return [`${root(n ** 2 + int(rng, 1, n))} ≈`, n] },
      rng => { const n = int(rng, 3, 15); return [`${root(n ** 2 - int(rng, 1, n - 1))} ≈`, n] },
      rng => { const n = int(rng, 3, 9), a = n ** 3 + int(rng, 1, 2 * n ** 2); return [`${root(a, 3)} ≈`, Math.round(Math.cbrt(a))] },
      rng => { const n = int(rng, 2, 6), a = n ** 4 - int(rng, 1, n ** 3); return [`${root(a, 4)} ≈`, Math.round(a ** 0.25)] },
      rng => { const n = int(rng, 2, 9), a = n ** 2 + int(rng, 1, 9) / 10; return [`${root(a)} ≈`, n] },
    ],
  },
  [ROOT_SIGNED]: {
    label: 'Calculer avec des nombres relatifs', instruction: 'Calculez dans les nombres réels. Si la racine n’existe pas, indiquez-le.',
    templates: [
      rng => { const n = int(rng, 2, 15); return [`${root(`(−${n ** 2})`)} =`, 'Pas de valeur réelle'] },
      rng => { const n = int(rng, 2, 9); return [`${root(`(−${n ** 3})`, 3)} =`, signed(-n)] },
      rng => { const n = int(rng, 2, 6); return [`${root(`(−${n ** 4})`, 4)} =`, 'Pas de valeur réelle'] },
      rng => { const n = int(rng, 2, 5); return [`${root(`(−${n ** 5})`, 5)} =`, signed(-n)] },
      rng => { const n = int(rng, 2, 15); return [`−${root(n ** 2)} =`, signed(-n)] },
      rng => { const n = int(rng, 2, 12); return [`${root(`((−${n})²)`)} =`, n] },
      rng => { const n = int(rng, 2, 9); return [`−${root(`(−${n ** 3})`, 3)} =`, n] },
      rng => { const [a, b] = twoFactors(rng); return [`${root(a ** 2)} − ${root(b ** 2)} =`, signed(a - b)] },
    ],
  },
  [ROOT_COMBINE]: {
    label: 'Assembler ou décomposer des racines', instruction: 'Utilisez la règle du produit ou du quotient pour calculer.',
    templates: [
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(a * a * n)} × ${root(b * b * n)} =`, a * b * n] },
      rng => { const [a, b] = twoFactors(rng); return [`${root(`(${a ** 2} × ${b ** 2})`)} =`, a * b] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root((a * b) ** 2 * n)} ÷ ${root(b ** 2 * n)} =`, a] },
      rng => { const [a, b] = twoFactors(rng); return [`${root(`(${(a * b) ** 2} ÷ ${b ** 2})`)} =`, a] },
      rng => { const a = int(rng, 2, 7), n = squareFree(rng); return [`${root(a ** 3 * n, 3)} × ${root(n ** 2, 3)} =`, a * n] },
      rng => { const a = int(rng, 2, 7), n = squareFree(rng); return [`${root(a ** 3 * n, 3)} ÷ ${root(n, 3)} =`, a] },
      rng => { const a = int(rng, 2, 7), n = squareFree(rng); return [`${root(a ** 2 * n)} × ${root(n)} ÷ ${n} =`, a] },
    ],
  },
  [ROOT_SIMPLIFY]: {
    label: 'Extraire un facteur carré', instruction: 'Simplifiez au maximum. Donnez la réponse sous la forme a√b.',
    templates: [
      rng => { const a = int(rng, 2, 12), n = squareFree(rng); return [`${root(a ** 2 * n)} =`, simplified(a, n)] },
      rng => { const a = int(rng, 2, 12), n = squareFree(rng); return [`−${root(a ** 2 * n)} =`, simplified(-a, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${b}${root(a ** 2 * n)} =`, simplified(a * b, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(`(${a ** 2} × ${b ** 2 * n})`)} =`, simplified(a * b, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(`(${(a * b) ** 2 * n} ÷ ${b ** 2})`)} =`, simplified(a, n)] },
    ],
  },
  [ROOT_OPERATIONS]: {
    label: 'Effectuer des opérations avec des racines', instruction: 'Calculez et simplifiez au maximum.',
    templates: [
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(a ** 2 * n)} + ${root(b ** 2 * n)} =`, simplified(a + b, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(a ** 2 * n)} − ${root(b ** 2 * n)} =`, simplified(a - b, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${b}${root(a ** 2 * n)} − ${root(b ** 2 * n)} =`, simplified(a * b - b, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(a ** 2 * n)} × ${root(b ** 2 * n)} + ${root(a ** 2)} =`, a * b * n + a] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`(${root(a ** 2 * n)} + ${root(b ** 2 * n)}) × ${root(n)} =`, (a + b) * n] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`(${root(a ** 2 * n)} − ${root(b ** 2 * n)}) ÷ ${root(n)} =`, signed(a - b)] },
      rng => { const [a, b] = twoFactors(rng); return [`${root(a ** 2)} + ${root(b ** 3, 3)} =`, a + b] },
      rng => { const a = int(rng, 2, 9), b = int(rng, 1, a ** 2 - 1); return [`${root(`(${a ** 2 - b} + ${b})`)} =`, a] },
    ],
  },
} satisfies Record<string, { label: string; instruction: string; templates: readonly Template[] }>

export const rootPracticeTypes: ExerciseType[] = Object.entries(exercises).map(([id, { label, instruction }]) => ({
  id, topic: 'racines', label, description: instruction, instruction, visual: 'ligne',
  preferredCount: 6, preferredColumns: 2, supportsNumberRange: false,
}))

export function tryGenerateRootPractice(type: string, count: number, rng: Rng, variant?: string) {
  if (type === POWER_ROOT_BOUNDS && variant === 'indices') return {
    instruction: 'Encadrez chaque racine par deux entiers consécutifs.',
    items: Array.from({ length: count }, (): MathItem => {
      const [prompt, answer] = indexedBounds(rng)
      return { layout: 'inline', prompt: `Encadrez ${prompt.replaceAll('□', '…')}`, answer: String(answer) }
    }),
  }
  const exercise = Object.hasOwn(exercises, type) ? exercises[type as keyof typeof exercises] : undefined
  const exactInteger: Template = random => { const n = int(random, 2, 20); return [`${root(n ** 2)} =`, n] }
  const variants = { decimales: decimalTemplates, indices: indexedTemplates, melange: [exactInteger, ...decimalTemplates, ...indexedTemplates] }
  const alternate = type === ROOT_CALCULATE && variant && Object.hasOwn(variants, variant)
    ? variants[variant as keyof typeof variants] : undefined
  const templates = exercise?.templates ?? alternate
  if (!templates) return undefined

  const order = shuffle(rng, templates)
  const items = Array.from({ length: count }, (_, index): MathItem => {
    const [prompt, answer] = order[index % order.length]!(rng)
    return { layout: 'inline', prompt, answer: typeof answer === 'number' ? signed(answer) : answer }
  })
  return { items, instruction: exercise?.instruction ?? 'Calculez chaque racine.' }
}
