import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { logistiqueType } = load(root + '/src/logistique/catalog.ts')
const { logistiqueQuestionItems } = load(root + '/src/logistique/generate.ts')
const { freezeLogistiquePages } = load(root + '/src/logistique/recipe.ts')
const externalUrl = process.env.LOGISTIQUE_TEST_URL
const baseURL = externalUrl ?? 'http://127.0.0.1:5190'
const server = externalUrl ? null : await createServer({ server: { host: '127.0.0.1', port: 5190, strictPort: true, hmr: false, watch: null } })
let browser
try {
  await server?.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const diploma of ['afp', 'cfc']) {
    const exerciseType = `log-${diploma}-304-situation`
    const item = logistiqueQuestionItems(logistiqueType(exerciseType), ['304'], undefined, 'cas-mixte')
      .find(({ logistiqueSource }) => logistiqueSource.id.endsWith('pdf-84-v116'))
    assert(item)
    const pages = freezeLogistiquePages([{ exerciseType, domain: `logistique-${diploma}`,
      topic: `log-${diploma}-theme-300`, count: 1, columns: 1, difficulty: 'moyen',
      logistiquePresentation: 'cas-mixte', libreItems: [item] }])
    for (const sheetFormat of ['a4-portrait', 'a5-double-landscape']) {
      const page = await context.newPage()
      await page.addInitScript(({ pages, sheetFormat }) => {
        history.replaceState({ ...history.state, clairfleFiche: { id: 'pdf-marge-duplirex', name: 'Bulletin Duplirex',
          recipe: { version: 1, seed: 42, institutional: {}, evalMode: true, pointsPerQuestion: 1,
            libreMode: false, libreSnapshot: null, printCorrections: true, sheetFormat, pages } } }, '')
      }, { pages, sheetFormat })
      await page.goto('/generateur')
      const printed = page.locator('.print-only-sheets')
      await printed.locator('.logistique-document-questions').first().waitFor({ state: 'attached' })
      await page.emulateMedia({ media: 'print' })
      const verification = await printed.evaluate(async (root) => {
        await document.fonts.ready
        const panels = [...root.querySelectorAll(root.querySelector('.a5-half') ? '.a5-half' : '.worksheet-sheet')]
        return panels.map((panel) => {
          const items = [...panel.querySelectorAll('.exercise-item')]
          const exercises = [...panel.querySelectorAll('.logistique-document-questions')]
          return {
            reserve: panel.querySelector('.doc-footer').getBoundingClientRect().top -
              Math.max(...items.map(item => item.getBoundingClientRect().bottom)),
            supports: panel.querySelectorAll('table.logistique-exercise-table').length,
            questions: exercises.flatMap(list => [...list.children].map((question, index) => ({
              number: list.start + index,
              isCorrection: Boolean(question.querySelector('.logistique-subquestion-criteria')),
            }))),
          }
        })
      })
      const label = `${diploma} · ${sheetFormat}`
      const reserve = Math.min(...verification.map(panel => panel.reserve))
      assert(reserve >= 25, `${label} · ${reserve.toFixed(2)} px`)
      const copies = sheetFormat === 'a5-double-landscape' ? 2 : 1
      assert.equal(verification.reduce((total, panel) => total + panel.supports, 0), copies * 2, label)
      for (const isCorrection of [false, true]) {
        const numbers = verification.flatMap(panel => panel.questions)
          .filter(question => question.isCorrection === isCorrection).map(question => question.number)
        assert.deepEqual(numbers.toSorted(), [1, 2, 3, 4, 5].flatMap(number => Array(copies).fill(number)), label)
      }
      const pdf = await page.pdf({ preferCSSPageSize: true })
      assert.equal(pdf.subarray(0, 4).toString(), '%PDF')
      console.log(`${label} · réserve minimale de ${reserve.toFixed(2)} px`)
      await page.close()
    }
  }
} finally {
  await browser?.close()
  await server?.close()
}
