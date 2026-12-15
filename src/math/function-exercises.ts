import { polynomialText } from './algebra'
import { fmt, gcd } from './column-arith'
import { control, numericQuestionModel } from './libre-question-values'
import { int, shuffle, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

export type FunctionRule = { a: number; b: number; square?: true; shift?: number; slopeDenominator?: number }
export type FunctionExercise =
  | { kind: 'image' | 'inverse' | 'graph-image' | 'graph-inverse'; rule: FunctionRule; input: number }
  | { kind: 'square-inverse'; offset: number; target: number }
  | { kind: 'table' | 'draw'; rule: FunctionRule; first: number; fromSlope?: true }
  | { kind: 'classify'; rule: FunctionRule; form: 'graph' | 'formula' | 'table' }
  | { kind: 'slope'; rule: FunctionRule }
  | { kind: 'prices'; rate: number; gap: number; crossing: number }

export const functionExerciseTypes = [
  'fonctions-calculer-images', 'fonctions-chercher-antecedent', 'fonctions-antecedents-carre',
  'fonctions-completer-tableau', 'fonctions-lire-courbe', 'fonctions-tracer-droite', 'fonctions-coefficients-droite',
  'fonctions-comparer-tarifs',
  'fonctions-type',
]

export const functionExerciseVariants = {
  'fonctions-tracer-droite': { tableau: 'Droite avec un tableau', pente: 'Droite avec la pente', parabole: 'Parabole', fraction: 'Droite à pente fractionnaire' },
  'fonctions-coefficients-droite': { classique: 'Pente entière', fraction: 'Pente fractionnaire' },
  'fonctions-type': { melange: 'Supports mélangés', formule: 'À partir de la formule', graphique: 'À partir du graphique', tableau: 'À partir du tableau' },
  'fonctions-graphe-tableau': { temperature: 'Lire et tracer', situation: 'Construire à partir d’une situation', comparaison: 'Construire et comparer deux tarifs' },
  'fonctions-lire-courbe': { melange: 'Images et antécédents', droite: 'Droites', parabole: 'Paraboles', tarifs: 'Lire et comparer deux tarifs' },
  'fonctions-regle': { classique: 'Retrouver la règle', lineaire: 'Boîte noire linéaire', affine: 'Boîte noire affine', carree: 'Boîte noire carrée', puissances: 'Cubes et racines', melange: 'Boîtes noires mélangées' },
} as const

export const functionValue = (rule: FunctionRule, x: number) =>
  rule.a * (rule.square ? (x - (rule.shift ?? 0)) ** 2 : x) / (rule.slopeDenominator ?? 1) + rule.b

export function functionFormula(rule: FunctionRule): string {
  if (rule.square && rule.shift) {
    return polynomialText([
      { coefficient: rule.a, literal: 'x²' },
      { coefficient: -2 * rule.a * rule.shift, literal: 'x' },
      { coefficient: rule.a * rule.shift ** 2 + rule.b, literal: '' },
    ])
  }
  if (rule.slopeDenominator) {
    const slope = functionSlopeText(rule)
    return `(${slope})x${rule.b ? ` ${rule.b < 0 ? '−' : '+'} ${fmt(Math.abs(rule.b))}` : ''}`
  }
  return polynomialText([{ coefficient: rule.a, literal: rule.square ? 'x²' : 'x' }, { coefficient: rule.b, literal: '' }])
}

export function functionSlopeText({ a, slopeDenominator }: FunctionRule): string {
  if (!slopeDenominator) return signedText(a)
  const factor = gcd(Math.abs(a), slopeDenominator)
  return factor === slopeDenominator ? signedText(a / slopeDenominator) : `${signedText(a / factor)}/${slopeDenominator / factor}`
}
export const functionInputs = (first: number) => Array.from({ length: 5 }, (_, i) => first + i)
export const graphLimit = (rule: FunctionRule) => rule.square ? 3 : 4
export const slopePoints = [-2, 1] as const
export const slopeInputs = (rule: FunctionRule) => rule.slopeDenominator ? [0, rule.slopeDenominator] as const : slopePoints

function signedText(value: number): string {
  return fmt(value).replace('-', '−')
}

function substitutions(rule: FunctionRule, x: number): string {
  const atom = x < 0 ? `(${signedText(x)})` : fmt(x)
  const shifted = rule.b === 0 ? '' : ` ${rule.b < 0 ? '−' : '+'} ${fmt(Math.abs(rule.b))}`
  return `${signedText(rule.a)} × ${atom}${rule.square ? '²' : ''}${shifted}`
}

export function graphAntecedents(rule: FunctionRule, input: number): number[] {
  const reflected = 2 * (rule.shift ?? 0) - input
  return rule.square && input !== reflected ? [input, reflected].sort((a, b) => a - b) : [input]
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
        : `Antécédent${rule.square && graphAntecedents(rule, input).length > 1 ? 's' : ''} de ${signedText(target)} : ${inverse}.`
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
    case 'classify': {
      const { rule, form } = exercise
      const description = rule.square ? 'Parabole. La formule contient x².' : rule.a === 0 ? 'Fonction constante. La valeur de f(x) est fixe.'
        : rule.b === 0 ? 'Fonction linéaire. Sa droite passe par l’origine.' : 'Fonction affine non linéaire. Sa droite ne passe pas par l’origine.'
      return { ...item, prompt: `${form === 'formula' ? `f(x) = ${functionFormula(rule)}. ` : ''}Identifiez le type de fonction et justifiez.`, answer: description }
    }
    case 'slope': {
      const { rule } = exercise
      const [x1, x2] = slopeInputs(rule)
      const rise = functionValue(rule, x2) - functionValue(rule, x1)
      return { ...item, answer: `a = ${signedText(rise)} ÷ ${x2 - x1} = ${functionSlopeText(rule)}. b = ${signedText(rule.b)}. f(x) = ${functionFormula(rule)}.` }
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

export function tryGenerateFunctionExercises(type: string, rng: Rng, count: number, difficulty: Difficulty, variant?: string): MathItem[] | undefined {
  const blackBox = type === 'fonctions-regle' && ['lineaire', 'affine', 'carree', 'puissances', 'melange'].includes(variant ?? '')
  if (!blackBox && !functionExerciseTypes.includes(type)) return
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
    const square = variant === 'parabole' || (variant !== 'droite' && allowSquare && advanced && i % 3 !== 0)
    const sign = easy && variant !== 'parabole' && variant !== 'fraction' || rng() < .5 ? 1 : -1
    const shiftedParabola = type === 'fonctions-tracer-droite' && variant === 'parabole' && index % 3 !== 0
    const rule: FunctionRule = {
      a: sign * (square ? shiftedParabola ? int(rng, 1, 2) : 1 : int(rng, 1, graph ? 2 : 5)),
      b: int(rng, easy && variant !== 'parabole' ? 0 : -4, 4),
      ...(square && { square: true }),
      ...(shiftedParabola && { shift: (index % 2 ? 1 : -1) * int(rng, 1, 2) }),
      ...(variant === 'fraction' && { slopeDenominator: int(rng, 3, 4) }),
    }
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
        exercise = { kind: 'draw', rule, first: -2, ...(variant === 'pente' || variant === 'fraction' ? { fromSlope: true } : {}) }
        break
      case 'fonctions-type': {
        const form = variant === 'formule' ? 'formula' : variant === 'graphique' ? 'graph' : variant === 'tableau' ? 'table' : (['formula', 'graph', 'table'] as const)[index % 3]!
        const mode = index % 4
        const shift = int(rng, 1, 4) * sign
        exercise = { kind: 'classify', form, rule: mode === 0 ? { a: 0, b: shift }
          : mode === 1 ? { a: sign * int(rng, 1, 2), b: 0 }
            : mode === 2 ? { a: sign * int(rng, 1, 2), b: shift } : { a: sign, b: shift, square: true } }
        break
      }
      case 'fonctions-regle': {
        const mode = variant === 'lineaire' ? 0 : variant === 'affine' ? 1 + index % 2 : variant === 'carree' ? 3
          : variant === 'puissances' ? 4 + index % 3 : index % 7
        if (mode >= 4) {
          const square = mode === 4, cube = mode === 5, dimension = square ? 2 : 3
          const values = [0, 1, int(rng, 2, 4), int(rng, 5, 7)]
          const pairs = values.map((value, position) => ({ x: cube ? value : value ** dimension,
            y: cube ? value ** dimension : value, hidden: position === 3, hiddenX: position === 2 }))
          return { layout: 'text', functionPairs: pairs,
            prompt: 'La boîte applique une puissance ou une racine. Trouvez la règle et complétez les cases vides.',
            answer: `f(x) = ${square ? '√x' : cube ? 'x³' : '∛x'}. x manquant : ${pairs[2]!.x}. y manquant : ${pairs[3]!.y}.` }
        }
        const boxRule: FunctionRule = mode === 3 ? { a: 1, b: int(rng, 0, 5), square: true }
          : mode === 0 ? { a: rule.a, b: 0 } : mode === 1 ? { a: 1, b: int(rng, 1, 8) * sign } : { a: rule.a, b: int(rng, 1, 7) * sign }
        const xs = mode === 3 ? [0, 1, 2, int(rng, 3, 7)] : [-int(rng, 1, 4), 0, 2, int(rng, 3, 7)]
        const hidden = index % 2 === 0 ? 2 : 3
        const hiddenX = 5 - hidden
        const pairs = xs.map((x, position) => ({ x, y: functionValue(boxRule, x), hidden: position === hidden, hiddenX: position === hiddenX }))
        return { layout: 'text', functionPairs: pairs,
          prompt: mode === 3 ? 'La boîte élève chaque nombre au carré puis ajoute une constante. Trouvez la règle et complétez la case vide.'
            : 'La boîte applique la même règle affine à chaque nombre. Trouvez la règle et complétez la case vide.',
          answer: `f(x) = ${functionFormula(boxRule)}. x manquant : ${signedText(pairs[hiddenX]!.x)}. y manquant : ${signedText(pairs[hidden]!.y)}.` }
      }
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
  const graph = ['graph-image', 'graph-inverse', 'draw', 'slope', 'classify'].includes(kind)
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
