import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { typesForTopic, defaultPage } = load(root + '/src/math/catalog.ts')
const { SCHOOL_LESSONS } = load(root + '/src/vie-scolaire/lecons.ts')
const { vieScolaireAudiosForType } = load(root + '/src/vie-scolaire/listening.ts')
const { schoolCommunicationBank } = load(root + '/src/vie-scolaire/communication.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { ceArtFor } = load(root + '/src/tcf/ce-art.ts')
const { tcfExerciseById } = load(root + '/src/tcf/loader.ts')
const { validateTcfExercise } = load(root + '/src/tcf/validate.ts')
const original = require('../../src/vie-scolaire/audios.json')
const imported = require('../../src/vie-scolaire/reused-audios.json')
const references = require('../../src/vie-scolaire/banks/references.json')

test('la liste des types se termine par CO, CE, PE et PO et chaque piste référencée est utilisable', () => {
  for (const { id } of SCHOOL_LESSONS) {
    const topic = `vie-scolaire-${id}`
    assert.deepEqual(typesForTopic(topic).slice(-4).map((type) => type.id), ['co', 'ce', 'pe', 'po'].map((kind) => `${topic}-${kind}`))
    const tracks = vieScolaireAudiosForType(`${topic}-co`)
    assert.equal(tracks.length, original[id].length + imported[id].length, topic)
    assert.equal(new Set(tracks.map(({ id }) => id)).size, tracks.length, topic)
    assert.deepEqual(tracks.slice(0, original[id].length).map(({ id, exercise }) => [id, exercise.support.audio]),
      original[id].map(({ id, src }) => [id, src]), topic)
    for (const { exercise } of tracks) assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
  }
})

test('un extrait sélectionné conserve ses propres questions, sa transcription et son audio', () => {
  const topic = 'vie-scolaire-lieux'
  const exerciseType = `${topic}-co`
  const config = { ...defaultPage('vie-scolaire'), topic, exerciseType, grammarCoAudioId: 'tcf-a1-tpa-co-4-piste-3' }
  const source = tcfExerciseById('tcf-a1-tpa-co-4')
  const expected = source.questions.filter(({ audio }) => audio === 3).map(({ enonce }) => enonce)
  for (const a5 of [false, true]) {
    const items = buildWorksheets([config], 42, 1, { a5 }).flatMap(({ items }) => items)
    const frames = items.filter(({ tcf }) => tcf?.kind === 'audio_cadre').map(({ tcf }) => tcf)
    assert.deepEqual(frames.flatMap(({ questions }) => questions.map(({ enonce }) => enonce)), expected)
    assert(frames.every(({ audioSrc }) => audioSrc === source.support.audios[2]))
    const support = items.find(({ tcf }) => tcf?.kind === 'support').tcf.exercise.support
    assert.equal(support.transcription, source.support.transcription[2])
  }
  const cards = buildWorksheets([{ ...config, grammarCoFormat: 'true-false' }], 42).flatMap(({ items }) => items)
  const quiz = cards.find(({ grammarCoTrueFalse }) => grammarCoTrueFalse?.length)
  assert.equal(quiz.tcf.audioSrc, source.support.audios[2])
  assert(quiz.grammarCoTrueFalse.every(({ evidence }) => evidence.length))
})

test('les 19 thèmes proposent 25 CE et 25 PE originaux, avec les lectures reprises en complément', () => {
  for (const { id } of SCHOOL_LESSONS) {
    const readings = schoolCommunicationBank(id, 'ce')
    const writings = schoolCommunicationBank(id, 'pe')
    assert.equal(readings.length, 25 + references[id].ce.length, id)
    assert.equal(writings.length, 25, id)
    assert.equal(new Set(readings.slice(0, 25).map(({ exercise }) => exercise.support.texte)).size, 25, id)
    assert.equal(new Set(writings.map(({ exercise }) => exercise.support.consigne)).size, 25, id)
    for (const { exercise } of [...readings, ...writings]) {
      assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
      if (exercise.competence === 'CE') assert(ceArtFor(exercise)?.src, exercise.id)
    }
  }
})

test('la lecture choisie conserve le document et les questions dans les deux formats', () => {
  const topic = 'vie-scolaire-reglement'
  const { exercise } = schoolCommunicationBank(topic, 'ce')[2]
  const config = { ...defaultPage('vie-scolaire'), topic, exerciseType: `${topic}-ce`, schoolSupportId: exercise.id }
  for (const tcfCeFormat of ['texte', 'image']) {
    const items = buildWorksheets([{ ...config, tcfCeFormat }], 42).flatMap(({ items }) => items)
    const document = items.find(({ tcf }) => tcf?.kind === 'support')?.tcf
    assert.equal(document.exercise.id, exercise.id)
    assert.equal(document.ceFormat, tcfCeFormat)
    assert.deepEqual(items.filter(({ tcf }) => tcf && 'enonce' in tcf).map(({ tcf }) => tcf.enonce),
      exercise.questions.map(({ enonce }) => enonce))
  }
})

test('les PO illustrées proposent quatre scènes en A1 et une scène en A2', () => {
  for (const { id, level } of SCHOOL_LESSONS) {
    for (const { exercise } of schoolCommunicationBank(id, 'po')) {
      assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
      if (exercise.type_exercice === 'image_interaction') {
        assert.equal(new Set(exercise.support.images).size, level === 'A1' ? 4 : 1, exercise.id)
      }
    }
  }
})

test('les scénarios originaux donnent une tâche orale et un modèle de dialogue', () => {
  for (const id of ['reglement', 'devoirs']) {
    const topic = `vie-scolaire-${id}`
    const { exercise } = schoolCommunicationBank(topic, 'po')[0]
    assert.equal(exercise.type_exercice, 'image_interaction')
    const config = { ...defaultPage('vie-scolaire'), topic, exerciseType: `${topic}-po`, schoolSupportId: exercise.id }
    const pages = buildWorksheets([config], 42)
    assert(pages.some(({ blocks }) => blocks.some(({ instruction }) => instruction.includes(exercise.support.vous_voulez))))
    assert.equal(exercise.support.repliques.length, 2)
  }
})
