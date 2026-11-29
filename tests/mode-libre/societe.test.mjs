import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les fiches de Société gardent leur type, leur support et les données Libre à la génération', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [catalog, { defaultPage }, { buildWorksheets }, { societeExerciseForType }, { liveEditorProfile }] = await Promise.all([
      server.ssrLoadModule('/src/societe/catalog.ts'),
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/societe/generate.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
    ])
    let communicationCount = 0
    for (const { id, topic } of catalog.SOCIETE_EXERCISE_TYPES) {
      const config = { ...defaultPage('société'), exerciseType: id, topic }
      const before = buildWorksheets([config], 42)
      assert(before.length > 0 && before.some((page) => page.items.length > 0), id)
      assert(before.every((page) => page.blocks[0].exerciseType === id), id)
      const source = societeExerciseForType(id)
      if (!source) continue
      communicationCount += 1
      assert.equal(liveEditorProfile('société', id, 'a4-portrait'), 'activite-societe', id)
      const recipe = JSON.parse(JSON.stringify({ ...config, tcfExercise: { ...source, consigne: 'Consigne adaptée' } }))
      const after = buildWorksheets([recipe], 42)
      assert.equal(after[0].instruction, 'Consigne adaptée', id)
      assert.equal(after.length, before.length, id)
      assert(after.flatMap((page) => page.items).every((item) => item.tcfExerciseId === id), id)
    }
    assert.equal(communicationCount, 60)
  } finally {
    await server.close()
  }
})
