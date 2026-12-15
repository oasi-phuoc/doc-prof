import { fmtOperand } from './column-arith'
import { int, shuffle, type Rng } from './rng'
import { calcBound, distinctRangeValues, noWorksheetValues, type NumberRange } from './difficulty'
import type { Difficulty, MathItem } from './types'

export const COMPARISON_TOPIC = 'comparaison'
export const COMPARISON_THEORY = 'math-theorie-comparaison'
export const COMPARISON_PORTRAIT_LIMIT = 15
export const comparisonTypes = {
  symbol: 'comparaison-symbole',
  girls: 'comparaison-ballons-grand',
  boys: 'comparaison-ballons-petit',
  parcels: 'comparaison-paquets',
  ascending: 'comparaison-ranger-croissant',
  descending: 'comparaison-ranger-decroissant',
  digits: 'comparaison-chiffres',
  tickets: 'comparaison-tombola',
  bricks: 'comparaison-briques',
  bags: 'comparaison-sacs',
  lotto: 'comparaison-loto',
} as const
export const isPortraitComparison = (type: string) => type === comparisonTypes.girls || type === comparisonTypes.boys
export const portraitComparisonVariants = { filles: 'Filles · Le plus grand', garcons: 'Garçons · Le plus petit' } as const
export const selectionComparisonVariants = { petits: 'Plus petits que', grands: 'Plus grands que', entre: 'Entre deux nombres' } as const
export const SELECTION_ROW_COUNTS = [1, 2, 3, 4] as const
export const BRICK_ROW_COUNTS = [...SELECTION_ROW_COUNTS, 5] as const
export const SELECTION_COLUMN_COUNTS = [2, 3, 4, 5, 6, 7, 8] as const

export function comparisonSelectionSize(rows?: number, columns?: number, brickWall = false) {
  return { rows: (brickWall ? BRICK_ROW_COUNTS : SELECTION_ROW_COUNTS).find(count => count === rows) ?? 3,
    columns: SELECTION_COLUMN_COUNTS.find(count => count === columns) ?? 4 }
}

const usesBoys = (type: string, variant?: string) => type === comparisonTypes.boys || variant === 'garcons'

export function portraitComparisonInstruction(type: string, variant?: string) {
  return usesBoys(type, variant) ? 'Pour chaque garçon, entoure la balle qui porte le plus petit nombre.'
    : 'Pour chaque fille, entoure la balle qui porte le plus grand nombre.'
}
export const COMPARISON_ASSETS = '/lib/images/maths/comparaison/'
export const REPLACEMENT_DIGITS = ['1', '2', '3', '4', '5'] as const
export const REPLACEMENT_DIGITS_INSTRUCTION = 'Placez les chiffres proposés dans les cases vides. Utilisez chaque chiffre une fois. Les nombres vont du plus petit au plus grand.'
export const LEGACY_REPLACEMENT_DIGITS_INSTRUCTION =
  `Dans chaque série, place les chiffres ${REPLACEMENT_DIGITS.join(', ')} dans les cases vides. Utilise chaque chiffre une fois. Les nombres vont du plus petit au plus grand.`

export const compareSign = (left: number, right: number) => left < right ? '<' : left > right ? '>' : '='

const comparisonAnswerTypes = new Set([
  comparisonTypes.symbol, 'puissances-comparer-ordonner', 'nombres-comparer', 'addition-comparer', 'soustraction-comparer',
  'decimaux-comparer', 'fractions-comparer', 'relatifs-comparer', 'mesures-comparer-grandeurs',
  'tpm-comparer', 'tcm-csc-ex07', 'tcm-cfr-ex04',
])

export const supportsComparisonAnswerFormat = (type: string) => comparisonAnswerTypes.has(type)

export function decimalComparisonItems(count: number, rng: Rng, range?: NumberRange): MathItem[] {
  const places = range ? range.decimals ? range.places ?? 2 : 0 : 2
  const scale = 10 ** places
  const min = Math.ceil((range?.min ?? 1) * scale - 1e-9)
  const max = Math.floor((range?.max ?? 100) * scale + 1e-9)
  if (!Number.isSafeInteger(max) || min > max) return [noWorksheetValues()]
  const positions = shuffle(rng, Array.from({ length: count }, (_, index) => index))
  const wide = Math.floor(count / 10) + Number(rng() < count % 10 / 10)
  return positions.map(position => {
    let pair: [number, number] | undefined
    let shorter = false
    if (position >= wide) {
      if (places >= 2) {
        const tenths = int(rng, 1, 9)
        const hundredths = 1 + (tenths + int(rng, 0, 7)) % 9
        const normal = 10 * tenths + hundredths
        const reversed = 10 * hundredths + tenths
        const patterns = [[10 * tenths, 10 * tenths], [10 * tenths, 10 * tenths - 1],
          [normal, reversed], [normal, normal + 1], [normal, 100 + reversed]]
        const mode = int(rng, 0, patterns.length - 1)
        const offsets = patterns[mode]!.map(offset => offset * scale / 100)
        const low = Math.ceil((min - Math.min(...offsets)) / scale)
        const high = Math.floor((max - Math.max(...offsets)) / scale)
        if (low <= high) {
          const whole = int(rng, low, high) * scale
          pair = [whole + offsets[0]!, whole + offsets[1]!]
          shorter = mode < 2
        }
      }
      if (!pair) {
        const distance = int(rng, 0, Math.min(max - min, 5))
        const first = int(rng, min, max - distance)
        pair = [first, first + distance]
      }
    }
    const [a, b] = pair ?? [int(rng, min, max), int(rng, min, max)]
    const left = fmtOperand(a / scale, shorter ? 1 : places)
    const right = fmtOperand(b / scale, places)
    return rng() < .5 ? { layout: 'compare', left, right, answer: compareSign(a, b) }
      : { layout: 'compare', left: right, right: left, answer: compareSign(b, a) }
  })
}

type Selection = { kind: 'bricks' | 'bags'; numbers: number[]; selected: number[]; arrangement?: { rows: number[][]; columns: number } }
export type ComparisonActivity =
  | { kind: 'girls' | 'boys' | 'parcels'; left: number; right: number; selected: 'left' | 'right'; portrait: number }
  | { kind: 'ordering'; ascending: boolean; numbers: number[]; solution: number[]; showCue: boolean }
  | { kind: 'digits'; digits: readonly string[]; slots: string[][]; solution: string[][]; sharedDigits?: true }
  | { kind: 'tickets'; numbers: number[]; blanks: number[] }
  | Selection
  | { kind: 'lotto'; numbers: number[]; cards: { name: string; groups: { label: string; matches: number[] }[] }[] }

function distinct(rng: Rng, count: number, from: number, to: number) {
  return shuffle(rng, Array.from({ length: to - from + 1 }, (_, i) => from + i)).slice(0, count)
}

function item(comparison: ComparisonActivity, answer: string, prompt?: string): MathItem {
  return { layout: 'comparison-activity', comparison, prompt, answer }
}

function missingDigits(rng: Rng, index: number) {
  const anchor = index % 2 === 0 ? -1 : int(rng, 1, 3)
  const candidates = REPLACEMENT_DIGITS.map((_, i) => i).filter(i => i !== anchor && i !== anchor - 1)
  const doubleBlank = anchor < 0 ? -1 : shuffle(rng, candidates)[0]!
  const solution = REPLACEMENT_DIGITS.map((tens, i) => {
    // Deux terminaisons en 9 autour de la borne fixent les dizaines restantes.
    const unit = i === anchor || i === anchor - 1 ? '9'
      : i === doubleBlank ? REPLACEMENT_DIGITS[anchor]! : String(int(rng, 0, 9))
    return [tens, unit]
  })
  const slots = solution.map(([tens, unit], i) => i === anchor ? [tens!, unit!] : ['', i === doubleBlank ? '' : unit!])
  return item({ kind: 'digits', slots, digits: REPLACEMENT_DIGITS, solution, sharedDigits: true },
    solution.map((value) => value.join('')).join(' < '))
}

const selectionInstructions = [
  (target: string, low: number) => `${target} plus petits que ${low}.`,
  (target: string, low: number) => `${target} plus grands que ${low}.`,
  (target: string, low: number, high: number) => `${target} plus grands que ${low} et plus petits que ${high}.`,
]
function selectionRows(numbers: number[], columns: number, staggered: boolean) {
  const rows: number[][] = []
  for (let offset = 0; offset < numbers.length;) {
    const length = columns - (staggered ? rows.length % 2 : 0)
    rows.push(numbers.slice(offset, offset + length))
    offset += length
  }
  return rows
}

export function comparisonSelectionLayout(activity: Selection) {
  const columns = activity.kind === 'bricks' ? 4 : 5
  return activity.arrangement ?? { columns, rows: selectionRows(activity.numbers, columns, activity.kind === 'bricks') }
}

function comparisonSelection(kind: Selection['kind'], rng: Rng, max: number, variant?: string, gridRows?: number, gridColumns?: number, range?: NumberRange) {
  const staggered = kind === 'bricks'
  const { rows, columns } = comparisonSelectionSize(gridRows, gridColumns, staggered)
  const total = rows * columns - (staggered ? Math.floor(rows / 2) : 0)
  const rule = variant === 'grands' ? 1 : variant === 'entre' ? 2 : 0
  const min = range ? Math.ceil(range.min) : 1
  const span = max - min
  if (span < (rule === 2 ? 3 : 1)) return noWorksheetValues()
  const low = rule === 1 ? int(rng, min, Math.min(max - 1, min + Math.floor(span * .52)))
    : int(rng, min + Math.max(1, Math.floor(span * .38)), Math.max(min + 1, min + Math.floor(span * .52)))
  const high = Math.min(max, low + int(rng, Math.max(2, Math.floor(span * .24)), Math.max(2, Math.floor(span * .34))))
  const matches = (value: number) => rule === 0 ? value < low : rule === 1 ? value > low : low < value && value < high
  const desired = Math.ceil(total / 2)
  const selected = rule === 0 ? distinctRangeValues(rng, desired, min, low - 1)
    : rule === 1 ? distinctRangeValues(rng, desired, low + 1, max) : distinctRangeValues(rng, desired, low + 1, high - 1)
  const others = rule === 0 ? distinctRangeValues(rng, total, low, max)
    : rule === 1 ? distinctRangeValues(rng, total, min, low)
      : shuffle(rng, [...distinctRangeValues(rng, total, min, low), ...distinctRangeValues(rng, total, high, max)])
  if (!selected.length || !others.length) return noWorksheetValues()
  const chosen = [...selected, ...others.slice(0, total - selected.length)]
  while (chosen.length < total) chosen.push(chosen[int(rng, 0, chosen.length - 1)]!)
  const numbers = shuffle(rng, chosen)
  const target = staggered ? 'Entoure les nombres' : 'Colorie les sacs qui portent des nombres'
  return item({ kind, numbers, selected, arrangement: { rows: selectionRows(numbers, columns, staggered), columns } },
    numbers.filter(matches).join(', '), selectionInstructions[rule]!(target, low, high))
}

const names = ['Natacha', 'Sara', 'Daniel', 'Amira', 'Bao', 'Noé', 'Lina', 'Tiago', 'Noor']
function lotto(rng: Rng) {
  const numbers = shuffle(rng, [
    ...distinct(rng, 2, 12, 19), ...distinct(rng, 2, 24, 48),
    ...distinct(rng, 2, 52, 68), ...distinct(rng, 2, 72, 78), ...distinct(rng, 2, 82, 99),
  ])
  const rules = [
    [{ label: 'Plus petit que 50', test: (n: number) => n < 50 },
      { label: 'De 61 à 70', test: (n: number) => n >= 61 && n <= 70 },
      { label: 'Plus grand que 70 et plus petit que 90', test: (n: number) => n > 70 && n < 90 }],
    [{ label: 'Plus grand que 80', test: (n: number) => n > 80 },
      { label: 'Plus petit que 60', test: (n: number) => n < 60 },
      { label: 'Plus grand que 60 et plus petit que 70', test: (n: number) => n > 60 && n < 70 }],
    [{ label: 'Plus petit que 20', test: (n: number) => n < 20 },
      { label: 'De 20 à 49', test: (n: number) => n >= 20 && n < 50 },
      { label: 'Plus grand que 70 et plus petit que 80', test: (n: number) => n > 70 && n < 80 }],
    [{ label: 'Plus petit que 25', test: (n: number) => n < 25 },
      { label: 'De 45 à 63', test: (n: number) => n >= 45 && n <= 63 },
      { label: 'Plus grand que 74', test: (n: number) => n > 74 }],
  ]
  const cards = shuffle(rng, names).slice(0, rules.length).map((name, i) => {
    const groups = rules[i]!.map(({ label, test }) => ({ label, matches: numbers.filter(test) }))
    const placed = new Set(groups.flatMap(({ matches }) => matches))
    groups.push({ label: 'Ne peut pas être placé', matches: numbers.filter((n) => !placed.has(n)) })
    return { name, groups }
  })
  const counts = cards.map(({ groups }) => groups.slice(0, -1).reduce((sum, { matches }) => sum + matches.length, 0))
  const answer = cards.filter((_, i) => counts[i] === Math.max(...counts)).map(({ name }) => name).join(', ')
  return { ...item({ kind: 'lotto', numbers, cards }, answer), hideItemNumber: true }
}

export function comparisonItems(type: string, count: number, rng: Rng, variant?: string, gridRows?: number, gridColumns?: number,
  difficulty: Difficulty = 'facile', range?: NumberRange): MathItem[] | undefined {
  const entry = Object.entries(comparisonTypes).find(([, id]) => id === type)
  if (!entry) return
  const portraits = isPortraitComparison(type)
  const kind = portraits ? usesBoys(type, variant) ? 'boys' : 'girls' : entry[0] as keyof typeof comparisonTypes
  const min = range ? Math.ceil(range.min) : 1
  const max = range ? Math.floor(range.max) : calcBound(difficulty)
  if (range && max - min < (kind === 'tickets' ? 6 : 1)) return [noWorksheetValues()]
  const usedPairs = new Set<string>()
  const portraitPairs = portraits && !range ? shuffle(rng, Array.from({ length: 28 }, (_, i) => i + 2).flatMap(left =>
    Array.from({ length: 30 - left }, (_, i) => [left, left + i + 1] as const))) : []
  return Array.from({ length: portraits ? Math.min(count, COMPARISON_PORTRAIT_LIMIT) : count }, (_, index) => {
    if (kind === 'symbol') {
      if (range) {
        const [left, other] = distinctRangeValues(rng, 2, min, max) as [number, number]
        const right = index % 4 === 2 ? left : other
        return { layout: 'compare', left: String(left), right: String(right), answer: compareSign(left, right), cscTask: { kind: 'compare-line' } }
      }
      const left = int(rng, 1, index < 5 ? max * .3 : max)
      const right = index % 4 === 2 ? left : left + (left < max / 2 ? 1 : -1) * int(rng, 1, max * .12)
      const [a, b] = rng() < .5 ? [right, left] : [left, right]
      return { layout: 'compare', left: String(a), right: String(b), answer: compareSign(a, b), cscTask: { kind: 'compare-line' } }
    }
    if (kind === 'girls' || kind === 'boys' || kind === 'parcels') {
      let numbers: number[]
      if (range) {
        for (let attempt = 0; ; attempt++) {
          numbers = distinctRangeValues(rng, 2, min, max)
          const key = numbers.toSorted((a, b) => a - b).join('/')
          if (!usedPairs.has(key) || attempt === 24) { usedPairs.add(key); break }
        }
      } else numbers = kind === 'parcels' ? distinct(rng, 2, max / 10, max) : shuffle(rng, portraitPairs[index]!)
      const [left, right] = numbers as [number, number]
      const pickLeft = kind === 'boys' ? left < right : left > right
      return { ...item({ kind, left, right, selected: pickLeft ? 'left' : 'right', portrait: portraits ? index : 0 }, String(pickLeft ? left : right)),
        ...(portraits ? { hideItemNumber: true } : {}) }
    }
    if (kind === 'ascending' || kind === 'descending') {
      const ascending = kind === 'ascending'
      const length = [6, 7, 9][index % 3]!
      const numbers = range ? distinctRangeValues(rng, length, min, max) : distinct(rng, length, 1, index % 3 === 0 ? max * .24 : max)
      const solution = [...numbers].sort((a, b) => ascending ? a - b : b - a)
      return item({ kind: 'ordering', ascending, numbers, solution, showCue: index === 0 }, solution.join(ascending ? ' < ' : ' > '))
    }
    if (kind === 'digits') return missingDigits(rng, index)
    if (kind === 'tickets') {
      const numbers = range ? distinctRangeValues(rng, 7, min, max).sort((a, b) => a - b) : [int(rng, 3, max - 36)]
      while (numbers.length < 7) numbers.push(numbers.at(-1)! + int(rng, 2, 6))
      return item({ kind, numbers, blanks: [1, 2, 4, 6] }, numbers.join(' < '), `${names[index % names.length]} classe ses billets.`)
    }
    if (kind === 'bricks' || kind === 'bags') return comparisonSelection(kind, rng, max, variant, gridRows, gridColumns, range)
    return lotto(rng)
  })
}
