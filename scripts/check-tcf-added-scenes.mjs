import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'

const read = path => JSON.parse(readFileSync(path, 'utf8'))
const hash = value => createHash('sha256').update(value).digest('hex')
const register = process.argv[2] ?? 'docs/tcf/reussir-delf-a1-20261127/scenes-20261129-activation.json'
const receipt = read(register)
const catalog = read('src/tcf/association-image-themes.json')
const approved = new Map(read('docs/tcf/images-generees.json').images.map(row => [row.path, row]))
const audit = new Map(read('docs/gallery/audit-mots-cles-tcf-20261117.json').images.map(row => [row.path, row]))
assert.equal(receipt.sources.length, receipt.summary.new_scenario_audio_bindings)
assert.equal(new Set(receipt.sources.map(row => row.audio)).size, receipt.sources.length)
assert.equal(new Set(receipt.sources.map(row => row.image)).size, receipt.sources.length)
assert.equal(receipt.human_audio_listening_performed, false)

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
try {
  const { tcfBankAllLevels } = await vite.ssrLoadModule('/src/tcf/loader.ts')
  const { tcfScenarioAudioEntries } = await vite.ssrLoadModule('/src/tcf/audio-bank.ts')
  const { drawAssociationCompose } = await vite.ssrLoadModule('/src/tcf/draw-series.ts')
  const { createRng } = await vite.ssrLoadModule('/src/math/rng.ts')
  const bank = tcfBankAllLevels('CO')
  const before = JSON.stringify(bank)
  const entries = tcfScenarioAudioEntries(bank)
  const sourceFor = audio => catalog.sources.find(source => source.audio === audio)
  const words = text => ` ${text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/[^a-z0-9]+/g, ' ').trim()} `
  let pins = 0
  for (const row of receipt.sources) {
    const source = catalog.sources.find(source => source.audio === row.audio && source.exercise === row.exercise)
    assert.deepEqual(source, row)
    const exercise = bank.find(exercise => exercise.id === row.exercise)
    assert.equal(exercise.support.audio, row.audio)
    assert.equal(exercise.support.transcription, row.transcription)
    assert.equal(hash(row.transcription), row.sourceSha256)
    assert.equal(hash(readFileSync('public' + row.audio)), row.audioSha256)
    const bytes = readFileSync('public' + row.image)
    assert.equal(hash(bytes), row.imageSha256)
    assert.equal(bytes.toString('hex', 0, 8), '89504e470d0a1a0a')
    assert.deepEqual([bytes.readUInt32BE(16), bytes.readUInt32BE(20)], [1448, 1086])
    assert.equal(approved.get(row.image)?.status, 'visually_reviewed')
    assert.equal(approved.get(row.image)?.original_bytes_preserved, true)
    assert.equal(approved.get(row.image)?.source_sha256, row.imageSha256)
    assert.equal(audit.get(row.image)?.sha256, row.imageSha256)
    assert.equal(audit.get(row.image)?.status, 'visually_reviewed')
    assert.ok(row.sceneReview.visible_interlocutors >= 2)
    assert.ok(row.visualReview && row.genderReview.basis)
    const entry = entries.find(entry => entry.audio === row.audio)
    assert.equal(entry.scenarioScene.image, row.image)
    for (const level of ['A0-A1', 'A1-A2', 'A2-B1']) {
      const drawn = drawAssociationCompose(level, createRng(923), { audioSlots: [row.audio] })
      assert.ok(drawn, row.exercise + ': ' + level)
      assert.equal(drawn.support.audios[0], row.audio)
      assert.equal(drawn.situations.find(scene => scene.dialogue === 1).image, row.image)
      assert.equal(drawn.support.transcription[0], row.transcription)
      pins++
    }
    const changed = structuredClone(exercise)
    changed.support.transcription += ' Source modifiée.'
    assert.equal(tcfScenarioAudioEntries([changed]).length, 0)
  }
  let draws = 0
  for (const level of ['A0-A1', 'A1-A2', 'A2-B1']) for (let seed = 1; seed <= 200; seed++) {
    const drawn = drawAssociationCompose(level, createRng(seed * 173))
    assert.ok(drawn, level + ': ' + seed)
    const sources = drawn.support.audios.map(sourceFor)
    assert.ok(sources.every(Boolean))
    assert.equal(new Set(sources.map(source => source.sceneKey)).size, 4)
    assert.equal(new Set(drawn.situations.map(scene => scene.image)).size, 6)
    const themes = new Set(sources.flatMap(source => source.themes))
    const text = words(sources.map(source => source.transcription).join(' '))
    const decoys = drawn.situations.filter(scene => scene.dialogue == null)
    assert.equal(decoys.length, 2)
    for (const decoy of decoys) {
      const candidate = catalog.decoys.find(candidate => candidate.image === decoy.image)
      assert.ok(candidate)
      assert.ok(candidate.themes.some(theme => themes.has(theme)))
      assert.ok(!sources.some(source => source.audio === candidate.sourceAudio || source.sceneKey === candidate.sceneKey || source.image === decoy.image))
      assert.ok(!candidate.absentTerms.some(term => text.includes(words(term))))
    }
    draws++
  }
  assert.equal(JSON.stringify(bank), before, 'Scenario selection must preserve the banks')
  console.log(JSON.stringify({ checked_sources: receipt.sources.length, checked_native_images: receipt.sources.length, selectable_at_all_levels: pins, mixed_scenario_draws: draws, total_scenario_sources: entries.length, bank_unchanged: true }))
} finally { await vite.close() }
