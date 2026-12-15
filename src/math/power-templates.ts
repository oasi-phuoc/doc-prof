import { fmt } from './column-arith'
import { addRationals as add, compareRationals as compare, divideRationals as divide, exponentText,
  multiplyRationals as times, raiseRational as raised, rational as fraction, subtractRationals as minus, writeRational as written,
  type Rational as Fraction } from './rational-calculation'
import { int, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

export const POWER_CALCULATE = 'puissances-calculer-completer'
export const POWER_CHAINS = 'puissances-chaines'
export const POWER_COMPARE = 'puissances-comparer-ordonner'
export const POWER_OPERATIONS = 'puissances-effectuer-calculs'
export const POWER_PROBLEMS = 'puissances-problemes'
export const POWER_SIMPLIFY = 'puissances-simplifier'

const power = (base: string, exponent: number) => `${base}${exponentText(exponent)}`

type Part = string | { answer: string; label: string }
export type PowerQuestion = { template: string; prompt?: string; lines: Part[][]; explanation?: string }
export const powerQuestionAnswer = (question: PowerQuestion) => question.lines.flatMap(line =>
  line.flatMap(part => typeof part === 'string' ? [] : [part.answer])).join(' · ')
const field = (answer: Fraction | string | number, label = 'Réponse'): Part => ({ answer: typeof answer === 'object' ? written(answer) : String(answer), label })
const line = (label: string, result: Fraction, responseLabel?: string): Part[] => [label + ' = ', field(result, responseLabel)]

type Formula = { text: string; value: Fraction }
type Values = { a: number; b: number; e: number; k: number }
const draw = (rng: Rng, level: Difficulty): Values => ({ a: int(rng, 2, level === 'avance' ? 7 : 5), b: int(rng, 2, 5), e: int(rng, 2, level === 'facile' ? 3 : 4), k: int(rng, 2, 6) })
const atom = (display: string, base: Fraction, exp: number): Formula => ({ text: power(display, exp), value: raised(base, exp) })
const atoms: { difficulty: number; make: (v: Values) => Formula }[] = [
  { difficulty: 0, make: ({ a, e }) => atom(String(a), fraction(a), e) },
  { difficulty: 0, make: ({ a }) => atom(String(a), fraction(a), 0) },
  { difficulty: 0, make: ({ a }) => atom(String(a), fraction(a), 1) },
  { difficulty: 0, make: ({ e }) => atom('10', fraction(10), e) },
  { difficulty: 0, make: ({ a, b, e }) => atom(`(${a} + ${b})`, fraction(a + b), e) },
  { difficulty: 0, make: ({ a, b, e }) => atom(`(${a + b} − ${b})`, fraction(a), e) },
  { difficulty: 1, make: ({ a, e }) => atom(`(−${a})`, fraction(-a), e) },
  { difficulty: 1, make: ({ a, e }) => ({ text: `−${power(String(a), e)}`, value: fraction(-(a ** e)) }) },
  { difficulty: 1, make: ({ a, b }) => atom(`(${a} × ${b})`, fraction(a * b), 2) },
  { difficulty: 1, make: ({ e }) => atom('0', fraction(0), e) },
  { difficulty: 1, make: ({ a, b, e }) => atom(`(${a * b} ÷ ${b})`, fraction(a), e) },
  { difficulty: 2, make: ({ a, e }) => atom(`(${fmt(a / 10)})`, fraction(a, 10), e) },
  { difficulty: 2, make: ({ a, b, e }) => atom(`(${a}/${b + a})`, fraction(a, b + a), e) },
  { difficulty: 2, make: ({ e }) => atom('10', fraction(10), -e) },
  { difficulty: 2, make: ({ a, e }) => atom(String(a), fraction(a), -e) },
  { difficulty: 2, make: ({ a, e }) => atom(`(${power(String(a), 2)})`, fraction(a ** 2), e) },
]

type Template = { difficulty: number; build: (rng: Rng, level: Difficulty) => Omit<PowerQuestion, 'template'> }
const withAtoms = (variants: ((formula: Formula, values: Values) => Part[])[]): Template[] => atoms.flatMap(source => variants.map(build => ({
  difficulty: source.difficulty, build(rng, level) {
    const values = draw(rng, level)
    return { lines: [build(source.make(values), values)] }
  },
})))

const calculate = withAtoms([
  f => line(f.text, f.value),
  (f, { k }) => line(`${f.text} + ${k}`, add(f.value, fraction(k))),
  (f, { k }) => line(`${k} − (${f.text})`, minus(fraction(k), f.value)),
  (f, { k }) => line(`${k} × (${f.text})`, times(fraction(k), f.value)),
  (f, { k }) => line(`(${f.text}) ÷ ${k}`, divide(f.value, fraction(k))),
  (f, { k }) => [`(${f.text}) + `, field(k, 'Terme manquant'), ` = ${written(add(f.value, fraction(k)))}`],
  (f, { k }) => [field(k, 'Nombre de départ'), ` − (${f.text}) = ${written(minus(fraction(k), f.value))}`],
  (f, { k }) => [`(${f.text}) − `, field(k, 'Nombre à soustraire'), ` = ${written(minus(f.value, fraction(k)))}`],
])
calculate.push(
  { difficulty: 0, build(rng, level) {
    const { a, e } = draw(rng, level)
    return { prompt: 'Trouvez la base positive.', lines: [['(', field(a, 'Base'), `)${exponentText(e)} = ${fmt(a ** e)}`]] }
  } },
  { difficulty: 0, build(rng, level) {
    const { a, e } = draw(rng, level)
    return { prompt: 'Trouvez l’exposant.', lines: [[`${a} à la puissance `, field(e, 'Exposant'), ` donne ${fmt(a ** e)}.`]] }
  } },
)

type Operation = 'add' | 'minus' | 'times' | 'divide' | 'square'
const chains: Operation[][] = [['add'], ['minus'], ['times'], ['divide'], ['square'], ['add', 'times'],
  ['times', 'add'], ['divide', 'minus'], ['minus', 'square'], ['add', 'divide', 'times']]
const chainOperation = {
  add: (value: Fraction, k: number) => [add(value, fraction(k)), `+ ${k}`] as const,
  minus: (value: Fraction, k: number) => [minus(value, fraction(k)), `− ${k}`] as const,
  times: (value: Fraction, k: number) => [times(value, fraction(k)), `× ${k}`] as const,
  divide: (value: Fraction, k: number) => [divide(value, fraction(k)), `÷ ${k}`] as const,
  square: (value: Fraction) => [raised(value, 2), 'au carré'] as const,
}
const chainTemplates: Template[] = atoms.flatMap(source => chains.map(operations => ({
  difficulty: Math.max(source.difficulty, operations.includes('divide') ? 1 : 0),
  build(rng, level) {
    const values = draw(rng, level)
    const start = source.make(values)
    let result = start.value
    const parts = line(start.text, result, 'Résultat de départ')
    for (const [index, operation] of operations.entries()) {
      const [next, text] = chainOperation[operation](result, values.k)
      result = next
      parts.push(` → (${text}) → `, field(result, `Résultat de l’étape ${index + 1}`))
    }
    return { lines: [parts] }
  },
})))

const compares: Template[] = atoms.flatMap((left, index) => atoms.slice(index + 1).map(right => ({
  difficulty: Math.max(left.difficulty, right.difficulty), build(rng, level) {
    const a = left.make(draw(rng, level)), b = right.make(draw(rng, level))
    const relation = compare(a.value, b.value)
    const symbol = relation < 0 ? '<' : relation > 0 ? '>' : '='
    return { prompt: 'Écrivez <, > ou =.', lines: [[a.text, ' ', field(symbol, 'Signe'), ' ', b.text]],
      explanation: `${written(a.value)} ${symbol} ${written(b.value)}` }
  },
})))
compares.push(...atoms.flatMap((first, index) => [2, 3].map(offset => ({
  difficulty: Math.max(first.difficulty, atoms[(index + offset) % atoms.length].difficulty, offset - 2),
  build(rng: Rng, level: Difficulty) {
    const values = draw(rng, level)
    const expressions = shuffle(rng, [first.make(values), atoms[(index + offset) % atoms.length].make(draw(rng, level)),
      { text: String(values.k), value: fraction(values.k) }, ...(offset === 3 ? [{ text: '−1', value: fraction(-1) }] : [])])
    const sorted = [...expressions].sort((a, b) => compare(a.value, b.value))
    const answer = sorted.map((part, i) => i === 0 ? part.text : `${compare(sorted[i - 1].value, part.value) === 0 ? '=' : '<'} ${part.text}`).join(' ')
    return { prompt: 'Rangez du plus petit au plus grand. Écrivez = si deux valeurs sont égales.',
      lines: [[expressions.map(item => item.text).join('   ;   ')], [field(answer, 'Ordre des expressions')]] }
  },
}))))

const operationTemplates = withAtoms([
  (f, { a, b, k }) => line(`${f.text} + ${k} × ${power(String(a), 2)} − ${b}`, minus(add(f.value, fraction(k * a ** 2)), fraction(b))),
  (f, { a, b, k }) => line(`${k} × (${f.text} − ${power(String(a), 2)}) + ${b}`, add(times(fraction(k), minus(f.value, fraction(a ** 2))), fraction(b))),
  (f, { a, b, k }) => line(`(${power(String(a), 2)} + ${f.text}) ÷ ${k} − ${b}`, minus(divide(add(fraction(a ** 2), f.value), fraction(k)), fraction(b))),
  (f, { a, b, k }) => line(`${power(String(a), 2)} − (${f.text} + ${b}) × ${k}`, minus(fraction(a ** 2), times(add(f.value, fraction(b)), fraction(k)))),
  (f, { a, b, k }) => line(`${f.text} − ${power(String(a), 2)} + ${k} × ${b}`, add(minus(f.value, fraction(a ** 2)), fraction(k * b))),
  (f, { a, b, k }) => line(`${power(String(a), 2)} × (${f.text} + ${b}) − ${k}`, minus(times(fraction(a ** 2), add(f.value, fraction(b))), fraction(k))),
  (f, { a, b, k }) => line(`${b} + (${f.text} − ${k}) ÷ ${power(String(a), 2)}`, add(fraction(b), divide(minus(f.value, fraction(k)), fraction(a ** 2)))),
  (f, { a, b, k }) => line(`${f.text} + (${power(String(a), 2)} − ${b}) × ${k}`, add(f.value, fraction((a ** 2 - b) * k))),
])

const settings = [
  ['Dans l’atelier, on range des vis.', 'vis'], ['À la papeterie, on prépare des commandes de cahiers.', 'cahiers'],
  ['Au club, on range le matériel des jeux.', 'jetons'], ['Au marché, on prépare des boîtes de pommes.', 'pommes'],
  ['À la bibliothèque, on prépare des lots de marque-pages.', 'marque-pages'], ['Au dépôt, on range des étiquettes.', 'étiquettes'],
  ['Au cours de dessin, on distribue des feutres.', 'feutres'], ['Dans la salle de sport, on range le matériel.', 'balles'],
  ['À la serre, on prépare des sachets de graines.', 'graines'], ['Pour la fête, on prépare des rubans.', 'rubans'],
] as const
const situations: ((a: number, b: number, unit: string) => [string, string, number])[] = [
  (a, _, u) => [`Il y a ${a} boîtes de ${a} ${u}.`, power(String(a), 2), a ** 2],
  (a, _, u) => [`Il y a ${a} caisses. Chaque caisse contient ${a} boîtes de ${a} ${u}.`, power(String(a), 3), a ** 3],
  (a, b, u) => [`On range ${a} boîtes de ${a} ${u}. On ajoute ${b} ${u} à côté des boîtes.`, `${power(String(a), 2)} + ${b}`, a ** 2 + b],
  (a, b, u) => [`On a ${a} boîtes de ${a} ${u}. On retire ${b} ${u} du stock.`, `${power(String(a), 2)} − ${b}`, a ** 2 - b],
  (a, b, u) => [`Il y a ${b} étagères. Sur chaque étagère, on place ${a} boîtes de ${a} ${u}.`, `${b} × ${power(String(a), 2)}`, b * a ** 2],
  (a, b, u) => [`On réunit ${a} boîtes de ${a} ${u} et ${b} boîtes de ${b} ${u}.`, `${power(String(a), 2)} + ${power(String(b), 2)}`, a ** 2 + b ** 2],
  (a, b, u) => [`Le premier lot a ${a + b} boîtes de ${a + b} ${u}. Le deuxième lot a ${a} boîtes de ${a} ${u}.`, `${power(String(a + b), 2)} − ${power(String(a), 2)}`, (a + b) ** 2 - a ** 2],
  (a, _, u) => [`Il y a ${a} caisses de ${a} boîtes. Chaque boîte contient ${a} sachets de ${a} ${u}.`, power(String(a), 4), a ** 4],
  (a, b, u) => [`Le stock commence avec ${a} ${u}. Sa quantité double chaque jour pendant ${b} jours.`, `${a} × ${power('2', b)}`, a * 2 ** b],
  (a, b, u) => [`Il y avait ${a} caisses de ${a} boîtes de ${a} ${u}. On donne ${b} boîtes pleines.`, `${power(String(a), 3)} − ${b} × ${a}`, a ** 3 - b * a],
]
const problemTemplates: Template[] = settings.flatMap(([place, objects]) => situations.map((scenario, index) => ({
  difficulty: index < 4 ? 0 : index < 8 ? 1 : 2, build(rng, level) {
    const { a, b } = draw(rng, level)
    const [facts, formula, result] = scenario(Math.max(3, a), b, objects)
    const question = index === 6 ? `Combien de ${objects} de plus y a-t-il dans le premier lot ?`
      : index === 3 || index === 9 ? `Combien de ${objects} reste-t-il ?` : `Combien de ${objects} y a-t-il en tout ?`
    return { prompt: `${place} ${facts} ${question}`, lines: [
      ['Calcul ', field(`${formula} = ${fmt(result)}`, 'Calcul avec une puissance')],
      ['Réponse ', field(`${fmt(result)} ${objects}`, 'Phrase réponse')],
    ] }
  },
})))

const bases = ['a', 'x', 'y', '(−x)', '(x + 1)', '(x − 1)', '(a × b)', '(1/x)', '(x/y)', '(x + y)', '(a − b)', '(1/2)']
const exponentRules: ((base: string, e: number, b: number) => [string, number])[] = [
  (x, e, b) => [`${power(x, e)} × ${power(x, b)}`, e + b],
  (x, e, b) => [`${power(x, e + b)} ÷ ${power(x, b)}`, e],
  (x, e, b) => [power(`(${power(x, e)})`, b), e * b],
  (x, e, b) => [`${power(x, e)} × ${power(x, b)} × ${x}`, e + b + 1],
  (x, e, b) => [`(${power(x, e)} × ${power(x, b)}) ÷ ${x}`, e + b - 1],
  (x, e, b) => [`${x} ÷ (${power(x, e)} × ${power(x, b)})`, 1 - e - b],
  (x, e, b) => [`${power(`(${power(x, e)})`, b)} × ${x}`, e * b + 1],
  (x, e, b) => [`${power(`(${power(x, e)})`, b)} ÷ ${power(x, e)}`, e * b - e],
  (x, e, b) => [`${power(x, -e)} × ${power(x, b)}`, b - e],
  (x, e) => [`${power(x, e)} ÷ ${power(x, e)}`, 0],
]
const simplifyTemplates: Template[] = bases.flatMap((base, baseIndex) => exponentRules.map((rule, index) => ({
  difficulty: Math.max(baseIndex <= 2 ? 0 : baseIndex <= 6 ? 1 : 2, index <= 2 ? 0 : index <= 4 || index === 9 ? 1 : 2),
  build(rng, level) {
    const { e, b } = draw(rng, level)
    const [expression, exponent] = rule(base, e, b)
    return { lines: [[expression + ' = ', field(exponent === 0 ? '1' : exponent === 1 ? base : power(base, exponent))]] }
  },
})))
simplifyTemplates.push(...bases.flatMap((left, index) => ['×', '÷'].map(op => ({
  difficulty: index < 3 ? 1 : 2,
  build(rng: Rng, level: Difficulty) {
    const { e } = draw(rng, level)
    const right = bases[(index + 3) % bases.length]
    return { lines: [[`${power(left, e)} ${op} ${power(right, e)} = `, field(power(`(${left} ${op} ${right})`, e))]] }
  },
}))))

const groups = {
  [POWER_CALCULATE]: { label: 'Calculer et compléter', instruction: 'Calculez ou complétez chaque égalité.', templates: calculate, count: 8, columns: 2 },
  [POWER_CHAINS]: { label: 'Compléter des chaînes de calcul', instruction: 'Calculez. Suivez ensuite les flèches dans l’ordre.', templates: chainTemplates, count: 6, columns: 1 },
  [POWER_COMPARE]: { label: 'Comparer et ordonner', instruction: 'Calculez les valeurs pour comparer ou ranger les expressions.', templates: compares, count: 6, columns: 1 },
  [POWER_OPERATIONS]: { label: 'Effectuer des calculs', instruction: 'Calculez en respectant les priorités des opérations. Réduisez la fraction si nécessaire.', templates: operationTemplates, count: 6, columns: 1 },
  [POWER_PROBLEMS]: { label: 'Problèmes de puissances', instruction: 'Lisez le problème. Écrivez une puissance dans votre calcul et donnez la réponse.', templates: problemTemplates, count: 4, columns: 1 },
  [POWER_SIMPLIFY]: { label: 'Simplifier des puissances', instruction: 'Écrivez une seule puissance ou simplifiez. Les bases sont supposées non nulles.', templates: simplifyTemplates, count: 8, columns: 2 },
} as const

type PowerTemplateType = keyof typeof groups
export const isPowerTemplate = (type: string): type is PowerTemplateType => Object.hasOwn(groups, type)
export const powerTemplateCounts = Object.fromEntries(Object.entries(groups).map(([id, group]) => [id, group.templates.length]))
export const powerTemplateTypes: ExerciseType[] = Object.entries(groups).map(([id, { label, instruction, count, columns }]) => ({
  id, topic: 'puissances', label, instruction, description: instruction, visual: 'texte', preferredCount: count,
  preferredColumns: columns, maxCount: 12, supportsNumberRange: false,
}))

export function powerTemplateItems(type: PowerTemplateType, count: number, rng: Rng, level: Difficulty): MathItem[] {
  const limit = level === 'facile' ? 0 : level === 'moyen' ? 1 : 2
  const choices = groups[type].templates.map((template, index) => ({ template, index })).filter(({ template }) => template.difficulty <= limit)
  return shuffle(rng, choices).slice(0, Math.min(count, 12)).map(({ template, index }) => {
    const powerQuestion: PowerQuestion = { ...template.build(rng, level), template: `${type}-${index + 1}` }
    return { layout: 'picture-math', worksheetPractice: { powerQuestion }, answer: powerQuestionAnswer(powerQuestion) }
  })
}
