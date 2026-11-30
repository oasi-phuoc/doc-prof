import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { logistiqueType } = load(root + '/src/logistique/catalog.ts')
const { logistiqueQuestionItems, logistiqueQuestionPhotos } = load(root + '/src/logistique/generate.ts')
const { parseFicheRecipe } = load(root + '/src/fiches/recipe.ts')

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const activity = {
  domain: 'logistique-eva', topic: 'log-cfc-theme-300', exerciseType: 'log-cfc-306-verification',
  count: 10, columns: 1, difficulty: 'moyen', libreId: 'controle-supports',
  logistiqueSelection: { modules: ['306'] },
}
const type = logistiqueType(activity.exerciseType)
const photos = logistiqueQuestionPhotos(type, ['306']).get('306')
const protectedSlots = [1, 4, 8]
const questions = logistiqueQuestionItems(type, ['306']).filter((item) =>
  item.layout === 'text' && !item.logistiquePhotoPresentation && !item.logistiqueVisualExercise &&
  !item.logistiqueGaps && !item.logistiqueTable && !item.logistiqueResponseLines,
).slice(0, activity.count).map((item, index) => {
  const photoIndex = protectedSlots.indexOf(index)
  return {
    ...item, libreId: `question-${index + 1}`,
    ...(photoIndex === -1 ? {} : {
      points: photoIndex + 2.5,
      logistiqueAssessment: { ...item.logistiqueAssessment, pointsLocked: true },
      logistiqueImage: { ...photos[photoIndex], width: 100, placement: 'apres', visibility: 'both' },
    }),
  }
})
assert.equal(questions.length, activity.count)

const button = (scope, name) => scope.getByRole('button', { name, exact: true })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  const recipe = { version: 1, seed: 42, institutional: {}, evalMode: true, pointsPerQuestion: 1,
    libreMode: false, libreSnapshot: null, pages: [{ ...activity, libreItems: questions }] }
  await page.addInitScript((recipe) => {
    localStorage.setItem('clairfle-fiche-sync', 'logistique-verrous-fixture')
    if (!history.state?.clairfleFiche) history.replaceState({ ...history.state, clairfleFiche: {
      id: 'verrous-logistique', name: 'Contrôle des supports', recipe,
    } }, '')
  }, recipe)
  let saved
  await page.route('**/fiches/verrous-logistique', async (route) => {
    assert.equal(route.request().method(), 'PUT')
    const { name, recipe } = route.request().postDataJSON()
    assert(parseFicheRecipe(recipe))
    saved = recipe.pages[0].libreItems
    await route.fulfill({ json: { fiche: { id: 'verrous-logistique', name, recipe, domains: ['logistique-eva'],
      createdAt: '2026-11-30T08:00:00Z', updatedAt: '2026-11-30T08:00:00Z' } } })
  })

  await page.goto('/generateur')
  await button(page, 'Mode libre').click()
  const editor = page.locator('#activity-editor')
  const rows = editor.getByRole('list', { name: 'Questions', exact: true }).locator(':scope > li')
  const lock = (index) => button(rows.nth(index), `Verrou de la question ${index + 1}`)
  const bank = editor.getByText('Banque de questions', { exact: true })
  const redraw = button(editor, 'Régénérer les questions tirées')
  await rows.nth(9).waitFor()
  assert.equal(await rows.count(), 10)
  for (const index of protectedSlots) await lock(index).click()
  await bank.click()
  assert(await redraw.isEnabled())
  await redraw.click()

  async function save() {
    saved = undefined
    await button(page, 'Enregistrer').click()
    const dialog = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
    await dialog.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignante témoin')
    await button(dialog, 'Mettre à jour').click()
    await dialog.waitFor({ state: 'detached' })
    assert(saved)
    return saved
  }

  const drawn = await save()
  assert.equal(drawn.length, questions.length)
  for (const [index, original] of questions.entries()) {
    if (protectedSlots.includes(index)) assert.deepEqual(drawn[index], { ...original, libreLocked: true })
    else assert.notEqual(drawn[index].logistiqueSource.id, original.logistiqueSource.id)
  }

  await button(rows.nth(1), 'Dupliquer la question 2').click()
  assert.equal(await rows.count(), 11)
  assert.equal(await lock(1).getAttribute('aria-pressed'), 'true')
  assert.equal(await lock(2).getAttribute('aria-pressed'), 'false')
  await button(rows.nth(1), 'Descendre la question 2').click()
  const copy = rows.nth(1)
  const original = rows.nth(2)
  assert.equal(await lock(2).getAttribute('aria-pressed'), 'true')
  await copy.getByText('Barème et objectifs', { exact: true }).click()
  assert.equal(await copy.getByLabel('Points de la question', { exact: true }).inputValue(), '2.5')
  assert.equal(await copy.getByLabel('Verrouiller les points de cette question', { exact: true }).isChecked(), false)
  await copy.getByText('Image de la question', { exact: true }).click()
  assert.equal(await copy.locator('img').getAttribute('src'), questions[1].logistiqueImage.src)
  await generatorButton(copy, 'Photo de la bibliothèque').click()
  await copy.getByRole('option', { name: 'Sans image', exact: true }).click()
  const copyPrompt = 'Contrôlez le support de charge du deuxième envoi.'
  const copyAnswer = 'Isolez le support et signalez le défaut.'
  await copy.getByLabel('Énoncé', { exact: true }).fill(copyPrompt)
  await copy.getByLabel('Réponse', { exact: true }).fill(copyAnswer)
  await button(copy, 'Corrigé vérifié').click()
  assert.equal(await original.getByLabel('Énoncé', { exact: true }).inputValue(), questions[1].prompt)

  const edited = await save()
  assert.equal(edited.length, 11)
  assert.equal(new Set(edited.map(({ libreId }) => libreId)).size, 11)
  assert.deepEqual(edited[2], drawn[1])
  assert.equal(edited[1].logistiqueSource.id, drawn[1].logistiqueSource.id)
  assert.equal(edited[1].prompt, copyPrompt)
  assert.equal(edited[1].answer, copyAnswer)
  assert.equal(edited[1].logistiqueImage, undefined)
  assert.equal(edited[1].libreLocked, undefined)
  assert.equal(edited[1].logistiqueAssessment?.pointsLocked, undefined)

  await page.reload()
  await rows.nth(10).waitFor()
  assert.equal(await copy.getByLabel('Énoncé', { exact: true }).inputValue(), copyPrompt)
  assert.equal(await lock(1).getAttribute('aria-pressed'), 'false')
  assert.equal(await lock(2).getAttribute('aria-pressed'), 'true')
  const images = page.locator('.print-only-sheets .logistique-question-image img')
  for (const index of protectedSlots) {
    const photo = images.and(page.locator(`img[src="${questions[index].logistiqueImage.src}"]`)).first()
    await photo.evaluate((image) => image.decode())
  }
  for (const index of [0, 3, 4, 6, 7, 8, 10]) await lock(index).click()
  await bank.click()
  assert(await redraw.isDisabled())
  await lock(0).click()
  assert(await redraw.isEnabled())
  console.log('Logistique CFC : trois questions illustrées protégées sur dix, copie indépendante, réouverture et disponibilité du tirage vérifiées.')
} finally {
  await browser.close()
}
