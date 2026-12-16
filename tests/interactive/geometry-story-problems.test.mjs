import assert from 'node:assert/strict'
import { readdir } from 'node:fs/promises'
import test from 'node:test'
import { createServer } from 'vite'

test('les problèmes de périmètre et d’aire couvrent toutes les variantes sans répéter les situations', async () => {
  const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { createRng } = await vite.ssrLoadModule('/src/math/rng.ts')
    const { AREA_STORIES, PERIMETER_STORIES, areaStoryIllustration, geometryStoryItems, geometryStoryNumberSource, geometryStoryOptions, geometryStoryQuestionLimit,
      geometryStoryVariants } = await vite.ssrLoadModule('/src/math/geometry-story-problems.ts')

    for (const [type, total] of [[PERIMETER_STORIES, 500], [AREA_STORIES, 450]]) {
      const variants = Object.keys(geometryStoryVariants(type)).filter(variant => variant !== 'mixte')
      const count = geometryStoryQuestionLimit(type)
      assert.equal(count, total)
      assert.equal(geometryStoryOptions(type).length, total)
      const all = geometryStoryItems(type, total, createRng(47))
      assert.equal(all.length, total)
      assert.equal(new Set(all.map(item => item.problemTemplateId)).size, total)
      if (type === AREA_STORIES) {
        const images = await readdir(new URL('../../public/lib/images/maths/aires/problemes-actions/', import.meta.url))
        assert.equal(new Set(all.map(({ geometryStory }) => geometryStory.illustration)).size, 50)
        for (const { geometryStory: story } of all) {
          assert.equal(story.illustration, areaStoryIllustration(story.source.index))
          assert(images.includes(story.illustration.split('/').at(-1)))
          assert(story.plan.dimensions.length > 0)
        }
        const selection = geometryStoryOptions(type, 'rectangle')[1].id
        const [pizza] = geometryStoryItems(type, 1, createRng(1), 'rectangle', selection)
        const pizzaSource = geometryStoryNumberSource(pizza)
        const dimensions = (scale, span) => pizzaSource.build({ scale, span }).geometryStory.plan.dimensions.map(cote => cote.text)
        assert.deepEqual(dimensions(1, 3), ['12 cm', '?'])
        assert.deepEqual(dimensions(2, 5), ['19 cm', '?'])
      }
      assert.equal(new Set(all.slice(0, variants.length).map(item => item.geometryStory.source.variant)).size, variants.length)
      for (const variant of variants) {
        const bank = geometryStoryItems(type, 80, createRng(37), variant)
        assert.equal(geometryStoryQuestionLimit(type, variant), 50)
        assert.equal(bank.length, 50)
        assert.equal(new Set(bank.map(item => item.geometryStory.title)).size, 50)
        for (const { geometryStory: story } of bank) {
          assert.equal(story.source.variant, variant)
          assert(story.falc[0].length > 0 && !story.a2.startsWith(story.falc[0]))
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
    }
  } finally {
    await vite.close()
  }
})
