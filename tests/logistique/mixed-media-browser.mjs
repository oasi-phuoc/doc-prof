import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { generatorButton } from '../generator-controls.mjs'

const fixture = JSON.parse(await readFile(new URL('./fixture.json', import.meta.url), 'utf8'))
const base = 'http://127.0.0.1:5191'
const server = await createServer({
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__logistique_mix') },
  server: { host: '127.0.0.1', port: 5191, strictPort: true, hmr: false, watch: null },
  plugins: [{
    name: 'logistique-mix-test-banks',
    enforce: 'pre',
    transform(_code, id) {
      if (!id.endsWith('/src/logistique/approved-banks.ts')) return
      return `
        export const currentLogistiquePublication = ${JSON.stringify(fixture)}
        export function logistiquePublication(revision) {
          return !revision || revision === currentLogistiquePublication.revision
            ? currentLogistiquePublication : undefined
        }
      `
    },
  }],
})

let browser
try {
  await server.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL: base, viewport: { width: 1440, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await context.addInitScript(() => {
    localStorage.setItem('clairfle-fiche-sync', 'logistique-mix-browser')
    if (location.pathname !== '/generateur' || sessionStorage.getItem('logistique-mix-fixture')) return
    sessionStorage.setItem('logistique-mix-fixture', '1')
    history.replaceState({ ...history.state, clairfleFiche: { id: 'logistique-mix-fixture', name: 'Formats et images',
      recipe: { version: 1, seed: 76, institutional: { documentTitle: 'Formats et images' }, evalMode: true,
        pointsPerQuestion: 1, libreMode: false, libreSnapshot: null, printCorrections: true, sheetFormat: 'a4-portrait',
        pages: [{ domain: 'logistique-eva', topic: 'log-afp-theme-300', exerciseType: 'log-afp-306-verification',
          difficulty: 'moyen', count: 3, columns: 1 }],
      },
    } }, '')
  })
  let saved
  await context.route('**/__logistique_mix/fiches', async (route) => {
    if (route.request().method() === 'POST') {
      const payload = route.request().postDataJSON()
      saved = { ...payload, id: 'logistique-mix-saved', domains: ['logistique-eva'],
        createdAt: '2026-12-03T08:00:00Z', updatedAt: '2026-12-03T08:00:00Z' }
      await route.fulfill({ json: { fiche: saved } })
    } else await route.fulfill({ json: { fiches: saved ? [saved] : [] } })
  })
  const page = await context.newPage()
  page.setDefaultTimeout(90000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('dialog', (dialog) => dialog.accept())
  async function select(root, label, option) {
    await generatorButton(root, label).click()
    await root.getByRole('option', { name: option, exact: true }).click()
  }

  await page.goto('/generateur')
  await select(page, 'Présentation des questions', 'Plusieurs formats')
  const formats = page.getByRole('group', { name: 'Formats de l’activité' })
  await formats.getByRole('checkbox', { name: /Lignes simples/ }).check()
  await formats.getByRole('checkbox', { name: /Vrai ou faux/ }).uncheck()
  const sheet = page.locator('.a4-frame .worksheet-sheet').first()
  await sheet.locator('.logistique-choices.is-multiple').first().waitFor()
  await sheet.locator('.logistique-response-lines').first().waitFor()
  await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
  const card = page.locator('.generic-libre-editor .libre-item-card').first()
  const imageFields = card.locator('.logistique-image-fields').first()
  await imageFields.getByText('Image de la question', { exact: true }).click()
  const pngs = await page.evaluate(() => ['#ad2e24', '#295f9f'].map((color) => {
    const canvas = document.createElement('canvas')
    canvas.width = 40
    canvas.height = 25
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = color
    ctx.fillRect(0, 0, 40, 25)
    return canvas.toDataURL('image/png').split(',')[1]
  }))
  const input = imageFields.getByLabel('Importer des images')
  await input.setInputFiles(pngs.map((buffer, index) => ({
    name: `document-${index + 1}.png`, mimeType: 'image/png', buffer: Buffer.from(buffer, 'base64'),
  })))
  const figures = imageFields.locator('.logistique-image-entry')
  await figures.nth(1).waitFor()
  assert.equal(await figures.count(), 2)
  await figures.nth(0).getByLabel('Légende', { exact: true }).fill('Document de réception')
  await figures.nth(1).getByLabel('Légende', { exact: true }).fill('Document réservé au corrigé')
  await select(figures.nth(1), 'Visibilité de l’image', 'Corrigé seulement')
  await input.setInputFiles({ name: 'illisible.png', mimeType: 'image/png', buffer: Buffer.from('pas une image') })
  await imageFields.getByRole('alert').waitFor()
  assert.equal(await figures.count(), 2)

  await page.getByRole('button', { name: 'Enregistrer', exact: true }).click()
  const dialog = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  await dialog.getByLabel('Enregistré par').fill('Formateur de test')
  const response = page.waitForResponse((result) => new URL(result.url()).pathname === '/__logistique_mix/fiches' && result.request().method() === 'POST')
  await dialog.getByRole('button', { name: 'Enregistrer une nouvelle fiche', exact: true }).click()
  await response
  await dialog.waitFor({ state: 'hidden' })
  assert.deepEqual(saved.recipe.pages[0].logistiquePresentation, ['qcm-multiple', 'lignes-simples'])
  const retained = saved.recipe.pages[0].libreItems[0]
  assert(retained.logistiqueImage.src.startsWith('data:image/webp;'))
  assert.equal(retained.logistiqueAdditionalImages[0].visibility, 'answers')
  assert.notEqual(retained.logistiqueImage.src, retained.logistiqueAdditionalImages[0].src)

  await page.goto('/fiches')
  await page.getByRole('button', { name: 'Ouvrir', exact: true }).click()
  await page.waitForURL('**/generateur')
  await sheet.getByText('Document de réception', { exact: true }).waitFor()
  assert.equal(await sheet.getByText('Document réservé au corrigé', { exact: true }).count(), 0)
  await page.emulateMedia({ media: 'print' })
  const print = page.locator('.print-only-sheets')
  assert.equal(await print.getByText('Document réservé au corrigé', { exact: true }).count(), 1)
  const attachments = print.locator('.logistique-question-image img')
  assert(await attachments.evaluateAll((list) => Promise.all(list.map(async (img) => {
    await img.decode()
    return img.naturalWidth > 0
  })).then((decoded) => decoded.length === 3 && decoded.every(Boolean))))
  assert((await page.pdf({ preferCSSPageSize: true })).subarray(0, 4).equals(Buffer.from('%PDF')))

  await page.emulateMedia({ media: 'screen' })
  const editor = page.locator('#activity-editor')
  await editor.getByText('Mise en page de la fiche', { exact: true }).click()
  await editor.getByRole('radio', { name: /Paysage — double A5/ }).click()
  await page.emulateMedia({ media: 'print' })
  const left = print.locator('.a5-half.is-left')
  await left.getByText('Document de réception', { exact: true }).first().waitFor()
  await left.getByText('Document réservé au corrigé', { exact: true }).first().waitFor()
  const reserves = await left.locator('.logistique-question-image').evaluateAll((figures) => figures.map((figure) =>
    figure.closest('.a5-half').querySelector('.doc-footer').getBoundingClientRect().top -
      figure.closest('.exercise-item').getBoundingClientRect().bottom))
  assert(reserves.every((reserve) => reserve >= 25), JSON.stringify(reserves))
  assert((await page.pdf({ preferCSSPageSize: true })).subarray(0, 4).equals(Buffer.from('%PDF')))
  assert.deepEqual(errors, [])
  console.log('Formats mélangés, import de deux images, contrôle de visibilité, réouverture et PDF A4 et double A5 vérifiés.')
} finally {
  await browser?.close()
  await server.close()
}
