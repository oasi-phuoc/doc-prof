import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('les champs des calculs et tracés reprennent la feuille générée et synchronisent le corrigé', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [catalog, generation, numeric, geometry, profiles, flat, arithmetic] = await Promise.all([
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/math/libre-numeric-exercises.ts'),
      server.ssrLoadModule('/src/math/libre-constructions.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
      server.ssrLoadModule('/src/components/generator/libre/flat-items.ts'),
      server.ssrLoadModule('/src/components/generator/libre/arithmetic.ts'),
    ])
    const exercises = catalog.exerciseTypes.filter(({ id }) => numeric.hasNumericExerciseFields(id) || geometry.isConstructionExercise(id))
    assert.equal(exercises.length, 35)
    for (const { id: exerciseType, topic } of exercises) {
      const domain = catalog.topicById[topic].domain
      const domains = domain === 'tcm-cfr' ? [domain] : [domain, 'tpm']
      for (const target of domains) {
        const page = { ...catalog.defaultPage(target), exerciseType, topic, count: 4 }
        assert(profiles.liveEditorProfile(target, exerciseType, 'a4-portrait'), exerciseType)
        for (const seed of [21, 42, 203]) {
          const items = generation.buildPage(page, seed, 1, seed).items
          assert(items.length, exerciseType)
          for (const item of items) {
            if (geometry.isConstructionExercise(exerciseType)) {
              const fields = geometry.constructionEditor(item, exerciseType)
              assert(fields, exerciseType)
              const result = fields.change(0, fields.controls[0].value)
              assert.equal(typeof result, 'object', exerciseType)
              assert.equal(result.answer, item.answer, exerciseType)
            } else {
              const fields = numeric.numericExerciseFields(item, exerciseType)
              assert(fields, exerciseType)
              const result = fields.change(0, fields.fields[0].value)
              assert(result.item, exerciseType + ' ' + item.prompt + ' ' + result.error)
              assert.equal(result.item.answer, item.answer, exerciseType + ' ' + item.prompt)
            }
          }
        }
      }
    }

    const fraction = numeric.numericExerciseFields({ layout: 'inline', prompt: '1/5 =', answer: '0,2' }, 'fractions-vers-decimal')
    assert.equal(fraction.change(1, 8).item.answer, '0,125')
    assert.match(fraction.change(1, 3).error, /exacte/)
    assert.match(fraction.change(1, 0).error, /limites/)
    const division = { a: 1, b: 2, result: 0.5, op: '÷', missing: 'result' }
    assert.equal(arithmetic.updateInlineCalculation(division, { b: 8 }, 6).calculation.result, 0.125)
    assert(arithmetic.updateInlineCalculation(division, { b: 3 }, 6).error)
    assert(arithmetic.updateInlineCalculation(division, { b: 8 }).error)

    const page = { ...catalog.defaultPage('tcm-csc'), exerciseType: 'tcm-csc-ex01', topic: 'tcm-csc-test', count: 3 }
    const source = generation.buildPage(page, 31, 1, 31).items
    const rerolled = flat.rerollFlatActivity(page, 0, 0, 31, 257, new Set())
    assert.notDeepEqual(rerolled.libreItems.map(({ audioSrc }) => audioSrc), source.map(({ audioSrc }) => audioSrc))
  } finally {
    await server.close()
  }
})
