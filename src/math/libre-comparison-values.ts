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
    return model(digits.map((value, index) => control(`Chiffre proposé ${index + 1}`, value, 1, 9)), values => {
      if (values.some((value, i) => i > 0 && value <= values[i - 1]!)) return 'Choisissez des chiffres distincts dans l’ordre croissant.'
      const solution = activity.solution.map(([, unit], i) => [String(values[i]), activity.slots[i]?.[1] === '' && unit !== undefined
        ? String(values[digits.indexOf(Number(unit))] ?? Number(unit)) : unit!])
      const slots = activity.slots.map((row, i) => row.map((cell, j) => cell ? solution[i]![j]! : ''))
      return update({ ...activity, digits: values.map(String), slots, solution }, solution.map(row => row.join('')).join(' < '))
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
