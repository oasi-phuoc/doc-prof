import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
const button = (scope, name) => scope.getByRole('button', { name, exact: true })

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  function config(exerciseType, topic, count, extra = {}) {
    return { domain: 'tpm', exerciseType, topic, count, columns: 1, difficulty: 'moyen', ...extra }
  }
  const standard = { version: 1, seed: 42, institutional: { documentTitle: 'TPM témoin' },
    evalMode: true, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null, printCorrections: false,
    pages: [config('tpm-consignes', 'tpm-info', 1, { pointsPerQuestion: 0 }),
      config('tpm-comparer', 'tpm-exercices', 2, { exerciseNo: 1, extraBlocks: [config('tpm-operations', 'tpm-exercices', 2, { exerciseNo: 2 })] }),
      config('tpm-suite', 'tpm-exercices', 2, { exerciseNo: 3 })] }
  await page.addInitScript((recipe) => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    if (history.state?.clairfleFiche) return
    history.replaceState({ ...history.state, clairfleFiche: { id: 'standard', name: 'TPM témoin', recipe } }, '')
  }, standard)
  let saved
  await page.route('**/__libre_fiches/fiches', async (route) => {
    assert.equal(route.request().method(), 'POST')
    const { recipe, name } = route.request().postDataJSON()
    saved = recipe
    await route.fulfill({ json: { fiche: { id: 'copy', name, domains: ['tpm'],
      createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
  })
  await page.route('**/fiches/standard', () => assert.fail('La fiche standard doit garder son identifiant et sa recette.'))

  await page.goto('/generateur')
  const printed = page.locator('.print-only-sheets')
  const sheets = printed.locator('.worksheet-sheet')
  await sheets.nth(2).waitFor({ state: 'attached' })
  const standardText = await printed.textContent()
  await button(page, 'Page 2').click()
  assert.equal(await page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true }).count(), 0)
  await button(page, 'Mode libre').click()
  const panel = page.locator('#activity-editor')
  const blockPoints = panel.getByRole('spinbutton', { name: 'Points par question de l’exercice sélectionné', exact: true })
  assert.equal(await blockPoints.count(), 0)
  assert.equal(await button(panel, 'Descendre la page').count(), 0)
  assert.equal(await printed.textContent(), standardText)
  await button(panel, 'Créer une copie personnalisée').click()
  const customStatus = panel.getByRole('status').filter({ hasText: 'Évaluation personnalisée' })
  await customStatus.waitFor()
  assert.match(await customStatus.textContent(), /6 pts/)
  await button(page, 'Page 2').click()
  const quantity = panel.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  await quantity.fill('3')
  const firstExercise = printed.locator('[data-exercise-type="tpm-comparer"]')
  assert.equal(await firstExercise.locator('.exercise-item').count(), 3)
  await blockPoints.fill('2')
  const firstPoints = panel.getByRole('spinbutton', { name: 'Points de la question 1', exact: true })
  await firstPoints.fill('3')
  assert.match(await customStatus.textContent(), /11 pts/)
  assert.match(await sheets.first().textContent(), /Le score maximum est de 11 points/)
  const originalQuestion = await firstExercise.locator('.exercise-item').first().textContent()
  await button(panel, 'Autres nombres pour la question 1').click()
  assert.notEqual(await firstExercise.locator('.exercise-item').first().textContent(), originalQuestion)
  assert.equal(await firstPoints.inputValue(), '3')
  assert.match(await customStatus.textContent(), /11 pts/)
  await button(panel, 'Annuler').click()
  assert.equal(await firstExercise.locator('.exercise-item').first().textContent(), originalQuestion)
  assert.equal(await firstPoints.inputValue(), '3')
  const compareQuestions = await firstExercise.locator('.exercise-item').allTextContents()
  await button(panel, 'Descendre l’exercice').click()
  assert.deepEqual(await sheets.nth(1).locator('section[data-exercise-type]').evaluateAll((blocks) => blocks.map((block) => block.dataset.exerciseType)),
    ['tpm-operations', 'tpm-comparer'])
  assert.match(await customStatus.textContent(), /11 pts/)
  await button(panel, 'Descendre la page').click()
  assert.equal(await sheets.nth(2).locator('[data-exercise-type="tpm-comparer"]').count(), 1)
  assert.deepEqual(await firstExercise.locator('.exercise-item').allTextContents(), compareQuestions)

  await button(page, 'Enregistrer').click()
  const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  assert.equal(await button(save, 'Mettre à jour').count(), 0)
  await save.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignant Témoin')
  await button(save, 'Enregistrer').click()
  await save.waitFor({ state: 'detached' })
  assert.equal(saved.pages[0].customMathAssessment, true)
  assert.equal(saved.pages[2].libreItems, undefined)
  assert.equal(saved.pages[2].extraBlocks[0].pointsPerQuestion, 2)
  assert.equal(saved.pages[2].extraBlocks[0].libreItems[0].points, 3)
  await page.reload()
  await customStatus.waitFor()
  assert.match(await customStatus.textContent(), /11 pts/)
  assert.match(await sheets.first().textContent(), /Évaluation personnalisée/)
  await page.goBack()
  await page.getByRole('status').filter({ hasText: /^Évaluation standard$/ }).waitFor()
  assert.equal(await printed.textContent(), standardText)
  console.log('Évaluation standard verrouillée, copie TPM distincte, nouvel ordre et barème vérifiés après réouverture.')
} finally {
  await browser.close()
}
