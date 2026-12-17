import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const page = await context.newPage()
  page.setDefaultTimeout(90000)
  await page.goto(url + '/generateur', { waitUntil: 'domcontentloaded' })
  await generatorButton(page, 'Domaine').click()
  await page.getByRole('option', { name: 'Grammaire', exact: true }).click()
  await page.getByRole('button', { name: 'Cours FLE · A1 et A2' }).click()
  const dialog = page.getByRole('dialog', { name: 'Cours FLE' })
  const click = name => dialog.getByRole('button', { name, exact: true }).click()
  const choose = (name, value) => dialog.getByRole('combobox', { name, exact: true }).selectOption(value)
  assert.equal(await dialog.locator('article h2').innerText(), 'Enchanté !')
  await click('Vocabulaire')
  await dialog.getByRole('button', { name: /l’alphabet/ }).click()
  await dialog.locator('.fle-word-audio audio').evaluate(audio => new Promise((resolve, reject) => {
    if (audio.readyState >= 2) return resolve()
    audio.onloadeddata = resolve
    audio.onerror = () => reject(new Error(audio.src))
  }))
  await choose('Leçon', 'a1-l05')
  assert.equal(await dialog.locator('.fle-word-audio').count(), 0)
  await click('Grammaire')
  await choose('Notion', 'a1-l05-3')
  await choose('Fiche', 'scenes')
  await click('Voir le corrigé')
  await click('Mélanger les choix')
  assert.equal(await dialog.locator('figcaption').filter({ hasText: '✓' }).count(), 3)
  await page.evaluate(() => {
    window.print = () => {
      const stack = document.querySelector('.fle-stack')
      stack.dataset.pages = String(stack.children.length)
      stack.dataset.clean = String(!/Guide pédagogique|Corrigé|✓|Message à lire/.test(stack.textContent))
    }
  })
  await click('Imprimer le dossier élève')
  await dialog.locator('[data-pages="16"][data-clean="true"]').waitFor()
  await click('FLE A2')
  await choose('Leçon', 'a2-l24')
  await click('Communication')
  await choose('Fiche', 'task')
  for (const skill of ['CO', 'CE', 'PO', 'PE']) {
    await choose('Compétence', skill)
    assert.equal(await dialog.locator('article section').count(), 1)
  }
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'detached' })
  assert.ok(await generatorButton(page, 'Domaine').isVisible())
  console.log('Parcours FLE A1 et A2, choix, corrigés et impression vérifiés.')
} finally {
  await browser.close()
}
