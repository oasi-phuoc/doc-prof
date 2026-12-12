import { compareSign, comparisonSelectionLayout, comparisonTypes, type ComparisonActivity } from './comparison'
import { control, numericQuestionModel } from './libre-question-values'
import type { MathItem } from './types'

const comparisonIds = new Set<string>(Object.values(comparisonTypes))
export const hasComparisonValues = (type: string) => comparisonIds.has(type)

const different = (numbers: number[]) => new Set(numbers).size === numbers.length
const options = (numbers: readonly number[]) => numbers.map((value, i) => control(`Nombre ${i + 1}`, value, 0, 999_999))

export function comparisonValueEditor(item: MathItem) {
  const activity = item.comparison
  if (!activity) return undefined
  const model = numericQuestionModel(item)
  const update = (comparison: ComparisonActivity, answer: string, prompt = item.prompt) => ({ comparison, answer, prompt })

  if (activity.kind === 'girls' || activity.kind === 'boys' || activity.kind === 'parcels') {
    return model([control('Nombre à gauche', activity.left), control('Nombre à droite', activity.right)], ([left, right]) => {
      const sign = compareSign(left!, right!)
      if (sign === '=') return 'Choisissez deux nombres différents.'
      const selected = (activity.kind === 'boys' ? sign === '<' : sign === '>') ? 'left' : 'right'
      return update({ ...activity, left: left!, right: right!, selected }, String(selected === 'left' ? left : right))
    })
  }
  if (activity.kind === 'ordering' || activity.kind === 'tickets') {
    return model(options(activity.numbers), numbers => {
      if (!different(numbers)) return 'Utilisez des nombres distincts.'
      if (activity.kind === 'tickets') {
        if (numbers.some((n, i) => i > 0 && n <= numbers[i - 1]!)) return 'Les billets doivent rester dans l’ordre croissant.'
        return update({ ...activity, numbers }, numbers.join(' < '))
      }
      const solution = numbers.toSorted((a, b) => activity.ascending ? a - b : b - a)
      return update({ ...activity, numbers, solution }, solution.join(activity.ascending ? ' < ' : ' > '))
    })
  }
  if (activity.kind === 'bricks' || activity.kind === 'bags') {
    const prompt = item.prompt ?? ''
    const bounds = [...prompt.matchAll(/\d+/g)].map(match => Number(match[0]))
    const between = bounds.length === 2
    const smaller = !between && prompt.includes('plus petits')
    if (bounds.length < 1 || bounds.length > 2) return undefined
    const { rows, columns } = comparisonSelectionLayout(activity)
    return model([...bounds.map((value, i) => control(between ? (i === 0 ? 'Borne basse' : 'Borne haute') : 'Seuil de comparaison', value)),
      ...options(activity.numbers)], values => {
      const [low, high] = values
      if (between && low! >= high! - 1) return 'Laissez au moins un entier entre les deux bornes.'
      const numbers = values.slice(bounds.length)
      const selected = numbers.filter(value => smaller ? value < low! : value > low! && (!between || value < high!))
      let offset = 0
      const arrangement = { columns, rows: rows.map(row => {
        const next = numbers.slice(offset, offset + row.length)
        offset += row.length
        return next
      }) }
      let bound = 0
      return update({ ...activity, numbers, selected, arrangement }, selected.join(', '),
        prompt.replace(/\d+/g, () => String(values[bound++])))
    })
  }
  if (activity.kind === 'digits' && activity.sharedDigits) {
    const digits = activity.digits.map(Number)
    const units = activity.slots.flatMap(([, unit], i) => unit ? [{ i, unit: Number(unit) }] : [])
    const anchor = activity.slots.findIndex(([tens]) => Boolean(tens))
    return numericQuestionModel(item, true)([
      ...digits.map((value, i) => control(`Chiffre proposé ${i + 1}`, value, 1, 9)),
      ...units.map(({ i, unit }) => control(`Unité donnée du nombre ${i + 1}`, unit, 0, 9)),
    ], values => {
      const replacements = values.slice(0, digits.length)
      if (!different(replacements)) return 'Choisissez des chiffres distincts.'
      const ordered = replacements.toSorted((a, b) => a - b).map(String)
      const slots = activity.slots.map(([tens, unit], i) => [
        tens ? ordered[i]! : '', unit ? String(values[digits.length + units.findIndex(entry => entry.i === i)]) : '',
      ])
      const solutions: string[][][] = []
      const place = (slots: string[][], rest: string[]) => {
        if (solutions.length > 1) return
        const row = slots.findIndex(parts => parts.includes(''))
        if (row < 0) {
          const numbers = slots.map(parts => Number(parts.join('')))
          if (numbers.every((value, i) => i === 0 || value > numbers[i - 1]!)) solutions.push(slots)
          return
        }
        const column = slots[row]!.indexOf('')
        rest.forEach((digit, i) => place(slots.with(row, slots[row]!.with(column, digit)), rest.toSpliced(i, 1)))
      }
      place(slots, ordered)
      if (solutions.length !== 1) return anchor < 0 ? 'Choisissez des chiffres qui donnent une seule solution.'
        : 'Vérifiez les unités données autour du nombre déjà complet. Il doit rester une seule solution.'
      const solution = solutions[0]!
      return update({ ...activity, digits: ordered, slots, solution }, solution.map(row => row.join('')).join(' < '))
    })
  }
  if (activity.kind === 'lotto') {
    return model(options(activity.numbers), numbers => {
      if (!different(numbers)) return 'Utilisez des nombres distincts.'
      const cards = activity.cards.map(card => {
        const groups = card.groups.slice(0, -1).map(group => {
          const [a, b] = [...group.label.matchAll(/\d+/g)].map(match => Number(match[0]))
          const matches = numbers.filter(n => b !== undefined ? group.label.startsWith('De ') ? n >= a! && n <= b : n > a! && n < b
            : group.label.startsWith('Plus petit') ? n < a! : n > a!)
          return { ...group, matches }
        })
        const outside = numbers.filter(n => !groups.some(group => group.matches.includes(n)))
        return { ...card, groups: [...groups, { label: 'Ne peut pas être placé', matches: outside }] }
      })
      const score = (card: typeof cards[number]) => card.groups.slice(0, -1).reduce((n, group) => n + group.matches.length, 0)
      const max = Math.max(...cards.map(score))
      return update({ ...activity, numbers, cards }, cards.filter(card => score(card) === max).map(card => card.name).join(', '))
    })
  }
}
