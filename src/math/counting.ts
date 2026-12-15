import { fmt } from './column-arith'
import { numberToFrench } from '@/francais/french-numbers'
import { noWorksheetValues, type NumberRange } from './difficulty'
import { createRng, int, shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const countingTypes = {
  dots: 'compter-points-a-relier',
  bubbles: 'compter-bulles',
  arrow: 'compter-bonne-place',
  decimalArrow: 'decimaux-bonne-place',
  interval: 'compter-pas-graduation',
  french: 'compter-en-francais',
  matching: 'denombrement-relier',
  write: 'denombrement-ecrire',
  choice: 'denombrement-entourer',
  tiles: 'denombrement-carrelages',
} as const
export const FRENCH_COUNTING_CASES = 25
export const FRENCH_COUNTING_INSTRUCTION = 'Écrivez les nombres en lettres dans la grille. Suivez les flèches. Mettez une lettre par case. Aidez-vous des mots proposés sous la grille.'
export const NUMBER_LINE_COUNTING_VARIANTS = {
  bulles: { type: countingTypes.bubbles, instruction: 'Chaque graduation vaut 1. Observez les nombres déjà écrits. Complétez les bulles vides.' },
  ecart: { type: countingTypes.interval, instruction: 'Observez les nombres déjà écrits. Écrivez le pas dans le rond, puis complétez les étiquettes.' },
} as const
export const DECIMAL_LINE_KNOWN_COUNTS = [2, 3, 4, 5, 6, 7, 8, 9, 10] as const
const DECIMAL_LINE_ANGLES = [0, 10, -10] as const
type DecimalLineAngle = typeof DECIMAL_LINE_ANGLES[number]

export const MATCHING_PAIRS_DEFAULT = 6
export const MATCHING_PAIRS_MAX = 12
export const NUMBER_WRITING_VARIANTS = {
  ecrire: 'Écrire le nombre', entourer: 'Entourer le nombre', completer: 'Compléter les dizaines et les unités',
} as const
export type NumberWritingVariant = keyof typeof NUMBER_WRITING_VARIANTS
export const NUMBER_WRITING_INSTRUCTIONS: Record<NumberWritingVariant, string> = {
  ecrire: 'Lisez les dizaines et les unités. Écrivez le nombre dans le cadre.',
  entourer: 'Lisez les dizaines et les unités. Entourez le nombre qui correspond.',
  completer: 'Lisez le nombre. Complétez les cases des dizaines et des unités.',
}
export const NUMBER_CHOICE_COUNTS = [3, 4, 5] as const
export const countingChoices = (count?: number) => NUMBER_CHOICE_COUNTS.find(option => option === count) ?? 5

export function numberWritingVariant(variant?: string): NumberWritingVariant {
  return variant === 'entourer' || variant === 'completer' ? variant : 'ecrire'
}

export function matchingPairCount(count: number) {
  return count < 2 ? MATCHING_PAIRS_DEFAULT : Math.min(MATCHING_PAIRS_MAX, count)
}

export type CrosswordWord = { number: number; word: string; x: number; y: number; dx: 0 | 1; dy: 0 | 1 }
const key = (x: number, y: number) => `${x},${y}`
const crosswordText = (number: number) => numberToFrench(number).replace(/[^\p{L}]/gu, '').toUpperCase()
export type CountingActivity =
  | { kind: 'dots'; scene: number; variant?: number; start?: number }
  | { kind: 'line'; form: 'bubbles' | 'arrow' | 'interval'; start: number; step: number; graduations: number; known: number[]; blanks: number[]; slope: number; slopePercent?: number; decimalScale?: number; angle?: DecimalLineAngle }
  | { kind: 'french'; caseIndex: number; words: CrosswordWord[]; bank: number[] }
  | { kind: 'matching'; left: NumberReading[]; right: NumberReading[] }
  | { kind: 'place'; form: 'write' | 'choice' | 'tiles'; value: number; reversed: boolean; hideParts: boolean; candidates: number[];
      showExample: boolean; writingVariant?: NumberWritingVariant }

type NumberReading = { value: number; display: 'number' | 'words' | 'parts' | 'blocks' }
type Point = readonly [number, number]
export const dotScenes: readonly { name: string; points: readonly Point[]; decoration: string }[] = [
  { name: 'Dinosaure', points: [[34,155],[52,151],[72,143],[94,137],[115,130],[133,108],[156,93],[174,91],[195,100],[209,86],[217,60],[215,42],[225,24],[248,22],[268,28],[284,42],[271,54],[247,52],[247,73],[245,97],[235,120],[226,137],[238,155],[234,173],[207,173],[198,155],[177,148],[159,157],[150,175],[120,176],[111,152],[80,158],[59,160]],
    decoration: 'M12 190Q30 175 51 190 M272 186l39-46 16 12 22-33 35 68 M287 185l11-11m-7 13 25-9 M39 95l6-15 6 15m-6-11v15 M310 50q5-8 10 0q5-8 10 0 M75 46q9-8 18 0q9-8 18 0' },
  { name: 'Baleine', points: [[28,66],[48,59],[75,58],[99,63],[125,75],[148,81],[171,78],[193,71],[215,62],[239,59],[263,61],[286,68],[310,80],[325,95],[329,116],[315,132],[293,145],[267,152],[242,156],[214,158],[189,157],[168,149],[144,137],[125,119],[108,100],[80,106],[56,113],[34,112],[53,95],[54,81]],
    decoration: 'M13 147q10-8 20 0t20 0 M47 179q12-8 24 0t24 0m228-4q12-8 24 0t24 0 M270 45q-3-16-20-23m21 21q6-22 21-28m-7 30q12-14 22-11 M303 98h.3' },
  { name: 'Fusée', points: [[143,177],[157,163],[161,144],[150,130],[163,112],[182,98],[187,78],[194,59],[204,44],[218,29],[236,17],[253,31],[267,47],[277,67],[283,90],[303,104],[318,123],[320,142],[305,153],[287,150],[277,139],[266,151],[260,170],[250,191],[237,178],[224,193],[214,173],[208,154],[196,142],[175,155]],
    decoration: 'M236 69a15 15 0 1 0 .1 0 M68 104h16m-8-8v16 M113 58h15m-7-7v14 M344 65h14m-7-7v14 M336 185h15m-7-7v14 M97 162a13 13 0 1 0 .1 0' },
]

export const DOT_COUNTING_CASES = 25

export function countingDotPattern(sceneIndex: number, variant?: number) {
  const scene = dotScenes[sceneIndex] ?? dotScenes[0]!
  if (variant == null) return { ...scene, start: 1, mirrored: false }
  const round = Math.floor(variant / dotScenes.length)
  const size = [24, 26, 28, 30][round % 4]!
  const start = 1 + round * 5
  const offset = (round * 3) % scene.points.length
  const points = Array.from({ length: size }, (_, i) =>
    scene.points[(offset + Math.floor(i * scene.points.length / size)) % scene.points.length]!)
  return { ...scene, points, start, mirrored: round % 2 === 1 }
}

function crossword(caseIndex: number, requested?: readonly number[]) {
  const rng = createRng(1069 + (caseIndex + 1) * 109231)
  const pool = requested ?? shuffle(rng, Array.from({ length: 101 }, (_, number) => number))
  const board = new Map<string, { letter: string; across?: boolean; down?: boolean }>()
  const words: CrosswordWord[] = []
  function add(word: CrosswordWord) {
    words.push(word)
    for (const [i, letter] of Array.from(word.word).entries()) {
      const id = key(word.x + i * word.dx, word.y + i * word.dy)
      board.set(id, { ...board.get(id), letter, [word.dx ? 'across' : 'down']: true })
    }
  }
  const initial = pool.find((number) => crosswordText(number).length === 6 + caseIndex % 4) ?? pool[0]!
  add({ number: initial, word: crosswordText(initial), x: 4, y: 7, dx: 1, dy: 0 })
  while (words.length < (requested?.length ?? 8)) {
    const candidates: { word: CrosswordWord; score: number }[] = []
    for (const number of pool) {
      const word = crosswordText(number)
      if (words.some((entry) => entry.number === number) || !requested && word.length > 11) continue
      for (const entry of words) {
        const dx = entry.dy, dy = entry.dx
        const axis = dx ? 'across' : 'down'
        for (const [i, letter] of Array.from(word).entries()) {
          for (const [j, other] of Array.from(entry.word).entries()) {
            if (letter !== other) continue
            const x = entry.x + j * entry.dx - i * dx
            const y = entry.y + j * entry.dy - i * dy
            if (x < 0 || y < 0 || x + dx * (word.length - 1) > 14 || y + dy * (word.length - 1) > 14 ||
                board.has(key(x - dx, y - dy)) || board.has(key(x + dx * word.length, y + dy * word.length))) continue
            let crosses = 0
            const allowed = Array.from(word).every((char, k) => {
              const xx = x + dx * k, yy = y + dy * k
              const cell = board.get(key(xx, yy))
              if (cell) {
                if (cell.letter !== char || cell[axis]) return false
                crosses++
                return true
              }
              return !board.has(key(xx + dy, yy + dx)) && !board.has(key(xx - dy, yy - dx))
            })
            if (allowed) candidates.push({ word: { number, word, x, y, dx, dy }, score: 3 * crosses + rng() * 2 })
          }
        }
      }
    }
    candidates.sort((a, b) => b.score - a.score)
    if (!candidates[0]) break
    add(candidates[0].word)
  }
  const used = new Set(words.map(({ number }) => number))
  const minX = Math.min(...words.map(({ x }) => x)), minY = Math.min(...words.map(({ y }) => y))
  const placed = words.map((word) => ({ ...word, x: word.x - minX, y: word.y - minY }))
  if (requested) {
    const nextRow = Math.max(...placed.map(({ word, y, dy }) => y + (word.length - 1) * dy)) + 2
    const remaining = requested.filter(number => !used.has(number))
    remaining.forEach((number, i) => placed.push({ number, word: crosswordText(number), x: 0, y: nextRow + 2 * i, dx: 1, dy: 0 }))
    const positions = new Map(placed.map(word => [word.number, word]))
    return { words: requested.map(number => positions.get(number)!), bank: [...requested] }
  }
  return {
    words: placed,
    bank: shuffle(rng, [...used, ...pool.filter((n) => !used.has(n)).slice(0, 4)]),
  }
}

export function placeFrenchCountingWords(caseIndex: number, numbers: readonly number[]) {
  return crossword(caseIndex, numbers).words
}
const frenchCases = new Map<number, ReturnType<typeof crossword>>()
export function frenchCountingCase(caseIndex: number) {
  const index = Math.max(0, Math.min(FRENCH_COUNTING_CASES - 1, Math.trunc(caseIndex) || 0))
  const current = frenchCases.get(index)
  if (current) return current
  const result = crossword(index)
  frenchCases.set(index, result)
  return result
}

export function nextFrenchCountingCase(rng: Rng, previous: number) {
  const candidate = int(rng, 0, FRENCH_COUNTING_CASES - 2)
  return candidate < previous ? candidate : candidate + 1
}

export function resizeCountingPairs(item: MathItem, fresh?: MathItem): MathItem {
  const previous = item.counting
  const next = fresh?.counting
  if (previous?.kind !== 'matching' || next?.kind !== 'matching' || previous.left.length === next.left.length) return item
  const kept = previous.left.slice(0, next.left.length)
  const keptValues = new Set(kept.map(({ value }) => value))
  const extra = next.left.filter(({ value }) => !keptValues.has(value)).slice(0, next.left.length - kept.length)
  const extraValues = new Set(extra.map(({ value }) => value))
  const left = [...kept, ...extra]
  const right = previous.right.filter(({ value }) => keptValues.has(value))
  for (const entry of next.right.filter(({ value }) => extraValues.has(value))) {
    right.splice(entry.value % (right.length + 1), 0, entry)
  }
  return { ...item, counting: { kind: 'matching', left, right }, answer: left.map(({ value }) => value).join(' ; ') }
}

export function resizeCountingChoices(item: MathItem, fresh?: MathItem): MathItem {
  const previous = item.counting
  const next = fresh?.counting
  if (previous?.kind !== 'place' || next?.kind !== 'place' || !next.writingVariant) return item
  const writing = { ...previous, form: next.form, writingVariant: next.writingVariant, hideParts: next.hideParts, reversed: false }
  if (next.form === 'choice' && previous.candidates.length !== next.candidates.length) {
    const kept = new Set([previous.value, ...previous.candidates.filter(value => value !== previous.value).slice(0, next.candidates.length - 1)])
    for (const value of next.candidates) {
      if (kept.size >= next.candidates.length) break
      kept.add(value)
    }
    const retained = previous.candidates.filter(value => kept.has(value))
    const additions = [...kept].filter(value => !retained.includes(value))
    writing.candidates = [...retained, ...additions]
  }
  const answer = writing.hideParts ? `${Math.floor(writing.value / 10)} dizaines · ${writing.value % 10} unités` : String(writing.value)
  return { ...item, counting: writing, answer }
}

function activity(counting: CountingActivity, answer: string): MathItem {
  return { layout: 'counting-activity', counting, answer }
}

export function countingLineLabel(value: number, signed = false): string {
  return signed ? (value > 0 ? '+' : '') + fmt(value).replace('-', '−') : fmt(value)
}

export function countingLineAnswer({ form, start, step, blanks, slopePercent, decimalScale = 1 }: Extract<CountingActivity, { kind: 'line' }>) {
  return [...(form === 'interval' ? [step] : []), ...blanks.map(at => start + at * step)].map(value => countingLineLabel(value / decimalScale, slopePercent != null)).join(' ; ')
}

export function countingItems(type: string, count: number, rng: Rng, caseIndex?: number, range?: NumberRange,
  writingVariant?: NumberWritingVariant, choiceCount?: number, decimalLine = false, decimalLineKnownCount?: number): MathItem[] | undefined {
  const entry = Object.entries(countingTypes).find(([, id]) => id === type)
  if (!entry) return
  const kind = type === countingTypes.decimalArrow ? 'arrow' : entry[0] as Exclude<keyof typeof countingTypes, 'decimalArrow'>
  decimalLine ||= type === countingTypes.decimalArrow
  const precisionOffset = decimalLine ? int(rng, 0, 1) : 0
  const intervalOffset = kind === 'interval' ? int(rng, 0, 3) : 0
  const decimalClueLine = decimalLine && (kind === 'bubbles' || kind === 'interval')
  const angleOrder = decimalClueLine ? shuffle(rng, DECIMAL_LINE_ANGLES) : undefined
  const angles = angleOrder && shuffle(rng, Array.from({ length: count }, (_, i) => angleOrder[i % angleOrder.length]!))
  const configuredKnown = DECIMAL_LINE_KNOWN_COUNTS.find(value => value === decimalLineKnownCount)
  const variants = kind === 'dots' ? shuffle(rng, Array.from({ length: DOT_COUNTING_CASES }, (_, i) => i)) : []
  const singlePuzzle = kind === 'french' || kind === 'matching'
  const minWhole = Math.max(1, Math.ceil(range?.min ?? 1))
  const maxWhole = Math.min(99, Math.floor(range?.max ?? 99))
  return Array.from({ length: singlePuzzle ? Math.min(1, count) : count }, (_, index) => {
    if (kind === 'dots') {
      const variant = variants[index % variants.length]!
      const scene = variant % dotScenes.length
      return activity({ kind, scene, variant }, dotScenes[scene]!.name)
    }
    if (kind === 'french') {
      const selected = caseIndex ?? int(rng, 0, FRENCH_COUNTING_CASES - 1)
      const { words, bank } = frenchCountingCase(selected)
      return { ...activity({ kind, caseIndex: selected, words, bank }, words.map(({ number }) => numberToFrench(number)).join(', ')), hideItemNumber: true }
    }
    if (kind === 'matching') {
      const pairs = matchingPairCount(count)
      const min = range ? minWhole : 10
      if (maxWhole - min + 1 < pairs) return noWorksheetValues()
      const numbers = shuffle(rng, Array.from({ length: maxWhole - min + 1 }, (_, i) => i + min)).slice(0, pairs)
      const forms = [['words', 'parts'], ['number', 'blocks'], ['parts', 'number'], ['number', 'parts'], ['words', 'number'], ['blocks', 'number']] as const
      const left = numbers.map((value, i) => ({ value, display: forms[i % forms.length]![0] }))
      const right = shuffle(rng, numbers.map((value, i) => ({ value, display: forms[i % forms.length]![1] })))
      return { ...activity({ kind, left, right }, numbers.join(' ; ')), hideItemNumber: true }
    }
    if (kind === 'bubbles' || kind === 'arrow' || kind === 'interval') {
      const decimalScale = decimalLine ? range ? 10 ** (range.decimals ? range.places ?? 2 : 0)
        : (index + precisionOffset) % 2 ? 100 : 10 : undefined
      const angle = angles?.[index]
      const slope = kind === 'arrow' || angle !== undefined ? 0 : [0, 0, -18, 15][index % 4]!
      const preferredStep = kind === 'interval' ? [10, 2, 5, 10][(index + intervalOffset) % 4]! : 1
      const defaultGraduations = kind === 'arrow' ? 26 : kind === 'interval' ? 9 : index % 2 ? 19 : 15
      const denseBubbles = kind === 'bubbles' && index % 4 === 0
      const blankCount = kind === 'interval' || denseBubbles ? 5 : defaultGraduations === 15 ? 3 : 4
      const knownCount = decimalClueLine ? configuredKnown ?? int(rng, 2, 4)
        : denseBubbles ? defaultGraduations - blankCount : kind === 'interval' && index % 2 ? 3 : 2
      const graduations = decimalClueLine ? Math.max(defaultGraduations, knownCount + blankCount) : defaultGraduations
      const scale = decimalScale ?? 1
      const min = range ? Math.ceil(range.min * scale - 1e-9) : 0
      const max = range ? Math.floor(range.max * scale + 1e-9) : Infinity
      const step = preferredStep * (graduations - 1) <= max - min ? preferredStep
        : [5, 2, 1].find(candidate => candidate < preferredStep && candidate * (graduations - 1) <= max - min)
      if (!step) return noWorksheetValues()
      const start = range ? int(rng, min, max - step * (graduations - 1))
        : decimalScale ? int(rng, 1, 8) * decimalScale + (kind === 'arrow' ? -3 : int(rng, 0, decimalScale - 1))
        : kind === 'arrow' ? int(rng, 1, 8) * 10 - 3 : kind === 'interval' ? int(rng, 0, 16) * step : int(rng, 0, 41)
      const positions = Array.from({ length: graduations }, (_, i) => i)
      const shuffled = kind === 'arrow' ? shuffle(rng, positions.slice(1, -1).filter(i => ![3, 13, 23].includes(i)))
        : shuffle(rng, positions)
      const known = kind === 'arrow' ? [3, 13, 23] : shuffled.slice(blankCount, blankCount + knownCount).sort((a, b) => a - b)
      const blanks = shuffled.slice(0, kind === 'arrow' ? 1 : blankCount).sort((a, b) => a - b)
      const line = { kind: 'line', form: kind, start, step, graduations, known, blanks, slope, decimalScale,
        ...(angle === undefined ? {} : { angle }) } as const
      return activity(line, countingLineAnswer(line))
    }
    const size = writingVariant === 'entourer' ? countingChoices(choiceCount) : 4
    if (maxWhole < minWhole || range && (writingVariant === 'entourer' || !writingVariant && kind === 'choice') && maxWhole - minWhole + 1 < size) {
      return noWorksheetValues()
    }
    const value = int(rng, minWhole, maxWhole)
    const swapped = value % 10 * 10 + Math.floor(value / 10)
    const near = swapped === value || range && (swapped < minWhole || swapped > maxWhole) ? [] : [swapped]
    const fillers = shuffle(rng, Array.from({ length: maxWhole - minWhole + 1 }, (_, i) => i + minWhole))
      .filter(n => n !== value && !near.includes(n))
    const candidates = shuffle(rng, [value, ...near, ...fillers.slice(0, size - 1 - near.length)])
    if (writingVariant) {
      const form = writingVariant === 'entourer' ? 'choice' : 'write'
      const hideParts = writingVariant === 'completer'
      return activity({ kind: 'place', form, value, reversed: false, hideParts, candidates, showExample: false, writingVariant },
        hideParts ? `${Math.floor(value / 10)} dizaines · ${value % 10} unités` : String(value))
    }
    return activity({ kind: 'place', form: kind, value, reversed: index % 2 === 1,
      hideParts: kind === 'choice' ? index % 3 === 2 : kind === 'tiles' && index % 2 === 0, candidates, showExample: index === 0 }, String(value))
  })
}
