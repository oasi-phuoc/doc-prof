import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { tcfBank, tcfExerciseById } = load(root + '/src/tcf/loader.ts')
const { cfrMatchingFor } = load(root + '/src/tcf/cfr-ce-documents.ts')
const prepared = load(root + '/src/tcf/content/ce-cfr-associations.json')

const domain = 'tcf-cfr'
const pageFor = (id, extra = {}) => ({
  domain, topic: 'tcf-ce', exerciseType: 'tcf-ce-ex-1', difficulty: 'moyen', count: 6, columns: 1,
  tcfBankId: id, tcfAudioPickMode: 'libre', ...extra,
})

test('each CFR matching activity has six numbered documents, eight people and one answer per document', () => {
  const base = tcfBank('A1-A2', 'CE')
  const exercises = tcfBank('A1-A2', 'CE', undefined, domain)
  const activeIds = new Set(exercises.map(({ id }) => id))
  for (const { ids: [primary, ...aliases] } of prepared) {
    assert.ok(activeIds.has(primary), primary)
    const matching = cfrMatchingFor(tcfExerciseById(primary, domain))
    for (const alias of aliases) {
      assert.ok(base.some(({ id }) => id === alias) && !activeIds.has(alias), alias)
      assert.deepEqual(cfrMatchingFor(tcfExerciseById(alias, domain)), matching)
    }
  }
  const associations = exercises.filter(exercise => cfrMatchingFor(exercise))
  for (const exercise of associations) {
    const { documents, profiles, answers } = cfrMatchingFor(exercise)
    assert.deepEqual(documents.cards.map(({ number }) => number), [1, 2, 3, 4, 5, 6], exercise.id)
    assert.equal(new Set(documents.cards.map(({ text }) => text)).size, 6, exercise.id)
    assert.equal(profiles.map(({ letter }) => letter).join(''), 'ABCDEFGH', exercise.id)
    assert.deepEqual(Object.values(answers).sort(), [1, 2, 3, 4, 5, 6], exercise.id)
    const [sheet] = buildWorksheets([pageFor(exercise.id)], 42)
    assert.equal(sheet.blocks[0].instruction, 'Lisez les documents.', exercise.id)
    assert.deepEqual(sheet.items.map(({ tcf, points }) => [tcf.kind, tcf.exercise.questions.length, points]),
      [['support', 0, 6]], exercise.id)
  }
  assert.equal(associations.length, prepared.length + 6)
})

test('saved CFR menus replace frozen questions and count once when split across two A5 pages', () => {
  const config = pageFor('tcf-a2p-s2-ce-1', { worksheetPaper: 'a5', libreItems: [{ layout: 'text', prompt: 'Ancienne question' }] })
  const sheets = buildWorksheets([config], 42)
  const items = sheets.flatMap(sheet => sheet.items)
  assert.deepEqual(items.map(({ tcf, points }) => [tcf.ceCfrMatchingPart, points]), [['documents', 6], ['table', 0]])
  assert.equal(sheets[1].blocks[0].instruction, '')
})
