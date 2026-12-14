import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import path from 'node:path'
import test from 'node:test'

const require = createRequire(import.meta.url)
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const source = file => load(path.join(root, 'src', file))
const { buildPage, buildWorksheets } = source('math/generate.ts')
const { worksheetBuildCache } = source('math/worksheet-build-cache.ts')
const { defaultPage, exerciseTypeById } = source('math/catalog.ts')
const { blockFromPage, setPageBlock } = source('math/page-model.ts')
const { pageForA5Half } = source('components/generator/sheet-format.ts')

const seed = 205
const config = (domain, exerciseType, count = 2) => ({
  ...defaultPage(domain), topic: exerciseTypeById[exerciseType].topic, exerciseType, count, columns: 1,
})
const worksheets = (pages, cache, layout, draw = seed) => {
  const result = buildWorksheets(pages, draw, 1, layout, cache)
  assert.deepEqual(result, buildWorksheets(pages, draw, 1, layout))
  return result
}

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
  assert.equal(revised.length, original.length)
  revised.slice(1).forEach((sheet, index) => assert.equal(sheet, original[index + 1]))

  // Reusing the same cache for undo and for a new seed must preserve the recipe.
  worksheets(before, cache)
  worksheets(before, cache, undefined, seed + 1)
})

test('an edit to the first exercise is independent of extra exercises from saved recipes', () => {
  const square = config('géométrie', 'aires-carre', 1)
  const page = { ...square, extraBlocks: [{ topic: 'aires', exerciseType: 'aires-rectangle', count: 1, columns: 1, difficulty: 'facile' }] }
  const cache = worksheetBuildCache()
  const original = worksheets([page], cache)
  const rectangle = cache.pages[0].activities[1]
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
