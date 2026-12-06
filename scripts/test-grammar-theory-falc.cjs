const assert = require('node:assert/strict')
const { load, root } = require('./gattegno-loader.cjs')

const { GRAMMAIRE_THEORY_DOCS: docs, theoryDocByTypeId } = load(root + '/src/grammaire/theory/index.ts')
const { falcOpenings } = load(root + '/src/grammaire/theory/falc-openings.ts')
const { falcLessonBlocks } = load(root + '/src/grammaire/theory/falc-lesson.ts')
const { falcRevisions } = load(root + '/src/grammaire/theory/falc-revisions.ts')
const { tryGenerateGrammaireBlock } = load(root + '/src/grammaire/generate.ts')
const { normalizeTheoryBlocks, theorySpacerDivisor } = load(root + '/src/francais/grammar-theory.ts')
const { buildWorksheets } = load(root + '/src/math/generate.ts')
const { defaultPage, exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { applyType } = load(root + '/src/components/generator/page-helpers.ts')
const { sourceGrammarTheoryItems } = load(root + '/src/grammaire/theory/source-theory.ts')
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
const illustrations = new Set()
for (const doc of docs) {
  const config = configFor(doc)
  // La fiche Être a son guide. Le gabarit source reste accessible pour les recettes existantes.
  if (doc.id === 'm2') {
    config.tcfPageBreakAfter = sourceGrammarTheoryItems(doc).map(item => Boolean(item.theoryPageBreakAfter))
  }
  const a4 = buildWorksheets([config], 1)
  const a5 = buildWorksheets([pageForA5Half(config, 'left')], 1)
  const active = a4.flatMap(sheet => sheet.items)
  const activeA5 = a5.flatMap(sheet => sheet.items)
  const blocks = items => items.map(item => item.theoryBlock)
  assert.deepEqual(blocks(active), blocks(activeA5), doc.typeId)
  assert(active.every(item => item.grammarStudy?.source && item.noPoints && item.answer === ''), doc.typeId)
  assert.deepEqual(active.slice(1, 3).map(item => item.studyTheoryRole), ['objective', 'words'], doc.typeId)
  for (const role of ['discovery', 'rule', 'summary']) {
    assert(active.some(item => item.studyTheoryRole === role), `${doc.typeId} – ${role}`)
  }
  assert(!active.some(item => item.studyTheoryRole === 'recall'), doc.typeId)

  const source = leaves(normalizeTheoryBlocks(doc.blocks))
  const retained = active.filter(item => item.studyTheoryRole !== 'words' && item.theoryBlock.kind !== 'image-row').map(item => item.theoryBlock)
  assert.equal(retained.length, source.length, doc.typeId)
  let unchanged = 0
  for (const [index, old] of source.entries()) {
    const current = retained[index]
    assert(old.kind === current.kind || old.kind === 'paragraph' && current.kind === 'attention', doc.typeId)
    if (old.kind === 'table') assert.equal(current.rows.length, old.rows.length, doc.typeId)
    if (old.kind === 'examples') assert.equal(current.items.length, old.items.length, doc.typeId)
    const revisions = falcRevisions[doc.id] ?? {}
    const expected = unitTexts(old).map(text => (revisions[text] ?? text).replace(/^\{c\}Attention\s*:\s*\{\/c\}\s*/u, ''))
    if (JSON.stringify(expected) === JSON.stringify(unitTexts(current))) unchanged++
  }
  assert(unchanged >= source.length - 2, `${doc.typeId} – conservation du texte source`)
  sourceBlocks += source.length

  const visuals = active.filter(item => item.theoryBlock.kind === 'image-row')
  assert(visuals.length > 0, doc.typeId)
  for (const { theoryBlock } of visuals) for (const scene of theoryBlock.cells) {
    assert(scene.alt && scene.caption && scene.src.endsWith('.webp'), doc.typeId)
    illustrations.add(scene.src)
  }
  assert(a4.every(sheet => sheet.items.at(-1).theoryBlock.kind !== 'heading'), doc.typeId)
  assert(a5.every(sheet => sheet.items.at(-1).theoryBlock.kind !== 'heading'), doc.typeId)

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
const guidedEtrePages = buildWorksheets([etre], 1)
assert.equal(guidedEtrePages.length, 2)
assert.equal(guidedEtrePages[1].items[0].studyTheoryRole, 'example')
const guidedEtre = guidedEtrePages.flatMap(sheet => sheet.items)
assert.equal(guidedEtre.length, 23, 'Les index de coupe du guide déjà publié restent valides')
assert(guidedEtre.every(item => item.grammarStudy.strict && item.grammarStudy.frames === 'black' && !item.grammarStudy.source))
assert.deepEqual([...new Set(guidedEtre.map(item => item.grammarStudy.number).filter(Boolean))], [1, 2, 3, 4, 5, 6, 7])
assert(guidedEtre.every(item => item.noPoints && item.answer === ''))
assert.equal(guidedEtre.filter(item => item.theoryBlock.kind === 'heading').length, 1)
const etreBlocksFor = (role) => leaves(guidedEtre.filter(item => item.studyTheoryRole === role).map(item => item.theoryBlock))
const unmarked = (text) => text.replace(/\{\/?(?:g|c|sujet|verbe|fin)\}/gu, '')
const discovery = etreBlocksFor('discovery')
assert.deepEqual(discovery.filter(block => block.kind === 'image').map(block => block.src.split('/').at(-1)),
  ['dialogue-lea.webp', 'dialogue-karim.webp'])
assert.deepEqual(discovery.filter(block => block.kind === 'paragraph').slice(1, 5).map(block => unmarked(block.text)), [
  'Léa : « Bonjour ! Je suis Léa. »',
  'Karim : « Bonjour, Léa ! Je suis Karim. »',
  'Léa : « Tu es étudiant ? »',
  'Karim : « Oui, je suis étudiant. »',
])
const conjugation = etreBlocksFor('example').find(block => block.kind === 'table')
assert.deepEqual(conjugation.headers, ['Sujet', 'Verbe', 'Exemple'])
assert.deepEqual(conjugation.rows.map(row => unmarked(row[1])), ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'])
const situations = etreBlocksFor('practice').flatMap(block => block.kind === 'image-row' ? block.cells : [])
assert.equal(situations.length, 5)
assert(situations.every(({ src, caption, example }) => src.endsWith('.webp') && caption.endsWith('?') && example))
assert.equal(situations[0].imageLabel.text, 'Léa')
assert.match(unmarked(situations[2].example), /Je suis contente\..*Elle est fatiguée\./u)
const warning = etreBlocksFor('warning').map(block => unmarked(block.text)).join(' ')
assert.match(warning, /FAUX +Je suis 20 ans\..*JUSTE +J’ai 20 ans\./u)
assert.match(warning, /On est amis\. = Nous sommes amis\./u)
for (const length of [22, 23]) {
  const savedBreaks = Array.from({ length }, (_, index) => index === 10)
  const savedSheets = buildWorksheets([{ ...etre, tcfPageBreakAfter: savedBreaks }], 1)
  assert.deepEqual(savedSheets.map(sheet => sheet.items.length), [11, 12])
  assert(savedSheets.every(sheet => sheet.items.every(item => item.grammarStudy.frames === 'black')))
}
const changedType = applyType(exerciseTypeById[etre.exerciseType], {
  ...etre, exerciseType: 'gram-m3-theorie', tcfPageBreakAfter: Array(15).fill(false), continueOnNextPage: false,
})
assert.equal(changedType.tcfPageBreakAfter, undefined)
assert.equal(changedType.continueOnNextPage, true)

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

console.log(JSON.stringify({ fiches: docs.length, illustrations: illustrations.size, sourceBlocks, compatibility: 'catalogue, double A5, ancien Libre, image Libre et fiche mixte' }))
