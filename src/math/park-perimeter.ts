import { fmt } from './column-arith'
import { noWorksheetValues, pickInRange, type NumberRange } from './difficulty'
import { PERIMETER_DEFAULT_RANGE } from './mesures'
import { int, pick, type Rng } from './rng'
import { parkScene, parkScenesForVariant } from './park-perimeter-scenes'
import type { Difficulty, MathItem } from './types'

export const PARK_PERIMETER = 'parc-perimetres'
export const PARK_PERIMETER_VARIANTS = {
  terrain: 'Tour d’un carré ou d’un rectangle',
  cloture: 'Clôture avec une entrée',
  bassin: 'Tour d’un cercle',
  largeur: 'Côté manquant',
  jardin: 'Contour d’une figure composée',
  polygone: 'Tour d’un polygone',
  partage: 'Deux terrains avec un côté commun',
  'demi-cercle': 'Contour d’un demi-cercle',
} as const

export const parkPlanImage = '/lib/images/maths/parc-perimetres/plan.webp'

type Rectangle = { length: number; width: number }

export type ParkPerimeter = (
  | ({ kind: 'terrain' } & Rectangle)
  | ({ kind: 'cloture'; entrance: number } & Rectangle)
  | { kind: 'bassin'; known: 'rayon' | 'diametre'; measure: number }
  | { kind: 'largeur'; length: number; perimeter: number }
  | ({ kind: 'jardin'; upperSide: number; notch: number } & Rectangle)
  | { kind: 'compose'; horizontal: number; vertical: number }
  | { kind: 'polygone'; measures: number[] }
  | { kind: 'partage'; lengthA: number; lengthB: number; width: number }
  | { kind: 'demi-cercle'; diameter: number }
) & { sceneId?: string }

export const metres = (length: number) => `${fmt(length)} m`
const rectanglePerimeter = ({ length, width }: Rectangle) => 2 * (length + width)
export const parkIsSquare = ({ sceneId }: ParkPerimeter) => parkScene(sceneId)?.kind === 'carre'
export const parkSideName = (index: number, count: number) => `${'ABCDEFGH'[index]}${'ABCDEFGH'[(index + 1) % count]}`
const toHundredth = (value: number) => Math.round((value + Number.EPSILON) * 100) / 100

export function parkWidth(practice: Extract<ParkPerimeter, { kind: 'largeur' }>) {
  return parkIsSquare(practice) ? practice.perimeter / 4 : practice.perimeter / 2 - practice.length
}

export function gardenSideLengths({ length, width, upperSide, notch }: Extract<ParkPerimeter, { kind: 'jardin' }>) {
  return [length, upperSide, notch, width - upperSide, length - notch, width] as const
}

export function parkPolygonLengths(practice: Extract<ParkPerimeter, { kind: 'polygone' }>): number[] {
  const scene = parkScene(practice.sceneId)
  return scene?.kind === 'polygone' ? scene.slots.map(slot => practice.measures[slot]!) : practice.measures
}

export function parkCompositeSides(practice: Extract<ParkPerimeter, { kind: 'compose' }>) {
  const scene = parkScene(practice.sceneId)
  if (scene?.kind !== 'compose') return { sides: [], missing: [] }
  const sides = scene.grid.map(([x, y], index) => {
    const [nextX, nextY] = scene.grid[(index + 1) % scene.grid.length]!
    const horizontal = y === nextY
    const change = horizontal ? nextX - x : nextY - y
    return { horizontal, sign: Math.sign(change), length: Math.abs(change) * (horizontal ? practice.horizontal : practice.vertical) }
  })
  const missing = [sides.findLastIndex(side => side.horizontal), sides.findLastIndex(side => !side.horizontal)].sort((a, b) => a - b)
  return { sides, missing }
}

export function validParkPerimeter(practice: ParkPerimeter): string | undefined {
  if (practice.kind === 'largeur' && !parkIsSquare(practice) && (parkWidth(practice) <= 0 || parkWidth(practice) > practice.length)) {
    return 'Saisissez un périmètre qui donne une largeur positive et au plus égale à la longueur.'
  }
  if (practice.kind === 'jardin' && (practice.notch >= practice.length || practice.upperSide >= practice.width)) {
    return 'Gardez le renfoncement plus petit que les dimensions totales du jardin.'
  }
  if ((practice.kind === 'terrain' || practice.kind === 'cloture') && practice.width > practice.length) {
    return 'La largeur doit être au plus égale à la longueur du terrain.'
  }
  if (practice.kind === 'cloture' && practice.entrance >= practice.length) {
    return 'L’entrée doit être plus étroite que le côté du terrain qui la contient.'
  }
  if (practice.kind === 'polygone') {
    const sides = parkPolygonLengths(practice)
    if (sides.length === 3 && 2 * Math.max(...sides) >= sides.reduce((sum, side) => sum + side, 0)) {
      return 'La somme des deux petits côtés doit dépasser le plus grand côté du triangle.'
    }
    if (practice.measures.length === 3 && sides.length === 4) {
      const [top, edge, bottom] = sides as [number, number, number, number]
      if (bottom <= top || (bottom - top) / 2 >= edge) return 'Vérifiez que la grande base est plus longue et que les côtés obliques permettent de fermer le trapèze.'
    }
  }
}

function fieldCalculation(practice: Extract<ParkPerimeter, { kind: 'terrain' | 'cloture' }>, result: number) {
  const formula = parkIsSquare(practice) ? `4 × ${fmt(practice.length)}` : `2 × (${fmt(practice.length)} + ${fmt(practice.width)})`
  return `${formula} = ${fmt(result)}`
}

export function parkPerimeterQuestions(practice: ParkPerimeter): { prompt: string; calculation: string; answer: string }[] {
  switch (practice.kind) {
    case 'terrain': {
      const perimeter = rectanglePerimeter(practice)
      return [{ prompt: 'Calculez la longueur du contour indiqué sur le plan.',
        calculation: fieldCalculation(practice, perimeter), answer: metres(perimeter) }]
    }
    case 'cloture': {
      const perimeter = rectanglePerimeter(practice)
      const fence = perimeter - practice.entrance
      return [{ prompt: 'Calculez le tour complet en comptant aussi l’ouverture de l’entrée.',
        calculation: fieldCalculation(practice, perimeter), answer: metres(perimeter) },
      { prompt: 'Quelle longueur de clôture faut-il installer en laissant l’entrée ouverte ?',
        calculation: `${fmt(perimeter)} − ${fmt(practice.entrance)} = ${fmt(fence)}`, answer: metres(fence) }]
    }
    case 'bassin': {
      const { known, measure } = practice
      const circumference = toHundredth((known === 'rayon' ? 2 : 1) * measure * 3.14)
      return [{ prompt: 'Calculez la circonférence. Prenez π ≈ 3,14. Arrondissez au centième de mètre si nécessaire.',
        calculation: `${known === 'rayon' ? '2 × ' : ''}3,14 × ${fmt(measure)} ≈ ${fmt(circumference)}`, answer: `Environ ${metres(circumference)}` }]
    }
    case 'largeur': {
      const width = parkWidth(practice)
      const square = parkIsSquare(practice)
      return [{ prompt: `Le périmètre de la figure est de ${metres(practice.perimeter)}. ${square ? 'Retrouvez la longueur d’un côté.' : 'Retrouvez sa largeur.'}`,
        calculation: `${fmt(practice.perimeter)} ÷ ${square ? '4' : `2 − ${fmt(practice.length)}`} = ${fmt(width)}`, answer: metres(width) }]
    }
    case 'jardin': {
      const sides = gardenSideLengths(practice)
      const total = sides.reduce((sum, side) => sum + side, 0)
      return [
        { prompt: 'Calculez la longueur du côté DE.', calculation: `${fmt(sides[5])} − ${fmt(sides[1])} = ${fmt(sides[3])}`, answer: metres(sides[3]) },
        { prompt: 'Calculez la longueur du côté EF.', calculation: `${fmt(sides[0])} − ${fmt(sides[2])} = ${fmt(sides[4])}`, answer: metres(sides[4]) },
        { prompt: 'Calculez le périmètre du jardin en suivant les six côtés du contour.',
          calculation: `${sides.map(fmt).join(' + ')} = ${fmt(total)}`, answer: metres(total) },
      ]
    }
    case 'polygone': {
      const sides = parkPolygonLengths(practice)
      const total = sides.reduce((sum, side) => sum + side, 0)
      return [{ prompt: 'Additionnez les longueurs du contour. Quel est le périmètre de la figure ?',
        calculation: `${sides.map(fmt).join(' + ')} = ${fmt(total)}`, answer: metres(total) }]
    }
    case 'compose': {
      const { sides, missing } = parkCompositeSides(practice)
      const total = sides.reduce((sum, side) => sum + side.length, 0)
      const tasks = missing.map(index => {
        const side = sides[index]!
        const opposite = sides.filter(other => other.horizontal === side.horizontal && other.sign !== side.sign)
        const known = sides.filter((other, i) => i !== index && other.horizontal === side.horizontal && other.sign === side.sign)
        const sum = (edges: typeof sides) => edges.reduce((length, edge) => length + edge.length, 0)
        const expression = known.length ? `${fmt(sum(opposite))} − ${fmt(sum(known))}` : opposite.map(edge => fmt(edge.length)).join(' + ')
        return { prompt: `Calculez la longueur du côté ${parkSideName(index, sides.length)}.`,
          calculation: `${expression} = ${fmt(side.length)}`, answer: metres(side.length) }
      })
      return [...tasks, { prompt: 'Calculez le périmètre en suivant tous les côtés extérieurs.',
        calculation: `${sides.map(side => fmt(side.length)).join(' + ')} = ${fmt(total)}`, answer: metres(total) }]
    }
    case 'partage': {
      const { lengthA, lengthB, width } = practice
      const first = rectanglePerimeter({ length: lengthA, width })
      const second = rectanglePerimeter({ length: lengthB, width })
      const total = first + second - 2 * width
      return [{ prompt: 'Calculez le périmètre de la partie A.',
        calculation: `2 × (${fmt(lengthA)} + ${fmt(width)}) = ${fmt(first)}`, answer: metres(first) },
      { prompt: 'Calculez le périmètre de la partie B.',
        calculation: `2 × (${fmt(lengthB)} + ${fmt(width)}) = ${fmt(second)}`, answer: metres(second) },
      { prompt: 'Calculez le périmètre extérieur des deux parties réunies.',
        calculation: `${fmt(first)} + ${fmt(second)} − 2 × ${fmt(width)} = ${fmt(total)}`, answer: metres(total) }]
    }
    case 'demi-cercle': {
      const diameter = fmt(practice.diameter)
      const arc = (3.14 * practice.diameter) / 2
      const total = toHundredth(arc + practice.diameter)
      return [{ prompt: 'Calculez la longueur de l’arc. Utilisez π ≈ 3,14 et arrondissez au centième de mètre.',
        calculation: `3,14 × ${diameter} ÷ 2 ≈ ${fmt(toHundredth(arc))}`, answer: `Environ ${metres(toHundredth(arc))}` },
      { prompt: 'Calculez le périmètre du demi-cercle fermé en ajoutant le diamètre.',
        calculation: `(3,14 × ${diameter} ÷ 2) + ${diameter} ≈ ${fmt(total)}`, answer: `Environ ${metres(total)}` }]
    }
  }
}

export function parkPerimeterItem(practice: ParkPerimeter): MathItem {
  const answer = parkPerimeterQuestions(practice).map(({ answer }) => answer).join(' · ')
  return { layout: 'text', hideItemNumber: true, parkPerimeter: practice, answer }
}

export function parkPerimeterItems(rng: Rng, difficulty: Difficulty, variant: string | undefined, planId?: string,
  bounds: NumberRange = PERIMETER_DEFAULT_RANGE): MathItem[] {
  const precision = 10 ** (bounds.decimals ? bounds.places ?? 1 : 0)
  const range = { ...bounds, min: Math.max(bounds.min, 1 / precision) }
  const draw = () => pickInRange(rng, range)
  const pickScale = (factors: number[]) => {
    const min = Math.ceil(range.min * precision / Math.min(...factors) - 1e-9)
    const max = Math.floor(range.max * precision / Math.max(...factors) + 1e-9)
    return min <= max ? int(rng, min, max) / precision : undefined
  }
  const choices = parkScenesForVariant(variant)
  const scene = choices.find(option => option.id === planId) ?? pick(rng, choices)
  const sceneId = scene.id
  const [width, length] = [draw(), draw()].sort((a, b) => a - b) as [number, number]
  const terrain = { length, width: scene.kind === 'carre' ? length : width }
  switch (variant) {
    case 'cloture': {
      const first = Math.ceil(range.min * precision - 1e-9)
      const last = Math.floor(range.max * precision + 1e-9)
      if (last <= first) return [noWorksheetValues()]
      const entrance = pickInRange(rng, { ...range, max: (last - 1) / precision })
      const fenceLength = Math.max(terrain.length, entrance + 1 / precision)
      return [parkPerimeterItem({ kind: 'cloture', sceneId, length: fenceLength,
        width: scene.kind === 'carre' ? fenceLength : terrain.width, entrance })]
    }
    case 'bassin': {
      const known = difficulty === 'avance' || difficulty === 'moyen' && int(rng, 0, 1) ? 'rayon' : 'diametre'
      return [parkPerimeterItem({ kind: 'bassin', sceneId, known, measure: draw() })]
    }
    case 'largeur':
      return [parkPerimeterItem({ kind: 'largeur', sceneId, length: terrain.length, perimeter: rectanglePerimeter(terrain) })]
    case 'jardin': {
      const { sides } = parkCompositeSides({ kind: 'compose', sceneId, horizontal: 1, vertical: 1 })
      const horizontal = pickScale(sides.filter(side => side.horizontal).map(side => side.length))
      const vertical = pickScale(sides.filter(side => !side.horizontal).map(side => side.length))
      return horizontal === undefined || vertical === undefined ? [noWorksheetValues()]
        : [parkPerimeterItem({ kind: 'compose', sceneId, horizontal, vertical })]
    }
    case 'polygone': {
      if (scene.kind !== 'polygone') return []
      const scale = pickScale(scene.measures)
      return scale === undefined ? [noWorksheetValues()]
        : [parkPerimeterItem({ kind: 'polygone', sceneId, measures: scene.measures.map(value => value * scale) })]
    }
    case 'partage':
      return [parkPerimeterItem({ kind: 'partage', sceneId, lengthA: draw(), lengthB: draw(), width: draw() })]
    case 'demi-cercle':
      return [parkPerimeterItem({ kind: 'demi-cercle', sceneId, diameter: draw() })]
    default: return [parkPerimeterItem({ kind: 'terrain', sceneId, ...terrain })]
  }
}
