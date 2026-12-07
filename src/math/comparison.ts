import { int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const COMPARISON_TOPIC = 'comparaison'
export const COMPARISON_THEORY = 'math-theorie-comparaison'
export const COMPARISON_PORTRAIT_LIMIT = 8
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
export const COMPARISON_ASSETS = '/lib/images/maths/comparaison/'

export const compareSign = (left: number, right: number) => left < right ? '<' : left > right ? '>' : '='

type Selection = { kind: 'bricks' | 'bags'; numbers: number[]; selected: number[] }
export type ComparisonActivity =
  | { kind: 'girls' | 'boys' | 'parcels'; left: number; right: number; selected: 'left' | 'right'; portrait: number }
  | { kind: 'ordering'; ascending: boolean; numbers: number[]; solution: number[]; showCue: boolean }
  | { kind: 'digits'; digits: string[]; slots: string[][]; solution: string[][] }
  | { kind: 'tickets'; numbers: number[]; blanks: number[] }
  | Selection
  | { kind: 'lotto'; numbers: number[]; cards: { name: string; groups: { label: string; matches: number[] }[] }[] }

function distinct(rng: Rng, count: number, from: number, to: number) {
  return shuffle(rng, Array.from({ length: to - from + 1 }, (_, i) => from + i)).slice(0, count)
}

function item(comparison: ComparisonActivity, answer: string, prompt?: string): MathItem {
  return { layout: 'comparison-activity', comparison, prompt, answer }
}

function countDigitSolutions(slots: string[][], available: string[]) {
  const blanks = slots.flatMap((digits, number) => digits.flatMap((digit, position) => digit ? [] : [{ number, position }]))
  const working = slots.map((digits) => [...digits])
  let solutions = 0
  function visit(index: number, remaining: string[]) {
    if (solutions > 1) return
    if (index === blanks.length) {
      const numbers = working.map((digits) => Number(digits.join('')))
      if (numbers.every((value, i) => value >= 10 && (i === 0 || value > numbers[i - 1]!))) solutions++
      return
    }
    const { number, position } = blanks[index]!
    for (const digit of new Set(remaining)) {
      if (position === 0 && digit === '0') continue
      working[number]![position] = digit
      const left = [...remaining]
      left.splice(left.indexOf(digit), 1)
      visit(index + 1, left)
    }
  }
  visit(0, available)
  return solutions
}

function missingDigits(rng: Rng, index: number) {
  const length = index % 3 === 0 ? 3 : index % 3 === 1 ? 4 : 5
  for (let attempt = 0; attempt < 150; attempt++) {
    const values = distinct(rng, length, 11, 89).sort((a, b) => a - b)
    const solution = values.map((value) => String(value).split(''))
    const slots = solution.map((digits) => digits.map((digit, position) => position === 0 ? '' : digit))
    slots.forEach((digits, i) => {
      if (attempt < 100 && rng() < .45) {
        digits[0] = solution[i]![0]!
        digits[1] = ''
      }
    })
    const digits = shuffle(rng, solution.flatMap((value, i) => value.filter((_, j) => !slots[i]![j])))
    if (countDigitSolutions(slots, digits) === 1) return item({ kind: 'digits', slots, digits, solution }, values.join(' < '))
  }
  const tens = distinct(rng, length, 1, 9).sort((a, b) => a - b).map(String)
  const units = Array.from({ length }, () => String(int(rng, 0, 9)))
  const solution = tens.map((digit, i) => [digit, units[i]!])
  return item({ kind: 'digits', slots: units.map((digit) => ['', digit]), digits: shuffle(rng, tens), solution },
    solution.map((value) => value.join('')).join(' < '))
}

const selectionInstructions = [
  (low: number) => `Entoure les nombres plus petits que ${low}.`,
  (low: number) => `Entoure les nombres plus grands que ${low}.`,
  (low: number, high: number) => `Entoure les nombres plus grands que ${low} et plus petits que ${high}.`,
  (low: number, high: number) => `Entoure les nombres plus petits que ${low} ou plus grands que ${high}.`,
]
function selection(rng: Rng, index: number, kind: Selection['kind']) {
  const low = int(rng, 28, 52)
  const high = low + int(rng, 19, 32)
  const rule = index % selectionInstructions.length
  const numbers = shuffle(rng, [
    ...distinct(rng, 3, 10, low - 1), low,
    ...distinct(rng, 3, low + 1, high - 1), high,
    ...distinct(rng, 2, high + 1, 99),
  ])
  const selected = numbers.filter((value) =>
    rule === 0 ? value < low : rule === 1 ? value > low : rule === 2 ? value > low && value < high : value < low || value > high)
  return item({ kind, numbers, selected }, selected.join(', '), selectionInstructions[rule]!(low, high))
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
  ]
  const cards = shuffle(rng, names).slice(0, rules.length).map((name, i) => {
    const groups = rules[i]!.map(({ label, test }) => ({ label, matches: numbers.filter(test) }))
    const placed = new Set(groups.flatMap(({ matches }) => matches))
    groups.push({ label: 'Ne peut pas être placé', matches: numbers.filter((n) => !placed.has(n)) })
    return { name, groups }
  })
  const counts = cards.map(({ groups }) => groups.slice(0, -1).reduce((sum, { matches }) => sum + matches.length, 0))
  const answer = cards.filter((_, i) => counts[i] === Math.max(...counts)).map(({ name }) => name).join(', ')
  return item({ kind: 'lotto', numbers, cards }, answer)
}

export function comparisonItems(type: string, count: number, rng: Rng): MathItem[] | undefined {
  const entry = Object.entries(comparisonTypes).find(([, id]) => id === type)
  if (!entry) return
  const kind = entry[0] as keyof typeof comparisonTypes
  const portraits = isPortraitComparison(type)
  return Array.from({ length: portraits ? Math.min(count, COMPARISON_PORTRAIT_LIMIT) : count }, (_, index) => {
    if (kind === 'symbol') {
      const left = int(rng, 1, index < 5 ? 30 : 99)
      const right = index % 4 === 2 ? left : left + (left < 50 ? 1 : -1) * int(rng, 1, 12)
      const [a, b] = rng() < .5 ? [right, left] : [left, right]
      return { layout: 'compare', left: String(a), right: String(b), answer: compareSign(a, b), cscTask: { kind: 'compare-line' } }
    }
    if (kind === 'girls' || kind === 'boys' || kind === 'parcels') {
      const [left, right] = distinct(rng, 2, kind === 'parcels' ? 10 : 2, kind === 'parcels' ? 99 : 30) as [number, number]
      const pickLeft = kind === 'boys' ? left < right : left > right
      return { ...item({ kind, left, right, selected: pickLeft ? 'left' : 'right', portrait: index % 2 }, String(pickLeft ? left : right)),
        ...(portraits ? { hideItemNumber: true } : {}) }
    }
    if (kind === 'ascending' || kind === 'descending') {
      const ascending = kind === 'ascending'
      const length = [6, 7, 9][index % 3]!
      const numbers = distinct(rng, length, 1, index % 3 === 0 ? 24 : 99)
      const solution = [...numbers].sort((a, b) => ascending ? a - b : b - a)
      return item({ kind: 'ordering', ascending, numbers, solution, showCue: index === 0 }, solution.join(ascending ? ' < ' : ' > '))
    }
    if (kind === 'digits') return missingDigits(rng, index)
    if (kind === 'tickets') {
      const start = int(rng, 3, 61)
      const numbers = [start]
      while (numbers.length < 7) numbers.push(numbers.at(-1)! + int(rng, 2, 6))
      return item({ kind, numbers, blanks: [1, 2, 4, 6] }, numbers.join(' < '), `${names[index % names.length]} classe ses billets.`)
    }
    if (kind === 'bricks' || kind === 'bags') return selection(rng, index, kind)
    return lotto(rng)
  })
}
