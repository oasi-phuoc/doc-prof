import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('expressions, équations, supports de problèmes et consignes gardent leur rendu natif', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [catalog, generation, algebra, text, profiles, flat, composites] = await Promise.all([
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/math/libre-algebra.ts'),
      server.ssrLoadModule('/src/math/libre-text-exercises.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
      server.ssrLoadModule('/src/components/generator/libre/flat-items.ts'),
      server.ssrLoadModule('/src/math/perimetre-compose.ts'),
    ])
    assert.equal(composites.compositeTemplateCount(), composites.compositeTemplateLabels.length)
    const algebraTypes = catalog.exerciseTypes.filter(({ id }) => algebra.isSchoolAlgebraExercise(id))
    assert.equal(algebraTypes.length, 13)
    for (const { id: exerciseType, topic } of algebraTypes) {
      for (const difficulty of ['facile', 'moyen', 'avance']) {
        const config = { ...catalog.defaultPage('algèbre'), exerciseType, topic, difficulty, count: 10 }
        for (const seed of [15, 42, 77]) {
          const { items, givens } = generation.buildPage(config, seed, 1, seed).blocks[0]
          for (const item of items) {
            const updated = algebra.updateSchoolAlgebra(item, exerciseType, item.prompt, givens)
            assert.equal(typeof updated, 'object', exerciseType + ' ' + item.prompt + ' ' + updated)
            if (item.layout === 'equation') assert.equal(updated.answer, item.answer, item.prompt)
            if (givens) assert.equal(Number(updated.answer.replace('−', '-')), Number(item.answer), item.prompt)
          }
        }
      }
    }
    const normal = { ...catalog.defaultPage('algèbre'), exerciseType: 'expressions-evaluer-2var', topic: 'expressions', count: 4 }
    const initial = generation.buildPage(normal, 42, 1, 42).blocks[0]
    const givens = initial.givens.map((given) => ({ ...given, value: 7 }))
    const items = initial.items.map((item) => algebra.updateSchoolAlgebra(item, normal.exerciseType, item.prompt, givens))
    const config = { ...normal, libreItems: flat.identifyItems(items, 'temoin'), libreId: 'temoin' }
    const rerolled = flat.rerollFlatActivity(config, 0, 0, 42, 31, new Set(), config.libreItems[0].libreId)
    assert.deepEqual(generation.buildPage(rerolled, 42, 1, 42).blocks[0].givens, givens)
    assert.equal(rerolled.libreItems[1].prompt, config.libreItems[1].prompt)

    const line = { layout: 'text', numberLine: { start: 1.2, step: 0.1, target: 4, intervals: 5, labelAt: 1 }, answer: '1,6' }
    assert.equal(text.textExerciseEditor(line, 'decimaux-droite-guide').change(1, 0.2).answer, '2. Un pas vaut 0,2.')
    const fraction = { layout: 'text', cfrGuided: { kind: 'fraction', denominator: 3, numerator: 2, total: 12, guided: true }, answer: '' }
    assert.match(text.textExerciseEditor(fraction, 'fractions-quantite-guidee').change(0, 18).answer, /12 jetons/)
    assert.equal(typeof text.textExerciseEditor(fraction, 'fractions-quantite-guidee').change(0, 17), 'string')

    for (const domain of ['tpf', 'tcf-csc', 'tcf-cfr', 'tcf-b1']) {
      const config = { ...catalog.defaultPage(domain), exerciseType: 'tcf-consignes' }
      assert.equal(profiles.liveEditorProfile(domain, config.exerciseType, 'a4-portrait'), 'informations-tcf')
      const item = generation.buildPage(config, 42, 1, 42).items[0]
      const saved = JSON.parse(JSON.stringify({ ...config, libreItems: [{ ...item, tcf: { ...item.tcf, descriptions: { CE: 'Lisez en silence.' } } }] }))
      const first = generation.buildWorksheets([saved], 42)[0].items[0]
      assert.equal(first.tcf.descriptions.CE, 'Lisez en silence.')
      assert.equal(first.tcf.niveau, item.tcf.niveau)
    }
  } finally {
    await server.close()
  }
})
