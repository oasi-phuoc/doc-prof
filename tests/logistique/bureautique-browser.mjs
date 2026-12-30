import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { generatorButton } from '../generator-controls.mjs'

const catalog = JSON.parse(await readFile(new URL('../../src/logistique/bureautique/activites.json', import.meta.url)))
const server = await createServer({
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__office_test') },
  server: { host: '127.0.0.1', port: 5219, strictPort: true, hmr: false, watch: null },
})
let browser
try {
  await server.listen()
  const base = 'http://127.0.0.1:5219'
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ viewport: { width: 1366, height: 900 }, acceptDownloads: true })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await context.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'office-test'))
  const page = await context.newPage()
  const errors = []
  const calls = []
  let status = 200
  page.on('pageerror', error => errors.push(error.message))
  page.on('dialog', dialog => dialog.accept())
  await page.route('**/__office_test/fiches', route => route.fulfill({ json: { fiches: [] } }))
  await page.route('**/__office_test/bureautique/**', route => {
    const request = route.request()
    const url = new URL(request.url())
    calls.push([request.headers().authorization, url.pathname.split('/').at(-1), url.searchParams.get('lot')])
    if (status !== 200) return route.fulfill({ status, json: { error: 'Une pièce est manquante.' } })
    return route.fulfill({ contentType: 'application/zip', body: Buffer.from('504b0506' + '00'.repeat(18), 'hex') })
  })
  page.setDefaultTimeout(15_000)
  await page.goto(base + '/generateur', { timeout: 90_000 })
  const select = async (label, option) => {
    if (!await page.locator('#tab-exercise[aria-selected=true]').count()) await page.locator('#tab-exercise').click()
    await generatorButton(page, label).click()
    await page.getByRole('option', { name: option, exact: true }).click()
  }
  const open = page.getByRole('button', { name: 'Bureautique · Exercices et évaluations' })
  const dialog = page.getByRole('dialog', { name: 'Bureautique' })
  const moduleFilter = dialog.getByRole('combobox', { name: 'Module bureautique' })
  const search = dialog.getByRole('searchbox')
  const detail = dialog.getByRole('article')
  const reset = dialog.getByRole('button', { name: 'Effacer les filtres' })
  async function download(button, code, part) {
    const waiting = page.waitForEvent('download')
    await dialog.getByRole('button', { name: button, exact: true }).click()
    const file = await waiting
    assert.equal(file.suggestedFilename(), code + '-' + part + '.zip')
    assert.deepEqual(calls.at(-1), ['Bearer office-test', code, part])
  }
  await generatorButton(page, 'Domaine').waitFor({ timeout: 90_000 })
  assert.equal(await open.count(), 0)
  await select('Domaine', 'Logistique CFC')
  assert.equal(await open.count(), 0)
  await select('Thème', '800 — ICT')
  await select('Module', '805 — Word Microsoft 365')
  await open.click()
  await dialog.waitFor()
  assert.equal(await moduleFilter.inputValue(), '805')
  assert.equal(await dialog.getByRole('radio').count(), 71)
  await dialog.getByRole('combobox', { name: 'Année' }).selectOption('1re année')
  await dialog.getByRole('combobox', { name: 'Type' }).selectOption('evaluation')
  assert.equal(await dialog.getByRole('radio').count(), 12)
  await search.fill('materiel Calage')
  assert.equal(await dialog.getByRole('radio').count(), 1)
  assert.match(await detail.innerText(), /W1-E4A/)
  assert.match(await detail.innerText(), /26 pts/)

  for (const [label, part] of [['Données', 'donnees'], ['Base et ressources', 'base'], ['Résultat et barème', 'resultat'], ['Dossier complet', 'complet']]) {
    await download(label, 'W1-E4A', part)
  }
  status = 404
  await dialog.getByRole('button', { name: 'Données' }).click()
  await dialog.getByRole('alert').filter({ hasText: 'Une pièce est manquante.' }).waitFor()
  assert.equal(await dialog.getByRole('button', { name: 'Données' }).isEnabled(), true)
  await search.fill('Aucun sujet de cette sorte')
  assert.equal(await detail.count(), 0)
  assert.equal(await dialog.getByRole('radio').count(), 0)
  await reset.click()
  assert.equal(await dialog.getByRole('alert').count(), 0)
  assert.deepEqual(await dialog.getByRole('radio').evaluateAll(nodes => nodes.map(n => n.value)), catalog.filter(x => x.diploma !== 'AFP').map(x => x.id))
  status = 200
  await search.fill('palette de futs')
  assert.equal(await dialog.getByRole('radio').count(), 1)
  assert.match(await detail.innerText(), /35 pts/)
  await reset.click()
  assert.equal(await dialog.locator('input[type=radio]:checked').inputValue(), 'XL1-E05A-CFC')
  await download('Base et ressources', 'XL1-E05A-CFC', 'base')
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  assert.match(await generatorButton(page, 'Module').innerText(), /805/)
  await select('Domaine', 'Logistique AFP')
  await select('Thème', '800 — ICT')
  await select('Module', '804 — Fondation Microsoft 365')
  await open.click()
  await dialog.waitFor()
  assert.equal(await moduleFilter.inputValue(), '804')
  await reset.click()
  assert.deepEqual(await dialog.getByRole('radio').evaluateAll(nodes => nodes.map(n => n.value)), catalog.filter(x => x.diploma !== 'CFC').map(x => x.id))
  await moduleFilter.selectOption('806')
  await search.fill('XL1-E05A')
  assert.equal(await dialog.getByRole('radio').count(), 1)
  assert.match(await detail.innerText(), /32 pts/)
  await download('Résultat et barème', 'XL1-E05A-AFP', 'resultat')
  await moduleFilter.selectOption('807')
  await search.fill('')
  await dialog.getByRole('radio', { name: /PP3-09/ }).check()
  assert.match(await detail.innerText(), /PP3-09/)
  assert.equal(await dialog.getByRole('button', { name: 'Résultat et barème' }).count(), 0)
  await download('Résultat', 'PP3-09', 'resultat')
  await dialog.getByRole('button', { name: 'Fermer', exact: true }).click()
  await page.setViewportSize({ width: 360, height: 760 })
  await open.click()
  await dialog.waitFor()
  await moduleFilter.selectOption('808')
  assert.equal(await dialog.getByRole('radio').count(), 1)

  assert.ok(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth + 1))
  await download('Dossier complet', 'N1-01', 'complet')
  await dialog.getByRole('button', { name: 'Fermer', exact: true }).click()
  assert.deepEqual(errors, [])
  console.log('Bureautique AFP/CFC · Catalogue, filtres, téléchargements et erreurs sur ordinateur et mobile')
} finally {
  await browser?.close()
  await server.close()
}
