import { createRng, int, pick, shuffle, type Rng } from './rng'
import { gcd } from './column-arith'
import type { ExerciseType } from './types'

export const NUMBER_CROSSWORDS_TOPIC = 'nombres-croises'
export const NUMBER_CROSSWORDS = 'nombres-croises-series'
export const NUMBER_CROSSWORDS_COUNT = 50
export const NUMBER_CROSSWORD_COLORS = ['vertes', 'roses', 'bleues', 'jaunes'] as const
type CrosswordColor = typeof NUMBER_CROSSWORD_COLORS[number]

export function numberCrosswordInstruction(color: CrosswordColor = NUMBER_CROSSWORD_COLORS[0]): string {
  return `Lisez les indices. Inscrivez un seul chiffre dans chacune des cases ${color}. Les cases grises séparent les nombres.`
}
export const numberCrosswordExercise: ExerciseType = {
  id: NUMBER_CROSSWORDS, topic: NUMBER_CROSSWORDS_TOPIC, label: 'Compléter une grille',
  instruction: numberCrosswordInstruction(),
  description: 'Compléter une grille de nombres croisés à l’aide des indices.',
  visual: 'texte', preferredCount: 1, maxCount: 1, preferredColumns: 1, supportsNumberRange: false,
}

type Entry = { label: string; cells: number[] }
type Clue = { text: string; candidates: string[] }
export type NumberCrossword = { cells: (number | null)[]; horizontal: { label: string; text: string }[]; vertical: { label: string; text: string }[] }
export type NumberCrosswordSeries = { number: number; grids: NumberCrossword[]; color?: CrosswordColor }

// Les grilles sont regroupées par deux, comme dans les quatre fiches de référence.
const masks = [
  ['#..# .... ..#. #...', '...# ..#. ##.. #...'],
  ['.... .##. #... ...#', '##.. ...# .... ....'],
  ['.#.# ##.. .... ....', '#... .#.. .#.. .#..'],
  ['.#.. .#.. ..#. ....', '#..# .... ..#. #...'],
] as const

const digits = (n: number) => [...String(n)].map(Number)
const sum = (n: number) => digits(n).reduce((total, digit) => total + digit, 0)
const product = (n: number) => digits(n).reduce((total, digit) => total * digit, 1)
const prime = (n: number) => {
  if (n < 2) return false
  for (let divisor = 2; divisor * divisor <= n; divisor++) if (n % divisor === 0) return false
  return true
}
const palindrome = (n: number) => String(n) === digits(n).reverse().join('')
const consecutive = (n: number) => digits(n).every((digit, i, list) => !i || digit === list[i - 1] + 1)

function segments(mask: string, vertical: boolean): Entry[] {
  return Array.from({ length: 4 }, (_, i) => {
    const groups: number[][] = []
    let active: number[] | undefined
    for (let j = 0; j < 4; j++) {
      const index = vertical ? j * 4 + i : i * 4 + j
      if (mask[index] === '#') active = undefined
      else {
        if (!active) groups.push(active = [])
        active.push(index)
      }
    }
    return groups.map((cells, group) => ({ label: String.fromCharCode((vertical ? 69 : 65) + i) + (groups.length > 1 ? group + 1 : ''), cells }))
  }).flat()
}

function strongClue(target: number, rng: Rng): string {
  const offset = int(rng, 2, 18)
  if (target < 2) return `${target + offset} − ${offset}`
  const clues = [`${target + offset} − ${offset}`, `La moitié de ${2 * target}`,
    `Le plus grand diviseur commun de ${target * 2} et ${target * 3}.`]
  if (target > 5) {
    const base = int(rng, 2, Math.min(12, Math.floor(Math.sqrt(target))))
    clues.push(`${base}² + ${target - base ** 2}`)
    const divisor = [2, 3, 4, 5, 6, 7, 8, 9].find(n => target % n === 0 && target / n > 1)
    if (divisor) {
      const other = target / divisor
      clues.push(`${divisor} × ${other}`)
      if (gcd(divisor, other) === 1) clues.push(`Le plus petit commun multiple de ${divisor} et ${other}.`)
    }
  }
  if (prime(target)) clues.push(`Le seul nombre premier entre ${target - 1} et ${target + 1}.`)
  if (Number.isInteger(Math.sqrt(target))) clues.push(`Le carré de ${Math.sqrt(target)}.`)
  return pick(rng, clues)
}

function weakClue(target: number, length: number, rng: Rng): Clue {
  const parity = target % 2
  const options: { text: string; matches: (value: number) => boolean }[] = [
    { text: parity ? 'Un nombre impair.' : 'Un nombre pair.', matches: n => n % 2 === parity },
  ]
  if (length > 1) {
    options.push({ text: `La somme de ses chiffres est ${sum(target)}.`, matches: n => sum(n) === sum(target) })
    if (product(target) > 0) options.push({ text: `Le produit de ses chiffres est ${product(target)}.`, matches: n => product(n) === product(target) })
    if (palindrome(target)) options.push({ text: 'Un palindrome. Il se lit pareil dans les deux sens.', matches: palindrome })
    if (consecutive(target)) options.push({ text: 'Ses chiffres se suivent dans l’ordre croissant.', matches: consecutive })
  }
  if (prime(target)) options.push({ text: 'Un nombre premier.', matches: prime })
  if (Number.isInteger(Math.sqrt(target))) options.push({ text: 'Un carré parfait.', matches: n => Number.isInteger(Math.sqrt(n)) })
  const divisors = [2, 3, 4, 5, 6, 7, 8, 9, 11].filter(n => target % n === 0 && target !== 0)
  if (divisors.length) {
    const divisor = pick(rng, divisors)
    options.push({ text: `Un multiple de ${divisor}.`, matches: n => n % divisor === 0 })
  }
  const { text, matches } = pick(rng, options)
  const candidates: string[] = []
  for (let n = length === 1 ? 0 : 10 ** (length - 1); n < 10 ** length; n++) if (matches(n)) candidates.push(String(n))
  return { text, candidates }
}

function propagate(entries: Entry[], clues: Clue[]) {
  const possible = entries.map((_, index) => clues[index].candidates)
  const intersections = entries.flatMap((entry, a) => entries.flatMap((other, b) => {
    const pa = entry.cells.findIndex(cell => other.cells.includes(cell))
    return b > a && pa >= 0 ? [{ a, b, pa, pb: other.cells.indexOf(entry.cells[pa]) }] : []
  }))
  let changed: boolean
  do {
    changed = false
    for (const { a, b, pa, pb } of intersections) {
      const allowedA = new Set(possible[a].map(candidate => candidate[pa]))
      const allowedB = new Set(possible[b].map(candidate => candidate[pb]))
      const nextA = possible[a].filter(candidate => allowedB.has(candidate[pa]))
      const nextB = possible[b].filter(candidate => allowedA.has(candidate[pb]))
      changed ||= nextA.length !== possible[a].length || nextB.length !== possible[b].length
      possible[a] = nextA
      possible[b] = nextB
    }
  } while (changed)
  return possible
}

function generateGrid(rawMask: string, rng: Rng): NumberCrossword {
  const mask = rawMask.replaceAll(' ', '')
  const horizontal = segments(mask, false)
  const vertical = segments(mask, true)
  const entries = [...horizontal, ...vertical]
  const leading = new Set(entries.filter(entry => entry.cells.length > 1).map(entry => entry.cells[0]))
  const cells = [...mask].map((cell, index) => cell === '#' ? null : int(rng, leading.has(index) ? 1 : 0, 9))
  const pattern = pick(rng, entries.filter(({ cells }) => cells.length >= 2))
  const ascending = int(rng, 0, 1) === 0
  const start = int(rng, 1, 10 - pattern.cells.length)
  pattern.cells.forEach((cell, index) => { cells[cell] = start + (ascending ? index : Math.min(index, pattern.cells.length - 1 - index)) })
  const targets = entries.map(entry => Number(entry.cells.map(index => cells[index]).join('')))
  const reveal = (index: number): Clue => ({ text: strongClue(targets[index], rng), candidates: [String(targets[index])] })
  const anchors = new Set(shuffle(rng, entries.map((_, i) => i)).slice(0, Math.floor(entries.length / 3)))
  const clues = entries.map((entry, index) => anchors.has(index) ? reveal(index) : weakClue(targets[index], entry.cells.length, rng))
  while (true) {
    const possible = propagate(entries, clues)
    const ambiguous = possible.findIndex(domain => domain.length > 1)
    if (ambiguous < 0) break
    clues[ambiguous] = reveal(ambiguous)
  }
  const labelled = entries.map(({ label }, index) => ({ label, text: clues[index].text }))
  return { cells, horizontal: labelled.slice(0, horizontal.length), vertical: labelled.slice(horizontal.length) }
}

export function numberCrosswordSeries(number: number): NumberCrosswordSeries {
  const seed = Math.max(1, Math.min(NUMBER_CROSSWORDS_COUNT, Math.trunc(number) || 1))
  const rng = createRng(0x41329 + seed * 62591)
  return { number: seed, grids: masks[(seed - 1) % masks.length].map(mask => generateGrid(mask, rng)) }
}

export function drawNumberCrossword(rng: Rng): NumberCrosswordSeries {
  const series = numberCrosswordSeries(int(rng, 1, NUMBER_CROSSWORDS_COUNT))
  return { ...series, grids: [pick(rng, series.grids)], color: pick(rng, NUMBER_CROSSWORD_COLORS) }
}

export function numberCrosswordAnswers(series: NumberCrosswordSeries): string {
  return series.grids.map(grid => {
    const mask = grid.cells.map(n => n === null ? '#' : '.').join('')
    return segments(mask, false).map(({ label, cells }) => `${label} = ${cells.map(cell => grid.cells[cell]).join('')}`).join(' · ')
  }).join('\n')
}
