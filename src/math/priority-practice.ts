import type { NumberRange } from './difficulty'
import { fmt } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import { PRIORITIES_EXERCISE, PRIORITIES_TOPIC } from './power-practice'
import {
  PRIORITY_PLACE_GROUPS, PRIORITY_PLACE_OPERATORS, PRIORITY_REWRITE, PRIORITY_VALUE_MAX, PRIORITY_VALUE_MIN, priorityCalculationItems, priorityPlacementDefaults,
} from './priority-calculation'
import { priorityCalculationVariant } from './priority-calculation-templates'
import type { ExerciseType, MathItem } from './types'

type Values = Readonly<Record<'a' | 'b' | 'c' | 'd' | 'e', number>>
type Template = (numbers: Values, rng: Rng) => readonly [prompt: string, answer: string]

const calculationInstruction = 'Calculez en respectant les priorités. Écrivez les étapes de votre calcul.'
const rewriteInstruction = 'Barrez les signes de groupement inutiles. Réécrivez l’expression sans la calculer.'
const placeGroupInstructions = {
  parentheses: 'Placez les parenthèses pour rendre l’égalité vraie.',
  crochets: 'Placez les parenthèses et les crochets pour rendre l’égalité vraie.',
  accolades: 'Placez les parenthèses, les crochets et les accolades pour rendre l’égalité vraie.',
}
const placeOperatorInstruction = 'Placez les signes +, −, × ou ÷ dans les cases. Ajoutez des signes de groupement si nécessaire.'

function practiceType(id: string, label: string, instruction: string, range = false): ExerciseType {
  return { id, topic: PRIORITIES_TOPIC, label, description: instruction, instruction, visual: 'ligne',
    preferredCount: 6, preferredColumns: 1, ...(range ? {} : { supportsNumberRange: false }) }
}

export const priorityPracticeTypes = [
  { ...practiceType(PRIORITY_REWRITE, 'Repérer les parenthèses inutiles', rewriteInstruction, true), maxCount: 100 },
  { ...practiceType(PRIORITY_PLACE_GROUPS, 'Placer des parenthèses', placeGroupInstructions.parentheses, true),
    preferredCount: priorityPlacementDefaults().count, preferredColumns: priorityPlacementDefaults().columns },
  { ...practiceType(PRIORITY_PLACE_OPERATORS, 'Placer des signes opératoires', placeOperatorInstruction), preferredCount: 12, preferredColumns: 2 },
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
  'priorites-un-seul-calcul': { label: 'Écrire en un seul calcul', instruction: 'Écrivez chaque suite d’opérations sous la forme d’une seule expression.', templates: singleCalculation },
  'priorites-egalite': { label: 'Établir une égalité', instruction: 'Réordonnez les nombres et les signes pour écrire une égalité. Utilisez chacun une seule fois et ajoutez des parenthèses si nécessaire.', templates: equalityTemplates },
  'priorites-nombre-cible': { label: 'Atteindre un nombre cible', instruction: 'Écrivez un calcul qui donne la cible. Vous pouvez utiliser +, −, ×, ÷ et des parenthèses. Chaque nombre proposé peut servir une seule fois.', templates: targetTemplates },
} satisfies Record<string, { label: string; instruction: string; templates: readonly Template[] }>

export const archivedPriorityPracticeTypes = Object.entries(exercises).map(([id, { label, instruction }]): ExerciseType => ({
  id, topic: PRIORITIES_TOPIC, label, description: instruction, instruction, visual: 'ligne',
  preferredCount: 6, preferredColumns: 2, supportsNumberRange: false,
}))

export function tryGeneratePriorityPractice(type: string, count: number, rng: Rng, variant?: string,
  range: NumberRange = { min: PRIORITY_VALUE_MIN, max: PRIORITY_VALUE_MAX, decimals: false }) {
  if (type === PRIORITIES_EXERCISE) {
    return { items: priorityCalculationItems('calculate', count, rng, range, variant), instruction: calculationInstruction }
  }
  if (type === PRIORITY_REWRITE) {
    return { items: priorityCalculationItems('rewrite', count, rng, range, variant), instruction: rewriteInstruction }
  }
  if (type === PRIORITY_PLACE_GROUPS) {
    return { items: priorityCalculationItems('place-groups', count, rng, range, variant),
      instruction: placeGroupInstructions[priorityCalculationVariant(variant)] }
  }
  const placeOperators = type === PRIORITY_PLACE_OPERATORS
  const exercise = Object.hasOwn(exercises, type) ? exercises[type as keyof typeof exercises] : undefined
  if (!placeOperators && !exercise) return undefined
  const order = shuffle(rng, placeOperators ? operators : (variant === 'decimaux' ? decimalTasks[type] : undefined) ?? exercise!.templates)
  const items = Array.from({ length: count }, (_, index): MathItem => {
    const a = int(rng, 4, 12), b = int(rng, 2, 8), c = int(rng, 3, 9), d = int(rng, 2, 7), e = int(rng, 2, 10)
    const [prompt, answer] = order[index % order.length]!({ a, b, c, d, e }, rng)
    return { layout: 'inline', prompt, answer, ...(placeOperators && { priorityResponse: 'insert-operators' }) }
  })
  return { items, instruction: placeOperators ? placeOperatorInstruction : exercise!.instruction }
}
