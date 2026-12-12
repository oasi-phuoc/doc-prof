import { fmt } from './column-arith'
import { int, type Rng } from './rng'
import type { Difficulty, MathItem } from './types'

export const PARK_PERIMETER = 'parc-perimetres'
export const PARK_PERIMETER_VARIANTS = {
  terrain: 'Tour du terrain',
  cloture: 'Clôture avec une entrée',
  bassin: 'Tour du bassin',
  largeur: 'Côté manquant',
  jardin: 'Contour du jardin en L',
} as const

export const parkPlanImage = '/lib/images/maths/parc-perimetres/plan.webp'

type Rectangle = { length: number; width: number }

export type ParkPerimeter =
  | ({ kind: 'terrain' } & Rectangle)
  | ({ kind: 'cloture'; entrance: number } & Rectangle)
  | { kind: 'bassin'; known: 'rayon' | 'diametre'; measure: number }
  | { kind: 'largeur'; length: number; perimeter: number }
  | ({ kind: 'jardin'; upperSide: number; notch: number } & Rectangle)

export const metres = (length: number) => `${fmt(length)} m`
const rectanglePerimeter = ({ length, width }: Rectangle) => 2 * (length + width)

export function parkWidth({ length, perimeter }: Extract<ParkPerimeter, { kind: 'largeur' }>) {
  return perimeter / 2 - length
}

export function gardenSideLengths({ length, width, upperSide, notch }: Extract<ParkPerimeter, { kind: 'jardin' }>) {
  return [length, upperSide, notch, width - upperSide, length - notch, width] as const
}

export function validParkPerimeter(practice: ParkPerimeter): string | undefined {
  if (practice.kind === 'largeur' && (parkWidth(practice) <= 0 || parkWidth(practice) > practice.length)) {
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
}

export function parkPerimeterQuestions(practice: ParkPerimeter): { prompt: string; calculation: string; answer: string }[] {
  switch (practice.kind) {
    case 'terrain': {
      const perimeter = rectanglePerimeter(practice)
      return [{ prompt: 'Quelle distance parcourez-vous en faisant un tour complet du terrain ?',
        calculation: `2 × (${fmt(practice.length)} + ${fmt(practice.width)}) = ${fmt(perimeter)}`, answer: metres(perimeter) }]
    }
    case 'cloture': {
      const perimeter = rectanglePerimeter(practice)
      const fence = perimeter - practice.entrance
      return [{ prompt: 'Calculez le tour complet du terrain en comptant aussi l’ouverture de l’entrée.',
        calculation: `2 × (${fmt(practice.length)} + ${fmt(practice.width)}) = ${fmt(perimeter)}`, answer: metres(perimeter) },
      { prompt: 'Quelle longueur de clôture faut-il installer autour du terrain en laissant l’entrée ouverte ?',
        calculation: `${fmt(perimeter)} − ${fmt(practice.entrance)} = ${fmt(fence)}`, answer: metres(fence) }]
    }
    case 'bassin': {
      const { known, measure } = practice
      const circumference = Math.round((known === 'rayon' ? 2 : 1) * measure * 314) / 100
      return [{ prompt: 'Calculez le tour du bassin. Prenez π ≈ 3,14. Arrondissez au centième de mètre si nécessaire.',
        calculation: `${known === 'rayon' ? '2 × ' : ''}3,14 × ${fmt(measure)} ≈ ${fmt(circumference)}`, answer: `Environ ${metres(circumference)}` }]
    }
    case 'largeur': {
      const width = parkWidth(practice)
      return [{ prompt: `Le périmètre du terrain est de ${metres(practice.perimeter)}. Retrouvez sa largeur.`,
        calculation: `${fmt(practice.perimeter)} ÷ 2 − ${fmt(practice.length)} = ${fmt(width)}`, answer: metres(width) }]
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
  }
}

export function parkPerimeterItem(practice: ParkPerimeter): MathItem {
  const answer = parkPerimeterQuestions(practice).map(({ answer }) => answer).join(' · ')
  return { layout: 'text', hideItemNumber: true, parkPerimeter: practice, answer }
}

export function parkPerimeterItems(rng: Rng, difficulty: Difficulty, variant: string | undefined): MathItem[] {
  const measured = (min: number, max: number) => int(rng, min, max) + (difficulty === 'avance' ? int(rng, 0, 1) / 2 : 0)
  const terrain = { length: measured(38, 62), width: measured(19, 31) }
  switch (variant) {
    case 'cloture': return [parkPerimeterItem({ kind: 'cloture', ...terrain, entrance: measured(2, 6) })]
    case 'bassin': {
      const known = difficulty === 'avance' || difficulty === 'moyen' && int(rng, 0, 1) ? 'rayon' : 'diametre'
      return [parkPerimeterItem({ kind: 'bassin', known, measure: known === 'rayon' ? measured(5, 12) : measured(10, 24) })]
    }
    case 'largeur':
      return [parkPerimeterItem({ kind: 'largeur', length: terrain.length, perimeter: rectanglePerimeter(terrain) })]
    case 'jardin':
      return [parkPerimeterItem({ kind: 'jardin', length: measured(28, 44), width: measured(19, 27),
        upperSide: measured(7, 12), notch: measured(9, 15) })]
    default: return [parkPerimeterItem({ kind: 'terrain', ...terrain })]
  }
}
