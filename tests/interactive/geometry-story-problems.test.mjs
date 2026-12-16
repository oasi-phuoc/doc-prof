import assert from 'node:assert/strict'
import { access, readdir } from 'node:fs/promises'
import test from 'node:test'
import { createServer } from 'vite'

test('les problèmes de périmètre et d’aire couvrent toutes les variantes sans répéter les situations', async () => {
  const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { createRng } = await vite.ssrLoadModule('/src/math/rng.ts')
    const { AREA_STORIES, PERIMETER_STORIES, areaStoryIllustration, areaStoryMaterial, geometryStoryItems, geometryStoryNumberSource, geometryStoryObject, geometryStoryOptions, geometryStoryQuestionLimit,
      geometryStoryVariants, reviseSavedGeometryStory, combinedStoryKind } = await vite.ssrLoadModule('/src/math/geometry-story-problems.ts')
    const { geometryProblemSituations } = await vite.ssrLoadModule('/src/math/geometry-problem-situations.ts')
    const objects = new Set(await readdir(new URL('../../src/math/media/geometry-objects/', import.meta.url)))
    assert.equal(objects.size, 93)
    const objectArt = new Set(geometryProblemSituations.flatMap(([, , , , , appearance]) =>
      appearance.objectArt ? [appearance.objectArt] : []))
    await Promise.all([...objectArt].map(name =>
      access(new URL(`../../src/math/media/perimeter-materials/view-${name}.webp`, import.meta.url))))
    const details = new Set(['pizza-basilic', 'pizza-olives'])
    for (const [index, [title, , , , , appearance]] of geometryProblemSituations.entries()) {
      if (['house', 'track', 'pizzas'].includes(combinedStoryKind(index))) continue
      assert(appearance.detail, title)
      details.add(appearance.detail)
    }
    await Promise.all([...details].map(name => access(new URL(
      name.startsWith('/') ? `../../public${name}` : `../../src/math/media/geometry-details/${name}.webp`, import.meta.url))))

    for (const [type, total] of [[PERIMETER_STORIES, 1000], [AREA_STORIES, 900]]) {
      const variants = Object.keys(geometryStoryVariants(type)).filter(variant => variant !== 'mixte')
      const count = geometryStoryQuestionLimit(type)
      assert.equal(count, total)
      assert.equal(geometryStoryOptions(type).length, total)
      const all = geometryStoryItems(type, total, createRng(47))
      assert.equal(all.length, total)
      assert.equal(new Set(all.map(item => item.problemTemplateId)).size, total)
      const images = new Set(all.map(({ geometryStory }) => geometryStory.illustration))
      assert.equal(images.size, 100)
      await Promise.all([...images].map(image => access(new URL(`../../public${image}`, import.meta.url))))
      const usedObjects = new Set()
      for (const { geometryStory: { source } } of all) {
        const object = geometryStoryObject(source.index, source.variant)
        if (object) {
          usedObjects.add(`${object}.webp`)
        } else {
          const material = areaStoryMaterial(source.index, source.variant)
          assert(['pizza', 'piscine', 'toit'].includes(material)
            || (!material && geometryProblemSituations[source.index][5].surfaces[0] === 'pool'))
        }
      }
      assert.deepEqual(usedObjects, objects)
      if (type === AREA_STORIES) {
        const materials = await readdir(new URL('../../src/math/media/area-materials/', import.meta.url))
        for (const { geometryStory: story } of all) {
          assert.equal(story.illustration, areaStoryIllustration(story.source.index))
          const material = areaStoryMaterial(story.source.index, story.source.variant)
          if (material) assert(materials.includes(`${material}.webp`))
          assert(story.plan.dimensions.length > 0)
          assert(!story.a2.includes('\n'))
        }
        const selection = geometryStoryOptions(type, 'rectangle')[1].id
        const [pizza] = geometryStoryItems(type, 1, createRng(1), 'rectangle', selection)
        const pizzaSource = geometryStoryNumberSource(pizza)
        const dimensions = (scale, span) => pizzaSource.build({ scale, span }).geometryStory.plan.dimensions.map(cote => cote.text)
        assert.deepEqual(dimensions(1, 3), ['12 cm', '?'])
        assert.deepEqual(dimensions(2, 5), ['19 cm', '?'])
        assert.deepEqual(pizzaSource.controls.map(({ label }) => label), ['Largeur en cm', 'Longueur en cm'])
        const custom = pizzaSource.build({ ...pizzaSource.values, length: 32, size: 11 }).geometryStory
        assert.match(custom.a2, /aire de 352 cm²/)
        assert.equal(custom.parts[0].answer, '11 cm')
        assert.equal(custom.plan.dimensions.find(({ text }) => text === '?').corrected, '11 cm')
        assert.equal(pizzaSource.build({ ...pizzaSource.values, length: 11, size: 11 }), undefined)
      }
      assert.equal(new Set(all.slice(0, variants.length).map(item => item.geometryStory.source.variant)).size, variants.length)
      for (const variant of variants) {
        const bank = geometryStoryItems(type, 110, createRng(37), variant)
        assert.equal(geometryStoryQuestionLimit(type, variant), 100)
        assert.equal(bank.length, 100)
        assert.equal(new Set(bank.map(item => item.geometryStory.title)).size, 100)
        for (const { geometryStory: story } of bank) {
          assert.equal(story.source.variant, variant)
          assert(story.falc[0].length > 0 && story.a2.length > story.falc[0].length)
          assert(story.illustration.endsWith('.webp') && story.plan.shapes.length > 0)
          assert.equal(story.parts.length, variant === 'combine' ? 3 : 1)
          assert(story.parts.every(part => part.calcAnswer.split(' = ').length === 2 && part.question.endsWith('.')))
        }
      }
      const id = geometryStoryOptions(type, 'combine').find(problem => problem.label === 'La cabane de Noé').id
      const [house] = geometryStoryItems(type, 3, createRng(56), 'combine', id)
      assert.equal(geometryStoryQuestionLimit(type, 'combine', id), 1)
      assert.equal(house.problemTemplateId, id)
      assert.equal(house.geometryStory.plan.shapes.length, 3)
      const source = geometryStoryNumberSource(house)
      const rebuilt = source.build({ scale: 1, span: 3 })
      assert.deepEqual(rebuilt.geometryStory.parts.map(part => part.answer), type === PERIMETER_STORIES
        ? ['5 m', '12 m', '30 m'] : ['5 m', '6 m²', '45 m²'])
      assert.equal(source.build({ scale: 0, span: 3 }), undefined)
      assert.deepEqual(source.controls.map(({ label }) => label),
        ['Côté de la maison en m', 'Longueur du garage en m', 'Largeur du garage en m'])
      const customHouse = source.build({ size: 13, length: 8, shared: 4 }).geometryStory
      const gable = customHouse.plan.shapes[2].points
      assert.equal(gable[1][0] - gable[0][0], 13)
      assert(Math.abs(gable[0][1] - gable[2][1] - 6.24) < 1e-9)
      assert.deepEqual(customHouse.parts.map(part => part.answer), type === PERIMETER_STORIES
        ? ['13 m', '31,2 m', '68 m'] : ['13 m', '40,56 m²', '201 m²'])
      const measures = customHouse.plan.dimensions ?? customHouse.plan.measurements
      assert.equal(measures.find(({ text }) => text.startsWith('?')).corrected, '13 m')
      assert.equal(source.build({ size: 13, length: 4, shared: 4 }), undefined)

      const combined = geometryStoryItems(type, 100, createRng(17), 'combine')
      for (const item of combined) {
        const edited = geometryStoryNumberSource(item)
        assert(edited.controls.every(({ key }) => key !== 'scale' && key !== 'span'))
        assert.deepEqual(edited.build(edited.values).geometryStory, item.geometryStory)
        const changed = edited.build({ ...edited.values, length: edited.values.length + 3 })
        assert.notDeepEqual(changed.geometryStory.plan, item.geometryStory.plan)
        assert.notEqual(changed.answer, item.answer)
        assert.notEqual(changed.geometryStory.a2, item.geometryStory.a2)
        const reopened = geometryStoryNumberSource(changed)
        assert.deepEqual(reopened.build(reopened.values).geometryStory, changed.geometryStory)
        assert.equal(edited.build({ ...edited.values, length: 0 }), undefined)
      }
      const rebuild = (kind, values) => geometryStoryNumberSource(combined.find(item =>
        combinedStoryKind(item.geometryStory.source.index) === kind)).build(values)
      const area = type === AREA_STORIES
      assert.equal(rebuild('hole', { length: 20, size: 8, shared: 4 }), undefined)
      assert.equal(rebuild('notch', { length: 20, size: 8, shared: 4, cutDepth: 8 }), undefined)
      assert.equal(rebuild('pizzas', { length: 18, size: 18 }), undefined)
      for (const [kind, values, expected] of [
        ['triangle', { length: 20, size: 6, shared: 5 }, area ? 135 : 58],
        ['half', { length: 20, size: 5 }, area ? 109.8125 : 52.85],
        ['hole', { length: 20, size: 8, shared: 3 }, area ? 131.74 : 74.84],
        ['notch', { length: 20, size: 8, shared: 4, cutDepth: 3 }, area ? 148 : 62],
        ['track', { length: 20, size: 10 }, area ? 278.5 : 142.8],
      ]) {
        const result = rebuild(kind, values)
        assert.equal(parseFloat(result.geometryStory.parts[2].answer.replace(',', '.')), expected, kind)
      }

      const rafaelId = geometryStoryOptions(type, 'combine').find(problem => problem.label === 'Le motif de la carte').id
      const [rafael] = geometryStoryItems(type, 1, createRng(56), 'combine', rafaelId)
      const rafaelSource = geometryStoryNumberSource(rafael)
      for (let scale = 1; scale <= 30; scale++) {
        for (let span = 3; span <= 30; span++) {
          const story = rafaelSource.build({ scale, span }).geometryStory
          const [, length, width] = /Le rectangle B mesure (\d+) cm de long et (\d+) cm de large/u.exec(story.a2)
          assert(Number(length) > Number(width), story.a2)
        }
      }
      const previous = { ...rafael, points: 2, problemVars: { scale: 4, span: 3 },
        geometryStory: { ...rafael.geometryStory, wordingRevision: 2 } }
      const restored = reviseSavedGeometryStory(previous)
      assert.match(restored.geometryStory.a2, /Le rectangle B mesure 5 cm de long et 4 cm de large/)
      assert.equal(restored.points, 2)
    }
  } finally {
    await vite.close()
  }
})
