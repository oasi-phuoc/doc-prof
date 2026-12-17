const assert = require('node:assert/strict')
const { test } = require('node:test')
const { load, root } = require('./gattegno-loader.cjs')

process.env.VITE_FICHES_API_URL = 'https://fiches.invalid'
const { listFiches, listLibraryFiches } = load(root + '/src/fiches/api.ts')
const { buildFicheRecipe, parseFicheRecipe, parseStagedFiche, inspectFicheRecipe } = load(root + '/src/fiches/recipe.ts')
const { defaultGrammarPilot, grammarBankFor } = load(root + '/src/grammaire/curriculum/registry.ts')
const old = { domain: 'grammaire', topic: 'gram-present', exerciseType: 'gram-ex-etre-qcm-conj', count: 1, columns: 1, difficulty: 'facile' }
const current = { ...old, ...defaultGrammarPilot(old.exerciseType) }
const missing = { ...old, exerciseType: 'gram-ex-disparu' }
const recipe = page => ({ version: 1, pages: [page], seed: 12, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null })

test('Une fiche inutilisable est signalée sans remplacer ses exercices', () => {
  for (const value of [recipe(old), recipe(missing), recipe({ ...current, extraBlocks: [missing] }),
    { ...recipe(current), libreSnapshot: [{ ...current, extraBlocks: [old] }] }]) {
    assert.equal(parseFicheRecipe(value), null)
    assert.equal(parseStagedFiche({ id: '1', name: 'Test', recipe: value }), 'unavailable-grammar')
  }
  assert.equal(inspectFicheRecipe({ ...recipe(current), seed: null }), null)
  assert.ok(parseFicheRecipe(recipe(current)))
  assert.ok(parseFicheRecipe(recipe({ ...missing, domain: 'algèbre' })))
})

test('Les alias de théorie et de compréhension orale restent accessibles', () => {
  for (const [before, after] of [['gram-a5-theorie', 'gram-a5-theorie'],
    ['gram-ex-a1-co-audio', 'gram-ex-a1-co-theme'], ['gram-ex-famille-fam-co', 'gram-ex-famille-co-theme']]) {
    const page = { ...old, exerciseType: before }
    const loaded = parseFicheRecipe({ ...recipe(page), libreSnapshot: [page] })
    assert.equal(loaded.pages[0].exerciseType, after)
    assert.equal(loaded.libreSnapshot[0].exerciseType, after)
  }
})

test('Les quatre séries illustrées A2 complémentaires restent disponibles et restaurables', () => {
  const { additional } = require('../src/grammaire/curriculum/data/po-illustree-a2-nouvelles-scenes.json')
  assert.equal(additional.length, 4)
  for (const bank of additional) {
    assert.deepEqual(grammarBankFor(bank.activityId, bank.level, bank.revision), bank)
    const page = { ...old, topic: bank.topic, exerciseType: bank.activityId, grammarActivityId: bank.activityId,
      grammarLevel: bank.level, grammarPresentation: bank.presentations[0], grammarBankRevision: bank.revision,
      count: bank.units.length }
    assert.ok(parseFicheRecipe(recipe(page)))
    const saved = buildFicheRecipe(recipe(page))
    const loaded = parseFicheRecipe(JSON.parse(JSON.stringify(saved)))
    assert.deepEqual(loaded.pages[0].grammarSnapshot.questions.map(q => q.id).sort(), bank.units.map(u => u.id).sort())
  }
})

test('La bibliothèque conserve les fiches à supprimer sans les proposer au jeu', async t => {
  const fiches = [old, current, missing].map((page, index) => ({
    id: String(index), name: 'Test', domains: ['grammaire'], createdAt: '', updatedAt: '', recipe: recipe(page),
  }))
  global.window = { localStorage: { getItem: () => 'test' } }
  t.after(() => { delete global.window })
  t.mock.method(global, 'fetch', async (url, init) => {
    assert.equal(url, 'https://fiches.invalid/fiches')
    assert.equal(init.method ?? 'GET', 'GET')
    return Response.json({ fiches })
  })
  const library = await listLibraryFiches()
  assert.deepEqual(library.map(f => [f.id, Boolean(f.recipe)]), [['0', false], ['1', true], ['2', false]])
  assert.deepEqual((await listFiches()).map(f => f.id), ['1'])
})
