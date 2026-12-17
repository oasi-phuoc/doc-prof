const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { load, root } = require('./gattegno-loader.cjs')
const { defaultPage, typesForTopic, exerciseTypeById } = load(root + '/src/math/catalog.ts')
const {
  ALL_PROPERTIES_THEORY,
  MIXED_PROPERTIES,
  SHAPE_PROPERTIES_TOPIC,
  shapeStudies,
  shapePropertyType,
  redrawMixedProperties,
} = load(root + '/src/math/shape-properties.ts')
const { geometryValueEditor } = load(root + '/src/math/libre-geometry-values.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { ShapeSummary } = load(root + '/src/components/item-view/illustrated/shape-summary.tsx')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const config = { ...defaultPage('géométrie'), topic: SHAPE_PROPERTIES_TOPIC, count: 1 }
const build = (exerciseType, options = {}, seed = 45) =>
  buildWorksheets([{ ...config, exerciseType, ...options }], seed)
const menu = typesForTopic(SHAPE_PROPERTIES_TOPIC).map((t) => t.id)
assert.equal(menu.filter((id) => id === ALL_PROPERTIES_THEORY).length, 1)
assert.equal(menu[menu.indexOf(ALL_PROPERTIES_THEORY) + 1], MIXED_PROPERTIES)
const ids = shapeStudies.map((study) => study.id)
const count = ids.length
for (const study of shapeStudies) {
  const legacy = shapePropertyType(study)
  for (const id of [legacy, 'math-theorie-' + legacy]) {
    assert(!menu.includes(id))
    assert(exerciseTypeById[id])
  }
  assert.equal(build(legacy)[0].items[0].figure, study.figure)
  assert.equal(build('math-theorie-' + legacy)[0].items[0].mathTheory.title, study.name)
}
for (const worksheetPaper of ['a4', 'a5']) {
  const summary = build(ALL_PROPERTIES_THEORY, { worksheetPaper })
  assert.deepEqual(
    summary.flatMap((page) => page.items[0].mathTheory.shapeSummary),
    ids,
  )
  for (const page of summary) {
    const group = page.items[0].mathTheory.shapeSummary
    const html = renderToStaticMarkup(createElement(ShapeSummary, { ids: group }))
    assert.equal(html.match(/<svg /g)?.length, group.length)
    assert.doesNotMatch(html, /undefined|NaN|<svg[^>]*><\/svg>/)
    for (const id of group) assert(html.includes(shapeStudies.find((study) => study.id === id).name))
  }
  const details = build(ALL_PROPERTIES_THEORY, { worksheetPaper, shapeTheoryDetailed: true })
  assert.equal(details.length, count * 2)
  for (const [difficulty, limit] of [
    ['facile', 3],
    ['moyen', 4],
    ['avance', 5],
  ]) {
    const options = { worksheetPaper, difficulty, count, propertyShapes: ids }
    const questions = build(MIXED_PROPERTIES, options).flatMap((page) => page.items)
    assert.deepEqual(
      questions.map((item) => item.propertyShape),
      ids,
    )
    for (const [index, study] of shapeStudies.entries()) {
      const item = questions[index]
      assert.equal(item.figure, study.figure)
      assert.deepEqual(item.dims, study.dims)
      assert.equal(item.propertyLines.length, Math.min(study.facts.length, limit))
      assert.equal(new Set(item.propertyLines.map((l) => l.label)).size, item.propertyLines.length)
      const editor = geometryValueEditor(item, MIXED_PROPERTIES)
      assert.equal(editor.controls[0].value, index)
      const nextIndex = (index + 1) % count
      const updated = editor.change(0, nextIndex)
      assert.equal(updated.propertyShape, ids[nextIndex])
      assert.deepEqual(updated.dims, shapeStudies[nextIndex].dims)
      assert.equal(updated.propertyLines.length, Math.min(shapeStudies[nextIndex].facts.length, limit))
      const answers = new Map(shapeStudies[nextIndex].facts)
      for (const { label, answer } of updated.propertyLines) assert.equal(answers.get(label), answer)
    }
  }
}
const orders = new Set()
for (let seed = 1; seed <= 12; seed++) {
  const items = build(MIXED_PROPERTIES, { count, propertyShapes: ['cube', '', 'triangle-rectangle'] }, seed).flatMap(
    (p) => p.items,
  )
  const order = items.map((item) => item.propertyShape)
  assert.equal(order[0], 'cube')
  assert.equal(order[2], 'triangle-rectangle')
  assert.equal(new Set(order).size, count)
  orders.add(order.join(','))
}
assert(orders.size > 1)
const configMixed = {
  ...config,
  exerciseType: MIXED_PROPERTIES,
  difficulty: 'moyen',
  count: 4,
  propertyShapes: ['cube', '', 'cube', 'carre'],
}
const frozen = build(MIXED_PROPERTIES, configMixed).flatMap((page) => page.items)
frozen[1].libreLocked = true
for (let seed = 1; seed <= 12; seed++) {
  const redraw = (eligible) =>
    redrawMixedProperties(frozen, configMixed.propertyShapes, configMixed.difficulty, createRng(seed), eligible)
  const changed = redraw((item) => !item.libreLocked)
  assert.deepEqual(
    changed.map((item) => item.propertyShape),
    frozen.map((item) => item.propertyShape),
  )
  assert.deepEqual(changed[1], frozen[1])
  assert.notEqual(changed[0].answer, frozen[0].answer)
  const single = redraw((item, index) => index === 2)
  assert.notEqual(single[2].answer, frozen[2].answer)
  for (const position of [0, 1, 3]) assert.deepEqual(single[position], frozen[position])
}
console.log('Propriétés des formes — menus, synthèse, cours, tirages, édition et réponses vérifiés.')
