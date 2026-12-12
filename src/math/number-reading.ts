import { int, shuffle, type Rng } from './rng'
import { DEFAULT_NUMBER_DRAWING, numberDrawingTemplates } from './number-drawing-templates'
import type { MathItem } from './types'
import { noWorksheetValues, type NumberRange } from './difficulty'

export const FRENCH_NUMBER_THEORY = 'math-theorie-nombres-francais'
export const CONNECT_NUMBERS = 'nombres-compter-jusqua-100'
export const CONNECT_INSTRUCTION = 'Commence au plus petit nombre. Relie les points en suivant les nombres dans l’ordre croissant. Puis relie le dernier point au premier.'
export type NumberDrawingMode = 'consecutive' | 'gaps'
export type NumberDrawing = { id: string; name: string; outline: number[][]; first: number; last: number; numbers?: number[] }

export const NUMBER_DRAWING_COUNT = numberDrawingTemplates.length

export function drawingItem(drawing: NumberDrawing): MathItem {
  const { first, last } = drawing
  return {
    layout: 'text',
    prompt: `Relie les points du plus petit nombre (${first}) au plus grand (${last}). Puis relie ${last} à ${first}.`,
    answer: drawing.name,
    numberDrawing: drawing,
  }
}

export function drawingOutline(template: (typeof numberDrawingTemplates)[number]) {
  return template.points.map(([x, y]) => [100 * x / template.width, 100 * y / template.height])
}

export function numberDrawingItems(count: number, rng: Rng, mode: NumberDrawingMode = 'consecutive', templateId?: string,
  range?: NumberRange): MathItem[] {
  if (count < 1) return []
  const min = Math.max(1, Math.ceil(range?.min ?? 1))
  const max = Math.min(100, Math.floor(range?.max ?? 100))
  const firstTemplate = numberDrawingTemplates.find(({ id }) => id === templateId) ?? DEFAULT_NUMBER_DRAWING
  const gaps = mode === 'gaps'
  const fits = ({ points }: (typeof numberDrawingTemplates)[number]) => points.length + Number(gaps) <= max - min + 1
  if (!fits(firstTemplate)) return [noWorksheetValues()]
  const others = numberDrawingTemplates.filter(template => template !== firstTemplate && fits(template))
  const selected = [firstTemplate, ...shuffle(rng, others).slice(0, count - 1)]
  return selected.map(template => {
    const { id, name, points } = template
    const size = points.length
    const first = int(rng, min, max - size + 1)
    const outline = drawingOutline(template)
    if (!gaps) return drawingItem({ id, name, outline, first, last: first + size - 1 })
    const jump = int(rng, 1, size - 1)
    const numbers = shuffle(rng, Array.from({ length: max - min }, (_, index) => min + index))
      .slice(0, size).sort((a, b) => a - b)
      .map((number, index) => number + Number(index >= jump))
    return drawingItem({ id, name, outline, first: numbers[0]!, last: numbers[size - 1]!, numbers })
  })
}
