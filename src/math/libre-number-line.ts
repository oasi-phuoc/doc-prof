import { control } from './libre-question-values'

export const LINE_DECIMAL_SCALE = 1_000_000
const maxLineValue = Number.MAX_SAFE_INTEGER

export function lineValueField(label: string, value: number, scale = 1) {
  return { ...control(label, value, -maxLineValue / scale, maxLineValue / scale, scale === 1), step: 1 / scale }
}

export function lineFields(start: number, end: number, step: number, scale = 1) {
  return [
    lineValueField('Min de la droite', start, scale),
    lineValueField('Max de la droite', end, scale),
    { ...lineValueField('Pas de graduation', step, scale), min: 1 / scale },
  ]
}

export function readLineFields(values: readonly number[], scale = 1) {
  const numbers = values.map(value => Math.round(value * scale))
  if (numbers.some((value, index) => !Number.isSafeInteger(value) || value / scale !== values[index])) {
    return 'Respectez la précision des graduations.'
  }
  const [start, end, step, ...targets] = numbers as [number, number, number, ...number[]]
  const span = end - start
  if (!Number.isSafeInteger(span) || span <= 0 || step <= 0 || span % step !== 0 || span / step > 300) {
    return 'Choisissez deux bornes séparées par 1 à 300 intervalles du pas indiqué.'
  }
  return { start, end, step, intervals: span / step, targets }
}
