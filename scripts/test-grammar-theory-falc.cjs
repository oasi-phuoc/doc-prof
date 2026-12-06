const assert = require('node:assert/strict')
const { load, root } = require('./gattegno-loader.cjs')

const { GRAMMAIRE_THEORY_DOCS: docs, theoryDocByTypeId } = load(root + '/src/grammaire/theory/index.ts')
const { falcOpenings } = load(root + '/src/grammaire/theory/falc-openings.ts')
const { falcLessonBlocks } = load(root + '/src/grammaire/theory/falc-lesson.ts')
const { falcRevisions } = load(root + '/src/grammaire/theory/falc-revisions.ts')
const { sourceGrammarTheoryItems } = load(root + '/src/grammaire/theory/source-theory.ts')
const { tryGenerateGrammaireBlock } = load(root + '/src/grammaire/generate.ts')
const { guidedGrammarItems } = load(root + '/src/grammaire/theory/guided-theory.ts')
const { etreGuide } = load(root + '/src/grammaire/theory/etre-guide.ts')
const { normalizeTheoryBlocks, theorySpacerDivisor } = load(root + '/src/francais/grammar-theory.ts')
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
const illustrations = new Set()
for (const doc of docs) {
  const config = configFor(doc)
  const a4 = buildWorksheets([config], 1)
  const a5 = buildWorksheets([pageForA5Half(config, 'left')], 1)
  const active = a4.flatMap(sheet => sheet.items)
  const activeA5 = a5.flatMap(sheet => sheet.items)
  const blocks = items => items.map(item => item.theoryBlock)
  assert.deepEqual(blocks(active), blocks(activeA5), doc.typeId)
  assert(active.every(item => item.grammarStudy?.strict && item.noPoints && item.answer === ''), doc.typeId)
  assert.deepEqual(active.slice(1, 3).map(item => item.studyTheoryRole), ['objective', 'words'], doc.typeId)
  for (const role of ['discovery', 'rule', 'example', 'practice', 'warning', 'summary']) {
    assert(active.some(item => item.studyTheoryRole === role), `${doc.typeId} – ${role}`)
  }
  if (doc.id !== 'm2') {
    assert(active.every(item => item.grammarStudy?.source), doc.typeId)
    assert(!active.some(item => item.studyTheoryRole === 'recall'), doc.typeId)

    const source = leaves(normalizeTheoryBlocks(doc.blocks))
    const retained = active.filter(item => item.studyTheoryRole !== 'words' && item.theoryBlock.kind !== 'image-row').map(item => item.theoryBlock)
    assert(retained.length >= source.length, doc.typeId)
    const revisedSource = sourceGrammarTheoryItems(doc).filter(item => item.studyTheoryRole !== 'words' && item.theoryBlock.kind !== 'image-row')
    const modelSignatures = retained.map(block => JSON.stringify([block.kind, unitTexts(block)]))
    for (const { theoryBlock } of revisedSource) {
      const signature = JSON.stringify([theoryBlock.kind, unitTexts(theoryBlock)])
      const index = modelSignatures.indexOf(signature)
      assert(index >= 0, `${doc.typeId} – conservation du bloc ${signature}`)
      modelSignatures.splice(index, 1)
    }
    let unchanged = 0
    for (const old of source) {
      const revisions = falcRevisions[doc.id] ?? {}
      const expected = unitTexts(old).map(text => (revisions[text] ?? text).replace(/^\{c\}Attention\s*:\s*\{\/c\}\s*/u, ''))
      if (retained.some(current => JSON.stringify(expected) === JSON.stringify(unitTexts(current)))) unchanged++
    }
    assert(unchanged >= source.length - 2, `${doc.typeId} – conservation du texte source`)
    sourceBlocks += source.length
  }

  const visuals = active.flatMap(({ theoryBlock }) => theoryBlock.kind === 'image-row' ? theoryBlock.cells
    : theoryBlock.kind === 'image' ? [theoryBlock] : [])
  assert(visuals.length > 0, doc.typeId)
  for (const scene of visuals) {
    assert(scene.alt && scene.src.endsWith('.webp'), doc.typeId)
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
const etreSheets = buildWorksheets([etre], 1)
const etrePageRoles = ({ items }) => [...new Set(items.map(item => item.studyTheoryRole).filter(Boolean))]
const expectedEtrePages = [
  ['objective', 'words', 'discovery'], ['rule', 'example', 'practice'], ['warning', 'summary'],
]
assert.deepEqual(etreSheets.map(etrePageRoles), expectedEtrePages)
assert.deepEqual(buildWorksheets([pageForA5Half(etre, 'left')], 1).map(etrePageRoles), expectedEtrePages)
const modelEtre = etreSheets.flatMap(sheet => sheet.items)
assert(modelEtre.every(item => item.grammarStudy.blackFrames))
const everyBreak = buildWorksheets([{ ...etre, tcfPageBreakAfter: modelEtre.map(() => true) }], 1)
assert.deepEqual(everyBreak.map(etrePageRoles), [
  ['objective', 'words'], ['discovery'], ['rule'], ['example'], ['practice'], ['warning'], ['summary'],
])
assert.equal(buildWorksheets([{ ...etre, tcfPageBreakAfter: modelEtre.map(() => false) }], 1).length, 1)
const stage = role => modelEtre.filter(item => item.studyTheoryRole === role).map(item => item.theoryBlock)
const [comic] = stage('discovery')
assert.equal(stage('discovery').length, 1)
assert.equal(comic.kind, 'image')
assert.equal(comic.speech, undefined)
assert.deepEqual(comic.dialogue.flat().map(({ text }) => text.replace(/\{\/?c\}/gu, '')), [
  'Bonjour ! Je suis Léa.', 'Bonjour, Léa ! Je suis Karim.', 'Tu es étudiant ?', 'Oui, je suis étudiant.',
])
assert.deepEqual(comic.dialogue.map(exchange => exchange.map(line => line.side)), [['left', 'right'], ['left', 'right']])
const rules = stage('rule')
assert.deepEqual(rules.filter(block => block.kind === 'table').map(block => block.headers), [
  ['{c}Qui ?{/c}', '{c}Où ?{/c}', '{c}Comment ?{/c}'],
  ['Sujet', 'Verbe', 'Information'],
])
assert.equal(rules.at(-2).text, 'Voici comment former une phrase.')
const conjugation = stage('example').find(block => block.kind === 'table')
assert.deepEqual(conjugation.columnWidths, [25, 25, 50])
assert.deepEqual(conjugation.rows.map(row => row[1]), ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'].map(form => `{c}${form}{/c}`))
assert.deepEqual(conjugation.rows.map(row => row[0]), ['je', 'tu', 'il, elle, on', 'nous', 'vous', 'ils, elles'])
assert.deepEqual(stage('practice').map(block => block.label), ['Qui es-tu ?', 'Où es-tu ?', 'Comment es-tu ?'])
assert.deepEqual(stage('practice')[0].cells.map(cell => [cell.caption, cell.example]), [
  ['Un nom', 'Je {c}suis{/c} Sacha.'], ['Un métier', 'Je {c}suis{/c} cuisinier.'],
])
assert.equal(stage('practice')[1].cells[0].example, 'Je {c}suis{/c} à la maison.')
assert.deepEqual(stage('practice')[2].cells.map(cell => cell.example), ['Je {c}suis{/c} content.', 'Je {c}suis{/c} blonde.'])
assert.deepEqual(stage('warning').find(block => block.feedback === 'badges').items, [
  { wrong: 'Je {c}suis{/c} 20 ans.', text: '{g}J’ai 20 ans.{/g}' },
])
const summary = stage('summary')
assert.deepEqual(summary.map(block => block.kind), ['examples', 'paragraph', 'examples', 'table'])
assert.deepEqual(summary[0].items, ['Qui ?', 'Où ?', 'Comment ?'])
assert.equal(summary[0].marker, 'border')
assert.equal(summary[2].marker, 'trait')
assert.deepEqual(summary[3].headers, ['Singulier', 'Pluriel'])
assert.deepEqual(summary[3].rows, [
  ['je {c}suis{/c}', 'nous {c}sommes{/c}'],
  ['tu {c}es{/c}', 'vous {c}êtes{/c}'],
  ['il, elle, on {c}est{/c}', 'ils, elles {c}sont{/c}'],
])
assert(summary[2].items.every(text => text.startsWith('{tab:1>}')))
assert.deepEqual(summary[2].items.map(text => text.split(' | ')[1]), [
  'Je {c}suis{/c} {c}Melina{/c}.', 'Je {c}suis{/c} {c}suisse{/c}.', 'Je {c}suis{/c} {c}professeur{/c}.',
  'Je {c}suis{/c} {c}à l’école{/c}.', 'Je {c}suis{/c} {c}fatiguée{/c}.', 'Je {c}suis{/c} {c}très gentille{/c}.',
])
assert.equal(modelEtre.length, 20, 'Les positions des sauts de page enregistrés restent valides.')
const customisedEtre = buildWorksheets([pageForA5Half({ ...etre, etreTheoryLayout: {
  cardWidthPercent: 85, exampleGapPx: 52, exampleArrow: false,
  columnWidths: { rule: [27, 31, 42], words: [45, 55], forms: [20, 25, 55], summary: [60, 40] },
} }, 'right')], 1).flatMap(sheet => sheet.items)
assert.deepEqual(customisedEtre[0].grammarStudy.spacing, { cardWidthPercent: 85, cardColumns: [27, 31, 42], exampleGapPx: 52 })
assert.deepEqual(customisedEtre.flatMap(item => item.theoryBlock.kind === 'table' ? [item.theoryBlock.columnWidths] : []), [
  [45, 55], [27, 31, 42], [27, 31, 42], [20, 25, 55], [60, 40],
])
assert(customisedEtre.find(item => item.theoryBlock.marker === 'trait').theoryBlock.items.every(text => text.startsWith('{tab:1}')))
const guidedEtre = guidedGrammarItems(etreGuide, 'a4')
assert.deepEqual(tryGenerateGrammaireBlock({ ...etre, tcfPageBreakAfter: guidedEtre.map(() => false) }, 1).items, guidedEtre)
const sourceEtre = sourceGrammarTheoryItems(theoryDocByTypeId[etre.exerciseType])
assert.deepEqual(tryGenerateGrammaireBlock({ ...etre, tcfPageBreakAfter: sourceEtre.map(() => false) }, 1).items, sourceEtre)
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
  assert.deepEqual(pages.map(page => page.blocks[0].title), stages.map((_, index) => `Exercice ${index + 1}`))
  assert.equal(pages[1].items.filter(item => item.audioSrc).length, 1)
  assert.equal(collectWorksheetTranscriptions(pages).length, 1)
  assert.deepEqual(buildWorksheets([pageForA5Half(config, 'left')], 2).map(page => page.items), pages.map(page => page.items))
}

console.log(JSON.stringify({ fiches: docs.length, illustrations: illustrations.size, sourceBlocks, compatibility: 'catalogue, double A5, ancien Libre, image Libre et fiche mixte' }))
