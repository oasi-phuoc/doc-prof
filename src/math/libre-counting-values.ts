import { numberToFrench } from '@/francais/french-numbers'
import { countingDotPattern, countingLineAnswer, countingTypes, placeFrenchCountingWords, type CountingActivity } from './counting'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { LINE_DECIMAL_SCALE, lineFields, lineValueField, readLineFields } from './libre-number-line'
import type { MathItem } from './types'

const types = new Set<string>(Object.values(countingTypes))
export const hasCountingValues = (type: string) => types.has(type)

export function countingValueEditor(item: MathItem) {
  const data = item.counting
  if (!data) return undefined
  const model = numericQuestionModel(item)
  const update = (counting: CountingActivity, answer = item.answer) => ({ counting, answer })
  if (data.kind === 'dots') {
    return model([control('Nombre au premier point', data.start ?? countingDotPattern(data.scene, data.variant).start, 0, 999)],
      ([start]) => update({ ...data, start }))
  }
  if (data.kind === 'line') {
    const previousScale = data.decimalScale ?? 1
    const scale = previousScale > 1 ? LINE_DECIMAL_SCALE : 1
    const valueAt = (index: number) => (data.start + index * data.step) / previousScale
    const distance = data.graduations - 1
    const numbered = data.form === 'arrow' ? [] : [
      control('Nombres déjà écrits', data.known.length, 2, Math.max(data.known.length, Math.min(10, data.graduations - data.blanks.length))),
    ]
    return numericQuestionModel(item, true)([
      ...lineFields(valueAt(0), valueAt(distance), data.step / previousScale, scale),
      ...data.blanks.map((position, i) => ({
        ...lineValueField(`Nombre à trouver ${i + 1}`, valueAt(position), scale),
        min: valueAt(0), max: valueAt(distance), step: data.step / previousScale,
      })),
      ...numbered,
    ], (values, position) => {
      const [startValue, , stepValue] = values
      const targetCount = data.blanks.length
      const unchanged = values.slice(3, 3 + targetCount).every((value, i) => value === valueAt(data.blanks[i]!))
      const reflow = unchanged && (position === 0 || position === 2)
      const adjusted = reflow ? [startValue!, Math.round((startValue! + distance * stepValue!) * scale) / scale,
        stepValue!, ...data.blanks.map(index => Math.round((startValue! + index * stepValue!) * scale) / scale)]
        : values.slice(0, 3 + targetCount)
      const axis = readLineFields(adjusted, scale)
      if (typeof axis === 'string') return axis
      const { start, step, intervals, targets } = axis
      if (data.slopePercent != null && intervals > 12) return 'Gardez au maximum 12 intervalles pour que la droite reste lisible.'
      const blanks = targets.map(n => (n - start) / step).sort((a, b) => a - b)
      if (new Set(blanks).size !== blanks.length || blanks.some(index => !Number.isInteger(index) || index < 0 || index > intervals)) {
        return 'Choisissez des nombres distincts qui tombent sur une graduation.'
      }
      const knownCount = values[3 + targetCount] ?? data.known.length
      const known = data.known.filter(index => index <= intervals && !blanks.includes(index)).slice(0, knownCount)
      for (const index of [0, intervals, ...Array.from({ length: intervals - 1 }, (_, i) => i + 1)]) {
        if (known.length >= knownCount) break
        if (!blanks.includes(index) && !known.includes(index)) known.push(index)
      }
      if (known.length < knownCount) return `Laissez au moins ${knownCount} graduations libres pour les nombres déjà écrits.`
      const line = { ...data, start, step, graduations: intervals + 1, blanks, known: known.sort((a, b) => a - b),
        decimalScale: scale > 1 ? scale : undefined }
      return update(line, countingLineAnswer(line))
    })
  }
  if (data.kind === 'place') {
    const distractors = data.form === 'choice' ? data.candidates.filter(n => n !== data.value) : []
    return model([control('Nombre représenté', data.value, 1, 99),
      ...distractors.map((value, i) => control(`Autre choix ${i + 1}`, value, 1, 99))], ([value, ...wrong]) => {
      if (new Set([value, ...wrong]).size !== wrong.length + 1) return 'Utilisez des nombres distincts pour les choix.'
      let i = 0
      return update({ ...data, value: value!, candidates: data.form === 'choice'
        ? data.candidates.map(n => n === data.value ? value! : wrong[i++]!) : data.candidates },
        data.writingVariant === 'completer' ? `${Math.floor(value! / 10)} dizaines · ${value! % 10} unités` : String(value))
    })
  }
  if (data.kind === 'matching') {
    return model(data.left.map(({ value }, i) => control(`Nombre à relier ${i + 1}`, value, 1, 99)), numbers => {
      if (new Set(numbers).size !== numbers.length) return 'Utilisez des nombres distincts.'
      return update({ ...data, left: data.left.map((entry, i) => ({ ...entry, value: numbers[i]! })),
        right: data.right.map(entry => ({ ...entry, value: numbers[data.left.findIndex(left => left.value === entry.value)] ?? entry.value })) }, numbers.join(' ; '))
    }, mathObjects('Paire', 'Paires à relier', data.left.length))
  }
  const wordNumbers = data.words.map(word => word.number)
  const extras = data.bank.filter(value => !wordNumbers.includes(value))
  return model([...wordNumbers.map((value, i) => control(`Nombre à inscrire ${i + 1}`, value, 0, 100)),
    ...extras.map((value, i) => control(`Autre mot proposé ${i + 1}`, value, 0, 100))], numbers => {
    if (new Set(numbers).size !== numbers.length) return 'Utilisez des nombres distincts.'
    const words = data.words.map((word, i) => ({ ...word, number: numbers[i]!,
      word: numberToFrench(numbers[i]!).replace(/[^\p{L}]/gu, '').toUpperCase() }))
    const placed = words.some((word, i) => word.number !== wordNumbers[i])
      ? placeFrenchCountingWords(data.caseIndex, numbers.slice(0, wordNumbers.length)) : words
    return update({ ...data, words: placed, bank: data.bank.map(value => numbers[[...wordNumbers, ...extras].indexOf(value)]!) },
      words.map(word => numberToFrench(word.number)).join(', '))
  })
}
