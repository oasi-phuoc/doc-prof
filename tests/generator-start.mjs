// Build with VITE_FICHES_API_URL=/__test_api to exercise the personal login path.
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright'
import { generatorButton } from './generator-controls.mjs'

const server = await preview({
  build: { outDir: process.argv[2] || 'dist' },
  preview: { host: '127.0.0.1', port: 5194, strictPort: true },
})
const url = 'http://127.0.0.1:5194'
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined })
try {
  const page = await browser.newPage()
  const errors = [], requests = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('request', request => requests.push(request.url()))
  const user = { id: 'test', givenName: 'Alex', familyName: 'Exemple', account: 'partial',
    email: 'alex@admin.vs.ch', domains: ['algèbre', 'fle-a1'] }
  await page.route('**/__test_api/auth/login', route => route.fulfill({
    json: { user, token: 'cfu_' + 'a'.repeat(64), expiresAt: Date.now() + 3600000 },
  }))
  await page.route('**/__test_api/auth/me', route => route.fulfill({ json: { user } }))
  const gate = Promise.withResolvers()
  await page.route('**/GeneratorPage-*.js', async route => {
    await gate.promise
    await route.continue()
  })
  await page.addInitScript(() => {
    window.values = []
    new MutationObserver(() => {
      const value = document.querySelector('.cfl-loading progress')?.value
      if (value !== undefined && value !== window.values.at(-1)) window.values.push(value)
    }).observe(document, { subtree: true, childList: true, attributes: true })
  })
  await page.goto(url + '/acces')
  await page.getByLabel('Adresse e-mail professionnelle').fill('alex')
  await page.getByLabel('Mot de passe', { exact: true }).fill('test-local')
  assert.ok(!requests.some(src => /\/(GeneratorPage|grammar-data|tcf-data)-/.test(src)))
  await page.getByRole('button', { name: 'Continuer vers les fiches' }).click()
  await page.waitForURL('**/generateur')
  await page.locator('.cfl-start-domain').waitFor()
  assert.deepEqual(await page.locator('.cfl-start-domain option').allTextContents(), ['Algèbre', 'FLE A1'])
  await page.getByRole('combobox', { name: 'Domaine' }).selectOption('fle-a1')
  await page.waitForFunction(() => window.values.some(value => value > 0 && value < 100))
  assert.equal(await page.locator('.generator-shell').count(), 0)
  gate.resolve()
  await generatorButton(page, 'Domaine').waitFor({ timeout: 60000 })
  assert.match(await generatorButton(page, 'Domaine').innerText(), /FLE A1/)
  const values = await page.evaluate(() => window.values)
  assert.deepEqual(values, values.toSorted((a, b) => a - b))
  assert.equal(values.at(-1), 100)
  assert.ok(!requests.some(src => /\/(BookStudio|TcfExerciseEditor|SaveFicheDialog|AudioCatalogPage|ImageGalleryPage)-/.test(src)))
  assert.deepEqual(errors, [])
  console.log('Progression et choix du domaine validés', values)

  // Start a fresh browser context to check the default path without a warm cache.
  const maths = await browser.newPage()
  maths.on('dialog', dialog => dialog.accept())
  await maths.context().addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const scripts = []
  maths.on('pageerror', error => errors.push(error.message))
  maths.on('request', request => {
    if (request.url().endsWith('.js')) scripts.push(new URL(request.url()).pathname)
  })
  await maths.goto(url + '/generateur')
  const domain = generatorButton(maths, 'Domaine')
  await domain.waitFor({ timeout: 60000 })
  assert.match(await domain.innerText(), /Algèbre/)
  assert.deepEqual(scripts.filter(path => /\/(registry|grammar-data|loader|phrases-data|approved-banks|vocab-registry)-/.test(path)), [])
  const initialBytes = await maths.evaluate(() => performance.getEntriesByType('resource')
    .filter(entry => entry.name.endsWith('.js')).reduce((n, entry) => n + entry.decodedBodySize, 0))
  console.log('Octets JavaScript au démarrage en algèbre', initialBytes)
  async function select(label) {
    await domain.click()
    await maths.getByRole('option', { name: label, exact: true }).click()
    await domain.filter({ hasText: label }).waitFor()
    assert.deepEqual(errors, [])
  }
  const before = scripts.length
  await select('ACM')
  assert.ok(scripts.slice(before).some(path => path.includes('/catalog-')))
  await select('Soutien FR')
  assert.ok(scripts.some(path => path.includes('/phrases-data-')))
  assert.ok(!scripts.some(path => /\/(loader|registry)-/.test(path)))
  await generatorButton(maths, 'Thème').click()
  await maths.getByRole('option', { name: /^HarmoS/ }).first().click()
  await generatorButton(maths, 'Thème').filter({ hasText: 'HarmoS' }).waitFor()
  assert.ok(scripts.some(path => path.includes('/registry-')))
  await select('Calligraphie')
  assert.ok(scripts.some(path => path.includes('/vocab-registry-')))
  await select('Logistique AFP')
  assert.ok(scripts.some(path => path.includes('/approved-banks-')))
  await select('TCF CSC')
  assert.ok(scripts.some(path => path.includes('/loader-')))
  await select('FLE A1')
  assert.ok(scripts.some(path => path.includes('/registry-')))
  await select('Algèbre')
  await select('FLE A1')
  assert.equal(scripts.filter(path => path.includes('/registry-')).length, 1)
  console.log('Chargement à la demande et réutilisation des banques validés')
} finally {
  await browser.close()
  await server.close()
}
