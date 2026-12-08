import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { MATH_LEVEL_OPTIONS, calcBound } = load(root + '/src/math/difficulty.ts')
const { normalizeLegacySchoolColumn } = load(root + '/src/math/column-arith.ts')
const { normalizeLegacyOperationTable } = load(root + '/src/math/op-table.ts')
const { worksheetBlockColumns } = load(root + '/src/math/worksheet-columns.ts')
const { normalizeLegacyMentalBlock } = load(root + '/src/math/arithmetic-pictures.ts')

const readNumbers = (text = '') => (text.match(/\d+(?:,\d+)?/g) ?? []).map(value => Number(value.replace(',', '.')))
const worksheet = (domain, exerciseType, difficulty, seed, extra = {}) => buildWorksheets([{
  domain, exerciseType, difficulty, topic: exerciseTypeById[exerciseType].topic, count: 5, columns: 1, ...extra,
}], seed).flatMap(({ items }) => items)

test('CSC, CFR and CAP change the number scale in algebra and geometry', () => {
  assert.deepEqual(MATH_LEVEL_OPTIONS.map(({ label, value }) => [label, calcBound(value)]), [
    ['CSC', 100], ['CFR', 1000], ['CAP', 10000],
  ])
  const families = [
    ['algèbre', 'nombres-chiffres', item => [Number(item.answer)]],
    ['algèbre', 'nombres-lettres', item => [Number(item.prompt)]],
    ['algèbre', 'nombres-encadrer-100', ({ a, b, prompt }) => [a, b, Number(prompt)]],
    ['algèbre', 'nombres-suite', ({ numberWorkshop }) => numberWorkshop.values],
    ['algèbre', 'nombres-droite-graduee', ({ numberWorkshop: { start, step, divisions, marks } }) => [start, start + step * divisions, ...marks]],
    ['algèbre', 'comparaison-briques', ({ comparison }) => comparison.numbers],
    ['algèbre', 'addition-ligne', ({ a, b, lineOperands, result }) => [...(lineOperands ?? [a, b]), result], { lineTermCount: 5 }],
    ['algèbre', 'addition-colonne', ({ a, b, result }) => [a, b, result]],
    ['algèbre', 'division-colonne', ({ dividend, divisor, quotient, remainder }) => [dividend, divisor, quotient, remainder]],
    ['algèbre', 'addition-decompose', ({ decompose: { a, b, result } }) => [a, b, result]],
    ['géométrie', 'conversions-longueur', ({ convert, answer }) => [...readNumbers(convert.value), ...readNumbers(answer)]],
    ['géométrie', 'conversions-volume', ({ convert, answer }) => [...readNumbers(convert.value), ...readNumbers(answer)]],
    ['géométrie', 'perimetres-cercle', ({ dims, answer }) => [dims.radius, Number(answer.split(' ')[0].replace(',', '.'))]],
    ['géométrie', 'aires-carre', ({ dims, answer }) => [dims.side, Number(answer.split(' ')[0].replace(',', '.'))]],
    ['géométrie', 'volumes-sphere', ({ dims, answer }) => [dims.radius, Number(answer.split(' ')[0].replace(',', '.'))]],
  ]
  for (const [domain, type, numbers, extra] of families) {
    const draws = MATH_LEVEL_OPTIONS.map(({ value }) => Array.from({ length: 10 }, (_, index) => 42 + index * 197)
      .flatMap(seed => worksheet(domain, type, value, seed, extra).flatMap(numbers)))
    for (const [index, { value }] of MATH_LEVEL_OPTIONS.entries()) {
      const generated = draws[index]
      assert.ok(generated.length > 0 && generated.every(number => number >= 0 && number <= calcBound(value)), type)
    }
    assert.notDeepEqual(draws[0], draws[1], type)
    assert.notDeepEqual(draws[1], draws[2], type)
  }
})

test('a custom number range remains available for existing worksheets', () => {
  const items = worksheet('algèbre', 'nombres-lettres', 'facile', 42, { numberLibre: true, numberMin: 2500, numberMax: 2600 })
  assert.ok(items.every(item => Number(item.prompt) >= 2500 && Number(item.prompt) <= 2600))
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
