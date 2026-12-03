import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { generatorButton } from '../generator-controls.mjs'

const externalUrl = process.env.LOGISTIQUE_TEST_URL
const baseURL = externalUrl ?? 'http://127.0.0.1:5190'
const server = externalUrl ? null : await createServer({ server: { host: '127.0.0.1', port: 5190, strictPort: true, hmr: false, watch: null } })
let browser
try {
  await server?.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  await page.addInitScript(() => {
    history.replaceState({ ...history.state, clairfleFiche: { id: 'trame-reception', name: 'Réception et expédition',
      recipe: { version: 1, seed: 42, institutional: {}, evalMode: true, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: true, sheetFormat: 'a4-portrait',
        pages: [{ domain: 'logistique-eva', topic: 'log-cfc-theme-300', exerciseType: 'log-cfc-303-maths',
          count: 3, columns: 1, difficulty: 'moyen', logistiqueSelection: { modules: ['303', '312', '601'] },
          logistiqueEvaluation: { mode: 'histoire', story: {
            company: 'Dépôt du Rhône', article: 'bacs de pièces', expected: 60, received: 56, held: 5, ordered: 44,
          } },
        }],
      },
    } }, '')
  })
  await page.goto('/generateur')
  await page.getByRole('button', { name: 'Mode libre', exact: true }).click({ timeout: 90000 })
  const cards = page.locator('.generic-libre-editor .libre-item-card')
  const first = cards.nth(0)
  const last = cards.nth(2)
  const initial = await first.getByRole('textbox', { name: 'Énoncé', exact: true }).inputValue()
  assert.match(initial, /quantité reçue moins quantité annoncée/)
  await first.getByRole('button', { name: 'Choisir une variante pour la question 1', exact: true }).click()
  await generatorButton(first, 'Nouvelle question').click()
  await first.getByRole('option', { name: /annoncé moins reçu/ }).click()
  await first.getByRole('button', { name: 'Remplacer par cette question', exact: true }).click()
  const manual = await first.getByRole('textbox', { name: 'Énoncé', exact: true }).inputValue()
  assert.match(manual, /annoncé moins reçu/)

  await last.getByRole('button', { name: 'Verrou de la question 3', exact: true }).click()
  const protectedPrompt = await last.getByRole('textbox', { name: 'Énoncé', exact: true }).inputValue()
  await page.getByRole('button', { name: 'Renouveler les questions de la trame', exact: true }).click()
  assert.equal(await first.getByRole('textbox', { name: 'Énoncé', exact: true }).inputValue(), manual)
  assert.equal(await last.getByRole('textbox', { name: 'Énoncé', exact: true }).inputValue(), protectedPrompt)
  assert.match(await cards.nth(1).getByRole('textbox', { name: 'Énoncé', exact: true }).inputValue(), /tout de suite/)
  await cards.nth(1).getByRole('button', { name: 'Régénérer la question', exact: true }).click()
  assert.match(await cards.nth(1).getByRole('textbox', { name: 'Énoncé', exact: true }).inputValue(), /Aucune unité n’est réservée/)

  await page.emulateMedia({ media: 'print' })
  const paper = page.locator('.print-only-sheets')
  assert.match(await paper.innerText(), /60 − 56 = 4/)
  assert.match(await paper.innerText(), /56 − 5 = 51/)
  assert((await page.pdf({ preferCSSPageSize: true })).subarray(0, 4).equals(Buffer.from('%PDF')))
  console.log('Choix manuel conservé, tirage par étape et PDF vérifiés.')
} finally {
  await browser?.close()
  await server?.close()
}
