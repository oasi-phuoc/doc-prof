import { evalPrioriteExpression, fillPrioriteTemplate, type PrioriteTemplate } from '@/tpm/priorite'
import { fmt } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import { PRIORITIES_EXERCISE, PRIORITIES_TOPIC } from './power-practice'
import type { ExerciseType, MathItem } from './types'

const calculatePatterns = [
  'a + b × c', '(a + b) × c', 'a − b × c', '(a − b) × c',
  'a × b + c × d', 'a × b − c × d', 'a × (b + c × d)', 'a − b × (c + d)',
  '(a + b) × (c + d)', '(a − b) × (c − d)', 'a − (b − c)', 'a − [b − (c + d)]',
  'a + (b − c) × (d + e)', 'a × [b − (c + d) × e]',
  'a ÷ b × c', 'a ÷ (b × c)', 'a × b ÷ c ÷ d', 'a × b ÷ (c ÷ d)',
  '(a − b) ÷ (c + d)', 'a ÷ (b + c) − d', 'a + b ÷ (c − d)',
  '(a ÷ b + c) × d', 'a − b ÷ (c ÷ d)', '(a ÷ b) × (c ÷ d)',
  '(a + b) ÷ c + (d − e) ÷ f', 'a + b × c^2 − d', 'a^2 − b × (c − d)',
  'a^2 ÷ b − c^3', 'a/b + c^2', 'a/b − c/d × e^2', 'a^2 × (b/c + d/e)',
  'a/b ÷ (c^2 − d)', '(a/b + c) × d^2 − e', 'a^3 − (b/c + d/e)',
] as const

const calculateTemplates: PrioriteTemplate[] = calculatePatterns.map((pattern, index) => ({
  id: `priorites-calcul-${index + 1}`,
  kind: /[/^]/.test(pattern) ? 'frac-pow' : 'ops',
  pattern: pattern.replace(/[a-f]/g, letter => `{${letter}}`),
}))

type Values = Readonly<Record<'a' | 'b' | 'c' | 'd' | 'e', number>>
type Template = (numbers: Values, rng: Rng) => readonly [prompt: string, answer: string]
const replace = (pattern: string, numbers: Values) => pattern.replace(/[a-e]/g, letter => String(numbers[letter as keyof Values]))

export const PRIORITY_CALCULATION_VARIANTS = { melange: 'Calculs mélangés', decimaux: 'Nombres décimaux' } as const
const naturalOrDecimal = { naturels: 'Nombres naturels', decimaux: 'Nombres décimaux' } as const
export const priorityExerciseVariants = {
  'priorites-parentheses-inutiles': naturalOrDecimal,
  'priorites-placer-parentheses': naturalOrDecimal,
  'priorites-un-seul-calcul': naturalOrDecimal,
} as const

const decimalCalculations = [
  (a: number, b: number, c: number) => [`${fmt(a)} + ${fmt(b)} × ${c}`, `${fmt(a)} + ${fmt(b * c)}`, fmt(a + b * c)],
  (a: number, b: number, c: number) => [`(${fmt(a)} + ${fmt(b)}) × ${c}`, `${fmt(a + b)} × ${c}`, fmt((a + b) * c)],
  (a: number, b: number, c: number) => [`${fmt(a * c)} ÷ ${c} − ${fmt(b)}`, `${fmt(a)} − ${fmt(b)}`, fmt(a - b)],
  (a: number, b: number, c: number) => [`${fmt((a + b) * c)} ÷ (${fmt(a)} + ${fmt(b)})`, `${fmt((a + b) * c)} ÷ ${fmt(a + b)}`, fmt(c)],
  (a: number, b: number, c: number) => [`${fmt(a)} − (${fmt(b)} − ${fmt(c / 10)})`, `${fmt(a)} − ${fmt(b - c / 10)}`, fmt(a - b + c / 10)],
  (a: number, b: number, c: number) => [`${fmt(a)} × ${fmt(b)} + ${c}`, `${fmt(a * b)} + ${c}`, fmt(a * b + c)],
]

function decimalItems(count: number, rng: Rng): MathItem[] {
  const order = shuffle(rng, decimalCalculations)
  return Array.from({ length: count }, (_, i) => {
    const a = int(rng, 11, 37) / 10, b = int(rng, 12, 29) / 10, c = int(rng, 2, 8)
    const [expression, step, answer] = order[i % order.length]!(a, b, c)
    return { layout: 'algebra', prompt: `${expression} =`, answer: answer!, development: [expression!, step!, answer!] }
  })
}

function exactDevelopment(steps: string[], expected: number) {
  return steps.filter(step => {
    try {
      return Math.abs(evalPrioriteExpression(step.replaceAll(',', '.')) - expected) < 1e-8
    } catch {
      return false
    }
  })
}

const unnecessary: readonly Template[] = [
  ...[
    ['a + (b × c)', 'a + b × c'], ['(a ÷ b) × c', 'a ÷ b × c'], ['(a − b) − c', 'a − b − c'],
    ['a × (b + (c × d))', 'a × (b + c × d)'], ['(a × b) − (c + d)', 'a × b − (c + d)'],
    ['a ÷ ((b + c))', 'a ÷ (b + c)'], ['(a + b) × (c^2)', '(a + b) × c^2'],
    ['(a + b) + (c − d)', 'a + b + c − d'], ['a − ((b × c) − d)', 'a − (b × c − d)'],
  ].map(([before, after]): Template => numbers => [replace(before!, numbers).replaceAll('^2', '²'), replace(after!, numbers).replaceAll('^2', '²')]),
  ({ a, b, c }) => [`(${a} × ${b}) + (${c} − ${c}) = (${a * b})`, `${a} × ${b} + ${c} − ${c} = ${a * b}`],
]

const parentheses: readonly Template[] = [
  ({ a, b, c }) => [`${a} + ${b} × ${c} = ${(a + b) * c}`, `(${a} + ${b}) × ${c}`],
  ({ a, b, c, d }) => [`${a} × ${b} + ${c} × ${d} = ${a * (b + c) * d}`, `${a} × (${b} + ${c}) × ${d}`],
  ({ a, b, c }) => [`${a} − ${b} − ${c} = ${a - (b - c)}`, `${a} − (${b} − ${c})`],
  ({ a, b, c }) => [`${a * b * c} ÷ ${b} × ${c} = ${a}`, `${a * b * c} ÷ (${b} × ${c})`],
  ({ a, b, c, d }) => [`${a * (b + c)} ÷ ${b} + ${c} − ${d} = ${a - d}`, `${a * (b + c)} ÷ (${b} + ${c}) − ${d}`],
  ({ a, b, c, d }) => [`${a} + ${b} × ${c} − ${d} = ${(a + b) * (c - d)}`, `(${a} + ${b}) × (${c} − ${d})`],
  ({ a, b, c }) => [`${a} + ${b}² − ${c} = ${(a + b) ** 2 - c}`, `(${a} + ${b})² − ${c}`],
  ({ a, b, c, d }) => [`${a} × ${b} − ${c} + ${d} = ${a * (b - (c + d))}`, `${a} × (${b} − (${c} + ${d}))`],
]

const operators: readonly Template[] = [
  ({ a }) => [`${a} · ${a} · ${a} · ${a} = 0`, `(${a} − ${a}) × (${a} + ${a})`],
  ({ a }) => [`${a} · ${a} · ${a} · ${a} = 3`, `(${a} + ${a} + ${a}) ÷ ${a}`],
  ({ a }) => [`${a} · ${a} · ${a} · ${a} = ${a + 1}`, `(${a} × ${a} + ${a}) ÷ ${a}`],
  ({ a, b, c }) => [`${a} · ${b} · ${c} = ${a * b + c}`, `${a} × ${b} + ${c}`],
  ({ a, b, c, d }) => [`${a} · ${b} · ${c} · ${d} = ${(a + b) * (c + d)}`, `(${a} + ${b}) × (${c} + ${d})`],
  ({ a, b, c, d }) => [`${a * b} · ${b} · ${c} · ${d} = ${a * c - d}`, `${a * b} ÷ ${b} × ${c} − ${d}`],
  ({ a, b, c, d }) => [`${a * (b + c)} · ${b} · ${c} · ${d} = ${a + d}`, `${a * (b + c)} ÷ (${b} + ${c}) + ${d}`],
  ({ a, b, c, d }) => [`${a} · ${b} · ${c} · ${d} = ${a * b - c * d}`, `${a} × ${b} − ${c} × ${d}`],
]

const singleCalculation: readonly Template[] = [
  ({ a, b, c, d }) => [`Ajoutez le produit de ${c} et ${d} à la différence entre ${a} et ${b}.`, `${a} − ${b} + ${c} × ${d} = ${a - b + c * d}`],
  ({ a, b, c, d, e }) => [`Multipliez la somme de ${a} et ${b} par la somme de ${c}, ${d} et ${e}.`, `(${a} + ${b}) × (${c} + ${d} + ${e}) = ${(a + b) * (c + d + e)}`],
  ({ a, b, c }) => [`Soustrayez de ${a} le quotient de ${b * c} par ${c}.`, `${a} − ${b * c} ÷ ${c} = ${a - b}`],
  ({ a, b, c, d }) => [`Divisez le produit de ${a} et ${b} par le quotient de ${c * d} par ${d}.`, `${a} × ${b} ÷ (${c * d} ÷ ${d})`],
  ({ a, b, c }) => [`Prenez le carré de la différence entre ${a} et ${b}, puis multipliez par ${c}.`, `(${a} − ${b})² × ${c} = ${(a - b) ** 2 * c}`],
  ({ a, b, c }) => [`${a} + ${b} = ${a + b}, puis ${a + b} × ${c} = ${(a + b) * c}.`, `(${a} + ${b}) × ${c}`],
  ({ a, b, c, d }) => [`${a} × ${b} = ${a * b}, ${c} × ${d} = ${c * d}, puis ${a * b} − ${c * d} = ${a * b - c * d}.`, `${a} × ${b} − ${c} × ${d}`],
  ({ a, b, c, d }) => [`${b * c} ÷ ${c} = ${b}, ${a} + ${b} = ${a + b}, puis ${d} × ${a + b} = ${d * (a + b)}.`, `${d} × (${a} + ${b * c} ÷ ${c})`],
]

const decimalTasks: Readonly<Record<string, readonly Template[]>> = {
  'priorites-parentheses-inutiles': [
    ({ a, b, c }) => [`(${fmt(a / 10)} × ${b}) + ${fmt(c / 10)}`, `${fmt(a / 10)} × ${b} + ${fmt(c / 10)}`],
    ({ a, b, c, d }) => [`${fmt(a / 10)} × ((${fmt(b / 10)} + ${c}) − ${d})`, `${fmt(a / 10)} × (${fmt(b / 10)} + ${c} − ${d})`],
  ],
  'priorites-placer-parentheses': [
    ({ a, b, c }) => [`${fmt(a / 10)} + ${fmt(b / 10)} × ${c} = ${fmt((a + b) * c / 10)}`, `(${fmt(a / 10)} + ${fmt(b / 10)}) × ${c}`],
    ({ a, b, c }) => [`${fmt(a / 10)} − ${fmt(b / 10)} − ${fmt(c / 10)} = ${fmt((a - b + c) / 10)}`, `${fmt(a / 10)} − (${fmt(b / 10)} − ${fmt(c / 10)})`],
    ({ a, b, c }) => [`${fmt(a * (b + c) / 10)} ÷ ${fmt(b / 10)} + ${fmt(c / 10)} = ${a}`, `${fmt(a * (b + c) / 10)} ÷ (${fmt(b / 10)} + ${fmt(c / 10)})`],
  ],
  'priorites-un-seul-calcul': [
    ({ a, b, c }) => [`Multipliez la différence entre ${fmt(a / 10)} et ${fmt(b / 10)} par ${c}.`, `(${fmt(a / 10)} − ${fmt(b / 10)}) × ${c} = ${fmt((a - b) * c / 10)}`],
    ({ a, b, c }) => [`${fmt(a / 10)} × ${b} = ${fmt(a * b / 10)}, puis ${fmt(a * b / 10)} + ${fmt(c / 10)} = ${fmt((a * b + c) / 10)}.`, `${fmt(a / 10)} × ${b} + ${fmt(c / 10)}`],
  ],
}

type Puzzle = (numbers: Values) => { operands: number[]; operators: string; result: number; expression: string }
const puzzles: readonly Puzzle[] = [
  ({ a, b, c }) => ({ operands: [a, b, c], operators: '+ ×', result: a + b * c, expression: `${a} + ${b} × ${c}` }),
  ({ a, b, c }) => ({ operands: [a, b, c], operators: '+ ×', result: (a + b) * c, expression: `(${a} + ${b}) × ${c}` }),
  ({ a, b, c, d }) => ({ operands: [a + b, b, c, d], operators: '− × +', result: a * (c + d), expression: `(${a + b} − ${b}) × (${c} + ${d})` }),
  ({ a, b, c, d }) => ({ operands: [a, b, c, d], operators: '× × −', result: a * b - c * d, expression: `${a} × ${b} − ${c} × ${d}` }),
  ({ a, b, c, d }) => ({ operands: [a * b, b, c, d], operators: '÷ + ×', result: a + c * d, expression: `${a * b} ÷ ${b} + ${c} × ${d}` }),
  ({ a, b, c, d }) => ({ operands: [a * (b + c), b, c, d], operators: '÷ + −', result: a - d, expression: `${a * (b + c)} ÷ (${b} + ${c}) − ${d}` }),
  ({ a, b, c, d }) => ({ operands: [a, b, c, d], operators: '× − +', result: a * (b - c) + d, expression: `${a} × (${b} − ${c}) + ${d}` }),
  ({ a, b, c, d, e }) => ({ operands: [a, b, c, d, e], operators: '+ × − ×', result: (a + b) * c - d * e, expression: `(${a} + ${b}) × ${c} − ${d} × ${e}` }),
]

const equalityTemplates: Template[] = puzzles.map(puzzle => (numbers, rng) => {
  const { operands, operators, result, expression } = puzzle(numbers)
  const signs = shuffle(rng, [...operators.split(' '), '=']).join('  ')
  return [`Nombres : ${shuffle(rng, [...operands, result]).join(' · ')}. Signes : ${signs}.`, `${expression} = ${result}`]
})

const targetTemplates: Template[] = puzzles.map(puzzle => (numbers, rng) => {
  const { operands, result, expression } = puzzle(numbers)
  const target = Math.abs(result)
  const calculation = result < 0 ? `0 − (${expression})` : expression
  const available = result < 0 ? [...operands, 0] : operands
  return [`Cible : ${target}. Nombres proposés : ${shuffle(rng, [...available, int(rng, 4, 20), int(rng, 4, 20)]).join(' · ')}.`, `${calculation} = ${target}`]
})

const exercises = {
  'priorites-parentheses-inutiles': { label: 'Repérer les parenthèses inutiles', instruction: 'Réécrivez chaque expression en supprimant les parenthèses inutiles.', templates: unnecessary },
  'priorites-placer-parentheses': { label: 'Placer des parenthèses', instruction: 'Ajoutez des parenthèses pour rendre l’égalité vraie.', templates: parentheses },
  'priorites-placer-signes': { label: 'Placer des signes opératoires', instruction: 'Gardez les nombres dans cet ordre. Intercalez des signes +, −, × ou ÷ et ajoutez des parenthèses si nécessaire. Une solution suffit.', templates: operators },
  'priorites-un-seul-calcul': { label: 'Écrire en un seul calcul', instruction: 'Écrivez chaque suite d’opérations sous la forme d’une seule expression.', templates: singleCalculation },
  'priorites-egalite': { label: 'Établir une égalité', instruction: 'Réordonnez les nombres et les signes pour écrire une égalité. Utilisez chacun une seule fois et ajoutez des parenthèses si nécessaire.', templates: equalityTemplates },
  'priorites-nombre-cible': { label: 'Atteindre un nombre cible', instruction: 'Écrivez un calcul qui donne la cible. Vous pouvez utiliser +, −, ×, ÷ et des parenthèses. Chaque nombre proposé peut servir une seule fois.', templates: targetTemplates },
} satisfies Record<string, { label: string; instruction: string; templates: readonly Template[] }>

export const priorityPracticeTypes: ExerciseType[] = Object.entries(exercises).map(([id, { label, instruction }]) => ({
  id, topic: PRIORITIES_TOPIC, label, description: instruction, instruction, visual: 'ligne',
  preferredCount: 6, preferredColumns: 2, supportsNumberRange: false,
}))

export function tryGeneratePriorityPractice(type: string, count: number, rng: Rng, customRange: boolean, variant?: string) {
  if (type === PRIORITIES_EXERCISE && !customRange) {
    const instruction = 'Calculez en respectant les priorités. Écrivez les étapes de votre calcul.'
    if (variant === 'decimaux') return { items: decimalItems(count, rng), instruction }
    const order = shuffle(rng, calculateTemplates)
    const items: MathItem[] = []
    for (let index = 0; items.length < count && index < count + order.length; index++) {
      const filled = fillPrioriteTemplate(order[index % order.length]!, rng)
      if (!filled) continue
      const { prompt, answer, development } = filled
      const expected = evalPrioriteExpression(prompt.replace(/\s*=\s*$/, ''))
      items.push({ layout: 'algebra', prompt, answer, development: exactDevelopment(development, expected) })
    }
    return { items, instruction }
  }
  const exercise = Object.hasOwn(exercises, type) ? exercises[type as keyof typeof exercises] : undefined
  if (!exercise) return undefined
  const order = shuffle(rng, variant === 'decimaux' ? decimalTasks[type] ?? exercise.templates : exercise.templates)
  const items = Array.from({ length: count }, (_, index): MathItem => {
    const a = int(rng, 4, 12), b = int(rng, 2, 8), c = int(rng, 3, 9), d = int(rng, 2, 7), e = int(rng, 2, 10)
    const [prompt, answer] = order[index % order.length]!({ a, b, c, d, e }, rng)
    return { layout: 'inline', prompt, answer }
  })
  return { items, instruction: exercise.instruction }
}
