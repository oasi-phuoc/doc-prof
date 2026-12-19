import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { test } from 'node:test'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { topics, typesForTopic, defaultPage } = load(root + '/src/math/catalog.ts')
const { SCHOOL_LESSONS } = load(root + '/src/vie-scolaire/lecons.ts')
const { vieScolaireAudiosForType } = load(root + '/src/vie-scolaire/listening.ts')
const { schoolCommunicationBank } = load(root + '/src/vie-scolaire/communication.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { parseFicheRecipe } = load(root + '/src/fiches/recipe.ts')
const { ceArtFor } = load(root + '/src/tcf/ce-art.ts')
const { tcfExerciseById } = load(root + '/src/tcf/loader.ts')
const { validateTcfExercise } = load(root + '/src/tcf/validate.ts')
const original = require('../../src/vie-scolaire/audios.json')
const imported = require('../../src/vie-scolaire/reused-audios.json')
const references = require('../../src/vie-scolaire/banks/references.json')
const sourceIdsFor = id => id === 'heure' ? ['heure', 'horaires'] : [id]

test('la liste des types se termine par CO, CE, PE et PO et chaque piste référencée est utilisable', () => {
  for (const { id } of SCHOOL_LESSONS) {
    const topic = `vie-scolaire-${id}`
    const sources = sourceIdsFor(id)
    const local = sources.flatMap(source => original[source])
    assert.deepEqual(typesForTopic(topic).slice(-4).map((type) => type.id), ['co', 'ce', 'pe', 'po'].map((kind) => `${topic}-${kind}`))
    const tracks = vieScolaireAudiosForType(`${topic}-co`)
    assert.equal(tracks.length, local.length + sources.flatMap(source => imported[source]).length, topic)
    assert.equal(new Set(tracks.map(({ id }) => id)).size, tracks.length, topic)
    assert.deepEqual(tracks.slice(0, local.length).map(({ id, exercise }) => [id, exercise.support.audio]),
      local.map(({ id, src }) => [id, src]), topic)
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

test('les thèmes proposent les CE et PE originaux et les lectures reprises, avec leurs visuels', () => {
  for (const { id } of SCHOOL_LESSONS) {
    const sources = sourceIdsFor(id)
    const originalCount = 25 * sources.length
    const readings = schoolCommunicationBank(id, 'ce')
    const writings = schoolCommunicationBank(id, 'pe')
    assert.equal(readings.length, originalCount + sources.flatMap(source => references[source].ce).length, id)
    assert.equal(writings.length, originalCount, id)
    assert.equal(new Set(readings.slice(0, originalCount).map(({ exercise }) => exercise.support.texte)).size, originalCount, id)
    assert.equal(new Set(writings.map(({ exercise }) => exercise.support.consigne)).size, originalCount, id)
    for (const { exercise } of [...readings, ...writings]) {
      assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
      if (exercise.competence === 'CE') assert(ceArtFor(exercise)?.src, exercise.id)
    }
  }
})

test('Lire et dire l’heure regroupe les phrases, le vocabulaire et les supports scolaires', () => {
  const topic = 'vie-scolaire-heure'
  const exerciseType = `${topic}-pratique`
  assert(topics.some(({ id, label }) => id === topic && label === 'A1 · Lire et dire l’heure'))
  assert(!topics.some(({ id }) => id === 'vie-scolaire-horaires'))
  const lesson = SCHOOL_LESSONS.find(({ id }) => id === 'heure')
  assert.equal(lesson.words.length, 12)
  const { preferredCount, maxCount } = typesForTopic(topic).find(({ id }) => id === exerciseType)
  assert.equal(preferredCount, 8)
  assert.equal(maxCount, 8)
  for (const [worksheetPaper, sizes] of [['a4', [6, 2]], ['a5', [2, 2, 2, 2]]]) {
    const sheets = buildWorksheets([{ ...defaultPage('vie-scolaire'), topic, exerciseType, count: preferredCount, worksheetPaper }], 42)
    assert.deepEqual(sheets.map(({ items }) => items.length), sizes)
    assert.deepEqual(sheets.flatMap(({ items }) => items.map(({ prompt }) => prompt)), lesson.completion.map(({ prompt }) => prompt))
  }
  const oral = schoolCommunicationBank(topic, 'po').map(({ exercise }) => exercise.id)
  assert(oral.includes('vie-scolaire-heure-po-se-retrouver-au-portail'))
  assert(oral.includes('vie-scolaire-horaires-po-demander-quand-se-termine-la-pause'))
  const theory = buildWorksheets([{ ...defaultPage('vie-scolaire'), topic, exerciseType: `${topic}-theorie` }], 42)
  assert(theory.some(({ items }) => items.some(({ theoryBlock }) => theoryBlock?.kind === 'table' &&
    theoryBlock.headers.includes('Début') && theoryBlock.headers.includes('Fin'))))
})

test('une ancienne fiche d’horaires conserve son support et rejoint le thème fusionné', () => {
  const page = {
    ...defaultPage('vie-scolaire'),
    topic: 'vie-scolaire-horaires',
    exerciseType: 'vie-scolaire-horaires-ce',
    schoolSupportId: 'vie-scolaire-horaires-ce-un-retard-a-cause-du-bus',
    tcfCeFormat: 'image',
    extraBlocks: [{ ...defaultPage('vie-scolaire'), topic: 'vie-scolaire-horaires', exerciseType: 'vie-scolaire-horaires-co' }],
  }
  const recipe = parseFicheRecipe({
    version: 1, pages: [page], seed: 42, institutional: {}, evalMode: false,
    pointsPerQuestion: 1, libreMode: true, libreSnapshot: [page],
  })
  const [migrated] = recipe.pages
  assert.equal(migrated.topic, 'vie-scolaire-heure')
  assert.equal(migrated.exerciseType, 'vie-scolaire-heure-ce')
  assert.equal(migrated.schoolSupportId, page.schoolSupportId)
  assert.equal(migrated.extraBlocks[0].exerciseType, 'vie-scolaire-heure-co')
  assert.equal(migrated.extraBlocks[0].grammarCoAudioId, 'horaires-1')
  assert.deepEqual(recipe.libreSnapshot, recipe.pages)
  const items = buildWorksheets([migrated], 42).flatMap(({ items }) => items)
  const support = items.find(({ tcf }) => tcf?.kind === 'support' && tcf.exercise.competence === 'CE').tcf
  assert.equal(support.exercise.id, page.schoolSupportId)
  assert.equal(support.ceFormat, 'image')
  assert(ceArtFor(support.exercise)?.src)
  assert.equal(items.find(({ tcf }) => tcf?.kind === 'audio_cadre')?.tcf.audioSrc, original.horaires[0].src)
})

test('après les lieux, les deux thèmes A1 proposent le lexique complet et les activités reprises de Science et santé', () => {
  const start = SCHOOL_LESSONS.findIndex(({ id }) => id === 'lieux')
  assert.deepEqual(SCHOOL_LESSONS.slice(start, start + 4).map(({ id }) => id), ['lieux', 'jours-mois', 'temps-saisons', 'quotidien'])
  for (const lesson of SCHOOL_LESSONS.slice(start + 1, start + 3)) {
    const topic = `vie-scolaire-${lesson.id}`
    const types = typesForTopic(topic)
    const articles = lesson.id === 'temps-saisons' ? ['articles'] : []
    assert.deepEqual(types.map(({ id }) => id.replace(topic + '-', '')),
      ['theorie', 'lexique', 'pratique', 'relier', 'classer', 'definition', ...articles, 'ordre', 'co', 'ce', 'pe', 'po'])
    assert.equal(lesson.level, 'A1')
    assert.equal(vieScolaireAudiosForType(`${topic}-co`).length, 6)
    const kinds = { lexique: undefined, relier: 'match', classer: 'classification' }
    for (const a5 of [false, true]) {
      for (const [kind, layout] of Object.entries(kinds)) {
        const type = types.find(({ id }) => id === `${topic}-${kind}`)
        const config = { ...defaultPage('vie-scolaire'), topic, exerciseType: type.id, count: type.preferredCount, columns: type.preferredColumns }
        const items = buildWorksheets([config], 42, 1, { a5 }).flatMap(({ items }) => items)
        if (layout) {
          assert.equal(items[0]?.santePractice?.kind, layout, type.id)
        } else {
          const cards = items.flatMap(({ grammarWordVocab }) => grammarWordVocab ? [grammarWordVocab] : [])
          assert.deepEqual(cards.map(({ label }) => label), lesson.words.map(({ label }) => label), type.id)
          for (const { image, audioSrc } of cards) {
            assert(image && existsSync(root + '/public' + image), image)
            assert(audioSrc && existsSync(root + '/public' + audioSrc), audioSrc)
          }
        }
      }
    }
    const order = { ...defaultPage('vie-scolaire'), topic, exerciseType: `${topic}-ordre`, count: 5, columns: 1 }
    const phrases = buildWorksheets([order], 42).flatMap(({ items }) => items)
    assert.equal(phrases.length, 5)
    assert(phrases.every(({ layout, answer, responseAnswer }) => layout === 'phrase-order' && answer === responseAnswer))
    const oral = schoolCommunicationBank(topic, 'po')
    assert.equal(oral.length, 25)
    assert.equal(new Set(oral.map(({ exercise }) => exercise.id)).size, oral.length)
    for (const { exercise } of oral) {
      assert.equal(exercise.type_exercice, 'image_interaction')
      assert.equal(new Set(exercise.support.images).size, 4)
      for (const image of exercise.support.images) assert(existsSync(root + '/public' + image), image)
    }
  }
})

test('les définitions de Vie scolaire gardent le même tirage en QCM et en association', () => {
  for (const topic of ['vie-scolaire-jours-mois', 'vie-scolaire-temps-saisons']) {
    const config = { ...defaultPage('vie-scolaire'), topic, exerciseType: `${topic}-definition`, count: 4, columns: 1 }
    for (const worksheetPaper of ['a4', 'a5']) {
      const questions = buildWorksheets([{ ...config, worksheetPaper }], 24).flatMap(({ items }) => items)
      assert.equal(questions.length, 4)
      for (const { santePractice: task, answer } of questions) {
        assert.equal(task.kind, 'choice')
        assert.equal(task.choices.length, 3)
        assert.deepEqual(task.choices.filter(({ correct }) => correct).map(({ value }) => value), [answer])
        assert(task.choices.every(({ image }) => image && existsSync(root + '/public' + image.src)))
      }
      const [{ santePractice: match }] = buildWorksheets([{ ...config, worksheetPaper,
        santeDefinitionFormat: 'definition-relier' }], 24).flatMap(({ items }) => items)
      assert.equal(match.kind, 'match')
      assert.deepEqual(match.left.map(({ image }) => image.alt), questions.map(({ answer }) => answer))
      assert.deepEqual(match.links.map((position) => match.right[position]), questions.map(({ prompt }) => prompt))
      const [entry] = match.left
      const edited = { ...config, worksheetPaper, santeDefinitionFormat: 'definition-relier',
        santeMatchEdits: { [entry.id]: { label: 'Définition adaptée par le professeur.', imageSrc: entry.image.src } } }
      const recipe = parseFicheRecipe({ version: 1, pages: [edited], seed: 24, institutional: {}, evalMode: false,
        pointsPerQuestion: 1, libreMode: true, libreSnapshot: null })
      assert(recipe, 'L’association modifiée doit pouvoir être rouverte')
      const [{ santePractice: saved }] = buildWorksheets(recipe.pages, recipe.seed).flatMap(({ items }) => items)
      assert.equal(saved.right[saved.links[0]], 'Définition adaptée par le professeur.')
    }
  }
})

test('les articles du thème météo donnent une phrase corrigée avec la bonne élision', () => {
  const topic = 'vie-scolaire-temps-saisons'
  const config = { ...defaultPage('vie-scolaire'), topic, exerciseType: `${topic}-articles`, count: 12, columns: 1 }
  const questions = buildWorksheets([config], 24).flatMap(({ items }) => items)
  assert.equal(questions.length, 12)
  assert.deepEqual(new Set(questions.map(({ answer }) => answer.toLowerCase())), new Set(['le', 'la', 'l’', 'les']))
  for (const { santePractice: task, prompt, answer } of questions) {
    assert.equal(task.kind, 'gaps')
    assert.equal(task.parts[0].blank, answer)
    assert.equal(task.parts.map(({ text, blank }) => text + (blank ?? '')).join(''), prompt.replace('___', answer))
    assert.equal(task.parts[1].text.startsWith(' '), answer !== 'l’')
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
    const { repliques } = exercise.support
    assert.ok(repliques.length >= 2)
    for (const [i, line] of repliques.entries()) {
      assert.equal(line.locuteur, i % 2 === 0 ? 'eleve' : 'examinateur')
      assert.ok(line.texte.trim())
    }
  }
})
