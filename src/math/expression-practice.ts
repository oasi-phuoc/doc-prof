import { polynomialText } from './algebra'
import { control, numericQuestionModel } from './libre-question-values'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

export type ExpressionPractice =
  | { kind: 'bags'; bags: number; counters: number }
  | { kind: 'program'; factor: number; change: number; input: number; additionFirst: boolean }
  | { kind: 'tiles'; groups: [TileGroup, TileGroup] }
  | { kind: 'rectangle'; width: number; height: number; double: boolean }
  | { kind: 'phrase'; factor: number; constant: number; form: 'product' | 'sum' | 'difference' }
  | { kind: 'coefficient'; square: number; linear: number; constant: number; power: 1 | 2 }
  | { kind: 'equivalent'; factor: number; constant: number; correct: boolean }

export type TileGroup = [square: number, linear: number, constant: number]

export const expressionPracticeTypes = [
  'expressions-lire-dessin', 'expressions-traduire', 'expressions-coefficients', 'expressions-programme',
  'expressions-tuiles', 'expressions-rectangle', 'expressions-equivalentes',
]

const poly = (square: number, linear: number, constant: number) =>
  polynomialText([{ coefficient: square, literal: 'x²' }, { coefficient: linear, literal: 'x' }, { coefficient: constant, literal: '' }])

const linearExpression = (a: number, b: number) => poly(0, a, b)

export function expressionPracticeItem(practice: ExpressionPractice): MathItem {
  const item = { layout: 'text', expressionPractice: practice } as const
  switch (practice.kind) {
    case 'bags':
      return { ...item, answer: linearExpression(practice.bags, practice.counters) }
    case 'program': {
      const { factor, change, input, additionFirst } = practice
      const answer = additionFirst ? `${factor}(${linearExpression(1, change)})` : linearExpression(factor, change)
      return { ...item, answer: `${answer}. Pour x = ${input}, le résultat est ${additionFirst ? (input + change) * factor : input * factor + change}.` }
    }
    case 'tiles': {
      const [first, second] = practice.groups
      return { ...item, answer: poly(first[0] + second[0], first[1] + second[1], first[2] + second[2]) }
    }
    case 'rectangle': {
      const { width, height, double } = practice
      return { ...item, answer: poly(double ? 1 : 0, double ? width + height : height, width * height) }
    }
    case 'phrase': {
      const { factor, constant, form } = practice
      const prompt = form === 'product' ? `Ajoutez ${constant} à x, puis multipliez la somme par ${factor}.`
        : `Multipliez x par ${factor}, puis ${form === 'sum' ? `ajoutez ${constant}` : `soustrayez ${constant}`}.`
      return { ...item, prompt, answer: form === 'product' ? `${factor}(x + ${constant})`
        : linearExpression(factor, form === 'sum' ? constant : -constant) }
    }
    case 'coefficient': {
      const { square, linear, constant, power } = practice
      return { ...item, prompt: `Dans ${poly(square, linear, constant)}, quel est le coefficient de ${power === 1 ? 'x' : 'x²'} ?`,
        answer: String(power === 1 ? linear : square).replace('-', '−') }
    }
    case 'equivalent': {
      const { factor, constant, correct } = practice
      const given = linearExpression(factor, correct ? factor * constant : constant)
      const expanded = linearExpression(factor, factor * constant)
      return { ...item, prompt: `Les expressions ${factor}(x + ${constant}) et ${given} sont-elles équivalentes ? Justifiez.`,
        answer: correct ? `Oui. ${factor}(x + ${constant}) = ${expanded}.`
          : `Non. Pour x = 0, la première vaut ${factor * constant} et la seconde vaut ${constant}.` }
    }
  }
}

export function tryGenerateExpressionPractice(type: string, count: number, rng: Rng, difficulty: Difficulty): MathItem[] | undefined {
  if (!expressionPracticeTypes.includes(type)) return
  const easy = difficulty === 'facile'
  const equivalent = type === 'expressions-equivalentes' ? int(rng, 0, 1) : 0
  const comparisons = type === 'expressions-equivalentes'
    ? shuffle(rng, Array.from({ length: count }, (_, index) => (index + equivalent) % 2 === 0)) : []
  return Array.from({ length: count }, (_, index) => {
    const factor = int(rng, 2, easy ? 4 : 7)
    const constant = int(rng, 1, easy ? 5 : 9)
    const signed = (magnitude: number) => rng() < .5 ? magnitude : -magnitude
    let practice: ExpressionPractice
    switch (type) {
      case 'expressions-lire-dessin':
        practice = { kind: 'bags', bags: factor, counters: constant }
        break
      case 'expressions-traduire':
        practice = { kind: 'phrase', factor, constant, form: pick(rng, ['product', 'sum', 'difference']) }
        break
      case 'expressions-coefficients':
        practice = { kind: 'coefficient', square: easy ? 0 : signed(int(rng, 1, 9)),
          linear: easy ? int(rng, 1, 6) : signed(int(rng, 1, 9)), constant: signed(constant), power: easy || index % 2 === 0 ? 1 : 2 }
        break
      case 'expressions-programme':
        practice = { kind: 'program', factor: easy ? factor : signed(factor), change: easy ? constant : signed(constant),
          input: int(rng, easy ? 1 : -6, 6), additionFirst: index % 2 === 1 }
        break
      case 'expressions-tuiles': {
        const squares = difficulty === 'avance'
        practice = { kind: 'tiles', groups: [
          [squares ? signed(int(rng, 1, 3)) : 0, int(rng, 1, 4), int(rng, 1, 4)],
          [squares ? signed(int(rng, 1, 3)) : 0, int(rng, 1, 4) * (easy ? 1 : -1), int(rng, 1, 4) * (easy ? 1 : -1)],
        ] }
        break
      }
      case 'expressions-rectangle':
        practice = { kind: 'rectangle', width: constant, height: factor, double: true }
        break
      default:
        practice = { kind: 'equivalent', factor, constant, correct: comparisons[index]! }
    }
    return expressionPracticeItem(practice)
  })
}

export function expressionPracticeEditor(item: MathItem) {
  const practice = item.expressionPractice
  if (!practice) return
  const model = numericQuestionModel(item)
  const size = (label: string, value: number) => control(label, value, 1, 12)
  const signed = (label: string, value: number, bound = 12) => control(label, value, -bound, bound)
  switch (practice.kind) {
    case 'bags':
      return model([size('Sachets', practice.bags), control('Jetons à côté', practice.counters, 0, 12)],
        ([bags, counters]) => expressionPracticeItem({ ...practice, bags: bags!, counters: counters! }))
    case 'program':
      return model([signed('Multiplicateur', practice.factor), signed('Nombre à ajouter', practice.change), signed('Valeur de x', practice.input)],
        ([factor, change, input]) => expressionPracticeItem({ ...practice, factor: factor!, change: change!, input: input! }))
    case 'tiles':
      return model(practice.groups.flatMap((group, i) => ['x²', 'x', 'unités'].map((name, j) =>
        signed(`Groupe ${i + 1} · ${name}`, group[j]!, 4))),
      ([a, b, c, d, e, f]) => expressionPracticeItem({ ...practice, groups: [[a!, b!, c!], [d!, e!, f!]] }))
    case 'rectangle':
      return model([size('Longueur ajoutée à x', practice.width), size(practice.double ? 'Hauteur ajoutée à x' : 'Hauteur', practice.height)],
        ([width, height]) => expressionPracticeItem({ ...practice, width: width!, height: height! }))
    case 'phrase':
    case 'equivalent':
      return model([control('Multiplicateur', practice.factor, 2, 12), size('Nombre', practice.constant)],
        ([factor, constant]) => expressionPracticeItem({ ...practice, factor: factor!, constant: constant! }))
    case 'coefficient':
      return model([signed('Coefficient de x²', practice.square), signed('Coefficient de x', practice.linear),
        signed('Terme constant', practice.constant)], ([square, linear, constant]) =>
        (practice.power === 2 ? square : linear) === 0 ? 'Gardez un coefficient non nul pour le terme demandé.'
          : expressionPracticeItem({ ...practice, square: square!, linear: linear!, constant: constant! }))
  }
}
