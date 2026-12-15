import { polynomialText } from './algebra'
import { fmt, gcd } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import type { ExerciseType, MathItem } from './types'

const TABLE = 'expressions-tableaux'
const SITUATIONS = 'expressions-situations'

export const algebraWorksheetTypes: ExerciseType[] = [{
  id: TABLE, topic: 'expressions', label: 'Calculer des valeurs dans un tableau', visual: 'texte',
  description: 'Remplacer plusieurs fois x dans la même expression.',
  instruction: 'Remplacez x par chacune des valeurs du tableau, puis calculez.',
  preferredCount: 3, preferredColumns: 1, supportsNumberRange: false,
}, {
  id: SITUATIONS, topic: 'expressions', label: 'Exprimer une situation avec une lettre', visual: 'texte',
  description: 'Écrire un périmètre, un prix ou une quantité avec x.',
  instruction: 'Écrivez une expression avec x, puis réduisez-la si possible.',
  preferredCount: 4, preferredColumns: 2, supportsNumberRange: false,
}]

const classical = { classique: 'Exercices classiques' }
export const algebraWorksheetVariants = {
  'expressions-substituer': { ...classical, relatifs: 'Nombres relatifs', decimaux: 'Valeurs décimales', fractions: 'Fractions', priorites: 'Parenthèses et puissances' },
  'expressions-coefficients': { ...classical, monomes: 'Coefficient, partie littérale et degré', semblables: 'Regrouper les monômes semblables' },
  'expressions-equivalentes': { ...classical, associer: 'Associer à la forme réduite', corriger: 'Vérifier et corriger les calculs' },
  'expressions-traduire': { ...classical, traductions: 'Traduire dans les deux sens' },
  'expressions-reduire': { ...classical, sommes: 'Additions et soustractions', quotients: 'Multiplications et divisions', priorites: 'Opérations mélangées', racines: 'Calculs avec des racines' },
  'expressions-developper': { ...classical, distributivite: 'Distributivité', double: 'Double distributivité', revisions: 'Révisions mélangées' },
  'expressions-identites': { ...classical, cubes: 'Identités du troisième degré', revisions: 'Deuxième et troisième degrés' },
  'expressions-factoriser': { ...classical, parentheses: 'Facteur commun entre parenthèses', regroupement: 'Regroupement', identites: 'Identités remarquables', trinomes: 'Trinômes du deuxième degré', revisions: 'Révisions mélangées' },
} as const

type Numbers = { a: number; b: number; c: number; d: number; x: number }
type Template = (values: Numbers) => readonly [prompt: string, answer: string | number]

const polynomial = (...coefficients: number[]) => polynomialText(coefficients.map((coefficient, i) => ({
  coefficient, literal: ['x³', 'x²', 'x', ''].slice(-coefficients.length)[i]!,
})))
const fraction = (numerator: number, denominator: number) => {
  const divisor = gcd(Math.abs(numerator), denominator)
  return denominator === divisor ? String(numerator / divisor) : `${numerator / divisor}/${denominator / divisor}`
}
const compound = (numerator: string, denominator: number) => `(${numerator})/(${denominator})`

const relatives: readonly Template[] = [
  ({ a, b, x }) => [`${polynomial(a, b)}   (x = ${-x})`, -a * x + b],
  ({ a, b, x }) => [`${polynomial(-a, -b)}   (x = ${-x})`, a * x - b],
  ({ a, b, c, x }) => [`${polynomial(a, -b, -c)}   (x = ${-x})`, a * x ** 2 + b * x - c],
  ({ a, b, x }) => [`${a} − ${b}(x − ${a})   (x = ${-x})`, a + b * (x + a)],
]

const substitutions: readonly Template[] = [
  ({ a, b, x }) => [`${a}(x − ${b})²   (x = ${x})`, a * (x - b) ** 2],
  ({ a, b, c, x }) => [`(${polynomial(a, -b)})(${polynomial(1, c)})   (x = ${x})`, (a * x - b) * (x + c)],
  ({ a, b, x }) => [`${a} − (x + ${b})³   (x = ${-x})`, a - (b - x) ** 3],
  ({ a, b, c, x }) => [`${a}x² − (${b}x − ${c})   (x = ${-x})`, a * x ** 2 + b * x + c],
  ({ a, b, c, x }) => [`√${a ** 2} × x² − ${b}(${c} − x)   (x = ${x})`, a * x ** 2 - b * (c - x)],
]

const sums: readonly Template[] = [
  ({ a, b, c, d }) => [`${a}x² + ${b}x − ${c}x² + ${d}x`, polynomial(a - c, b + d, 0)],
  ({ a, b, c, d }) => [`${a}x + ${b} − (${c}x − ${d})`, polynomial(a - c, b + d)],
  ({ a, b, c, d }) => [`−(${a}x² − ${b}x + ${c}) + ${d}x`, polynomial(-a, b + d, -c)],
  ({ a, b, c, d }) => [`${a}xy + ${b}x² − ${c}xy + ${d}x²`, polynomialText([{ coefficient: a - c, literal: 'xy' }, { coefficient: b + d, literal: 'x²' }])],
  ({ a, b, c, d }) => [`${a}x³ − [${b}x³ − (${c}x + ${d})]`, polynomial(a - b, 0, c, d)],
]

const quotients: readonly Template[] = [
  ({ a, b }) => [`(${a * b}x³) ÷ (${b}x), x ≠ 0`, polynomial(a, 0, 0)],
  ({ a, b }) => [`${compound(`${a * b}x³`, b)} × x`, `${a}x⁴`],
  ({ a, b }) => [`(${a}x²y) × (−${b}xy²)`, `−${a * b}x³y³`],
  ({ a, b }) => [`(${a}x²)² ÷ (${b}x), x ≠ 0`, `(${fraction(a ** 2, b)})x³`],
  ({ a, b }) => [`(${a * b}x²y) ÷ (${b}x²), x ≠ 0`, `${a}y`],
]

const distribution: readonly Template[] = [
  ({ a, b, c }) => [`${a}x(${polynomial(b, -c)})`, polynomial(a * b, -a * c, 0)],
  ({ a, b, c, d }) => [`−${a}(${polynomial(b, -c, d)})`, polynomial(-a * b, a * c, -a * d)],
  ({ a, b, c, d }) => [`${a}(${polynomial(b, c)}) − ${d}x`, polynomial(a * b - d, a * c)],
  ({ a, b, c, d }) => [`${a}(${polynomial(b, c)}) − ${a}(${polynomial(d, -c)})`, polynomial(a * (b - d), 2 * a * c)],
  ({ a, b, c }) => [`${compound(`${a * b}x + ${a * c}`, a)}`, polynomial(b, c)],
]

const doubleDistribution: readonly Template[] = [
  ({ a, b, c, d }) => [`(${polynomial(a, b)})(${polynomial(c, -d)})`, polynomial(a * c, b * c - a * d, -b * d)],
  ({ a, b, c, d }) => [`−(${polynomial(a, -b)})(${polynomial(c, -d)})`, polynomial(-a * c, a * d + b * c, -b * d)],
  ({ a, b, c, d }) => [`(${polynomial(a, b, 0)})(${polynomial(c, d)})`, polynomial(a * c, a * d + b * c, b * d, 0)],
  ({ a, b, c, d }) => [`(${polynomial(a, b)})(${polynomial(c, d)}) − ${a * c}x²`, polynomial(a * d + b * c, b * d)],
]

const cubes: readonly Template[] = [
  ({ a, b }) => [`(${polynomial(a, b)})³`, polynomial(a ** 3, 3 * a * a * b, 3 * a * b * b, b ** 3)],
  ({ a, b }) => [`(${polynomial(a, -b)})³`, polynomial(a ** 3, -3 * a * a * b, 3 * a * b * b, -(b ** 3))],
  ({ a, b }) => [`(${polynomial(a, b)})(${polynomial(a * a, -a * b, b * b)})`, polynomial(a ** 3, 0, 0, b ** 3)],
  ({ a, b }) => [`(${polynomial(a, -b)})(${polynomial(a * a, a * b, b * b)})`, polynomial(a ** 3, 0, 0, -(b ** 3))],
]

const factorParentheses: readonly Template[] = [
  ({ a, b, c }) => [`${a}x(x + ${b}) + ${c}(x + ${b})`, `(x + ${b})(${polynomial(a, c)})`],
  ({ a, b, c }) => [`${a}x(x − ${b}) − ${c}(x − ${b})`, `(x − ${b})(${polynomial(a, -c)})`],
  ({ a, b }) => [`(x + ${a})² − ${b}(x + ${a})`, `(x + ${a})(x ${a >= b ? '+' : '−'} ${Math.abs(a - b)})`.replace(' + 0)', ')')],
  ({ a, b, c }) => [`${a}(x − ${b}) + ${c}x(${b} − x)`, `(x − ${b})(${polynomial(-c, a)})`],
]

const factorGrouping: readonly Template[] = [
  ({ a, b, c }) => [`${a}x² + ${a * b}x + ${c}x + ${b * c}`, `(${polynomial(a, c)})(x + ${b})`],
  ({ a, b, c }) => [`${a}xy − ${a * b}x + ${c}y − ${b * c}`, `(${polynomial(a, c)})(y − ${b})`],
  ({ a, b, c }) => [`${a}x³ − ${a * b}x² + ${c}x − ${b * c}`, `(${polynomial(a, 0, c)})(x − ${b})`],
]

const factorIdentities: readonly Template[] = [
  ({ a, b }) => [`${polynomial(a * a, 0, -b * b)}`, `(${polynomial(a, -b)})(${polynomial(a, b)})`],
  ({ a, b }) => [`${polynomial(a * a, 2 * a * b, b * b)}`, `(${polynomial(a, b)})²`],
  ({ a, b }) => [`${polynomial(a * a, -2 * a * b, b * b)}`, `(${polynomial(a, -b)})²`],
  ({ a, b }) => [`${polynomial(a ** 3, 0, 0, -(b ** 3))}`, `(${polynomial(a, -b)})(${polynomial(a * a, a * b, b * b)})`],
]

const factorQuadratics: readonly Template[] = [
  ({ a, b }) => [`${polynomial(1, a + b, a * b)}`, `(x + ${a})(x + ${b})`],
  ({ a, b }) => [`${polynomial(1, a - b, -a * b)}`, `(x + ${a})(x − ${b})`],
  ({ a, b, c, d }) => [`${polynomial(a * c, b * c + a * d, b * d)}`, `(${polynomial(a, b)})(${polynomial(c, d)})`],
]

const banks: Readonly<Record<string, Readonly<Record<string, readonly Template[]>>>> = {
  'expressions-substituer': { relatifs: relatives, priorites: substitutions, decimaux: [
    ({ a, b, x }) => { const y = 1 + x / 10; return [`${a}y − ${b}   (y = ${fmt(y)})`, fmt(a * y - b)] },
    ({ a, b, x }) => { const y = 2 + x / 10; return [`${a}y² + ${b}   (y = ${fmt(y)})`, fmt(a * y ** 2 + b)] },
    ({ a, b, x }) => { const y = 1 + x / 10; return [`(${b} − y)² ÷ ${a}   (y = ${fmt(y)})`, fraction((10 * b - 10 - x) ** 2, 100 * a)] },
  ], fractions: [
    ({ a, b, x }) => [`${compound(`${a}x + ${b}`, x + 1)}   (x = ${x})`, fraction(a * x + b, x + 1)],
    ({ a, b, c, x }) => [`(${fraction(a, b)}) × x − ${c}   (x = ${x})`, fraction(a * x - b * c, b)],
    ({ a, b, c, x }) => [`${compound('x²', a)} + ${fraction(b, c)}   (x = ${-x})`, fraction(x * x * c + a * b, a * c)],
  ] },
  'expressions-coefficients': { semblables: [
    ({ a, b, c, d }) => [`${a}xy , ${b}x² , −${c}yx , ${d}x²`, `${a}xy et −${c}yx ; ${b}x² et ${d}x²`],
    ({ a, b, c, d }) => [`${a}a²b , ${b}ab² , −${c}ba² , ${d}a²b²`, `${a}a²b et −${c}ba²`],
    ({ a, b, c, d }) => [`${a} , ${b}x³ , −${c} , ${d}x³`, `${a} et −${c} ; ${b}x³ et ${d}x³`],
  ], monomes: [
    ({ a }) => [`${a}x²y`, `${a} ; x²y ; degré 3`],
    ({ a }) => [`−${a}a³b²`, `−${a} ; a³b² ; degré 5`],
    ({ a }) => [`${a}`, `${a} ; aucune lettre ; degré 0`],
    ({ a, b }) => [`(${fraction(-a, b)})mn³`, `${fraction(-a, b)} ; mn³ ; degré 4`],
  ] },
  'expressions-equivalentes': { associer: [
    ({ a, b, c }) => [`${a}(x + ${b}) + ${c}x\nA. ${polynomial(a + c, a * b)}\nB. ${polynomial(a + c, b)}\nC. ${polynomial(a, a * b + c)}`, 'A'],
    ({ a, b, c }) => [`${a}x² − (${b}x² − ${c}x)\nA. ${polynomial(a + b, -c, 0)}\nB. ${polynomial(a - b, c, 0)}\nC. ${polynomial(a - b, -c, 0)}`, 'B'],
    ({ a, b, c }) => [`${a}x × ${b}x + ${c}\nA. ${polynomial(a * b, c)}\nB. ${polynomial(a * b + 1, 0, c)}\nC. ${polynomial(a * b, 0, c)}`, 'C'],
  ], corriger: [
    ({ a, b }) => [`${a}(x + ${b}) = ${a}x + ${b}`, `Faux. ${a}(x + ${b}) = ${polynomial(a, a * b)}.`],
    ({ a }) => [`(${a}x)² = ${a ** 2}x²`, 'Vrai. Le carré s’applique aux deux facteurs.'],
    ({ a, b }) => [`${a}x² + ${b}x = ${a + b}x³`, 'Faux. Les deux monômes ont des parties littérales différentes.'],
    ({ a, b, c }) => [`${a}x − (${b}x + ${c}) = ${polynomial(a - b, -c)}`, 'Vrai. Le signe moins change le signe des deux termes.'],
  ] },
  'expressions-traduire': { traductions: [
    ({ a, b }) => [`Écrivez en mots l’expression ${a}(x − ${b}).`, `Le produit de ${a} par la différence entre x et ${b}.`],
    ({ a, b }) => [`Écrivez le carré de la somme de x et ${a}, diminué de ${b}.`, `(x + ${a})² − ${b}`],
    ({ a, b }) => [`Écrivez en mots l’expression ${a}x² + ${b}.`, `La somme du produit de ${a} par le carré de x et de ${b}.`],
    ({ a, b }) => [`Écrivez le quotient de la différence entre ${a} et x par ${b}.`, compound(`${a} − x`, b)],
  ] },
  'expressions-reduire': { sommes: sums, quotients, priorites: [...sums, ...quotients, ...distribution], racines: [
    ({ a, b, c }) => { const n = c === 4 ? 7 : c; return [`${a}x√${4 * n} + ${b}x√${9 * n}`, `${2 * a + 3 * b}x√${n}`] },
    ({ a,b }) => [`${a}x√8 − ${b}x√18`, `${polynomialText([{ coefficient: 2 * a - 3 * b, literal: 'x√2' }])}`],
    ({ a,b }) => [`(${a}x√3) × (${b}x√12)`, polynomial(6 * a * b, 0, 0)],
    ({ a,b }) => [`(${a * b}x²√20) ÷ (${b}x√5), x ≠ 0`, polynomial(2 * a, 0)],
  ] },
  'expressions-developper': { distributivite: distribution, double: doubleDistribution, revisions: [...distribution, ...doubleDistribution, ...cubes] },
  'expressions-identites': { cubes, revisions: [...cubes, ...factorIdentities.slice(0, 3).map((template): Template => values => {
    const [expanded, factored] = template(values)
    return [String(factored), expanded]
  })] },
  'expressions-factoriser': { parentheses: factorParentheses, regroupement: factorGrouping, identites: factorIdentities,
    trinomes: factorQuadratics, revisions: [...factorParentheses, ...factorGrouping, ...factorIdentities, ...factorQuadratics] },
}

const situations: readonly Template[] = [
  ({ a, b }) => [`Un rectangle mesure x + ${a} cm de long et x + ${b} cm de large. Écrivez son périmètre.`, `${polynomial(4, 2 * (a + b))} cm`],
  ({ a, b }) => [`Chaque abonnement coûte x francs. Pour ${a} abonnements, on paie ${b} francs de frais au total. Écrivez le prix.`, `${polynomial(a, b)} francs`],
  ({ a, b }) => [`Un carré a pour côté x + ${a} cm. On enlève un carré de côté ${b} cm. Exprimez l’aire restante, quand la découpe est possible.`, `${polynomial(1, 2 * a, a * a - b * b)} cm²`],
  ({ a, b }) => [`Lina a x ans. Son frère a ${a} ans de plus et sa cousine a ${b} ans de moins. Exprimez la somme de leurs trois âges.`, `${polynomial(3, a - b)} ans`],
  ({ a, b }) => [`La somme de deux nombres est ${a * b}. Le premier vaut x. Écrivez le second, puis leur produit.`, `${a * b} − x ; x(${a * b} − x)`],
  ({ a, b }) => [`Émilie possède x francs. C’est ${a} francs de moins que Noé. Noé a ${b} francs de plus que Sofia. Exprimez la somme des trois montants.`, `${polynomial(3, 2 * a - b)} CHF`],
]

const quantities = (rng: Rng): Numbers => ({ a: int(rng, 2, 7), b: int(rng, 2, 9), c: int(rng, 2, 6), d: int(rng, 2, 9), x: int(rng, 1, 7) })

export function tryGenerateAlgebraWorksheet(type: string, count: number, rng: Rng, variant?: string) {
  if (type === TABLE) {
    const order = shuffle(rng, [0, 1, 2, 3, 4])
    return {
    items: Array.from({ length: count }, (_, i): MathItem => {
      const { a, b, c } = quantities(rng)
      const rule = [
        { expression: polynomial(a, -b), value: (x: number) => a * x - b },
        { expression: polynomial(1, 0, -c), value: (x: number) => x ** 2 - c },
        { expression: `${a}(x − ${b})`, value: (x: number) => a * (x - b) },
        { expression: compound(`${a}x + ${c}`, b), value: (x: number) => fraction(a * x + c, b) },
        { expression: `(${polynomial(1, -b)})² + ${c}`, value: (x: number) => (x - b) ** 2 + c },
      ][order[i % order.length]!]!
      const inputs = [-int(rng, 2, 8), -1, 0, 1, int(rng, 2, 8)].map(String)
      const values = inputs.map(x => String(rule.value(Number(x))))
      return { layout: 'text', algebraEvaluationTable: { expression: rule.expression, inputs, values }, answer: values.join(' · ') }
    }),
    }
  }
  const templates = type === SITUATIONS ? situations : variant ? banks[type]?.[variant] : undefined
  if (!templates) return undefined
  const order = shuffle(rng, templates)
  const instructions: Record<string, string> = {
    monomes: 'Indiquez le coefficient, la partie littérale et le degré de chaque monôme.',
    semblables: 'Regroupez les monômes qui ont la même partie littérale.',
    associer: 'Associez chaque expression à sa forme réduite.',
    corriger: 'Dites si les calculs sont justes. Corrigez les égalités fausses.',
    traductions: 'Traduisez les phrases en expressions et les expressions en phrases.',
  }
  return {
    instruction: variant ? instructions[variant] : undefined,
    items: Array.from({ length: count }, (_, index): MathItem => {
      const [prompt, result] = order[index % order.length]!(quantities(rng))
      return { layout: type === SITUATIONS || variant === 'associer' ? 'text' : variant === 'traductions' ? 'inline' : 'algebra',
        prompt, answer: typeof result === 'number' ? fmt(result) : result }
    }),
  }
}
