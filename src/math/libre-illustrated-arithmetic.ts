import { inlineOp } from './column-arith'
import { bubbleTarget, DEFAULT_BUBBLE_TARGET, FISHING_MAX_TOTAL, HUNT_DIVIDEND_MAX, isBagArithmetic, isIllustratedArithmetic, matchingArithmeticAnswer, matchingArithmeticTotal, MAX_BUBBLE_TARGET, MAX_TARGET_OPERAND, NET_MAX_OPERAND, PICTURE_ADDITIONS, PICTURE_ADDITION_MAX_TOTAL, subtractionTargetAnswer, type IllustratedArithmetic } from './illustrated-arithmetic'
import type { MathEditorModel } from './libre-constructions'
import { control, mathObjects, numericQuestionModel } from './libre-question-values'
import { SHEEP_PEN_MAX_DOGS, SUBTRACTION_IMAGES, SUBTRACTION_IMAGE_MAX_TOTAL } from './subtraction-objects'
import type { MathItem } from './types'

export function hasIllustratedArithmeticValues(type: string) {
  return type === PICTURE_ADDITIONS || type === SUBTRACTION_IMAGES ||
    (isIllustratedArithmetic(type) && !isBagArithmetic(type))
}

export function illustratedArithmeticValueEditor(item: MathItem): MathEditorModel | undefined {
  const model = numericQuestionModel(item, true)
  const picture = item.illustratedArithmetic
  const updated = (illustratedArithmetic: IllustratedArithmetic, answer: string): Partial<MathItem> => ({ illustratedArithmetic, answer })
  if (item.additionObject && item.a != null && item.b != null) {
    const maxGroupSize = PICTURE_ADDITION_MAX_TOTAL - 1
    return model([control('Premier groupe', item.a, 1, maxGroupSize), control('Deuxième groupe', item.b, 1, maxGroupSize)], ([a, b]) =>
      a! + b! > PICTURE_ADDITION_MAX_TOTAL ? `Les deux groupes doivent contenir au plus ${PICTURE_ADDITION_MAX_TOTAL} objets en tout.`
        : inlineOp('+', a!, b!, a! + b!, item.missing))
  }
  if (item.subtractionObjects) {
    const { object, start, removed } = item.subtractionObjects
    return model([control('Objets au départ', start, 0, SUBTRACTION_IMAGE_MAX_TOTAL),
      control('Objets enlevés', removed, 0, SUBTRACTION_IMAGE_MAX_TOTAL)], ([a, b]) =>
      b! > a! ? 'Le nombre enlevé ne peut pas dépasser le nombre d’objets au départ.' : {
        ...inlineOp('−', a!, b!, a! - b!, item.missing),
        subtractionObjects: { object, start: a!, removed: b! },
      })
  }
  if (picture?.kind === 'sheep-pen' && item.a != null && item.b != null) {
    return model([control('Moutons au départ', item.a, 1, SUBTRACTION_IMAGE_MAX_TOTAL),
      control('Moutons mangés', item.b, 0, SUBTRACTION_IMAGE_MAX_TOTAL),
      control('Chiens de berger', picture.dogs, 1, SHEEP_PEN_MAX_DOGS)], ([start, eaten, dogs]) =>
      eaten! > start! ? 'Le loup ne peut pas manger plus de moutons qu’il y en a dans l’enclos.' : {
        ...inlineOp('−', start!, eaten!, start! - eaten!),
        illustratedArithmetic: { ...picture, dogs: dogs! },
      })
  }
  if (picture?.kind === 'subtraction-targets') {
    const controls = picture.differences.flatMap(([a, b]) => [control('Premier nombre', a, 0, MAX_TARGET_OPERAND), control('Nombre à retirer', b, 0, MAX_TARGET_OPERAND)])
    return model(controls, values => {
      const differences = picture.differences.map((_, index): [number, number] => [values[index * 2]!, values[index * 2 + 1]!])
      if (differences.some(([a, b]) => a < b)) return 'Le nombre à retirer doit être inférieur ou égal au premier nombre.'
      if (new Set(differences.map(pair => pair.join('−'))).size !== differences.length) return 'Chaque cible doit proposer un calcul différent.'
      const answer = subtractionTargetAnswer(differences, picture.target)
      return answer ? updated({ ...picture, differences }, answer) : 'Gardez au moins une cible avec le résultat demandé.'
    }, mathObjects('Cible', 'Cibles', picture.differences.length, 2))
  }
  if (picture?.kind === 'chain') {
    return model([control('Nombre de départ', picture.start, 0, 20),
      ...picture.changes.map((value, index) => control(`Variation ${index + 1}`, value, -20, 20))], ([start, ...changes]) => {
      let total = start!
      for (const change of changes) {
        total += change
        if (total < 0 || total > 20) return 'Chaque résultat de la chaîne doit rester entre 0 et 20.'
      }
      return updated({ ...picture, start: start!, changes }, String(total))
    }, { label: 'Maillon', title: 'Maillons', groups: picture.changes.map((_, index) => index === 0 ? [0, 1] : [index + 1]) })
  }
  if (picture?.kind === 'dice') {
    const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)
    const direction = Math.sign(sum(picture.players[0]) - sum(picture.players[1]))
    return model(picture.players.flatMap((dice, player) => dice.map((value, index) =>
      control(`${player ? 'Ali' : 'Tina'} · dé ${index + 1}`, value, 1, 6))), values => {
      const players: [number[], number[]] = [values.slice(0, picture.players[0].length), values.slice(picture.players[0].length)]
      if (Math.sign(sum(players[0]) - sum(players[1])) !== direction) {
        return direction > 0 ? 'Tina doit garder le total le plus élevé.' : 'Ali doit garder le total le plus élevé.'
      }
      return updated({ ...picture, players }, picture.blanks.map(index => values[index]).join(' · '))
    }, mathObjects('Dé', 'Dés', picture.players.flat().length))
  }
  if (picture?.kind === 'bubbles' || picture?.kind === 'fishing') {
    const target = picture.kind === 'bubbles' ? bubbleTarget(picture.target) : DEFAULT_BUBBLE_TARGET
    const multiplication = picture.kind === 'fishing' && picture.operation === '×'
    const division = picture.kind === 'fishing' && picture.operation === '÷'
    const minOperand = division ? 1 : 0
    const maxOperand = picture.kind === 'fishing' ? division ? HUNT_DIVIDEND_MAX : multiplication ? NET_MAX_OPERAND : FISHING_MAX_TOTAL : MAX_BUBBLE_TARGET
    const slots = picture.sums.flatMap(([a, b], index) => [
      control(division ? 'Dividende' : `Calcul ${index + 1} · premier nombre`, a, minOperand, maxOperand),
      control(division ? 'Diviseur' : `Calcul ${index + 1} · second nombre`, b, minOperand, maxOperand),
    ])
    return model(slots, values => {
      const sums = picture.sums.map((_, i): [number, number] => [values[2 * i]!, values[2 * i + 1]!])
      if (picture.kind === 'bubbles') {
        return updated({ ...picture, sums }, sums.filter(([a, b]) => a + b === target).map(([a, b]) => `${a} + ${b}`).join(', '))
      }
      if (multiplication && sums.some(([a, b]) => a < 2 || b < 2 || a % 10 !== 0 && b % 10 !== 0)) {
        return 'Choisissez deux facteurs d’au moins 2, dont une dizaine entière.'
      }
      if (division && sums.some(([a, b]) => b < 1 || a % b !== 0)) return 'Choisissez une division sans reste.'
      const newTotals = new Set(sums.map(([a, b]) => matchingArithmeticTotal(a, b, picture.operation)))
      if (!picture.operation && [...newTotals].some(total => total > FISHING_MAX_TOTAL)) {
        return `Le résultat doit être compris entre 0 et ${FISHING_MAX_TOTAL}.`
      }
      if (newTotals.size !== sums.length) return 'Choisissez un résultat différent pour chaque calcul.'
      const totalsInOrder = [...picture.totals.filter(total => newTotals.delete(total)), ...newTotals]
      return updated({ ...picture, sums, totals: totalsInOrder }, matchingArithmeticAnswer(sums, picture.operation))
    }, picture.kind === 'bubbles' ? mathObjects('Bulle', 'Bulles', picture.sums.length, 2)
      : mathObjects(division ? 'Fusil' : multiplication ? 'Filet' : 'Canne',
        division ? 'Fusils' : multiplication ? 'Filets' : 'Cannes à pêche', picture.sums.length, 2))
  }
  if (picture?.kind === 'choice' && item.a != null && item.b != null && item.op) {
    const { op } = item
    const alternatives = picture.choices.filter(value => value !== item.b)
    return model([control('Premier nombre', item.a, op === '÷' ? 1 : 0, 100),
      control('Nombre à trouver', item.b, op === '÷' ? 1 : 0, 100),
      ...alternatives.map((value, index) => control(`Autre réponse ${index + 1}`, value, 0, 100))], ([left, missing, ...wrong]) => {
      if (new Set([missing!, ...wrong]).size !== wrong.length + 1) return 'Chaque réponse proposée doit être différente.'
      const result = op === '+' ? left! + missing! : op === '−' ? left! - missing!
        : op === '×' ? left! * missing! : left! / missing!
      if (!Number.isSafeInteger(result) || result < 0) return 'Choisissez des nombres qui donnent un résultat entier positif ou nul.'
      let other = 0
      return { ...inlineOp(op, left!, missing!, result, 'b'), illustratedArithmetic: {
        ...picture, choices: picture.choices.map(value => value === item.b ? missing! : wrong[other++]!),
      } }
    })
  }
  if (picture?.kind === 'signs') {
    const equal = picture.signs.indexOf('=')
    if (equal < 0) return undefined
    return model(picture.numbers.slice(0, -1).map((value, index) => control(`Nombre ${index + 1}`, value, 0, 99)), values => {
      const left = values.slice(0, equal + 1).reduce((sum, value, index) =>
        sum + (picture.signs[index - 1] === '−' ? -value : value), 0)
      const right = values.slice(equal + 1).reduce((sum, value, index) =>
        sum + (picture.signs[equal + index] === '−' ? -value : value), 0)
      const last = (left - right) * (picture.signs.at(-1) === '−' ? -1 : 1)
      if (last < 0 || last > 99) return 'Choisissez des valeurs qui donnent un dernier nombre entre 0 et 99.'
      return updated({ ...picture, numbers: [...values, last] }, picture.signs.join(' '))
    })
  }
}
