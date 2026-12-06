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
  assert.equal(catalog.SANTE_TOPICS[4].label, 'Organes et tissus')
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
  assert.equal(SANTE_TOPICS.length, 14)
  const displayedTopics = SANTE_TOPICS.filter(({ id }) => [
    'sante-hygiene', 'sante-alimentation', 'sante-sante-mentale', 'sante-bien-etre', 'sante-stress',
  ].includes(id)).map(({ id, label }) => `${catalog.santeThemeDisplayLevels[id]} - ${label}`)
  assert.deepEqual(displayedTopics, [
    'A2 - Hygiène corporelle', 'A2 - Habitudes alimentaires',
    'B1 - Santé mentale', 'B1 - Bien-être et mal-être', 'B1 - Gestion du stress',
  ])
  assert.deepEqual(SANTE_TOPICS.slice(0, 5).map(({ id }) => id),
    ['sante-corps', 'sante-visage', 'sante-douleurs', 'sante-maladies', 'sante-organes'])
  assert.equal(new Set(SANTE_EXERCISE_TYPES.map(({ id }) => id)).size, SANTE_EXERCISE_TYPES.length)
  for (const { id: topic } of SANTE_TOPICS) {
    const types = SANTE_EXERCISE_TYPES.filter((type) => type.topic === topic)
    const startsWithVocabulary = ['sante-corps', 'sante-visage', 'sante-maladies', 'sante-organes'].includes(topic)
    assert.ok(types.some(({ id, label }) => startsWithVocabulary
      ? label.startsWith('Vocabulaire')
      : catalog.isSanteTheoryType(id) && !label.startsWith('Théorie')), topic)
    const skills = types.map(({ id }) => santeActivityCompetence(id)).filter(Boolean)
    assert.deepEqual([...new Set(skills)], ['CO', 'CE', 'PE', 'PO'], topic)
    if (topic === 'sante-dentiste') assert.equal(skills.filter(skill => skill === 'CO').length, 3)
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

test('la fiche complète de santé place les types visibles sur des pages séparées', async () => {
  const { buildTopicWorksheetPages } = await server.ssrLoadModule('/src/components/generator/usePageNavigation.ts')
  const parent = {
    ...defaultPage('santé'), topic: 'sante-douleurs', exerciseType: 'sante-douleurs-theorie-a1',
  }
  const pages = buildTopicWorksheetPages('santé', parent, () => ({ questionGapPx: 20 }))
  assert.equal(pages[0].exerciseType, parent.exerciseType)
  assert.ok(pages.length > 7)
  assert.equal(new Set(pages.map(({ exerciseType }) => exerciseType)).size, pages.length)
  assert.deepEqual(pages.map(({ exerciseType }) => catalog.santeActivityCompetence(exerciseType)).filter(Boolean),
    ['CO', 'CE', 'PE', 'PO'])
  for (const page of pages) {
    assert.equal(page.topic, parent.topic)
    assert.equal(page.questionGapPx, 20)
    assert.ok(!page.extraBlocks?.length)
  }
  const worksheets = buildWorksheets(pages, 42)
  assert.equal(new Set(worksheets.map(({ configIndex }) => configIndex)).size, pages.length)
  assert.ok(worksheets.every(({ blocks, configIndex }) =>
    blocks.every(({ exerciseType }) => exerciseType === pages[configIndex].exerciseType)))
})

test('les théories de Santé conservent les notions et les illustrations de chaque leçon', async () => {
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
      if (['sante-soins-deplacements-theorie-a1', 'sante-specialistes-deplacements-theorie-a1'].includes(type.id)) {
        assert(sheets[0].items.some(({ theoryBlock }) => theoryBlock?.kind === 'table'))
        continue
      }
      if (type.id === 'sante-maladies-symptomes-theorie-a1') {
        assert(sheets[0].items[0].mathTheory.words.every(([, , , image]) => image?.src))
        continue
      }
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

test('les thèmes proposent leurs banques de lecture et de production écrite', async () => {
  const artworks = (await server.ssrLoadModule('/src/sante/ce-art.json')).default
  const { ceArtFor } = await server.ssrLoadModule('/src/tcf/ce-art.ts')
  const { dailyLifeReadings } = await server.ssrLoadModule('/src/sante/daily-life-reading.ts')
  const { dailyLifeWriting } = await server.ssrLoadModule('/src/sante/daily-life-writing.ts')
  for (const { id: topic } of catalog.SANTE_TOPICS) {
    const reading = healthReading.santeReadingsForTopic(topic)
    const exerciseType = healthWriting.santeWritingType(topic)
    const writing = healthWriting.santeWritingBank(exerciseType)
    const b1Theme = ['sante-sante-mentale', 'sante-bien-etre', 'sante-stress'].includes(topic)
    const a2ThemeCount = { 'sante-hygiene': 42, 'sante-alimentation': 40 }[topic]
    const readingCount = a2ThemeCount ?? (b1Theme ? 29 : 25)
    const writingCount = { 'sante-maladies': 28, 'sante-specialistes': 26 }[topic] ?? readingCount
    assert.equal(new Set(reading.map(doc => doc.support.texte)).size, readingCount, topic)
    assert.equal(new Set(writing.map(doc => doc.id)).size, writingCount, topic)
    if (a2ThemeCount) {
      const a2Readings = reading.filter(({ niveau }) => niveau === 'A1-A2')
      assert.equal(a2Readings.length, 25, topic)
      assert.equal(writing.filter(({ niveau }) => niveau === 'A1-A2').length, 25, topic)
      assert.deepEqual(new Set(a2Readings.map(document => ceArtFor(document)?.genre)), new Set(['affiche', 'publicite']), topic)
      const shortTopic = topic.slice('sante-'.length)
      for (const { id } of dailyLifeReadings[shortTopic]) {
        const exercise = reading.find(document => document.id === id)
        assert.equal(exercise?.questions.length, 4, id)
        assert(exercise.questions.every(({ formes }) => formes?.lignes?.reponse_modele), id)
        assert.deepEqual(validateTcfExercise(exercise).errors, [], id)
      }
      for (const { id, support } of dailyLifeWriting[shortTopic]) {
        const words = support.reponse_modele.trim().split(/\s+/).length
        assert(words >= support.nb_mots.min && words <= support.nb_mots.max, id)
      }
    }
    if (b1Theme) {
      const b1Readings = reading.filter(({ niveau }) => niveau === 'A2-B1')
      assert.equal(b1Readings.length, 5, topic)
      for (const exercise of b1Readings) {
        assert.equal(exercise.questions.length, 4, exercise.id)
        assert(exercise.questions.every(({ formes }) => formes?.lignes?.reponse_modele), exercise.id)
        assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
      }
      const newWriting = writing.filter(({ niveau, id }) => niveau === 'A2-B1' && id.startsWith(`ss-pe-${topic.slice(6)}-b1-`))
      assert.equal(newWriting.length, 4, topic)
      assert(writing.filter(({ niveau }) => niveau === 'A2-B1').length >= 5, topic)
      assert(newWriting.some(({ support }) => support.email), topic)
      assert(newWriting.some(({ type_exercice }) => type_exercice === 'sms_reponse'), topic)
      for (const { id, support } of newWriting) {
        const words = support.reponse_modele.trim().split(/\s+/).length
        assert(words >= support.nb_mots.min && words <= support.nb_mots.max, id)
      }
    }
    if (topic === 'sante-dentiste') {
      assert(reading.every(({ niveau, questions }) => niveau === 'A0-A1' && questions.length === 4))
      assert(writing.every(({ niveau }) => niveau === 'A0-A1'))
      assert.equal(writing.filter(({ type_exercice }) => type_exercice === 'formulaire').length, 4)
    }
    if (topic === 'sante-soins' || topic === 'sante-pharmacie') {
      const addedReadings = reading.filter(({ id }) => id.startsWith(`${topic}-ce-`) && id !== 'sante-soins-ce-a1')
      assert.equal(addedReadings.length, topic === 'sante-soins' ? 4 : 20)
      assert(addedReadings.every(({ niveau, questions }) => niveau === 'A0-A1' && questions.length === 4))
      assert(writing.some(({ type_exercice }) => type_exercice === 'formulaire'))
      for (const { support } of writing) {
        if ('reponse_modele' in support) assert(support.reponse_modele?.trim() && !support.reponse_modele.includes('Repères tirés du document'))
      }
    }
    const writingPrompts = writing.map(doc => JSON.stringify([
      doc.support.consigne ?? doc.consigne,
      doc.type_exercice === 'image_question' ? doc.support.image : undefined,
    ]))
    assert.equal(new Set(writingPrompts).size, writingCount, topic)
    assert.equal(new Set(reading.map(doc => artworks.find(art => art.id === doc.id)?.genre).filter(Boolean)).size, a2ThemeCount ? 4 : 3, topic)
    for (const document of reading) {
      if (document.support.tableau_vrai_faux) continue
      const artwork = artworks.find(art => art.id === document.id)
      assert(artwork && ceArtFor(document), document.id)
      assert(artwork.height < 1754, document.id)
      await access(join('public', artwork.src))
    }
    if (topic === 'sante-pharmacie') {
      assert(writing.some(({ type_exercice }) => type_exercice === 'dialogue_a_completer'), topic)
    }
    assert(writing.some(doc => doc.type_exercice === 'email_reponse' ||
      doc.type_exercice === 'question_texte' && doc.support.email), topic)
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
  assert.deepEqual(types.filter(({ id }) => catalog.isSanteTheoryType(id)).map(({ id }) => id), ['sante-douleurs-theorie-a1'])
  for (const level of ['A1', 'A2']) {
    const exerciseType = `sante-douleurs-theorie-${level.toLowerCase()}`
    const page = { ...defaultPage('santé'), topic, exerciseType, count: 1, columns: 1 }
    for (const a5 of [false, true]) {
      const sheets = buildWorksheets([page], 42, 1, { a5 })
      assert.equal(sheets.length, level === 'A1' ? 2 : 4)
      assert(sheets.every(({ isContinuation }, index) => isContinuation === (index > 0)))
      assert.deepEqual(sheets.map(({ blocks }) => blocks[0].mathStudyPage), level === 'A1' ? [1, 2] : [1, 2, 1, 2])
      for (const sheet of sheets) {
        const [item] = sheet.items
        assert.equal(sheet.items.length, 1)
        assert.equal(sheet.title, 'Blessures et douleurs')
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
  assert.deepEqual([...buildPage(config, 42).instruction.matchAll(/\[\[em\]\](.*?)\[\[\/em\]\]/g)].map(match => match[1]),
    ['à la', 'au', 'à l’', 'aux'])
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
  const oldInstruction = 'Complétez les phrases avec « à la », « au », « à l’ » ou « aux ».'
  assert.equal(normalizeLegacySanteBlock({ ...config, libreInstruction: oldInstruction }).libreInstruction, undefined)
  for (const columns of [1, 2]) {
    const [sheet] = buildWorksheets([{ ...config, columns }], 42)
    assert.equal(sheet.blocks[0].columns, columns)
    assert.deepEqual(sheet.items, text)
  }
})

test('les exercices sur une douleur gardent des pronoms, des choix et des supports cohérents', async () => {
  const base = { ...defaultPage('santé'), topic: 'sante-douleurs', count: 6 }
  const build = (kind, extra) => buildPage({ ...base, exerciseType: `sante-douleurs-${kind}-a1`, ...extra }, 42)
  const [vocab] = build('vocabulaire').items
  assert.equal(vocab.layout, 'vocab-table')
  assert.equal(vocab.vocabEntries.length, 12)
  for (const { imageSrc, audioSrc } of vocab.vocabEntries) {
    await access(join('public', imageSrc))
    if (audioSrc) await access(join('public', audioSrc))
  }
  const writing = build('mal-image')
  assert.match(writing.instruction, /avec « avoir mal à »/)
  assert.equal(new Set(writing.items.map(({ santePractice }) => santePractice.prompt)).size, 6)
  for (const { santePractice, answer } of writing.items) {
    assert(answer.startsWith(santePractice.prompt === 'Je' ? 'J’ai mal' : `${santePractice.prompt} `))
  }
  assert(build('mal-situation').items.every(({ santePractice }) => /\(\[\[c\]\].+\[\[\/c\]\]\)$/.test(santePractice.prompt)))
  assert(build('mal-comprendre').items.every(({ santePractice }) => santePractice.display === 'images' &&
    santePractice.choices.every(({ image }) => image?.src)))
  assert(build('mal-comprendre', { santePainComprehensionFormat: 'texte' }).items.every(({ santePractice }) => santePractice.display === 'texte'))
  for (const { santePractice, answer } of build('mal-ecouter').items) {
    assert(santePractice.audio)
    assert.equal(santePractice.choices.length, 3)
    assert.equal(santePractice.choices.find(({ correct }) => correct).value, answer)
    assert(santePractice.choices.every(({ value }) => /^l(?:e |a |es |’)/.test(value)))
  }
})

test('le message à rédiger après une sortie est réservé au corrigé', () => {
  const topic = 'sante-douleurs'
  const exerciseType = healthWriting.santeWritingType(topic)
  const id = 'ss-pe-sante-douleurs-lecture-13'
  const exercise = healthWriting.santeWritingBank(exerciseType).find(exercise => exercise.id === id)
  assert.equal(exercise.type_exercice, 'question_texte')
  assert.equal(exercise.support.email.a, 'Lina')
  assert.match(exercise.support.consigne, /où vous retrouver/)
  assert.doesNotMatch(exercise.support.consigne, /17 heures|gymnase/)
  const sheet = buildPage({ ...defaultPage('santé'), topic, exerciseType, santeBodyTextId: id }, 42)
  const response = sheet.items.find(({ tcf }) => tcf?.kind === 'ecriture').tcf
  assert.match(response.reponseModele, /l’arrêt devant le gymnase à 17 heures/)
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
    const qcm = draw('definition')
    assert.deepEqual(draw('definition', { santeDefinitionFormat: 'definition' }), qcm)
    assert.deepEqual(draw('definition', { santeDefinitionFormat: 'definition-qcm' }), qcm)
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

test('les productions orales séparent les banques du médecin, du dentiste et de la pharmacie', async () => {
  for (const { id: topic } of catalog.SANTE_TOPICS) {
    const exerciseType = oral.santeOralType(topic)
    const menu = catalog.SANTE_EXERCISE_TYPES.filter(type => type.topic === topic && catalog.santeActivityCompetence(type.id) === 'PO')
    assert.deepEqual(menu.map(({ id, label }) => [id, label]), [[exerciseType, 'Production orale']])
    const bank = oral.santeOralBank(exerciseType)
    const b1Theme = ['sante-sante-mentale', 'sante-bien-etre', 'sante-stress'].includes(topic)
    const a2Theme = ['sante-hygiene', 'sante-alimentation'].includes(topic)
    const expectedCount = { 'sante-soins': 39, 'sante-pharmacie': 20 }[topic] ?? (b1Theme ? 13 : a2Theme ? 30 : 10)
    assert.equal(bank.length, expectedCount)
    if (b1Theme) assert.equal(bank.filter(({ niveau }) => niveau === 'A2-B1').length, 3, topic)
    if (a2Theme) assert.equal(bank.filter(({ niveau }) => niveau === 'A1-A2').length, 25, topic)
    assert.equal(new Set(bank.map(exercise => exercise.scene)).size, expectedCount)
    assert.equal(new Set(bank.map(exercise => exercise.support.images.join('|'))).size, expectedCount)
    if (topic === 'sante-dentiste') {
      assert(bank.every(({ niveau, support }) => niveau === 'A0-A1' && support.images.length === 4))
      assert.equal(new Set(bank.flatMap(({ support }) => support.images)).size, 40)
    }
    if (topic === 'sante-soins' || topic === 'sante-pharmacie') {
      for (const { id } of oral.santeCareOralGroups) {
        if (id.startsWith('pharmacie-') !== (topic === 'sante-pharmacie')) continue
        const { sujets } = JSON.parse(await readFile(`docs/sciences-sante/po-illustree-${id}-medias.json`, 'utf8'))
        assert.equal(sujets.length, 10)
        for (const subject of sujets) {
          if (subject.id === 'ss-po-consultation-05') continue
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

test('les pistes TCF et Grammaire réutilisées sont chargées dans le bon thème', async () => {
  const { santeReusedListeningActivities } = await server.ssrLoadModule('/src/sante/reused-listening.ts')
  const { santeExerciseForType } = await server.ssrLoadModule('/src/sante/generate.ts')
  const reused = new Set()
  for (const activity of santeReusedListeningActivities) {
    const topic = `sante-${activity.topic}`
    const exerciseType = `sante-${activity.id}`
    assert(catalog.SANTE_EXERCISE_TYPES.some(type => type.id === exerciseType && type.topic === topic), exerciseType)
    const exercise = santeExerciseForType(exerciseType)
    assert.equal(exercise?.competence, 'CO', exerciseType)
    assert.deepEqual(validateTcfExercise(exercise).errors, [], exercise.id)
    assert(exercise.questions.length > 0 && exercise.support.transcription?.length, exercise.id)
    const sheet = buildPage({ ...defaultPage('santé'), topic, exerciseType }, 42)
    const item = sheet.items.find(({ tcf }) => tcf?.kind === 'audio_cadre')
    assert.equal(item?.tcf.audioSrc, exercise.support.audio, exercise.id)
    assert(/^\/lib\/audio\/(tcf|grammaire)\//.test(item.tcf.audioSrc), exercise.id)
    await access(join('public', item.tcf.audioSrc))
    reused.add(item.tcf.audioSrc)
  }
  const { editoListeningSources } = await server.ssrLoadModule('/src/tcf/edito-listening.ts')
  const healthTracks = editoListeningSources.filter(({ healthTheme }) => healthTheme)
  assert.equal(reused.size, 11 + healthTracks.length)
  for (const { exercise, healthTheme, level, source } of healthTracks) {
    if (level !== 'B1') continue
    const block = catalog.normalizeLegacySanteBlock({
      ...defaultPage('santé'), topic: `sante-${healthTheme}`,
      exerciseType: `sante-${healthTheme}-co-edito-${source.filename.slice(0, 3)}-b1`,
    })
    assert.equal(santeExerciseForType(block.exerciseType)?.id, exercise.id)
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

test('les fiches de symptômes filtrent les maladies et séparent les pages', async () => {
  const base = { ...defaultPage('santé'), topic: 'sante-maladies', exerciseType: 'sante-maladies-symptomes-theorie-a1' }
  const sheets = buildWorksheets([{ ...base, santeDiseaseIds: ['rhume', 'grippe', 'bronchite'] }], 42)
  assert.equal(sheets.length, 3)
  for (const { title, items: [item] } of sheets) {
    assert.equal(title, 'Maladies et symptômes')
    assert.deepEqual(item.mathTheory.steps, [])
    for (const [, , , image] of item.mathTheory.words) await access(join('public', image.src))
  }
  assert.deepEqual(sheets.map(({ items }) => items[0].mathTheory.heading), ['Le rhume', 'La grippe', 'La bronchite'])
  assert.equal(sheets[0].items[0].mathTheory.words[0][1], 'J’ai de la peine à respirer par le nez.')
  const vocabulary = buildPage({ ...base, exerciseType: 'sante-maladies-vocabulaire-a1' }, 42).items[0].vocabEntries
  assert.equal(vocabulary.length, 12)
  assert.equal(new Set(vocabulary.map(({ imageSrc }) => imageSrc)).size, 12)
  const newLessons = buildWorksheets([{ ...base, santeDiseaseIds: ['sinusite', 'conjonctivite'] }], 42)
  assert.deepEqual(newLessons.map(({ items }) => items[0].mathTheory.heading), ['La sinusite', 'La conjonctivite'])
  const gaps = buildPage({ ...base, exerciseType: 'sante-maladies-texte-a1', count: 52 }, 42).items
  assert.equal(gaps.length, 52)
  assert(gaps.every(({ santePractice }) => santePractice.parts.every(({ blank, clue }) => !blank || clue?.letters && clue.image)))
  assert(!catalog.SANTE_EXERCISE_TYPES.some(({ id }) => id === 'sante-maladies-genre-a1'))
  const articles = buildPage({ ...base, exerciseType: 'sante-maladies-articles-a1', count: 34 }, 42).items
  assert.equal(articles.length, 34)
  assert(articles.every(({ santePractice }) => santePractice.parts[0].text.length && santePractice.parts[1].text.endsWith('.')))
  const definitions = buildPage({ ...base, exerciseType: 'sante-maladies-definition-a1', count: 6 }, 42).items
  assert(definitions.every(({ santePractice }) => santePractice.choices.every(({ image }) => image?.src)))
})

test('la banque santé fournit 100 phrases et les variantes de forme', () => {
  const types = catalog.SANTE_EXERCISE_TYPES.filter(({ id }) => /-ordre-a[12]$/.test(id))
  assert.equal(types.length, 5)
  const base = { ...defaultPage('santé'), count: 20, columns: 1 }
  const originals = new Set()
  for (const { id, topic } of types) {
    const config = { ...base, exerciseType: id, topic }
    const bank = buildWorksheets([config], 31).flatMap(({ items }) => items)
    assert.equal(bank.length, 20, id)
    for (const { answer, tokens } of bank) {
      originals.add(answer)
      assert(!tokens.some(({ category }) => category === 'adjectif' || category === 'adverbe'))
    }
    const negative = buildPage({ ...config, phrasePolarity: 'negative' }, 31).items
    assert(negative.every(({ answer }) => /(?:\bne |n’).*\bpas\b/.test(answer)))
    const questions = buildPage({ ...config, phraseSentenceType: 'interrogative' }, 31).items
    assert(questions.every(({ answer, phraseQuestion }) => phraseQuestion && answer.endsWith(' ?')))
    assert(new Set(questions.map(({ phraseQuestionForm }) => phraseQuestionForm)).size >= 4, topic)
    assert(questions.some(({ answer }) => /^Qu’est-ce qu[e’]/.test(answer)), topic)
    assert(buildPage({ ...config, phraseVoice: 'passive' }, 31).items.length > 0)
  }
  assert.equal(originals.size, 100)
})

test('médecin, pharmacie et spécialistes chargent leurs banques propres', async () => {
  const topic = 'sante-soins'
  const base = { ...defaultPage('santé'), topic, exerciseType: healthReading.santeReadingType(topic), count: 8 }
  const reading = buildPage({ ...base, santeBodyTextId: 'ss-ce-soins-repousser-rendez-vous-vignon' }, 42).items
  assert.equal(reading.find(({ grammarCoTrueFalse }) => grammarCoTrueFalse)?.grammarCoTrueFalse.length, 6)
  assert.equal(reading.filter(({ tcf }) => tcf?.kind === 'lignes').length, 2)
  const appointment = buildPage({ ...base, exerciseType: healthWriting.santeWritingType(topic), santeBodyTextId: 'sante-soins-pe-appeler-dentiste' }, 42)
  assert(!healthWriting.santeWritingBank(healthWriting.santeWritingType(topic)).some(({ id }) => id === 'sante-soins-pe-appeler-dentiste'))
  assert(appointment.items.some(({ tcf }) => tcf?.kind === 'dialogue'))
  for (const [theme, id, rows] of [
    ['sante-maladies', 'sante-maladies-pe-affiche-grippe', 4],
    ['sante-maladies', 'sante-maladies-pe-affiche-chaleur', 5],
    ['sante-maladies', 'sante-maladies-pe-affiche-bien-sante', 5],
    ['sante-specialistes', 'sante-specialistes-pe-teleconsultation', 6],
  ]) {
    const exerciseType = healthWriting.santeWritingType(theme)
    const exercise = healthWriting.santeWritingBank(exerciseType).find(entry => entry.id === id)
    assert.equal(exercise.questions.length, rows)
    assert.deepEqual(validateTcfExercise(exercise).errors, [])
    await access(join('public', exercise.support.image))
    const [support, ...items] = buildPage({ ...base, topic: theme, exerciseType, santeBodyTextId: id }, 42).items
    assert.equal(support.tcf.exercise.id, id)
    assert.equal(items.length, exercise.support.tableau_vrai_faux ? 1 : rows)
    const sheets = buildWorksheets([{ ...base, topic: theme, exerciseType, santeBodyTextId: id }], 42)
    assert.deepEqual(sheets.map(({ items }) => items.length), [1, exercise.support.tableau_vrai_faux ? 1 : rows])
  }
  const old = catalog.normalizeLegacySanteBlock({ ...base, santeBodyTextId: 'delf-a1v-ce-032' })
  assert.equal(old.topic, 'sante-pharmacie')
  assert.equal(old.exerciseType, healthReading.santeReadingType(old.topic))
  const specialists = catalog.SANTE_EXERCISE_TYPES.filter(({ topic }) => topic === 'sante-specialistes')
  assert.deepEqual(specialists.slice(0, 2).map(({ id }) => id),
    ['sante-specialistes-deplacements-theorie-a1', 'sante-specialistes-vocabulaire-a2'])
  assert.equal(specialists.filter(({ id }) => catalog.isSanteTheoryType(id)).length, 1)
  const oldDental = catalog.normalizeLegacySanteBlock({ ...base, exerciseType: 'sante-soins-dentiste-vocabulaire-a1' })
  assert.equal(oldDental.topic, 'sante-dentiste')
  assert.equal(oldDental.exerciseType, 'sante-dentiste-vocabulaire-a1')
  for (const [theme, type, count] of [
    ['sante-specialistes', 'sante-specialistes-vocabulaire-a2', 16],
    ['sante-dentiste', 'sante-dentiste-vocabulaire-a1', 11],
  ]) {
    const cards = buildPage({ ...base, topic: theme, exerciseType: type }, 42).items.flatMap(item => item.vocabEntries)
    assert.equal(cards.length, count)
    for (const { imageSrc } of cards) await access(join('public', imageSrc))
  }
})
