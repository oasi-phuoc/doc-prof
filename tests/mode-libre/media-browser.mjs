import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import AxeBuilder from '@axe-core/playwright'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const workerURL = process.env.LIBRE_MEDIA_WORKER_URL
const button = (scope, name) => scope.getByRole('button', { name, exact: true })

if (workerURL) {
  for (const url of [workerURL, baseURL]) {
    assert(['127.0.0.1', 'localhost', '[::1]'].includes(new URL(url).hostname), 'Cette recette écrit uniquement sur des services locaux.')
  }
  assert(process.env.LIBRE_MEDIA_ADMIN, 'Le mot de passe administrateur de la fixture locale est requis.')
}

async function workerRequest(method, path, status, { token, data } = {}) {
  const response = await fetch(new URL(path, workerURL), {
    method,
    redirect: 'error',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(data ? { 'Content-Type': 'application/json' } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
  })
  const result = await response.json()
  assert.equal(response.status, status, `${method} ${path} — ${result.error ?? ''}`)
  return result
}

async function createTeacher() {
  const credentials = { email: `libre-media-${crypto.randomUUID()}@admin.vs.ch`, password: `Témoin!${crypto.randomUUID()}9` }
  await workerRequest('POST', '/users', 201, {
    token: process.env.LIBRE_MEDIA_ADMIN,
    data: { ...credentials, givenName: 'Enseignant', familyName: 'Témoin', domains: ['tpf'] },
  })
  return credentials
}

async function login(page, credentials) {
  await page.goto('/acces')
  await page.getByLabel('Adresse e-mail professionnelle').fill(credentials.email)
  await page.getByLabel('Mot de passe', { exact: true }).fill(credentials.password)
  await button(page, 'Continuer vers les fiches').click()
  await page.waitForURL('**/generateur')
}

async function openFromLibrary(page, name) {
  await page.goto('/fiches')
  await button(page, 'TPF').click()
  await button(page.getByRole('listitem').filter({ hasText: name }), 'Ouvrir').click()
  await page.waitForURL('**/generateur')
}

async function pdfPages(page) {
  const pdf = await page.pdf({ preferCSSPageSize: true })
  const sheets = execFileSync('pdftotext', ['-layout', '-', '-'], { input: pdf, encoding: 'utf8' }).split('\f')
  assert.equal(sheets.pop().trim(), '')
  return sheets.map((sheet) => sheet.trim())
}

async function verifyPendingCorrection(page) {
  const questions = page.locator('#activity-editor .tcf-question-editor')
  await questions.nth(1).getByText('Corrigé à vérifier', { exact: true }).waitFor()
  assert.equal(await questions.first().getByText('Corrigé à vérifier', { exact: true }).count(), 0)
  const pending = await pdfPages(page)
  assert.equal(pending.length, 1, 'Le PDF natif exclut le corrigé en attente de vérification.')
  assert.match(pending[0], /Écoutez la question 2/)

  await page.evaluate(() => {
    window.print = () => {
      document.documentElement.dataset.printedSheets = String(document.querySelectorAll('.print-only-sheets .worksheet-sheet').length)
    }
  })
  const print = button(page, 'Imprimer la fiche et le corrigé')
  for (const accept of [false, true]) {
    const pendingDialog = page.waitForEvent('dialog')
    const click = print.click()
    const dialog = await pendingDialog
    const message = dialog.message()
    await (accept ? dialog.accept() : dialog.dismiss())
    await click
    assert.match(message, /corrigé est à vérifier.*fiche élève seule/)
    if (!accept) assert.equal(await page.locator('html').getAttribute('data-printed-sheets'), null)
  }
  await page.locator('html[data-printed-sheets="1"]').waitFor({ state: 'attached' })

  await button(questions.nth(1), 'Confirmer le corrigé').click()
  await questions.nth(1).getByText('Corrigé à vérifier', { exact: true }).waitFor({ state: 'detached' })
  const verified = await pdfPages(page)
  assert.equal(verified.length, 2)
  assert.equal(verified[0], pending[0])
  const printSheets = page.locator('.print-only-sheets .worksheet-sheet')
  assert.equal(await printSheets.first().locator('.tcf-qcm-images li.is-correct').count(), 0)
  assert.equal(await printSheets.last().locator('.tcf-qcm-images li.is-correct').count(), 2)
  await print.click()
  await page.locator('html[data-printed-sheets="2"]').waitFor({ state: 'attached' })
}

async function verifyIncompleteSubject(page) {
  const question = page.locator('#activity-editor .tcf-question-editor').nth(1)
  const statement = question.getByRole('textbox', { name: 'Énoncé', exact: true })
  const original = await statement.inputValue()
  await statement.fill('')
  await button(page, '+ Page').click()
  const activePage = (number) => page.getByRole('button', { name: `Page ${number}`, exact: true, pressed: true })
  await activePage(2).waitFor()
  const blocked = await pdfPages(page)
  assert.equal(blocked.length, 1)
  assert.match(blocked[0], /Page 1 · Exercice 1/)
  assert.doesNotMatch(blocked[0], /Écoutez la question 1/)

  await page.locator('html').evaluate((root) => delete root.dataset.printedSheets)
  await page.setViewportSize({ width: 390, height: 740 })
  await button(page.getByRole('group', { name: 'Afficher en mode libre' }), 'Aperçu').click()
  const alertReady = page.waitForEvent('dialog')
  const click = button(page, 'Imprimer la fiche et le corrigé').click()
  const alert = await alertReady
  const message = alert.message()
  await alert.dismiss()
  await click
  assert.match(message, /Page 1 · Exercice 1/)
  assert.equal(await page.locator('html').getAttribute('data-printed-sheets'), null)
  await page.locator('#activity-editor:focus').waitFor({ state: 'attached' })
  await activePage(1).waitFor()
  await page.setViewportSize({ width: 1366, height: 900 })
  assert.equal(await button(page, 'Enregistrer').isEnabled(), true)

  await button(page, 'Page 2').click()
  await button(page, 'Retirer cette page').click()
  await activePage(1).waitFor()
  await statement.fill(original)
  const restored = await pdfPages(page)
  assert.equal(restored.length, 1)
  assert.match(restored[0], /Écoutez la question 2/)
  await button(question, 'Confirmer le corrigé').click()
  assert.equal((await pdfPages(page)).length, 2)
}

async function verifyIllustratedChoiceRemoval(page) {
  const question = page.locator('#activity-editor .tcf-question-editor').nth(1)
  const choices = question.locator('.tcf-choix-row')
  const printed = page.locator('.print-only-sheets .worksheet-sheet')
  const mainImages = printed.first().locator('.tcf-qcm-images').nth(1).locator('img')
  const original = await mainImages.evaluateAll((images) => images.map((image) => image.getAttribute('src')))
  assert.equal(original.length, 4)
  assert.match(original[1], /^data:image\/webp/)
  const review = question.getByText('Corrigé à vérifier', { exact: true })
  assert.equal(await review.count(), 0)
  assert(await choices.nth(1).getByRole('radio').isChecked())

  const remove = button(question, 'Supprimer le choix B')
  await remove.press('Enter')
  await choices.nth(1).locator('input[type=radio]:focus').waitFor({ state: 'attached' })
  assert.equal(await choices.count(), 3)
  assert.equal(await question.locator('input[type=radio]:checked').count(), 0)
  await review.waitFor()
  assert.deepEqual(await mainImages.evaluateAll((images) => images.map((image) => image.getAttribute('src'))),
    original.filter((_, index) => index !== 1))
  assert.equal((await pdfPages(page)).length, 1)

  await button(page, 'Annuler').click()
  assert.equal(await choices.count(), 4)
  assert(await choices.nth(1).getByRole('radio').isChecked())
  assert.equal(await review.count(), 0)
  assert.deepEqual(await mainImages.evaluateAll((images) => images.map((image) => image.getAttribute('src'))), original)
  await mainImages.nth(1).evaluate((image) => image.decode())
  const restored = await pdfPages(page)
  assert.equal(restored.length, 2)
  assert.equal(await printed.last().locator('.tcf-qcm-images').nth(1).locator('li.is-correct img').getAttribute('src'), original[1])

  await button(page, 'Rétablir').click()
  await review.waitFor()
  assert.equal(await mainImages.count(), 3)
  assert.equal((await pdfPages(page)).length, 1)
  await button(page, 'Annuler').click()
  assert.deepEqual(await pdfPages(page), restored)
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  context.setDefaultTimeout(90_000)
  const page = await context.newPage()
  const teacher = workerURL ? await createTeacher() : null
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
  const name = 'Deux QCM illustrés'
  const recipe = { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
    imageOverrides: { [source]: images[1] },
    pages: [{ domain: 'tpf', topic: 'tcf-co', exerciseType: 'tcf-co-ex-1', difficulty: 'facile', count: 1, columns: 1, tcfExercise: exercise }] }
  let saved, ficheId, ownerToken
  if (teacher) {
    await login(page, teacher)
    ownerToken = await page.evaluate(() => localStorage.getItem('clairfle-fiche-sync'))
    const { fiche } = await workerRequest('POST', '/fiches', 201, { token: ownerToken, data: { name, recipe } })
    ficheId = fiche.id
    await openFromLibrary(page, name)
  } else {
    await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
    await page.addInitScript(({ name, recipe }) => {
      localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
      if (!history.state?.clairfleFiche) history.replaceState({ ...history.state, clairfleFiche: {
        id: 'fixture', name, recipe,
      } }, '')
    }, { name, recipe })
    await page.route('**/fiches/fixture', async (route) => {
      assert.equal(route.request().method(), 'PUT')
      const { recipe, name } = route.request().postDataJSON()
      saved = recipe
      await route.fulfill({ json: { fiche: { id: 'fixture', name, domains: ['tpf'],
        createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
    })
    await page.goto('/generateur')
  }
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
  await page.evaluate(() => {
    const decode = window.createImageBitmap.bind(window)
    const waiting = new Map()
    window.pendingMedia = waiting
    window.createImageBitmap = (file, ...args) => {
      if (!file.name?.startsWith('concurrence-')) return decode(file, ...args)
      return new Promise((resolve, reject) => {
        waiting.set(file.name, async () => {
          waiting.delete(file.name)
          try { resolve(await decode(file, ...args)) } catch (error) { reject(error) }
        })
      })
    }
  })
  await file.setInputFiles({ name: 'concurrence-ancienne.png', mimeType: 'image/png', buffer: Buffer.from(images[2].split(',')[1], 'base64') })
  await file.setInputFiles({ name: 'concurrence-recente.png', mimeType: 'image/png', buffer: Buffer.from(images[3].split(',')[1], 'base64') })
  await page.waitForFunction(() => window.pendingMedia.size === 2)
  const statement = secondQuestion.getByRole('textbox', { name: 'Énoncé', exact: true })
  await statement.focus()
  const originalStatement = await statement.inputValue()
  for (let i = 1; i <= 20; i++) await statement.fill(`${originalStatement} Révision ${i}.`)
  await page.evaluate(() => window.pendingMedia.get('concurrence-recente.png')())
  const choiceC = page.locator('.a4-frame .tcf-qcm-images img[alt="Choix C"]').nth(1)
  await choiceC.and(page.locator('img[src^="data:image/webp"]')).waitFor()
  const imported = await choiceC.getAttribute('src')
  await page.evaluate(async () => {
    await window.pendingMedia.get('concurrence-ancienne.png')()
    await new Promise(requestAnimationFrame)
  })
  assert.equal(await choiceC.getAttribute('src'), imported)
  assert.match(await statement.inputValue(), /Révision 20\.$/)
  assert(await statement.evaluate((element) => document.activeElement === element))
  assert.match(await page.locator('.a4-frame').first().innerText(), /Révision 20\./)
  await statement.fill(originalStatement)
  await file.setInputFiles({ name: 'illustration.png', mimeType: 'image/png', buffer: Buffer.from('fichier illisible') })
  await choiceCRow.getByText('Ce fichier ne contient pas une image lisible.', { exact: true }).waitFor()
  assert.equal(await choiceC.getAttribute('src'), imported)

  await button(page, 'Enregistrer').click()
  const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  if (!teacher) await save.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignant Témoin')
  await button(save, 'Mettre à jour').click()
  await save.waitFor({ state: 'detached' })
  if (teacher) {
    const { fiches: [persisted] } = await workerRequest('GET', '/fiches', 200, { token: ownerToken })
    assert.equal(persisted.id, ficheId)
    saved = persisted.recipe
  }
  const questions = saved.pages[0].tcfExercise.questions
  assert.deepEqual(questions.map(({ libreId }) => libreId), ['question-1', 'question-2'])
  assert(!questions[0].correctionARevoir)
  assert.equal(questions[1].correctionARevoir, true)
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
  const printed = page.locator('.print-only-sheets .worksheet-sheet').first().locator('.tcf-qcm-images img[alt="Choix B"]')
  assert.deepEqual(await printed.evaluateAll((list) => list.map((image) => image.getAttribute('src'))),
    [images[1], cropped])

  const otherContext = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  otherContext.setDefaultTimeout(90_000)
  const reopened = await otherContext.newPage()
  if (teacher) {
    await login(reopened, teacher)
    assert.notEqual(await reopened.evaluate(() => localStorage.getItem('clairfle-fiche-sync')), ownerToken)
    await openFromLibrary(reopened, name)
  } else {
    await otherContext.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
    await reopened.addInitScript(({ name, recipe }) => history.replaceState({ ...history.state, clairfleFiche: {
      id: 'fixture', name, recipe,
    } }, ''), { name, recipe: saved })
    await reopened.goto('/generateur')
  }
  for (const [letter, expected] of [['B', cropped], ['C', imported]]) {
    const image = reopened.locator(`.a4-frame .tcf-qcm-images img[alt="Choix ${letter}"]`).nth(1)
    await image.waitFor()
    await image.evaluate((element) => element.decode())
    assert.equal(await image.getAttribute('src'), expected)
  }
  await verifyPendingCorrection(reopened)
  await verifyIllustratedChoiceRemoval(reopened)
  await verifyIncompleteSubject(reopened)
  await otherContext.close()
  if (teacher) {
    const outsider = await createTeacher()
    const { token } = await workerRequest('POST', '/auth/login', 200, { data: outsider })
    assert.deepEqual((await workerRequest('GET', '/fiches', 200, { token })).fiches, [])
    const path = `/fiches/${ficheId}`
    await workerRequest('PUT', path, 404, { token, data: { name, recipe: saved } })
    await workerRequest('PUT', path, 413, { token: ownerToken, data: { name, recipe: saved, padding: 'x'.repeat(800_000) } })

    if (!(await panel.isVisible())) await button(page, 'Mode libre').click()
    await file.setInputFiles({ name: 'nouvelle-illustration.png', mimeType: 'image/png', buffer: Buffer.from(images[0].split(',')[1], 'base64') })
    await page.waitForFunction((previous) => {
      const image = document.querySelectorAll('.a4-frame .tcf-qcm-images img[alt="Choix C"]')[1]
      return image?.src.startsWith('data:image/webp') && image.src !== previous && image.naturalWidth > 0
    }, imported)
    const replacement = await choiceC.getAttribute('src')
    await page.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
    await page.route(new URL(path, workerURL).href, (route) => route.abort('failed'), { times: 1 })
    await button(page, 'Enregistrer').click()
    await button(save, 'Mettre à jour').click()
    await save.getByRole('alert').filter({ hasText: 'La synchronisation est indisponible.' }).waitFor()
    const { fiches: [persisted] } = await workerRequest('GET', '/fiches', 200, { token: ownerToken })
    assert.deepEqual(persisted.recipe, saved)
    await page.reload()
    await page.getByText('Brouillon récupéré.', { exact: true }).waitFor()
    await choiceC.evaluate((element) => element.decode())
    assert.equal(await choiceC.getAttribute('src'), replacement)

    const freshDevice = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
    try {
      freshDevice.setDefaultTimeout(90_000)
      const freshPage = await freshDevice.newPage()
      await login(freshPage, teacher)
      await openFromLibrary(freshPage, name)
      const savedImage = freshPage.locator('.a4-frame .tcf-qcm-images img[alt="Choix C"]').nth(1)
      await savedImage.evaluate((element) => element.decode())
      assert.equal(await savedImage.getAttribute('src'), imported)
      assert.equal(await freshPage.getByText('Brouillons sur cet appareil', { exact: true }).count(), 0)
    } finally {
      await freshDevice.close()
    }

    await page.evaluate(() => {
      const key = 'clairfle-personal-session'
      const profile = JSON.parse(localStorage.getItem(key))
      localStorage.setItem(key, JSON.stringify({ ...profile, expiresAt: Date.now() - 1 }))
    })
    await login(page, teacher)
    const renewedToken = await page.evaluate(() => localStorage.getItem('clairfle-fiche-sync'))
    assert(renewedToken && renewedToken !== ownerToken)
    await openFromLibrary(page, name)
    await page.getByText('Brouillon récupéré.', { exact: true }).waitFor()
    await choiceC.evaluate((element) => element.decode())
    assert.equal(await choiceC.getAttribute('src'), replacement)
    await button(page, 'Enregistrer').click()
    await button(save, 'Mettre à jour').click()
    await save.waitFor({ state: 'detached' })
    await page.getByText('Brouillons sur cet appareil', { exact: true }).waitFor({ state: 'hidden' })
    const { fiches: [completed] } = await workerRequest('GET', '/fiches', 200, { token: renewedToken })
    assert.equal(completed.recipe.pages[0].tcfExercise.questions[1].choix[2].image, replacement)
    console.log('Worker et D1 locaux : droits, refus réseau, session renouvelée, brouillon récupéré et enregistrement complet vérifiés.')
  }
  console.log('Recadrage, import et réouverture vérifiés. Le corrigé reste absent du PDF jusqu’à validation.')
} finally {
  await browser.close()
}
