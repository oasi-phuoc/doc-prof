import { inlineOp, fmt, frac, gcd, lcm, roundTo, simplify } from './column-arith'
import { roundToPlaces } from './difficulty'
import { BAG_MAX_MOVED, BAG_MAX_START, isBagArithmetic } from './illustrated-arithmetic'
import { lineArithmeticItem } from './line-arithmetic'
import { REPEATED_ADDITION, REPEATED_ADDITION_MAX_CARDS } from './number-representations'
import { COMMON_MULTIPLE_MAX_BOXES, COMMON_NUMBER_LISTS, COMMON_NUMBER_MAX, commonNumberListItem, multipleBoxCount, recognizeMultipleItem } from './common-number-lists'
import type { MathItem } from './types'
import { parseFrNumber } from '@/tpm/libre-parse'

const TYPES = new Set([
  'estimation-dizaine', 'estimation-centaine', 'estimation-somme', 'estimation-difference',
  REPEATED_ADDITION, COMMON_NUMBER_LISTS, 'multiples-reconnaitre', 'multiples-pgcd', 'multiples-ppcm',
  'fractions-identifier', 'fractions-vers-decimal', 'fractions-equivalentes', 'fractions-simplifier',
  'fractions-add', 'fractions-mul', 'fractions-div', 'decimaux-mul-ligne', 'decimaux-div-ligne',
  'proportion-notion', 'proportion-de', 'proportion-var', 'relatifs-add', 'relatifs-mul',
  'puissances-calcul', 'puissances-10', 'puissances-racine', 'puissances-priorite',
  'addition-comparer', 'soustraction-comparer', 'fractions-comparer', 'mesures-comparer-grandeurs',
  'tcm-cfr-ex21',
])

export function hasNumericExerciseFields(type: string): boolean {
  return TYPES.has(type) || isBagArithmetic(type)
}

type Field = {
  label: string
  value: number
  min: number
  max: number
  integer: boolean
}
type Edit = { item: MathItem } | { error: string }
type ExerciseFields = { fields: Field[]; change: (index: number, value: number) => Edit }
type Output = Pick<MathItem, 'answer' | 'prompt' | 'left' | 'right'>

function numbers(text: string): number[] {
  return (text.match(/[+−-]?\d[\d'’]*(?:[,.]\d+)?/g) ?? []).map((s) => parseFrNumber(s) ?? NaN)
}

const field = (label: string, value: number, min = 0, max = 999_999, integer = true): Field =>
  ({ label, value, min, max, integer })
const signed = (label: string, value: number) => field(label, value, -999_999, 999_999, false)
const perCent = (value: number) => field('Pourcentage', value, 0, 100, false)
const denominator = (value: number, label = 'Dénominateur') => field(label, value, 1, 9999)
const withCode = (prompt: string, answer: string): Output => ({ prompt, answer })
const exact = (n: number, d: number) => {
  const divisor = gcd(n, d)
  return 10 ** 6 % (d / divisor) === 0
}
const rendered = (n: number) => fmt(roundToPlaces(n, 6))

export function numericExerciseFields(item: MathItem, type: string): ExerciseFields | undefined {
  function editor(fields: Field[], render: (values: number[]) => Partial<MathItem> | string): ExerciseFields | undefined {
    if (fields.some(({ value }) => !Number.isFinite(value))) return undefined
    return {
      fields,
      change(index, value) {
        const edited = fields[index]
        if (!edited || !Number.isFinite(value) || value < edited.min || value > edited.max ||
          edited.integer && !Number.isSafeInteger(value)) {
          return { error: 'Saisissez une valeur dans les limites de cet exercice.' }
        }
        const values = fields.map((rule, i) => (index === i ? value : rule.value))
        const output = render(values)
        return typeof output === 'string' ? { error: output } : { item: { ...item, ...output } }
      },
    }
  }

  if (isBagArithmetic(type) && item.a != null && item.b != null) {
    const add = item.op === '+'
    return editor([field('Objets dans le sac', item.a, 1, BAG_MAX_START),
      field(add ? 'Objets à ajouter' : 'Objets à retirer', item.b, 1, BAG_MAX_MOVED)],
    ([a, b]) => !add && b! > a! ? 'Le sac doit contenir assez d’objets à enlever.'
      : inlineOp(add ? '+' : '−', a!, b!, add ? a! + b! : a! - b!))
  }
  if (item.lineOperands && (item.op === '+' || item.op === '−')) {
    const op = item.op
    return editor(item.lineOperands.map((value, i) => field(`Terme ${i + 1}`, value, 0, 999_999, false)),
      values => op === '−' && values[0]! < values.slice(1).reduce((sum, value) => sum + value, 0)
        ? 'Le résultat doit être positif ou égal à zéro.' : lineArithmeticItem(op, values))
  }

  const prompt = item.prompt ?? ''
  const [a, b, c, d] = numbers(prompt)
  const subtract = prompt.includes(' − ')
  const divide = prompt.includes(' ÷ ')
  const comparison = (left: string, right: string, x: number, y: number): Output =>
    ({ left, right, answer: x < y ? '<' : x > y ? '>' : '=' })

  switch (type) {
    case 'estimation-dizaine':
    case 'estimation-centaine':
      return editor([field('Nombre à arrondir', a!)], ([value]) =>
        withCode(`${fmt(value!)} ≈`, String(roundTo(value!, type === 'estimation-dizaine' ? 10 : 100))))
    case 'estimation-somme':
    case 'estimation-difference': {
      const plus = type === 'estimation-somme'
      return editor([field('Premier nombre', a!), field('Second nombre', b!)], ([x, y]) =>
        withCode(`${fmt(x!)} ${plus ? '+' : '−'} ${fmt(y!)} ≈`,
          String(roundTo(x!, 10) + (plus ? 1 : -1) * roundTo(y!, 10))))
    }
    case REPEATED_ADDITION: {
      const terms = numbers(prompt)
      return editor([field('Nombre de cartes', terms.length, 1, REPEATED_ADDITION_MAX_CARDS), signed('Nombre sur une carte', terms[0]!)],
        ([count, value]) => {
          const term = value! < 0 ? `(${fmt(value!)})` : fmt(value!)
          return withCode(`${Array.from({ length: count! }, () => term).join(' + ')} =`, `${count} × ${term} = ${rendered(count! * value!)}`)
        })
    }
    case COMMON_NUMBER_LISTS: {
      const { commonNumberLists, a: first, b: second } = item
      if (!commonNumberLists || first == null || second == null) return
      return editor([field('Premier nombre', first, 1, COMMON_NUMBER_MAX), field('Second nombre', second, 1, COMMON_NUMBER_MAX)],
        ([x, y]) => commonNumberLists === 'multiples' && multipleBoxCount(x!, y!) > COMMON_MULTIPLE_MAX_BOXES
          ? `Le PPMC doit apparaître dans les ${COMMON_MULTIPLE_MAX_BOXES} premiers multiples de chaque nombre.`
          : commonNumberListItem(commonNumberLists, x!, y!))
    }
    case 'multiples-reconnaitre': {
      const divisorFirst = prompt.includes('un diviseur de')
      return editor([field('Nombre', (divisorFirst ? b : a)!), field('Diviseur', (divisorFirst ? a : b)!, 1)], ([x, y]) =>
        recognizeMultipleItem(x!, y!, divisorFirst ? 'diviseurs' : 'multiples'))
    }
    case 'multiples-pgcd':
    case 'multiples-ppcm': {
      const pgcd = type === 'multiples-pgcd'
      return editor([field('Premier entier', a!, 1), field('Second entier', b!, 1)], ([x, y]) =>
        withCode(`${pgcd ? 'PGDC' : 'PPMC'}(${x} ; ${y}) =`, String(pgcd ? gcd(x!, y!) : lcm(x!, y!))))
    }
    case 'fractions-identifier':
    case 'fractions-simplifier':
    case 'fractions-vers-decimal':
    case 'tcm-cfr-ex21':
      return editor([field('Numérateur', a!, 0, 9999), denominator(b!)], ([n, den]) => {
        if (type === 'fractions-identifier') {
          const askNumerator = prompt.includes('numérateur')
          return withCode(`Dans ${frac(n!, den!)}, le ${askNumerator ? 'numérateur' : 'dénominateur'} est`, String(askNumerator ? n : den))
        }
        if (type === 'fractions-simplifier') return withCode(`${frac(n!, den!)} =`, frac(...simplify(n!, den!)))
        return exact(n!, den!) ? withCode(`${frac(n!, den!)} =`, rendered(n! / den!))
          : 'Choisissez une fraction dont l’écriture décimale est exacte en six décimales.'
      })
    case 'fractions-equivalentes': {
      const missingNumerator = prompt.includes('□/')
      return editor([field('Numérateur de gauche', a!, 1, 9999), denominator(b!, 'Dénominateur de gauche'),
        field(missingNumerator ? 'Dénominateur de droite' : 'Numérateur de droite', c!, 1, 9999)], ([n, den, other]) => {
        const missing = missingNumerator ? n! * other! / den! : den! * other! / n!
        if (!Number.isInteger(missing)) return 'Ces valeurs doivent donner une fraction équivalente à termes entiers.'
        return withCode(`${n}/${den} = ${missingNumerator ? `□/${other}` : `${other}/□`}`, String(missing))
      })
    }
    case 'fractions-add':
      return editor([field('Premier numérateur', a!, 0, 9999), field('Second numérateur', c!, 0, 9999),
        denominator(b!, 'Dénominateur commun')], ([n1, n2, den]) => {
        const [n, div] = simplify(n1! + (subtract ? -1 : 1) * n2!, den!)
        return withCode(`${n1}/${den} ${subtract ? '−' : '+'} ${n2}/${den} =`, div === 1 ? String(n) : frac(n, div))
      })
    case 'fractions-mul':
    case 'fractions-div': {
      const quotient = type === 'fractions-div'
      return editor([field('Premier numérateur', a!, 0, 9999), denominator(b!, 'Premier dénominateur'),
        field('Second numérateur', c!, quotient ? 1 : 0, 9999), denominator(d!, 'Second dénominateur')], ([n1, d1, n2, d2]) => {
        const [n, div] = simplify(n1! * (quotient ? d2! : n2!), d1! * (quotient ? n2! : d2!))
        return withCode(`${n1}/${d1} ${quotient ? '÷' : '×'} ${n2}/${d2} =`, div === 1 ? String(n) : frac(n, div))
      })
    }
    case 'decimaux-mul-ligne':
    case 'decimaux-div-ligne':
    case 'relatifs-add':
    case 'relatifs-mul': {
      const isRelative = type.startsWith('relatifs')
      const op = divide ? '÷' : subtract ? '−' : prompt.includes(' × ') ? '×' : '+'
      return editor([signed('Premier nombre', a!), signed('Second nombre', b!)], ([x, y]) => {
        if (divide && !y) return 'Le diviseur doit être différent de zéro.'
        const result = op === '÷' ? x! / y! : op === '×' ? x! * y! : op === '−' ? x! - y! : x! + y!
        if (Math.abs(roundToPlaces(result, 6) - result) > 1e-9) return 'Choisissez des nombres dont le résultat est exact en six décimales.'
        const term = (v: number) => isRelative ? `(${fmt(v)})` : fmt(v)
        return withCode(`${term(x!)} ${op} ${term(y!)} =`, rendered(result))
      })
    }
    case 'proportion-notion':
      if (prompt.includes('%')) return editor([field('Pourcentage', a!, 0, 100)], ([pct]) =>
        withCode(`${pct} % =`, frac(...simplify(pct!, 100))))
      return editor([field('Numérateur', a!, 0, 9999), denominator(b!)], ([n, den]) =>
        exact(n! * 100, den!) ? withCode(`${n}/${den} =`, `${rendered(n! * 100 / den!)} %`)
          : 'Choisissez un pourcentage avec une écriture décimale exacte.')
    case 'proportion-de':
      return editor([perCent(a!), field('Quantité', b!, 0, 999999, false)], ([pct, value]) =>
        withCode(`${fmt(pct!)} % de ${fmt(value!)} =`, fmt(roundToPlaces(pct! * value! / 100, 4))))
    case 'proportion-var': {
      const increase = prompt.includes('augmenté')
      return editor([field('Quantité initiale', a!, 0, 999999, false), perCent(b!)], ([value, pct]) =>
        withCode(`${fmt(value!)} ${increase ? 'augmenté' : 'diminué'} de ${fmt(pct!)} % =`,
          fmt(roundToPlaces(value! * (1 + (increase ? 1 : -1) * pct! / 100), 4))))
    }
    case 'puissances-calcul':
    case 'puissances-10': {
      const exponents = '⁰¹²³⁴⁵⁶⁷⁸⁹'
      const exponent = exponents.indexOf(prompt.match(/[¹²³⁴⁵⁶⁷⁸⁹]/)?.[0] ?? '²')
      const isTen = type === 'puissances-10'
      return editor(isTen ? [field('Exposant', exponent, 1, 9)] :
        [field('Base', a!, 0, 999), field('Exposant', exponent, 1, 4)], ([x, y]) => {
        const base = isTen ? 10 : x!
        const power = isTen ? x! : y!
        return withCode(`${base}${exponents[power]} =`, fmt(base ** power))
      })
    }
    case 'puissances-racine':
      return editor([field('Nombre sous la racine', a!)], ([value]) => {
        const root = Math.sqrt(value!)
        return Number.isInteger(root) ? withCode(`√${value} =`, String(root)) : 'Choisissez un carré parfait.'
      })
    case 'puissances-priorite':
      return editor([field('Terme ajouté', a!), field('Premier facteur', b!), field('Second facteur', c!)], ([x, y, z]) =>
        withCode(`${fmt(x!)} + ${fmt(y!)} × ${fmt(z!)} =`, fmt(x! + y! * z!)))
    case 'addition-comparer':
    case 'soustraction-comparer': {
      const [x1, x2] = numbers(item.left ?? '')
      const [y1, y2] = numbers(item.right ?? '')
      const plus = type === 'addition-comparer'
      const sign = plus ? '+' : '−'
      return editor([field('Gauche · premier terme', x1!, 0, 999_999, false), field('Gauche · second terme', x2!, 0, 999_999, false),
        field('Droite · premier terme', y1!, 0, 999_999, false), field('Droite · second terme', y2!, 0, 999_999, false)], ([w, x, y, z]) =>
        comparison(`${fmt(w!)} ${sign} ${fmt(x!)}`, `${fmt(y!)} ${sign} ${fmt(z!)}`,
          roundToPlaces(w! + (plus ? 1 : -1) * x!, 6), roundToPlaces(y! + (plus ? 1 : -1) * z!, 6)))
    }
    case 'fractions-comparer': {
      const [x, den] = numbers(item.left ?? '')
      const [y] = numbers(item.right ?? '')
      return editor([field('Numérateur de gauche', x!, 0, 9999), field('Numérateur de droite', y!, 0, 9999),
        denominator(den!, 'Dénominateur commun')], ([n1, n2, common]) =>
        comparison(frac(n1!, common!), frac(n2!, common!), n1!, n2!))
    }
    case 'mesures-comparer-grandeurs': {
      const left = item.left ?? ''
      const right = item.right ?? ''
      const unitL = left.split(' ').at(-1) ?? ''
      const unitR = right.split(' ').at(-1) ?? ''
      const factors = { kg: 1000, g: 1, L: 1000, mL: 1, min: 60, s: 1 } as Record<string, number>
      return editor([field(`Gauche (${unitL})`, numbers(left)[0]!, 0, 999999, false),
        field(`Droite (${unitR})`, numbers(right)[0]!, 0, 999999, false)], ([x, y]) =>
        comparison(`${fmt(x!)} ${unitL}`, `${fmt(y!)} ${unitR}`,
          roundToPlaces(x! * factors[unitL]!, 6), roundToPlaces(y! * factors[unitR]!, 6)))
    }
    default:
      return undefined
  }
}
