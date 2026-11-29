import assert from 'node:assert/strict'
import AxeBuilder from '@axe-core/playwright'
import { chromium } from 'playwright'
import { generatorButton as button } from '../generator-controls.mjs'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 }, hasTouch: true })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  await page.goto('/generateur')

  const toolbar = button(page, 'Mode libre')
  await toolbar.waitFor()
  await button(page, '+ Page').click()
  await button(page, '+ Exercice').click()

  async function audit(state) {
    await page.evaluate(() => document.fonts.ready)
    const { violations } = await new AxeBuilder({ page })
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
  console.log('Clavier, tactile, états des sélections, focus après retrait et six audits axe-core vérifiés.')
} finally {
  await browser.close()
}
