import { noWorksheetValues, type NumberRange } from './difficulty'
import type { ProblemNumber } from './fixed-problem-values'
import { int, type Rng } from './rng'
import type { MathItem } from './types'
import { volumeSituations, volumeVariants, type Solid } from './volume-story-situations'

export const VOLUME_STORIES = 'volumes-problemes'
export const volumeStoryCatalogue = (Object.keys(volumeVariants) as Solid[]).flatMap(key =>
  volumeSituations[key].map(([image, title], index) => ({ id: `${VOLUME_STORIES}-${image}`, key, title, index })))

type Key = 'edge' | 'length' | 'width' | 'height' | 'diameter' | 'radius'
export type VolumePlan = {
  object: string
  solid: Solid
  measures: { key: Key; text: string; label: string }[]
}
type Values = Record<string, number>
const piHundredths = 314
const names = { edge: 'Arête', length: 'Longueur', width: 'Largeur', height: 'Hauteur', radius: 'Rayon', diameter: 'Diamètre' }
const models = { cube: 'un cube', pave: 'un pavé droit', cylindre: 'un cylindre', cone: 'un cône', boule: 'une boule' }
const imageRoot = '/lib/images/maths/volumes'
const fmt = (value: number) => String(value).replace('.', ',')

function dimensions(solid: Solid, diameter?: boolean): Key[] {
  if (solid === 'cube') return ['edge']
  if (solid === 'pave') return ['length', 'width', 'height']
  const base = diameter ? 'diameter' : 'radius'
  return solid === 'boule' ? [base] : [base, 'height']
}

function controlsFor(solid: Solid, index: number) {
  const [, , , , unit, , options] = volumeSituations[solid][index]!
  const controls: ProblemNumber[] = dimensions(solid, options?.diameter).map(key =>
    ({ key, label: `${names[key]} en ${unit}`, places: 0, min: 1, max: 999 }))
  if (options?.amount) controls.push({ key: 'amount', label: 'Nombre d’objets', places: 0, min: 2, max: 99 })
  return controls
}

function volume(solid: Solid, values: Values) {
  const edge = values.edge!
  const height = values.height!
  // Le diamètre et π = 314/100 donnent des fractions exactes, même pour un rayon de 3,5.
  const base = values.radius ?? values.diameter ?? 0
  const divisor = values.diameter ? 2 : 1
  const r = base / divisor
  switch (solid) {
    case 'cube': return { numerator: edge ** 3, denominator: 1, formula: `${edge} × ${edge} × ${edge}` }
    case 'pave': return { numerator: values.length! * values.width! * height, denominator: 1, formula: `${values.length} × ${values.width} × ${height}` }
    case 'cylindre': return { numerator: piHundredths * base ** 2 * height, denominator: 100 * divisor ** 2, formula: `3,14 × ${fmt(r)}² × ${height}` }
    case 'cone': return { numerator: piHundredths * base ** 2 * height, denominator: 300 * divisor ** 2, formula: `(3,14 × ${fmt(r)}² × ${height}) ÷ 3` }
    case 'boule': return { numerator: 4 * piHundredths * base ** 3, denominator: 300 * divisor ** 3, formula: `(4 × 3,14 × ${fmt(r)}³) ÷ 3` }
  }
}

function buildVolumeStory(solid: Solid, index: number, values: Values): MathItem {
  const [image, title, scene, task, unit, , options] = volumeSituations[solid][index]!
  const amount = values.amount ?? 1
  const substitute = (text: string) => text.replaceAll('{n}', String(amount))
  const capacity = options?.capacity
  const keys = dimensions(solid, options?.diameter)
  const measures = keys.map(key => ({ key, text: `${values[key]} ${unit}`, label: names[key] }))
  const model = options?.inside || capacity ? `L’intérieur a la forme d’${models[solid]}.` : `${title} a la forme d’${models[solid]}.`
  const facts = measures.map(({ key, text }) => {
    const subject = key === 'edge' ? 'Une arête' : key === 'diameter' || key === 'radius'
      ? `Le ${names[key].toLowerCase()}${solid === 'boule' ? '' : ' de la base'}`
      : `La ${names[key].toLowerCase()}`
    return `${subject} mesure ${text}.`
  })
  const { numerator, denominator, formula } = volume(solid, values)
  // Une seule conversion et un seul arrondi, après le calcul du lot entier.
  const total = numerator * amount
  const divisor = denominator * (capacity === 'L' ? 1000 : 1)
  const small = total * 10 < divisor
  const scale = small ? 100000 : 100
  const fraction = (total % divisor) * scale
  const rounded = Math.floor(total / divisor) + Math.round(fraction / divisor) / scale
  const approximate = fraction % divisor !== 0
  const notes: string[] = []
  if (values.radius || values.diameter) notes.push('Prenez π = 3,14.')
  if (capacity) notes.push(capacity === 'L' ? '1 L = 1 000 cm³.' : '1 mL = 1 cm³.')
  if (approximate) notes.push(small ? 'Arrondissez à 5 décimales.' : 'Arrondissez au centième.')
  const intro = substitute(scene)
  const falc = [...intro.split(/(?<=\.) /), model, ...facts, ...notes]
  const normal = solid === 'pave'
    ? `Le pavé mesure ${values.length} ${unit} de long, ${values.width} ${unit} de large et ${values.height} ${unit} de haut.`
    : facts.join(' ')
  const question = substitute(task)
  const answer = `${fmt(rounded)} ${capacity ?? unit + '³'}`
  const expression = formula + (amount > 1 ? ` × ${amount}` : '') + (capacity === 'L' ? ' ÷ 1 000' : '')
  const radius = values.diameter ? `${values.diameter} ÷ 2 = ${fmt(values.diameter / 2)} ${unit}\n` : ''
  const calcAnswer = `${radius}${expression} ${approximate ? '≈' : '='} ${answer}`
  const responseAnswer = `${capacity ? 'La capacité' : amount > 1 ? 'Le volume total' : 'Le volume'} est ${approximate ? 'd’environ ' : 'de '}${answer}.`
  return {
    layout: 'text', problemTemplateId: `${VOLUME_STORIES}-${image}`, problemVars: values,
    geometryStory: {
      source: { type: VOLUME_STORIES, variant: solid, index }, title, falc, a2: [intro, model, normal, ...notes].join(' '),
      illustration: `${imageRoot}/actions/${image}.webp`,
      volumePlan: { solid, object: `${imageRoot}/objets/${image}.webp`, measures },
      parts: [{ question, calcAnswer, responseAnswer, answer }],
    },
    prompt: [...falc, question].join('\n'), answer, calcAnswer, responseAnswer,
  }
}

export function volumeStoryNumberSource(solid: Solid, index: number, values: Values) {
  const controls = controlsFor(solid, index)
  return { controls, values, build(next: Values) {
    if (controls.some(({ key, min, max }) => !Number.isInteger(next[key]) || next[key]! < min! || next[key]! > max!)) return
    if (solid === 'pave' && next.length! <= next.width!) return
    return buildVolumeStory(solid, index, next)
  } }
}

export function drawVolumeStory(solid: Solid, index: number, rng: Rng, range?: NumberRange): MathItem {
  const [, , , , , sizes, options] = volumeSituations[solid][index]!
  const controls = controlsFor(solid, index)
  const values: Values = {}
  for (const [i, { key, min, max }] of controls.entries()) {
    const base = key === 'amount' ? options!.amount! : sizes[i]!
    const delta = Math.max(1, Math.round(base / 6))
    const lower = Math.max(min!, range ? Math.ceil(range.min) : base - delta)
    const upper = Math.min(max!, range ? Math.floor(range.max) : base + delta)
    if (lower > upper) return noWorksheetValues()
    values[key] = int(rng, lower, upper)
  }
  if (solid === 'pave' && values.length! <= values.width!) {
    const lower = Math.max(1, Math.ceil(range?.min ?? 1))
    const upper = Math.min(999, Math.floor(range?.max ?? 999))
    if (lower >= upper) return noWorksheetValues()
    const a = values.width!, b = values.length!
    values.length = Math.min(upper, a === b ? a + 1 : a)
    values.width = Math.min(values.length - 1, b)
  }
  return buildVolumeStory(solid, index, values)
}
