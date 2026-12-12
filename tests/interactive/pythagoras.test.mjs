import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const math = file => load(root + '/src/math/' + file + '.ts')
const { exerciseTypeById, typesForTopic, defaultPage } = math('catalog')
const { buildWorksheets } = math('generate')
const { createRng } = math('rng')
const { pythagorasItems, isPythagorasPractice, validTriangle, triangleCheck,
  pythagorasLength, pythagorasAnswer, gridLength, PYTHAGORAS_TOPIC } = math('pythagoras')
const { pythagorasDrawing } = math('pythagoras-drawings')
const { worksheetPracticeValueEditor } = math('libre-worksheet-practice')
const { isVisualShapesPractice, visualShapeSolution, compositeShapes } = math('visual-shapes')

const sheet = (exerciseType, options = {}) => {
  const type = exerciseTypeById[exerciseType]
  return buildWorksheets([{ ...defaultPage('géométrie'), topic: type.topic, exerciseType,
    count: type.preferredCount, columns: type.preferredColumns, ...options }], 97, 1)
}

test('the Pythagoras catalogue alternates illustrated theory and practice', () => {
  const entries = typesForTopic(PYTHAGORAS_TOPIC)
  const theory = entries.filter(type => type.id.startsWith('math-theorie-'))
  assert.equal(theory.length, 7)
  assert.equal(entries.filter(type => isPythagorasPractice(type.id)).length, 8)
  assert(entries.some(type => type.id === 'math-glossaire-pythagore'))
  for (const { id } of theory) {
    const pages = sheet(id)
    assert.equal(pages.length, 2)
    assert(pages[0].items[0].mathTheory.studyDiagram.marks.length > 0)
  }
})

test('generated lengths and reciprocal checks match the displayed measures', () => {
  const entries = typesForTopic(PYTHAGORAS_TOPIC).filter(type => isPythagorasPractice(type.id))
  for (const { id } of entries) {
    for (const level of ['facile', 'moyen', 'avance']) {
      for (const variant of ['exact', 'arrondi', 'mixte']) {
        const items = pythagorasItems(id, 6, createRng(83), level, variant)
        for (const item of items) {
          const exercise = item.worksheetPractice.pythagoras
          assert.equal(item.answer, pythagorasAnswer(exercise))
          assert(pythagorasDrawing(exercise).marks.every(mark =>
            (mark.at ?? mark.points.flat()).every(Number.isFinite)))
          if (exercise.kind === 'check') {
            assert(validTriangle(exercise.sides))
            const [a, b, c] = exercise.sides
            assert.equal(triangleCheck(exercise.sides).right, a ** 2 + b ** 2 === c ** 2)
          }
          if (exercise.kind === 'squares') assert(triangleCheck(exercise.sides).right)
          if (exercise.kind === 'length' || exercise.kind === 'context' || exercise.kind === 'grid') {
            const data = exercise.kind === 'grid' ? gridLength(exercise) : exercise
            const calculated = pythagorasLength(data)
            const squared = data.missing === 'leg' ? data.given ** 2 - data.a ** 2 : data.given ** 2 + data.a ** 2
            assert(Math.abs(calculated.squared - squared) < 1e-8)
            assert(calculated.value > 0)
            if (exercise.kind === 'length' && variant === 'exact') assert(!calculated.approximate && !calculated.displayed.includes('√'))
            if (exercise.kind === 'length' && variant === 'arrondi') assert(calculated.approximate)
          }
        }
        if (id === 'pythagore-verifier-triangle') {
          assert.equal(items.filter(item => triangleCheck(item.worksheetPractice.pythagoras.sides).right).length, 3)
        }
      }
    }
  }
})

test('changing a known side updates the Pythagoras answer and rejects an invalid hypotenuse', () => {
  const type = 'pythagore-calculer-cote'
  const item = sheet(type, { numeracyVariant: 'exact' })[0].items[0]
  const editor = worksheetPracticeValueEditor(item, type)
  assert.equal(typeof editor.change(1, item.worksheetPractice.pythagoras.a), 'string')
  const updated = editor.change(1, 25)
  assert.equal(updated.worksheetPractice.pythagoras.given, 25)
  assert.equal(updated.answer, pythagorasAnswer(updated.worksheetPractice.pythagoras))
  assert.notEqual(updated.answer, item.answer)
  assert.equal(typeof editor.change(1, 24.25), 'string')
})

test('the object and silhouette activities offer exactly one matching figure', () => {
  const types = typesForTopic('figures').filter(type => isVisualShapesPractice(type.id))
  assert.equal(types.length, 2)
  for (const { id, preferredCount } of types) {
    const items = sheet(id).flatMap(page => page.items).map(item => item.worksheetPractice.visualShapes)
    assert.equal(items.length, preferredCount)
    assert.equal(new Set(items.map(item => item.kind === 'object' ? item.object : item.shape)).size, preferredCount)
    for (const item of items) {
      assert.equal(item.options.length, 3)
      assert.equal(item.options.filter(option => option === visualShapeSolution(item)).length, 1)
    }
  }
  const area = polygon => Math.abs(polygon.reduce((sum, [x, y], i) => {
    const [u, v] = polygon[(i + 1) % polygon.length]
    return sum + x * v - y * u
  }, 0)) / 2
  for (const { contour, parts } of Object.values(compositeShapes)) {
    assert.equal(area(contour), parts.reduce((total, part) => total + area(part), 0))
  }
})
