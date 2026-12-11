import { numberToFrench } from '@/francais/french-numbers'
import { countingDotPattern, countingLineAnswer, countingTypes, type CountingActivity } from './counting'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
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
    const scale = data.decimalScale ?? 1
    return model([control('Début de la droite', data.start / scale, 0, 9999, scale === 1),
      control('Pas', data.step / scale, 1 / scale, 1000, scale === 1),
      ...data.blanks.map((position, i) => control(`Position de la case ${i + 1}`, position + 1, 1, data.graduations))],
    ([start, step, ...positions]) => {
      const blanks = positions.map(n => n - 1).sort((a, b) => a - b)
      if (new Set(blanks).size !== blanks.length || blanks.some(position => data.known.includes(position))) return 'Choisissez des positions libres et distinctes.'
      const line = { ...data, start: Math.round(start! * scale), step: Math.round(step! * scale), blanks }
      if (line.start / scale !== start || line.step / scale !== step) return 'Respectez la précision de la graduation.'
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
