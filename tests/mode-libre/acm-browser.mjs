import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = process.env.BASE_URL ? null : await createServer({
  server: { host: '127.0.0.1', port: 0, hmr: false },
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__libre_fiches') },
})
const button = (scope, name) => scope.getByRole('button', { name, exact: true })
const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFElEQVR4nGPU9r7DgA0wYRUdtBIAC9IBYkd6Sd0AAAAASUVORK5CYII=', 'base64')
const [exerciseType = 'acm-origami-chien', topic = 'acm-origami'] = process.argv.slice(2)
let browser
try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  page.setDefaultTimeout(12000)
  await page.addInitScript(({ exerciseType, topic }) => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    if (history.state?.clairfleFiche) return
    history.replaceState({ ...history.state, clairfleFiche: {
      id: 'fixture', name: 'Atelier témoin',
      recipe: { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
        libreSnapshot: null, printCorrections: false,
        pages: [{ domain: 'acm', topic, exerciseType, difficulty: 'facile', count: 1, columns: 1 }],
      },
    } }, '')
  }, { exerciseType, topic })
  let saved
  await page.route('**/lib/images/acm/**', (route) => route.fulfill({ contentType: 'image/png', body: png }))
  await page.route('**/fiches/fixture', async (route) => {
    assert.equal(route.request().method(), 'PUT')
    const { recipe, name } = route.request().postDataJSON()
    saved = recipe
    await route.fulfill({ json: { fiche: { id: 'fixture', name, domains: ['acm'],
      createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
  })
  await page.goto('/generateur')
  const print = page.locator('.print-only-sheets')
  const printedSteps = print.locator('.acm-step-text')
  await printedSteps.first().waitFor({ state: 'attached' })
  const original = await printedSteps.allTextContents()
  assert(original.length > 2)
  await button(page, 'Mode libre').click()
  const panel = page.locator('#activity-editor')
  const editorSteps = panel.getByRole('group', { name: 'Étapes de l’activité' }).locator('details')
  assert.equal(await editorSteps.count(), original.length)
  assert.equal(await button(panel, 'Valider les changements').count(), 0)
  assert.equal(await panel.getByRole('spinbutton', { name: 'Nombre de questions' }).count(), 0)
  assert.deepEqual(await printedSteps.allTextContents(), original)
  await panel.getByRole('textbox', { name: 'Titre de l’activité', exact: true }).fill('Atelier de pliage')
  await panel.getByRole('spinbutton', { name: 'Durée (min)', exact: true }).fill('32')
  assert.match(await print.textContent(), /Atelier de pliage/)
  assert.match(await print.textContent(), /32 min/)
  await panel.getByText('Matériel', { exact: true }).click()
  await panel.getByRole('textbox', { name: 'Nouveau matériel', exact: true }).fill('Un crayon violet')
  await button(panel, 'Ajouter le matériel').click()
  assert.match(await print.textContent(), /Un crayon violet/)
  await editorSteps.first().locator('summary').click()
  const text = panel.getByRole('textbox', { name: 'Texte de l’étape 1', exact: true })
  await text.fill('')
  assert.equal(await text.getAttribute('aria-invalid'), 'true')
  assert.equal(await printedSteps.first().textContent(), original[0])
  await text.fill('Pliez le papier violet.')
  await editorSteps.first().locator('input[type=file]').setInputFiles({ name: 'pli.png', mimeType: 'image/png', buffer: png })
  const firstImage = print.locator('.acm-steps li').first().locator('img')
  await firstImage.evaluate((image) => image.decode())
  await print.locator('.acm-steps li img[src^="data:image/"]').waitFor({ state: 'attached' })
  const imported = await firstImage.getAttribute('src')
  await button(editorSteps.first(), 'Descendre').click()
  assert.equal(await printedSteps.nth(1).textContent(), 'Pliez le papier violet.')
  assert.equal(await print.locator('.acm-steps li').nth(1).locator('img').getAttribute('src'), imported)
  await button(page, 'Annuler').click()
  assert.equal(await printedSteps.first().textContent(), 'Pliez le papier violet.')
  await panel.getByRole('textbox', { name: 'Nouvelle étape', exact: true }).fill('Présentez le pliage.')
  await button(panel, 'Ajouter l’étape').click()
  assert.equal(await printedSteps.count(), original.length + 1)
  assert.equal(await printedSteps.last().textContent(), 'Présentez le pliage.')
  await button(page, 'Enregistrer').click()
  const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  await save.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignant Témoin')
  await button(save, 'Mettre à jour').click()
  await save.waitFor({ state: 'detached' })
  assert.equal(saved.pages[0].libreItems[0].acm.steps.length, original.length + 1)
  assert.equal(saved.pages[0].libreItems[0].acm.stepImages[0].src, imported)
  await page.reload()
  await printedSteps.last().waitFor({ state: 'attached' })
  assert.equal(await printedSteps.last().textContent(), 'Présentez le pliage.')
  console.log('Fiche ACM multipage, édition, photo importée, pagination et réouverture vérifiées.')
} finally {
  await browser?.close()
  await server?.close()
}
