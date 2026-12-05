import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
const button = (scope, name) => scope.getByRole('button', { name, exact: true })

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  await context.addInitScript(() => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    if (history.state?.clairfleFiche) return
    const activity = { domain: 'vie-scolaire', topic: 'vie-scolaire-heure', difficulty: 'facile', columns: 2 }
    history.replaceState({ ...history.state, clairfleFiche: {
      id: 'vocabulaire-temoin', name: 'Vocabulaire témoin', recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: true,
        pages: [
          { ...activity, exerciseType: 'vie-scolaire-heure-lexique', count: 6 },
          { ...activity, exerciseType: 'vie-scolaire-heure-co', count: 1 },
        ],
      },
    } }, '')
  })
  let saved
  await context.route('**/fiches/vocabulaire-temoin', async (route) => {
    assert.equal(route.request().method(), 'PUT')
    const { name, recipe } = route.request().postDataJSON()
    saved = recipe
    await route.fulfill({ json: { fiche: { id: 'vocabulaire-temoin', name, recipe, domains: ['vie-scolaire'],
      createdAt: '2026-12-05T08:00:00Z', updatedAt: '2026-12-05T08:00:00Z' } } })
  })
  const page = await context.newPage()
  await page.goto('/generateur')
  const settings = page.locator('#activity-editor')
  const toolbar = settings.getByRole('group', { name: 'Actions de la fiche', exact: true })
  const right = page.locator('#activity-options-panel')
  const words = settings.getByRole('group', { name: 'Mots du vocabulaire' })
  const cards = page.locator('.a4-frame .grammar-word-vocab.vocab-card')
  await button(words, 'Mot 1').waitFor({ timeout: 60_000 })
  assert.equal(await words.getByRole('button').count(), 7)
  assert.equal(await settings.getByRole('spinbutton', { name: 'Nombre de questions' }).count(), 0)
  assert.equal(await cards.count(), 6)
  for (const group of ['Historique', 'Tirage', 'Fichiers', 'Affichage', 'Réglages']) {
    const entry = toolbar.getByRole('group', { name: group, exact: true })
    assert(await entry.isVisible())
    assert(await entry.locator('small').isVisible())
  }
  const generate = button(toolbar, 'Générer')
  const beforeHover = await generate.evaluate(node => getComputedStyle(node).backgroundColor)
  assert.equal(beforeHover, 'rgb(255, 255, 255)')
  await generate.hover()
  await page.waitForFunction((before) => getComputedStyle(document.querySelector('#activity-editor [aria-label="Générer"]')).backgroundColor !== before, beforeHover)

  await button(words, 'Mot 1').click()
  const firstLabel = right.getByRole('textbox', { name: 'Mot ou expression' })
  await firstLabel.fill('une horloge murale')
  assert.equal(await settings.getByRole('textbox', { name: 'Mot ou expression' }).count(), 0)
  const panelBox = await right.boundingBox()
  const settingsBox = await settings.boundingBox()
  assert(panelBox.x >= settingsBox.x + settingsBox.width - 1)

  await button(words, 'Ajouter un mot et une image').click()
  assert.equal(await button(words, 'Mot 7').getAttribute('aria-expanded'), 'true')
  await firstLabel.fill('un cadran témoin')
  const image = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 120
    canvas.height = 80
    const painter = canvas.getContext('2d')
    painter.fillStyle = '#183f61'
    painter.fillRect(0, 0, canvas.width, canvas.height)
    return canvas.toDataURL('image/png').split(',')[1]
  })
  await right.locator('.tcf-image-field input[type=file]').setInputFiles({
    name: 'cadran-temoin.png', mimeType: 'image/png', buffer: Buffer.from(image, 'base64'),
  })
  await cards.filter({ hasText: 'un cadran témoin' }).locator('img[src^="data:image/"]').waitFor()
  assert.equal(await cards.count(), 7)
  assert.equal(await cards.filter({ hasText: 'une horloge murale' }).count(), 1)

  await button(toolbar, 'Enregistrer').click()
  const dialog = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  await dialog.getByRole('textbox', { name: 'Enregistré par' }).fill('Enseignante témoin')
  await Promise.all([
    page.waitForResponse(response => response.url().endsWith('/fiches/vocabulaire-temoin') && response.ok()),
    button(dialog, 'Mettre à jour').click(),
  ])
  await dialog.waitFor({ state: 'detached' })
  assert.equal(saved.pages[0].libreItems.length, 7)
  assert.match(saved.pages[0].libreItems[6].grammarWordVocab.image, /^data:image\//)
  assert.equal(saved.pages[0].libreItems[6].grammarWordVocab.label, 'un cadran témoin')

  await button(toolbar, 'Fiche élève (cliquer pour corrigé)').click()
  assert.equal(await button(toolbar, 'Corrigé (cliquer pour fiche élève)').getAttribute('aria-pressed'), 'true')
  assert.equal(await button(page.locator('header'), 'Corrigé (cliquer pour fiche élève)').count(), 0)
  await button(settings, 'Page 2').click()
  await button(toolbar.getByRole('group', { name: 'Fichiers', exact: true }), 'Télécharger tous les audios de la fiche').waitFor()
  assert.equal(await button(page.locator('#activity-preview'), 'Télécharger tous les audios de la fiche').count(), 0)

  await page.setViewportSize({ width: 390, height: 844 })
  await button(page, 'Édition').click()
  assert(await toolbar.isVisible())
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth))
  console.log('Vocabulaire numéroté, modification et ajout d’une carte, enregistrement et groupes du bandeau vérifiés.')
} finally {
  await browser.close()
}
