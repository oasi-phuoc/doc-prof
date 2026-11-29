import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

test('parcours, vocabulaire illustré et calculs guidés restent éditables après relecture', async () => {
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const [catalog, generation, grammar, vocab, profiles, flat, columns, metadata] = await Promise.all([
      server.ssrLoadModule('/src/math/catalog.ts'),
      server.ssrLoadModule('/src/math/generate.ts'),
      server.ssrLoadModule('/src/grammaire/exercises/parcours.ts'),
      server.ssrLoadModule('/src/grammaire/exercises/word-vocab.ts'),
      server.ssrLoadModule('/src/components/generator/libre/profiles.ts'),
      server.ssrLoadModule('/src/components/generator/libre/flat-items.ts'),
      server.ssrLoadModule('/src/components/generator/libre/column-calculation.ts'),
      server.ssrLoadModule('/src/fiches/libre-metadata.ts'),
    ])
    assert.equal(grammar.grammarScenarios.length, 11)
    for (const scenario of grammar.grammarScenarios) {
      const { id: exerciseType, topic } = scenario.type
      const before = { ...catalog.defaultPage('grammaire'), exerciseType, topic }
      const [{ exercise: first }, , { exercise: third }] = scenario.stages
      const edits = { [first.id]: { ...first, consigne: 'Lisez ce texte.' }, [third.id]: { ...third, consigne: 'Rédigez une réponse.' } }
      const saved = JSON.parse(JSON.stringify({ ...before, grammarScenarioExercises: edits }))
      assert(metadata.validLibreMetadata([saved]), exerciseType)
      assert.equal(profiles.liveEditorProfile('grammaire', exerciseType, 'a4-portrait'), 'parcours-grammaire')
      const original = generation.buildWorksheets([before], 42)
      const reloaded = generation.buildWorksheets([saved], 42)
      assert.deepEqual(reloaded.map(({ blocks }) => blocks[0].instruction), [
        edits[first.id].consigne, original[1].blocks[0].instruction, edits[third.id].consigne, original[3].blocks[0].instruction,
      ], exerciseType)
      assert.deepEqual(reloaded[1].items, original[1].items, exerciseType)
      assert.deepEqual(reloaded[3].items, original[3].items, exerciseType)
    }
    assert.equal(vocab.wordVocabTypes().length, 17)
    for (const { id: exerciseType, topic } of vocab.wordVocabTypes()) {
      const config = { ...catalog.defaultPage('grammaire'), exerciseType, topic, count: 2 }
      const original = generation.buildPage(config, 42, 1, 42)
      const items = flat.identifyItems(original.items, 'cartes-temoin')
      const card = { ...items[0].grammarWordVocab, label: 'Mot personnalisé' }
      items[0] = { ...items[0], answer: card.label, grammarWordVocab: card, libreLocked: true }
      const saved = { ...config, grammarVocabRecall: true, libreItems: items, libreId: 'cartes-temoin' }
      assert(metadata.validLibreMetadata([saved]), exerciseType)
      const reloaded = generation.buildPage(saved, 42, 1, 42)
      assert.equal(reloaded.items[0].grammarWordVocab.label, card.label, exerciseType)
      assert.equal(reloaded.items[0].grammarWordVocab.recall, true, exerciseType)
      assert.equal(reloaded.items[0].hideItemNumber, false, exerciseType)
      if (vocab.wordVocabCandidates(exerciseType, 42, false).length <= items.length) continue
      const rerolled = flat.rerollFlatActivity(saved, 0, 0, 42, 123, new Set(), items[1].libreId)
      assert.deepEqual(rerolled.libreItems[0], items[0], exerciseType)
      assert.notEqual(rerolled.libreItems[1].grammarWordVocab.id, items[1].grammarWordVocab.id, exerciseType)
      assert.notEqual(rerolled.libreItems[1].grammarWordVocab.id, card.id, exerciseType)
    }

    for (const [exerciseType, op, a, b, correction] of [
      ['addition-retenue-guidee', '+', 28, 37, '65'],
      ['soustraction-echange-guide', '−', 605, 38, '567'],
      ['tpm-dec-add-sub', '+', 16.47, 24.6, '41,07'],
      ['tpm-mul-mixte', '×', 12.06, 3.5, '42,21'],
      ['tpm-mul-div-col', '÷', 2160, 8, '270'],
      ['tcm-cfr-ex09', '×', 124, 39, '4’836'],
    ]) {
      const base = { layout: op === '÷' ? 'division-column' : 'column', op, a, b, answer: '', libreId: 'identifiant' }
      const source = exerciseType === 'soustraction-echange-guide'
        ? { ...base, subtractionExchange: { guided: true, digits: [] } } : base
      const next = columns.updateColumnCalculation(source, exerciseType, a, b)
      assert(next.item, `${exerciseType} ${next.error}`)
      assert.equal(next.item.libreId, base.libreId)
      assert.equal(next.item.answer.replace(/['’\s]/g, ''), correction.replace(/[’]/g, ''), exerciseType)
      if (source.subtractionExchange) assert.deepEqual(next.item.subtractionExchange, { guided: true, digits: ['5', '9', '15'] })
    }
    assert(columns.updateColumnCalculation({ layout: 'column', op: '+', answer: '' }, 'addition-retenue-guidee', 12, 23).error)
  } finally {
    await server.close()
  }
})
