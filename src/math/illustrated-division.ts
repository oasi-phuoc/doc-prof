import { noWorksheetValues, type NumberRange } from './difficulty'
import { shuffle, type Rng } from './rng'
import type { MathItem } from './types'

export const ILLUSTRATED_DIVISION = 'division-images'
export const ILLUSTRATED_DIVISION_VARIANTS = { crayons: 'Crayons', glaces: 'Glaces', billes: 'Billes de couleur' } as const
export const DIVISION_PICTURE_MAX_TOTAL = 144
export const DIVISION_PICTURE_DEFAULT_MIN = 4
export const DIVISION_PICTURE_MAX_QUESTIONS = 6
export const ICE_CREAM_SCOOP_VARIANTS = 10
type DivisionPictureForm = keyof typeof ILLUSTRATED_DIVISION_VARIANTS
type DivisionPictureStyle = { capacityMin: number; capacityMax: number; illustrationCount: number }
const styles: Record<DivisionPictureForm, DivisionPictureStyle> = {
  crayons: { capacityMin: 4, capacityMax: 12, illustrationCount: 10 },
  glaces: { capacityMin: 1, capacityMax: 12, illustrationCount: 6 },
  billes: { capacityMin: 7, capacityMax: 12, illustrationCount: 12 },
}

export const divisionPictureForm = (variant?: string): DivisionPictureForm =>
  variant === 'glaces' || variant === 'billes' ? variant : 'crayons'
export const divisionPictureStyle = (variant?: string) => styles[divisionPictureForm(variant)]

export type DivisionPicture = {
  kind: 'divide'
  form: DivisionPictureForm
  total: number
  capacity: number
  illustration: number
  allowRemainder: boolean
}

const pictureWording = {
  crayons: {
    read: 'Lisez le nombre de crayons sur le pot.', count: 'Comptez les places dans la boîte.',
    calculate: 'Calculez combien de boîtes vous pouvez remplir.', remaining: 'Indiquez combien de crayons restent.',
    unit: 'boîte pleine', units: 'boîtes pleines', leftover: 'crayon restant', leftovers: 'crayons restants',
  },
  glaces: {
    read: 'Lisez le nombre de boules de glace sur le pot.', count: 'Comptez les boules sur le plateau.',
    calculate: 'Calculez combien de plateaux identiques vous pouvez servir.', remaining: 'Indiquez combien de boules restent.',
    unit: 'plateau', units: 'plateaux', leftover: 'boule restante', leftovers: 'boules restantes',
  },
  billes: {
    read: 'Lisez le nombre de billes sur le sac.', count: 'Comptez les billes qui forment la lettre.',
    calculate: 'Calculez combien de lettres identiques vous pouvez former.', remaining: 'Indiquez combien de billes restent.',
    unit: 'lettre', units: 'lettres', leftover: 'bille restante', leftovers: 'billes restantes',
  },
} as const

export function divisionPictureInstruction(variant?: string, allowRemainder = false) {
  const { read, count, calculate, remaining } = pictureWording[divisionPictureForm(variant)]
  return [read, count, calculate, ...(allowRemainder ? [remaining] : [])].join('\n')
}

export function divisionPictureResult({ form, total, capacity, allowRemainder }: DivisionPicture) {
  const quotient = Math.floor(total / capacity)
  const remainder = total % capacity
  const { unit, units, leftover, leftovers } = pictureWording[form]
  return {
    calculation: `${total} ÷ ${capacity} = ${quotient}${remainder ? ` (reste ${remainder})` : ''}`,
    answer: `${quotient} ${quotient > 1 ? units : unit}${allowRemainder
      ? ` et ${remainder} ${remainder > 1 ? leftovers : leftover}` : ''}`,
  }
}

export function illustratedDivisionItems(count: number, rng: Rng, variant?: string, allowRemainder = false, range?: NumberRange): MathItem[] {
  const form = divisionPictureForm(variant)
  const { capacityMin, capacityMax, illustrationCount } = divisionPictureStyle(form)
  const min = Math.max(1, Math.ceil(range?.min ?? DIVISION_PICTURE_DEFAULT_MIN))
  const max = Math.min(DIVISION_PICTURE_MAX_TOTAL, Math.floor(range?.max ?? DIVISION_PICTURE_MAX_TOTAL))
  const firstCapacity = Math.max(capacityMin, Math.ceil(range?.secondMin ?? capacityMin))
  const lastCapacity = Math.min(capacityMax, Math.floor(range?.secondMax ?? capacityMax))
  const pairs: Array<{ total: number; capacity: number }> = []
  for (let capacity = firstCapacity; capacity <= lastCapacity; capacity++) {
    for (let total = min; total <= max; total++) {
      if ((!allowRemainder && total % capacity !== 0) || Math.floor(total / capacity) > (range?.resultMax ?? Infinity)) continue
      pairs.push({ total, capacity })
    }
  }
  if (!pairs.length) return [noWorksheetValues()]
  const withRemainder = allowRemainder ? pairs.filter(({ total, capacity }) => total % capacity !== 0) : []
  const values = shuffle(rng, withRemainder.length ? withRemainder : pairs)
  const illustrations = shuffle(rng, Array.from({ length: illustrationCount }, (_, index) => index + 1))
  return Array.from({ length: Math.min(DIVISION_PICTURE_MAX_QUESTIONS, count) }, (_, index) => {
    const pictureMath: DivisionPicture = { kind: 'divide', form, allowRemainder, illustration: illustrations[index]!,
      ...values[index % values.length]! }
    return { layout: 'picture-math', pictureMath, answer: divisionPictureResult(pictureMath).answer, hideItemNumber: true }
  })
}
