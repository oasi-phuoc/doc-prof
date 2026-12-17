// Exécuter depuis la racine avec node tests/interactive/activity-panel-audit.mjs
import assert from 'node:assert/strict'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({
  optimizeDeps: { noDiscovery: true }, appType: 'custom', server: { middlewareMode: true, hmr: false, ws: false },
})
const load = path => vite.ssrLoadModule('/src/' + path)
try {
  const { exerciseTypes, topicById, defaultPage } = await load('math/catalog.ts')
  const { applyType } = await load('components/generator/page-helpers.ts')
  const { buildPage } = await load('math/generate.ts')
  const { deriveBlockContext } = await load('components/generator/generator-block-context.ts')
  const { QuestionsColumnsFields } = await load('components/generator/QuestionsColumnsFields.tsx')
  const { worksheetBlockColumns } = await load('math/worksheet-columns.ts')
  const { WorksheetSheet } = await load('components/generator/WorksheetSheet.tsx')
  const { moveActivity } = await load('components/generator/activity-order.ts')
  const { sameActivityInput } = await load('math/worksheet-build-cache.ts')
  const { activityLayoutStyle, mergeActivityLayout, validActivityLayout } = await load('math/activity-spacing.ts')

  const layout = { width: 80, align: 'right', before: 23, afterHeading: 9 }
  assert(validActivityLayout(layout))
  assert.deepEqual(mergeActivityLayout(layout, { before: 0 }), { ...layout, before: 0 })
  assert.deepEqual(mergeActivityLayout(layout, { width: 100 }), { before: 23, afterHeading: 9 })
  assert.equal(mergeActivityLayout({ before: 8 }, { before: undefined }), undefined)
  for (const invalid of [{ width: 20 }, { before: -2 }, { align: 'auto' }, { width: '50' }, { unknown: 0 }]) {
    assert(!validActivityLayout(invalid))
  }
  assert.deepEqual(activityLayoutStyle(layout), {
    paddingInline: '20% 0%', boxSizing: 'border-box', paddingTop: 23, '--ex-heading-after': '9px',
  })

  const addition = { domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', count: 4, columns: 2, difficulty: 'facile', activityLayout: layout }
  const subtraction = { ...addition, topic: 'soustraction', exerciseType: 'soustraction-ligne', count: 2, columns: 1,
    activityLayout: undefined, contentSeed: 37, contentSeedTwin: 63, sheetTitle: 'Mes calculs' }
  const page = { ...addition, extraBlocks: [subtraction] }
  const draw = config => buildPage(config, 47).blocks.map(block => block.items)
  const moved = moveActivity([page], 47, 0, 0, 1)[0]
  assert.deepEqual(draw(moved), draw(page).reverse())
  assert.equal(moved.sheetTitle, 'Mes calculs')
  assert.equal(moved.activityLayout, undefined)
  assert.deepEqual(moved.extraBlocks[0].activityLayout, layout)
  const restored = moveActivity([moved], 47, 0, 1, -1)[0]
  assert.deepEqual(draw(restored), draw(page))
  assert.equal(restored.extraBlocks[0].contentSeedTwin, 63)
  assert.deepEqual(draw(moveActivity([page, addition], 47, 0, null, 1)[0]), draw({ ...addition, contentSeed: 7919 }))

  const { parseFicheRecipe } = await load('fiches/recipe.ts')
  const recipe = parseFicheRecipe(JSON.parse(JSON.stringify({
    version: 1, pages: [moved], seed: 47, institutional: {}, evalMode: false,
    pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
  })))
  assert.deepEqual(recipe?.pages[0].extraBlocks[0].activityLayout, layout)
  const { DEFAULT_INSTITUTIONAL } = await load('components/math/PrintDocumentChrome.tsx')
  const counts = {}
  const failures = []
  for (const type of exerciseTypes) {
    const domain = topicById[type.topic]?.domain
    const stats = counts[domain] ??= { total: 0, colonnes: 0, internes: 0 }
    stats.total++
    try {
      const page = { ...defaultPage(domain), ...applyType(type), topic: type.topic, exerciseType: type.id }
      const config = { ...page, activityLayout: layout }
      assert(sameActivityInput(page, config, true), 'Nouveau tirage après un simple réglage de présentation')
      const sheet = buildPage(config, 52)
      assert.deepEqual(sheet.blocks[0]?.activityLayout, layout)
      const props = {
        ...deriveBlockContext(config, config, sheet, 0, false), activeSheet: sheet, activeBlock: config,
        compactColumns: false, libreMode: true, safeBlockIndex: 0, firstExerciseNo: 1, sheetTotalPoints: 1,
      }
      const html = renderToStaticMarkup(createElement(QuestionsColumnsFields, props))
      const groups = [...html.matchAll(/role="group" aria-label="Nombre de colonnes">(.*?)<\/div>/g)]
      if (!groups.length) continue
      assert.equal(groups.length, 1)
      const choices = [...groups[0][1].matchAll(/>(\d+)<\/button>/g)].map(match => Number(match[1]))
      assert(choices.length >= 2)
      const internal = domain === 'soutien-fr' || domain === 'alphabetisation'
      if (internal) stats.internes++
      else stats.colonnes++
      for (const columns of choices) {
        const candidate = buildPage({ ...config, columns }, 52)
        const block = candidate.blocks[0]
        const item = block.items[0]
        const renderedColumns = internal ? item.letterGridCols ?? item.vocabCols : worksheetBlockColumns(block)
        assert.equal(renderedColumns, columns, 'Nombre de colonnes ignoré')
        if (!internal) {
          const rendered = renderToStaticMarkup(createElement(WorksheetSheet, {
            page: candidate, pageNumber: 1, sheetIndex: 1, total: 1, documentTotalPoints: 0,
            mode: 'student', hideChrome: true, institutional: DEFAULT_INSTITUTIONAL, evalMode: false,
          }))
          assert(rendered.includes('data-columns="' + columns + '"'), 'Pas de grille de questions')
        }
      }
    } catch (error) {
      failures.push([type.id, error.message.slice(0, 110)])
    }
  }
  console.table(counts)
  assert.equal(failures.length, 0, JSON.stringify(failures.slice(0, 15)))
} finally {
  await vite.close()
}
