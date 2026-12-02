import assert from 'node:assert/strict'
import { access } from 'node:fs/promises'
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
let anatomyTexts
let applyType

before(async () => {
  server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
  const [sante, math, generate, validator, anatomy, passages, pageHelpers, access] = await Promise.all([
    server.ssrLoadModule('/src/sante/catalog.ts'),
    server.ssrLoadModule('/src/math/catalog.ts'),
    server.ssrLoadModule('/src/math/generate.ts'),
    server.ssrLoadModule('/src/tcf/validate.ts'),
    server.ssrLoadModule('/src/sante/anatomie.ts'),
    server.ssrLoadModule('/src/sante/anatomie-textes.ts'),
    server.ssrLoadModule('/src/components/generator/page-helpers.ts'),
    server.ssrLoadModule('/src/access.ts'),
  ])
  catalog = sante
  defaultPage = math.defaultPage
  topicsForDomain = math.topicsForDomain
  activeDomains = access.ACTIVE_DOMAIN_OPTIONS
  buildPage = generate.buildPage
  buildWorksheets = generate.buildWorksheets
  validateTcfExercise = validator.validateTcfExercise
  anatomyVocabulary = anatomy.anatomyVocabulary
  anatomyTexts = passages.anatomyTexts
  applyType = pageHelpers.applyType
})

after(() => server?.close())

test('le domaine s’ouvre sur le premier thème et les douze cartes du corps tiennent sur une fiche', async () => {
  for (const { id } of activeDomains) {
    const page = defaultPage(id)
    assert.equal(page.topic, topicsForDomain(id, page.exerciseType)[0]?.id, id)
  }
  const config = defaultPage('santé')
  assert.equal(config.topic, 'sante-corps')
  assert.equal(catalog.SANTE_TOPICS[2].label, 'Organes et tissus')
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
})

test('Sciences et santé has all four competencies at every selectable topic and level', async () => {
  const { SANTE_TOPICS, SANTE_EXERCISE_TYPES, santeLevelsForTopic, santeActivityByType } = catalog
  assert.equal(SANTE_TOPICS.length, 12)
  assert.deepEqual(SANTE_TOPICS.slice(0, 4).map(({ id }) => id),
    ['sante-corps', 'sante-visage', 'sante-organes', 'sante-douleurs'])
  assert.equal(new Set(SANTE_EXERCISE_TYPES.map(({ id }) => id)).size, SANTE_EXERCISE_TYPES.length)
  for (const { id: topic } of SANTE_TOPICS) {
    const types = SANTE_EXERCISE_TYPES.filter((type) => type.topic === topic)
    assert.ok(types.some(({ label }) => label.startsWith(
      ['sante-corps', 'sante-visage', 'sante-organes'].includes(topic) ? 'Vocabulaire' : 'Théorie')), topic)
    for (const level of santeLevelsForTopic(topic)) {
      const group = types.filter(({ id }) => santeActivityByType.get(id).level === level)
      const skills = group.filter(({ label }) => /^(CE|CO|PE|PO) —/.test(label)).map(({ label }) => label.slice(0, 2))
      assert.deepEqual([...new Set(skills)].sort(), ['CE', 'CO', 'PE', 'PO'], `${topic} ${level}`)
    }
  }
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

test('l’anatomie garde les médias, les valeurs par défaut et les corrigés dans les trois sous-thèmes', async () => {
  for (const [family, terms] of Object.entries(anatomyVocabulary)) {
    const topic = 'sante-' + family
    const level = family === 'organes' ? 'A2' : 'A1'
    assert.deepEqual(catalog.santeLevelsForTopic(topic), [level])
    assert.equal(anatomyTexts[family].length, 10)
    for (const term of terms) {
      assert.equal(new Set(term.definitions).size, 3)
      await access(join('public', term.image))
      if (term.audio) await access(join('public', term.audio))
    }
    {
      const draw = (kind, seed = 29) => {
        const id = `${topic}-${kind}-${level.toLowerCase()}`
        const type = catalog.SANTE_EXERCISE_TYPES.find((type) => type.id === id)
        const page = { ...defaultPage('santé'), ...applyType(type), topic, exerciseType: id }
        return buildPage(page, seed).items.map((item) => item.santePractice)
      }
      const [matching] = draw('relier')
      assert.equal(matching.left.length, 6)
      assert.equal(new Set(matching.links).size, 6)
      assert(matching.links.some((value, index) => value !== index))
      const [gender] = draw('genre')
      assert.equal(gender.entries.length, 10)
      assert.equal(new Set(gender.entries.map(({ label }) => label)).size, 10)
      assert.equal(draw('singulier').length, 5)
      assert.equal(draw('pluriel').length, 5)
      for (const task of draw('definition-images')) {
        assert.equal(task.choices.filter((choice) => choice.correct).length, 1)
        assert.equal(new Set(task.choices.map(({ image }) => image.src)).size, 3)
      }
      const [diagram] = draw('reperes-qcm')
      assert(diagram.markers.length >= 2)
      assert(diagram.markers.every((marker) => marker.choices.filter(({ correct }) => correct).length === 1))
      assert.equal(new Set(Array.from({ length: 80 }, (_, seed) => JSON.stringify(draw('texte', seed * 1009 + 29)[0].parts))).size, 10)
    }
  }
})

test('Santé keeps the complete B1 reading and a second activity in multi-page output', () => {
  const config = {
    ...defaultPage('santé'),
    topic: 'sante-stress',
    exerciseType: 'sante-stress-ce-b1',
    extraBlocks: [{ topic: 'sante-stress', exerciseType: 'sante-stress-po-b1', count: 1, columns: 1 }],
  }
  const pages = buildWorksheets([config], 42)
  assert.deepEqual(pages.map((sheet) => sheet.isContinuation), [false, true, true])
  assert.deepEqual(pages.map((sheet) => sheet.blocks[0].sourceBlockIndex), [0, 0, 1])
  assert.equal(pages[0].items.filter((item) => item.tcf?.kind === 'support').length, 1)
  assert.equal(pages.slice(0, 2).flatMap((sheet) => sheet.items.filter((item) => item.tcf?.kind === 'qcm')).length, 4)
  assert.equal(pages[2].items[0].tcf?.kind, 'dialogue')
})
