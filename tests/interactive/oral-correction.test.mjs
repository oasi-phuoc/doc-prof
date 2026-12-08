import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import test from 'node:test'

const { load, root } = createRequire(import.meta.url)('../../scripts/gattegno-loader.cjs')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { tcfBank } = load(root + '/src/tcf/loader.ts')
const { buildTpfFamilyTestPages } = load(root + '/src/tcf/generate.ts')
const { SCHOOL_LESSONS } = load(root + '/src/vie-scolaire/lecons.ts')
const { schoolCommunicationBank } = load(root + '/src/vie-scolaire/communication.ts')
const { societeSupportBank } = load(root + '/src/societe/communication-bank.ts')
const { santeOralActivities, santeOralBank } = load(root + '/src/sante/oral.ts')
const { grammarBankFor } = load(root + '/src/grammaire/curriculum/registry.ts')
const { oralDescription } = load(root + '/src/tcf/oral-description.ts')
const { oralInteractionsOf, isOralOnlyWorksheet, interactionCorrectionPages, interactionTurns } = load(root + '/src/tcf/interaction-lines.ts')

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
        assert.equal(sources.length, 1)
        const { exercise } = sources[0]
        assert.deepEqual(interactionTurns(exercise, true), [])
        assert.equal(oralDescription(exercise).observations[1].points.length, 3)
        continue
      }
      assert.equal(sources.length, 1, sheet.exerciseType)
      const turns = interactionTurns(sources[0].exercise, true)
      if (sources[0].exercise.type_exercice === 'trois_themes') {
        assert.deepEqual(turns, [])
        assert.equal(oralDescription(sources[0].exercise).themeQuestions.length, 3)
        continue
      }
      assert.deepEqual(new Set(turns.map(({ speaker }) => speaker)), new Set(['examinateur', 'eleve']))
      if (sheet.exerciseType === 'tpf-po-argumentation') {
        assert.deepEqual(turns.map(({ speaker }) => speaker), ['examinateur', 'eleve', 'examinateur', 'eleve', 'examinateur', 'eleve'])
      }
    }
  }
})

test('the three selected themes keep their images and get their own possible questions in CSC, CFR and TPF', () => {
  for (const [domain, typeId, difficulty, tcfBankId] of [
    ['tcf-csc', 'tcf-po', 'facile', 'tcf-a0a1-po-trois-themes'],
    ['tcf-cfr', 'tcf-po', 'moyen', 'tcf-a1a2-po-trois-themes'],
    ['tpf', 'tpf-po-trois-themes', 'moyen', 'tcf-a1a2-po-trois-themes'],
  ]) {
    for (let seed = 1; seed <= 10; seed++) {
      const [sheet] = buildWorksheets([config(domain, typeId, { difficulty, tcfBankId, tcfAudioPickMode: 'libre' })], seed)
      const [{ exercise } = {}] = oralInteractionsOf(sheet)
      assert.equal(exercise?.type_exercice, 'trois_themes', domain)
      const { themes } = exercise.support
      const description = oralDescription(exercise)
      assert.equal(themes.length, 3)
      assert.ok(themes.every(({ images }) => images.length === 4))
      assert.deepEqual(description.observations, [])
      assert.deepEqual(description.themeQuestions, themes.map(({ theme, exemples_questions }) => ({
        title: theme, questions: [...new Set(exemples_questions)].slice(0, 8),
      })))
      assert.ok(description.themeQuestions.every(({ questions }) => questions.length >= 4))
      assert.deepEqual(interactionTurns(exercise, true), [])
    }
  }
})

test('CFR example questions cover every theme and replace old templates in saved corrections', () => {
  const [bank] = tcfBank('A1-A2', 'PO', 'trois_themes')
  assert.equal(bank.support.themes.length, 15)
  for (const { theme, exemples_questions } of bank.support.themes) {
    assert.equal(new Set(exemples_questions).size, 8, theme)
    assert.ok(exemples_questions.every(question => question.endsWith(' ?')), theme)
    assert.ok(exemples_questions.every(question => !/^Quel moment préférez-vous pour|^Comment est-ce que vous organisez/u.test(question)), theme)
  }

  const examples = new Map(oralDescription(bank).themeQuestions.map(({ title, questions }) => [title, questions]))
  assert.ok(examples.get('La météo').includes('Quel temps fait-il aujourd’hui ?'))
  assert.ok(examples.get('La santé').includes('Où avez-vous mal ?'))
  assert.ok(examples.get('La famille').includes('Avez-vous des frères ou des sœurs ?'))

  const custom = 'Est-ce qu’il gèle souvent dans votre ville ?'
  const saved = { ...bank, support: { themes: [
    { theme: 'La météo', images: ['meteo.webp'], exemples_questions: ['Est-ce que vous aimez la météo ?', custom] },
    { theme: 'Au restaurant', images: ['restaurant.webp'], exemples_questions: ['Où allez-vous pour au restaurant ?'] },
  ] } }
  assert.deepEqual(oralDescription(saved).themeQuestions, [
    { title: 'La météo', questions: [examples.get('La météo')[0], custom] },
    { title: 'Au restaurant', questions: [examples.get('Au restaurant')[4]] },
  ])
  assert.equal(saved.support.themes[0].exemples_questions[0], 'Est-ce que vous aimez la météo ?')
})

test('the hospital visit gives the two speaking roles to the people in the room', () => {
  const exercise = tcfBank('A0-A1', 'PO', 'image_interaction').find(({ id }) => id === 'tcf-a0a1-po-img-visite-hopital')
  assert.equal(exercise.support.je_suis, 'la patiente hospitalisée')
  assert.equal(exercise.support.vous_etes, 'la visiteuse qui apporte les fleurs')
  const turns = interactionTurns(exercise, true)
  assert.ok(turns.some(turn => turn.speaker === 'eleve' && turn.lines.some(line => line.includes('fleurs'))))
  assert.ok(turns.some(turn => turn.speaker === 'examinateur' && turn.lines.some(line => line.includes('contente de vous voir'))))
  assert.ok(turns.every(turn => !turn.lines.some(line => /chambre 12|troisième étage/u.test(line))))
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

test('each illustrated oral bank has specific people and scenery or a description of the document', () => {
  const illustratedExercises = [
    ...tcfBank('A0-A1', 'PO', 'image_interaction'),
    ...tcfBank('A1-A2', 'PO', 'image_interaction'),
    ...SCHOOL_LESSONS.flatMap(({ id }) => schoolCommunicationBank(id, 'po').map(({ exercise }) => exercise)),
    ...Object.keys(exerciseTypeById).filter(id => id.startsWith('societe-') && id.includes('-po'))
      .flatMap(id => societeSupportBank(id).map(({ exercise }) => exercise)),
    ...santeOralActivities.flatMap(({ id }) => santeOralBank(`sante-${id}`) ?? []),
  ].filter(exercise => exercise.type_exercice === 'image_interaction' ||
    (exercise.type_exercice === 'dialogue' && exercise.support.images?.length))
  for (const exercise of new Map(illustratedExercises.map(exercise => [exercise.id, exercise])).values()) {
    const { images, observations } = oralDescription(exercise)
    assert.ok(observations.length >= 2, exercise.id)
    for (const { answer, steps } of observations) {
      const content = steps?.length ? steps : [answer]
      assert.ok(content.every(line => line && !/^(?:Nommez|Décrivez le lieu|Regardez cette image|Dites ce que vous voyez)/.test(line)), exercise.id)
    }
    if (images.length > 1 && observations.length === 5) assert.equal(observations[2].steps?.length, images.length, exercise.id)
  }
})

test('the sports shop describes the visible details and keeps the sequence after an image replacement', () => {
  const exercise = tcfBank('A0-A1', 'PO', 'image_interaction').find(({ id }) => id === 'delf-a1v-po-009')
  const { images, observations, vocabulary } = oralDescription(exercise)
  assert.match(observations[2].steps[2], /attache ses lacets.*short noir/)
  assert.match(observations[3].answer, /roux.*survêtement vert.*chauve.*barbe.*moustache/)
  assert.match(observations[4].answer, /banc.*étagères.*cintres/)
  assert.ok(vocabulary.includes('un terminal de paiement'))
  const replacement = oralDescription(exercise, { [images[0]]: '/image-modifiee.webp' })
  assert.doesNotMatch(replacement.observations[3].answer, /survêtement vert/)
  assert.doesNotMatch(replacement.observations[4].answer, /cintres/)
  assert.equal(replacement.observations[2].steps.length, 4)
  assert.equal(replacement.observations[2].steps[2], observations[2].steps[2])
})

test('native grammar oral tasks retain their original answer and get a description of the actual support', () => {
  for (const [type, presentation] of [['gram-ex-a1-po-images', 'open-oral'], ['gram-ex-futur-proche-curriculum-s', 'scenario-set']]) {
    const bank = grammarBankFor(type, 'A1')
    const unit = bank.units[0]
    const [sheet] = buildWorksheets([config('grammaire', type, {
      grammarLevel: 'A1', grammarActivityId: type, grammarPresentation: presentation,
      grammarBankRevision: bank.revision, grammarSupportId: unit.id,
    })], 42)
    const [{ exercise }] = oralInteractionsOf(sheet)
    assert.equal(exercise.id, unit.id)
    assert.equal(isOralOnlyWorksheet(sheet), false)
    assert.equal(sheet.items[0].answer, unit.answers[0])
    const { images, observations } = oralDescription(exercise)
    assert.deepEqual(images, unit.imageSupports?.map(({ src }) => src) ?? [])
    assert.ok(observations.every(({ answer }) => answer))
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
