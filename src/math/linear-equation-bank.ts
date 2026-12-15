import { fmt, gcd } from './column-arith'
import { noWorksheetValues, type NumberRange } from './difficulty'
import { parseCalculation, type Calculation, type CalculationValue } from './grouped-calculation'
import { addRationals, divideRationals, multiplyRationals, rational, subtractRationals, writeRational, type Rational } from './rational-calculation'
import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

const SIMPLE = 'equations-simple'
const TWO_SIDES = 'equations-deux-cotes'
const FRACTIONS = 'equations-fractions'

type Template = readonly [left: string, right?: string]
const moves = [
  { family: 'sum', apply: (x: string, n: string) => `${x}+${n}` },
  { family: 'sum', apply: (x: string, n: string) => `${x}−${n}` },
  { family: 'sum', apply: (x: string, n: string) => `${n}−(${x})` },
  { family: 'product', apply: (x: string, n: string) => `${n}×(${x})` },
  { family: 'product', apply: (x: string, n: string) => `(${x})÷${n}` },
] as const

function inverseExpressions(depth: number) {
  let expressions = [{ text: 'x', family: '' }]
  for (const n of 'abcd'.slice(0, depth)) {
    expressions = expressions.flatMap(({ text, family }) => moves.filter(move => move.family !== family).map(move => ({
      text: move.apply(text, n).replaceAll('(x)', 'x'),
      family: move.family,
    })))
  }
  return expressions.map(({ text }): Template => [text])
}

const singleSide = [ ...inverseExpressions(1), ...inverseExpressions(2), ...inverseExpressions(3), ...inverseExpressions(4) ]
const simple = singleSide.filter(([pattern]) => !pattern.includes('÷'))
const varied = singleSide.filter(([pattern]) => pattern.includes('÷'))
const linear = [
  'x', 'a×x', 'a+x', 'a−x', 'a×x+b', 'a×x−b', 'a−b×x',
  'a×x+b×x', 'a×x−b×x', 'a×x+b−c×x', 'a+b×x−c×x', 'a×x−b+c×x',
  'a×x−b−c×x', 'a×x+b−c+d×x', 'a−b×x+c−d×x', 'a×x−b×x+c×x',
]
const grouped = [
  'a×(x+b)', 'a×(x−b)', 'a×(b−x)', 'a−(b×x+c)', 'a−(b−c×x)',
  'a×(b×x+c)', 'a×(b×x−c)', 'a+b×(c−x)', 'a−b×(c+x)',
  'a×(x+b)+c×x', 'a×(x+b)−c×x', 'a×(x−b)+c×(x+d)',
  'a×(b−x)−c×(d−x)', 'a×[x−(b−x)]', 'a×[b+(c×x−d)]',
  'a−[b×(c−x)+d]', 'a×[b−(c×x−d)]', 'a×(x+b)−(c×x+d)',
]
const fractions = [
  'x÷a', '(x+a)÷b', '(x−a)÷b', '(a−x)÷b', '(a×x+b)÷c', '(a×x−b)÷c',
  '(a−b×x)÷c', '(a×x+b×x)÷c', '(a×x−b×x)÷c', '(a×x+b−c)÷d',
  '(a−b×x+c×x)÷d', '(a×x+b−c×x)÷d', 'a×((x+b)÷c)', '(a×(x−b)+c)÷d',
  '((a×x+b)÷c)÷d', '(a×x+b×(x−c))÷d',
]
const splitFractions = [
  'x÷a+x÷b', 'x÷a−x÷b', '(x+a)÷b+x÷c', '(x+a)÷b−x÷c',
  'x÷a−(x−b)÷c', '(x+a)÷b+(x−a)÷c', '(x+a)÷b−(x−a)÷c',
  '(a−x)÷b+(x+c)÷d', '(a−x)÷b−(x+c)÷d', '(a×x+b)÷c−x÷d',
  'a÷b−(x+c)÷d', '(x−a)÷b+(c−x)÷d', '(a×x+b)÷c+(d×x)÷e',
]

function facing(forms: string[], other = forms): Template[] {
  return forms.flatMap((left, index) => other.slice(forms === other ? index + 1 : 0).map(right => [left, right] as const))
}

const twoSides = facing(linear)
const parentheses = [...facing(grouped, linear), ...facing(grouped)]
const oneFraction = facing(fractions, ['', ...linear])
const multipleFractions = [...facing(fractions), ...facing(splitFractions, ['', ...linear])]
const reviewedTwoSides = [...twoSides, ...parentheses]
const reviewedFractions = [...oneFraction, ...multipleFractions]

export function linearEquationTemplates(type: string, variant?: string): readonly Template[] | undefined {
  if (type === SIMPLE) return variant === 'variees' ? varied : simple
  if (type === TWO_SIDES) return variant === 'parentheses' ? parentheses : variant === 'revisions' ? reviewedTwoSides : twoSides
  if (type === FRACTIONS) return variant === 'denoms' ? multipleFractions : variant === 'revisions' ? reviewedFractions : oneFraction
}

const operations = { '+': addRationals, '−': subtractRationals, '×': multiplyRationals, '÷': divideRationals }
const at = (node: Calculation, x: number, y = 0): Rational => {
  if (node.kind === 'group') return at(node.child, x, y)
  if (node.kind === 'value') return node.display === 'x' ? rational(x) : node.display === 'y' ? rational(y) : node.value
  if (node.kind === 'power') throw new Error('Une équation du premier degré ne contient pas de puissance.')
  return operations[node.op](at(node.left, x, y), at(node.right, x, y))
}

function expression(node: Calculation, vertical: boolean): string {
  if (node.kind === 'group') {
    const close = { '(': ')', '[': ']', '{': '}' }[node.opening]
    return `${node.opening}${expression(node.child, vertical)}${close}`
  }
  if (node.kind === 'value') return node.display ?? writeRational(node.value)
  if (node.kind === 'power') throw new Error('Une équation du premier degré ne contient pas de puissance.')
  if (node.op === '÷' && vertical) {
    const numerator = node.left.kind === 'group' ? node.left.child : node.left
    const denominator = node.right.kind === 'group' ? node.right.child : node.right
    return `(${expression(numerator, false)})/(${expression(denominator, false)})`
  }
  return `${expression(node.left, vertical)} ${node.op} ${expression(node.right, vertical)}`
}

const number = (value: number) => fmt(value).replace('-', '−')
const addConstant = (text: string, value: number) => value === 0 ? text : `${text} ${value < 0 ? '−' : '+'} ${number(Math.abs(value))}`
const affine = (a: number, b: number) => a === 0 ? number(b) : addConstant(a === 1 ? 'x' : a === -1 ? '−x' : `${number(a)}x`, b)

export function linearEquationItems(type: string, variant: string | undefined, count: number, rng: Rng, range?: NumberRange): MathItem[] | undefined {
  const templates = linearEquationTemplates(type, variant)
  if (!templates) return
  const order = shuffle(rng, templates)
  const min = Math.max(1, Math.ceil(range?.min ?? 1))
  const max = Math.floor(range?.max ?? 9)
  const xMax = Math.floor(range?.resultMax ?? Math.min(max, 12))
  if (max < min || xMax < 0) return Array.from({ length: count }, noWorksheetValues)
  const samples = Array.from({ length: Math.min(max - min + 1, 64) }, (_, i) => min + i)
  const numeric = samples.filter(n => n >= 2)
  const vertical = type === FRACTIONS

  return Array.from({ length: count }, (_, i): MathItem => {
    for (let attempt = 0; attempt < 48; attempt++) {
      const [leftPattern, rightPattern] = order[(i + Math.floor(attempt / 8)) % order.length]!
      const x = int(rng, 0, xMax) * (rng() < .4 ? -1 : 1)
      const chosen = shuffle(rng, numeric.length ? numeric : samples)
      const values: Record<string, CalculationValue> = { x: { kind: 'value', value: rational(0), display: 'x' } }
      for (const [index, key] of [...'abcdeklmnp'].entries()) {
        values[key] = { kind: 'value', value: rational(chosen[index % chosen.length]!) }
      }
      const rightSource = rightPattern ? rightPattern.replace(/[abcde]/g, char => 'klmnp'['abcde'.indexOf(char)]!) : undefined
      const left = parseCalculation(leftPattern, values)
      const right = rightSource ? parseCalculation(rightSource, values) : undefined
      const leftBase = at(left, 0), rightBase = right ? at(right, 0) : rational(0)
      const leftSlope = subtractRationals(at(left, 1), leftBase)
      const rightSlope = right ? subtractRationals(at(right, 1), rightBase) : rational(0)
      const slope = subtractRationals(leftSlope, rightSlope)
      if (!slope.n || (type === TWO_SIDES && (!leftSlope.n || !rightSlope.n))) continue
      const offset = subtractRationals(at(left, x), right ? at(right, x) : rational(0))
      const scale = [leftBase.d, rightBase.d, leftSlope.d, rightSlope.d, offset.d].reduce((a, b) => a * b / gcd(a, b), 1)
      if (scale > 500 || Math.abs(offset.n) > 2_000 || (range && Math.abs(offset.n / offset.d) > range.max + range.max ** 2)) continue
      const shift = offset.n / offset.d
      const constant = offset.d === 1 ? number(offset.n) : `(${number(offset.n)})/(${offset.d})`
      const rhs = right ? shift === 0 ? expression(right, vertical)
        : `${expression(right, vertical)} ${shift < 0 ? '−' : '+'} ${constant.replace(/[−-]/, '')}` : constant
      const prompt = `${expression(left, vertical)} = ${rhs}`
      const cleared = `${affine(leftSlope.n * (scale / leftSlope.d), leftBase.n * (scale / leftBase.d))} = ${affine(rightSlope.n * (scale / rightSlope.d), rightBase.n * (scale / rightBase.d) + offset.n * (scale / offset.d))}`
      const normalized = `${affine(slope.n * (scale / slope.d), 0)} = ${number(slope.n * (scale / slope.d) * x)}`
      const answer = `x = ${number(x)}`
      return { layout: 'equation', prompt, unknowns: ['x'], development: [...new Set([prompt, cleared, normalized, answer])],
        answer, responseAnswer: answer }
    }
    return noWorksheetValues()
  })
}

const systemForms = [
  'a×x+b×y', 'a×x−b×y', 'x+b×y', 'a×x−y', 'x−y',
  'a×x+b×y+c', 'a×x−(b×y+c)', 'a×(x+y)', 'a×(x−y)',
  'a×(x+b)+c×y', 'a×x+b×(y−c)', 'a−(b×x+c×y)',
  'a×(x+b)−c×(y−d)', 'a×(x+y)+b×x', 'a×(x−y)+b×y',
  'a×(b−x)+c×y', 'a×x−b×(c−y)', 'a×(x+y+b)−c×x',
  'a×[b×x−(y+c)]',
]
const isolatedForms = [
  'a×x', 'a×x+b', 'a−b×x', 'a×(x+b)', 'a×(b−x)', 'a×x−b',
  'a×(b×x−c)', 'a+b×x−c', 'a×x−b×x+c', 'a−[x+b]', 'a×(x−b)+c',
]
const combinationSystems = facing(systemForms)
const substitutionSystems = facing(isolatedForms, systemForms)
type SystemRow = { a: number; b: number; c: number; prompt: string }

const monomial = (amount: number, letter: string) => amount === 1 ? letter : amount === -1 ? `−${letter}` : `${number(amount)}${letter}`
function systemLine(a: number, b: number, c: number) {
  const y = b ? monomial(Math.abs(b), 'y') : ''
  const lhs = a ? monomial(a, 'x') + (y ? ` ${b < 0 ? '−' : '+'} ${y}` : '') : b ? monomial(b, 'y') : '0'
  return `${lhs} = ${number(c)}`
}

export function systemEquationItems(count: number, rng: Rng, variant?: string): MathItem[] {
  const substitution = shuffle(rng, substitutionSystems)
  const combinations = shuffle(rng, combinationSystems)
  const startWithSubstitution = rng() < .5
  return Array.from({ length: count }, (_, i): MathItem => {
    const substitute = variant === 'choix' ? (i % 2 === 0) === startWithSubstitution : variant !== 'combinaison'
    const bank = substitute ? substitution : combinations
    const exchange = rng() < .5
    const position = variant === 'choix' ? Math.floor(i / 2) : i
    for (let attempt = 0; attempt < 40; attempt++) {
      const [firstPattern, secondPattern] = bank[(position + Math.floor(attempt / 8)) % bank.length]!
      const x = int(rng, -8, 8), y = int(rng, -8, 8)
      const values: Record<string, CalculationValue> = {
        x: { kind: 'value', value: rational(0), display: 'x' }, y: { kind: 'value', value: rational(0), display: 'y' },
      }
      for (const key of 'abcdklmn') values[key] = { kind: 'value', value: rational(int(rng, 2, 7)) }
      const isolated = exchange ? 'x' : 'y'
      const independent = exchange ? 'y' : 'x'
      const first = parseCalculation(substitute && exchange ? firstPattern.replaceAll('x', 'y') : firstPattern, values)
      const second = parseCalculation(secondPattern!.replace(/[abcd]/g, key => 'klmn'['abcd'.indexOf(key)]!), values)
      const row = (node: Calculation): SystemRow => {
        const base = at(node, 0, 0).n
        const total = at(node, x, y).n
        return { a: at(node, 1, 0).n - base, b: at(node, 0, 1).n - base, c: total - base,
          prompt: `${expression(node, false)} = ${number(total)}` }
      }
      const firstRow = row(first), secondRow = row(second)
      const offset = (exchange ? x : y) - at(first, x, y).n
      const isolatedSlope = exchange ? firstRow.b : firstRow.a
      const isolatedConstant = at(first, 0, 0).n + offset
      const relation = `${isolated} = ${addConstant(expression(first, false), offset)}`
      const rows: [SystemRow, SystemRow] = [
        substitute ? exchange ? { a: 1, b: -isolatedSlope, c: isolatedConstant, prompt: relation }
          : { a: -isolatedSlope, b: 1, c: isolatedConstant, prompt: relation } : firstRow,
        secondRow,
      ]
      const [r, s] = rows
      if (r.a * s.b === r.b * s.a || (!substitute && (!r.a || !r.b || !s.a || !s.b)) ||
          (substitute && (!isolatedSlope || (exchange ? !s.a : !s.b)))) continue
      const simplified = systemLine(s.a, s.b, s.c)
      const answer = `x = ${number(x)} ; y = ${number(y)}`
      let development: string[]
      if (substitute) {
        const coefficient = exchange ? s.a : s.b
        const other = exchange ? s.b : s.a
        const rhs = s.c - coefficient * isolatedConstant
        const m = other + coefficient * isolatedSlope
        const substituted = `${monomial(other, independent)} ${coefficient < 0 ? '−' : '+'} ${Math.abs(coefficient)} × (${addConstant(monomial(isolatedSlope, independent), isolatedConstant)}) = ${number(s.c)}`
        development = ['Isoler une inconnue', relation, 'Substituer sa valeur', simplified, substituted,
          `${monomial(m, independent)} = ${number(rhs)}`, `${independent} = ${number(exchange ? y : x)}`,
          'Chercher l’autre inconnue', `${isolated} = ${number(exchange ? x : y)}`]
      } else {
        const removeX = exchange
        const left = removeX ? r.a : r.b
        const right = removeX ? s.a : s.b
        const divisor = gcd(Math.abs(left), Math.abs(right))
        const firstFactor = right / divisor, secondFactor = -left / divisor
        const a = firstFactor * r.a + secondFactor * s.a
        const b = firstFactor * r.b + secondFactor * s.b
        development = [`I : ${systemLine(r.a, r.b, r.c)}`, `II : ${simplified}`,
          `${number(firstFactor)} × I + (${number(secondFactor)}) × II`,
          systemLine(a, b, firstFactor * r.c + secondFactor * s.c),
          `${removeX ? 'y' : 'x'} = ${number(removeX ? y : x)}`,
          'Remplacer dans I', `${removeX ? 'x' : 'y'} = ${number(removeX ? x : y)}`]
      }
      return { layout: 'equation', prompt: rows.map(({ prompt }) => prompt).join('\n'), systemBrace: true,
        unknowns: ['x', 'y'], development, answer, responseAnswer: answer }
    }
    return noWorksheetValues()
  })
}
