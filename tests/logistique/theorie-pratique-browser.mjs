import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const require = createRequire(import.meta.url)
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const { algebraTopics, geometryTopics } = load(root + '/src/math/catalog.ts')
const { mathGlossaryBank } = load(root + '/src/math/glossary-banks.ts')
const glossaries = [...algebraTopics, ...geometryTopics].map(({ id: topic, domain }) => {
  const exerciseType = 'math-glossaire-' + topic
  return { topic, domain, exerciseType, count: mathGlossaryBank(exerciseType).length, columns: 1, difficulty: 'moyen' }
})

const baseURL = process.env.LOGISTIQUE_TEST_URL ?? 'http://127.0.0.1:5192'
const server = process.env.LOGISTIQUE_TEST_URL
  ? null
  : await createServer({
      server: { host: '127.0.0.1', port: 5192, strictPort: true, hmr: false, watch: null },
    })
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
})
try {
  await server?.listen()
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 1024 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const sheetFormat of ['a4-portrait', 'a5-double-landscape']) {
    for (const kind of ['glossaire', 'cfc', 'afp']) {
      const modules = kind === 'cfc' ? ['101', '307', '308', '406', '801', '617', '626'] : ['101', '308', '406']
      const gloss = kind === 'glossaire'
      const pages = gloss
        ? glossaries
        : modules.map((code) => ({
            exerciseType: 'log-' + kind + '-' + code + '-theorie',
            domain: 'logistique-' + kind,
            topic: 'log-' + kind + '-theme-' + code[0] + '00',
            count: 1,
            columns: 1,
            difficulty: 'moyen',
            logistiqueTheoryView: 'falc',
          }))
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', (e) => errors.push(e.message))
      await page.addInitScript(
        ({ pages, sheetFormat }) => {
          history.replaceState(
            {
              ...history.state,
              clairfleFiche: {
                id: null,
                name: 'Fiches de cours',
                recipe: {
                  version: 1,
                  seed: 42,
                  institutional: {},
                  evalMode: false,
                  pointsPerQuestion: 1,
                  libreMode: false,
                  libreSnapshot: null,
                  printCorrections: false,
                  sheetFormat,
                  pages,
                },
              },
            },
            '',
          )
        },
        { pages, sheetFormat },
      )
      await page.goto('/generateur', { waitUntil: 'domcontentloaded' })
      const printed = page.locator('.print-only-sheets')
      await printed
        .locator(gloss ? '.glossary-diagram' : '.log-lesson')
        .first()
        .waitFor({ state: 'attached', timeout: 120000 })
      await page.emulateMedia({ media: 'print' })
      const panels = await printed.evaluate(async (root) => {
        await document.fonts.ready
        await Promise.all([...root.querySelectorAll('img')].map((image) => image.decode().catch(() => null)))
        return [...root.querySelectorAll(root.querySelector('.a5-half') ? '.a5-half' : '.worksheet-sheet')].map(
          (panel) => ({
            bottom:
              panel.querySelector('.doc-footer').getBoundingClientRect().top -
              Math.max(
                ...[...panel.querySelectorAll('.exercise-item, .glossary-table, .log-lesson > :last-child')].map(
                  (e) => e.getBoundingClientRect().bottom,
                ),
              ),
            lessons: panel.querySelectorAll('.log-lesson').length,
            examplesAtWork: panel.querySelectorAll('.log-lesson .lesson-example').length,
            warnings: panel.querySelectorAll('.log-lesson .lesson-warning').length,
            steps: panel.querySelectorAll('.log-lesson .lesson-flow, .quantity-chart, .lesson-compare').length,
            comparisons: panel.querySelectorAll('.history-comparison img').length,
            diploma: panel.querySelector('.lesson-top span')?.textContent,
            badImages: [...panel.querySelectorAll('.log-lesson img')].filter(i => !i.naturalWidth || i.height < 35).length,
            words: panel.querySelectorAll('.lesson-terms dt').length,
            diagrams: panel.querySelectorAll('.glossary-diagram').length,
            examples: panel.querySelectorAll('.glossary-text-example').length,
            rows: panel.querySelectorAll('.glossary-table tbody tr').length,
            start: panel.querySelector('tbody th, .theory-heading')?.textContent,
          }),
        )
      })
      const count = (key) => panels.reduce((s, p) => s + p[key], 0)
      const copies = sheetFormat === 'a4-portrait' ? 1 : 2
      console.log(
        kind,
        sheetFormat,
        panels.length,
        Math.min(...panels.map((p) => p.bottom)),
        count('lessons'),
        count('diagrams'),
        panels.filter((p) => p.bottom < 25),
      )
      if (process.env.COURSE_CAPTURE) {
        await printed
          .locator('.worksheet-sheet')
          .first()
          .screenshot({ path: process.env.COURSE_CAPTURE + kind + '-' + sheetFormat + '.png' })
      }
      assert.deepEqual(errors, [])
      if (gloss) {
        assert.equal(count('rows'), glossaries.reduce((sum, sheet) => sum + sheet.count, 0) * copies)
        assert.equal(count('diagrams') + count('examples'), count('rows'))
      } else {
        assert.equal(count('lessons'), panels.length)
        assert.equal(count('examplesAtWork'), panels.length)
        assert.equal(count('warnings'), panels.length)
        assert.equal(count('comparisons'), 6 * copies)
        assert.equal(count('badImages'), 0)
        assert(panels.every(p => p.diploma === kind.toUpperCase()))
        assert(count('steps') >= copies)
        assert.equal(count('words'), (modules.length - 1) * 2 * copies)
      }
      assert(panels.every((p) => p.bottom >= 25))
      await page.close()
    }
  }
} finally {
  await browser.close()
  await server?.close()
}
