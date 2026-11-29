import assert from 'node:assert/strict'
import AxeBuilder from '@axe-core/playwright'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  const images = await page.evaluate(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 160
    canvas.height = 100
    const painter = canvas.getContext('2d')
    return ['red', 'green', 'blue', 'gold'].map((color) => {
      painter.fillStyle = color
      painter.fillRect(0, 0, canvas.width, canvas.height)
      painter.fillStyle = '#eee'
      painter.fillRect(80, 0, 80, 100)
      return canvas.toDataURL('image/png')
    })
  })
  const source = '/lib/images/vocabulaire/temoin-media.png'
  await page.route('**/lib/images/vocabulaire/temoin-media.png', (route) =>
    route.fulfill({ contentType: 'image/png', body: Buffer.from(images[0].split(',')[1], 'base64') }))
  const exercise = {
    id: 'media-et-corrige-temoins', niveau: 'A0-A1', competence: 'CO', type_exercice: 'six_courts',
    support: { audios: ['/lib/audio/temoin-1.mp3', '/lib/audio/temoin-2.mp3'] },
    questions: [1, 2].map((audio) => ({
      type_reponse: 'qcm_image', audio, melanger: false, enonce: `Écoutez la question ${audio}.`,
      choix: ['a', 'b', 'c', 'd'].map((id, index) => ({ id, image: index === 0 ? source : images[index], correct: index === 0 })),
    })),
  }
  await page.addInitScript(({ exercise, source, legacyImage }) => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    if (!history.state?.clairfleFiche) history.replaceState({ ...history.state, clairfleFiche: {
      id: 'fixture', name: 'Deux QCM illustrés',
      recipe: { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
        imageOverrides: { [source]: legacyImage },
        pages: [{ domain: 'tpf', topic: 'tcf-co', exerciseType: 'tcf-co-ex-1', difficulty: 'facile', count: 1, columns: 1, tcfExercise: exercise }] },
    } }, '')
  }, { exercise, source, legacyImage: images[1] })
  let saved
  await page.route('**/fiches/fixture', async (route) => {
    assert.equal(route.request().method(), 'PUT')
    const { recipe, name } = route.request().postDataJSON()
    saved = recipe
    await route.fulfill({ json: { fiche: { id: 'fixture', name, domains: ['tpf'],
      createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
  })
  const button = (scope, name) => scope.getByRole('button', { name, exact: true })
  await page.goto('/generateur')
  const shown = page.locator('.a4-frame .tcf-qcm-images img[alt="Choix A"]')
  await shown.nth(1).waitFor()
  assert.deepEqual(await shown.evaluateAll((list) => list.map((image) => image.getAttribute('src'))), [images[1], images[1]])
  await button(page, 'Mode libre').click()
  const panel = page.locator('#activity-editor')
  const secondQuestion = panel.locator('.tcf-question-editor').nth(1)
  await secondQuestion.waitFor()
  assert.equal(await shown.first().getAttribute('role'), null)
  const choiceARow = secondQuestion.locator('.tcf-choix-row').first()
  await button(choiceARow, 'Choisir dans la banque d’images pour Image A').focus()
  await page.keyboard.press('Tab')
  assert(await button(choiceARow, 'Importer').evaluate((element) => document.activeElement === element))
  await page.keyboard.press('Tab')
  assert(await button(choiceARow, 'Recadrer Image A').evaluate((element) => document.activeElement === element))
  await button(secondQuestion, 'Recadrer Image A').click()
  let crop = secondQuestion.getByRole('group', { name: 'Recadrage de Image A' })
  await crop.getByRole('slider', { name: 'Bord gauche' }).press('Home')
  await crop.getByRole('slider', { name: 'Bord gauche' }).press('ArrowRight')
  await crop.getByRole('slider', { name: 'Bord gauche' }).press('Escape')
  await crop.waitFor({ state: 'detached' })
  assert(await button(secondQuestion, 'Recadrer Image A').evaluate((element) => document.activeElement === element))
  assert.equal(await shown.nth(1).getAttribute('src'), images[1])

  await button(secondQuestion, 'Recadrer Image A').click()
  crop = secondQuestion.getByRole('group', { name: 'Recadrage de Image A' })
  await page.setViewportSize({ width: 320, height: 740 })
  await crop.getByRole('slider', { name: 'Bord droit' }).waitFor()
  assert(await crop.evaluate((element) => {
    const { x, right } = element.getBoundingClientRect()
    return x >= 0 && right <= innerWidth && document.documentElement.scrollWidth <= innerWidth
  }), 'Le recadrage tient dans le panneau sur téléphone.')
  const { violations } = await new AxeBuilder({ page }).include('.libre-image-crop')
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  assert.deepEqual(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), [])
  await page.setViewportSize({ width: 1366, height: 900 })
  await crop.getByRole('slider', { name: 'Bord droit' }).fill('50')
  await button(crop, 'Appliquer le recadrage').click()
  await page.waitForFunction(() => {
    const img = document.querySelectorAll('.a4-frame .tcf-qcm-images img[alt="Choix A"]')[1]
    return img?.currentSrc.startsWith('data:image/webp') && img.naturalWidth === 80 && img.naturalHeight === 100
  })
  const cropped = await shown.nth(1).getAttribute('src')
  const [red, green, blue] = await shown.nth(1).evaluate((image) => {
    const canvas = document.createElement('canvas')
    canvas.width = canvas.height = 1
    const painter = canvas.getContext('2d')
    painter.drawImage(image, 40, 50, 1, 1, 0, 0, 1, 1)
    return Array.from(painter.getImageData(0, 0, 1, 1).data)
  })
  assert(green > red + 50 && blue < 30, 'Le recadrage reprend l’image de la recette affichée.')
  assert.equal(await shown.first().getAttribute('src'), images[1])
  assert.equal(await secondQuestion.getByText('Corrigé à vérifier', { exact: true }).count(), 1)
  assert.equal(await panel.locator('.tcf-question-editor').first().getByText('Corrigé à vérifier', { exact: true }).count(), 0)
  await button(secondQuestion, 'Descendre le choix A').click()
  const choiceB = page.locator('.a4-frame .tcf-qcm-images img[alt="Choix B"]')
  assert.equal(await choiceB.nth(1).getAttribute('src'), cropped)
  assert.equal(await secondQuestion.locator('.tcf-choix-row').nth(1).locator('input[type=radio]:checked').count(), 1)

  const choiceCRow = secondQuestion.locator('.tcf-choix-row').nth(2)
  const file = choiceCRow.locator('input[type=file]')
  await file.setInputFiles({ name: 'illustration.png', mimeType: 'image/png', buffer: Buffer.from(images[3].split(',')[1], 'base64') })
  const choiceC = page.locator('.a4-frame .tcf-qcm-images img[alt="Choix C"]').nth(1)
  await choiceC.and(page.locator('img[src^="data:image/webp"]')).waitFor()
  const imported = await choiceC.getAttribute('src')
  await file.setInputFiles({ name: 'illustration.png', mimeType: 'image/png', buffer: Buffer.from('fichier illisible') })
  await choiceCRow.getByText('Ce fichier ne contient pas une image lisible.', { exact: true }).waitFor()
  assert.equal(await choiceC.getAttribute('src'), imported)

  await button(secondQuestion, 'Confirmer le corrigé').click()
  await button(page, 'Enregistrer').click()
  const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  await save.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignant Témoin')
  await button(save, 'Mettre à jour').click()
  await save.waitFor({ state: 'detached' })
  const questions = saved.pages[0].tcfExercise.questions
  assert.deepEqual(questions.map(({ libreId }) => libreId), ['question-1', 'question-2'])
  assert.equal(questions[0].choix[0].image, source)
  assert.deepEqual(questions[1].choix.slice(0, 2).map(({ id, image }) => ({ id, image })), [
    { id: 'b', image: images[1] }, { id: 'a', image: cropped },
  ])
  assert.equal(questions[1].choix[2].image, imported)
  assert.equal(saved.imageOverrides[source], images[1])
  await page.reload()
  await shown.nth(1).waitFor()
  assert.equal(await shown.first().getAttribute('src'), images[1])
  assert.equal(await choiceB.nth(1).getAttribute('src'), cropped)
  const printed = page.locator('.print-only-sheets .tcf-qcm-images img[alt="Choix B"]')
  assert.deepEqual(await printed.evaluateAll((list) => list.map((image) => image.getAttribute('src'))),
    [images[1], cropped, images[1], cropped])

  const otherContext = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  await otherContext.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const reopened = await otherContext.newPage()
  await reopened.addInitScript((recipe) => history.replaceState({ ...history.state, clairfleFiche: {
    id: 'fixture', name: 'Deux QCM illustrés', recipe,
  } }, ''), saved)
  await reopened.goto('/generateur')
  for (const [letter, expected] of [['B', cropped], ['C', imported]]) {
    const image = reopened.locator(`.a4-frame .tcf-qcm-images img[alt="Choix ${letter}"]`).nth(1)
    await image.waitFor()
    await image.evaluate((element) => element.decode())
    assert.equal(await image.getAttribute('src'), expected)
  }
  await otherContext.close()
  console.log('Recadrage, déplacement, import, rejet de fichier, impression et réouverture dans un nouveau contexte vérifiés.')
} finally {
  await browser.close()
}
