import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { tcfBankAllLevels } = load(root + '/src/tcf/loader.ts')
const { tcfScenarioAudioEntries, applyAssociationDialogueSlot } = load(root + '/src/tcf/audio-bank.ts')
const { associationThemedDecoyImages } = load(root + '/src/tcf/association-image-themes.ts')
const { drawAssociationCompose } = load(root + '/src/tcf/draw-series.ts')
const { createRng } = load(root + '/src/math/rng.ts')

const entries = tcfScenarioAudioEntries(tcfBankAllLevels('CO'))
const byAudio = new Map(entries.map((entry) => [entry.audio, entry]))
const source = (audio) => ({ audio, ...byAudio.get(audio).scenarioScene })
const originalExercise = () => drawAssociationCompose('A0-A1', createRng(42))
const decoys = (exercise) => exercise.situations.filter(({ dialogue }) => dialogue == null)

function candidates(exercise, index) {
  const retained = exercise.support.audios.filter((_, position) => position !== index).map(source)
  return entries.filter((entry) => !exercise.support.audios.includes(entry.audio) &&
    !retained.some(({ sceneKey }) => sceneKey === entry.scenarioScene.sceneKey))
}

test('un dialogue illustré remplace uniquement sa piste et les leurres devenus incompatibles', () => {
  const original = originalExercise()
  assert(original)
  const originalDecoys = decoys(original)
  const options = candidates(original, 0).map((entry) => ({
    entry, compatible: associationThemedDecoyImages([source(entry.audio), ...original.support.audios.slice(1).map(source)]),
  }))
  const choice = options.find(({ compatible }) => compatible.length >= originalDecoys.length &&
    originalDecoys.some(({ image }) => compatible.includes(image)) &&
    originalDecoys.some(({ image }) => !compatible.includes(image)))
  assert(choice, 'La banque doit fournir un témoin qui garde un seul leurre')
  const next = applyAssociationDialogueSlot(original, choice.entry, 0)
  assert.notEqual(next, original)
  assert.deepEqual(next.support.audios, [choice.entry.audio, ...original.support.audios.slice(1)])
  assert.deepEqual(next.support.transcription, [choice.entry.scenarioScene.transcription, ...original.support.transcription.slice(1)])
  assert.deepEqual(next.situations.map(({ id, dialogue }) => [id, dialogue]), original.situations.map(({ id, dialogue }) => [id, dialogue]))
  assert.deepEqual(next.situations.filter(({ dialogue }) => dialogue > 1), original.situations.filter(({ dialogue }) => dialogue > 1))
  assert.equal(next.situations.find(({ dialogue }) => dialogue === 1).image, choice.entry.scenarioScene.image)
  assert.equal(new Set(next.situations.map(({ image }) => image)).size, next.situations.length)
  for (const decoy of decoys(next)) assert(choice.compatible.includes(decoy.image))
  for (const decoy of originalDecoys.filter(({ image }) => choice.compatible.includes(image))) assert.deepEqual(decoys(next).find(({ id }) => id === decoy.id), decoy)
})

test('les transcriptions et les images personnalisées restent en place, un doublon est refusé', () => {
  const original = originalExercise()
  assert(original)
  original.libreSupportEdited = true
  original.support.transcription[1] += ' Note de l’enseignante.'
  const custom = decoys(original)[0]
  custom.image = '/lib/images/tcf/co/objets/5-tomates.webp'
  const entry = candidates(original, 0).find(({ scenarioScene }) => !original.situations.some(({ image }) => image === scenarioScene.image))
  assert(entry)
  const next = applyAssociationDialogueSlot(original, entry, 0)
  assert.equal(next.support.audios[0], entry.audio)
  assert.deepEqual(next.support.transcription.slice(1), original.support.transcription.slice(1))
  assert.deepEqual(decoys(next), decoys(original))
  assert.equal(applyAssociationDialogueSlot(original, byAudio.get(original.support.audios[1]), 0), original)
  assert.equal(applyAssociationDialogueSlot(original, { ...entry, scenarioScene: undefined }, 0), original)
})
