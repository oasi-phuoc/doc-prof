import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: {width: 360, height: 820} })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  const page = await context.newPage()
  page.setDefaultTimeout(180000)
  const errors = []
  page.on('pageerror', err => errors.push(err.message))
  const button = name => page.getByRole('button', { name: new RegExp('^' + name) }).first()
  await page.goto(base + '/interactif/figaro', {waitUntil: 'domcontentloaded'})
  await button('En solo').click()
  await button('Par thème').click()
  await page.getByRole('combobox', {name: 'Activité'}).selectOption('co')
  await button('Tout retirer').click()
  await page.getByText('Les salutations', {exact:true}).click()
  await button('Préparer le jeu').click()
  await button('Lancer le quiz').waitFor()
  assert.equal(await button('Figaro').isDisabled(), true)
  await page.route('**/*.mp3', route => route.abort())
  await button('Lancer le quiz').click()
  await page.getByText('Un support manque', {exact:false}).waitFor()
  await page.getByText('Questions concernées · 1, 2', {exact:false}).waitFor()
  await page.getByText('Il ne resterait aucune question.', {exact:false}).waitFor()
  assert.equal(await button('Écarter').count(), 0)
  await page.unroute('**/*.mp3')
  await button('Réessayer').click()
  const player = page.locator('audio')
  await player.waitFor()
  assert.match(await player.getAttribute('src'), /^blob:/)
  const count = Number((await page.locator('.fg-badge').first().textContent()).split(' sur ').at(-1))
  assert.ok(count >= 2)
  await context.setOffline(true)
  await player.evaluate(el => el.play())
  await page.waitForFunction(() => document.querySelector('audio')?.currentTime > 0)
  for (let i = 0; i < count; i++) {
    await page.locator('.fg-choices button').first().click()
    if (i === count - 1) break
    assert.equal(await page.locator('.fg-success, .fg-warn').count(), 0)
    assert.equal(await page.getByText('Transcription').count(), 0)
    await button('Question suivante').click()
  }
  assert.equal(await page.locator('.fg-turn .fg-success, .fg-turn .fg-warn').count(), count)
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
  await button('Voir le bilan').click()
  await page.getByRole('heading', {name:'Bilan',exact:true}).waitFor()
  await context.setOffline(false)
  await button('Retour').click()
  await button('Modifier la sélection').click()
  await button('Tout sélectionner').click()
  await button('Préparer le jeu').click()
  await page.route('**/*.mp3', route => route.abort())
  await button('Lancer le quiz').click()
  await button('Écarter').click()
  await page.getByText('À travailler à part', {exact:false}).click()
  await page.getByText('Questions écartées à ta demande', {exact:false}).waitFor()
  assert.equal(await button('Lancer le quiz').isDisabled(), true)
  await page.getByLabel('Jouer seulement les questions compatibles').check()
  await page.unroute('**/*.mp3')
  await button('Lancer le quiz').click()
  await player.waitFor()
  assert.deepEqual(errors, [])
  console.log('Écoute sur mobile · panne simulée, reprise puis ' + count + ' questions hors connexion, correction groupée.')
} finally {
  await browser.close()
}
