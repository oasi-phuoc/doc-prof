import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const url = base + '/interactif/figaro'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await context.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'figaro-test-local'))
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(240000)
  const source = { domain:'tcf-csc', topic:'tcf-ce', exerciseType:'tcf-ce-ex-1', count:1, columns:1,
    difficulty:'facile' }
  const recipe = { version:1, seed:961304008, evalMode:false, pointsPerQuestion:1,
    institutional:{}, libreMode:false, libreSnapshot:null }
  const fiche = (id, tcfFormModes) => ({ id, name:id, domains:[source.domain], createdAt:'v1', updatedAt:'v1',
    recipe: { ...recipe, pages:[{ ...source, tcfFormModes }] } })
  const fiches = [fiche('Lecture en texte', [null,'qcm_texte']), fiche('Lecture mixte', [null,'qcm_image','lignes'])]
  const pair = fiche('Deux documents', [null,'qcm_image'])
  pair.recipe.pages.push({ ...source, tcfFormModes: [null,'qcm_texte'] })
  fiches.push(pair)
  await page.route('**/fiches', route => route.request().isNavigationRequest()
    ? route.continue() : route.fulfill({json:{fiches}}))
  const click = name => page.getByRole('button', {name:new RegExp('^'+name)}).first().click()
  async function open(name) {
    await page.goto(url, {waitUntil:'domcontentloaded'})
    await click('Utiliser une fiche')
    await click(name)
  }
  await open('Lecture en texte')
  await page.getByText('Voir les questions').click()
  await page.locator('.fg-review li button').first().click()
  await page.locator('.fg-review .fg-document').waitFor()
  assert.match(await page.locator('.fg-review .fg-document').innerText(), /^Comment retirer votre certificat/)
  assert.equal(await page.locator('.fg-review .fg-choices img').count(), 0)
  assert.match(await page.locator('.fg-review .fg-choices').innerText(), /pièce d.identité/)
  await open('Lecture mixte')
  await click('Atelier guidé')
  await page.locator('.fg-workshop .fg-task-pictures img:visible').first().waitFor()
  assert.equal(await page.locator('.fg-task-pictures img:visible').count(),3)
  assert.equal(await page.locator('.fg-workshop details[open]').count(),0)
  await page.getByText('Voir le modèle après l’activité').click()
  assert.match(await page.locator('.fg-workshop details').innerText(),/A5/)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await open('Deux documents')
  await page.getByText('12 questions · Sans chrono').waitFor()
  const images = /\.(png|jpe?g|webp|svg)(\?.*)?$/i
  await page.route(images, route => route.abort())
  await click('Lancer le quiz')
  await page.getByRole('heading', { name:'La figure de la question 1 ne s’affiche pas.' }).waitFor()
  await page.getByText('Questions concernées · 1, 2, 3, 4, 5, 6', {exact:true}).waitFor()
  await click('Écarter les questions concernées')
  await page.getByText('6 questions · Sans chrono').waitFor()
  assert.equal(await page.getByRole('button', {name:'Lancer le quiz'}).isDisabled(), true)
  await page.getByLabel('Jouer seulement les questions compatibles').check()
  await click('Lancer le quiz')
  await page.locator('.fg-turn h2').waitFor()
  await page.unroute(images)
  await open('Deux documents')
  await page.getByText('12 questions · Sans chrono').waitFor()
  assert.deepEqual(errors,[])
  console.log('TCF · QCM en texte et copie mixte avec trois images et modèle différé vérifiés à 390 px.')
} finally { await browser.close() }
