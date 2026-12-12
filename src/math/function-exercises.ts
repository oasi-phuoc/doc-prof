import { polynomialText } from './algebra'
import { fmt } from './column-arith'
import { control, numericQuestionModel } from './libre-question-values'
import { int, shuffle, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

export type FunctionRule = { a: number; b: number; square?: true }
export type FunctionExercise =
  | { kind: 'image' | 'inverse' | 'graph-image' | 'graph-inverse'; rule: FunctionRule; input: number }
  | { kind: 'square-inverse'; offset: number; target: number }
  | { kind: 'table' | 'draw'; rule: FunctionRule; first: number }
  | { kind: 'slope'; rule: FunctionRule }
  | { kind: 'prices'; rate: number; gap: number; crossing: number }

export const functionExerciseTypes = [
  'fonctions-calculer-images', 'fonctions-chercher-antecedent', 'fonctions-antecedents-carre',
  'fonctions-completer-tableau', 'fonctions-lire-courbe', 'fonctions-tracer-droite', 'fonctions-coefficients-droite',
  'fonctions-comparer-tarifs',
]

export const functionValue = (rule: FunctionRule, x: number) => rule.a * (rule.square ? x * x : x) + rule.b
export const functionFormula = (rule: FunctionRule) =>
  polynomialText([{ coefficient: rule.a, literal: rule.square ? 'x²' : 'x' }, { coefficient: rule.b, literal: '' }])
export const functionInputs = (first: number) => Array.from({ length: 5 }, (_, i) => first + i)
export const graphLimit = (rule: FunctionRule) => rule.square ? 3 : 4
export const slopePoints = [-2, 1] as const

function signedText(value: number): string {
  return fmt(value).replace('-', '−')
}

function substitutions(rule: FunctionRule, x: number): string {
  const atom = x < 0 ? `(${signedText(x)})` : fmt(x)
  const shifted = rule.b === 0 ? '' : ` ${rule.b < 0 ? '−' : '+'} ${fmt(Math.abs(rule.b))}`
  return `${signedText(rule.a)} × ${atom}${rule.square ? '²' : ''}${shifted}`
}

export function graphAntecedents(rule: FunctionRule, input: number): number[] {
  return rule.square && input !== 0 ? [-Math.abs(input), Math.abs(input)] : [input]
}

export function functionExerciseItem(exercise: FunctionExercise): MathItem {
  const item = { layout: 'text', functionExercise: exercise } as const
  switch (exercise.kind) {
    case 'image':
    case 'graph-image': {
      const { rule, input } = exercise
      const name = `f(${signedText(input)})`
      return { ...item,
        prompt: exercise.kind === 'image' ? `f(x) = ${functionFormula(rule)}. Calculez ${name}.` : `Lisez ${name} sur le graphique.`,
        answer: `${name} = ${exercise.kind === 'image' ? substitutions(rule, input) + ' = ' : ''}${signedText(functionValue(rule, input))}` }
    }
    case 'inverse':
    case 'graph-inverse': {
      const { rule, input } = exercise
      const target = functionValue(rule, input)
      const inverse = graphAntecedents(rule, input).map(signedText).join(' et ')
      const prompt = exercise.kind === 'inverse'
        ? `f(x) = ${functionFormula(rule)}. Calculez l’antécédent de ${signedText(target)}.`
        : `Lisez sur le graphique tous les antécédents de ${signedText(target)}.`
      const isolated = `${functionFormula({ a: rule.a, b: 0 })} = ${signedText(target - rule.b)}`
      const answer = exercise.kind === 'inverse'
        ? `${functionFormula(rule)} = ${signedText(target)}. ${rule.b ? `On obtient ${isolated}. ` : ''}Donc x = ${signedText(input)}.`
        : `Antécédent${rule.square && input !== 0 ? 's' : ''} de ${signedText(target)} : ${inverse}.`
      return { ...item, prompt, answer }
    }
    case 'square-inverse': {
      const { offset, target } = exercise
      const difference = target - offset
      const root = Math.sqrt(difference)
      const magnitude = Number.isInteger(root) ? fmt(root) : `√${difference}`
      const answer = difference < 0 ? `Aucun. Un carré ne peut pas valoir ${signedText(difference)}.`
        : difference === 0 ? 'Un seul antécédent, 0.' : `Deux antécédents, −${magnitude} et ${magnitude}.`
      return { ...item, prompt: `f(x) = ${functionFormula({ a: 1, b: offset, square: true })}. Trouvez tous les antécédents réels de ${signedText(target)}.`,
        answer: `x² = ${signedText(difference)}. ${answer}` }
    }
    case 'table':
    case 'draw':
      return { ...item, answer: functionInputs(exercise.first).map(x =>
        `f(${signedText(x)}) = ${signedText(functionValue(exercise.rule, x))}`).join(' · ') }
    case 'slope': {
      const { rule } = exercise
      const [x1, x2] = slopePoints
      const rise = functionValue(rule, x2) - functionValue(rule, x1)
      return { ...item, answer: `a = ${signedText(rise)} ÷ ${x2 - x1} = ${signedText(rule.a)}. b = ${signedText(rule.b)}. f(x) = ${functionFormula(rule)}.` }
    }
    case 'prices': {
      const { rate, gap, crossing } = exercise
      const fee = gap * crossing
      const price = (rate + gap) * crossing
      return { ...item,
        prompt: `Tarif A. La location coûte ${rate + gap} CHF par heure. Tarif B. Elle coûte ${rate} CHF par heure, avec ${fee} CHF de frais fixes. Après combien d’heures les tarifs sont-ils égaux ? Quel est alors le prix ?`,
        answer: `${rate + gap}x = ${rate}x + ${fee}. Donc ${gap}x = ${fee}, puis x = ${crossing}. Les deux tarifs coûtent ${price} CHF.` }
    }
  }
}

export function tryGenerateFunctionExercises(type: string, rng: Rng, count: number, difficulty: Difficulty): MathItem[] | undefined {
  if (!functionExerciseTypes.includes(type)) return
  const easy = difficulty === 'facile'
  const advanced = difficulty === 'avance'
  const parity = int(rng, 0, 1)
  const rootPhase = type === 'fonctions-antecedents-carre' ? int(rng, 0, 2) : 0
  const roots = type === 'fonctions-antecedents-carre'
    ? shuffle(rng, Array.from({ length: count }, (_, index) => (index + rootPhase) % 3)) : []
  return Array.from({ length: count }, (_, i) => {
    const index = i + parity
    const graph = type === 'fonctions-lire-courbe' || type === 'fonctions-tracer-droite' || type === 'fonctions-coefficients-droite'
    const allowSquare = type === 'fonctions-lire-courbe' || type === 'fonctions-calculer-images' || type === 'fonctions-completer-tableau'
    const square = allowSquare && advanced && i % 3 !== 0
    const sign = easy || rng() < .5 ? 1 : -1
    const rule: FunctionRule = { a: sign * (square ? 1 : int(rng, 1, graph ? 2 : 5)), b: int(rng, easy ? 0 : -4, 4), ...(square && { square: true }) }
    const input = int(rng, easy ? 0 : graph ? -2 : -6, graph ? 2 : 6)
    let exercise: FunctionExercise
    switch (type) {
      case 'fonctions-calculer-images':
        exercise = { kind: 'image', rule, input }
        break
      case 'fonctions-chercher-antecedent':
        exercise = { kind: 'inverse', rule, input }
        break
      case 'fonctions-antecedents-carre': {
        const offset = int(rng, -5, 5)
        const root = int(rng, 1, 7)
        const variant = roots[i]
        exercise = { kind: 'square-inverse', offset, target: offset + (variant === 0 ? -root : variant === 1 ? 0 : root * root) }
        break
      }
      case 'fonctions-completer-tableau':
        exercise = { kind: 'table', rule, first: easy ? 0 : -2 }
        break
      case 'fonctions-tracer-droite':
        exercise = { kind: 'draw', rule, first: -2 }
        break
      case 'fonctions-lire-courbe':
        exercise = { kind: index % 2 === 0 ? 'graph-image' : 'graph-inverse', rule, input }
        break
      case 'fonctions-coefficients-droite':
        exercise = { kind: 'slope', rule }
        break
      default:
        exercise = { kind: 'prices', rate: int(rng, 2, 9), gap: int(rng, 1, 6), crossing: int(rng, 2, 8) }
    }
    return functionExerciseItem(exercise)
  })
}

export function functionExerciseEditor(item: MathItem) {
  const exercise = item.functionExercise
  if (!exercise) return
  const model = numericQuestionModel(item)
  if (exercise.kind === 'square-inverse') {
    return model([control('Constante', exercise.offset, -20, 20), control('Image recherchée', exercise.target, -20, 100)],
      ([offset, target]) => functionExerciseItem({ ...exercise, offset: offset!, target: target! }))
  }
  if (exercise.kind === 'prices') {
    return model([control('Prix horaire du tarif B', exercise.rate, 1, 99), control('Écart horaire entre les tarifs', exercise.gap, 1, 99),
      control('Durée donnant le même prix', exercise.crossing, 1, 20)],
    ([rate, gap, crossing]) => functionExerciseItem({ ...exercise, rate: rate!, gap: gap!, crossing: crossing! }))
  }
  const { rule, kind } = exercise
  const graph = ['graph-image', 'graph-inverse', 'draw', 'slope'].includes(kind)
  const coefficientBound = graph ? (rule.square ? 1 : 2) : 20
  const inputs = [control(rule.square ? 'Coefficient de x²' : 'Coefficient de x', rule.a, -coefficientBound, coefficientBound),
    control('Constante', rule.b, graph ? -4 : -30, graph ? 4 : 30)]
  if ('input' in exercise) {
    inputs.push(control(kind === 'inverse' || kind === 'graph-inverse' ? 'Antécédent servant au tirage' : 'Valeur de x',
      exercise.input, graph ? -graphLimit(rule) : -20, graph ? graphLimit(rule) : 20))
  }
  if (kind === 'table') inputs.push(control('Première valeur de x', exercise.first, -10, 10))
  return model(inputs, ([a, b, given]) => {
    if (a === 0 && ['inverse', 'graph-inverse', 'slope'].includes(kind)) return 'Choisissez un coefficient différent de zéro.'
    const nextRule = { ...rule, a: a!, b: b! }
    if ('input' in exercise) return functionExerciseItem({ ...exercise, rule: nextRule, input: given! })
    if (kind === 'table') return functionExerciseItem({ ...exercise, rule: nextRule, first: given! })
    return functionExerciseItem({ ...exercise, rule: nextRule })
  })
}
