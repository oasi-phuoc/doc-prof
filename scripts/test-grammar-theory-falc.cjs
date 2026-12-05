const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const { load, root } = require('./gattegno-loader.cjs')

const { GRAMMAIRE_THEORY_DOCS: docs, theoryDocByTypeId } = load(root + '/src/grammaire/theory/index.ts')
const { falcOpenings } = load(root + '/src/grammaire/theory/falc-openings.ts')
const { falcLessonBlocks } = load(root + '/src/grammaire/theory/falc-lesson.ts')
const { falcContextualLessons } = load(root + '/src/grammaire/theory/falc-contextes.ts')
const { falcRevisions } = load(root + '/src/grammaire/theory/falc-revisions.ts')
const { tryGenerateGrammaireBlock } = load(root + '/src/grammaire/generate.ts')
const { theorySpacerDivisor } = load(root + '/src/francais/grammar-theory.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { defaultPage } = load(root + '/src/math/catalog.ts')
const { blockFromPage, insertPageBlocks, removePageBlock } = load(root + '/src/math/page-model.ts')
const { pageForA5Half } = load(root + '/src/components/generator/sheet-format.ts')
const { typeChoicesForBlock } = load(root + '/src/components/generator/generator-derived.ts')
const { linkedGrammarTheoryIds, subthemesForTopicAll } = load(root + '/src/grammaire/exercises/catalog-exercises.ts')
const { buildTopicWorksheetPages } = load(root + '/src/components/generator/usePageNavigation.ts')
const { isGrammaireTheoryType } = load(root + '/src/grammaire/types.ts')
const { grammarScenarios } = load(root + '/src/grammaire/exercises/parcours.ts')
const { validateTcfExercise } = load(root + '/src/tcf/validate.ts')
const { collectWorksheetTranscriptions } = load(root + '/src/tcf/transcriptions.ts')

function leaves(blocks) {
  return blocks.flatMap(block => {
    if (block.kind === 'section') return leaves(block.blocks)
    if (block.kind === 'page' || (block.kind === 'paragraph' && theorySpacerDivisor(block.text))) return []
    return [block]
  })
}

function unitTexts(block) {
  if (block.kind === 'examples') {
    return block.items.flatMap(item => typeof item === 'string' ? [item] : [item.text, item.wrong].filter(Boolean))
  }
  if (block.kind === 'table') return [...block.headers, ...block.rows.flat()]
  return typeof block.text === 'string' ? [block.text] : []
}

function configFor(doc) {
  return { ...defaultPage('grammaire'), topic: doc.topic, exerciseType: doc.typeId, columns: 1, count: 1 }
}

assert.equal(docs.length, 98)
assert.deepEqual(Object.keys(falcOpenings).sort(), docs.map(doc => doc.id).sort())
assert.equal(theoryDocByTypeId['gram-a5-theorie'], theoryDocByTypeId['gram-a4-theorie'])

let sourceBlocks = 0
let revisedTexts = 0
let contextualLessons = 0
let imagePlaceholders = 0
let illustrationCount = 0
let diagrams = 0
for (const doc of docs) {
  const config = configFor(doc)
  const revisions = falcRevisions[doc.id] ?? {}
  const blocks = falcLessonBlocks(doc)
  const printed = blocks.filter(block => block.kind !== 'page')
  assert(!blocks.some(block => block.kind === 'section'), doc.typeId)
  assert(printed[1].kind === 'table' || printed[1].kind === 'image-row', doc.typeId)
  assert(printed[2].text.trim(), doc.typeId)
  if (printed[1].kind === 'table') diagrams++
  const practices = printed.filter(block => block.kind === 'practice')
  assert.equal(practices.length, 1, doc.typeId)
  for (const item of practices[0].items) {
    assert(item.prompt.split('___').length === 2 && item.answer && item.explanation, doc.typeId)
  }
  for (const visual of printed.filter(block => block.kind === 'image-row')) {
    for (const scene of visual.cells) {
      assert(scene.alt && scene.caption, doc.typeId)
      if (scene.src) {
        assert(fs.statSync(path.join(root, 'public', scene.src)).size > 0, scene.src)
        illustrationCount++
      } else {
        assert(scene.example, doc.typeId)
        imagePlaceholders++
      }
    }
  }

  const contextual = falcContextualLessons[doc.id]
  if (contextual) {
    contextualLessons++
    assert.deepEqual(printed[1], contextual.comparison)
    assert.deepEqual(printed.find(block => block.kind === 'practice'), contextual.practice)
    assert.equal(contextual.comparison.cells.length, 2)
  } else {
    const source = leaves(doc.blocks)
    const retained = printed.filter((block, index) => index !== 1 && index !== 2 && block.kind !== 'practice' &&
      !(block.kind === 'heading' && block.sub && block.text === falcOpenings[doc.id].reference))
    assert.equal(retained.length, source.length, doc.typeId)
    const originalStrings = new Set(source.flatMap(unitTexts))
    for (const key of Object.keys(revisions)) assert(originalStrings.has(key), `reformulation sans source dans ${doc.typeId}: ${key}`)
    revisedTexts += Object.keys(revisions).length
    sourceBlocks += source.length
    for (const [index, old] of source.entries()) {
      const active = retained[index]
      const expected = unitTexts(old).map(text => (revisions[text] ?? text).replace(/^\{c\}Attention\s*:\s*\{\/c\}\s*/u, ''))
      assert.deepEqual(unitTexts(active), expected, `${doc.typeId} bloc ${index}`)
    }
  }

  const readBlocks = sheets => sheets.flatMap(sheet => sheet.items.map(item => item.theoryBlock))
  const a4 = buildWorksheets([config], 1)
  const a5 = buildWorksheets([pageForA5Half(config, 'left')], 1)
  if (doc.id === 'm2') {
    assert.equal(a4.length, 2, doc.typeId)
    assert.deepEqual(readBlocks(a4), readBlocks(a5), doc.typeId)
    const active = a4.flatMap(sheet => sheet.items)
    assert(active.every(item => item.grammarStudy?.strict && item.noPoints && item.answer === ''))
    assert(!active.some(item => item.theoryBlock.kind === 'practice'))
    assert.deepEqual([...new Set(active.map(({ studyTheoryRole }) => studyTheoryRole).filter(Boolean))],
      ['objective', 'words', 'recall', 'discovery', 'rule', 'example', 'practice', 'warning', 'summary'])
    const conjugation = active.find(item => item.grammarStudy.layout === 'forms' && item.theoryBlock.kind === 'table').theoryBlock
    assert.deepEqual(conjugation.rows.map(row => row[1].replace(/\{\/?verbe\}/gu, '')), ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'])
    assert.equal(conjugation.illustrations.length, 6)
  } else {
    assert.deepEqual(readBlocks(a4), printed, doc.typeId)
    assert.deepEqual(readBlocks(a5), printed, doc.typeId)
    assert.deepEqual(a4.flatMap(sheet => sheet.items.map(item => item.grammarTheoryPart).filter(Boolean)),
      ['title', 'discovery', 'rule', 'practice'], doc.typeId)
  }
  assert(a4.every(sheet => sheet.items.at(-1).theoryBlock.kind !== 'heading'), doc.typeId)
  assert(a5.every(sheet => sheet.items.at(-1).theoryBlock.kind !== 'heading'), doc.typeId)
  assert(a4.every(sheet => sheet.items.every(item => item.grammarTheoryFalc)), doc.typeId)
  assert(a4.length <= 2, doc.typeId)

  const route = buildTopicWorksheetPages('grammaire', config, () => ({}))
  assert(route.some(page => page.exerciseType === doc.typeId), doc.typeId)
  const taught = new Set()
  for (const { topic, exerciseType } of route) {
    if (isGrammaireTheoryType(exerciseType)) taught.add(exerciseType)
    else for (const id of linkedGrammarTheoryIds(topic, exerciseType)) {
      assert(taught.has(id), `${id} doit précéder ${exerciseType}`)
    }
  }
}

const map = theoryDocByTypeId['gram-e6-theorie']
assert.equal(falcLessonBlocks(map)[1].cells.length, 2)

const etre = configFor(theoryDocByTypeId['gram-m2-theorie'])
const oldBreaks = [false, false, false, false, true, false]
const legacyItems = tryGenerateGrammaireBlock({ ...etre, tcfPageBreakAfter: oldBreaks }, 1).items
assert.equal(legacyItems.length, oldBreaks.length)
assert(legacyItems.some(item => item.theoryBlock?.kind === 'section'))
const previousFalc = falcLessonBlocks(theoryDocByTypeId[etre.exerciseType]).filter(block => block.kind !== 'page')
const previousBreaks = previousFalc.map((_, index) => index === 5)
const previousItems = tryGenerateGrammaireBlock({ ...etre, tcfPageBreakAfter: previousBreaks }, 1).items
assert.deepEqual(previousItems.map(item => item.theoryBlock), previousFalc)
assert(previousItems.every(item => !item.grammarStudy))
const libreItems = structuredClone(legacyItems)
libreItems[1].theoryBlock.text = 'J’habite près de la gare.'
const reopened = buildWorksheets([{
  ...etre,
  libreItems: JSON.parse(JSON.stringify(libreItems)),
  tcfPageBreakAfter: oldBreaks,
}], 1)
assert.deepEqual(reopened.flatMap(sheet => sheet.items), JSON.parse(JSON.stringify(libreItems)))
assert.equal(reopened.length, 2)

const greetings = configFor(theoryDocByTypeId['gram-b2-theorie'])
const withImage = JSON.parse(JSON.stringify(buildWorksheets([greetings], 1).flatMap(sheet => sheet.items)))
const scene = withImage.find(item => item.theoryBlock.kind === 'image-row').theoryBlock.cells[1]
scene.src = ''
assert.deepEqual(buildWorksheets([{ ...greetings, libreItems: withImage }], 1).flatMap(sheet => sheet.items), withImage)
scene.src = '/lib/images/exemple-de-remplacement.png'
assert.deepEqual(buildWorksheets([{ ...greetings, libreItems: withImage }], 1).flatMap(sheet => sheet.items), withImage)

const practice = { ...etre, topic: 'gram-espace', exerciseType: 'gram-ex-e1-qcm-verbe' }
const mixed = buildWorksheets([{ ...practice, tcfPageBreakAfter: [false, false], extraBlocks: [etre, practice] }], 1)
const mixedTheory = mixed.filter(sheet => sheet.blocks[0].sourceBlockIndex === 1)
assert.deepEqual(mixedTheory.flatMap(sheet => sheet.items), buildWorksheets([etre], 1).flatMap(sheet => sheet.items))
assert.equal(mixed[0].blocks[0].sourceBlockIndex, 0)
assert.equal(mixed.at(-1).blocks[0].sourceBlockIndex, 2)

const mapTheory = configFor(map)
const mapExercise = buildTopicWorksheetPages('grammaire', mapTheory, () => ({}))
  .find(page => linkedGrammarTheoryIds(page.topic, page.exerciseType).includes(map.typeId))
assert(mapExercise)
const mapWorksheet = { ...mapExercise, extraBlocks: [blockFromPage({ ...mapExercise, contentSeed: 23 })] }
const printedExercises = (page) => buildWorksheets([page, mapExercise], 42)
  .flatMap(sheet => sheet.blocks.filter(block => block.exerciseIndex !== 0)
    .map(({ exerciseIndex, items }) => ({ exerciseIndex, items })))
const inserted = insertPageBlocks(mapWorksheet, 0, [{ ...blockFromPage(mapTheory), exerciseNo: 0 }])
assert(printedExercises(mapWorksheet).every(block => block.items.length > 0))
assert.equal(buildWorksheets([inserted], 42)[0].blocks[0].exerciseIndex, 0)
assert.deepEqual(printedExercises(inserted), printedExercises(mapWorksheet))
assert.deepEqual(printedExercises(removePageBlock(inserted, 0, [0, 1, 2])), printedExercises(mapWorksheet))

for (const { type, subthemeId, stages } of grammarScenarios) {
  const subtheme = subthemesForTopicAll(type.topic).find(subtheme => subtheme.id === subthemeId)
  assert(subtheme, `${type.id} — sous-thème introuvable`)
  const choices = typeChoicesForBlock('grammaire', { topic: type.topic, exerciseType: subtheme.theoryTypeIds[0] })
  assert(choices.some(choice => choice.id === type.id), `${type.id} — absent du menu`)
  assert.deepEqual(stages.map(({ exercise }) => exercise.competence), ['CE', 'CO', 'PE', 'PO'])
  for (const { exercise } of stages) assert.deepEqual(validateTcfExercise(exercise).errors, [])
  const config = { ...defaultPage('grammaire'), topic: type.topic, exerciseType: type.id, count: 1 }
  const pages = buildWorksheets([config], 2)
  assert.deepEqual(pages.map(page => page.blocks[0].title), stages.map(stage => stage.title))
  assert.equal(pages[1].items.filter(item => item.audioSrc).length, 1)
  assert.equal(collectWorksheetTranscriptions(pages).length, 1)
  assert.deepEqual(buildWorksheets([pageForA5Half(config, 'left')], 2).map(page => page.items), pages.map(page => page.items))
}

console.log(JSON.stringify({ fiches: docs.length, contextualLessons, diagrams, illustrationCount, imagePlaceholders, sourceBlocks, revisedTexts, compatibility: 'catalogue, double A5, ancien Libre, image Libre et fiche mixte' }))
