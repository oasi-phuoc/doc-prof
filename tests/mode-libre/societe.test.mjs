import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { stat } from 'node:fs/promises'
import { test } from 'node:test'

const require = createRequire(import.meta.url)
const { load } = require('../../scripts/gattegno-loader.cjs')
const { SOCIETE_EXERCISE_TYPES } = load('./src/societe/catalog.ts')
const { SOCIETE_UNITS } = load('./src/societe/parcours/index.ts')
const { societeSupportBank } = load('./src/societe/communication-bank.ts')
const { societeExerciseForType } = load('./src/societe/generate.ts')
const { liveEditorProfile } = load('./src/components/generator/libre/profiles.ts')
const { defaultPage } = load('./src/math/catalog.ts')
const { buildWorksheets } = load('./src/math/generate.ts')
const { tcfExerciseById } = load('./src/tcf/loader.ts')
const { validateTcfExercise } = load('./src/tcf/validate.ts')
const { ceArtFor } = load('./src/tcf/ce-art.ts')

test('les fiches de Société gardent leur type, leur support et les données Libre à la génération', () => {
  let communicationCount = 0
  for (const { id, topic } of SOCIETE_EXERCISE_TYPES) {
    const config = { ...defaultPage('société'), exerciseType: id, topic }
    const before = buildWorksheets([config], 42)
    assert(before.length > 0 && before.some((page) => page.items.length > 0), id)
    assert(before.every((page) => page.blocks[0].exerciseType === id), id)
    const source = societeExerciseForType(id)
    if (!source) continue
    communicationCount += 1
    assert.equal(liveEditorProfile('société', id, 'a4-portrait'), 'activite-societe', id)
    const recipe = JSON.parse(JSON.stringify({ ...config, tcfExercise: { ...source, consigne: 'Consigne adaptée' } }))
    const after = buildWorksheets([recipe], 42)
    assert.equal(after[0].instruction, 'Consigne adaptée', id)
    assert.equal(after.length, before.length, id)
    assert(after.flatMap((page) => page.items).every((item) => item.tcfExerciseId === id), id)
  }
  assert.equal(communicationCount, 60)
  const exerciseType = 'societe-voisins-po'
  const tcfExercise = {
    ...societeExerciseForType(exerciseType), type_exercice: 'dialogue',
    support: { situation: 'Mon dialogue sauvegardé', repliques: [{ locuteur: 'eleve', texte: 'Une ancienne réponse.' }] },
  }
  const legacy = buildWorksheets([{ ...defaultPage('société'), exerciseType, topic: 'societe-voisins', tcfExercise }], 42)
  assert(legacy[0].items.some(({ tcf }) => tcf?.kind === 'dialogue' && tcf.situation === 'Mon dialogue sauvegardé'))
})

test('les 15 thèmes ont plusieurs supports valides dont les documents et les scènes sont disponibles', async () => {
  const totals = { ce: 0, co: 0, pe: 0, po: 0 }
  const banks = new Set()
  const formats = new Set()
  const genres = new Set()
  for (const { id, niveau } of SOCIETE_UNITS) {
    for (const kind of ['co', 'ce', 'pe', 'po']) {
      const topic = `societe-${id}`
      const exerciseType = `${topic}-${kind}`
      const entries = societeSupportBank(exerciseType)
      assert(entries.length >= (kind === 'ce' || kind === 'pe' ? 3 : 2), exerciseType)
      totals[kind] += entries.length
      assert.equal(new Set(entries.map(({ exercise }) => exercise.id)).size, entries.length, exerciseType)
      for (const { exercise, bank, statements } of entries) {
        assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
        formats.add(exercise.type_exercice)
        if (bank) banks.add(bank)
        if (exercise.type_exercice === 'complet' && !bank && exercise.id !== exerciseType) {
          assert((await stat(new URL('../../public' + exercise.support.audio, import.meta.url))).size > 1000)
          assert(statements.every(({ evidence }) => exercise.support.transcription.includes(evidence)), exercise.id)
        }
        if (kind === 'po' && niveau !== 'B1') {
          assert.equal(exercise.type_exercice, 'image_interaction', exercise.id)
          assert.equal(new Set(exercise.support.images).size, niveau === 'A1' ? 4 : 1, exercise.id)
          for (const uri of exercise.support.images) {
            assert((await stat(new URL('../../public' + uri, import.meta.url))).size > 1000, uri)
          }
        }
        if (kind === 'ce') {
          const art = ceArtFor(exercise)
          assert(art, exercise.id)
          genres.add(art.genre)
          assert((await stat(new URL('../../public' + art.src, import.meta.url))).size > 1000)
          assert.equal(ceArtFor({ ...exercise, support: { ...exercise.support, texte: 'Texte modifié' } }), undefined)
        }
        const config = { ...defaultPage('société'), topic, exerciseType, societeSupportId: exercise.id }
        const recipe = JSON.parse(JSON.stringify(config))
        const items = buildWorksheets([recipe], 42).flatMap(({ items }) => items)
        assert(items.length > 0 && items.every(({ tcfExerciseId }) => tcfExerciseId === exercise.id), exercise.id)
      }
    }
  }
  assert(totals.ce >= 25 && totals.pe >= 25 && totals.po >= 25)
  assert.deepEqual([...banks].sort(), ['grammaire', 'tcf'])
  assert.deepEqual([...genres].sort(), ['affiche', 'annonce', 'email', 'lettre', 'panneau', 'publicite', 'whatsapp'])
  for (const format of ['sms', 'email', 'annonce', 'formulaire', 'sms_reponse', 'email_reponse', 'dialogue', 'entretien', 'image_interaction']) {
    assert(formats.has(format), format)
  }
})

test('une seule piste TCF conserve sa transcription et ses questions dans chaque format', () => {
  const exerciseType = 'societe-langues-co'
  const selected = societeSupportBank(exerciseType).find(({ bank }) => bank === 'tcf').exercise
  const source = tcfExerciseById('tcf-ssx-a2-conversation-22-co-4')
  const expected = source.questions.filter(({ audio }) => audio === 4).map(({ enonce }) => enonce)
  const page = { ...defaultPage('société'), exerciseType, topic: 'societe-langues', societeSupportId: selected.id }
  for (const a5 of [false, true]) {
    const items = buildWorksheets([page], 42, 1, { a5 }).flatMap(({ items }) => items)
    const frames = items.filter(({ tcf }) => tcf?.kind === 'audio_cadre').map(({ tcf }) => tcf)
    assert.deepEqual(frames.flatMap(({ questions }) => questions.map(({ enonce }) => enonce)), expected)
    assert(frames.every(({ audioSrc }) => audioSrc === source.support.audios[3]))
    const rendered = items.find(({ tcf }) => tcf?.kind === 'support').tcf.exercise
    assert.equal(rendered.support.transcription, source.support.transcription[3])
  }
  const trueFalse = buildWorksheets([{ ...page, grammarCoFormat: 'true-false' }], 42).flatMap(({ items }) => items)
  assert(trueFalse.some(({ grammarCoTrueFalse }) => grammarCoTrueFalse?.length))
  const twoActivities = buildWorksheets([{ ...page,
    extraBlocks: [{ exerciseType, topic: page.topic, difficulty: page.difficulty, count: 1, columns: 1 }],
  }], 42).flatMap(({ blocks }) => blocks)
  assert(twoActivities.some(({ items }) => items.some(({ tcfExerciseId }) => tcfExerciseId === selected.id)))
  assert(twoActivities.some(({ items }) => items.some(({ tcfExerciseId }) => tcfExerciseId === exerciseType)))
})

for (const [topic, label, oralLevel, imageCount] of [
  ['voisins', 'La Suisse et ses voisins', 'A0-A1', 4],
  ['cantons', 'Cantons et villes', 'A0-A1', 4],
  ['paysages', 'Les paysages suisses', 'A0-A1', 4],
  ['histoire', 'Quelques repères d’histoire', 'A1-A2', 1],
  ['commune', 'À la commune', 'A1-A2', 1],
  ['transports', 'Se déplacer', 'A1-A2', 1],
  ['logement', 'Le logement et le voisinage', 'A1-A2', 1],
  ['formation', 'École et formation', 'A1-A2', 1],
]) {
  test(`${label} propose 25 supports distincts en CE, PE et PO`, () => {
    const selectors = {
      ce: ({ support }) => support.texte,
      pe: ({ support, consigne }) => support.consigne ?? support.situation ?? consigne,
      po: ({ support }) => support.images[0],
    }
    for (const [skill, key] of Object.entries(selectors)) {
      const bank = societeSupportBank(`societe-${topic}-${skill}`)
      const exercises = bank.map(({ exercise }) => exercise)
      assert.equal(exercises.length, 25, skill)
      assert(exercises.every(exercise => typeof key(exercise) === 'string' && key(exercise).trim()), skill)
      assert.equal(new Set(exercises.map(exercise => key(exercise).trim())).size, 25, skill)
      assert.equal(new Set(exercises.map(exercise => exercise.scene)).size, 25, skill)
      if (skill === 'po') {
        assert(exercises.every(({ niveau, support }) => niveau === oralLevel && support.images.length === imageCount))
        assert.equal(new Set(exercises.flatMap(({ support }) => support.images)).size, 25 * imageCount)
        assert.equal(new Set(exercises.map(({ support }) => support.vous_voulez)).size, 25)
      }
    }
  })
}

for (const [topic, label, listeningCount, illustratedCount, sourceIds] of [
  ['societe-assurance-maladie', 'La caisse maladie', 3, 7, ['tcf-ss-a2-s50-co-3']],
  ['societe-participer', 'Voter et participer', 6, 8, ['tcf-delf-actif-b1-038-01-01', 'tcf-delf-actif-b1-041-01-01']],
  ['societe-trois-piliers', 'Les trois piliers', 4, 9, []],
  ['societe-pouvoirs', 'Les niveaux et les pouvoirs', 4, 9, []],
  ['societe-salaire', 'Travailler et lire sa fiche de salaire', 5, 9, []],
]) test(`${label} propose 25 supports distincts en CE, PE et PO et des pistes CO`, async () => {
  const selectors = {
    ce: ({ support }) => support.texte,
    pe: ({ support, consigne }) => support.consigne ?? consigne,
    po: ({ support, consigne }) => support.situation ?? consigne,
  }
  for (const [skill, key] of Object.entries(selectors)) {
    const exercises = societeSupportBank(`${topic}-${skill}`).map(({ exercise }) => exercise)
    assert.equal(exercises.length, 25, skill)
    assert(exercises.every(exercise => exercise.niveau === 'A2-B1' && key(exercise)?.trim()), skill)
    assert.equal(new Set(exercises.map(key)).size, 25, skill)
    assert.equal(new Set(exercises.map(({ scene }) => scene)).size, 25, skill)
    if (skill === 'po') {
      const illustrated = exercises.filter(({ support }) => support.images?.length)
      assert.equal(illustrated.length, illustratedCount)
      assert.equal(new Set(illustrated.map(({ support }) => support.images[0])).size, illustratedCount)
      for (const { support } of illustrated) {
        assert.equal(support.images.length, 1)
        assert((await stat(new URL('../../public' + support.images[0], import.meta.url))).size > 1000)
      }
    }
  }
  const bank = societeSupportBank(`${topic}-co`)
  assert.equal(bank.length, listeningCount)
  for (const sourceId of sourceIds) {
    const source = tcfExerciseById(sourceId)
    const { exercise } = bank.find(({ exercise, bank }) => bank === 'tcf' && exercise.id === `${topic}-co-${sourceId}`)
    assert.equal(exercise.support.audio, source.support.audio)
    assert.deepEqual(exercise.support.transcription, source.support.transcription)
    assert.deepEqual(exercise.questions.map(question => question.enonce), source.questions.map(question => question.enonce))
    assert((await stat(new URL('../../public' + exercise.support.audio, import.meta.url))).size > 1000)
  }
})

for (const [topicId, label, samples] of [
  ['voisins', 'La Suisse et ses voisins', [
    ['rheinfelden-a-pied', 'Bonjour. Nous sommes à Rheinfelden', 'Dans quel pays est le groupe au départ ?'],
    ['correspondance-schaan', 'Salut. Nous partons de Buchs', 'De quelle ville part le groupe ?'],
  ]],
  ['cantons', 'Cantons et villes', [
    ['train-ne-vaud', 'Bonjour. Notre train part de Neuchâtel', 'D’où part le train ?'],
    ['cartes-tessin-grisons', 'Prenez les deux cartes sur la table.', 'Quel sigle est sur la carte des Grisons ?'],
  ]],
  ['paysages', 'Les paysages suisses', [
    ['plaine-broye', 'Bonjour à tous. Aujourd’hui, nous marchons dans la plaine de la Broye', 'Dans quelle région a lieu la sortie ?'],
  ]],
  ['trois-piliers', 'Les trois piliers', [
    ['transfert-reception', 'Bonjour, ici la caisse de pension', 'Qu’a reçu la nouvelle caisse lundi ?'],
    ['attestation-privee', 'Bonjour Madame.', 'Quel document la personne cherche-t-elle ?'],
  ]],
  ['pouvoirs', 'Les niveaux et les pouvoirs', [
    ['visite-deux-chambres', 'Bonjour et bienvenue.', 'Par quelle chambre commence la visite ?'],
    ['orientation-greffe', 'Bonjour Madame, vous avez appelé le greffe', 'Quelle entrée est accessible sans marche ?'],
  ]],
  ['salaire', 'Travailler et lire sa fiche de salaire', [
    ['horaire-apres-cloture', 'Bonjour, ici le service du temps de travail.', 'À quelle date a eu lieu la permanence ?'],
    ['net-frais-virement', 'Bonjour Madame.', 'Quel montant est indiqué comme salaire net ?'],
  ]],
]) test(`${label} recharge l’audio, la transcription et les questions de la piste sélectionnée`, () => {
  const topic = `societe-${topicId}`
  const exerciseType = `${topic}-co`
  for (const [id, opening, firstQuestion] of samples) {
    const societeSupportId = `${exerciseType}-${id}`
    const page = { ...defaultPage('société'), exerciseType, topic, societeSupportId }
    const items = buildWorksheets([page], 42).flatMap(({ items }) => items)
    const audio = items.find(({ tcf }) => tcf?.kind === 'audio_cadre').tcf
    assert.equal(audio.audioSrc, `/lib/audio/societe/${topicId}-${id}.mp3`)
    assert.equal(audio.questions[0].enonce, firstQuestion)
    const exercise = items.find(({ tcf }) => tcf?.kind === 'support').tcf.exercise
    assert(exercise.support.transcription.startsWith(opening))
  }
})
