import {parseEditorialJson} from '../src/tcf/editorial-json.mjs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
try {
  const { validateTcfExercise, isTcfExerciseShape } = await vite.ssrLoadModule('/src/tcf/validate.ts')
  const { tcfAudioEntries, tcfCourtAudioEntries, tcfMoyenAudioEntries, tcfLongAudioEntries, tcfScenarioAudioEntries } =
    await vite.ssrLoadModule('/src/tcf/audio-bank.ts')
  const { tcfExerciseItems } = await vite.ssrLoadModule('/src/tcf/generate.ts')
  const { createRng } = await vite.ssrLoadModule('/src/math/rng.ts')
  const { tcfBankAllLevels, tcfCoBankForLevel, tcfExerciseById } = await vite.ssrLoadModule('/src/tcf/loader.ts')
  const { tcfTagForAudioDuration } = await vite.ssrLoadModule('/src/tcf/audio-tags.ts')
  const { resolveTcfAudioReference } = await vite.ssrLoadModule('/src/tcf/audio-replacements.ts')
  const { drawAssociationCompose, drawUnLongCompose, drawTroisMoyensCompose } = await vite.ssrLoadModule('/src/tcf/draw-series.ts')
  const all = []
  for (const level of ['a0-a1', 'a1-a2', 'a2-b1']) {
    for (const skill of ['ce', 'co']) {
      const rows = parseEditorialJson(readFileSync(`src/tcf/content/${level}/${skill}.json`, 'utf8'))
      for (const ex of rows) {
        assert.ok(isTcfExerciseShape(ex), ex.id)
        assert.deepEqual(validateTcfExercise(ex).errors, [], ex.id)
      }
      all.push(...rows)
    }
  }
  assert.equal(tcfBankAllLevels('CE').length + tcfBankAllLevels('CO').length, all.length,
    'No corrected exercise may disappear when the application loads the bank')
  const durations = parseEditorialJson(readFileSync('src/tcf/content/audio-durations.json', 'utf8'))
  const reviewedPools = parseEditorialJson(readFileSync('src/tcf/content/co-reviewed-pools.json', 'utf8'))
  const audioEntries = tcfAudioEntries(all.filter(ex => ex.competence === 'CO'))
  const { grammarCoEntries } = await vite.ssrLoadModule('/src/grammaire/exercises/co-bank.ts')
  const { santeExerciseForType } = await vite.ssrLoadModule('/src/sante/generate.ts')
  const editoLots = [
    { lot: 'b1', niveau: 'A2-B1', level: 'B1', originalCount: 47, minQuestions: 388 },
    { lot: 'csc', niveau: 'A0-A1', level: 'A1', originalCount: 12, minQuestions: 81 },
  ]
  for (const { lot, niveau, level, originalCount, minQuestions } of editoLots) {
    const sources = JSON.parse(readFileSync(`src/tcf/content/edito-${lot}-sources.json`, 'utf8'))
    assert.equal(new Set(sources.map(({ filename }) => filename)).size, originalCount)
    const edito = sources.map(({ id }) => tcfExerciseById(id))
    assert(edito.reduce((total, exercise) => total + exercise.questions.length, 0) >= minQuestions, lot)
    const selectable = new Set([
      ...tcfCourtAudioEntries(edito), ...tcfMoyenAudioEntries(edito), ...tcfLongAudioEntries(edito),
    ].map(({ audio }) => audio))
    let illustrated = 0
    for (const { id, excerpts, grammarTheme, healthTheme } of sources) {
      const exercise = tcfExerciseById(id)
      assert.equal(exercise.niveau, niveau, id)
      assert.equal(exercise.type_exercice, 'complet', id)
      const otherLevels = ['A0-A1', 'A1-A2', 'A2-B1'].filter(other => other !== niveau)
      assert(otherLevels.every(other => !tcfCoBankForLevel(other).some(entry => entry.id === id)), id)
      const audios = exercise.support.audios ?? [exercise.support.audio]
      assert.equal(excerpts.length, audios.length, id)
      for (const audio of audios) {
        assert(statSync(`public${audio}`).size > 0, audio)
        assert(selectable.has(audio), audio)
      }
      const tracks = exercise.questions.map(({ audio = 1 }) => audio)
      assert.deepEqual(tracks, tracks.toSorted((a, b) => a - b), id)
      const questionItems = tcfExerciseItems(exercise, createRng(42)).flatMap(({ tcf }) =>
        tcf?.kind === 'audio_cadre' ? tcf.questions : [])
      assert.equal(questionItems.length, exercise.questions.length, id)
      for (const { enonce, formSelect } of questionItems) {
        const { qcm_texte: text, qcm_image: image, lignes: phrase } = formSelect.variants
        assert.equal(phrase.answer, text.choix.find(({ correct }) => correct).texte, enonce)
        if (!image) continue
        illustrated++
        assert.equal(image.answer, text.answer, enonce)
        assert.equal(image.choix.length, 3, enonce)
        assert.equal(new Set(image.choix.map(({ image }) => image)).size, 3, enonce)
        for (const choice of image.choix) assert(statSync(`public${choice.image}`).size > 0, enonce)
      }
      if (grammarTheme) {
        assert(grammarCoEntries(grammarTheme, level).some(entry => entry.exercise === exercise), id)
        assert(!grammarCoEntries(grammarTheme, 'A2').some(entry => entry.exercise.id === id), id)
      }
      if (healthTheme) {
        const healthId = `sante-${healthTheme}-co-edito-${id.slice(`tcf-edito-${lot}-`.length)}-${level.toLowerCase()}`
        assert.deepEqual(santeExerciseForType(healthId)?.support, exercise.support, healthId)
      }
    }
    assert(illustrated > 0, lot)
    if (lot === 'csc') {
      const scenes = tcfScenarioAudioEntries(edito)
      const sha = (value) => createHash('sha256').update(value).digest('hex')
      const register = JSON.parse(readFileSync('docs/tcf/edito-csc-20261203/scenes.json', 'utf8'))
      const catalog = new Map(register.sources.map((row) => [row.audio, row]))
      assert.equal(scenes.length, 15)
      assert.equal(new Set(scenes.map(({ scenarioScene }) => scenarioScene.image)).size, 15)
      for (const { audio, exercise, scenarioScene } of scenes) {
        const record = catalog.get(audio)
        assert.equal(record.exercise, exercise.id)
        assert.equal(record.image, scenarioScene.image)
        assert.equal(record.sourceSha256, sha(scenarioScene.transcription))
        assert.equal(record.audioSha256, sha(readFileSync(`public${audio}`)))
        assert.equal(record.imageSha256, sha(readFileSync(`public${record.image}`)))
        const composed = drawAssociationCompose(niveau, createRng(42), { audioSlots: [audio] })
        assert.equal(composed?.support.audios[0], audio)
        assert.equal(composed.support.transcription[0], exercise.support.transcription)
        assert.equal(composed.situations.find(({ dialogue }) => dialogue === 1)?.image, record.image)
      }
    }
  }
  const aliases = parseEditorialJson(readFileSync('src/tcf/content/audio-replacements.json', 'utf8'))
  for (const [oldPath, currentPath] of Object.entries(aliases)) {
    assert.equal(resolveTcfAudioReference(oldPath), currentPath)
    assert.ok(audioEntries.some(entry => entry.audio === currentPath && entry.questionPool?.length), currentPath)
  }
  const legacyDress = '/lib/audio/tcf/co/vie-quotidienne/les-situations-du-quotidien-3-4.mp3'
  const restoredDress = drawUnLongCompose('A0-A1', createRng(42), { audioSlots: [legacyDress], questionCount: 10 })
  assert.equal(restoredDress.support.audio, aliases[legacyDress])
  assert.equal(restoredDress.questions.length, 10)
  assert.ok(restoredDress.support.transcription.includes('robe bleue'))
  const legacyMessage = '/lib/audio/tcf/co/transports/je-viens-louer-voiture-1.mp3'
  const restoredMessage = drawTroisMoyensCompose('A0-A1', createRng(42), { audioSlots: [legacyMessage] })
  assert.equal(restoredMessage.support.audios[0], aliases[legacyMessage])
  const audioPaths = new Set(all.filter(ex => ex.competence === 'CO').flatMap(ex =>
    ex.support.audios?.length ? ex.support.audios : [ex.support.audio]))
  assert.equal(audioEntries.length, audioPaths.size, 'Every audio remains indexed once')
  let pools = 0
  for (const entry of audioEntries) {
    if (!entry.questionPool?.length) continue
    pools++
    const expected = reviewedPools[entry.audio]?.tag ?? tcfTagForAudioDuration(durations[entry.audio])
    assert.ok(entry.tags.includes(expected), entry.audio)
    assert.equal(entry.tags.filter(t => ['court', 'moyen', 'long'].includes(t)).length, 1, entry.audio)
  }
  // Adding useful questions must never turn the same short recording into a long one.
  const short = audioEntries.find(e => e.tags.includes('court') && e.questionPool?.length)
  assert.ok(short)
  const ex = structuredClone(short.exercise)
  ex.type_exercice = 'complet'
  ex.support = { audio: short.audio }
  ex.questions = Array.from({ length: 10 }, () => structuredClone(short.questionPool[0]))
  assert.ok(tcfAudioEntries([ex])[0].tags.includes('court'))
  assert.equal(tcfTagForAudioDuration(15), 'court')
  assert.equal(tcfTagForAudioDuration(15.01), 'moyen')
  assert.equal(tcfTagForAudioDuration(45), 'moyen')
  assert.equal(tcfTagForAudioDuration(45.01), 'long')
  for (const entry of tcfScenarioAudioEntries(all.filter(ex => ex.competence === 'CO'))) {
    const situation = entry.exercise.situations?.find(s => s.dialogue === entry.dialogueIndex)
    assert.ok(!situation?.image_pending, 'A withheld scene cannot enter automatic scenario draws')
  }
  for (const ex of all.filter(e => e.situations?.some(s => s.image_pending))) {
    const rendered = tcfExerciseItems(ex, createRng(42))
    const association = rendered.map(item => item.tcf).find(tcf => tcf?.kind === 'association')
    assert.ok(association, ex.id)
    ex.situations.forEach((s, i) => {
      if (s.image_pending) assert.equal(association.situations[i].image, '', ex.id)
    })
  }
  console.log(`TCF: ${all.length} exercises loaded, ${audioEntries.length} audios indexed, ${pools} pools classified by reviewed tag or duration`)
} finally {
  await vite.close()
}
