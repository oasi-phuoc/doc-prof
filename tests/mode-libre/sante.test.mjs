import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les exercices Santé reprennent leur support édité et leur pagination', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom' })
  try {
    const [catalogue, math, generation, sante, profile, edito, practice, rng] = await Promise.all([
      server.ssrLoadModule('/src/sante/catalog.ts'),
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/sante/generate.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
      server.ssrLoadModule('/src/tcf/edito-listening.ts'),
      server.ssrLoadModule('/src/sante/pratique.ts'),
      server.ssrLoadModule('/src/math/rng.ts'),
    ])
    const linked = catalogue.SANTE_EXERCISE_TYPES.filter(({ id }) => profile.liveEditorProfile('santé', id, 'a4-portrait') === 'activite-sante')
    assert.equal(linked.length, 81 + edito.editoListeningSources.filter(({ healthTheme }) => healthTheme).length)
    const competences = new Set()
    for (const { id, topic } of linked) {
      const config = { ...math.defaultPage('santé'), exerciseType: id, topic }
      const source = sante.santeExerciseForType(id) ?? generation.buildPage(config, 42).items.find(({ tcf }) => tcf?.kind === 'support')?.tcf.exercise
      assert(source, id)
      competences.add(source.competence)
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

    const anatomy = practice.santeListeningExercise('visage', 2, rng.createRng(42))
    anatomy.questions[1] = { ...anatomy.questions[1], libreLocked: true, enonce: 'Question à conserver' }
    const reduced = practice.resizeSanteListeningExercise(anatomy, 'visage', 1, rng.createRng(7))
    assert.deepEqual(reduced.support.audios, [anatomy.support.audios[1]])
    assert.equal(reduced.questions[0].audio, 1)
    assert.equal(reduced.questions[0].enonce, 'Question à conserver')
    const expanded = practice.resizeSanteListeningExercise(reduced, 'visage', 3, rng.createRng(7))
    assert.equal(new Set(expanded.support.audios).size, 3)
    assert.equal(expanded.questions[0].enonce, 'Question à conserver')
  } finally {
    await server.close()
  }
})
