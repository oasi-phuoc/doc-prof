import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les exercices Santé reprennent leur support édité et leur pagination', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [catalogue, math, generation, sante, profile, edito] = await Promise.all([
      server.ssrLoadModule('/src/sante/catalog.ts'),
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/sante/generate.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
      server.ssrLoadModule('/src/tcf/edito-listening.ts'),
    ])
    const linked = catalogue.SANTE_EXERCISE_TYPES.filter(({ id }) => profile.liveEditorProfile('santé', id, 'a4-portrait') === 'activite-sante')
    assert.equal(linked.length, 79 + edito.editoListeningSources.filter(({ healthTheme }) => healthTheme).length)
    const competences = new Set()
    for (const { id, topic } of linked) {
      const source = sante.santeExerciseForType(id)
      assert(source, id)
      competences.add(source.competence)
      const config = { ...math.defaultPage('santé'), exerciseType: id, topic }
      const prepared = { ...config, tcfExercise: source }
      const defaultPages = generation.buildWorksheets([prepared], 42)
      const modified = { ...source, consigne: 'Consigne personnalisée' }
      const saved = JSON.parse(JSON.stringify({ ...config, tcfExercise: modified }))
      const pages = generation.buildWorksheets([saved], 42)
      assert.equal(pages.length, defaultPages.length, id)
      assert.equal(pages[0].instruction, modified.consigne, id)
      const items = pages.flatMap(({ items }) => items)
      assert.ok(items.every(({ tcfExerciseId }) => tcfExerciseId === modified.id), id)
      const rendered = items.find(({ tcf }) => tcf?.kind === 'support')?.tcf.exercise
      if (rendered) assert.deepEqual(rendered, saved.tcfExercise, id)
    }
    assert.deepEqual([...competences].sort(), ['CE', 'CO', 'PE', 'PO'])
  } finally {
    await server.close()
  }
})
