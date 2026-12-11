import { numberToFrench } from '@/francais/french-numbers'
import { countingDotPattern, countingLineAnswer, countingTypes, type CountingActivity } from './counting'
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
    return numericQuestionModel(item, true)([
      ...lineFields(valueAt(0), valueAt(data.graduations - 1), data.step / previousScale, scale),
      ...data.blanks.map((position, i) => lineValueField(`Nombre à trouver ${i + 1}`, valueAt(position), scale)),
    ], values => {
      const axis = readLineFields(values, scale)
      if (typeof axis === 'string') return axis
      const { start, step, intervals, targets } = axis
      const blanks = targets.map(n => (n - start) / step).sort((a, b) => a - b)
      if (new Set(blanks).size !== blanks.length || blanks.some(index => !Number.isInteger(index) || index < 0 || index > intervals)) {
        return 'Choisissez des nombres distincts qui tombent sur une graduation.'
      }
      const known = data.known.filter(index => index <= intervals && !blanks.includes(index))
      const knownCount = data.angle === undefined ? 2 : data.known.length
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
    const cells = new Map<string, string>()
    for (const [i, word] of words.entries()) {
      if (word.word.length !== data.words[i]!.word.length) return 'Le nouveau mot doit avoir le même nombre de lettres.'
      for (const [position, letter] of Array.from(word.word).entries()) {
        const key = `${word.x + position * word.dx},${word.y + position * word.dy}`
        if (cells.has(key) && cells.get(key) !== letter) return 'Les lettres doivent correspondre aux croisements de la grille.'
        cells.set(key, letter)
      }
    }
    return update({ ...data, words, bank: data.bank.map(value => numbers[[...wordNumbers, ...extras].indexOf(value)]!) },
      words.map(word => numberToFrench(word.number)).join(', '))
  })
}
