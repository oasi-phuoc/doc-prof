import { fmt } from './column-arith'
import type { MathItem } from './types'
import { parseFrNumber } from '@/tpm/libre-parse'

export const DECIMAL_UNIT_BOUNDS = 'decimaux-encadrer'
export const DECIMAL_TENTH_BOUNDS = 'decimaux-encadrer-dixieme'
export const INSERT_NUMBER = 'nombres-intercaler'

export function decimalBoundsExerciseType(type: string, variant?: string): string {
  return type === DECIMAL_UNIT_BOUNDS && variant === 'dixieme' ? DECIMAL_TENTH_BOUNDS : type
}

export const boundsSteps: Readonly<Partial<Record<string, number>>> = {
  'nombres-encadrer-10': 10,
  'nombres-encadrer-100': 100,
  [DECIMAL_UNIT_BOUNDS]: 1,
  [DECIMAL_TENTH_BOUNDS]: 0.1,
}

export function boundsItem(value: number, step: number): MathItem {
  const scale = step === 0.1 ? 10 : 1
  const normalized = Math.round(value * scale * 1e6) / 1e6
  const a = (Math.ceil(normalized / (step * scale)) - 1) * step
  const b = (Math.floor(normalized / (step * scale)) + 1) * step
  const prompt = fmt(value)
  return { layout: 'encadrement', a, b, prompt, answer: `${fmt(a)} < ${prompt} < ${fmt(b)}` }
}

export function insertNumberItem(a: number, b: number, value: number): MathItem {
  const prompt = fmt(value)
  return { layout: 'encadrement', a, b, prompt, answer: prompt, intervalMissingMiddle: true }
}

export function normalizeIntervalItems(type: string, items: MathItem[]): MathItem[] {
  if (type === INSERT_NUMBER) return items.map(item => {
    if (item.layout === 'encadrement') return item
    const match = /^Entre ([\d,.]+) et ([\d,.]+)\./.exec(item.prompt ?? '')
    if (!match) return item
    const a = parseFrNumber(match[1]!)
    const b = parseFrNumber(match[2]!)
    const value = parseFrNumber(item.answer.replace(/ \(exemple\)$/, ''))
    return a != null && b != null && value != null && a < value && value < b
      ? { ...item, ...insertNumberItem(a, b, value) } : item
  })
  if (type !== DECIMAL_UNIT_BOUNDS || !items.some(item => item.worksheetPractice?.rows)) return items
  return items.flatMap(item => {
    if (!item.worksheetPractice?.rows?.length) return [item]
    return item.worksheetPractice.rows.map<MathItem>((row, index) => {
      const [lower, middle, upper] = row.answer.split(' < ')
      const a = parseFrNumber(lower ?? '')
      const value = parseFrNumber(middle ?? '')
      const b = parseFrNumber(upper ?? '')
      if (a == null || value == null || b == null || !(a < value && value < b)) return {
        ...item, libreId: index === 0 ? item.libreId : undefined,
        worksheetPractice: { rows: [row] }, answer: row.answer,
      }
      return { ...boundsItem(value, 1), libreId: index === 0 ? item.libreId : undefined, libreLocked: item.libreLocked, points: item.points }
    })
  })
}
