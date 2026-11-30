import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
const button = (scope, name) => scope.getByRole('button', { name, exact: true })
const selectionPointsLabel = 'Points par question notée de la sélection'

function config(exerciseType, topic, count, extra = {}) {
  return { domain: 'tpm', exerciseType, topic, count, columns: 1, difficulty: 'moyen', ...extra }
}

async function checkSelectionPoints(context, standard) {
  const page = await context.newPage()
  const calculations = [
    { a: 120, b: 12, result: 132, op: '+', missing: 'result', answer: '132', points: 2 },
    { a: 138, b: 24, result: 114, op: '−', missing: 'result', answer: '114', points: 3 },
    { a: 105, b: 20, result: 125, op: '+', missing: 'result', answer: '125', points: 7 },
    { a: 143, b: 33, result: 110, op: '−', missing: 'a', answer: '143', noPoints: true },
  ].map((item, index) => ({ ...item, layout: 'inline', libreId: `operation-bareme-${index + 1}` }))
  const recipe = { ...standard, pages: [
    { ...standard.pages[0], customMathAssessment: true },
    config('tpm-operations', 'tpm-exercices', calculations.length, { libreItems: calculations, exerciseNo: 1 }),
  ] }
  try {
    await page.addInitScript((recipe) => history.replaceState({ ...history.state, clairfleFiche: {
      id: 'bareme-selection', name: 'Barème de la sélection', recipe,
    } }, ''), recipe)
    await page.goto('/generateur')
    await button(page, 'Page 2').click()
    await button(page, 'Mode libre').click()
    const panel = page.locator('#activity-editor')
    const total = panel.getByRole('status').filter({ hasText: 'Évaluation personnalisée' })
    const items = page.locator('.print-only-sheets [data-exercise-type="tpm-operations"] .exercise-item')
    assert.match(await total.textContent(), /12 pts/)
    const batch = panel.getByRole('spinbutton', { name: selectionPointsLabel, exact: true })
    await panel.getByText('Sélectionner des questions', { exact: true }).click()
    assert.equal(await batch.count(), 0)
    await panel.getByRole('checkbox', { name: 'Sélectionner la question 4', exact: true }).check()
    assert.equal(await batch.count(), 0)
    for (const index of [1, 2]) {
      await panel.getByRole('checkbox', { name: `Sélectionner la question ${index}`, exact: true }).check()
    }
    await button(panel, 'Verrou de la question 1').click()
    const lockedOnly = panel.getByRole('checkbox', { name: 'Questions verrouillées', exact: true })
    await lockedOnly.check()
    assert.equal(await panel.getByRole('list', { name: 'Questions', exact: true }).locator('li').count(), 1)
    assert.equal(await batch.inputValue(), '')
    assert.equal(await batch.getAttribute('placeholder'), 'Plusieurs valeurs')
    await batch.fill('4.5')
    assert.match(await total.textContent(), /16 pts/)
    const printedCover = page.locator('.print-only-sheets .worksheet-sheet').first()
    assert.match(await printedCover.textContent(), /Le score maximum est de 16 points/)
    await lockedOnly.uncheck()
    const points = (index) => panel.getByRole('spinbutton', { name: `Points de la question ${index}`, exact: true })
    assert.deepEqual(await Promise.all([1, 2, 3].map((index) => points(index).inputValue())), ['4.5', '4.5', '7'])
    assert.equal(await points(4).count(), 0)
    await button(panel, 'Annuler').click()
    assert.match(await total.textContent(), /12 pts/)
    assert.deepEqual(await Promise.all([1, 2, 3].map((index) => points(index).inputValue())), ['2', '3', '7'])
    await button(panel, 'Rétablir').click()
    assert.match(await total.textContent(), /16 pts/)

    const beforeDraw = await items.allTextContents()
    await button(panel, 'Régénérer la sélection déverrouillée').click()
    const afterDraw = await items.allTextContents()
    assert.equal(afterDraw.length, 4)
    assert.equal(afterDraw[0], beforeDraw[0])
    assert.notEqual(afterDraw[1], beforeDraw[1])
    assert.equal(afterDraw[2], beforeDraw[2])
    assert.notEqual(afterDraw[3], beforeDraw[3])
    assert.equal(await panel.locator('[data-libre-id="operation-bareme-1"]').count(), 1)
    assert.equal(await button(panel, 'Verrou de la question 1').getAttribute('aria-pressed'), 'true')
    assert.equal(await points(2).inputValue(), '4.5')
    assert.equal(await points(4).count(), 0)
    assert.match(await total.textContent(), /16 pts/)
    await button(panel, 'Annuler').click()
    assert.deepEqual(await items.allTextContents(), beforeDraw)
    await button(panel, 'Rétablir').click()
    assert.deepEqual(await items.allTextContents(), afterDraw)

    await button(panel, 'Annuler').click()
    const quantity = panel.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
    const editorIds = () => panel.locator('.libre-item-card').evaluateAll((rows) => rows.map((row) => row.dataset.libreId))
    assert.equal(await quantity.getAttribute('max'), '6')
    const initialIds = await editorIds()
    await quantity.fill('6')
    const expanded = await items.allTextContents()
    assert.equal(expanded.length, 6)
    assert.deepEqual(expanded.slice(0, 4), beforeDraw)
    assert.deepEqual((await editorIds()).slice(0, 4), initialIds)
    assert.equal(new Set(await editorIds()).size, 6)
    assert.match(await total.textContent(), /18 pts/)
    await quantity.fill('9')
    assert.equal(await quantity.inputValue(), '6')
    assert.deepEqual(await items.allTextContents(), expanded)

    page.once('dialog', (dialog) => dialog.dismiss())
    await quantity.fill('5')
    assert.equal(await quantity.inputValue(), '6')
    assert.deepEqual(await items.allTextContents(), expanded)
    page.once('dialog', (dialog) => dialog.accept())
    await quantity.fill('5')
    assert.equal(await quantity.inputValue(), '5')
    assert.deepEqual(await items.allTextContents(), expanded.slice(0, 5))
    assert.deepEqual((await editorIds()).slice(0, 4), initialIds)
    assert.equal(await button(panel, 'Verrou de la question 1').getAttribute('aria-pressed'), 'true')
    assert.match(await total.textContent(), /17 pts/)
  } finally {
    await page.close()
  }
}

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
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
  await panel.getByText('Sélectionner des questions', { exact: true }).click()
  await button(panel, 'Toutes les questions de l’activité').click()
  assert.equal(await panel.getByRole('spinbutton', { name: selectionPointsLabel, exact: true }).count(), 0)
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
  await page.close()
  await checkSelectionPoints(context, standard)
  console.log('Évaluation standard verrouillée, copie TPM distincte, nouvel ordre et barème vérifiés après réouverture.')
  console.log('Points de la sélection filtrée, questions non notées et historique du tirage en série vérifiés.')
  console.log('Plafond de la banque TPM et conservation des questions lors du changement de quantité vérifiés.')
} finally {
  await browser.close()
}
