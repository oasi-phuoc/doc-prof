import { generatorButton } from '../generator-controls.mjs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = process.env.BASE_URL ? null : await createServer({
  server: { host: '127.0.0.1', port: 0, hmr: false },
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__libre_fiches') },
})
const button = (scope, name) => generatorButton(scope, name)
let browser
try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const [domain, topic, exerciseType, settings] of [
    ['grammaire', 'gram-present', 'gram-ex-etre-qcm-conj', {
      grammarActivityId: 'gram-ex-etre-qcm-conj', grammarLevel: 'A1', grammarPresentation: 'choice',
      grammarBankRevision: 'etre-a1-2026-11-11.1', grammarPreview: true,
    }],
    ['grammaire', 'gram-temps', 'gram-parcours-cabinet-dentaire-a2'],
    ['grammaire', 'gram-temps', 'gram-ex-meteo-saisons-vocab-illustre'],
    ['algèbre', 'additions', 'addition-retenue-guidee'],
    ['géométrie', 'figures', 'figures-proprietes'],
  ]) {
    const page = await context.newPage()
    page.setDefaultTimeout(15000)
    await page.addInitScript(({ domain, topic, exerciseType, settings }) => {
      localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
      if (history.state?.clairfleFiche) return
      history.replaceState({ ...history.state, clairfleFiche: {
        id: 'fixture', name: 'Fiche témoin',
        recipe: { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
          libreSnapshot: null, printCorrections: false,
          pages: [{ domain, topic, exerciseType, difficulty: 'facile', count: 2, columns: 1, ...settings }],
        },
      } }, '')
    }, { domain, topic, exerciseType, settings })
    await page.goto('/generateur')
    const print = page.locator('.print-only-sheets')
    await print.locator('.worksheet-sheet').first().waitFor({ state: 'attached' })
    const before = await print.textContent()
    await button(page, 'Mode libre').click()
    const panel = page.locator('#activity-editor')
    assert.equal(await print.textContent(), before, exerciseType)
    assert.equal(await button(panel, 'Valider les changements').count(), 0, exerciseType)
    if (exerciseType === 'gram-ex-etre-qcm-conj') {
      const questions = panel.getByRole('list', { name: 'Questions de grammaire', exact: true }).locator('details')
      const second = questions.nth(1)
      const reroll = button(second, 'Régénérer cette unité')
      const renderedQuestions = print.locator('.exercise-item')
      const initial = await renderedQuestions.allTextContents()
      assert.equal(initial.length, 2)
      await button(page, 'Fiche élève (cliquer pour corrigé)').click()
      const correction = button(page, 'Corrigé (cliquer pour fiche élève)')
      await second.locator('summary').click()

      await reroll.click()
      assert(await second.evaluate((unit) => unit.open), 'La deuxième question reste ouverte après le tirage.')
      assert(await reroll.evaluate((control) => document.activeElement === control), 'Le bouton de la question remplacée garde le focus.')
      assert(await correction.isVisible(), 'Le corrigé reste affiché après le tirage.')
      const drawn = await renderedQuestions.allTextContents()
      assert.equal(drawn[0], initial[0])
      assert.notEqual(drawn[1], initial[1])

      await page.keyboard.press('Enter')
      assert(await second.evaluate((unit) => unit.open))
      assert(await reroll.evaluate((control) => document.activeElement === control))
      assert(await correction.isVisible())
      const redrawn = await renderedQuestions.allTextContents()
      assert.equal(redrawn[0], initial[0])
      assert.notEqual(redrawn[1], drawn[1])
    } else if (exerciseType.startsWith('gram-parcours')) {
      await panel.getByRole('textbox', { name: 'Consigne (sinon consigne du type)', exact: true }).fill('Consigne CE témoin')
      await button(panel, 'Étape du parcours').click()
      await panel.getByRole('option', { name: /^Production orale/ }).click()
      await panel.getByRole('textbox', { name: 'Consigne (sinon consigne du type)', exact: true }).fill('Consigne PO témoin')
      assert.match(await print.textContent(), /Consigne CE témoin/)
      assert.match(await print.textContent(), /Consigne PO témoin/)
      assert.equal(await print.locator('.worksheet-sheet').count(), 4)
    } else if (exerciseType.endsWith('vocab-illustre')) {
      const card = panel.locator('details').filter({ has: page.getByLabel('Mot ou expression') }).first()
      await card.locator('summary').click()
      await card.getByLabel('Mot ou expression').fill('Vocabulaire témoin')
      await button(card, 'Verrouiller').click()
      assert.match(await print.textContent(), /Vocabulaire témoin/)
      await button(panel, 'Remplacer les cartes déverrouillées').click()
      assert.match(await print.textContent(), /Vocabulaire témoin/)
      assert.equal(await card.locator('summary').textContent(), '1. Vocabulaire témoin · Verrouillée')
    } else if (exerciseType === 'addition-retenue-guidee') {
      const calculation = panel.getByRole('group', { name: 'Calcul colonne 1', exact: true })
      const first = calculation.getByLabel('Premier nombre')
      const second = calculation.getByLabel('Second nombre')
      await second.fill('39')
      await first.fill('58')
      assert.equal(await calculation.getByRole('status').textContent(), '97')
      await first.fill('50')
      assert.match(await calculation.getByRole('alert').textContent(), /retenue/)
      assert.equal(await calculation.getByRole('status').textContent(), '97')
      assert.notEqual(await print.textContent(), before)
    } else {
      const figure = await print.locator('.geo-block svg').first().innerHTML()
      await panel.getByLabel('Forme 1', { exact: true }).selectOption('triangle équilatéral')
      assert.equal(await panel.getByRole('status', { name: 'Axes de symétrie 1' }).textContent(), '3')
      assert.notEqual(await print.locator('.geo-block svg').first().innerHTML(), figure)
    }
    await page.close()
  }
  console.log('Focus après régénération en grammaire, parcours, vocabulaire, retenues et propriétés des figures vérifiés.')
} finally {
  await browser?.close()
  await server?.close()
}
