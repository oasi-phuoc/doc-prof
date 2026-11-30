import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les fiches ACM raccordées conservent toutes les étapes personnalisées et leurs illustrations', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [catalogue, catalogueMaths, generation, editor, recipes] = await Promise.all([
      server.ssrLoadModule('/src/acm/catalog.ts'),
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
      server.ssrLoadModule('/src/fiches/recipe.ts'),
    ])
    const linked = catalogue.ACM_EXERCISE_TYPES.filter(({ id }) => editor.liveEditorProfile('acm', id, 'a4-portrait') === 'activite-manuelle')
    assert.equal(linked.length, catalogue.ACM_EXERCISE_TYPES.length)
    assert.equal(catalogue.ACM_EXERCISE_TYPES.filter(({ id }) => editor.liveEditorProfile('acm', id, 'a5-double-landscape')).length, 0)
    const symmetryLevels = { simple: 0, avance: 0 }
    for (const { id, topic } of linked) {
      const activity = catalogue.getAcmActivity(id)
      const original = { ...catalogueMaths.defaultPage('acm'), exerciseType: id, topic }
      const fromBank = generation.buildWorksheets([original], 42)
      assert.deepEqual(fromBank.flatMap(({ items }) => items.flatMap(({ acm }) => acm.steps)), activity.steps, id)

      const custom = {
        ...activity, title: 'Atelier personnalisé', description: 'Présentation personnalisée', minutes: 42,
        materials: ['Ciseaux', 'Papier'],
        steps: [activity.steps[1], activity.steps[0], ...activity.steps.slice(2), 'Présentez votre travail.'],
        stepImages: [activity.stepImages[1], activity.stepImages[0], ...activity.stepImages.slice(2), null],
      }
      const saved = JSON.parse(JSON.stringify({ ...original, libreInstruction: custom.description,
        libreItems: [{ layout: 'acm', acm: custom, answer: '', noPoints: true, hideItemNumber: true }] }))
      const pages = generation.buildWorksheets([saved], 42)
      assert.equal(pages[0].title, custom.title, id)
      assert.equal(pages[0].instruction, custom.description, id)
      assert.deepEqual(pages[0].items[0].acm.materials, custom.materials, id)
      assert.deepEqual(pages.flatMap(({ items }) => items.flatMap(({ acm }) => acm.steps)), custom.steps, id)
      assert.deepEqual(pages.flatMap(({ items }) => items.flatMap(({ acm }) => acm.stepImages)), custom.stepImages, id)
      if (activity.theme === 'symetrie-a-completer') {
        symmetryLevels[activity.level]++
        assert.match(activity.studentModelPdf, /^\/lib\/images\/acm\/symetrie-[^/]+\/modele-eleve\.pdf$/)
        const recipe = recipes.buildFicheRecipe({
          version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
          libreMode: true, libreSnapshot: null, pages: [saved],
        })
        const reopened = recipes.parseFicheRecipe(JSON.parse(JSON.stringify(recipe)))
        assert.deepEqual(reopened?.pages[0].libreItems[0].acm, custom, id)
        assert.equal(pages[0].items[0].acm.studentModelPdf, activity.studentModelPdf, id)
      }
    }
    assert.deepEqual(symmetryLevels, { simple: 20, avance: 20 })
  } finally {
    await server.close()
  }
})
