import assert from 'node:assert/strict'
import { access, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { createServer } from 'vite'

let server
let catalog
let defaultPage
let topicsForDomain
let activeDomains
let buildPage
let buildWorksheets
let validateTcfExercise
let anatomyVocabulary
let anatomyReadings
let transparentScenes
let anatomyArticlePhrases
let anatomyActions
let conjugateAnatomyAction
let bodyGameBank
let bodyWritingBank
let oral
let healthReading
let healthWriting
let readingSeries
let applyType

before(async () => {
  server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
  const [sante, math, generate, validator, anatomy, passages, pageHelpers, access, articles, actions, bodyGame, reading, writing, speaking, scenes] = await Promise.all([
    server.ssrLoadModule('/src/sante/catalog.ts'),
    server.ssrLoadModule('/src/math/catalog.ts'),
    server.ssrLoadModule('/src/math/generate.ts'),
    server.ssrLoadModule('/src/tcf/validate.ts'),
    server.ssrLoadModule('/src/sante/anatomie.ts'),
    server.ssrLoadModule('/src/sante/anatomie-lectures.ts'),
    server.ssrLoadModule('/src/components/generator/page-helpers.ts'),
    server.ssrLoadModule('/src/access.ts'),
    server.ssrLoadModule('/src/sante/anatomie-articles.ts'),
    server.ssrLoadModule('/src/sante/anatomie-actions.ts'),
    server.ssrLoadModule('/src/sante/jeu-corps.ts'),
    server.ssrLoadModule('/src/components/generator/reading-series.ts'),
    server.ssrLoadModule('/src/sante/production-corps.ts'),
    server.ssrLoadModule('/src/sante/oral.ts'),
    server.ssrLoadModule('/src/sante/anatomie-scenes.json'),
  ])
  catalog = sante
  defaultPage = math.defaultPage
  topicsForDomain = math.topicsForDomain
  activeDomains = access.ACTIVE_DOMAIN_OPTIONS
  buildPage = generate.buildPage
  buildWorksheets = generate.buildWorksheets
  validateTcfExercise = validator.validateTcfExercise
  anatomyVocabulary = anatomy.anatomyVocabulary
  anatomyReadings = passages.anatomyReadings
  transparentScenes = scenes.default
  anatomyArticlePhrases = articles.anatomyArticlePhrases
  anatomyActions = actions.anatomyActions
  conjugateAnatomyAction = actions.conjugateAnatomyAction
  bodyGameBank = bodyGame.bodyGameBank
  bodyWritingBank = writing.bodyWritingBank
  oral = speaking
  healthReading = await server.ssrLoadModule('/src/sante/reading.ts')
  healthWriting = await server.ssrLoadModule('/src/sante/writing.ts')
  readingSeries = reading.readingSeries
  applyType = pageHelpers.applyType
})

after(() => server?.close())

test('le domaine s’ouvre sur le premier thème et les douze cartes du corps tiennent sur une fiche', async () => {
  for (const { id } of activeDomains) {
    const page = readingSeries(id)?.pages[0] ?? defaultPage(id)
    assert.equal(page.topic, topicsForDomain(id, page.exerciseType)[0]?.id, id)
  }
  const config = defaultPage('santé')
  assert.equal(config.topic, 'sante-corps')
  assert.equal(catalog.SANTE_TOPICS[3].label, 'Organes et tissus')
  for (const exerciseType of [config.exerciseType, 'sante-corps-vocabulaire-a2', 'sante-corps-theorie-a2']) {
    for (const a5 of [false, true]) {
      const pages = buildWorksheets([{ ...config, exerciseType }], 42, 1, { a5 })
      assert.equal(pages.length, 1)
      assert.equal(pages[0].title, 'Parties du corps (A1)')
      const [item] = pages[0].items
      assert.equal(item.vocabCols * item.vocabRows, 12)
      assert.deepEqual(item.vocabEntries.map(({ id }) => id), anatomyVocabulary.corps.map(({ id }) => id))
      for (const { imageSrc, audioSrc } of item.vocabEntries) {
        await access(join('public', imageSrc))
        await access(join('public', audioSrc))
      }
    }
  }
  for (const a5 of [false, true]) {
    const face = buildWorksheets([{ ...config, topic: 'sante-visage', exerciseType: 'sante-visage-vocabulaire-a1' }], 42, 1, { a5 })
    const organs = buildWorksheets([{ ...config, topic: 'sante-organes', exerciseType: 'sante-organes-vocabulaire-a2' }], 42, 1, { a5 })
    assert.deepEqual(face.map(({ items }) => items[0].vocabEntries.length), [12, 5])
    assert.deepEqual(organs.map(({ items }) => items[0].vocabEntries.length), [10])
    assert([...face, ...organs].every(({ items }) => items[0].vocabCols === 3))
    assert([...face, ...organs].every(({ items }) => items[0].vocabRows === 4))
  }
})

test('Sciences et santé propose les quatre compétences à la fin de chaque thème', async () => {
  const { SANTE_TOPICS, SANTE_EXERCISE_TYPES, santeActivityCompetence, santeActivityByType } = catalog
  assert.equal(SANTE_TOPICS.length, 12)
  assert.deepEqual(SANTE_TOPICS.slice(0, 4).map(({ id }) => id),
    ['sante-corps', 'sante-visage', 'sante-douleurs', 'sante-organes'])
  assert.equal(new Set(SANTE_EXERCISE_TYPES.map(({ id }) => id)).size, SANTE_EXERCISE_TYPES.length)
  for (const { id: topic } of SANTE_TOPICS) {
    const types = SANTE_EXERCISE_TYPES.filter((type) => type.topic === topic)
    assert.ok(types.some(({ label }) => label.startsWith(
      ['sante-corps', 'sante-visage', 'sante-organes'].includes(topic) ? 'Vocabulaire' : 'Théorie')), topic)
    const skills = types.map(({ id }) => santeActivityCompetence(id)).filter(Boolean)
    assert.deepEqual([...new Set(skills)], ['CO', 'CE', 'PE', 'PO'], topic)
    assert.deepEqual(types.slice(-skills.length).map(({ id }) => santeActivityCompetence(id)), skills, topic)
    assert(!types.some(({ id }) => id.includes('-phrases-orale-')))
  }
  assert(!SANTE_EXERCISE_TYPES.some(({ id }) => id === 'sante-corps-po-a1'))
  assert(SANTE_EXERCISE_TYPES.findIndex(({ id }) => id === 'sante-corps-co-a1') <
    SANTE_EXERCISE_TYPES.findIndex(({ id }) => id === 'sante-corps-ce-a1'))
  assert(!SANTE_EXERCISE_TYPES.some(({ topic, label }) =>
    ['sante-bien-etre', 'sante-stress'].includes(topic) && /^(PO|CO) —/.test(label)))
  for (const { id, topic } of SANTE_EXERCISE_TYPES) {
    const activity = santeActivityByType.get(id)
    const config = { ...defaultPage('santé'), topic, exerciseType: id }
    const sheet = buildPage(config, 42)
    assert.ok(sheet.items.length > 0 && !sheet.items.some((item) => item.prompt?.includes('indisponible')), id)
    assert.deepEqual(buildPage(config, 42).items, sheet.items, id)
    if (activity.exercise) {
      assert.deepEqual(validateTcfExercise(activity.exercise).errors, [], id)
      for (const question of activity.exercise.questions) {
        assert.ok(question.formes?.lignes?.reponse_modele, id)
        for (const choice of question.formes?.qcm_image?.choix ?? []) {
          await access(join('public', decodeURI(choice.image)))
        }
      }
    }
    for (const path of sheet.blocks.flatMap((block) => block.corrigeAudios ?? [])) {
      await access(join('public', decodeURI(path)))
    }
  }
})

test('les théories de Santé suivent le gabarit FALC illustré des maths', async () => {
  for (const { id: topic } of catalog.SANTE_TOPICS) {
    const theories = catalog.SANTE_EXERCISE_TYPES.filter(type => type.topic === topic && catalog.isSanteTheoryType(type.id))
    if (['sante-corps', 'sante-visage', 'sante-organes'].includes(topic)) {
      assert.equal(theories.length, 0, topic)
      continue
    }
    assert(theories.length > 0, topic)
    for (const type of theories) {
      const sheets = buildWorksheets([{ ...defaultPage('santé'), ...applyType(type) }], 42, 1)
      assert(sheets.length > 0, type.id)
      for (const { items } of sheets) {
        assert.equal(items.length, 1, type.id)
        const lesson = items[0].mathTheory
        assert(lesson?.title && lesson.goal && lesson.example && lesson.steps.length && lesson.words.length, type.id)
        assert(lesson.visualAlt && lesson.illustration.endsWith('.webp'), type.id)
        await access(join('public', lesson.illustration))
      }
    }
  }
})

test('chaque thème propose 25 lectures illustrées et 25 productions écrites', async () => {
  const artworks = (await server.ssrLoadModule('/src/sante/ce-art.json')).default
  const { ceArtFor } = await server.ssrLoadModule('/src/tcf/ce-art.ts')
  for (const { id: topic } of catalog.SANTE_TOPICS) {
    const reading = healthReading.santeReadingsForTopic(topic)
    const exerciseType = healthWriting.santeWritingType(topic)
    const writing = healthWriting.santeWritingBank(exerciseType)
    assert.equal(new Set(reading.map(doc => doc.support.texte)).size, 25, topic)
    assert.equal(new Set(writing.map(doc => doc.id)).size, 25, topic)
    assert.equal(new Set(writing.map(doc => doc.support.consigne ?? doc.consigne)).size, 25, topic)
    assert.equal(new Set(reading.map(doc => artworks.find(art => art.id === doc.id)?.genre)).size, 3, topic)
    for (const document of reading) {
      const artwork = artworks.find(art => art.id === document.id)
      assert(artwork && ceArtFor(document), document.id)
      assert(artwork.height < 1754, document.id)
      await access(join('public', artwork.src))
    }
    assert(writing.some(({ type_exercice }) => type_exercice === 'email_reponse'), topic)
    for (const exercise of writing) {
      assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
      const config = { ...defaultPage('santé'), topic, exerciseType, santeBodyTextId: exercise.id }
      const sheet = buildPage(config, 42)
      assert(sheet.items.every(item => item.tcfExerciseId === exercise.id), exercise.id)
      const editable = sheet.items.find(item => item.tcf?.kind === 'ecriture')
      if (editable) {
        assert.equal(editable.tcf.nbLignes, 12, exercise.id)
        const custom = buildPage({ ...config, santePeLines: 13 }, 42).items.find(item => item.tcf?.kind === 'ecriture')
        assert.equal(custom.tcf.nbLignes, 13, exercise.id)
      }
    }
  }
})

test('Blessures et douleurs ouvre la théorie illustrée avant les exercices', async () => {
  const topic = 'sante-douleurs'
  const types = catalog.SANTE_EXERCISE_TYPES.filter((type) => type.topic === topic)
  assert.equal(types[0].id, 'sante-douleurs-theorie-a1')
  for (const level of ['A1', 'A2']) {
    const type = types.find(({ id }) => catalog.santeActivityLevel(id) === level)
    assert.equal(type?.id, `sante-douleurs-theorie-${level.toLowerCase()}`)
    const page = { ...defaultPage('santé'), ...applyType(type) }
    for (const a5 of [false, true]) {
      const sheets = buildWorksheets([page], 42, 1, { a5 })
      assert.equal(sheets.length, 2)
      assert.deepEqual(sheets.map(({ isContinuation }) => isContinuation), [false, true])
      for (const sheet of sheets) {
        const [item] = sheet.items
        assert.equal(sheet.items.length, 1)
        assert.equal(sheet.title, item.mathTheory.title)
        assert.ok(item.mathTheory.steps.length && item.mathTheory.words.length && item.mathTheory.example)
        await access(join('public', item.mathTheory.illustration))
      }
    }
  }
})

test('Blessures et douleurs conserve les mêmes questions en texte et en QCM', () => {
  const { SANTE_PAIN_FORM_TYPE, SANTE_PAIN_TOPIC, SANTE_EXERCISE_TYPES, normalizeLegacySanteBlock } = catalog
  const config = {
    ...defaultPage('santé'), topic: SANTE_PAIN_TOPIC, exerciseType: SANTE_PAIN_FORM_TYPE, count: 12, questionGapPx: 25,
  }
  const selected = SANTE_EXERCISE_TYPES.filter(({ id }) => id.includes('douleurs-mal-preposition'))
  assert.deepEqual(selected.map(({ id }) => id), [SANTE_PAIN_FORM_TYPE])
  const text = buildPage(config, 42).items
  const qcm = buildWorksheets([{ ...config, santePainFormat: 'qcm', libreItems: text }], 42)
    .flatMap(({ items }) => items)
  assert.equal(text.length, 12)
  assert.deepEqual(qcm.map(({ santePractice, answer }) => [santePractice.parts, answer]),
    text.map(({ santePractice, answer }) => [santePractice.parts, answer]))
  assert(qcm.every(({ santePractice }) => santePractice.answerFormat === 'qcm' &&
    santePractice.parts[0].choices.length === 4))
  assert(text.every(({ santePractice }) => santePractice.answerFormat === 'texte'))
  const legacy = normalizeLegacySanteBlock({ ...config, exerciseType: 'sante-douleurs-mal-preposition-qcm-a2' })
  assert.equal(legacy.exerciseType, SANTE_PAIN_FORM_TYPE)
  assert.equal(legacy.santePainFormat, 'qcm')
})

test('l’anatomie garde les médias, les valeurs par défaut et les corrigés dans les trois sous-thèmes', async () => {
  for (const [family, terms] of Object.entries(anatomyVocabulary)) {
    const topic = 'sante-' + family
    const level = family === 'organes' ? 'A2' : 'A1'
    assert.deepEqual(catalog.santeLevelsForTopic(topic), [level])
    for (const term of terms) {
      const planned = transparentScenes.phrases[term.id]
      assert.equal(planned.length, 10, term.id)
      assert.equal(new Set(planned.map(([sentence]) => sentence)).size, 10, term.id)
      assert(planned.every(([sentence, alt]) => sentence.match(/___/g)?.length === 1 && alt.trim()), term.id)
      const readings = anatomyReadings[term.id]
      const pending = transparentScenes.missingIllustrations.filter((id) => id.slice(0, -3) === term.id)
      assert.equal(readings.length + pending.length, 10, term.id)
      assert(readings.length > 0, term.id)
      assert.equal(new Set(readings.map(({ image }) => image.src)).size, readings.length, term.id)
      for (const { sentence, image } of readings) {
        const [[, id]] = [...sentence.matchAll(/\{([^}:]+)/g)]
        assert.equal(id, term.id)
        const media = await readFile(join('public', image.src))
        assert.equal(media.toString('ascii', 8, 16), 'WEBPVP8X', image.src)
        assert(media[20] & 0x10, image.src)
      }
      assert.equal(new Set(term.definitions).size, 3)
      await access(join('public', term.image))
      if (term.audio) await access(join('public', term.audio))
      const bank = anatomyArticlePhrases[term.id === 'oeil' ? 'yeux' : term.id]
      assert.equal(new Set(bank).size, 10, term.id)
      assert(bank.every((phrase) => phrase.match(/[@#]/g)?.length === 1), term.id)
      assert.equal(new Set(anatomyActions[term.id].map(([verb]) => verb)).size, 5, term.id)
    }
    const configFor = (kind, patch = {}) => {
      const id = `${topic}-${kind}-${level.toLowerCase()}`
      const type = catalog.SANTE_EXERCISE_TYPES.find((type) => type.id === id)
      assert(type, id)
      return { ...defaultPage('santé'), ...applyType(type), ...patch, topic, exerciseType: id }
    }
    const draw = (kind, patch, seed = 29) => buildPage(configFor(kind, patch), seed).items.map((item) => item.santePractice)
    const [matching] = draw('relier')
    assert.equal(matching.left.length, 6)
    assert.equal(new Set(matching.links).size, 6)
    assert(matching.links.some((value, index) => value !== index))
    const { id, image } = matching.left[0]
    for (const count of [2, 8]) {
      const [edited] = draw('relier', { count,
        santeMatchEdits: { [id]: { label: 'Mot personnalisé', imageSrc: image.src } },
      })
      assert.equal(edited.left.length, count)
      assert.equal(edited.right[edited.links[0]], 'Mot personnalisé')
    }
    const [gender] = draw('genre')
    assert.equal(gender.entries.length, 10)
    assert.equal(new Set(gender.entries.map(({ label }) => label)).size, 10)
    for (const kind of ['singulier', 'pluriel']) assert.equal(draw(kind)[0].rows.length, 5)
    for (const seed of [29, 42, 103]) {
      const articles = draw('articles', { count: 21 }, seed)
      assert.equal(articles.length, 20)
      assert.equal(new Set(articles.map(({ parts }) => parts.map(({ text }) => text).join('___'))).size, 20)
      assert(articles.every(({ parts }) => ['le', 'la', 'l’', 'les'].includes(parts[0].blank)))
      assert.deepEqual(articles.slice(0, 5), draw('articles', { count: 5 }, seed))
    }
    const plain = draw('definition').map(({ prompt }) => prompt)
    assert(draw('definition').every(({ kind, stacked }) => kind === 'choice' && stacked))
    assert(draw('definition', { santeDefinitionFormat: 'definition' }).every(({ kind }) => kind === 'line'))
    const qcm = draw('definition', { santeDefinitionFormat: 'definition-images' })
    assert.deepEqual(qcm.map(({ prompt }) => prompt), plain)
    for (const task of qcm) {
      assert.equal(task.choices.filter((choice) => choice.correct).length, 1)
      assert.equal(new Set(task.choices.map(({ image }) => image.src)).size, 3)
    }
    const [links] = draw('definition', { santeDefinitionFormat: 'definition-relier' })
    assert.deepEqual(links.links.map((index) => links.right[index]), plain)
    const [diagram] = draw('reperes', { santeDiagramFormat: 'qcm' })
    assert.equal(diagram.markers.length, 6)
    assert(diagram.markers.every((marker) => marker.choices.filter(({ correct }) => correct).length === 1))
    assert.deepEqual(draw('reperes')[0].markers, diagram.markers.map(({ choices, ...marker }) => marker))
    const legacy = { ...configFor('reperes'), exerciseType: `${topic}-reperes-qcm-${level.toLowerCase()}` }
    assert.equal(catalog.normalizeLegacySanteBlock(legacy).exerciseType, configFor('reperes').exerciseType)
    assert.deepEqual(buildPage(legacy, 29).items[0].santePractice, diagram)
    const readingVariants = Array.from({ length: 250 }, (_, seed) => draw('texte', undefined, seed * 1009 + 29)[0])
    for (const { rows, wordBank } of readingVariants) {
      assert.equal(new Set(rows.map(({ image }) => image.src)).size, 4)
      assert.deepEqual([...wordBank].sort(), rows.map(({ parts }) => parts[0].blank).sort())
    }
    assert(new Set(readingVariants.map(({ rows }) => JSON.stringify(rows))).size > 25)
    assert(draw('phrases').every(({ verb, image, parts }) => verb && image.src && parts.filter(({ blank }) => blank).length === 2))
    for (const [a5, expected] of [[false, [8]], [true, [6, 2]]]) {
      const drawings = buildWorksheets([configFor('dessiner', { count: 8 })], 29, 1, { a5 })
      assert.deepEqual(drawings.map(({ items }) => items.length), expected)
      assert(drawings.every(({ blocks }) => blocks[0].columns === 2))
    }
  }
  assert.equal(conjugateAnatomyAction('mordre', 2), 'mord')
})

test('la compréhension écrite propose 25 textes différents et garde les formes par question', async () => {
  const bank = Object.values(bodyGameBank).flat()
  assert.equal(bank.length, 25)
  assert.equal(new Set(bank.map(({ support }) => support.texte)).size, 25)
  assert.equal(bank.filter(({ support }) => support.titre === 'Le jeu du corps').length, 1)
  const base = { ...defaultPage('santé'), topic: 'sante-corps', exerciseType: 'sante-corps-ce-a1', count: 8 }
  for (const exercise of bank) {
    assert.equal(exercise.questions.length, 8)
    assert.equal(new Set(exercise.questions.map(({ enonce }) => enonce)).size, 8)
    assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
    assert(exercise.questions.every(({ formes }) => formes.lignes.reponse_modele))
    const pages = buildWorksheets([{ ...base, santeBodyTextId: exercise.id, tcfFormModes: [undefined, 'lignes'] }], 42)
    assert.equal(pages[0].title, `Parties du corps (${exercise.niveau === 'A1-A2' ? 'A2' : 'A1'})`)
    const items = pages.flatMap(({ items }) => items)
    assert.equal(items[0].tcf.exercise.id, exercise.id)
    assert.equal(items[1].tcf.kind, 'lignes')
    assert.equal(items.filter(({ tcf }) => tcf.kind === 'qcm').length, 7)
    for (const question of exercise.questions) {
      for (const choice of question.formes.qcm_image?.choix ?? []) await access(join('public', choice.image))
    }
  }
})

test('les activités d’anatomie conservent toutes leurs questions sur leurs feuilles A4', () => {
  const base = { ...defaultPage('santé'), count: 10, questionGapPx: 50 }
  const population = (items) => items.flatMap(({ santePractice: task }) =>
    task?.kind === 'gender' ? task.entries : task?.kind === 'match' ? task.left
      : task?.kind === 'number-table' ? task.rows : [task])
  for (const [topic, level] of [['corps', 'a1'], ['visage', 'a1'], ['organes', 'a2']]) {
    for (const kind of ['genre', 'relier', 'singulier', 'definition']) {
      const config = { ...base, topic: 'sante-' + topic, exerciseType: `sante-${topic}-${kind}-${level}` }
      const pages = buildWorksheets([config], 42)
      assert.deepEqual(population(pages.flatMap(({ items }) => items)), population(buildPage(config, 42).items))
      assert(pages.every(({ configIndex }) => configIndex === 0))
    }
  }
})

test('les douze questions courtes tiennent ensemble sur la deuxième feuille A4', () => {
  const base = { ...defaultPage('santé'), topic: 'sante-corps', columns: 1, count: 12 }
  for (const kind of ['articles', 'singulier', 'pluriel']) {
    const last = { ...base, exerciseType: `sante-corps-${kind}-a1`, questionGapPx: 25 }
    const pages = buildWorksheets([{ ...base, exerciseType: 'sante-corps-theorie-a1' }, last], 42)
    assert.deepEqual(pages.map(({ configIndex }) => configIndex), [0, 1], kind)
    const items = pages[1].items
    assert.equal(kind === 'articles' ? items.length : items[0].santePractice.rows.length, 12, kind)
  }
})

test('les CE illustrées conservent les questions et les sauts manuels', async () => {
  const { ceArtFor } = await server.ssrLoadModule('/src/tcf/ce-art.ts')
  const formats = new Set()
  for (const exercise of Object.values(bodyGameBank).flat()) {
    const artwork = ceArtFor(exercise)
    assert(artwork, exercise.id)
    formats.add(artwork.genre)
    await access(join('public', artwork.src))
  }
  assert.deepEqual([...formats].sort(), ['affiche', 'email', 'whatsapp'])
  const config = { ...defaultPage('santé'), topic: 'sante-corps', exerciseType: 'sante-corps-ce-a1',
    count: 8, tcfCeFormat: 'image' }
  const regular = buildWorksheets([config], 42)
  assert.deepEqual(regular.map(({ items }) => items.length), [3, 3, 3])
  const pages = buildWorksheets([{ ...config, tcfPageBreakAfter: [true, false, true] }], 42)
  assert.equal(pages[0].cePosterSheet, true)
  assert.equal(pages[0].cePosterLandscape, false)
  assert.equal(pages[0].items.length, 1)
  assert.equal(pages[1].items.length, 2)
  assert.equal(pages.slice(1).flatMap(({ items }) => items).length, 8)
})

test('la production écrite charge le support choisi', async () => {
  const bank = Object.values(bodyWritingBank).flat()
  assert.equal(bank.length, 25)
  assert.equal(new Set(bank.map(({ scene }) => scene)).size, 25)
  assert.deepEqual(new Set(bank.map(({ type_exercice }) => type_exercice)), new Set(['question_texte', 'formulaire', 'sms_reponse', 'email_reponse']))
  const base = { ...defaultPage('santé'), topic: 'sante-corps', count: 1 }
  for (const exercise of bank) {
    assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
    const sheet = buildPage({ ...base, exerciseType: 'sante-corps-pe-a1', santeBodyTextId: exercise.id }, 42)
    assert(sheet.items.every(({ tcfExerciseId }) => tcfExerciseId === exercise.id))
    assert(sheet.items.at(-1).tcfPeEvaluation)
  }
})

test('les productions orales de Santé comptent dix sujets par thème et soixante en soins', async () => {
  for (const { id: topic } of catalog.SANTE_TOPICS) {
    const exerciseType = oral.santeOralType(topic)
    const menu = catalog.SANTE_EXERCISE_TYPES.filter(type => type.topic === topic && catalog.santeActivityCompetence(type.id) === 'PO')
    assert.deepEqual(menu.map(({ id, label }) => [id, label]), [[exerciseType, 'Production orale']])
    const bank = oral.santeOralBank(exerciseType)
    const expectedCount = topic === 'sante-soins' ? 60 : 10
    assert.equal(bank.length, expectedCount)
    assert.equal(new Set(bank.map(exercise => exercise.scene)).size, expectedCount)
    assert.equal(new Set(bank.map(exercise => exercise.support.images.join('|'))).size, expectedCount)
    if (topic === 'sante-soins') {
      for (const { id } of oral.santeCareOralGroups) {
        const { sujets } = JSON.parse(await readFile(`docs/sciences-sante/po-illustree-${id}-medias.json`, 'utf8'))
        assert.equal(sujets.length, 10)
        for (const subject of sujets) {
          const exercise = bank.find(({ id }) => id === subject.id)
          assert(exercise, subject.id)
          assert.deepEqual(exercise.support.images, subject.images.map(({ src }) => src))
          assert(exercise.support.repliques.some(({ locuteur, texte }) => locuteur === 'eleve' && texte))
        }
      }
    }
    for (const exercise of bank) {
      assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
      const expected = exercise.niveau === 'A0-A1' ? 4 : 1
      assert.equal(exercise.support.images.length, expected)
      assert.equal(new Set(exercise.support.images).size, expected)
      for (const image of exercise.support.images) await access(join('public', image))
      const sheet = buildPage({ ...defaultPage('santé'), topic, exerciseType, santeBodyTextId: exercise.id }, 42)
      assert.equal(sheet.items[0].tcf.exercise.id, exercise.id)
      assert.equal(sheet.items[0].tcf.exercise.type_exercice, 'image_interaction')
    }
  }
})

test('les huit situations de douleur ont chacune une piste et une transcription pour le corrigé', async () => {
  const base = { ...defaultPage('santé'), topic: 'sante-douleurs', exerciseType: catalog.SANTE_PAIN_SITUATION_LISTENING_TYPE,
    count: 8 }
  for (const display of ['texte', 'images']) {
    const tasks = buildPage({ ...base, santePainComprehensionFormat: display }, 42).items.map(({ santePractice }) => santePractice)
    assert.equal(tasks.length, 8)
    assert.equal(new Set(tasks.map(({ audio }) => audio)).size, 8)
    for (const task of tasks) {
      assert.equal(task.kind, 'choice')
      assert.equal(task.display, display)
      assert(task.transcript)
      assert(task.prompt.endsWith('?'))
      assert.equal(task.passage, undefined)
      assert.equal(task.choices.length, 3)
      assert.equal(task.choices.filter(({ correct }) => correct).length, 1)
      assert(task.choices.every(({ image }) => image))
      await access(join('public', task.audio))
    }
  }
})

test('la compréhension orale garde les pistes choisies et trois formes par question', async () => {
  const base = { ...defaultPage('santé'), topic: 'sante-corps', exerciseType: 'sante-corps-co-a1', count: 3 }
  const frames = (items) => items.flatMap(({ tcf }) => tcf?.kind === 'audio_cadre' ? [tcf] : [])
  for (const [track, text] of [['echauffement', 'Quel bras lever ?'], ['stand', 'Quel organe est présenté en premier ?']]) {
    const sheet = buildPage({ ...base, santeListeningTrack: track, tcfFormModes: [undefined, 'lignes', 'qcm_image'] }, 42)
    const [frame] = frames(sheet.items)
    assert.equal(frame.santeListening, 'document')
    assert.equal(frame.questions[0].enonce, text)
    assert.equal(frame.questions[0].kind, 'lignes')
    assert.equal(frame.questions[1].mode, 'image')
    assert(frame.questions.every(({ formSelect }) => formSelect.filled.length === 3))
    await access(join('public', frame.audioSrc))
  }
  for (const topic of ['corps', 'visage', 'organes']) {
    const config = topic === 'corps' ? { ...base, santeListeningTrack: 'phrases' }
      : { ...base, topic: 'sante-' + topic, exerciseType: `sante-${topic}-ecouter-${topic === 'organes' ? 'a2' : 'a1'}` }
    const ids = anatomyVocabulary[topic].filter(({ audio }) => audio).map(({ id }) => id)
    const pages = buildWorksheets([{ ...config, tcfFormModes: [undefined, 'qcm_texte', 'lignes'], santeListeningPhrases: ids }], 42, 1, { a5: true })
    const rows = frames(pages.flatMap(({ items }) => items))
    assert.equal(rows.length, ids.length)
    for (const [index, row] of rows.entries()) {
      assert.equal(row.santeListening, 'phrases')
      const [question] = row.questions
      assert.equal(question.formModeIndex, index + 1)
      assert.equal(question.formSelect.filled.length, 3)
      assert.equal(question.formSelect.active, ['qcm_texte', 'lignes'][index] ?? 'qcm_image')
      await access(join('public', row.audioSrc))
    }
    if (topic !== 'organes') {
      const support = pages[0].items[0].tcf.exercise.support
      assert(support.transcription.every((text) => /^Sur l’image, on voit .+\.$/.test(text)))
    }
  }
})

test('Santé garde les questions B1 à la suite entre les feuilles et activités', () => {
  const reading = healthReading.santeReadingBank('sante-stress-ce-a2') ?? healthReading.santeReadingBank('sante-stress-ce-b1')
  const support = reading.find(document => document.questions.length === 4)
  assert(support)
  const config = {
    ...defaultPage('santé'),
    topic: 'sante-stress',
    exerciseType: 'sante-stress-ce-b1',
    santeBodyTextId: support.id,
    count: 4,
    extraBlocks: [{ topic: 'sante-stress', exerciseType: 'sante-stress-po-b1', count: 1, columns: 1 }],
  }
  for (const a5 of [false, true]) {
    const pages = buildWorksheets([config], 42, 1, { a5 })
    const reading = pages.slice(0, -1)
    assert(reading.every((sheet) => sheet.blocks[0].sourceBlockIndex === 0))
    assert(pages.every((sheet, index) => sheet.isContinuation === (index > 0)))
    const items = reading.flatMap((sheet) => sheet.items)
    assert.equal(items.filter((item) => item.tcf?.kind === 'support').length, 1)
    assert.deepEqual(items.flatMap(({ tcf }) => tcf?.kind === 'qcm' ? [tcf.numero] : []), [1, 2, 3, 4])
    assert.equal(pages.at(-1).blocks[0].sourceBlockIndex, 1)
    assert.equal(pages.at(-1).items[0].tcf?.exercise?.type_exercice, 'image_interaction')
  }
})
