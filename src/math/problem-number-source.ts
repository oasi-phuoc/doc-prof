import { illustratedProblemNumberSource } from './illustrated-problems'
import { geometryStoryNumberSource } from './geometry-story-problems'
import { fixedProblemModel } from './falc-problems'
import { validProblemNumber, type ProblemNumber } from './fixed-problem-values'
import { menuProblemFromOrder } from './foundations-practice'
import { matchesProblemWording, previousProblemWording, sameProblemQuantities } from './problem-wording'
import { int, type Rng } from './rng'
import { rebuildShortProblem, SHORT_PROBLEM_HOURS, SHORT_PROBLEM_PRICES } from './short-problems'
import type { MathItem } from './types'
import { rebuildAlgebraProblem } from './word-problems'

type Values = Record<string, number>
type ProblemNumbers = {
  controls: ProblemNumber[]
  values: Values
  build: (values: Values) => MathItem | undefined
}

function menuNumbers(item: MathItem): ProblemNumbers | undefined {
  const menu = item.menuPrices
  const prompt = item.prompt ?? ''
  const match = /: (.+) × (\d+) et (.+) × (\d+)\./.exec(prompt)
  if (!menu || !match) return
  const labels = [match[1]!, match[3]!]
  const payment = /billet de (\d+(?:[.,]\d+)?) CHF/.exec(prompt)
  const values = Object.fromEntries(menu.map(({ cents }, i) => [`price${i}`, cents / 100]))
  values.first = Number(match[2])
  values.second = Number(match[4])
  const controls: ProblemNumber[] = menu.map(({ label }, i) => ({ key: `price${i}`, label: `${label} en CHF`, places: 2, money: true }))
  controls.push({ key: 'first', label: `Quantité · ${labels[0]}`, places: 0 },
    { key: 'second', label: `Quantité · ${labels[1]}`, places: 0 })
  if (payment) {
    values.payment = Number(payment[1]!.replace(',', '.'))
    controls.push({ key: 'payment', label: 'Billet en CHF', places: 0 })
  }
  return {
    controls, values,
    build(next) {
      const prices = menu.map(({ label }, i) => ({ label, cents: Math.round(next[`price${i}`]! * 100) }))
      const order = labels.map((label, i) => {
        const dish = prices.find(entry => entry.label === label)
        return dish && { ...dish, quantity: next[i === 0 ? 'first' : 'second']! }
      })
      if (!order[0] || !order[1]) return
      return menuProblemFromOrder(prices, [order[0], order[1]], payment ? next.payment! * 100 : undefined)
    },
  }
}

export function problemNumberSource(item: MathItem): ProblemNumbers | undefined {
  if (item.geometryStory) return geometryStoryNumberSource(item)
  const illustrated = illustratedProblemNumberSource(item)
  if (illustrated) return illustrated
  const fixed = fixedProblemModel(item)
  if (fixed) return { controls: fixed.controls, values: item.problemVars ?? fixed.original.problemVars!, build: fixed.build }
  if (item.menuPrices) return menuNumbers(item)
  if (!item.problemVars || !item.problemVarDefs?.length) return
  const values = item.problemVars
  const controls = item.problemVarDefs.map(({ key, label }) => ({ key, label, places: 0 }))
  const short = item.shortProblem
  if (short) return {
    controls: controls.map(control => ({ ...control, places: short.type === SHORT_PROBLEM_HOURS ? 0 : short.type === SHORT_PROBLEM_PRICES ? 2 : 3, money: short.type === SHORT_PROBLEM_PRICES })),
    values,
    build: next => rebuildShortProblem(short, next),
  }
  const id = item.problemTemplateId
  if (!id || !/^wp2?-/.test(id)) return
  return {
    controls: controls.map(control => {
      const { key, label } = control
      const money = /\b(?:CHF|francs?|prix|budget|monnaie|somme d’argent)\b|\(fr\.\)/iu.test(label) &&
        !/^(?:Pains du prix|Nombre|Quantité)/iu.test(label)
      const places = money ? 2
        : /\b(?:km|cm|mm|m|kg|litres?)\b|m[eè]tr|distance|longueur|masse/iu.test(label) ? 3
        : Number.isInteger(values[key]) ? 0 : 2
      return { ...control, places, money }
    }),
    values,
    build: next => rebuildAlgebraProblem(id, next),
  }
}

// Reopen old generated problems using the new wording without touching authored edits or values.
export function reviseSavedProblemWording(item: MathItem): MathItem {
  const { problemTemplateId: id, prompt } = item
  if (!id || !prompt) return item
  const previous = previousProblemWording(id, prompt.split('\n', 1)[0] ?? '')
  if (!previous || !matchesProblemWording(prompt, previous.prompt)) return item
  const source = problemNumberSource(item)
  const question = source?.build(source.values)
  if (!question?.prompt || question.prompt === prompt || !sameProblemQuantities(prompt, question.prompt)) return item

  const response = item.responseAnswer ?? item.answer
  const updated = question.responseAnswer ?? question.answer
  const oldResponse = matchesProblemWording(response, previous.response) && sameProblemQuantities(response, updated)
  return { ...item, prompt: question.prompt, ...(oldResponse ? { responseAnswer: updated, answer: updated } : {}) }
}

export function changeProblemNumber(item: MathItem, source: ProblemNumbers, key: string, value: number): MathItem | undefined {
  return changeProblemNumbers(item, source, { [key]: value })
}

export function changeProblemNumbers(item: MathItem, source: ProblemNumbers, changes: Values): MathItem | undefined {
  for (const [key, value] of Object.entries(changes)) {
    const field = source.controls.find(control => control.key === key)
    if (!field || !validProblemNumber(value, field.places) ||
      !fitsStep(value, problemNumberStep(field, field.places, source.values[key]))) return
  }
  const rebuilt = source.build({ ...source.values, ...changes })
  if (rebuilt) return { ...item, ...rebuilt }
}

export type ProblemValueBounds = { min?: number; max?: number }

export function problemNumberStep(field: ProblemNumber, places: number, current?: number) {
  if (!places) return 1
  return field.money && field.places > 0 && (current === undefined || fitsStep(current, .05))
    ? 0.05 : 10 ** -Math.min(places, field.places)
}

function fitsStep(value: number, step: number) {
  return Math.abs(value / step - Math.round(value / step)) < 1e-7
}

/** Tire les données sur leur grille, puis reconstruit le problème et le corrigé ensemble. */
export function withProblemValues(item: MathItem, places: number | undefined, rng: Rng, bounds?: ProblemValueBounds): MathItem | undefined {
  const source = problemNumberSource(item)
  if (!source) return bounds ? undefined : item
  const precision = places ?? 2
  const fields = source.controls.map(field => {
    const value = source.values[field.key]!
    const step = places !== undefined || field.money ? problemNumberStep(field, precision)
      : 10 ** -field.places
    const low = bounds?.min ?? (bounds ? 0 : Math.floor(value))
    const high = bounds?.max ?? (bounds ? Math.max(low, Math.ceil(value) * 2 + 10)
      : Math.ceil(value) + (field.places && precision ? 1 - step : 0))
    return {
      ...field, value, step,
      min: Math.max(value > 0 ? 1 : 0, Math.ceil(low / step - 1e-9)),
      max: Math.floor(high / step + 1e-9),
    }
  })
  if (fields.some(field => field.min > field.max)) return
  const asNumber = (value: string | undefined) => Number(value?.replace(/[\s’']/gu, '').replace(',', '.'))
  const result = asNumber(item.answer)
  const response = item.responseAnswer ?? ''
  const allowsFractionalResult = fields.some(({ step }) => step < 1) &&
    /\d[\s\u00a0\u202f]+(?:CHF\b|francs?\b|km\b|m\b|cm\b|mm\b|kg\b|g\b|litres?\b|mètres?\b)/iu.test(response)
  const valid = (rebuilt: MathItem) => {
    if (/(?:NaN|Infinity)/u.test(rebuilt.calcAnswer ?? '')) return false
    const nextResult = asNumber(rebuilt.answer)
    if (Number.isFinite(result) && (result >= 0 && nextResult < 0 ||
        Number.isInteger(result) && !allowsFractionalResult && !Number.isInteger(nextResult))) return false
    const amounts = (rebuilt.responseAnswer ?? '').matchAll(/(\d+(?:[’'\u00a0\u202f]\d{3})*(?:[.,]\d+)?)\s+(?:CHF|francs?)\b/giu)
    return Array.from(amounts).every(([, amount]) => fitsStep(asNumber(amount), 0.05))
  }
  const originalFits = fields.every(({ value, step, min, max }) =>
    value / step >= min - 1e-7 && value / step <= max + 1e-7 && fitsStep(value, step))
  if (places === undefined && originalFits && valid(item)) return item
  const trials = bounds ? 40 : 16
  for (let attempt = 0; attempt < trials; attempt++) {
    const values = { ...source.values }
    for (const { key, value, step, min, max } of fields) {
      const nearest = Math.min(max, Math.max(min, Math.round(value / step)))
      const vary = bounds ? attempt !== 1 : attempt < trials - 1 && step < 1 && Number.isInteger(value)
      const first = !bounds && vary ? Math.min(max, Math.max(min, nearest + 1)) : min
      const last = !bounds && vary ? Math.min(max, nearest + Math.round(1 / step) - 1) : max
      values[key] = Number(((vary ? int(rng, first, Math.max(first, last)) : nearest) * step).toFixed(3))
    }
    if (item.problemTemplateId === 'wp2-bonnets' && values.c! > values.a! + values.b!) continue
    const rebuilt = source.build(values)
    if (rebuilt && valid(rebuilt)) return { ...item, ...rebuilt }
  }
  if (originalFits && valid(item)) return item
}
