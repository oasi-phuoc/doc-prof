import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1920, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const [topic, exerciseType] of [
    ['conversions', 'mesures-lire-segment'], ['reperage', 'reperage-plan-trajet-court'], ['vues-solides', 'figures-plan-piles'],
    ['transformations', 'transformations-rotation-guidee'],
  ]) {
    const page = await context.newPage()
    await page.addInitScript(({ topic, exerciseType }) => {
      localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
      if (history.state?.clairfleFiche) return
      history.replaceState({ ...history.state, clairfleFiche: {
        id: 'fixture', name: 'Fiche témoin',
        recipe: { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
          libreSnapshot: null, printCorrections: false,
          pages: [{ domain: 'géométrie', topic, exerciseType, difficulty: 'facile', count: 1, columns: 1 }],
        },
      } }, '')
    }, { topic, exerciseType })
    let saved
    await page.route('**/fiches/fixture', async (route) => {
      const { recipe, name } = route.request().postDataJSON()
      saved = recipe
      await route.fulfill({ json: { fiche: { id: 'fixture', name, domains: ['géométrie'],
        createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
    })
    await page.goto('/generateur')
    const print = page.locator('.print-only-sheets')
    await print.locator('.worksheet-sheet').first().waitFor({ state: 'attached' })
    await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
    const panel = page.locator('#activity-editor')
    const correction = panel.getByRole('status', { name: 'Corrigé 1', exact: true })
    const before = await correction.textContent()
    if (exerciseType === 'mesures-lire-segment') {
      const input = panel.getByLabel('Arrivée sur la règle (mm)', { exact: true })
      await input.fill('80')
      assert.match(await correction.textContent(), /8 − 0 = 8 cm/)
      await page.getByRole('button', { name: 'Enregistrer', exact: true }).click()
      const dialog = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
      await dialog.getByLabel('Enregistré par', { exact: true }).fill('Enseignant Témoin')
      await dialog.getByRole('button', { name: 'Mettre à jour', exact: true }).click()
      await dialog.waitFor({ state: 'detached' })
      assert.equal(saved.pages[0].libreItems[0].rulerSegment.endMm, 80)
      await page.reload()
      await print.locator('[aria-label*="arrive à 8 cm"]').first().waitFor({ state: 'attached' })
    } else if (exerciseType === 'reperage-plan-trajet-court') {
      const departure = panel.getByLabel('Départ', { exact: true })
      const arrival = await panel.getByLabel('Arrivée', { exact: true }).inputValue()
      const previous = await departure.inputValue()
      const value = (await departure.locator('option').evaluateAll((options) => options.map((option) => option.value)))
        .find((option) => option !== previous && option !== arrival)
      const prompt = await print.textContent()
      await departure.selectOption(value)
      assert.notEqual(await print.textContent(), prompt)
      assert.match(await correction.textContent(), /déplacements/)
    } else if (exerciseType === 'figures-plan-piles') {
      await panel.getByLabel('Pile A1', { exact: true }).fill('5')
      assert.notEqual(await correction.textContent(), before)
    } else {
      const rotation = panel.getByLabel('Sens du quart de tour', { exact: true })
      await rotation.selectOption((await rotation.inputValue()) === '0' ? '1' : '0')
      assert.notEqual(await correction.textContent(), before)
    }
    await page.close()
  }
  console.log('Règle, cheminement, empilement, quart de tour et relecture vérifiés en mode Libre.')
} finally {
  await browser.close()
}
