import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les 28 types de géométrie et leurs variantes TPM ont un modèle d’édition natif', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [catalog, generation, editor, profiles, recalc] = await Promise.all([
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/math/libre-spatial-exercises.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
      server.ssrLoadModule('/src/tpm/libre-recalc.ts'),
    ])
    const types = catalog.exerciseTypes.filter(({ id }) => editor.isSpatialLibreExercise(id))
    assert.equal(types.length, 28)
    for (const { id: exerciseType, topic } of types) {
      for (const domain of ['géométrie', 'tpm']) {
        assert.equal(profiles.liveEditorProfile(domain, exerciseType, 'a4-portrait'), 'calcul-structure', exerciseType)
        for (const difficulty of ['facile', 'moyen', 'avance']) {
          const config = { ...catalog.defaultPage(domain), exerciseType, topic, difficulty, count: 2 }
          for (const seed of [17, 42, 78]) {
            const original = generation.buildPage(config, seed, 1, seed)
            assert(original.items.length, exerciseType)
            for (const item of original.items) {
              const fields = editor.spatialExerciseEditor(item, exerciseType)
              assert(fields?.controls.length, exerciseType)
              const next = fields.change(0, fields.controls[0].value)
              assert.equal(typeof next, 'object', exerciseType + ' ' + difficulty + ' ' + next)
              const saved = JSON.parse(JSON.stringify({ ...config, libreItems: [next] }))
              const restored = generation.buildPage(saved, seed, 1, seed).items[0]
              assert.equal(restored.answer, next.answer, exerciseType)
            }
          }
        }
      }
    }
    const config = { ...catalog.defaultPage('tpm'), exerciseType: 'tpm-proportion-kg', topic: 'tpm-test', count: 2 }
    assert.equal(profiles.liveEditorProfile('tpm', config.exerciseType, 'a4-portrait'), 'calcul-structure')
    const items = generation.buildPage(config, 42, 1, 42).items
    const weight = items.find((item) => item.labels?.includes('kg-francs'))
    assert(weight)
    assert.equal(recalc.recalcTpmLibreItem({ ...weight, a: 2, b: 8, result: 5 }, config.exerciseType).answer, '20 francs')
  } finally {
    await server.close()
  }
})
