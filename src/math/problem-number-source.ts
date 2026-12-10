import { illustratedProblemNumberSource } from './illustrated-problems'
import { fixedProblemModel } from './falc-problems'
import { validProblemNumber, type ProblemNumber } from './fixed-problem-values'
import { menuProblemFromOrder } from './foundations-practice'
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
  const controls = menu.map(({ label }, i) => ({ key: `price${i}`, label: `${label} en CHF`, places: 2 }))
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
    controls: controls.map(control => ({ ...control, places: short.type === SHORT_PROBLEM_HOURS ? 0 : short.type === SHORT_PROBLEM_PRICES ? 2 : 3 })),
    values,
    build: next => rebuildShortProblem(short, next),
  }
  const id = item.problemTemplateId
  if (!id || !/^wp2?-/.test(id)) return
  return {
    controls: controls.map(control => {
      const { key, label } = control
      const places = /\b(?:CHF|francs?|centimes?|fr\.|prix|budget|monnaie|somme d’argent)\b|\(fr\.\)/iu.test(label) ? 2
        : /\b(?:km|cm|mm|m|kg|litres?)\b|m[eè]tr|distance|longueur|masse/iu.test(label) ? 3
        : Number.isInteger(values[key]) ? 0 : 2
      return { ...control, places }
    }),
    values,
    build: next => rebuildAlgebraProblem(id, next),
  }
}

export function changeProblemNumber(item: MathItem, source: ProblemNumbers, key: string, value: number): MathItem | undefined {
  const field = source.controls.find(control => control.key === key)
  if (!field || !validProblemNumber(value, field.places)) return
  const rebuilt = source.build({ ...source.values, [key]: value })
  if (rebuilt) return { ...item, ...rebuilt }
}

/** Les quantités restent entières. Les prix et mesures suivent la précision de la fiche. */
export function withProblemDecimals(item: MathItem, places: number, rng: Rng): MathItem {
  const source = problemNumberSource(item)
  if (!source) return item
  const decimals = source.controls.filter(control => control.places > 0)
  if (!decimals.length) return item
  const values = { ...source.values }
  for (const { key, places: allowed } of decimals) {
    const precision = Math.min(places, allowed)
    const scale = 10 ** precision
    values[key] = Math.round(values[key]! * scale) / scale
  }
  const rounded = source.build(values)
  if (places > 0) {
    const varied = { ...values }
    for (const { key, places: allowed } of decimals) {
      const precision = Math.min(places, allowed)
      if (varied[key]! > 0 && Number.isInteger(varied[key])) varied[key]! += int(rng, 1, 9) / 10 ** precision
    }
    const built = source.build(varied)
    if (built) return { ...item, ...built }
  }
  return rounded ? { ...item, ...rounded } : item
}
