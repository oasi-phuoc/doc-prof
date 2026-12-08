import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { worksheetValueError } = load(root + '/src/math/worksheet-values.ts')
const { normalizeLegacySchoolColumn } = load(root + '/src/math/column-arith.ts')
const { normalizeLegacyOperationTable } = load(root + '/src/math/op-table.ts')
const { worksheetBlockColumns } = load(root + '/src/math/worksheet-columns.ts')
const { normalizeLegacyMentalBlock } = load(root + '/src/math/arithmetic-pictures.ts')
const { NUMBER_SEQUENCE, numberWorkshopAnswer } = load(root + '/src/math/numeracy-workshop.ts')
const { workshopValueEditor } = load(root + '/src/math/libre-workshop-values.ts')
const { numberSequence } = load(root + '/src/components/generator/libre/number-sequence.ts')
const { textExerciseEditor } = load(root + '/src/math/libre-text-exercises.ts')

const readNumbers = (text = '') => (text.match(/\d+(?:,\d+)?/g) ?? []).map(value => Number(value.replace(',', '.')))
const worksheet = (domain, exerciseType, difficulty, seed, extra = {}) => buildWorksheets([{
  domain, exerciseType, difficulty, topic: exerciseTypeById[exerciseType].topic, count: 5, columns: 1, ...extra,
}], seed).flatMap(({ items }) => items)

test('algebra and geometry use the worksheet values regardless of the legacy level', () => {
  const families = [
    ['algèbre', 'nombres-chiffres', item => [Number(item.answer)]],
    ['algèbre', 'nombres-lettres', item => [Number(item.prompt)]],
    ['algèbre', 'nombres-encadrer-100', ({ a, b, prompt }) => [a, b, Number(prompt)]],
    ['algèbre', 'nombres-suite', ({ numberWorkshop }) => numberWorkshop.values],
    ['algèbre', 'nombres-droite-graduee', ({ numberWorkshop: { start, step, divisions, marks } }) => [start, start + step * divisions, ...marks]],
    ['algèbre', 'comparaison-briques', ({ comparison }) => comparison.numbers],
    ['algèbre', 'addition-ligne', ({ a, b, lineOperands, result }) => [...(lineOperands ?? [a, b]), result], { lineTermCount: 5 }],
    ['algèbre', 'addition-colonne', ({ a, b, result }) => [a, b, result]],
    ['algèbre', 'multiplication-ligne', ({ a, b, result }) => [a, b, result]],
    ['algèbre', 'division-colonne', ({ dividend, divisor, quotient, remainder }) => [dividend, divisor, quotient, remainder]],
    ['algèbre', 'addition-decompose', ({ decompose: { a, b, result } }) => [a, b, result]],
    ['géométrie', 'conversions-longueur', ({ convert, answer }) => [...readNumbers(convert.value), ...readNumbers(answer)]],
    ['géométrie', 'conversions-volume', ({ convert, answer }) => [...readNumbers(convert.value), ...readNumbers(answer)]],
    ['géométrie', 'perimetres-cercle', ({ dims, answer }) => [dims.radius, Number(answer.split(' ')[0].replace(',', '.'))]],
    ['géométrie', 'aires-carre', ({ dims, answer }) => [dims.side, Number(answer.split(' ')[0].replace(',', '.'))]],
    ['géométrie', 'volumes-sphere', ({ dims, answer }) => [dims.radius, Number(answer.split(' ')[0].replace(',', '.'))]],
  ]
  for (const [domain, type, numbers, extra] of families) {
    const draw = difficulty => Array.from({ length: 10 }, (_, index) => 42 + index * 197)
      .flatMap(seed => worksheet(domain, type, difficulty, seed, extra).flatMap(numbers))
    const values = draw('facile')
    assert.ok(values.length > 0 && values.every(value => value >= 0 && value <= 100), type)
    assert.deepEqual(draw('avance'), values, type)
  }
  assert.ok(worksheet('algèbre', 'nombres-lettres', undefined, 42).every(item => Number(item.prompt) >= 1))
})

test('bounds and precision constrain the operands and computed totals', () => {
  const custom = { numberLibre: true, numberMin: 2.5, numberMax: 12, numberDecimals: true, numberDecimalPlaces: 1,
    numberSecondDecimalPlaces: 2 }
  for (const type of ['addition-ligne', 'addition-colonne', 'multiplication-ligne']) {
    const items = worksheet('algèbre', type, 'avance', 246, { ...custom, lineRoundPair: false })
    assert.equal(items.length, 5, type)
    assert(items.every(({ a, b, result, freeOperandPlaces }) => [a, b].every(value => value >= 2.5 && value <= 12)
      && result <= 12 && freeOperandPlaces[0] === 1 && freeOperandPlaces[1] === 2), type)
  }
  const geometry = worksheet('géométrie', 'perimetres-carre', undefined, 42, { ...custom, numberMin: 2.1 })
  assert(geometry.every(({ dims, answer }) => dims.side >= 2.1 && dims.side <= 3 && readNumbers(answer)[0] <= 12))
  const tables = worksheet('algèbre', 'addition-tableau', undefined, 42)
  assert(tables.every(({ opTable }) => opTable.rows.every(row => opTable.cols.every(col => row >= 1 && col >= 1 && row + col <= 100))))
  const suites = worksheet('algèbre', NUMBER_SEQUENCE, undefined, 42, { ...custom,
    numberMax: 2.55, numberDecimalPlaces: 2, count: 2 })
  assert.deepEqual(suites.map(({ numberWorkshop }) => numberWorkshop.step).sort(), [-0.01, 0.01])
  assert(suites.every(({ numberWorkshop }) => numberWorkshop.values.every(value => value >= 2.5 && value <= 2.55)))
  assert(worksheetValueError({ ...custom, exerciseType: 'addition-ligne', numberMin: 15 }))
  assert(worksheet('algèbre', 'addition-ligne', undefined, 42, { ...custom, numberMin: 9 }).every(({ noPoints }) => noPoints))
})

test('a custom number range remains available for existing worksheets', () => {
  const items = worksheet('algèbre', 'nombres-lettres', 'facile', 42, { numberLibre: true, numberMin: 2500, numberMax: 2600 })
  assert.ok(items.every(item => Number(item.prompt) >= 2500 && Number(item.prompt) <= 2600))
})

test('the result ceiling is independent from the operand range', () => {
  const range = { numberLibre: true, numberMin: 1, numberMax: 50 }
  for (const [type, ceiling, options] of [
    ['addition-ligne', 12, { lineTermCount: 4 }],
    ['soustraction-ligne', 2, { lineTermCount: 4 }],
    ['soustraction-colonne', 0, { numberDecimals: true, numberDecimalPlaces: 2, numberSecondDecimalPlaces: 1 }],
    ['multiplication-ligne', 8, {}],
    ['division-ligne', 2, {}],
    ['division-colonne', 0, {}],
  ]) {
    for (const seed of [13, 42, 246]) {
      const items = worksheet('algèbre', type, undefined, seed, { ...range, numberResultMax: ceiling, ...options })
      assert.equal(items.length, 5, type)
      for (const item of items) {
        const result = item.result ?? item.quotient
        assert(result >= 0 && result <= ceiling, type)
        assert((item.lineOperands ?? [item.a, item.b]).every(value => value >= 1 && value <= 50), type)
      }
    }
  }
  const larger = worksheet('algèbre', 'multiplication-ligne', undefined, 42,
    { ...range, numberMin: 4, numberMax: 6, numberResultMax: 36 })
  assert(larger.every(({ result }) => result >= 16 && result <= 36))
  const tables = worksheet('algèbre', 'addition-tableau', undefined, 42,
    { ...range, numberMax: 5, numberResultMax: 100 })
  assert(tables.every(({ opTable }) => [...opTable.rows, ...opTable.cols].every(value => value <= 5)))
  const conversions = worksheet('géométrie', 'conversions-longueur', undefined, 42, { ...range, numberResultMax: .25 })
  assert.equal(conversions.length, 5)
  assert(conversions.every(({ answer }) => readNumbers(answer)[0] <= .25))
})

test('each sequence cell can anchor the progression and be shown independently', () => {
  const [fresh] = worksheet('algèbre', 'nombres-suite', undefined, 42)
  for (const item of [fresh, { ...fresh, numberWorkshop: { kind: 'sequence', step: 10, values: [1, 11, 21, 31, 41, 51, 61], clues: [1, 4] } }]) {
    const series = numberSequence(item, 'nombres-suite', 0)
    assert.equal(series.terms.length, item === fresh ? 6 : 7)
    const changed = series.apply(53 - 2 * series.step, series.step, [0, 1, 3, 4])
    assert.equal(changed.numberWorkshop.values[2], 53)
    assert(changed.numberWorkshop.clues.includes(2))
    assert.equal(changed.numberWorkshop.values[3], 53 + series.step)
    assert(changed.answer.includes(String(53 + series.step)))
  }
})

test('editing algebra questions updates the numbers used by their printed exercises', () => {
  const edits = [
    ['comparaison-paquets', 0, 125, item => [item.comparison.left, Number(item.answer)], [125, 125]],
    ['nombres-atelier-comparaison-entre', 0, 5, item => item.numberWorkshop.lower, 5],
    ['multiplication-images-oeufs', 0, 3, item => item.pictureMath.groups, 3],
    ['multiplication-rectangle-decoupe', 0, 2, item => item.measurementWorkshop.questions[0].solution.startsWith('2 × '), true],
    ['compter-points-a-relier', 0, 40, item => item.counting.start, 40],
    ['multiplication-boite-chocolats', 0, 4, item => item.mentalPractice.rows, 4],
  ]
  for (const [type, field, value, read, expected] of edits) {
    const [item] = worksheet('algèbre', type, undefined, 42)
    const model = textExerciseEditor(item, type)
    assert(model, type)
    const edited = model.change(field, value)
    assert.equal(typeof edited, 'object', type)
    assert.deepEqual(read(edited), expected, type)
  }
})

test('subtraction uses the addition layouts for lines, columns, tables and comparisons', () => {
  const build = (type, extra) => worksheet('algèbre', 'soustraction-' + type, 'moyen', 42, extra)
  const toPlace = build('colonne', { additionColumnVariant: 'a-poser', additionColumnDigits: 8 })
  assert.equal(toPlace.length, 5)
  assert.ok(toPlace.every(item => item.layout === 'column-empty' && item.digitsA.length === 8 &&
    item.prompt.includes('−') && item.result === item.a - item.b))
  for (const variant of ['cells', 'headers', 'mixed']) {
    assert.ok(build('tableau', { additionTableVariant: variant }).every(({ opTable }) =>
      opTable.op === '−' && opTable.variant === variant && opTable.rows.length === 4))
  }
  assert.ok(build('comparer').every(({ cscTask }) => cscTask?.kind === 'compare-line'))
  assert.ok(build('comparer', { numeracyVariant: 'pastilles' }).every(({ cscTask }) => !cscTask))
  const items = build('ligne', { lineTermCount: 5 })
  assert.equal(worksheetBlockColumns({ columns: 2, exerciseType: 'soustraction-ligne', items }), 2)
  assert.deepEqual(normalizeLegacySchoolColumn({ exerciseType: 'soustraction-colonne-poser' }),
    { exerciseType: 'soustraction-colonne', additionColumnVariant: 'a-poser' })
  assert.deepEqual(normalizeLegacyOperationTable({ exerciseType: 'soustraction-tableau-melange' }),
    { exerciseType: 'soustraction-tableau', additionTableVariant: 'mixed' })
  const mental = normalizeLegacyMentalBlock({ exerciseType: 'soustraction-decompose-dizaine' })
  assert.deepEqual(mental, { exerciseType: 'soustraction-decompose', additionMentalVariant: 'dizaine' })
  assert.ok(build('decompose', mental).every(({ pictureMath }) => pictureMath?.kind === 'decompose' &&
    pictureMath.formula[1] === ' − ' && !pictureMath.example))
})

test('mixed suites use distinct magnitudes and both directions, and keep their answers editable', () => {
  for (const difficulty of ['facile', 'moyen', 'avance']) {
    const items = worksheet('algèbre', NUMBER_SEQUENCE, difficulty, 63, { count: 12, sequenceStepDisplay: 'signe' })
    const steps = items.map(({ numberWorkshop }) => numberWorkshop.step)
    assert.equal(new Set(steps.map(Math.abs)).size, 12)
    assert.equal(steps.filter(step => step > 0).length, 6)
    for (const item of items) {
      const sequence = item.numberWorkshop
      assert.equal(sequence.stepDisplay, 'signe')
      assert(sequence.values.every((value, index) => value === sequence.values[0] + index * sequence.step))
      const reversed = workshopValueEditor(item, NUMBER_SEQUENCE).change(0, Number(sequence.step > 0))
      assert.deepEqual(reversed.numberWorkshop.values, sequence.values.toReversed())
      assert.deepEqual(reversed.numberWorkshop.clues.map(index => reversed.numberWorkshop.values[index]),
        sequence.clues.map(index => sequence.values[index]).reverse())
      const shifted = workshopValueEditor(reversed, NUMBER_SEQUENCE).change(1, 1_000)
      const resized = workshopValueEditor(shifted, NUMBER_SEQUENCE).change(2, 11)
      assert.equal(resized.numberWorkshop.values[resized.numberWorkshop.clues[0]], 1_000)
      assert.equal(Math.abs(resized.numberWorkshop.step), 11)
      assert.equal(resized.answer, numberWorkshopAnswer(resized.numberWorkshop))
    }
  }
})

test('four large-number lines are grouped on one worksheet page', () => {
  for (const a5 of [false, true]) {
    const pages = buildWorksheets([{
      domain: 'algèbre', exerciseType: 'nombres-placer-entiers', topic: 'suites-nombres',
      difficulty: 'avance', count: 4, columns: 1, worksheetPaper: a5 ? 'a5' : 'a4',
    }], 63)
    assert.deepEqual(pages.map(({ items }) => items.filter(item => item.worksheetPractice?.track).length), [4])
  }
})
