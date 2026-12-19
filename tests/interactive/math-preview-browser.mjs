import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
})
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1280, height: 950 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(12000)
  await page.addInitScript(() => {
    if (location.pathname !== '/generateur') return
    const geometry = (exerciseType, count = 1, extra = {}) => ({
      domain: 'géométrie', topic: exerciseType.startsWith('transformations') || exerciseType.startsWith('figures')
        ? 'transformations' : 'reperage', exerciseType, count, difficulty: 'facile', columns: 1, ...extra,
    })
    const pages = [
      geometry('figures-six-sur-quadrillage'), geometry('math-theorie-reperage-plans'),
      geometry('reperage-cadrans-lire', 6), geometry('reperage-cadrans-placer', 6),
      geometry('transformations-centrale-figure', 4, { geometryWorkshopVariant: 'placer' }),
      geometry('transformations-axiale-figure', 10, { geometryWorkshopVariant: 'placer-ox' }),
      geometry('reperage-droites', 5), geometry('reperage-construire', 5),
      geometry('reperage-plan-sion'), geometry('tcm-cfr-ex28', 5, {
        domain: 'tcm-cfr', topic: 'tcm-cfr-test', exerciseNo: 29, pointsPerQuestion: 1, realMapId: 'sierre',
      }),
    ]
    history.replaceState({ ...history.state, clairfleFiche: { id: null, name: 'Repères', recipe: {
      version: 1, seed: 42, institutional: {}, evalMode: true, pointsPerQuestion: 1, libreMode: false,
      libreSnapshot: null, sheetFormat: 'a4-portrait', printCorrections: true, pages,
    } } }, '')
  })
  await page.goto('/generateur', { waitUntil: 'domcontentloaded', timeout: 120000 })
  const editor = page.locator('#activity-editor')
  const preview = page.locator('#activity-preview .a4-frame')
  const options = page.locator('#activity-options-panel')
  const selected = label => editor.locator(`[data-question-key][aria-expanded=true][aria-label="${label}"]`).waitFor()
  const go = n => editor.getByLabel('Page ' + n, { exact: true }).click()
  const size = selector => preview.locator(selector).first().evaluate(el => getComputedStyle(el).fontSize)
  await preview.locator('.copy-grid-workshop').waitFor({ timeout: 180000 })
  await page.evaluate(() => document.fonts.ready)
  for (const i of [4, 2, 6, 3, 1, 5]) {
    await preview.locator('.copy-grid-workshop polygon').nth(i - 1).click()
    await selected('Figure ' + i)
    await options.getByText('Figure ' + i, { exact: true }).waitFor()
  }
  await go(2)
  const body = await size('.im-goal')
  for (const n of [3, 4, 5, 6, 7, 8]) {
    await go(n)
    assert.equal(await size('.exercise-instruction'), body)
    const symmetry = n === 5 || n === 6
    assert.equal(await size(symmetry ? '.coord-transform-col b' : '.coord-question-label'), body)
    if (n <= 6) {
      const row = preview.locator(symmetry ? '.coord-transform-col:last-child li' : '.coord-question').nth(2)
      assert(await row.evaluate(el => parseFloat(getComputedStyle(el).borderRadius) > 0))
      await row.click()
      if (symmetry) {
        assert(!/Colonne [12]/.test(await preview.innerText()))
        await editor.locator('[data-point-input="C"] input:focus').waitFor()
      } else {
        await selected('Point C')
        await options.getByText('Point C', { exact: true }).waitFor()
        if (n === 4) {
          const original = await row.innerText()
          await options.getByLabel('Abscisse').fill('0')
          await options.getByLabel('Ordonnée').fill('0')
          await options.getByRole('button', { name: 'Valider le point' }).click()
          await row.filter({ hasText: /0\s*;\s*0/ }).waitFor()
          assert.notEqual(await row.innerText(), original)
        }
      }
    } else {
      await preview.locator('.coord-question').nth(2).click()
      await editor.locator('[data-coordinate-question="2"]:focus').waitFor()
    }
  }
  const choose = async (where, city) => {
    await where.getByRole('button', { name: /^Lieu du plan/ }).click()
    const list = page.getByRole('listbox', { name: 'Lieu du plan' })
    assert.equal(await list.getByRole('option').count(), 15)
    await list.getByRole('option', { name: city, exact: true }).click()
  }
  for (const n of [9, 10]) {
    await go(n)
    await page.locator('#tab-exercise').click()
    assert.equal(await editor.getByRole('button', { name: /^Série de plans/ }).count(), 0)
    await choose(editor, 'Berne')
    await preview.locator('img[src*="berne-simplified"]').waitFor()
    const questions = preview.locator('.real-map-question-list > li')
    await questions.nth(3).click()
    await selected('Question 4')
    await choose(options, 'Lausanne')
    await preview.locator('img[src*="lausanne-simplified"]').waitFor()
  }
  assert.equal(await preview.count(), 2)
  const list = preview.locator('.real-map-question-list > li')
  assert.equal(await list.count(), 5)
  assert.equal(await preview.locator('.math-map-route').count(), 2)
  assert.equal(await size('.map-prompt'), await size('.exercise-instruction'))
  assert.match(await preview.last().innerText(), /5 points/)
  const before = await list.allTextContents()
  await preview.first().locator('button[aria-label^="Régénérer "]').first().click()
  await preview.locator('img.math-sion-background:not([src*="lausanne-simplified"])').waitFor()
  assert.notDeepEqual(await list.allTextContents(), before)
  const close = options.getByRole('button', { name: 'Fermer les questions', exact: true })
  if (await close.isVisible()) await close.click()
  await page.locator('#tab-exercise').click()
  await page.locator('button[aria-label="Fiche élève (cliquer pour corrigé)"]').click()
  await preview.locator('.real-map-answer.is-corrected').last().waitFor()
  assert.equal(await preview.locator('.real-map-answer.is-corrected').count(), 5)
  await page.emulateMedia({ media: 'print' })
  const overflow = await page.locator('.print-only-sheets .exercise-block').evaluateAll(blocks =>
    blocks.flatMap(block => {
      const body = block.closest('.sheet-body').getBoundingClientRect()
      const content = block.querySelector('.coord-side') ?? block
      const delta = content.getBoundingClientRect().bottom - body.bottom
      return delta > 1 ? [[block.dataset.exerciseType, delta]] : []
    }))
  assert.deepEqual(overflow, [])
  assert.deepEqual(errors, [])
  console.log('Sélection, taille du texte, plans, corrigés et impression A4 vérifiés.')
} finally {
  await browser.close()
}
