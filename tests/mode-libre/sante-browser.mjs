import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = process.env.BASE_URL ? null : await createServer({
  server: { host: '127.0.0.1', port: 0, hmr: false },
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__libre_fiches') },
})
const button = (scope, name) => scope.getByRole('button', { name, exact: true })
let browser
try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const [topic, type] of [
    ['soins', 'soins-ce-adresse-a1'],
    ['corps', 'corps-co-a1'],
    ['soins', 'soins-pe-formulaire-a1'],
    ['corps', 'corps-po-a1'],
  ]) {
    const page = await context.newPage()
    page.setDefaultTimeout(12000)
    await page.addInitScript(({ topic, type }) => {
      localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
      if (history.state?.clairfleFiche) return
      history.replaceState({ ...history.state, clairfleFiche: {
        id: 'fixture', name: 'Santé témoin',
        recipe: { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
          libreSnapshot: null, printCorrections: false,
          pages: [{ domain: 'santé', topic: `sante-${topic}`, exerciseType: `sante-${type}`, difficulty: 'facile', count: 1, columns: 1 }],
        },
      } }, '')
    }, { topic, type })
    let saved
    await page.route('**/fiches/fixture', async (route) => {
      assert.equal(route.request().method(), 'PUT')
      const { recipe, name } = route.request().postDataJSON()
      saved = recipe
      await route.fulfill({ json: { fiche: { id: 'fixture', name, domains: ['santé'],
        createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
    })
    await page.goto('/generateur')
    const print = page.locator('.print-only-sheets')
    await print.locator('.worksheet-sheet').first().waitFor({ state: 'attached' })
    const before = await print.textContent()
    const pages = await print.locator('.worksheet-sheet').count()
    await button(page, 'Mode libre').click()
    const panel = page.locator('#activity-editor')
    await panel.getByText('Contenu de l’activité', { exact: true }).waitFor()
    assert.equal(await print.textContent(), before, type)
    assert.equal(await button(panel, 'Nouvel exercice vide').count(), 0, type)
    assert.equal(await button(panel, 'Autre série au hasard').count(), 0, type)
    const instruction = panel.getByRole('textbox', { name: 'Consigne (sinon consigne du type)', exact: true })
    await instruction.fill('Consigne Santé personnalisée')
    assert.match(await print.textContent(), /Consigne Santé personnalisée/, type)
    assert.equal(await print.locator('.worksheet-sheet').count(), pages, type)
    await button(page, 'Annuler').click()
    assert.equal(await print.textContent(), before, type)
    await button(page, 'Rétablir').click()
    if (type === 'soins-ce-adresse-a1') {
      await button(page, 'Enregistrer').click()
      const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
      await save.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignant Témoin')
      await button(save, 'Mettre à jour').click()
      await save.waitFor({ state: 'detached' })
      assert.equal(saved.pages[0].tcfExercise.questions.length, 4)
      await page.reload()
      await print.getByText('Consigne Santé personnalisée', { exact: true }).first().waitFor({ state: 'attached' })
    }
    await page.close()
  }
  console.log('Santé : CE, CO, PE et PO, mise à jour, impression, annulation et réouverture vérifiées.')
} finally {
  await browser?.close()
  await server?.close()
}
