import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { typesForTopic, defaultPage } = load(root + '/src/math/catalog.ts')
const { SCHOOL_LESSONS } = load(root + '/src/vie-scolaire/lecons.ts')
const { vieScolaireAudiosForType } = load(root + '/src/vie-scolaire/listening.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { tcfExerciseById } = load(root + '/src/tcf/loader.ts')
const { validateTcfExercise } = load(root + '/src/tcf/validate.ts')
const original = require('../../src/vie-scolaire/audios.json')
const imported = require('../../src/vie-scolaire/reused-audios.json')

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
