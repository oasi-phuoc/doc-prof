import assert from 'node:assert/strict'
import AxeBuilder from '@axe-core/playwright'
import { chromium } from 'playwright'
import { generatorButton as button, seedAdditionSheet } from '../generator-controls.mjs'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 }, hasTouch: true })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  await seedAdditionSheet(page)
  await page.goto('/generateur')

  const toolbar = button(page, 'Mode libre')
  await toolbar.waitFor()
  await button(page, '+ Page').click()
  await button(page, '+ Exercice').click()

  async function audit(state, target = page) {
    await target.evaluate(() => document.fonts.ready)
    const { violations } = await new AxeBuilder({ page: target })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    assert.deepEqual(violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]), [], state)
  }

  await audit('Paramètres simples, deux pages et deux exercices')
  await toolbar.press('Enter')
  const panel = page.locator('#activity-editor')
  await panel.and(page.locator(':focus')).waitFor()
  await panel.getByText('Espacement de l’activité', { exact: true }).click()
  await audit('Éditeur Libre sur ordinateur')

  const field = button(panel, 'Niveau')
  await field.press('ArrowDown')
  const options = page.getByRole('listbox', { name: 'Niveau', exact: true })
  const current = options.getByRole('option', { selected: true })
  await current.and(page.locator(':focus')).waitFor()
  await page.keyboard.press('Home')
  const first = options.getByRole('option', { name: 'Facile', exact: true })
  await first.and(page.locator(':focus')).waitFor()
  await page.keyboard.press('End')
  const last = options.getByRole('option').last()
  await last.and(page.locator(':focus')).waitFor()
  await page.keyboard.press('ArrowUp')
  await options.getByRole('option').nth(-2).and(page.locator(':focus')).waitFor()
  await audit('Liste du niveau ouverte au clavier')
  await page.keyboard.press('Escape')
  await options.waitFor({ state: 'detached' })
  await field.and(page.locator(':focus')).waitFor()

  await field.press('Space')
  await page.keyboard.press('Home')
  await page.keyboard.press('Enter')
  const easy = panel.getByRole('button', { name: 'Niveau · Facile', exact: true })
  await easy.and(page.locator(':focus')).waitFor()
  await field.press('ArrowDown')
  await page.keyboard.press('Tab')
  await options.waitFor({ state: 'detached' })
  assert.equal(await field.and(page.locator(':focus')).count(), 0)

  const previewScroll = page.getByRole('region', { name: 'Défilement de l’aperçu', exact: true })
  await previewScroll.focus()
  await previewScroll.and(page.locator(':focus')).waitFor()
  await page.setViewportSize({ width: 320, height: 900 })
  await easy.focus()
  await audit('Éditeur Libre à 320 px')
  await button(page, 'Aperçu').tap()
  await page.locator('#activity-preview').and(page.locator(':focus')).waitFor()
  await audit('Aperçu Libre à 320 px')
  await button(page, 'Édition').tap()
  await easy.and(page.locator(':focus')).waitFor()

  const lock = button(panel, 'Verrou de la question 1')
  await lock.press('Enter')
  assert.equal(await lock.getAttribute('aria-pressed'), 'true')
  await audit('Question verrouillée à 320 px')
  await lock.press('Enter')
  await button(panel, 'Retirer cet exercice').press('Enter')
  await button(panel, 'Retirer cet exercice').waitFor({ state: 'detached' })
  const activePage = panel.getByRole('group', { name: 'Feuilles', exact: true }).getByRole('button', { pressed: true })
  await activePage.and(page.locator(':focus')).waitFor()
  await button(panel, 'Retirer cette page').press('Enter')
  await button(panel, 'Retirer cette page').waitFor({ state: 'detached' })
  await activePage.and(page.locator(':focus')).waitFor()
  await button(panel, 'Fermer le mode libre').press('Enter')
  await toolbar.and(page.locator(':focus')).waitFor()
  const calligraphy = await context.newPage()
  await calligraphy.addInitScript(() => {
    const pages = [{ domain: 'calligraphie', topic: 'calli-libre', exerciseType: 'calli-mots',
      calliText: 'école\nmaison', difficulty: 'facile', count: 2, columns: 1 }]
    history.replaceState({ clairfleFiche: { id: null, name: 'Calligraphie témoin', recipe: {
      version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
      libreMode: false, libreSnapshot: null, printCorrections: false, pages,
    } } }, '')
  })
  await calligraphy.goto('/generateur')
  await button(calligraphy, 'Mode libre').click()
  const help = button(calligraphy, 'Aide pour la taille d’écriture')
  const note = calligraphy.getByRole('tooltip')
  const size = calligraphy.getByRole('group', { name: 'Taille d’écriture', exact: true })
  const initial = await size.boundingBox()
  await note.waitFor({ state: 'hidden' })
  await help.hover()
  assert.equal(await note.isVisible(), false)
  await note.waitFor({ state: 'visible' })
  assert.deepEqual(await size.boundingBox(), initial)
  await size.hover()
  await note.waitFor({ state: 'hidden' })
  await help.focus()
  await note.waitFor({ state: 'visible' })
  assert.equal(await help.getAttribute('aria-describedby'), await note.getAttribute('id'))
  await help.press('Escape')
  await note.waitFor({ state: 'hidden' })
  await help.and(calligraphy.locator(':focus')).waitFor()
  await calligraphy.setViewportSize({ width: 320, height: 900 })
  await help.tap()
  await note.waitFor({ state: 'visible' })
  const bounds = await note.boundingBox()
  const control = await size.boundingBox()
  assert(bounds.x >= 0 && bounds.x + bounds.width <= 320)
  assert(bounds.y >= control.y + control.height || bounds.y + bounds.height <= control.y)
  await audit('Aide contextuelle ouverte au toucher à 320 px', calligraphy)
  assert.equal(await calligraphy.locator('.print-only-sheets').getByText(/La fiche démarre avec/).count(), 0)
  await calligraphy.close()
  console.log('Clavier, tactile, aide contextuelle, focus après retrait et sept audits axe-core vérifiés.')

} finally {
  await browser.close()
}
