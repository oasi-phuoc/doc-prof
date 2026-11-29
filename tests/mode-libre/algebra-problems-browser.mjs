import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const config of [
    { domain: 'algèbre', topic: 'equations', exerciseType: 'equations-simple' },
    { domain: 'algèbre', topic: 'fonctions', exerciseType: 'fonctions-regle' },
    { domain: 'tcf-cfr', topic: 'tcf-cfr-ce', exerciseType: 'tcf-consignes' },
  ]) {
    const page = await context.newPage()
    await page.addInitScript((config) => {
      localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
      if (history.state?.clairfleFiche) return
      history.replaceState({ ...history.state, clairfleFiche: { id: 'fixture', name: 'Fiche témoin', recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
        printCorrections: false, pages: [{ ...config, count: 1, columns: 1, difficulty: 'moyen' }],
      } } }, '')
    }, config)
    await page.goto('/generateur')
    const print = page.locator('.print-only-sheets')
    await print.locator('.worksheet-sheet').first().waitFor({ state: 'attached' })
    await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
    const panel = page.locator('#activity-editor')
    if (config.exerciseType === 'equations-simple') {
      const equation = panel.getByLabel('Équation 1', { exact: true })
      await equation.fill('3x + 7 = 31')
      assert.equal(await panel.getByRole('status', { name: 'Corrigé 1' }).textContent(), 'x = 8')
      assert.match(await print.textContent(), /3x\s*\+\s*7\s*=\s*31/)
      await equation.fill('x = x')
      assert.match(await panel.getByRole('alert').textContent(), /valeur unique/)
    } else if (config.exerciseType === 'fonctions-regle') {
      await panel.getByLabel('Coefficient de x', { exact: true }).fill('8')
      await panel.getByLabel('Ordonnée à l’origine', { exact: true }).fill('4')
      assert.equal(await panel.getByRole('status', { name: 'Corrigé 1' }).textContent(), 'y = 8x + 4')
    } else {
      await panel.getByLabel('Compréhension écrite', { exact: true }).fill('Lisez le texte avec attention.')
      assert.match(await print.textContent(), /Lisez le texte avec attention/)
      assert.equal(await panel.getByRole('button', { name: /Retirer/ }).count(), 0)
    }
    await page.close()
  }
  console.log('Équation, fonction et consignes éditées dans Chromium.')
} finally {
  await browser.close()
}
