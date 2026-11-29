import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1600, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const config of [
    { domain: 'algèbre', topic: 'fractions', exerciseType: 'fractions-vers-decimal' },
    { domain: 'géométrie', topic: 'figures', exerciseType: 'figures-tracer-droites' },
    { domain: 'tcm-csc', topic: 'tcm-csc-test', exerciseType: 'tcm-csc-ex19' },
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
    if (config.exerciseType === 'fractions-vers-decimal') {
      const denominator = panel.getByLabel('Dénominateur', { exact: true })
      await panel.getByLabel('Numérateur', { exact: true }).fill('1')
      await denominator.fill('8')
      assert.equal(await panel.getByRole('status', { name: 'Corrigé 1' }).textContent(), '0,125')
      await denominator.fill('3')
      assert.match(await panel.getByRole('alert').textContent(), /exacte/)
      assert.equal(await panel.getByRole('status', { name: 'Corrigé 1' }).textContent(), '0,125')
    } else if (config.exerciseType === 'figures-tracer-droites') {
      await panel.getByLabel('Construction', { exact: true }).selectOption('1')
      assert.match(await print.textContent(), /perpendiculaire/)
      await panel.getByLabel('Abscisse de P', { exact: true }).fill('999')
      assert.match(await panel.getByRole('alert').textContent(), /cadre/)
    } else {
      await panel.getByLabel('Colonne 1', { exact: true }).fill('8')
      await panel.getByLabel('Ligne 1', { exact: true }).fill('7')
      assert.match(await panel.getByRole('status', { name: 'Corrigé du repérage' }).textContent(), /\(H ; 7\)/)
    }
    await page.close()
  }
  console.log('Fractions, tracés et coordonnées éditables vérifiés dans Chromium.')
} finally {
  await browser.close()
}
