import { fmt } from './column-arith'
import { POWER_ROOT_BOUNDS, ROOTS_TOPIC } from './power-practice'
import type { PowerQuestion } from './power-templates'
import { powerQuestionAnswer } from './power-templates'
import { exponentText } from './rational-calculation'
import { int, pick, shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'

export const ROOT_CALCULATE = 'puissances-racine'
export const ROOT_NOTATION = 'racines-notation'
export const ROOT_COMPARE = 'racines-comparer'
export const ROOT_CALCULATE_COMPLETE = 'racines-calculer-completer'
export const ROOT_COMPLETE = 'racines-completer'
export const ROOT_ESTIMATE = 'racines-estimer'
export const ROOT_SIGNED = 'racines-relatifs'
export const ROOT_COMBINE = 'racines-assembler'
export const ROOT_SIMPLIFY = 'racines-extraire'
export const ROOT_OPERATIONS = 'racines-operations'

export const isRootCardPractice = (type: string) =>
  [ROOT_NOTATION, ROOT_COMPARE, ROOT_COMPLETE, ROOT_CALCULATE_COMPLETE, ROOT_OPERATIONS, ROOT_SIMPLIFY].includes(type)

export const ROOT_NOTATION_VARIANTS = { racine: 'De la puissance à la racine', puissance: 'De la racine à la puissance' } as const
export const ROOT_CALCULATE_VARIANTS = {
  carrees: 'Racines carrées entières', decimales: 'Racines de nombres décimaux',
  indices: 'Racines d’indice 4 ou supérieur', melange: 'Calculs mélangés',
} as const
export const ROOT_BOUNDS_VARIANTS = { carrees: 'Racines carrées', indices: 'Racines d’indices supérieurs' } as const

export const hasThreeRootColumns = (type: string) =>
  [ROOT_CALCULATE, ROOT_COMPARE, ROOT_CALCULATE_COMPLETE, ROOT_SIMPLIFY].includes(type)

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
    label: 'Compléter une racine', instruction: 'Complétez le radicande, l’indice ou le nombre manquant.',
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
    label: 'Simplifier des racines', instruction: 'Extrayez les facteurs carrés et réduisez les racines semblables si nécessaire.',
    templates: [
      rng => { const a = int(rng, 2, 12), n = squareFree(rng); return [`${root(a ** 2 * n)} =`, simplified(a, n)] },
      rng => { const a = int(rng, 2, 12), n = squareFree(rng); return [`−${root(a ** 2 * n)} =`, simplified(-a, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${b}${root(a ** 2 * n)} =`, simplified(a * b, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(`(${a ** 2} × ${b ** 2 * n})`)} =`, simplified(a * b, n)] },
      rng => { const [a, b] = twoFactors(rng), n = squareFree(rng); return [`${root(`(${(a * b) ** 2 * n} ÷ ${b ** 2})`)} =`, simplified(a, n)] },
    ],
  },
  [ROOT_OPERATIONS]: {
    label: 'Effectuer des calculs', instruction: 'Écrivez les étapes du calcul et donnez le résultat exact sous forme simplifiée.',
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

const newExercises = {
  [ROOT_NOTATION]: { label: 'De la puissance à la racine', instruction: 'Réécrivez chaque égalité sous la forme demandée.' },
  [ROOT_COMPARE]: { label: 'Comparer', instruction: 'Comparez les valeurs de chaque paire.' },
  [ROOT_CALCULATE_COMPLETE]: { label: 'Calculer et compléter', instruction: 'Calculez ou complétez chaque égalité dans les nombres réels. Indiquez si une racine réelle n’existe pas.' },
} as const

export const rootPracticeTypes: ExerciseType[] = Object.entries({ ...exercises, ...newExercises }).map(([id, { label, instruction }]) => ({
  id, topic: ROOTS_TOPIC, label, description: instruction, instruction, visual: 'ligne',
  preferredCount: id === ROOT_OPERATIONS ? 4 : id === ROOT_NOTATION ? 8 : hasThreeRootColumns(id) ? 12 : 6,
  preferredColumns: id === ROOT_OPERATIONS ? 1 : hasThreeRootColumns(id) ? 3 : 2,
  maxCount: 12, supportsNumberRange: false,
}))

const exactInteger: Template = rng => {
  const n = int(rng, 2, 20)
  return [`√${n ** 2} =`, n]
}

const exactRoots = [
  exactInteger,
  ...([3, 4, 5, 6] as const).map((index): Template => rng => {
    const value = int(rng, 2, index > 4 ? 4 : 8)
    return [`${root(value ** index, index)} =`, value]
  }),
  ...decimalTemplates,
  ...exercises[ROOT_SIGNED].templates,
]

function formattedRootQuestion(type: string, prompt: string, answer: string | number, index: number): MathItem {
  const field = { answer: typeof answer === 'number' ? signed(answer) : answer, label: type === ROOT_NOTATION ? 'Égalité correspondante' : 'Réponse' }
  const parts = prompt.split('□')
  const lines: PowerQuestion['lines'] = [parts.length === 2 ? [parts[0]!, field, parts[1]!] : [prompt + ' ', field]]
  const powerQuestion = { template: `${type}-${index + 1}`, lines }
  return { layout: 'picture-math', worksheetPractice: { powerQuestion }, answer: powerQuestionAnswer(powerQuestion) }
}

const notationTemplates: readonly ((rng: Rng) => { power: string; radical: string })[] = [
  ...([2, 3, 4, 5, 6, 7, 8] as const).map(index => (rng: Rng) => {
    const value = int(rng, 2, index > 4 ? 4 : 9)
    const radicand = value ** index
    return { power: `${value}${exponentText(index)} = ${radicand}`, radical: `${root(radicand, index === 2 ? undefined : index)} = ${value}` }
  }),
  ...([3, 5] as const).map(index => (rng: Rng) => {
    const value = int(rng, 2, 6)
    const radicand = signed(-(value ** index))
    return { power: `(−${value})${exponentText(index)} = ${radicand}`, radical: `${root(`(${radicand})`, index)} = −${value}` }
  }),
  rng => {
    const value = int(rng, 2, 9) / 10
    return { power: `(${fmt(value)})² = ${fmt(value ** 2)}`, radical: `√${fmt(value ** 2)} = ${fmt(value)}` }
  },
]

type Comparison = { left: string; right: string; order: number }
const comparisonTemplates: readonly ((rng: Rng, position: number) => Comparison)[] = [
  ...([2, 3, 4, 5] as const).map(index => (rng: Rng, position: number) => {
    const a = int(rng, 2, 8), b = a + position % 3 - 1
    const notation = index === 2 ? undefined : index
    return { left: root(a, notation), right: root(b, notation), order: a - b }
  }),
  ...([2, 3, 4] as const).map(index => (rng: Rng, position: number) => {
    const value = int(rng, 2, 6), offset = position % 3 - 1
    return { left: root(value ** index + offset, index === 2 ? undefined : index), right: String(value), order: offset }
  }),
  (rng, position) => {
    const n = int(rng, 2, 6), offset = position % 3 - 1
    return { left: `−√${n ** 2 + offset}`, right: `−${n}`, order: -offset }
  },
  (rng, position) => {
    const n = int(rng, 2, 6), offset = position % 3 - 1
    return { left: root(`(−${n ** 3 + offset})`, 3), right: `−${n}`, order: -offset }
  },
  (rng, position) => {
    const base = int(rng, 2, 4), offset = position % 3 - 1
    return { left: `√${base ** 2 + offset}`, right: `∛${base ** 3}`, order: offset }
  },
  (rng, position) => {
    const n = int(rng, 3, 9), offset = position % 3 - 1
    return { left: `√${fmt((n ** 2 + offset) / 100)}`, right: fmt(n / 10), order: offset }
  },
  (rng, position) => {
    const a = int(rng, 2, 5), b = a + position % 3 - 1
    return { left: `√${a ** 2}`, right: `∜${b ** 4}`, order: a - b }
  },
]

export function tryGenerateRootPractice(type: string, count: number, rng: Rng, variant?: string) {
  if (type === ROOT_NOTATION) {
    const toPower = variant === 'puissance'
    const instruction = toPower ? 'Réécrivez chaque racine sous la forme d’une égalité avec une puissance.'
      : 'Réécrivez chaque puissance sous la forme d’une égalité avec une racine.'
    const order = shuffle(rng, notationTemplates)
    return { instruction, items: Array.from({ length: count }, (_, i) => {
      const { power, radical } = order[i % order.length]!(rng)
      return formattedRootQuestion(type, toPower ? radical + ' →' : power + ' →', toPower ? power : radical, i)
    }) }
  }
  if (type === ROOT_COMPARE) {
    const order = shuffle(rng, comparisonTemplates)
    return { instruction: newExercises[type].instruction, items: Array.from({ length: count }, (_, i): MathItem => {
      const { left, right, order: relation } = order[i % order.length]!(rng, i)
      const reverse = i % 2 === 1
      const comparison = reverse ? -relation : relation
      return { layout: 'compare', left: reverse ? right : left, right: reverse ? left : right,
        answer: comparison < 0 ? '<' : comparison > 0 ? '>' : '=' }
    }) }
  }

  if (type === POWER_ROOT_BOUNDS && variant === 'indices') return {
    instruction: 'Encadrez chaque racine par deux entiers consécutifs.',
    items: Array.from({ length: count }, (): MathItem => {
      const [prompt, answer] = indexedBounds(rng)
      return { layout: 'inline', prompt: `Encadrez ${prompt.replaceAll('□', '…')}`, answer: String(answer) }
    }),
  }
  const exercise = Object.hasOwn(exercises, type) ? exercises[type as keyof typeof exercises] : undefined
  const variants = { decimales: decimalTemplates, indices: indexedTemplates, melange: exactRoots }
  const alternate = type === ROOT_CALCULATE && variant && Object.hasOwn(variants, variant)
    ? variants[variant as keyof typeof variants] : undefined
  const templates = type === ROOT_CALCULATE_COMPLETE ? [...exactRoots, ...exercises[ROOT_COMPLETE].templates]
    : type === ROOT_SIMPLIFY ? [...exercises[ROOT_SIMPLIFY].templates, ...exercises[ROOT_COMBINE].templates]
      : exercise?.templates ?? alternate
  if (!templates) return undefined

  const order = shuffle(rng, templates)
  const items = Array.from({ length: count }, (_, index): MathItem => {
    const [prompt, answer] = order[index % order.length]!(rng)
    if (type === ROOT_COMPLETE || type === ROOT_CALCULATE_COMPLETE || type === ROOT_OPERATIONS || type === ROOT_SIMPLIFY) {
      return formattedRootQuestion(type, prompt, answer, index)
    }
    return { layout: 'inline', prompt, answer: typeof answer === 'number' ? signed(answer) : answer }
  })
  return { items, instruction: type === ROOT_CALCULATE_COMPLETE ? newExercises[type].instruction : exercise?.instruction ?? 'Calculez chaque racine.' }
}
