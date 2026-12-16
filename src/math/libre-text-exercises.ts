import { fmt } from './column-arith'
import { CFR_DAYS, cfrPrompt, cfrSolution, type CfrGuidedPractice } from './cfr-guided-practice'
import type { MathEditorModel } from './libre-constructions'
import type { MathItem } from './types'
import { hasEditableWorkshop, workshopValueEditor } from './libre-workshop-values'
import { control, numericQuestionModel } from './libre-question-values'
import { parseFrNumber } from '@/tpm/libre-parse'
import { changeProblemNumbers, problemNumberSource, problemNumberStep } from './problem-number-source'
import { isProblemStudyType } from './problem-study'
import { isGroupedProblem } from './grouped-problems'
import { LINE_DECIMAL_SCALE, lineFields, lineValueField, readLineFields } from './libre-number-line'
import { INSERT_NUMBER, insertNumberItem, normalizeIntervalItems } from './number-intervals'
import { formatRelative } from './relative-practice'
import { expressionPracticeEditor, expressionPracticeTypes } from './expression-practice'
import { functionExerciseEditor, functionExerciseTypes } from './function-exercises'
import { conversionPracticeEditor, conversionPracticeTypes } from './conversion-practice'
import { CONNECT_NUMBERS, drawingItem, drawingOutline } from './number-reading'
import { DEFAULT_NUMBER_DRAWING, numberDrawingTemplates } from './number-drawing-templates'
import { COMPLEX_PROBLEMS, complexProblemValueEditor } from './complex-problems'
import { isGeometryStoryProblem } from './geometry-story-problems'
import { isFalcProblem, isOperationWordProblem } from './falc-problems'
import { geometryValueEditor, hasGeometryValueEditor } from './libre-geometry-values'
import { CHOOSE_MEASUREMENT_UNIT, COMPARE_MEASURES, measurementUnitEditor } from './measurement-practice'

const TYPES = new Set([
  ...expressionPracticeTypes, ...functionExerciseTypes, ...conversionPracticeTypes, CONNECT_NUMBERS, COMPLEX_PROBLEMS,
  CHOOSE_MEASUREMENT_UNIT, COMPARE_MEASURES,
  'nombres-groupements', 'nombres-intercaler', 'nombres-groupements-guide', 'nombres-droite-graduee',
  'problemes-addition', 'problemes-soustraction', 'problemes-add-sub', 'problemes-multiplication', 'problemes-division',
  'problemes-melange', 'problemes-donnees-utiles', 'problemes-lire-menu', 'problemes-courts-horaires',
  'problemes-courts-prix', 'problemes-courts-distances', 'multiples-diviseurs', 'fractions-quantite-guidee',
  'decimaux-droite-guide', 'relatifs-droite', 'proportion-problemes', 'fonctions-regle', 'fonctions-graphe-tableau',
  'fonctions-proportion-affine', 'fonctions-lire-graphique-guide', 'equations-isoler-guide',
  'figures-nommer-guide', 'figures-angles', 'figures-patrons-cube',
])

export function hasEditableTextExercise(type: string): boolean {
  return TYPES.has(type) || hasEditableWorkshop(type) || hasGeometryValueEditor(type) || isProblemStudyType(type) ||
    isGroupedProblem(type) || isGeometryStoryProblem(type) || isFalcProblem(type) && !isOperationWordProblem(type)
}

const choice = (label: string, value: number, options: readonly string[]) =>
  ({ ...control(label, value, 0, options.length - 1), options })

function updatedGuided(cfrGuided: CfrGuidedPractice): Partial<MathItem> {
  return { cfrGuided, prompt: cfrPrompt(cfrGuided), answer: cfrSolution(cfrGuided).join('\n') }
}

export function problemNumberEditor(item: MathItem, numbers: NonNullable<ReturnType<typeof problemNumberSource>>, decimalPlaces?: number) {
  const source = decimalPlaces === undefined ? numbers
    : { ...numbers, controls: numbers.controls.map(field => ({ ...field, places: field.money && decimalPlaces > 0 ? field.places : Math.min(field.places, decimalPlaces) })) }
  return numericQuestionModel(item, true)(
    source.controls.map(field => ({
      ...control(field.label, numbers.values[field.key]!, field.min ?? 0, field.max ?? Number.MAX_SAFE_INTEGER / 10 ** field.places, field.places === 0),
      step: problemNumberStep(field, field.places, numbers.values[field.key]),
    })),
    (values, position) => {
      const field = source.controls[position]!
      const changes = Object.fromEntries(source.controls.flatMap(({ key }, i) =>
        i === position || values[i] !== source.values[key] ? [[key, values[i]!]] : []))
      return changeProblemNumbers(item, source, changes) ??
        (field.money && problemNumberStep(field, field.places, numbers.values[field.key]) === 0.05 ? 'Saisissez un montant par pas de 0,05 CHF compatible avec le problème.' : field.places ? `Vérifiez les données du problème. Maximum ${field.places} décimale${field.places === 1 ? '' : 's'}.`
          : 'Saisissez un entier compatible avec le problème.')
    },
  )
}

export function textExerciseEditor(item: MathItem, type: string): MathEditorModel | undefined {
  if (item.expressionPractice) return expressionPracticeEditor(item)
  if (item.functionExercise) return functionExerciseEditor(item)
  if (item.conversionPractice) return conversionPracticeEditor(item)
  if (item.complexProblem) return complexProblemValueEditor(item)
  const measure = measurementUnitEditor(item, type)
  if (measure) return measure
  const geometry = geometryValueEditor(item, type)
  if (geometry) return geometry
  const workshop = workshopValueEditor(item, type)
  if (workshop) return workshop
  const numbers = problemNumberSource(item)
  if (numbers) return problemNumberEditor(item, numbers)
  const model = numericQuestionModel(item)
  const drawing = item.numberDrawing
  if (drawing) {
    const size = drawing.outline.length
    const numbers = drawing.numbers ?? Array.from({ length: size }, (_, i) => drawing.first + i)
    const templates = numberDrawingTemplates.map(({ name }) => name)
    const templateIndex = numberDrawingTemplates.findIndex(({ id }) => id === drawing.id)
    return model([
      choice('Dessin', Math.max(0, templateIndex), templates),
      choice('Suite de nombres', Number(Boolean(drawing.numbers)), ['Nombres qui se suivent', 'Nombres avec des sauts']),
      control('Premier nombre', drawing.first, 1, 100 - (drawing.last - drawing.first)),
      ...numbers.slice(1).map((number, i) => control(`Point ${i + 2}`, number, numbers[i]! + 1, (numbers[i + 2] ?? 101) - 1)),
    ], ([template, gaps, first, ...remaining], position) => {
      const selected = numberDrawingTemplates[template!] ?? DEFAULT_NUMBER_DRAWING
      const outline = position === 0 && template !== templateIndex ? drawingOutline(selected) : drawing.outline
      const resized = outline.length !== size
      const start = Math.min(first!, 101 - outline.length - gaps!)
      const sequence = resized || position === 1
        ? Array.from({ length: outline.length }, (_, i) => start + i + Number(gaps && i >= Math.floor(outline.length / 2)))
        : position === 2 ? numbers.map(number => number + first! - drawing.first) : [first!, ...remaining]
      const { id, name } = selected
      return drawingItem({ id, name, outline, first: sequence[0]!, last: sequence.at(-1)!,
        numbers: sequence.some((number, i) => number !== sequence[0]! + i) ? sequence : undefined })
    })
  }
  if (item.baseTen) {
    const { hundreds, tens, ones } = item.baseTen
    const max = type === 'nombres-groupements' ? 29 : 9
    return model([control('Centaines', hundreds, 0, max), control('Dizaines', tens, 0, max), control('Unités', ones, 0, max)], ([h, t, u]) => {
      const n = h! * 100 + t! * 10 + u!
      return {
        baseTen: { ...item.baseTen, hundreds: h!, tens: t!, ones: u! },
        answer: type === 'nombres-groupements-guide'
          ? `${n} = ${h! * 100} + ${t! * 10} + ${u}` : `${n} unités · ${Math.floor(n / 10)} dizaines complètes`,
      }
    })
  }
  if (item.numberLine) {
    const line = item.numberLine
    const scale = line.signed ? 1 : LINE_DECIMAL_SCALE
    const valueAt = (index: number) => Math.round((line.start + index * line.step) * scale) / scale
    return numericQuestionModel(item, true)([
      ...lineFields(valueAt(0), valueAt(line.intervals), line.step, scale),
      lineValueField('Nombre à trouver', valueAt(line.target), scale),
      lineValueField('Repère affiché', valueAt(line.labelAt), scale),
    ], values => {
      const axis = readLineFields(values, scale)
      if (typeof axis === 'string') return axis
      const { start, step, intervals, targets: [wanted, reference] } = axis
      const target = (wanted! - start) / step
      const labelAt = (reference! - start) / step
      if (line.signed && intervals > 12) return 'Gardez au maximum 12 intervalles pour que la droite reste lisible.'
      if (target === labelAt || !Number.isInteger(target) || !Number.isInteger(labelAt) ||
          target <= 0 || target >= intervals || labelAt <= 0 || labelAt > intervals) {
        return 'Choisissez deux graduations distinctes sur la droite.'
      }
      const result = fmt(wanted! / scale)
      return { numberLine: { ...line, start: start / scale, step: step / scale, intervals, target, labelAt },
        answer: line.signed ? formatRelative(wanted! / scale)
          : type === 'decimaux-droite-guide' ? `${result}. Un pas vaut ${fmt(step / scale)}.` : result }
    })
  }
  if (item.cfrGuided) {
    const p = item.cfrGuided
    switch (p.kind) {
      case 'fraction':
        return model([control('Nombre de jetons', p.total, 1, 90), control('Numérateur', p.numerator, 1, 12),
          control('Dénominateur', p.denominator, 2, 12)], ([total, numerator, denominator]) => {
          if (numerator! > denominator! || total! % denominator!) return 'Les parts doivent être entières et le numérateur ne doit pas dépasser le dénominateur.'
          return updatedGuided({ ...p, total: total!, numerator: numerator!, denominator: denominator! })
        })
      case 'equation':
        return model([control('Coefficient de x', p.coefficient, 1, 30), control('Constante à gauche', p.offset, -99, 99),
          control('Solution x', p.solution, -99, 99)], ([coefficient, offset, solution]) =>
          updatedGuided({ ...p, coefficient: coefficient!, offset: offset!, solution: solution! }))
      case 'graph': {
        const comparing = p.compareWith !== undefined
        const values = p.values.map((value, i) => control(CFR_DAYS[i]!, value, 0, 50))
        return model([...values, choice('Jour de la question', p.day, CFR_DAYS),
          ...(comparing ? [choice('Comparer avec', p.compareWith!, CFR_DAYS)] : [])], (numbers) => {
          const day = numbers[values.length]!
          const compareWith = comparing ? numbers[values.length + 1] : undefined
          if (day === compareWith) return 'Sélectionnez deux jours différents.'
          return updatedGuided({ ...p, values: numbers.slice(0, values.length), day, compareWith })
        })
      }
    }
  }
  if (item.graphPractice) {
    const graph = item.graphPractice
    return model(graph.pairs.map(({ x, y }) => control(`Température à ${x} h`, y, 0, 50)), (values) => {
      const pairs = graph.pairs.map((point, i) => ({ ...point, y: values[i]! }))
      return { graphPractice: { ...graph, pairs }, answer: pairs.map(({ x, y }) => `${x} h : ${y} °C`).join(' · ') }
    })
  }
  if (item.functionPairs?.length && item.functionPairs.length > 1) {
    const pairs = item.functionPairs
    const [first, second] = pairs
    const slope = (second!.y - first!.y) / (second!.x - first!.x)
    const offset = first!.y - slope * first!.x
    const affine = type === 'fonctions-proportion-affine'
    const name = /Prix par (\S+) :/.exec(item.prompt ?? '')?.[1] ?? 'article'
    const plural = /x est le nombre de (\S+)\./.exec(item.prompt ?? '')?.[1] ?? 'articles'
    return model([control(affine ? 'Prix unitaire en CHF' : 'Coefficient de x', slope, affine ? 1 : -99, 99),
      control(affine ? 'Frais fixes en CHF' : 'Ordonnée à l’origine', offset, affine ? 0 : -99, 99)], ([a, b]) => {
      const expression = `y = ${String(a).replace('-', '−')}x${b ? ` ${b > 0 ? '+' : '−'} ${Math.abs(b)}` : ''}`
      return {
        functionPairs: pairs.map(({ x }) => ({ x, y: a! * x + b! })),
        ...(affine ? { prompt: `Prix par ${name} : ${a} CHF.${b ? ` Frais fixes : ${b} CHF.` : ''} x est le nombre de ${plural}. Donnez le prix y. Est-il proportionnel à x ? Expliquez.` } : {}),
        answer: affine
          ? b ? `Non. ${expression}. C’est une relation affine. Pour x = 0, y vaut ${b} CHF.`
            : `Oui. ${expression}. On multiplie toujours x par ${a}. La droite passe par (0 ; 0).`
          : expression,
      }
    })
  }
  if (type === INSERT_NUMBER) {
    const [interval] = normalizeIntervalItems(type, [item])
    if (interval?.a == null || interval.b == null) return
    const scale = Number.isInteger(interval.a) && Number.isInteger(interval.b) ? 1 : 10
    return numericQuestionModel(item, true)([
      control('Borne inférieure', interval.a, 0, 999_999, scale === 1),
      control('Borne supérieure', interval.b, 0, 999_999, scale === 1),
    ], ([a, b]) => {
      const next = (Math.floor(a! * scale) + 1) / scale
      if (next >= b!) return scale === 1 ? 'Laissez au moins un entier entre les deux bornes.' : 'Laissez au moins un dixième entre les deux bornes.'
      return insertNumberItem(a!, b!, next)
    })
  }
  if (type === 'multiples-diviseurs') {
    const n = Number(/\d+/.exec(item.prompt ?? '')?.[0])
    return model([control('Nombre à décomposer', n, 1)], ([value]) => ({
      prompt: `Quels sont les diviseurs de ${value} ?`,
      answer: Array.from({ length: value! }, (_, i) => i + 1).filter((d) => value! % d === 0).join(' ; '),
    }))
  }
  if (type === 'proportion-problemes') {
    const numbers = ((item.prompt ?? '').match(/\d+(?:[,.]\d+)?/g) ?? []).map((s) => parseFrNumber(s))
    return model([control('Prix initial en CHF', numbers[0]!, 1, 9999, false), control('Réduction en %', numbers[1]!, 0, 100)], ([price, pct]) => {
      const answer = fmt(price! * (1 - pct! / 100)) + ' CHF'
      return { prompt: `Un article coûte ${fmt(price!)} CHF. Pendant les soldes, il est réduit de ${pct} %. Quel est le nouveau prix ?`,
        calcAnswer: `${fmt(price!)} − (${fmt(price!)} × ${pct} ÷ 100)`, responseAnswer: answer, answer }
    })
  }
  if (item.shapePractice) {
    const shapes = [
      ['triangle', 'Triangle', '3 côtés'], ['carre', 'Carré', '4 côtés égaux et 4 angles droits'],
      ['rectangle', 'Rectangle', '4 angles droits, deux côtés longs et deux côtés courts'],
    ] as const
    const { kind, angle } = item.shapePractice
    return model([choice('Figure', shapes.findIndex(([candidate]) => candidate === kind), shapes.map(([, label]) => label)),
      control('Rotation en degrés', angle, 0, 359)], ([selected, angle]) => {
      const [kind, name, description] = shapes[selected!]!
      return { shapePractice: { kind, angle: angle! }, answer: `${name}. ${description}.` }
    })
  }
}
