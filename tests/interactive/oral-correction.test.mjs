import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { tcfBank } = load(root + '/src/tcf/loader.ts')
const { buildTpfFamilyTestPages } = load(root + '/src/tcf/generate.ts')
const { oralDescription } = load(root + '/src/tcf/oral-description.ts')
const { oralInteractionsOf, interactionCorrectionPages, interactionTurns } = load(root + '/src/tcf/interaction-lines.ts')

const config = (domain, exerciseType, extra = {}) => ({
  domain, exerciseType, topic: exerciseTypeById[exerciseType].topic, count: 1, columns: 1, difficulty: 'facile', ...extra,
})

test('oral corrections reuse the exercise in each subject and retain all turns across the two roles', () => {
  const sheets = buildWorksheets([
    config('tcf-csc', 'tcf-po', { tcfBankId: 'tcf-a0a1-po-img-au-marche', tcfAudioPickMode: 'libre' }),
    config('tcf-cfr', 'tcf-po', { tcfBankId: 'tcf-a1a2-po-img-marche', tcfAudioPickMode: 'libre', difficulty: 'moyen' }),
    config('grammaire', 'gram-ex-modaux-communication-po-sequence'),
    config('société', 'societe-voisins-po'),
    config('vie-scolaire', 'vie-scolaire-reglement-po'),
    config('santé', 'sante-corps-po-illustree-a1'),
    config('tcf-b1', 'tcf-po', { difficulty: 'difficile' }),
  ], 42)
  assert.equal(sheets.length, 7)
  for (const sheet of sheets) {
    const sources = oralInteractionsOf(sheet)
    assert.equal(sources.length, 1, sheet.domain)
    const { exercise } = sources[0]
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

test('every TPF task with two speakers uses the oral correction and argumentation answers each prompt', () => {
  for (const seed of [1, 42, 923]) {
    const configs = buildTpfFamilyTestPages('tpf', seed).filter(({ topic }) => topic === 'tcf-po')
    const sheets = buildWorksheets(configs, seed)
    for (const sheet of sheets) {
      const sources = oralInteractionsOf(sheet)
      if (sheet.exerciseType === 'tpf-po-lecture') {
        assert.equal(sources.length, 0)
        continue
      }
      assert.equal(sources.length, 1, sheet.exerciseType)
      const turns = interactionTurns(sources[0].exercise, true)
      assert.deepEqual(new Set(turns.map(({ speaker }) => speaker)), new Set(['examinateur', 'eleve']))
      if (sheet.exerciseType === 'tpf-po-argumentation') {
        assert.deepEqual(turns.map(({ speaker }) => speaker), ['examinateur', 'eleve', 'examinateur', 'eleve', 'examinateur', 'eleve'])
      }
    }
  }
})

test('the three selected themes keep their actual images and their order in CSC, CFR and TPF', () => {
  for (const [domain, typeId, difficulty, tcfBankId] of [
    ['tcf-csc', 'tcf-po', 'facile', 'tcf-a0a1-po-trois-themes'],
    ['tcf-cfr', 'tcf-po', 'moyen', 'tcf-a1a2-po-trois-themes'],
    ['tpf', 'tpf-po-trois-themes', 'moyen', 'tcf-a1a2-po-trois-themes'],
  ]) {
    for (let seed = 1; seed <= 10; seed++) {
      const [sheet] = buildWorksheets([config(domain, typeId, { difficulty, tcfBankId, tcfAudioPickMode: 'libre' })], seed)
      const [{ exercise } = {}] = oralInteractionsOf(sheet)
      assert.equal(exercise?.type_exercice, 'trois_themes', domain)
      const expected = exercise.support.themes.map(({ theme, images }) => ({ title: theme, images }))
      const description = oralDescription(exercise)
      assert.equal(expected.length, 3)
      assert.ok(expected.every(({ images }) => images.length === 4))
      assert.deepEqual(description.themes, expected)
      const turns = interactionTurns(exercise, true)
      assert.deepEqual(turns.map(({ topic }) => topic), expected.flatMap(({ title }) => Array(4).fill(title)))
      assert.deepEqual(turns.map(({ speaker }) => speaker), Array.from({ length: 12 }, (_, index) => index % 2 ? 'examinateur' : 'eleve'))
    }
  }
})

test('the B1 mock oral interviews give a model answer for each listed question', () => {
  const interviews = tcfBank('A2-B1', 'PO', 'entretien').filter(({ id }) => id.startsWith('tcf-abc-b1-po-blanc-'))
  assert.equal(interviews.length, 3)
  for (const exercise of interviews) {
    assert.deepEqual(exercise.support.echanges.map(({ question }) => question), exercise.support.questions)
    assert.ok(exercise.support.echanges.every(({ reponse }) => reponse.trim()))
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
  assert.deepEqual(sheets.flatMap((sheet) => oralInteractionsOf(sheet).map(({ exercise }) => exercise.id)), [first.tcfBankId, other.tcfBankId])
})

test('a source reused across pages gets a separate correction for each placement', () => {
  const cfr = config('tcf-cfr', 'tcf-po', { difficulty: 'moyen', tcfBankId: 'tcf-a1a2-po-trois-themes', tcfAudioPickMode: 'libre' })
  const tpf = config('tpf', 'tpf-po-trois-themes', { difficulty: 'moyen' })
  const sources = buildWorksheets([cfr, tpf, tpf], 42).flatMap(oralInteractionsOf)
  assert.equal(sources.length, 3)
  assert.equal(new Set(sources.map(({ exercise }) => exercise.id)).size, 1)
  assert.equal(new Set(sources.map(({ key }) => key)).size, 3)
})
