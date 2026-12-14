import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = process.env.BASE_URL ? null : await createServer({
  server: { host: '127.0.0.1', port: 0, hmr: false, watch: null },
})
let browser
try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1430, height: 1000 } })
  const square = { domain: 'géométrie', topic: 'aires', exerciseType: 'aires-carre', count: 1, columns: 1, difficulty: 'facile' }
  const addition = { domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', count: 4, columns: 1, difficulty: 'facile' }
  const grammar = {
    domain: 'grammaire', topic: 'gram-present', exerciseType: 'gram-ex-etre-qcm-conj', count: 2, columns: 1,
    difficulty: 'facile', grammarActivityId: 'gram-ex-etre-qcm-conj', grammarLevel: 'A1', grammarPresentation: 'choice',
    grammarBankRevision: 'etre-a1-2026-11-11.1', grammarPreview: true,
  }

  for (const sheetFormat of ['a4-portrait', 'a5-double-landscape']) {
    const page = await context.newPage()
    page.setDefaultTimeout(120000)
    await page.addInitScript(({ sheetFormat, pages }) => {
      const owner = 'navigation-temoin'
      localStorage.setItem('clairfle-fiche-sync', 'cfu_test-' + owner)
      localStorage.setItem('clairfle-personal-session', JSON.stringify({
        expiresAt: Date.now() + 600000,
        user: { id: owner, givenName: 'Enseignant', familyName: 'Témoin', email: 'navigation@example.test',
          account: 'partial', domains: ['géométrie', 'algèbre', 'grammaire'] },
      }))
      if (!history.state?.clairfleFiche) {
        history.replaceState({ ...history.state, clairfleFiche: {
          id: sheetFormat, name: 'Navigation témoin', sessionOwner: owner,
          recipe: { version: 1, pages, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
            libreMode: true, libreSnapshot: null, printCorrections: true, sheetFormat },
        } }, '')
      }
      window.navigationWrites = []
      const put = IDBObjectStore.prototype.put
      IDBObjectStore.prototype.put = function (value, ...args) {
        if (this.name === 'worksheets') window.navigationWrites.push('revisions' in value ? 'revision' : 'position')
        return put.call(this, value, ...args)
      }
    }, { sheetFormat, pages: [square, addition, grammar] })
    await page.goto('/generateur')
    await page.locator('#activity-editor').getByRole('button', { name: 'Question 1', exact: true }).click()
    await page.locator('#activity-options-panel').getByLabel(/côté/i).first().fill('13')
    await page.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
    await page.evaluate(() => { window.navigationWrites = [] })

    const tabs = page.getByRole('group', { name: 'Feuilles', exact: true })
    const third = tabs.getByRole('button', { name: 'Page 3', exact: true })
    await third.click()
    await page.waitForFunction(() => window.navigationWrites.includes('position'))
    assert.deepEqual(await page.evaluate(() => window.navigationWrites), ['position'])

    await page.reload()
    await page.getByText('Brouillon récupéré.', { exact: true }).waitFor()
    assert.equal(await third.getAttribute('aria-pressed'), 'true')
    assert(await page.locator('.a4-frame [data-exercise-type="gram-ex-etre-qcm-conj"]').count())
    await tabs.getByRole('button', { name: 'Page 1', exact: true }).click()
    const editedHalf = sheetFormat === 'a5-double-landscape' ? '.a5-half.is-left ' : ''
    await page.locator(`.a4-frame ${editedHalf}[data-exercise-type="aires-carre"]`).getByText(/13 cm/).first().waitFor()
    console.log(`${sheetFormat} — position récupérée et question modifiée conservée`)
    await page.close()
  }
} finally {
  await browser?.close()
  await server?.close()
}
