import assert from 'node:assert/strict'
import test from 'node:test'
import { createServer } from 'vite'

test('les fiches d’angles et de propriétés utilisent les bons nombres de figures et de réponses', async () => {
  const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { createRng } = await vite.ssrLoadModule('/src/math/rng.ts')
    const { CLASSIFY_ANGLES, ANGLE_CLASSES, classificationAngleDrawing, tryGenerateGeometryPractice } = await vite.ssrLoadModule('/src/math/geometry-practice.ts')
    const { RIGHT_ANGLE_WORKSHOP, rightAngleFigureCount, robotTurnRoutes, geometryWorkshopItems } = await vite.ssrLoadModule('/src/math/geometry-workshop.ts')
    const { COMPARE_ANGLES, measurementWorkshopItems } = await vite.ssrLoadModule('/src/math/measurement-workshop.ts')
    const { geometryPractice } = await vite.ssrLoadModule('/src/math/geometry-curriculum-practice.ts')
    const { FIGURE_PROPERTIES, FIGURE_PROPERTY_LABELS, schoolFigureChoices } = await vite.ssrLoadModule('/src/math/figures-school.ts')

    assert.deepEqual(Array.from(ANGLE_CLASSES), ['aigu', 'droit', 'plat', 'obtus', 'rentrant'])
    const angles = tryGenerateGeometryPractice(CLASSIFY_ANGLES, createRng(54), 8)
    assert.equal(new Set(angles.map(({ exerciseImage }) => exerciseImage.id)).size, 8)
    for (const angle of angles) assert.equal(angle.answer, classificationAngleDrawing(angle.exerciseImage.id).answer)
    assert.deepEqual([...new Set(angles.map(({ answer }) => answer))].sort(), [...ANGLE_CLASSES].sort())
    const rentrant = classificationAngleDrawing(angles.find(({ answer }) => answer === 'rentrant').exerciseImage.id)
    assert(rentrant.degrees > 180 && rentrant.degrees < 360)

    assert(robotTurnRoutes.length >= 50)
    for (const [variant, count] of [['voir', 12], ['reperer', 12], ['robot', 9], ['tracer', 4]]) {
      const build = size => geometryWorkshopItems(RIGHT_ANGLE_WORKSHOP, 1, createRng(384), variant, size).items[0]
      assert.equal(rightAngleFigureCount(variant), count)
      assert.equal(build().geometryWorkshop.panels.length, count)
      const extended = build(19)
      assert.equal(extended.hideItemNumber, true)
      assert.deepEqual(extended.geometryWorkshop.panels.map(panel => panel.label), Array.from({ length: 19 }, (_, i) => String(i + 1)))
      if (variant === 'reperer') assert(extended.geometryWorkshop.panels.some(panel => !panel.mark.indices.length))
      if (variant === 'robot') for (const { mark } of extended.geometryWorkshop.panels) {
        assert(mark.indices.length > 0 && mark.path.length - 2 - mark.indices.length >= 2)
      }
      if (variant === 'tracer') assert(extended.geometryWorkshop.panels.every(panel => panel.mark.indices[0] === 1 && panel.target))
    }

    const directions = new Set()
    for (let seed = 1; seed <= 24; seed++) {
      const [item, extra] = measurementWorkshopItems(COMPARE_ANGLES, 1, createRng(seed * 3718), 'moyen', false, 9)
      const { questions, angleComparison: { figures, order, descending } } = item.measurementWorkshop
      assert.equal(extra, undefined)
      assert.equal(questions.length, 1)
      assert.equal(order.length, 9)
      const values = order.map(label => figures.find(figure => figure.label === label).degrees)
      assert(values.slice(1).every((degree, i) => descending ? degree < values[i] : degree > values[i]))
      directions.add(descending)
    }
    assert.equal(directions.size, 2)
    assert.equal(measurementWorkshopItems(COMPARE_ANGLES, 1, createRng(77), 'moyen')[0].measurementWorkshop.angleComparison.figures.length, 5)

    for (const { item } of schoolFigureChoices(FIGURE_PROPERTIES)) {
      assert.deepEqual(item.propertyLines.map(line => line.label), Array.from(FIGURE_PROPERTY_LABELS))
      assert.equal(item.propertyLines[0].answer, item.propertyLines[4].answer)
    }

    const { typesForTopic, exerciseTypeById } = await vite.ssrLoadModule('/src/math/catalog.ts')
    const types = typesForTopic('proprietes-formes').map(type => type.id)
    assert(types.indexOf(geometryPractice.protractor) < types.indexOf(CLASSIFY_ANGLES))
    assert.equal(exerciseTypeById[geometryPractice.protractor].preferredCount, 3)
    assert.equal(exerciseTypeById[CLASSIFY_ANGLES].preferredCount, 8)
    assert.equal(exerciseTypeById[FIGURE_PROPERTIES].preferredCount, 8)

    const { buildWorksheets } = await vite.ssrLoadModule('/src/math/generate.ts')
    const base = { domain: 'géométrie', topic: 'proprietes-formes', difficulty: 'moyen', columns: 1 }
    const pages = buildWorksheets([{ ...base, exerciseType: geometryPractice.protractor, count: 8 },
      { ...base, exerciseType: CLASSIFY_ANGLES, count: 8 }, { ...base, exerciseType: FIGURE_PROPERTIES, count: 8 }], 461)
    assert.deepEqual(pages.map(({ items }) => items.length), [3, 3, 2, 8, 8])
    assert(pages.slice(0, 3).flatMap(({ items }) => items).every(item => item.measurementWorkshop.protractor && item.measurementWorkshop.questions.length === 3))
    const { worksheetColumnChoices } = await vite.ssrLoadModule('/src/math/worksheet-columns.ts')
    const editable = { exerciseType: 'addition-ligne', items: Array.from({ length: 4 }, () => ({ layout: 'inline' })) }
    assert.deepEqual(worksheetColumnChoices(editable, 'algèbre', [1, 2, 3]), [1, 2, 3])
    assert.deepEqual(worksheetColumnChoices({ ...editable, items: editable.items.slice(0, 2) }, 'algèbre', [1, 2, 3]), [1, 2])
    assert.deepEqual(worksheetColumnChoices(pages[3].blocks[0], 'géométrie', [1, 2, 3]), [1])
    assert.deepEqual(worksheetColumnChoices({ ...editable, exerciseType: 'conversions-longueur' }, 'tpm', [1, 2]), [])
    assert.deepEqual(worksheetColumnChoices({ ...editable, exerciseType: 'conversions-longueur' }, 'géométrie', [1, 2]), [1, 2])
  } finally {
    await vite.close()
  }
})
