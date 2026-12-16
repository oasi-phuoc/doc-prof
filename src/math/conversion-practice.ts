import { convertFamilyDef } from '@/tpm/convert-units'
import { fmt } from './column-arith'
import { MASS_CONVERSION_UNITS } from './conversions'
import { control, numericQuestionModel } from './libre-question-values'
import { int, pick, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'
import { noWorksheetValues, type NumberRange } from './difficulty'

const tableFamilies = {
  'conversions-tableau-longueur': 'longueur',
  'conversions-tableau-masse': 'poids',
  'conversions-tableau-capacite': 'litre',
  'conversions-tableau-aire': 'aire',
  'conversions-tableau-volume': 'volume',
} as const
type TableType = keyof typeof tableFamilies
type MetricFamily = (typeof tableFamilies)[TableType]

export type ConversionTableData = { kind: 'table'; family: MetricFamily; value: number; from: string; to: string }
export type ConversionShape = { kind: 'area' | 'volume'; sides: [number, number, number]; unit: 'm' | 'dm' | 'cm' }
export type ConversionTimeline = { kind: 'timeline'; start: number; duration: number }
type TimePair = 'h-min' | 'min-s' | 'j-h'
type ProblemContext = 'bottles' | 'luggage' | 'ribbon' | 'sessions'

export type ConversionPractice =
  | ConversionTableData | ConversionShape | ConversionTimeline
  | { kind: 'ruler'; start: number; length: number; target: 'mm' | 'dm' }
  | { kind: 'scale'; instrument: 'mass' | 'capacity'; step: number; tick: number }
  | { kind: 'bridge'; from: string; to: string; value: number }
  | { kind: 'duration'; pair: TimePair; total: number; split: boolean }
  | { kind: 'speed'; value: number; toKmh: boolean }
  | { kind: 'problem'; context: ProblemContext; first: number; second: number }

export const conversionPracticeTypes = [
  ...Object.keys(tableFamilies),
  'conversions-lire-regle', 'conversions-lire-balance', 'conversions-lire-doseur',
  'conversions-carres-quadrilles', 'conversions-cubes', 'conversions-volume-capacite',
  'conversions-durees-composees', 'conversions-frise-duree', 'conversions-vitesse', 'conversions-problemes',
]
export const hasConversionPracticeValues = (type: string) => Object.hasOwn(tableFamilies, type) ||
  type === 'conversions-volume-capacite' || type === 'conversions-vitesse'

const pairs = {
  longueur: [['m', 'dm'], ['cm', 'mm'], ['m', 'cm'], ['km', 'm'], ['dm', 'mm']],
  poids: [['kg', 'g'], ['g', 'mg'], ['t', 'kg'], ['kg', 'mg'], ['t', 'g'], ['t', 'mg']],
  litre: [['L', 'dL'], ['cL', 'mL'], ['L', 'mL'], ['L', 'cL'], ['dL', 'mL']],
  aire: [['m²', 'dm²'], ['cm²', 'mm²'], ['dm²', 'cm²'], ['m²', 'cm²'], ['hm²', 'm²']],
  volume: [['m³', 'dm³'], ['dm³', 'cm³'], ['cm³', 'mm³'], ['m³', 'cm³']],
} satisfies Record<MetricFamily, string[][]>

const timePairs = {
  'h-min': { large: 'h', small: 'min', factor: 60 },
  'min-s': { large: 'min', small: 's', factor: 60 },
  'j-h': { large: 'j', small: 'h', factor: 24 },
} as const

// Facteurs vers le millilitre. Une capacité et un volume peuvent donc décrire la même quantité.
const volumeCapacityFactors: Record<string, number> = { 'm³': 1_000_000, 'dm³': 1000, 'cm³': 1, L: 1000, dL: 100, cL: 10, mL: 1 }
const smallerLength = { m: 'dm', dm: 'cm', cm: 'mm' } as const
const decimalShift = (factors: Readonly<Record<string, number>>, from: string, to: string) =>
  Math.round(Math.log10(factors[from]! / factors[to]!))

function scaleDecimal(value: number, shift: number): string {
  const [whole, fraction = ''] = fmt(value).split(',') as [string, string?]
  const digits = whole + fraction
  const point = whole.length + shift
  const left = (point <= 0 ? '0' : digits.slice(0, point).padEnd(point, '0')).replace(/^0+(?=\d)/, '')
  const right = (point < 0 ? '0'.repeat(-point) + digits : digits.slice(point)).replace(/0+$/, '')
  return right ? `${left},${right}` : left
}

function conversionTableUnits({ family, from, to }: ConversionTableData): readonly string[] {
  const massUnits: readonly string[] = MASS_CONVERSION_UNITS
  // Une fiche enregistrée peut encore utiliser une unité intermédiaire.
  return family === 'poids' && massUnits.includes(from) && massUnits.includes(to)
    ? massUnits : convertFamilyDef(family).units
}

export function conversionTableColumns(practice: ConversionTableData) {
  const { family } = practice
  const { factor } = convertFamilyDef(family)
  const units = conversionTableUnits(practice)
  const firstWidth = family === 'volume' ? 3 : family === 'aire' ? 2 : 1
  let last = -1
  return units.map((unit, i) => {
    const width = i === 0 ? firstWidth : decimalShift(factor, units[i - 1]!, unit)
    last += width
    return { unit, width, last }
  })
}

function tableBounds(data: ConversionTableData) {
  const columns = conversionTableColumns(data)
  const last = columns.find(({ unit }) => unit === data.from)!.last
  const places = Math.min(2, columns.at(-1)!.last - last)
  const step = 10 ** -places
  return { places, step, max: Math.min(999, 10 ** (last + 1) - step) }
}

export function conversionTableDigits(data: ConversionTableData) {
  const columns = conversionTableColumns(data)
  const [whole, fraction = ''] = fmt(data.value).split(',') as [string, string?]
  const lastSlot = (name: string) => columns.find(({ unit }) => unit === name)!.last
  const characters = whole + fraction
  const first = lastSlot(data.from) - whole.length + 1
  const commaSlot = lastSlot(data.to)
  const last = Math.max(commaSlot, first + characters.length - 1)
  const cells = Array.from({ length: columns.at(-1)!.last + 1 }, (_, i) =>
    i < Math.min(first, commaSlot) || i > last ? '' : characters[i - first] ?? '0')
  return { cells, commaSlot: last > commaSlot ? commaSlot : undefined }
}

export function formatClock(total: number): string {
  const hour = Math.floor(total / 60) % 24
  const minutes = String(total % 60).padStart(2, '0')
  return `${hour} h ${minutes}`
}

export function timelineHour({ start, duration }: ConversionTimeline): number | undefined {
  const offset = 60 - start % 60
  if (offset / duration >= 0.2 && offset / duration <= 0.8) return start + offset
}

export function conversionPracticeItem(practice: ConversionPractice): MathItem {
  const item = { layout: 'text', conversionPractice: practice } as const
  switch (practice.kind) {
    case 'table': {
      const factors = convertFamilyDef(practice.family).factor
      const answer = scaleDecimal(practice.value, decimalShift(factors, practice.from, practice.to))
      return { ...item, answer: `${answer} ${practice.to}` }
    }
    case 'ruler': {
      const end = practice.start + practice.length
      const result = practice.target === 'mm' ? practice.length : practice.length / 100
      return { ...item, rulerSegment: { startMm: practice.start, endMm: end, guided: true },
        prompt: `Exprimez la longueur du segment en ${practice.target}.`,
        answer: `${fmt(end / 10)} − ${fmt(practice.start / 10)} = ${fmt(practice.length / 10)} cm = ${fmt(result)} ${practice.target}` }
    }
    case 'scale': {
      const mass = practice.instrument === 'mass'
      const [unit, target] = mass ? ['kg', 'g'] : ['mL', 'L']
      const amount = practice.step * practice.tick
      return { ...item, measureScale: { kind: practice.instrument, unit: unit!, step: practice.step, tick: practice.tick },
        prompt: mass ? 'Écrivez la masse lue en grammes.' : 'Écrivez la quantité lue en litres.',
        answer: `${fmt(amount)} ${unit} = ${fmt(mass ? amount * 1000 : amount / 1000)} ${target}` }
    }
    case 'area':
    case 'volume': {
      const count = practice.kind === 'area' ? 2 : 3
      const exponent = count === 2 ? '²' : '³'
      const sides = practice.sides.slice(0, count)
      const original = sides.reduce((total, side) => total * side, 1)
      const target = smallerLength[practice.unit]
      return { ...item, prompt: count === 2 ? `Exprimez l’aire en ${target}².` : `Exprimez le volume en ${target}³.`,
        answer: `${sides.map(n => n * 10).join(' × ')} = ${original * 10 ** count} ${target}${exponent} (soit ${original} ${practice.unit}${exponent})` }
    }
    case 'bridge': {
      const { from, to, value } = practice
      return { ...item, prompt: `Un réservoir contient ${fmt(value)} ${from} de liquide. Exprimez cette quantité en ${to}.`,
        answer: `${fmt(value)} ${from} = ${scaleDecimal(value, decimalShift(volumeCapacityFactors, from, to))} ${to}` }
    }
    case 'duration': {
      const { large, small, factor } = timePairs[practice.pair]
      const groups = Math.floor(practice.total / factor)
      const remainder = practice.total % factor
      const compound = `${groups} ${large} ${remainder} ${small}`
      return practice.split
        ? { ...item, prompt: `Écrivez ${practice.total} ${small} en ${large} et ${small}.`,
          answer: `${practice.total} = ${groups} × ${factor} + ${remainder}, soit ${compound}.` }
        : { ...item, prompt: `Écrivez ${compound} en ${small}.`,
          answer: `${groups} × ${factor} + ${remainder} = ${practice.total} ${small}` }
    }
    case 'timeline': {
      const { duration } = practice
      const middle = timelineHour(practice)
      const parts = middle == null ? '' : `${middle - practice.start} + ${practice.start + duration - middle} = `
      return { ...item, answer: `${parts}${duration} min, soit ${Math.floor(duration / 60)} h ${duration % 60} min.` }
    }
    case 'speed': {
      const { value, toKmh } = practice
      const [from, to] = toKmh ? ['m/s', 'km/h'] : ['km/h', 'm/s']
      const result = toKmh ? value * 3.6 : value / 3.6
      const rounded = Number(result.toFixed(3))
      const equals = Math.abs(rounded - result) < 1e-9 ? '=' : '≈'
      return { ...item, prompt: `Exprimez ${fmt(value)} ${from} en ${to}.`,
        answer: `${fmt(value)} ${toKmh ? '×' : '÷'} 3,6 ${equals} ${fmt(rounded)} ${to}` }
    }
    case 'problem': {
      const { first, second, context } = practice
      const problem = (prompt: string, calcAnswer: string, responseAnswer: string): MathItem =>
        ({ ...item, prompt, calcAnswer, responseAnswer, answer: responseAnswer })
      if (context === 'bottles') {
        const containers = first === 1 ? `1 bouteille de ${second} cL` : `${first} bouteilles de ${second} cL chacune`
        return problem(`Une classe remplit ${containers}. Quel volume d’eau a-t-elle utilisé en litres ?`,
          `${first} × ${second} = ${first * second} cL = ${fmt(first * second / 100)} L`,
          `La classe utilise ${fmt(first * second / 100)} L d’eau.`)
      }
      if (context === 'luggage') return problem(
        `Une valise pèse ${first} kg. On y ajoute un sac de ${second} g. Quelle est la masse totale en grammes ?`,
        `${first} kg = ${first * 1000} g\n${first * 1000} + ${second} = ${first * 1000 + second} g`,
        `La masse totale est de ${first * 1000 + second} g.`)
      if (context === 'ribbon') return problem(
        `Une élève a ${first} m de ruban. Elle coupe ${second} cm. Quelle longueur reste-t-il en centimètres ?`,
        `${first} m = ${first * 100} cm\n${first * 100} − ${second} = ${first * 100 - second} cm`,
        `Il reste ${first * 100 - second} cm de ruban.`)
      return problem(`Un atelier dure ${first} h. Il est suivi d’une visite de ${second} min. Combien de minutes durent les deux activités ?`,
        `${first} × 60 + ${second} = ${first * 60 + second} min`,
        `Les deux activités durent ${first * 60 + second} min au total.`)
    }
  }
}

export function tryGenerateConversionPractice(type: string, rng: Rng, count: number, difficulty: Difficulty,
  range?: NumberRange): MathItem[] | undefined {
  if (!conversionPracticeTypes.includes(type)) return
  const easy = difficulty === 'facile'
  const advanced = difficulty === 'avance'
  const family = tableFamilies[type as TableType]
  const start = int(rng, 0, 7)
  return Array.from({ length: count }, (_, index) => {
    const turn = index + start
    let practice: ConversionPractice
    const scopedValue = (factor: number, max = 999_999, places = 6) => {
      if (!range) return undefined
      const scale = 10 ** (range.decimals ? Math.min(places, range.places ?? 1) : 0)
      const first = Math.max(0, Math.ceil(range.min * scale - 1e-9))
      const last = Math.floor(Math.min(range.max, max, (range.resultMax ?? Infinity) / factor) * scale + 1e-9)
      return first <= last ? int(rng, first, last) / scale : undefined
    }
    if (family) {
      const choices = pairs[family]
      if (range) {
        const pairs = choices.flatMap(([a, b]) => [[a!, b!], [b!, a!]] as const).flatMap(([from, to]) => {
          const item: ConversionTableData = { kind: 'table', family, from, to, value: 0 }
          const bounds = tableBounds(item)
          const value = scopedValue(10 ** decimalShift(convertFamilyDef(family).factor, from, to), bounds.max, bounds.places)
          return value === undefined ? [] : [{ ...item, value }]
        })
        return pairs.length ? conversionPracticeItem(pick(rng, pairs)) : noWorksheetValues()
      }
      const [first, second] = pick(rng, easy ? choices.slice(0, 2) : choices) as [string, string]
      const [from, to] = turn % 2 === 0 ? [first, second] : [second, first]
      const item: ConversionTableData = { kind: 'table', family, from, to, value: 0 }
      const { max, places } = tableBounds(item)
      const precision = easy ? 0 : Math.min(places, advanced ? 2 : 1)
      const scale = 10 ** precision
      const slot = int(rng, scale, Math.floor(Math.min(max, easy ? 25 : 80) * scale))
      practice = { ...item, value: slot / scale }
    } else switch (type) {
      case 'conversions-lire-regle': {
        const start = easy ? int(rng, 1, 3) * 10 : int(rng, 6, 43)
        practice = { kind: 'ruler', start, length: easy ? int(rng, 2, 6) * 10 : int(rng, 14, 105 - start),
          target: advanced && turn % 2 === 0 ? 'dm' : 'mm' }
        break
      }
      case 'conversions-lire-balance':
      case 'conversions-lire-doseur': {
        const mass = type === 'conversions-lire-balance'
        practice = { kind: 'scale', instrument: mass ? 'mass' : 'capacity',
          step: mass ? pick(rng, easy ? [0.5, 1] : [0.1, 0.2, 0.25]) : pick(rng, easy ? [50, 100] : [25, 75, 125]),
          tick: int(rng, 2, 7) }
        break
      }
      case 'conversions-carres-quadrilles':
      case 'conversions-cubes': {
        const draw = () => int(rng, easy ? 1 : 2, advanced ? 8 : 4)
        practice = { kind: type === 'conversions-carres-quadrilles' ? 'area' : 'volume',
          sides: index === 0 && (easy || start % 2 === 0) ? [1, 1, 1] : [draw(), draw(), draw()],
          unit: pick(rng, ['m', 'dm', 'cm']) }
        break
      }
      case 'conversions-volume-capacite': {
        const [first, second] = pick(rng, !advanced ? [['dm³', 'L'], ['cm³', 'mL']] : [['m³', 'L'], ['dm³', 'mL'], ['cm³', 'cL']]) as [string, string]
        const [from, to] = turn % 2 === 0 ? [first, second] : [second, first]
        if (range) {
          const combinations = [['dm³', 'L'], ['cm³', 'mL'], ['m³', 'L'], ['dm³', 'mL'], ['cm³', 'cL']]
            .flatMap(([a, b]) => [[a!, b!], [b!, a!]] as const).flatMap(([from, to]) => {
              const value = scopedValue(10 ** decimalShift(volumeCapacityFactors, from, to))
              return value === undefined ? [] : [{ kind: 'bridge' as const, from, to, value }]
            })
          return combinations.length ? conversionPracticeItem(pick(rng, combinations)) : noWorksheetValues()
        }
        practice = { kind: 'bridge', from, to, value: easy ? int(rng, 1, 12) : int(rng, 15, 245) / 10 }
        break
      }
      case 'conversions-durees-composees': {
        const pair = pick<TimePair>(rng, easy ? ['h-min'] : advanced ? ['h-min', 'min-s', 'j-h'] : ['h-min', 'min-s'])
        const factor = timePairs[pair].factor
        practice = { kind: 'duration', pair, total: int(rng, 1, advanced ? 10 : 4) * factor + int(rng, 0, factor - 1), split: turn % 2 === 0 }
        break
      }
      case 'conversions-frise-duree':
        practice = { kind: 'timeline', start: (advanced && turn % 3 === 0 ? 23 : int(rng, 7, 18)) * 60 + int(rng, 7, 11) * 5,
          duration: easy ? int(rng, 6, 12) * 5 : int(rng, 45, 150) }
        break
      case 'conversions-vitesse': {
        if (range) {
          const choices = [true, false].flatMap(toKmh => {
            const value = scopedValue(toKmh ? 3.6 : 1 / 3.6)
            return value === undefined ? [] : [{ kind: 'speed' as const, toKmh, value }]
          })
          return choices.length ? conversionPracticeItem(pick(rng, choices)) : noWorksheetValues()
        }
        const metersPerSecond = easy ? int(rng, 1, 6) * 5 : advanced ? int(rng, 8, 156) / 4 : int(rng, 3, 35)
        const toKmh = turn % 2 === 0
        practice = { kind: 'speed', value: toKmh ? metersPerSecond : Number((metersPerSecond * 3.6).toFixed(2)), toKmh }
        break
      }
      default: {
        const context = (['bottles', 'luggage', 'ribbon', 'sessions'] as const)[turn % 4]!
        const first = int(rng, 2, easy ? 6 : 12)
        practice = { kind: 'problem', context, first, second: int(rng, 1, context === 'ribbon' ? first * 10 : 19) * (context === 'luggage' ? 50 : 5) }
      }
    }
    return conversionPracticeItem(practice)
  })
}

export function conversionPracticeEditor(item: MathItem) {
  const practice = item.conversionPractice
  if (!practice) return
  const model = numericQuestionModel(item)
  switch (practice.kind) {
    case 'table': {
      const units = conversionTableUnits(practice)
      const { max, step, places } = tableBounds(practice)
      const choice = (label: string, unit: string) =>
        ({ ...control(label, units.indexOf(unit), 0, units.length - 1), options: units })
      return model([{ ...control('Mesure', practice.value, 0, max, !places), step },
        choice('Unité de départ', practice.from), choice('Unité d’arrivée', practice.to)], ([value, a, b], position) => {
        const from = units[a!]!, to = units[b!]!
        const next: ConversionTableData = { ...practice, from: from === to && position === 2 ? practice.to : from,
          to: from === to && position === 1 ? practice.from : to }
        const bounds = tableBounds(next)
        return conversionPracticeItem({ ...next, value: Number(Math.min(value!, bounds.max).toFixed(bounds.places)) })
      })
    }
    case 'ruler':
      return model([control('Repère de départ en mm', practice.start, 0, 110 - practice.length),
        control('Longueur en mm', practice.length, 1, 110 - practice.start)],
      ([start, length]) => conversionPracticeItem({ ...practice, start: start!, length: length! }))
    case 'scale': {
      const mass = practice.instrument === 'mass'
      return model([{ ...control(`Valeur d’un intervalle en ${mass ? 'kg' : 'mL'}`, practice.step, mass ? 0.05 : 5, mass ? 2 : 250, !mass),
        step: mass ? 0.05 : 1 }, control('Graduation indiquée', practice.tick, 1, 8)],
      ([step, tick]) => conversionPracticeItem({ ...practice, step: Number(step!.toFixed(2)), tick: tick! }))
    }
    case 'area':
    case 'volume': {
      const labels = ['Longueur', 'Largeur', 'Hauteur']
      const used = practice.kind === 'area' ? 2 : 3
      return model(practice.sides.slice(0, used).map((value, i) => control(`${labels[i]} en ${practice.unit}`, value, 1, 12)),
        ([a, b, c]) => conversionPracticeItem({ ...practice, sides: [a!, b!, c ?? 1] }))
    }
    case 'bridge':
      return model([{ ...control(`Quantité en ${practice.from}`, practice.value, 0, 999, false), step: 0.01 }],
        ([value]) => conversionPracticeItem({ ...practice, value: Number(value!.toFixed(2)) }))
    case 'duration': {
      const { small } = timePairs[practice.pair]
      return model([control(`Durée totale en ${small}`, practice.total, 1, 1000)],
        ([total]) => conversionPracticeItem({ ...practice, total: total! }))
    }
    case 'timeline':
      return model([control('Heure de départ', Math.floor(practice.start / 60), 0, 23),
        control('Minutes au départ', practice.start % 60, 0, 59), control('Durée en minutes', practice.duration, 5, 180)],
      ([hour, minute, duration]) => conversionPracticeItem({ ...practice, start: hour! * 60 + minute!, duration: duration! }))
    case 'speed':
      return model([{ ...control(`Vitesse en ${practice.toKmh ? 'm/s' : 'km/h'}`, practice.value, 0, 999, false), step: 0.01 }],
        ([value]) => conversionPracticeItem({ ...practice, value: Number(value!.toFixed(2)) }))
    case 'problem': {
      const fields = {
        bottles: ['Nombre de bouteilles', 'Contenance d’une bouteille en cL'],
        luggage: ['Masse de la valise en kg', 'Masse du sac en g'],
        ribbon: ['Longueur initiale en m', 'Longueur coupée en cm'],
        sessions: ['Durée de l’atelier en h', 'Durée de la visite en min'],
      }[practice.context]
      const ribbon = practice.context === 'ribbon'
      return model([control(fields[0]!, practice.first, ribbon ? Math.max(1, Math.ceil(practice.second / 100)) : 1, 99),
        control(fields[1]!, practice.second, 1, ribbon ? practice.first * 100 : 9999)],
      ([first, second]) => conversionPracticeItem({ ...practice, first: first!, second: second! }))
    }
  }
}
