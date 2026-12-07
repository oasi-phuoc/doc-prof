import { int, shuffle, type Rng } from './rng'
import { DEFAULT_NUMBER_DRAWING, numberDrawingTemplates } from './number-drawing-templates'
import type { MathItem } from './types'

export const FRENCH_NUMBER_THEORY = 'math-theorie-nombres-francais'
export const CONNECT_NUMBERS = 'nombres-compter-jusqua-100'
export const CONNECT_INSTRUCTION = 'Commence au plus petit nombre. Relie les points en suivant les nombres dans l’ordre croissant. Puis relie le dernier point au premier.'
export type NumberDrawingMode = 'consecutive' | 'gaps'
export type NumberDrawing = { id: string; name: string; outline: number[][]; first: number; last: number; numbers?: number[] }

export const NUMBER_DRAWING_COUNT = numberDrawingTemplates.length

function drawingItem(drawing: NumberDrawing, rng: Rng, mode: NumberDrawingMode): MathItem {
  const size = drawing.last - drawing.first + 1
  let { first, last } = drawing
  let numbers: number[] | undefined
  if (mode === 'gaps') {
    // Leave one value available to guarantee a jump, even if the draw is consecutive.
    const jump = int(rng, 1, size - 1)
    numbers = shuffle(rng, Array.from({ length: 99 }, (_, index) => index + 1))
      .slice(0, size).sort((a, b) => a - b)
      .map((number, index) => number + (index >= jump ? 1 : 0))
    first = numbers[0]!
    last = numbers[size - 1]!
  }
  return {
    layout: 'text',
    prompt: `Relie les points du plus petit nombre (${first}) au plus grand (${last}). Puis relie ${last} à ${first}.`,
    answer: drawing.name,
    numberDrawing: { ...drawing, first, last, numbers },
  }
}

export function numberDrawingItems(count: number, rng: Rng, mode: NumberDrawingMode = 'consecutive', templateId?: string): MathItem[] {
  if (count < 1) return []
  const firstTemplate = numberDrawingTemplates.find(({ id }) => id === templateId) ?? DEFAULT_NUMBER_DRAWING
  const others = numberDrawingTemplates.filter(template => template !== firstTemplate)
  const selected = [firstTemplate, ...shuffle(rng, others).slice(0, count - 1)]
  return selected.map(({ id, name, width, height, points }) => {
    const first = int(rng, 1, 101 - points.length)
    const outline = points.map(([x, y]) => [100 * x / width, 100 * y / height])
    return drawingItem({ id, name, first, last: first + points.length - 1, outline }, rng, mode)
  })
}
