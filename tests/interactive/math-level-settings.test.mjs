import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { MATH_LEVEL_OPTIONS, calcBound } = load(root + '/src/math/difficulty.ts')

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
