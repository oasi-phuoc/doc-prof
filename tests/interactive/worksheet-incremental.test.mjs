import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const source = file => load(path.join(root, 'src', file))
const { buildPage, buildWorksheets } = source('math/generate.ts')
const { worksheetBuildCache, reuseWorksheetPage, sameMathPaginationInputs } = source('math/worksheet-build-cache.ts')
const { defaultPage, exerciseTypeById } = source('math/catalog.ts')
const { blockFromPage, exerciseStartIndex, insertWorksheetPage, pageBlocks, removePageBlock, removeWorksheetPage, setPageBlock } = source('math/page-model.ts')
const { a5PairsAtConfig, pageForA5Half, pairA5Worksheets } = source('components/generator/sheet-format.ts')
const { arithmeticActivityId, identifyItems, rerollFlatActivity } = source('components/generator/libre/flat-items.ts')
const { blockItemsForConfig, worksheetIndexAt, worksheetLocationAt, worksheetSheetsAtConfig } = source('components/generator/sheet-items.ts')
const { worksheetOutputStatus } = source('components/generator/worksheet-output-status.ts')
const { keepRegeneratedGrammarCuts, withGrammarQuestions } = source('grammaire/curriculum/generate.ts')
const { grammarItems } = source('grammaire/curriculum/items.ts')
const { splitGradedGrammarPages } = source('grammaire/curriculum/pagination.ts')
const { contractFixture } = load(path.join(root, 'tests/grammar/fixtures/contracts.ts'))

const seed = 205
const config = (domain, exerciseType, count = 2) => ({
  ...defaultPage(domain), topic: exerciseTypeById[exerciseType].topic, exerciseType, count, columns: 1,
})
const worksheets = (pages, cache, layout, draw = seed) => {
  const result = buildWorksheets(pages, draw, 1, layout, cache)
  assert.deepEqual(result, buildWorksheets(pages, draw, 1, layout))
  return result
}

test('navigation keeps the location and exercise data of continuation sheets', () => {
  const first = config('géométrie', 'grandeurs-petits-traits', 6)
  const pages = [first, { ...config('algèbre', 'addition-ligne', 2), extraBlocks: [blockFromPage(config('algèbre', 'addition-ligne'))] }]
  const sheets = buildWorksheets(pages, seed)
  const continuation = worksheetIndexAt(sheets, { configIndex: 0, offset: 1 })
  assert.deepEqual(worksheetLocationAt(sheets, continuation), { configIndex: 0, offset: 1 })
  assert.equal(worksheetSheetsAtConfig(sheets, 0)[1].sheet, sheets[continuation])
  assert.equal(exerciseStartIndex(pages, 1), 2)
  assert.equal(exerciseStartIndex(pages, 2), 4)
  assert.equal(pageBlocks(first), pageBlocks(first))
  assert.equal(blockItemsForConfig(sheets, 0, 0), blockItemsForConfig(sheets, 0, 0))
  assert.equal(blockItemsForConfig(sheets, 0, 0).items.length, 6)

  const pairs = pairA5Worksheets(sheets, sheets.slice(1))
  assert.deepEqual(a5PairsAtConfig(pairs, 1), [{ pair: pairs.at(-1), index: pairs.length - 1 }])
})

test('print checks refresh after an edit and respect the visible A5 halves', () => {
  const page = { ...config('géométrie', 'aires-carre'), a5RightLibre: { id: 'droite', items: [
    { layout: 'text', a: 0, b: 0, answer: '', libreCorrectionPending: true },
  ] } }
  const edited = setPageBlock(page, 0, { a5RightLibre: {
    ...page.a5RightLibre, items: [{ ...page.a5RightLibre.items[0], prompt: 'Calculez l’aire.' }],
  } })
  assert.equal(worksheetOutputStatus([page], [], false).incompletePrint, undefined)
  assert.equal(worksheetOutputStatus([page], [], true).incompletePrint?.exerciseIndex, 0)
  const revised = worksheetOutputStatus([edited], [], true)
  assert.equal(revised.incompletePrint, undefined)
  assert.equal(revised.correctionsToReview, true)
})

test('a question edit reuses adjacent exercises, physical pages and their cached calculations', () => {
  const type = 'addition-ligne'
  const first = config('algèbre', type)
  const page = { ...first, extraBlocks: [blockFromPage(first)] }
  const before = [page, config('géométrie', 'grandeurs-petits-traits'), config('grammaire', defaultPage('grammaire').exerciseType, 1)]
  const cache = worksheetBuildCache()
  const original = worksheets(before, cache)
  const priorActivity = cache.pages[0].activities[0]
  const block = buildPage(page, seed).blocks[1]
  const changed = setPageBlock(page, 1, {
    libreItems: [{ ...block.items[0], a: 11, b: 11, answer: '22' }, ...block.items.slice(1)],
  })
  const revised = worksheets([changed, ...before.slice(1)], cache)
  assert.equal(cache.pages[0].activities[0], priorActivity)
  assert.equal(revised[0].blocks[0], original[0].blocks[0])
  assert.equal(revised[0].blocks[1].items[0].answer, '22')
  assert.equal(revised[0].blocks[1].items[1], original[0].blocks[1].items[1])
  assert.equal(revised.length, original.length)
  revised.slice(1).forEach((sheet, index) => assert.equal(sheet, original[index + 1]))

  // Reusing the same cache for undo and for a new seed must preserve the recipe.
  worksheets(before, cache)
  worksheets(before, cache, undefined, seed + 1)
})

test('republished blocks keep each unchanged question even when the layout built new objects', () => {
  const page = buildWorksheets([config('géométrie', 'aires-carre', 2)], seed)[0]
  const edited = structuredClone(page)
  const [first, second] = edited.blocks[0].items
  assert.notEqual(second, page.blocks[0].items[1])
  first.answer = '121 cm²'
  first.dims.side = 11

  const revised = reuseWorksheetPage(edited, page)

  assert.deepEqual(revised, edited)
  assert.equal(revised.blocks[0].items[0], first)
  assert.equal(revised.blocks[0].items[1], page.blocks[0].items[1])
  assert.equal(revised.items[1], revised.blocks[0].items[1])
})

test('measured math pagination can follow content edits, but not changes to exercise settings', () => {
  const square = config('géométrie', 'aires-carre')
  const page = { ...square, extraBlocks: [blockFromPage(config('géométrie', 'aires-rectangle'))] }
  const rectangle = buildWorksheets([page], seed).flatMap(sheet => sheet.blocks).find(block => block.exerciseType === 'aires-rectangle')
  const items = rectangle.items.map((item, index) => ({ ...item, libreId: `rectangle-${index}` }))
  const edited = setPageBlock(page, 1, {
    libreItems: items, libreInstruction: 'Calculez les aires.',
    a5RightLibre: { id: 'rectangles-droite', items, count: 2 },
  })

  assert.equal(sameMathPaginationInputs(page, edited), true)
  assert.equal(sameMathPaginationInputs(edited, setPageBlock(edited, 1, { libreItems: items.slice(0, 1) })), false)
  assert.equal(sameMathPaginationInputs(page, setPageBlock(edited, 1, { questionGapPx: 15 })), false)
  assert.equal(sameMathPaginationInputs(page, setPageBlock(edited, 1, { columns: 2 })), false)
  assert.equal(sameMathPaginationInputs(page, setPageBlock(edited, 1, { contentSeed: 12 })), false)
  assert.equal(sameMathPaginationInputs(page, { ...edited, extraBlocks: [] }), false)
})

test('regenerating a grammar unit transfers its manual cuts without moving neighboring cuts', () => {
  const page = contractFixture('closed')
  const before = page.grammarSnapshot
  const [original, neighbor] = before.questions
  const originalIds = original.unit.questions.map(({ id }) => id)
  const neighborId = neighbor.unit.questions[0].id
  const replacement = {
    ...original, id: 'replacement-unit',
    unit: { ...original.unit, id: 'replacement-unit', questions: [
      ...original.unit.questions.map((question, index) => ({ ...question, id: `replacement-${index + 1}` })),
      { ...original.unit.questions.at(-1), id: 'replacement-last' },
    ] },
  }
  const after = withGrammarQuestions(before, [replacement, neighbor])
  const cuts = keepRegeneratedGrammarCuts(before, after, [originalIds[0], originalIds.at(-1), neighborId])

  assert.equal(after.questions[1], neighbor)
  assert.deepEqual(cuts, ['replacement-1', 'replacement-last', neighborId])
  const items = grammarItems(after)
  const edited = { domain: page.domain, items, blocks: [{
    exerciseType: page.exerciseType, title: 'Exercice 1', instruction: after.instruction,
    items, grammarPageBreakAfterQuestionIds: cuts,
  }] }
  const breaks = sheet => sheet.items.filter(item => item.grammar?.scenarioPart?.kind === 'question')
    .map(item => item.grammar.scenarioPart.questionId)
  assert.deepEqual(splitGradedGrammarPages(edited).map(breaks), [
    ['replacement-1'],
    [...replacement.unit.questions.slice(1).map(({ id }) => id)],
    [neighborId],
    neighbor.unit.questions.slice(1).map(({ id }) => id),
  ])
})

test('an edit to the first exercise is independent of extra exercises from saved recipes', () => {
  const square = config('géométrie', 'aires-carre', 1)
  const page = { ...square, extraBlocks: [{ topic: 'aires', exerciseType: 'aires-rectangle', count: 1, columns: 1, difficulty: 'facile' }] }
  const cache = worksheetBuildCache()
  const original = worksheets([page], cache)
  const rectangle = cache.pages[0].activities[1]
  const originalDraw = cache.pages[0].activities[0].draw
  const question = original[0].blocks[0].items[0]
  const edited = setPageBlock(page, 0, {
    libreId: 'carré-édité',
    libreItems: [{ ...question, dims: { ...question.dims, side: 11 }, answer: '121 cm²' }],
    libreInstruction: original[0].blocks[0].instruction,
  })
  const savedEdit = setPageBlock(edited, 0, blockFromPage(edited))
  const revised = worksheets([savedEdit], cache)
  assert.equal(cache.pages[0].activities[1], rectangle)
  assert.equal(revised[0].blocks[1], original[0].blocks[1])
  assert.equal(revised[0].blocks[0].items[0].answer, '121 cm²')
  assert.equal(cache.pages[0].activities[0].draw, originalDraw)
  const spaced = worksheets([setPageBlock(savedEdit, 0, {
    questionGapPx: 24, questionPaddingPx: 16, answerLineWidthPx: 95, answerLineAutoWidth: true,
  })], cache)
  assert.equal(cache.pages[0].activities[0].draw, originalDraw)
  assert.equal(spaced[0].blocks[0].questionGapPx, 24)
  assert.equal(spaced[0].blocks[0].questionPaddingPx, 16)
  assert.equal(spaced[0].blocks[0].answerLineWidthPx, 95)
  assert.equal(spaced[0].blocks[0].answerLineAutoWidth, true)
  const otherActivity = spaced.flatMap(sheet => sheet.blocks).find(block => block.exerciseType === 'aires-rectangle')
  assert(otherActivity)
  assert.equal(otherActivity.questionPaddingPx, undefined)
})

test('changing pagination or an A5 half invalidates only the pages it affects', () => {
  const math = config('algèbre', 'addition-ligne', 8)
  const geometry = config('géométrie', 'grandeurs-petits-traits')
  const pages = [math, geometry]
  const cache = worksheetBuildCache()
  const original = worksheets(pages, cache)
  const other = original.filter(sheet => sheet.configIndex === 1)
  const split = worksheets(pages, cache, { mathMaxItemsByConfig: { 0: 4 } })
  assert(split.filter(sheet => sheet.configIndex === 0).length > original.filter(sheet => sheet.configIndex === 0).length)
  split.filter(sheet => sheet.configIndex === 1).forEach((sheet, index) => assert.equal(sheet, other[index]))
  const edited = { ...math, a5RightLibre: { id: 'droite', count: 6, items: [{ layout: 'ligne', a: 7, b: 8, answer: '15' }] } }
  const right = worksheetBuildCache()
  worksheets(pages.map(page => pageForA5Half(page, 'right')), right, { a5: true })
  const otherHalf = right.pages[1].sheets
  worksheets([edited, geometry].map(page => pageForA5Half(page, 'right')), right, { a5: true })
  assert.equal(right.pages[1].sheets, otherHalf)
})

test('double A5 reuses matching pages and draws each independent half with its own settings', () => {
  const pages = [
    config('algèbre', 'addition-ligne', 8),
    { ...config('géométrie', 'aires-carre'), contentSeedTwin: 345 },
    config('géométrie', 'grandeurs-petits-traits'),
  ]
  const left = worksheetBuildCache()
  const right = worksheetBuildCache()
  const layout = { a5: true }
  const leftSheets = worksheets(pages.map(page => pageForA5Half(page, 'left')), left, layout)
  const rightRecipes = pages.map(page => pageForA5Half(page, 'right'))
  const rightSheets = buildWorksheets(rightRecipes, seed, 1, layout, right, left)
  assert.deepEqual(rightSheets, buildWorksheets(rightRecipes, seed, 1, layout))
  assert.equal(rightSheets[0], leftSheets[0])
  assert.equal(right.pages[2], left.pages[2])
  assert.notDeepEqual(right.pages[1].activities[0].result.items, left.pages[1].activities[0].result.items)
})

test('rerolling one question keeps the other questions, adjacent exercise and opposite A5 half', () => {
  const square = { ...config('géométrie', 'aires-carre', 3), contentSeed: 313 }
  const page = { ...square, extraBlocks: [blockFromPage(config('géométrie', 'aires-rectangle'))] }
  const reserved = new Set()
  for (const half of [undefined, 'left', 'right']) {
    const recipe = entry => half ? pageForA5Half(entry, half) : entry
    const cache = worksheetBuildCache()
    const original = worksheets([recipe(page)], cache)
    const adjacent = cache.pages[0].activities[1]
    const originalBlock = blockItemsForConfig(original, 0, 0)
    const id = arithmeticActivityId(blockFromPage(page), seed, 0, 0, reserved, half)
    const items = identifyItems(originalBlock.items, id)
    const edited = rerollFlatActivity(page, 0, 0, seed, 28384, reserved, items[1].libreId, half, originalBlock)
    const revised = worksheets([recipe(edited)], cache)
    const newItems = blockItemsForConfig(revised, 0, 0).items
    assert.equal(cache.pages[0].activities[1], adjacent)
    assert.deepEqual(newItems[0], items[0])
    assert.deepEqual(newItems[2], items[2])
    assert.notDeepEqual(newItems[1].dims, items[1].dims)
    if (half) {
      const other = half === 'left' ? 'right' : 'left'
      const opposite = worksheetBuildCache()
      const before = worksheets([pageForA5Half(page, other)], opposite)
      const after = worksheets([pageForA5Half(edited, other)], opposite)
      assert.equal(after[0], before[0])
    }
  }
})

test('structure edits preserve the random draws after exercises and pages move', () => {
  const first = config('algèbre', 'addition-ligne')
  const second = { ...config('algèbre', 'addition-ligne'), contentSeed: 73, contentSeedTwin: 93 }
  const third = config('géométrie', 'aires-carre')
  const pages = [{ ...first, extraBlocks: [blockFromPage(second)] }, third]
  for (const half of [undefined, 'right']) {
    const recipe = entries => half ? entries.map(entry => pageForA5Half(entry, half)) : entries
    const cache = worksheetBuildCache()
    worksheets(recipe(pages), cache)
    const secondDraw = cache.pages[0].activities[1].draw
    const thirdDraw = cache.pages[1].activities[0].draw
    const shortened = [removePageBlock(pages[0], 0), third]
    worksheets(recipe(shortened), cache)
    assert.equal(cache.pages[0].activities[0].draw, secondDraw)
    assert.equal(cache.pages[1].activities[0].draw, thirdDraw)
    const inserted = insertWorksheetPage(shortened, 1, first)
    worksheets(recipe(inserted), cache)
    assert.equal(cache.pages[2].activities[0].draw, thirdDraw)
    worksheets(recipe(removeWorksheetPage(inserted, 0)), cache)
    assert.equal(cache.pages[1].activities[0].draw, thirdDraw)
  }
})

test('all documents belong to their original TCF exercise and a changed document count keeps the next draw', () => {
  const type = 'tcf-ce-ex-3'
  const choices = [
    { id: 'a', texte: 'Le matin', correct: true },
    { id: 'b', texte: 'Le soir' },
  ]
  const exercise = {
    id: 'split-fixture', niveau: 'A0-A1', competence: 'CE', type_exercice: 'annonce',
    consigne: 'Lisez les documents.',
    support: { titre: 'Horaires', texte: 'Document 1 — Lundi\nOuvert le matin.\nDocument 2 — Mardi\nOuvert le soir.' },
    questions: [
      { enonce: 'Document 1 — Quand est-ce ouvert ?', type_reponse: 'qcm_texte', choix: choices },
      { enonce: 'Document 2 — Quand est-ce ouvert ?', type_reponse: 'qcm_texte',
        choix: choices.map(choice => ({ ...choice, correct: !choice.correct })) },
    ],
  }
  const first = { ...config('tcf-csc', type), tcfExercise: exercise }
  const page = { ...first, extraBlocks: [blockFromPage(config('tcf-csc', 'tcf-ce-ex-1'))] }
  const cache = worksheetBuildCache()
  const before = worksheets([page], cache)
  const adjacent = cache.pages[0].activities[2]
  const reading = blockItemsForConfig(before, 0, 0).items
  assert.equal(reading.filter(item => item.tcf?.kind === 'support').length, 2)
  const singleDocument = { ...exercise, support: { texte: 'Ouvert toute la semaine.' } }
  const after = worksheets([setPageBlock(page, 0, { tcfExercise: singleDocument })], cache)
  assert.equal(cache.pages[0].activities[1].draw, adjacent.draw)
  assert.deepEqual(blockItemsForConfig(after, 0, 1).items, blockItemsForConfig(before, 0, 1).items)
})
