import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width: 360, height: 810 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  const page = await context.newPage()
  page.setDefaultTimeout(90000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const button = name => page.getByRole('button', { name: new RegExp('^' + name) }).first()
  const click = name => button(name).click()
  await page.goto(base + '/interactif/figaro', { waitUntil: 'domcontentloaded' })
  await click('Par thème')
  // The first visit to the selector loads all subject catalogues under Vite.
  await page.locator('select').first().selectOption('géométrie', { timeout: 240000 })
  await page.locator('select').last().selectOption('proprietes-formes')
  await click('Préparer le jeu')
  await page.getByText(/^Les réponses de cet exercice sont liées/).waitFor()
  assert.ok(await button('Figaro').isDisabled())
  await click('Lancer le quiz')
  const prompts = new Set()
  for (let number = 1; number <= 5; number++) {
    await page.getByText('Exercice · Question ' + number + ' sur 5', { exact: true }).waitFor()
    prompts.add(await page.locator('.fg-turn h2').innerText())
    if (number < 5) {
      await click('Valider le vote')
      await page.getByText('Réponse enregistrée').waitFor()
      assert.equal(await page.locator('.fg-turn .fg-success').count(), 0)
      await click('Question suivante')
    }
  }
  assert.equal(prompts.size, 5)
  await click('Révéler la réponse')
  await page.getByText('Correction', { exact: true }).waitFor()
  assert.equal(await page.getByRole('button', { name: 'À revoir', exact: true }).count(), 5)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await click('Quitter la partie')
  await click('Retour à la préparation')
  await click('Modifier la sélection')
  await page.locator('select').last().selectOption('perimetres')
  await click('Préparer le jeu')
  await click('Figaro')
  assert.ok(await button('Lancer Figaro').isEnabled())
  assert.deepEqual(errors, [])
  console.log('Géométrie · cinq questions, correction différée, combat sur les périmètres vérifiés à 360 px.')
} finally {
  await browser.close()
}
