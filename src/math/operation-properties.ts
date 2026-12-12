import { fmt } from './column-arith'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

export const OPERATION_PROPERTIES_TOPIC = 'proprietes-operations'
export const PROPERTY_ARRAYS = 'proprietes-echanger-facteurs'
export const PROPERTY_GROUPING = 'proprietes-regrouper'
export const PROPERTY_SPLIT_GRID = 'proprietes-rectangle-decompose'
export const PROPERTY_DISTRIBUTION = 'proprietes-distribuer-factoriser'
export const PROPERTY_IDENTITIES = 'proprietes-zero-un-inverses'
export const PROPERTY_COMPENSATION = 'proprietes-compenser'
export const PROPERTY_TRUE_FALSE = 'proprietes-vrai-faux'
export const PROPERTY_PROBLEMS = 'proprietes-problemes'

export const PROPERTY_GROUPING_VARIANTS = { somme: 'Addition', produit: 'Multiplication' } as const
export const PROPERTY_GRID_VARIANTS = { somme: 'Réunir deux parties', difference: 'Retirer une partie' } as const
export const PROPERTY_DISTRIBUTION_VARIANTS = {
  somme: 'Développer une somme', difference: 'Développer une différence',
  'facteur-somme': 'Factoriser une somme', 'facteur-difference': 'Factoriser une différence',
} as const
export const PROPERTY_IDENTITIES_VARIANTS = { neutres: 'Calculer avec 0 et 1', inverses: 'Opérations inverses' } as const
export const PROPERTY_COMPENSATION_VARIANTS = { difference: 'Soustraction', quotient: 'Division' } as const

const identityForms = [
  (n: number) => [`${n} + 0 =`, n] as const,
  (n: number) => [`0 + ${n} =`, n] as const,
  (n: number) => [`${n} − 0 =`, n] as const,
  (n: number) => [`${n} − ${n} =`, 0] as const,
  (n: number) => [`${n} × 1 =`, n] as const,
  (n: number) => [`1 × ${n} =`, n] as const,
  (n: number) => [`0 × ${n} =`, 0] as const,
  (n: number) => [`${n} × 0 =`, 0] as const,
  (n: number) => [`${n} ÷ 1 =`, n] as const,
  (n: number) => [`0 ÷ ${n} =`, 0] as const,
  (n: number) => [`${n} ÷ ${n} =`, 1] as const,
]

type Operands = { a: number; b: number; c: number }
type Distribution = Operands & { subtract: boolean }
export type OperationPropertyDiagram =
  | { kind: 'arrays'; rows: number; columns: number }
  | ({ kind: 'split-grid' } & Distribution)

export type OperationPropertyPractice = OperationPropertyDiagram
  | ({ kind: 'group'; multiply: boolean } & Operands)
  | ({ kind: 'distribution'; factorise: boolean; factorOnRight: boolean } & Distribution)
  | { kind: 'identity'; a: number; form: number }
  | { kind: 'inverse'; a: number; b: number; multiply: boolean; reverse: boolean }
  | { kind: 'compensation'; a: number; b: number; shift: number; divide: boolean }
  | { kind: 'judgment'; a: number; b: number; form: number }
  | ({ kind: 'problem'; scenario: 'purchase' | 'seats' | 'boxes' } & Operands)

const definitions = {
  [PROPERTY_ARRAYS]: { label: 'Échanger les facteurs en images', count: 4, columns: 2 },
  [PROPERTY_GROUPING]: { label: 'Regrouper pour calculer de tête', count: 6, columns: 2 },
  [PROPERTY_SPLIT_GRID]: { label: 'Décomposer un rectangle', count: 4, columns: 2 },
  [PROPERTY_DISTRIBUTION]: { label: 'Développer et factoriser', count: 6, columns: 2 },
  [PROPERTY_IDENTITIES]: { label: 'Zéro, un et opérations inverses', count: 8, columns: 2 },
  [PROPERTY_COMPENSATION]: { label: 'Garder le même écart ou le même quotient', count: 6, columns: 2 },
  [PROPERTY_TRUE_FALSE]: { label: 'Vrai ou faux', count: 6, columns: 2 },
  [PROPERTY_PROBLEMS]: { label: 'Choisir une stratégie de calcul', count: 3, columns: 1 },
} as const

export function isOperationPropertyPractice(type: string): type is keyof typeof definitions {
  return Object.hasOwn(definitions, type)
}

export function operationPropertyInstruction(type: keyof typeof definitions, variant?: string): string {
  switch (type) {
    case PROPERTY_ARRAYS:
      return 'Comptez les rangées et les pommes par rangée. Écrivez les deux produits, puis calculez.'
    case PROPERTY_GROUPING:
      return 'Regroupez le premier et le dernier nombre. Calculez d’abord leur résultat, puis terminez le calcul.'
    case PROPERTY_SPLIT_GRID:
      return variant === 'difference'
        ? 'Observez le rectangle entier et la partie barrée. Calculez le nombre de cases restantes de deux façons.'
        : 'Observez les deux parties du rectangle. Calculez le nombre total de cases de deux façons.'
    case PROPERTY_DISTRIBUTION:
      return variant?.startsWith('facteur-')
        ? 'Repérez le facteur commun. Écrivez un seul produit, puis calculez.'
        : 'Multipliez chacun des deux nombres de la parenthèse par le facteur. Complétez, puis calculez.'
    case PROPERTY_IDENTITIES:
      return variant === 'inverses'
        ? 'Complétez chaque égalité. Utilisez l’opération inverse pour retrouver le nombre de départ.'
        : 'Calculez chaque résultat en utilisant les règles de 0 et de 1.'
    case PROPERTY_COMPENSATION:
      return variant === 'quotient'
        ? 'Divisez le dividende et le diviseur par le nombre indiqué. Calculez avec les nombres obtenus.'
        : 'Ajoutez le nombre indiqué aux deux termes. Calculez la différence avec les nombres obtenus.'
    case PROPERTY_TRUE_FALSE:
      return 'Cochez Vrai ou Faux. Justifiez votre choix.'
    case PROPERTY_PROBLEMS:
      return 'Choisissez une propriété pour simplifier le calcul. Montrez votre démarche, puis écrivez une phrase réponse.'
  }
}

export const operationPropertyTypes: ExerciseType[] = Object.entries(definitions).map(([id, { label, count, columns }]) => {
  const instruction = operationPropertyInstruction(id as keyof typeof definitions)
  return { id, topic: OPERATION_PROPERTIES_TOPIC, label, description: instruction, instruction, visual: 'texte',
    preferredCount: count, preferredColumns: columns, maxCount: 12, supportsNumberRange: false }
})

type LinePart = string | { answer: number; label: string }

const slot = (answer: number, label: string): LinePart => ({ answer, label })
const op = (multiply: boolean) => multiply ? '×' : '+'
const base = (multiply: boolean, a: number, b: number) => multiply ? a * b : a + b

export function operationPropertyLines(item: Exclude<OperationPropertyPractice, { kind: 'judgment' | 'problem' }>): LinePart[][] {
  switch (item.kind) {
    case 'arrays': {
      const { rows, columns } = item
      return [[slot(rows, 'Rangées à gauche'), '×', slot(columns, 'Pommes par rangée à gauche'), '=', slot(rows * columns, 'Total à gauche')],
        [slot(columns, 'Rangées à droite'), '×', slot(rows, 'Pommes par rangée à droite'), '=', slot(rows * columns, 'Total à droite')]]
    }
    case 'group': {
      const { a, b, c, multiply } = item
      const first = base(multiply, a, c)
      const symbol = op(multiply)
      return [[`${a} ${symbol} ${b} ${symbol} ${c}`],
        [`= (${a} ${symbol}`, slot(c, 'Nombre à regrouper'), `) ${symbol}`, slot(b, 'Nombre restant')],
        ['=', slot(first, 'Calcul dans la parenthèse'), symbol, String(b), '=', slot(base(multiply, first, b), 'Résultat')]]
    }
    case 'split-grid':
    case 'distribution': {
      const { a, b, c, subtract } = item
      const sign = subtract ? '−' : '+'
      const value = subtract ? b - c : b + c
      const result = a * value
      if (item.kind === 'split-grid') return [
        [`${a} × (${b} ${sign} ${c}) =`, slot(result, 'Résultat à partir du rectangle')],
        [`${a} × ${b} ${sign} ${a} × ${c} =`, slot(a * b, 'Premier produit'), sign, slot(a * c, 'Second produit'), '=', slot(result, 'Résultat')],
      ]
      const writeRight = (factor: string, term: string) => item.factorOnRight ? `${term} × ${factor}` : `${factor} × ${term}`
      if (item.factorise) return [
        [`${writeRight(String(a), String(b))} ${sign} ${writeRight(String(a), String(c))}`],
        ['=', slot(a, 'Facteur commun'), '× (', slot(b, 'Premier terme'), sign, slot(c, 'Second terme'), ')'],
        [`= ${a} ×`, slot(value, 'Calcul dans la parenthèse'), '=', slot(result, 'Résultat')],
      ]
      return [[writeRight(String(a), `(${b} ${sign} ${c})`)],
        ['=', slot(a, 'Facteur du premier produit'), `× ${b} ${sign}`, slot(a, 'Facteur du second produit'), `× ${c}`],
        ['=', slot(a * b, 'Premier produit'), sign, slot(a * c, 'Second produit'), '=', slot(result, 'Résultat')]]
    }
    case 'identity': {
      const [prompt, value] = identityForms[item.form]!(item.a)
      return [[prompt, slot(value, 'Résultat')]]
    }
    case 'inverse': {
      const { a, b, multiply, reverse } = item
      const total = base(multiply, a, b)
      if (reverse) return [[`${total} ${multiply ? '÷' : '−'} ${b} =`, slot(a, 'Résultat')],
        [slot(a, 'Nombre à reprendre'), `${op(multiply)} ${b} = ${total}`]]
      return [[`${a} ${op(multiply)}`, slot(b, multiply ? 'Facteur manquant' : 'Terme manquant'), `= ${total}`],
        [`${total} ${multiply ? '÷' : '−'} ${a} =`, slot(b, 'Résultat de l’opération inverse')]]
    }
    case 'compensation': {
      const { a, b, shift, divide } = item
      return divide
        ? [[`${a * shift} ÷ ${b * shift} `, `(simplifiez par ${shift})`],
          ['=', slot(a, 'Dividende simplifié'), '÷', slot(b, 'Diviseur simplifié'), '=', slot(a / b, 'Quotient')]]
        : [[`${a} − ${b}`, `(ajoutez ${shift} aux deux)`],
          ['=', slot(a + shift, 'Premier terme après ajout'), '−', slot(b + shift, 'Second terme après ajout'), '=', slot(a - b, 'Différence')]]
    }
  }
}

export const PROPERTY_JUDGMENT_FORM_COUNT = 12

export function operationPropertyJudgment({ a, b, form }: Extract<OperationPropertyPractice, { kind: 'judgment' }>) {
  const cases = [
    [`${a} + ${b} = ${b} + ${a}`, true, 'On peut échanger les termes d’une addition.'],
    [`${a} − ${b} = ${b} − ${a}`, false, `${a} − ${b} = ${a - b}, tandis que ${b} − ${a} = −${a - b}.`],
    [`${a} × ${b} = ${b} × ${a}`, true, 'On peut échanger les facteurs d’une multiplication.'],
    [`(${a} − ${b}) − 2 = ${a} − (${b} − 2)`, false, `On obtient ${a - b - 2} à gauche et ${a - b + 2} à droite.`],
    [`(${a} × ${b}) × 2 = ${a} × (${b} × 2)`, true, 'On peut regrouper les facteurs autrement.'],
    [`(${a * b * 2} ÷ ${b}) ÷ 2 = ${a * b * 2} ÷ (${b} ÷ 2)`, false, `On obtient ${a} à gauche et ${4 * a} à droite.`],
    [`${a} × (${b} + 2) = ${a} × ${b} + ${a} × 2`, true, 'Le facteur multiplie les deux termes.'],
    [`${a} × (${b} + 2) = ${a} × ${b} + 2`, false, `Il faut aussi multiplier 2 par ${a}.`],
    [`${a} − ${b} = (${a} + 3) − (${b} + 3)`, true, 'Ajouter 3 aux deux nombres conserve l’écart.'],
    [`${a} ÷ 0 = 0`, false, 'Une division par zéro est impossible.'],
    [`(${2 * a} − ${2 * b}) ÷ 2 = ${2 * a} ÷ 2 − ${2 * b} ÷ 2`, true, 'On peut partager chaque terme par le même diviseur.'],
    [`0 ÷ ${a} = ${a}`, false, `Partager zéro en ${a} parts donne zéro dans chaque part.`],
  ] as const
  const [statement, correct, reason] = cases[form]!
  return { statement, correct, reason }
}

export function operationPropertyProblem({ a, b, c, scenario }: Extract<OperationPropertyPractice, { kind: 'problem' }>) {
  switch (scenario) {
    case 'purchase':
      return { statement: `Mina achète ${a} cahiers à ${b} CHF et ${a} classeurs à ${c} CHF.`,
        question: 'Combien paie-t-elle en tout ?', calculation: `${a} × (${b} + ${c}) = ${a} × ${b + c} = ${a * (b + c)}`,
        answer: `Elle paie ${a * (b + c)} CHF.` }
    case 'seats':
      return { statement: `Une salle compte ${a} rangées de ${b} sièges. Dans chaque rangée, ${c} sièges sont réservés.`,
        question: 'Combien de sièges restent disponibles ?', calculation: `${a} × (${b} − ${c}) = ${a} × ${b - c} = ${a * (b - c)}`,
        answer: `Il reste ${a * (b - c)} sièges disponibles.` }
    case 'boxes':
      return { statement: `Deux classes préparent chacune des cartons de ${a} livres. La première remplit ${b} cartons et la seconde en remplit ${c}.`,
        question: 'Combien de livres les deux classes ont-elles rangés ?', calculation: `(${b} + ${c}) × ${a} = ${b + c} × ${a} = ${a * (b + c)}`,
        answer: `Les deux classes ont rangé ${a * (b + c)} livres.` }
  }
}

export function operationPropertyAnswer(item: OperationPropertyPractice): string {
  if (item.kind === 'problem') {
    const { calculation, answer } = operationPropertyProblem(item)
    return `${calculation}. ${answer}`
  }
  if (item.kind === 'judgment') {
    const { correct, reason } = operationPropertyJudgment(item)
    return `${correct ? 'Vrai' : 'Faux'}. ${reason}`
  }
  return operationPropertyLines(item).map(line => line.map(part => typeof part === 'string' ? part : fmt(part.answer)).join(' ')).join(' · ')
}

const productPairs = [[2, 5], [4, 25], [5, 20], [8, 125], [25, 40]] as const

export function operationPropertyItems(type: keyof typeof definitions, count: number, rng: Rng, level: Difficulty, variant?: string): MathItem[] {
  const easy = level === 'facile'
  const forms = shuffle(rng, Array.from({ length: identityForms.length }, (_, i) => i))
  const judgmentPairs = shuffle(rng, Array.from({ length: PROPERTY_JUDGMENT_FORM_COUNT / 2 }, (_, i) => i))
  const judgments = type === PROPERTY_TRUE_FALSE
    ? shuffle(rng, judgmentPairs.slice(0, Math.ceil(count / 2)).flatMap(index => [2 * index, 2 * index + 1]).slice(0, count))
    : []
  const scenarios = shuffle(rng, ['purchase', 'seats', 'boxes'] as const)
  return Array.from({ length: Math.min(count, 12) }, (_, index) => {
    const a = int(rng, 2, easy ? 6 : 9)
    const b = int(rng, 3, easy ? 8 : 13)
    const c = int(rng, 2, b - 1)
    let practice: OperationPropertyPractice
    switch (type) {
      case PROPERTY_ARRAYS:
        practice = { kind: 'arrays', rows: a, columns: (a + int(rng, 0, 4) - 1) % 6 + 2 }
        if (practice.rows === practice.columns) practice.columns = practice.columns === 7 ? 2 : practice.columns + 1
        break
      case PROPERTY_GROUPING: {
        if (variant === 'produit') {
          const [first, last] = pick(rng, easy ? productPairs.slice(0, 2) : productPairs)
          practice = { kind: 'group', multiply: true, a: first, b, c: last }
        } else {
          const target = easy ? int(rng, 2, 9) * 10 : int(rng, 1, 5) * 100
          const first = int(rng, Math.ceil(target / 4), Math.floor(target * 3 / 4))
          const adjusted = first % 10 === 0 ? first + 1 : first
          practice = { kind: 'group', multiply: false, a: adjusted, b, c: target - adjusted }
        }
        break
      }
      case PROPERTY_SPLIT_GRID: {
        const subtract = variant === 'difference'
        const width = int(rng, subtract ? 5 : 2, subtract ? 12 : 6)
        practice = { kind: 'split-grid', a: Math.min(a, 6), b: width, c: int(rng, 2, subtract ? width - 1 : 6), subtract }
        break
      }
      case PROPERTY_DISTRIBUTION:
        practice = { kind: 'distribution', a, b: b + (easy ? 0 : 10), c, subtract: variant?.endsWith('difference') ?? false,
          factorise: variant?.startsWith('facteur-') ?? false, factorOnRight: !easy && index % 2 === 1 }
        break
      case PROPERTY_IDENTITIES:
        practice = variant === 'inverses'
          ? {
            kind: 'inverse', a: a + (index % 2 ? 0 : b), b, multiply: index % 2 === 1,
            reverse: index % 4 >= 2,
          }
          : { kind: 'identity', a: int(rng, 2, easy ? 40 : 999), form: forms[index % forms.length]! }
        break
      case PROPERTY_COMPENSATION:
        if (variant === 'quotient') {
          practice = { kind: 'compensation', a: a * b, b, shift: pick(rng, easy ? [2, 5, 10] : [4, 5, 10, 25, 100]), divide: true }
        } else {
          const shift = int(rng, 1, 9)
          const second = int(rng, 2, easy ? 8 : 40) * 10 - shift
          practice = { kind: 'compensation', a: second + int(rng, 12, easy ? 70 : 460), b: second, shift, divide: false }
        }
        break
      case PROPERTY_TRUE_FALSE:
        practice = { kind: 'judgment', a: a + b + 2, b: judgments[index] === 5 ? b + b % 2 : b, form: judgments[index]! }
        break
      case PROPERTY_PROBLEMS:
        practice = { kind: 'problem', scenario: scenarios[index % scenarios.length]!, a, b: b + 10, c }
        break
    }
    return { layout: 'picture-math', worksheetPractice: { operationProperty: practice }, answer: operationPropertyAnswer(practice) }
  })
}
