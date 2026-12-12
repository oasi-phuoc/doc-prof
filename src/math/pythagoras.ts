import { fmt } from './column-arith'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'
import { noWorksheetValues, type NumberRange } from './difficulty'

export const PYTHAGORAS_TOPIC = 'pythagore'
export const PYTHAGORAS_IDENTIFY = 'pythagore-reperer-hypotenuse'
export const PYTHAGORAS_SQUARES = 'pythagore-aires-carres'
export const PYTHAGORAS_EQUATION = 'pythagore-ecrire-egalite'
export const PYTHAGORAS_HYPOTENUSE = 'pythagore-calculer-hypotenuse'
export const PYTHAGORAS_LEG = 'pythagore-calculer-cote'
export const PYTHAGORAS_CHECK = 'pythagore-verifier-triangle'
export const PYTHAGORAS_GRID = 'pythagore-distance-quadrillage'
export const PYTHAGORAS_CONTEXT = 'pythagore-situations'

export const PYTHAGORAS_LENGTH_VARIANTS = {
  mixte: 'Exact et arrondi',
  exact: 'Valeur exacte',
  arrondi: 'Arrondir au dixième',
} as const

export type TriangleLabels = readonly [string, string, string]
export type TriangleSides = readonly [number, number, number]
type NamedTriangle = { labels: TriangleLabels; turn: number }
type RightTriangle = NamedTriangle & { a: number; b: number }
export type PythagorasLength = { a: number; given: number; missing: 'hypotenuse' | 'leg'; round: boolean }
export type PythagorasScenario = 'ladder' | 'room' | 'ramp' | 'mast'
export type PythagorasPractice =
  | ({ kind: 'identify' | 'equation' } & RightTriangle)
  | { kind: 'squares'; sides: TriangleSides }
  | ({ kind: 'length' } & NamedTriangle & PythagorasLength)
  | ({ kind: 'check'; sides: TriangleSides } & NamedTriangle)
  | { kind: 'grid'; columns: number; rows: number; flip: boolean; round: boolean }
  | ({ kind: 'context'; scene: PythagorasScenario } & PythagorasLength)

const definitions = {
  [PYTHAGORAS_IDENTIFY]: { label: 'Repérer l’angle droit et l’hypoténuse', instruction: 'Indiquez le sommet de l’angle droit. Écrivez le nom de l’hypoténuse.', count: 6, columns: 2 },
  [PYTHAGORAS_SQUARES]: { label: 'Les trois carrés', instruction: 'Calculez l’aire de chaque carré. Écrivez l’égalité qui relie les trois aires.', count: 4, columns: 2 },
  [PYTHAGORAS_EQUATION]: { label: 'Écrire l’égalité de Pythagore', instruction: 'Repérez l’hypoténuse. Écrivez l’égalité de Pythagore avec les noms des longueurs.', count: 6, columns: 2 },
  [PYTHAGORAS_HYPOTENUSE]: { label: 'Calculer l’hypoténuse', instruction: 'Calculez l’hypoténuse. Écrivez l’égalité, puis détaillez le calcul.', count: 4, columns: 2 },
  [PYTHAGORAS_LEG]: { label: 'Calculer un côté de l’angle droit', instruction: 'Calculez la longueur du côté marqué d’un point d’interrogation. Détaillez le calcul.', count: 4, columns: 2 },
  [PYTHAGORAS_CHECK]: { label: 'Le triangle est-il rectangle ?', instruction: 'Repérez le plus long côté. Comparez son carré à la somme des carrés des deux autres côtés. Justifiez votre réponse.', count: 4, columns: 2 },
  [PYTHAGORAS_GRID]: { label: 'Calculer une distance sur un quadrillage', instruction: 'Comptez les carreaux à l’horizontale et à la verticale entre A et B. Calculez la distance AB.', count: 4, columns: 2 },
  [PYTHAGORAS_CONTEXT]: { label: 'Pythagore en situation', instruction: 'Observez le schéma. Repérez le triangle rectangle et calculez la longueur demandée. Écrivez une phrase réponse.', count: 4, columns: 1 },
} as const

export function isPythagorasPractice(type: string): type is keyof typeof definitions {
  return Object.hasOwn(definitions, type)
}

export const pythagorasTypes: ExerciseType[] = Object.entries(definitions).map(([id, def]) => ({
  id, topic: PYTHAGORAS_TOPIC, label: def.label, instruction: def.instruction, description: def.instruction,
  visual: 'texte', preferredCount: def.count, preferredColumns: def.columns, maxCount: 12, supportsNumberRange: false,
}))

export function triangleSideNames([right, first, second]: TriangleLabels): readonly [string, string, string] {
  return [right + first, right + second, first + second]
}

export function pythagorasEquality(labels: TriangleLabels) {
  const [a, b, c] = triangleSideNames(labels)
  return `${c}² = ${a}² + ${b}²`
}

const tenths = (n: number) => Math.round(n * 10)
const squareInHundredths = (n: number) => tenths(n) ** 2

export function validTriangle([a, b, c]: TriangleSides) {
  return a > 0 && b > 0 && c >= Math.max(a, b) && tenths(a) + tenths(b) > tenths(c)
}

export function triangleCheck([a, b, c]: TriangleSides) {
  const legs = squareInHundredths(a) + squareInHundredths(b)
  const longest = squareInHundredths(c)
  return { legs: legs / 100, longest: longest / 100, right: legs === longest }
}

export function pythagorasLength(length: PythagorasLength, unit = 'cm') {
  const { a, given, missing, round } = length
  const hypotenuse = missing === 'hypotenuse'
  const squared = squareInHundredths(given) + (hypotenuse ? 1 : -1) * squareInHundredths(a)
  const exactRoot = Math.sqrt(squared)
  const value = exactRoot / 10
  const exact = Number.isInteger(exactRoot)
  const root = `√${fmt(squared / 100)}`
  const displayed = exact ? fmt(value) : round ? value.toFixed(1).replace('.', ',') : root
  const approximate = !exact && round
  const squareStep = hypotenuse ? `${fmt(a)}² + ${fmt(given)}²` : `${fmt(given)}² − ${fmt(a)}²`
  return {
    value, displayed, approximate, squared: squared / 100, squareStep, root,
    result: `${displayed} ${unit}`,
    calculation: [`Longueur au carré = ${squareStep} = ${fmt(squared / 100)} ${unit}²`,
      `Longueur = ${root} ${unit}${exact ? ` = ${displayed} ${unit}` : approximate ? ` ≈ ${displayed} ${unit}` : ''}`],
  }
}

const contextCopy = {
  ladder: {
    subject: 'Une échelle est posée contre un mur vertical. Le sol est horizontal.',
    question: 'À quelle hauteur l’échelle touche-t-elle le mur ?',
    sentence: (result: string, approx: boolean) => `L’échelle touche le mur à ${approx ? 'environ ' : ''}${result} du sol.`,
  },
  room: {
    subject: 'Une pièce rectangulaire est représentée vue du dessus. Un câble relie deux coins opposés.',
    question: 'Quelle longueur de câble faut-il pour suivre la diagonale ?',
    sentence: (result: string, approx: boolean) => `Il faut ${approx ? 'environ ' : ''}${result} de câble.`,
  },
  ramp: {
    subject: 'Une rampe relie le sol horizontal à un quai. Le schéma indique la hauteur du quai et la distance au sol.',
    question: 'Quelle est la longueur de la rampe ?',
    sentence: (result: string, approx: boolean) => `La rampe mesure ${approx ? 'environ ' : ''}${result}.`,
  },
  mast: {
    subject: 'Un câble relie le sommet d’un mât vertical à un point d’ancrage au sol.',
    question: 'Quelle est la longueur du câble ?',
    sentence: (result: string, approx: boolean) => `Le câble mesure ${approx ? 'environ ' : ''}${result}.`,
  },
} as const

export function pythagorasContext(item: Extract<PythagorasPractice, { kind: 'context' }>) {
  const { subject, question, sentence } = contextCopy[item.scene]
  const { result, approximate, calculation } = pythagorasLength(item, 'm')
  return { subject, question, answer: sentence(result, approximate), calculation }
}

export function pythagorasCorrection(item: PythagorasPractice) {
  switch (item.kind) {
    case 'identify':
      return [`Angle droit en ${item.labels[0]}`, `Hypoténuse [${triangleSideNames(item.labels)[2]}]`]
    case 'equation':
      return [pythagorasEquality(item.labels)]
    case 'squares': {
      const [a, b, c] = item.sides.map(n => fmt(squareInHundredths(n) / 100))
      return [`${a} cm²`, `${b} cm²`, `${c} cm²`, `${a} + ${b} = ${c}`]
    }
    case 'length': {
      const [, b, c] = triangleSideNames(item.labels)
      const target = item.missing === 'hypotenuse' ? c : b
      const { calculation } = pythagorasLength(item)
      return [pythagorasEquality(item.labels), ...calculation.map(step => step.replace('Longueur', target))]
    }
    case 'grid': {
      const { calculation } = pythagorasLength(gridLength(item))
      return [`${item.columns} cm à l’horizontale et ${item.rows} cm à la verticale`,
        ...calculation.map(step => step.replace('Longueur', 'AB'))]
    }
    case 'check': {
      const { legs, longest, right } = triangleCheck(item.sides)
      const [a, b, c] = triangleSideNames(item.labels)
      const [s, t, u] = item.sides
      return [`${c}² = ${fmt(u)}² = ${fmt(longest)} cm²`,
        `${a}² + ${b}² = ${fmt(s)}² + ${fmt(t)}² = ${fmt(legs)} cm²`,
        right ? `Les valeurs sont égales. Le triangle est rectangle en ${item.labels[0]}.`
          : 'Les valeurs sont différentes. Le triangle n’est pas rectangle.']
    }
    case 'context': {
      const { answer, calculation } = pythagorasContext(item)
      return [...calculation, answer]
    }
  }
}

export const pythagorasAnswer = (item: PythagorasPractice) => pythagorasCorrection(item).join(' · ')

export const gridLength = (item: Extract<PythagorasPractice, { kind: 'grid' }>): PythagorasLength =>
  ({ a: item.columns, given: item.rows, missing: 'hypotenuse', round: item.round })

const triples: TriangleSides[] = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [12, 16, 20], [12, 5, 13]]
const smallTriples = triples.slice(0, 4)
export const hasPythagorasValues = (type: string) => type === PYTHAGORAS_SQUARES || type === PYTHAGORAS_HYPOTENUSE ||
  type === PYTHAGORAS_LEG || type === PYTHAGORAS_CHECK || type === PYTHAGORAS_GRID || type === PYTHAGORAS_CONTEXT

function boundedTriangle(rng: Rng, item: PythagorasPractice, range: NumberRange): PythagorasPractice | undefined {
  if (!('missing' in item) && !('sides' in item) && item.kind !== 'grid') return item
  const max = Math.min(item.kind === 'grid' ? 9 : 99, range.max)
  const scale = item.kind === 'grid' || !range.decimals || range.places === 0 ? 1 : 10
  const low = Math.max(Math.ceil(scale * range.min - 1e-8), item.kind === 'grid' ? 2 : 1)
  const high = Math.floor(scale * max + 1e-8)
  const limit = range.resultMax ?? Infinity
  if (high < low) return
  const select = (a: number, b: number) => low <= a && a <= high && low <= b && b <= high
  if (item.kind === 'grid') {
    const pairs = Array.from({ length: high - low + 1 }, (_, i) => low + i).flatMap(a =>
      Array.from({ length: high - low + 1 }, (_, i) => low + i).filter(b => Math.hypot(a, b) <= limit + 1e-8).map(b => [a, b]))
    if (!pairs.length) return
    const [columns, rows] = pick(rng, pairs)
    return { ...item, columns: columns!, rows: rows!, round: !Number.isInteger(Math.hypot(columns!, rows!)) }
  }
  // Le triplet est calculé sur des entiers puis remis à l’échelle de la fiche.
  const validTriples: TriangleSides[] = []
  const leg = 'missing' in item && item.missing === 'leg'
  const upper = Math.min(high * 2, Math.floor(scale * (item.kind === 'squares' ? Math.sqrt(limit)
    : item.kind === 'check' || leg ? max : limit)))
  for (let m = 2; m * m < upper; m++) {
    for (let n = 1; n < m; n++) {
      const x = m * m - n * n, y = 2 * m * n, z = m * m + n * n
      for (let multiple = Math.max(1, Math.ceil(low / (leg ? Math.max(x, y) : Math.min(x, y))));
        z * multiple <= upper; multiple++) {
        const a = x * multiple, b = y * multiple, c = z * multiple
        const accepted = item.kind === 'squares' || item.kind === 'check' ? select(a, b) && c <= high
          : leg ? c <= high && (a <= limit * scale + 1e-8 && select(b, c) || b <= limit * scale + 1e-8 && select(a, c))
            : select(a, b)
        if (accepted) validTriples.push([a / scale, b / scale, c / scale])
      }
    }
  }
  if (item.kind === 'squares') return validTriples.length ? { ...item, sides: pick(rng, validTriples) } : undefined
  if (item.kind === 'check') {
    const same = triangleCheck(item.sides).right
    if (same && validTriples.length) return { ...item, sides: pick(rng, validTriples) }
    const a = int(rng, low, high) / scale
    const b = int(rng, low, high) / scale
    const c = Math.min(max, Math.max(a, b))
    return { ...item, sides: [a, b, c] }
  }
  const missing = item.missing
  if (!item.round) {
    if (!validTriples.length) return
    const [a, b, c] = pick(rng, validTriples)
    if (missing === 'hypotenuse') return { ...item, a, given: b }
    return { ...item, a: b <= limit + 1e-8 && select(a * scale, c * scale) ? a : b, given: c }
  }
  const cap = limit * scale
  const candidates: [number, number][] = []
  for (let a = low; a <= high; a++) {
    const min = missing === 'leg' ? a + 1 : low
    const maxGiven = Math.min(high, Math.floor(Math.sqrt((missing === 'hypotenuse' ? cap ** 2 - a ** 2 : cap ** 2 + a ** 2)) + 1e-8))
    if (!(min <= maxGiven)) continue
    const given = int(rng, min, maxGiven)
    candidates.push([a / scale, given / scale])
  }
  if (!candidates.length) return
  const [a, given] = pick(rng, candidates)
  return { ...item, a, given }
}

function randomLength(rng: Rng, level: Difficulty, missing: PythagorasLength['missing'], round: boolean): PythagorasLength {
  const [a, b, c] = pick(rng, level === 'facile' ? smallTriples : triples)
  if (round) {
    const pairs = missing === 'hypotenuse' ? [[3, 5], [4, 5], [5, 7], [6, 7], [7, 9], [8, 11], [9, 14]]
      : [[3, 6], [4, 7], [5, 8], [5, 9], [6, 11], [7, 12], [8, 13]]
    const [first, second] = pick(rng, level === 'facile' ? pairs.slice(0, 4) : pairs)
    const scale = level === 'avance' ? pick(rng, [7, 9, 11, 13]) : 10
    return { a: first! * scale / 10, given: second! * scale / 10, missing, round }
  }
  const scale = level === 'avance' ? pick(rng, [7, 9, 11, 13, 15]) : 10
  return { a: a * scale / 10, given: (missing === 'hypotenuse' ? b : c) * scale / 10, missing, round }
}

export function pythagorasItems(type: keyof typeof definitions, count: number, rng: Rng, level: Difficulty, variant?: string,
  range?: NumberRange): MathItem[] {
  const names = shuffle(rng, ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K', 'L', 'M', 'N', 'P', 'R', 'S', 'T', 'U', 'V', 'X', 'Y', 'Z'])
  const scenes = shuffle(rng, ['ladder', 'room', 'ramp', 'mast'] as const)
  const gridPairs = shuffle(rng, [[3, 4], [6, 8], [8, 6], [4, 3], [4, 5], [6, 5], [7, 5], [8, 3]] as const)
  const turns = shuffle(rng, [0, 48, 104, 156, 210, 272, 318])
  const squareSides = shuffle(rng, smallTriples)
  const checkVariants = shuffle(rng, Array.from({ length: Math.min(12, count) }, (_, i) => i % 2 ? pick(rng, [-1, 1]) : 0))
  return Array.from({ length: Math.min(12, count) }, (_, i) => {
    const labels: TriangleLabels = [names[(i * 3) % names.length]!, names[(i * 3 + 1) % names.length]!, names[(i * 3 + 2) % names.length]!]
    const turn = turns[i % turns.length]!
    const round = variant === 'arrondi' || variant !== 'exact' && i % 2 === 1
    let pythagoras: PythagorasPractice
    switch (type) {
      case PYTHAGORAS_IDENTIFY:
      case PYTHAGORAS_EQUATION:
        pythagoras = { kind: type === PYTHAGORAS_IDENTIFY ? 'identify' : 'equation', labels, turn, a: int(rng, 4, 8), b: int(rng, 3, 8) }
        break
      case PYTHAGORAS_SQUARES:
        pythagoras = { kind: 'squares', sides: squareSides[i % squareSides.length]! }
        break
      case PYTHAGORAS_HYPOTENUSE:
      case PYTHAGORAS_LEG:
        pythagoras = { kind: 'length', labels, turn, ...randomLength(rng, level, type === PYTHAGORAS_HYPOTENUSE ? 'hypotenuse' : 'leg', round) }
        break
      case PYTHAGORAS_CHECK: {
        const [a, b, c] = pick(rng, level === 'facile' ? smallTriples : triples)
        const change = checkVariants[i]!
        const side = c + change
        const candidate = side > Math.max(a, b) && validTriangle([a, b, side]) ? side : c + 1
        pythagoras = { kind: 'check', labels, turn, sides: [a, b, candidate] }
        break
      }
      case PYTHAGORAS_GRID: {
        const [columns, rows] = gridPairs[i % gridPairs.length]!
        pythagoras = { kind: 'grid', columns, rows, flip: turn > 180, round: !Number.isInteger(Math.hypot(columns, rows)) }
        break
      }
      case PYTHAGORAS_CONTEXT: {
        const scene = scenes[i % scenes.length]!
        const approximate = i % 2 === 1
        if (scene === 'ramp') {
          const [a, given] = pick(rng, approximate ? [[3.6, .8], [4.8, .9], [2.4, .5]] : [[6, 1.1], [3.5, 1.2], [4.8, 1.4]])
          pythagoras = { kind: 'context', scene, a: a!, given: given!, missing: 'hypotenuse', round: approximate }
          break
        }
        const contextLength = randomLength(rng, level, scene === 'ladder' ? 'leg' : 'hypotenuse', approximate)
        // Les dimensions des situations sont exprimées en mètres.
        const scale = scene === 'ladder' ? 3 : 10
        pythagoras = { kind: 'context', scene, ...contextLength, a: Math.round(contextLength.a * scale) / 10,
          given: Math.round(contextLength.given * scale) / 10 }
        break
      }
    }
    const next = range ? boundedTriangle(rng, pythagoras, range) : pythagoras
    return next ? { layout: 'picture-math', worksheetPractice: { pythagoras: next }, answer: pythagorasAnswer(next) } : noWorksheetValues()
  })
}
