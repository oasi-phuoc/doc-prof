import { fmt, gcd } from './column-arith'
import { closingGroup, type OpeningGroup } from './grouped-calculation'
import type { AlgebraGiven, MathItem } from './types'

const SHARED = new Set([
  'expressions-substituer', 'expressions-evaluer-2var', 'expressions-evaluer-3var', 'expressions-evaluer-avances',
])
const SYMBOLIC = new Set(['expressions-produits', 'expressions-reduire', 'expressions-developper', 'expressions-factoriser',
  'expressions-distribuer', 'expressions-double-distribuer', 'expressions-identites', 'expressions-factoriser-litteral'])
const EQUATIONS = new Set(['equations-simple', 'equations-deux-cotes', 'equations-fractions', 'equations-systeme', 'equations-systeme-add'])

export function isSharedExpression(type: string) { return SHARED.has(type) }
export function isSchoolAlgebraExercise(type: string) { return SHARED.has(type) || SYMBOLIC.has(type) || EQUATIONS.has(type) }

type Polynomial = Map<string, number>
const value = (n: number): Polynomial => new Map([['', n]])
const scaled = (poly: Polynomial, factor: number): Polynomial =>
  new Map([...poly].map(([key, coefficient]) => [key, coefficient * factor]))
const constant = (poly: Polynomial): number | undefined =>
  [...poly].some(([key, coefficient]) => key && coefficient) ? undefined : poly.get('') ?? 0

function add(left: Polynomial, right: Polynomial, factor = 1): Polynomial {
  const combined = new Map(left)
  for (const [key, coefficient] of right) {
    const sum = (combined.get(key) ?? 0) + coefficient * factor
    if (Math.abs(sum) < 1e-12) combined.delete(key)
    else combined.set(key, sum)
  }
  return combined
}

function product(left: Polynomial, right: Polynomial): Polynomial {
  const result: Polynomial = new Map()
  for (const [key, coefficient] of left) {
    for (const [suffix, multiplier] of right) {
      const name = (key + suffix).split('').sort().join('')
      if (name.length > 12) throw new Error('Limitez le degré de l’expression à 12.')
      result.set(name, (result.get(name) ?? 0) + coefficient * multiplier)
    }
  }
  if (result.size > 64) throw new Error('L’expression contient trop de termes.')
  return result
}

function parse(source: string, givens: readonly AlgebraGiven[] = [], evaluate = false): Polynomial {
  if (source.length > 180) throw new Error('Limitez chaque ligne à 180 caractères.')
  const superscripts = '⁰¹²³⁴⁵⁶⁷⁸⁹'
  const text = source.replace(/\s+/g, '').replaceAll('−', '-').replace(/[·×]/g, '*').replaceAll('÷', '/')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (token) => '^' + superscripts.indexOf(token))
  const tokens = text.match(/\d+(?:[,.]\d+)?|[a-z]|[+*/^()[\]{}√-]/g) ?? []
  if (!tokens.length || tokens.join('') !== text) throw new Error('Vérifiez l’écriture de l’expression.')
  let cursor = 0
  const lookup = new Map(givens.map(({ letter, value }) => [letter, value]))

  function atom(): Polynomial {
    const token = tokens[cursor++]
    if (token && Object.hasOwn(closingGroup, token)) {
      const nested = expression()
      if (tokens[cursor++] !== closingGroup[token as OpeningGroup]) throw new Error('Vérifiez les signes de groupement.')
      return nested
    }
    if (token === '√') {
      const radicand = constant(atom())
      if (radicand == null || radicand < 0) throw new Error('Saisissez une racine carrée d’un nombre positif ou nul.')
      return value(Math.sqrt(radicand))
    }
    if (token && /^[a-z]$/.test(token)) {
      if (!evaluate) return new Map([[token, 1]])
      const given = lookup.get(token)
      if (given == null) throw new Error(`Indiquez une valeur pour la lettre ${token}.`)
      return value(given)
    }
    if (token && /^\d/.test(token)) return value(Number(token.replace(',', '.')))
    throw new Error('Saisissez un nombre, une lettre ou une parenthèse.')
  }

  function factor(): Polynomial {
    if (tokens[cursor] === '-' || tokens[cursor] === '+') {
      const negative = tokens[cursor++] === '-'
      const next = factor()
      return negative ? scaled(next, -1) : next
    }
    const base = atom()
    if (tokens[cursor] !== '^') return base
    cursor += 1
    const exponent = Number(tokens[cursor++])
    if (!Number.isInteger(exponent) || exponent < 0 || exponent > 9) throw new Error('Saisissez un exposant entier de 0 à 9.')
    let result = value(1)
    for (let power = 0; power < exponent; power++) result = product(result, base)
    return result
  }

  function term(): Polynomial {
    let result = factor()
    while (cursor < tokens.length) {
      const op = tokens[cursor]!
      if (op === '*') {
        cursor += 1
        result = product(result, factor())
      } else if (op === '/') {
        cursor += 1
        const divisor = constant(factor())
        if (!divisor) throw new Error('Le diviseur doit être un nombre différent de zéro.')
        result = scaled(result, 1 / divisor)
      } else if (/^[a-z\d([{√]/.test(op)) {
        result = product(result, factor())
      } else break
    }
    return result
  }

  function expression(): Polynomial {
    let result = term()
    while (tokens[cursor] === '+' || tokens[cursor] === '-') {
      const op = tokens[cursor++]
      result = add(result, term(), op === '-' ? -1 : 1)
    }
    return result
  }

  const result = expression()
  if (cursor !== tokens.length || [...result.values()].some((n) => !Number.isFinite(n) || Math.abs(n) > 1e12)) {
    throw new Error('Vérifiez les signes, les parenthèses et les valeurs du calcul.')
  }
  return result
}

function polynomialText(poly: Polynomial): string {
  const sup = '⁰¹²³⁴⁵⁶⁷⁸⁹'
  const terms = [...poly].filter(([, coefficient]) => Math.abs(coefficient) >= 1e-10)
    .sort(([a], [b]) => b.length - a.length || a.localeCompare(b))
  return terms.map(([letters, coefficient], index) => {
    const literal = (letters.match(/([a-z])\1*/g) ?? []).map((group) =>
      group[0] + (group.length === 1 ? '' : sup[group.length] ?? '^' + group.length)).join('')
    const term = (literal && Math.abs(coefficient) === 1 ? '' : fmt(Math.abs(coefficient))) + literal
    return index === 0 ? (coefficient < 0 ? '−' : '') + term : (coefficient < 0 ? '− ' : '+ ') + term
  }).join(' ') || '0'
}

function solve(item: MathItem, prompt: string): MathItem {
  const lines = prompt.split('\n').map((line) => line.trim()).filter(Boolean)
  const system = Boolean(item.systemBrace)
  if (lines.length !== (system ? 2 : 1)) throw new Error(system ? 'Écrivez deux équations sur deux lignes.' : 'Écrivez une équation.')
  const reduced = lines.map((line) => {
    const [left, right, extra] = line.split('=')
    if (!left || !right || extra !== undefined) throw new Error('Chaque équation doit comporter un signe égal.')
    return add(parse(left), parse(right), -1)
  })
  const coeff = (poly: Polynomial, key: string) => poly.get(key) ?? 0
  const allowed = system ? ['', 'x', 'y'] : item.equationPositiveOnly ? ['', 'x', 'xx'] : ['', 'x']
  if (reduced.some((poly) => [...poly].some(([key, number]) => number && !allowed.includes(key)))) {
    throw new Error(system ? 'Utilisez deux équations du premier degré en x et y.' : 'Vérifiez les puissances et utilisez seulement x.')
  }
  const first = reduced[0]!
  const a = coeff(first, 'x')
  const b = coeff(first, 'y')
  const c = -coeff(first, '')
  let answer: string
  let explanation: string[]
  if (system) {
    const second = reduced[1]!
    const d = coeff(second, 'x')
    const e = coeff(second, 'y')
    const f = -coeff(second, '')
    const determinant = a * e - b * d
    if (Math.abs(determinant) < 1e-12) throw new Error('Choisissez deux équations indépendantes.')
    const x = (c * e - b * f) / determinant
    const y = (a * f - c * d) / determinant
    answer = `x = ${fmt(x)} ; y = ${fmt(y)}`
    explanation = [`${fmt(determinant)}x = ${fmt(c * e - b * f)}`, `x = ${fmt(x)}`, `y = ${fmt(y)}`]
  } else {
    const square = coeff(first, 'xx')
    let x: number
    if (Math.abs(square) < 1e-12) {
      if (Math.abs(a) < 1e-12) throw new Error('Choisissez une équation qui détermine une valeur unique de x.')
      x = c / a
    } else {
      const roots = a * a + 4 * square * c
      const positive = roots < 0 ? [] : [(-a + Math.sqrt(roots)) / (2 * square), (-a - Math.sqrt(roots)) / (2 * square)]
        .filter((root, i, all) => root > 0 && (i === 0 || Math.abs(root - all[0]!) > 1e-10))
      if (positive.length !== 1) throw new Error('Choisissez une équation ayant une solution positive unique.')
      x = positive[0]!
    }
    answer = `x = ${fmt(x)}`
    const left = new Map(first)
    left.delete('')
    explanation = [`${polynomialText(left)} = ${fmt(c)}`, answer]
  }
  const development = [...lines, ...explanation]
  return { ...item, prompt, answer, responseAnswer: answer, development, operations: [], calcAnswer: development.join('\n') }
}

export function updateSchoolAlgebra(item: MathItem, type: string, prompt: string, givens?: AlgebraGiven[]): MathItem | string {
  try {
    if (EQUATIONS.has(type)) return solve(item, prompt)
    const settings = SHARED.has(type)
    const result = parse(prompt, givens, settings)
    let answer = polynomialText(result)
    if (type === 'expressions-factoriser' || type === 'expressions-factoriser-litteral') {
      const terms = [...result].filter(([, coefficient]) => coefficient !== 0)
      if (!terms.every(([, coefficient]) => Number.isSafeInteger(coefficient))) {
        throw new Error('Choisissez une expression à coefficients entiers.')
      }
      const common = terms.reduce((current, [, coefficient]) => gcd(current, coefficient), 0)
      if (type === 'expressions-factoriser-litteral') {
        const letters = (terms[0]?.[0] ?? '').split('').filter((letter, index, all) => {
          const count = all.slice(0, index + 1).filter(candidate => candidate === letter).length
          return terms.every(([literal]) => literal.split(letter).length > count)
        })
        if (terms.length < 2 || !letters.length) throw new Error('Saisissez une somme ou une différence avec au moins une lettre commune aux termes.')
        const reduced = terms.map(([literal, coefficient]): [string, number] =>
          [letters.reduce((value, letter) => value.replace(letter, ''), literal), coefficient / common])
        answer = `${polynomialText(new Map([[letters.join(''), common]]))}(${polynomialText(new Map(reduced))})`
      } else {
        if (common <= 1) throw new Error('Les coefficients doivent avoir un facteur commun supérieur à 1.')
        answer = `${common}(${polynomialText(scaled(result, 1 / common))})`
      }
    }
    return { ...item, prompt, answer, ...(settings ? { schoolGivens: givens } : {}) }
  } catch (error) {
    return error instanceof Error ? error.message : 'Vérifiez l’expression.'
  }
}
