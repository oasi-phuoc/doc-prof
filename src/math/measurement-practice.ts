import { fmt } from './column-arith'
import { control, numericQuestionModel } from './libre-question-values'
import { convertValue, type ConvertFamily } from '@/tpm/convert-units'
import { calcBound } from './difficulty'
import { MEASUREMENT_TOPIC, TIME_MEASUREMENT_TOPIC } from './measurement-pictures'
import { int, pick, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'
import measurementUnitObjects from './measurement-unit-objects.json'

export const CHOOSE_MEASUREMENT_UNIT = 'grandeurs-choisir-unite'
export const MEASUREMENT_UNITS_PER_A4 = 7
export const COMPARE_MEASURES = 'mesures-comparer-grandeurs'
export const READ_MASS_SCALE = 'grandeurs-lire-balance'
export const READ_CAPACITY_SCALE = 'grandeurs-lire-doseur'
export const READ_DURATION_SCALE = 'grandeurs-lire-minuteur'

const measurementScales = {
  [READ_MASS_SCALE]: 0,
  [READ_CAPACITY_SCALE]: 1,
  [READ_DURATION_SCALE]: 2,
} as const

export function isMeasurementScaleType(id: string) {
  return Object.hasOwn(measurementScales, id)
}

export const measurementSkills: ExerciseType[] = [
  { id: CHOOSE_MEASUREMENT_UNIT, label: 'Choisir une unité', instruction: 'Cochez la bonne unité.', preferredCount: MEASUREMENT_UNITS_PER_A4, maxCount: 8 },
  { id: READ_MASS_SCALE, label: 'Lire une balance', instruction: 'Lisez le cadran. Écrivez la masse avec son unité.', preferredCount: 3, maxCount: 4 },
  { id: READ_CAPACITY_SCALE, label: 'Lire un verre doseur', instruction: 'Regardez le niveau du liquide. Écrivez la quantité avec son unité.', preferredCount: 3, maxCount: 4 },
  { id: READ_DURATION_SCALE, label: 'Lire un minuteur', instruction: 'Regardez l’aiguille. Écrivez la durée avec son unité.', preferredCount: 3, maxCount: 4 },
].map(type => ({ ...type, description: type.instruction, topic: type.id === READ_DURATION_SCALE ? TIME_MEASUREMENT_TOPIC : MEASUREMENT_TOPIC,
  visual: 'texte', preferredColumns: type.id === CHOOSE_MEASUREMENT_UNIT ? 1 : 2, supportsNumberRange: false }))

const unitOptions: readonly (readonly string[])[] = [['cm', 'kg', 'mL', 'min'], ['km', 'g', 'L', 's'], ['m', 'kg', 'L', 'min']]
const unitFamilies = [
  { label: 'Longueur', units: ['cm', 'm', 'km'] }, { label: 'Poids', units: ['g', 'kg'] },
  { label: 'Contenance', units: ['mL', 'L'] }, { label: 'Durée', units: ['s', 'min'] },
]
const familyOf = (unit: string) => unitFamilies.findIndex(family => family.units.includes(unit))
const optionsFor = (unit: string) => unitOptions.find(options => options.includes(unit))!
const formerSituations = [
  { image: 'tcf/catalogue/objets/grandeurs-mesures/mesure-route-entre-villages.webp', label: 'Trajet entre deux villages',
    questions: [{ prompt: 'Le trajet entre deux villages mesure 8 …', unit: 'km' }] },
  { image: 'maths/collections/problemes-illustres/actions/addition/sofia-fait-une-pause-et-boit-sur-le-banc-026-2.webp', label: 'Pause sur un banc',
    questions: [{ prompt: 'La pause dure 15 …', unit: 'min' }] },
]
const previousObjectByUnit: Record<string, string> = {
  cm: 'Clé', km: 'Trajet entre deux villages', kg: 'Sac de farine', g: 'Sachet de sucre',
  L: 'Bouteille d’eau', mL: 'Cuillère', min: 'Pause sur un banc', s: 'Feu de circulation',
}
type MeasurementUnitObject = {
  image: string
  illustration?: string
  label: string
  questions: { prompt: string; unit: string; dimension?: string }[]
}
const questionsForObject = ({ image, illustration, label, questions }: MeasurementUnitObject) =>
  questions.map(({ prompt, unit, dimension }, index) => ({
    id: image + '#' + unit + (questions.findIndex(question => question.unit === unit) === index ? '' : '#' + dimension),
    image, illustration, label, prompt, unit, dimension,
  }))
const objectQuestions = measurementUnitObjects.map(questionsForObject)
const unitQuestions = [...objectQuestions.flat(), ...formerSituations.flatMap(questionsForObject)]
const questionById = new Map(unitQuestions.map(question => [question.id, question]))

function unitQuestionFor(item: MathItem) {
  return questionById.get(item.measurementUnitSituation ?? '') ??
    unitQuestions.find(question => question.unit === item.answer && question.label === previousObjectByUnit[item.answer])
}

export function measurementUnitImage(item: MathItem) {
  const context = unitQuestionFor(item)
  return context && {
    src: '/lib/images/' + (context.illustration ?? context.image),
    previousSrc: '/lib/images/' + context.image,
    alt: context.label,
  }
}

function chooseUnitItems(rng: Rng, count: number): MathItem[] {
  const available = shuffle(rng, [...objectQuestions])
  const selected = shuffle(rng, unitFamilies.map((_, index) => index)).slice(0, count).map(family => {
    const index = available.findIndex(questions => questions.some(question => familyOf(question.unit) === family))
    const [questions] = available.splice(index, 1)
    return pick(rng, questions!.filter(question => familyOf(question.unit) === family))
  })
  selected.push(...available.slice(0, count - selected.length).map(questions => pick(rng, questions)))
  return shuffle(rng, selected).map(({ id, prompt, unit }) => ({
    layout: 'select', selectVariant: 'measurement-unit', measurementUnitSituation: id, prompt, answer: unit,
    options: shuffle(rng, optionsFor(unit)),
  }))
}

export function measurementUnitEditor(item: MathItem, type: string) {
  const model = numericQuestionModel(item, true)
  if (type === CHOOSE_MEASUREMENT_UNIT) {
    const current = unitQuestionFor(item)
    const expected = unitQuestions.findIndex(question => question.id === current?.id)
    if (expected < 0) return
    const numeric = /\d+(?:[.,]\d+)?/
    const read = (text: string) => Number(text.match(numeric)?.[0]?.replace(',', '.'))
    const choices = unitQuestions.map(({ label, unit, dimension }) => label + ' · ' +
      (dimension ?? unitFamilies[familyOf(unit)]!.label))
    return model([
      { ...control('Situation', expected, 0, choices.length - 1), options: choices },
      control('Mesure à compléter', read(item.prompt ?? ''), .01, 1_000_000, false),
    ], ([situation, amount], position) => {
      const { id, prompt, unit } = unitQuestions[situation!]!
      const previousPrompt = position === 0 ? prompt : item.prompt ?? prompt
      const value = position === 0 ? read(prompt) : amount!
      const options = unit === item.answer ? item.options : [...optionsFor(unit)]
      return { prompt: previousPrompt.replace(numeric, fmt(value)), answer: unit, options, measurementUnitSituation: id }
    })
  }
  if (type === COMPARE_MEASURES) {
    const pair = [item.left, item.right].map(text => /^(\d+(?:[,.]\d+)?)\s+(\S+)$/u.exec(text ?? ''))
    if (pair.some(match => !match)) return
    const [a, b] = pair.map(match => Number(match![1]!.replace(',', '.')))
    const from = pair[0]![2]!, to = pair[1]![2]!
    const family: ConvertFamily = ['kg', 'g'].includes(from) ? 'poids' : ['mL', 'L'].includes(from) ? 'litre' : 'temps'
    return model([control('Mesure de gauche (' + from + ')', a!, 0, 1_000_000, false),
      control('Mesure de droite (' + to + ')', b!, 0, 1_000_000, false)], ([left, right]) => {
      const converted = convertValue(left!, from, to, family)
      if (converted == null) return 'Choisissez des unités de la même grandeur.'
      return { left: fmt(left!) + ' ' + from, right: fmt(right!) + ' ' + to,
        answer: Math.abs(converted - right!) < 1e-9 ? '=' : converted < right! ? '<' : '>' }
    })
  }
}

const quantities = [
  { kind: 'mass', title: 'Balance', unit: 'kg', smaller: 'g', factor: 1000, steps: [0.2, 0.5, 1] },
  { kind: 'capacity', title: 'Verre doseur', unit: 'mL', smaller: 'L', factor: 0.001, steps: [25, 50, 100] },
  { kind: 'duration', title: 'Minuteur', unit: 'min', smaller: 's', factor: 60, steps: [1, 2, 5] },
] as const

function readMeasurement(rng: Rng, index: number, difficulty: Difficulty): MathItem {
  const { kind, title, unit, steps } = quantities[index % quantities.length]!
  const max = calcBound(difficulty)
  const candidates = steps.filter(step => step * 10 <= max)
  const step = (candidates.length ? pick(rng, candidates) : max / 10) * (difficulty === 'avance' ? 2 : 1)
  const tick = pick(rng, difficulty === 'facile' ? [2, 4, 6, 8] : difficulty === 'moyen' ? [1, 3, 5, 7] : [3, 5, 7, 8])
  return {
    layout: 'text',
    measureScale: { kind, unit, step, tick },
    prompt: `${title}. Lisez la graduation indiquée.`,
    answer: `${fmt(tick * step)} ${unit}`,
  }
}

function compareMeasurement(rng: Rng, index: number, difficulty: Difficulty): MathItem {
  const { unit, smaller, factor, steps } = quantities[index % quantities.length]!
  const max = calcBound(difficulty)
  const intended = difficulty === 'facile' ? steps[1] : pick(rng, steps) * (difficulty === 'avance' ? 2 : 1)
  const step = Math.min(intended, max / (8 * Math.max(1, factor)))
  const a = int(rng, 2, 8)
  const b = int(rng, 2, 8)
  const left = `${fmt(a * step)} ${unit}`
  const right = `${fmt(b * step * factor)} ${smaller}`
  const answer = a === b ? '=' : a < b ? '<' : '>'
  return rng() < 0.5
    ? { layout: 'compare', left, right, answer }
    : { layout: 'compare', left: right, right: left, answer: answer === '=' ? '=' : answer === '<' ? '>' : '<' }
}

export function tryGenerateMeasurementPractice(
  typeId: string, rng: Rng, count: number, difficulty: Difficulty,
): MathItem[] | undefined {
  if (typeId === CHOOSE_MEASUREMENT_UNIT) return chooseUnitItems(rng, count)
  if (isMeasurementScaleType(typeId)) {
    const kind = measurementScales[typeId as keyof typeof measurementScales]
    return Array.from({ length: count }, () => readMeasurement(rng, kind, difficulty))
  }
  if (typeId !== 'mesures-lire-instrument' && typeId !== COMPARE_MEASURES) return undefined
  const generate = typeId === 'mesures-lire-instrument' ? readMeasurement : compareMeasurement
  const start = int(rng, 0, quantities.length - 1)
  return shuffle(rng, Array.from({ length: count }, (_, index) => generate(rng, index + start, difficulty)))
}
