import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { tcfBank } = load(root + '/src/tcf/loader.ts')
const { oralDescription } = load(root + '/src/tcf/oral-description.ts')
const { oralInteractionsOf, interactionCorrectionPages, interactionTurns } = load(root + '/src/tcf/interaction-lines.ts')

const config = (domain, exerciseType, extra = {}) => ({
  domain, exerciseType, topic: exerciseTypeById[exerciseType].topic, count: 1, columns: 1, difficulty: 'facile', ...extra,
})

test('oral corrections reuse the exercise in each subject and retain all turns across the two roles', () => {
  const sheets = buildWorksheets([
    config('tcf-csc', 'tcf-po', { tcfBankId: 'tcf-a0a1-po-img-au-marche', tcfAudioPickMode: 'libre' }),
    config('grammaire', 'gram-ex-modaux-communication-po-sequence'),
    config('société', 'societe-voisins-po'),
    config('vie-scolaire', 'vie-scolaire-reglement-po'),
    config('santé', 'sante-corps-po-illustree-a1'),
    config('tcf-b1', 'tcf-po', { difficulty: 'difficile' }),
  ], 42)
  assert.equal(sheets.length, 6)
  for (const sheet of sheets) {
    const sources = oralInteractionsOf(sheet)
    assert.equal(sources.length, 1, sheet.domain)
    const exercise = sources[0]
    const { images, observations } = oralDescription(exercise)
    assert.equal(observations.length, images.length > 0 ? 5 : 3, exercise.id)
    const turns = interactionTurns(exercise, true)
    for (const speaker of ['examinateur', 'eleve']) {
      const role = interactionCorrectionPages(exercise, speaker, true, 1.5).flat()
      assert.ok(role.length, exercise.id)
      assert.deepEqual(role, turns.filter((turn) => turn.speaker === speaker), exercise.id)
    }
  }
})

test('every four-image CSC story has one action per image, in the order of the source', () => {
  const bank = tcfBank('A0-A1', 'PO', 'image_interaction')
  for (const exercise of bank) {
    const { images, observations } = oralDescription(exercise)
    assert.deepEqual(images, exercise.support.images)
    assert.equal(observations[2].steps.length, images.length, exercise.id)
  }
})

test('two oral scenarios on one worksheet are available as separate correction sources', () => {
  const other = config('tcf-csc', 'tcf-po', { tcfBankId: 'tcf-a0a1-po-img-au-marche', tcfAudioPickMode: 'libre' })
  const first = config('tcf-csc', 'tcf-po', { tcfBankId: 'tcf-a0a1-po-img-a-l-ecole', tcfAudioPickMode: 'libre', extraBlocks: [other] })
  const sheets = buildWorksheets([first], 42)
  assert.deepEqual(sheets.flatMap((sheet) => oralInteractionsOf(sheet).map(({ id }) => id)), [first.tcfBankId, other.tcfBankId])
})
