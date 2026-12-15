import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
const button = (scope, name) => scope.getByRole('button', { name, exact: true })

function measureGrid(element) {
  const cells = [...element.querySelectorAll(':scope > .exercise-item')].map((item) => item.getBoundingClientRect())
  const first = cells[0]
  const scale = element.getBoundingClientRect().width / element.offsetWidth
  const firstRow = cells.filter((cell) => Math.abs(cell.top - first.top) < 0.5)
  const nextRow = cells[firstRow.length]
  return {
    questions: cells.length,
    columns: firstRow.length,
    rowGap: nextRow ? Math.round((nextRow.top - Math.max(...firstRow.map((cell) => cell.bottom))) / scale) : null,
    columnGap: firstRow[1] ? Math.round((firstRow[1].left - first.right) / scale) : null,
  }
}

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  let savedRecipe
  await context.route('**/fiches/effets-reglages', async (route) => {
    assert.equal(route.request().method(), 'PUT')
    const { name, recipe } = route.request().postDataJSON()
    savedRecipe = recipe
    await route.fulfill({ json: { fiche: { id: 'effets-reglages', name, recipe,
      domains: recipe.pages.map(({ domain }) => domain), createdAt: '2026-12-03T08:00:00Z', updatedAt: '2026-12-03T08:00:00Z',
    } } })
  })
  await context.addInitScript(() => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    if (history.state?.clairfleFiche) return
    const addition = { domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', difficulty: 'moyen', count: 6, columns: 2 }
    history.replaceState({ ...history.state, clairfleFiche: {
      id: 'effets-reglages', name: 'Réglages des additions',
      recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: false,
        pages: [
          { ...addition, extraBlocks: [{ ...addition, questionGapPx: 11, columnGapPx: 13 }] },
          { ...addition, exerciseType: 'math-theorie-addition', count: 1, columns: 1 },
          { domain: 'soutien-fr', topic: 'soutien-voyelles', exerciseType: 'soutien-a-relier', difficulty: 'moyen', count: 4, columns: 2 },
          { domain: 'vie-scolaire', topic: 'vie-scolaire-reglement', exerciseType: 'vie-scolaire-reglement-pe', difficulty: 'facile', count: 1, columns: 1 },
        ],
      },
    } }, '')
  })
  const page = await context.newPage()
  await page.goto('/generateur')
  const grids = '.exercise-block[data-exercise-type="addition-ligne"] .exercise-grid'
  const screen = page.locator('.a4-frame ' + grids)
  const print = page.locator('.print-only-sheets ' + grids)
  await screen.nth(1).waitFor()
  await page.evaluate(() => document.fonts.ready)

  const columns = () => page.getByRole('group', { name: 'Nombre de colonnes', exact: true })
  for (const value of [1, 3]) {
    await button(columns(), String(value)).click()
    assert.equal((await screen.first().evaluate(measureGrid)).columns, value)
  }

  const panel = page.locator('#activity-editor')
  const title = panel.getByRole('region', { name: 'Contenu de la fiche', exact: true })
    .getByRole('textbox', { name: 'Titre', exact: true })
  const headings = '.exercise-block[data-exercise-type="addition-ligne"] > .exercise-heading h3'
  const screenHeadings = page.locator(`.a4-frame ${headings}`)
  const printHeadings = page.locator(`.print-only-sheets ${headings}`)
  const originalTitles = await screenHeadings.allTextContents()
  assert.equal(originalTitles.length, 2)
  assert.equal(await title.inputValue(), originalTitles[0])
  for (const value of ['Calcul flash', 'Additions du jour']) {
    await title.fill(value)
    assert.deepEqual(await screenHeadings.allTextContents(), [value, originalTitles[1]])
    assert.deepEqual(await printHeadings.allTextContents(), [value, originalTitles[1]])
  }
  await button(panel, 'Rétablir le titre d’origine').click()
  assert.deepEqual(await screenHeadings.allTextContents(), originalTitles)
  await button(panel, 'Annuler').click()
  assert.equal(await screenHeadings.first().textContent(), 'Additions du jour')
  assert.equal(await panel.getByRole('slider', { name: 'Hauteur des lignes de réponse', exact: true }).count(), 0)
  const spacing = panel.locator('details').filter({ has: page.getByText('Options spéciales', { exact: true }) })
  async function openSpacing() {
    if (await spacing.getAttribute('open') === null) await spacing.locator('summary').click()
  }
  await openSpacing()
  assert.equal(await spacing.getByRole('checkbox', { name: 'Couleurs dans la consigne' }).count(), 1)
  const rows = spacing.getByRole('slider', { name: 'Entre les lignes de questions', exact: true })
  const across = spacing.getByRole('combobox', { name: 'Entre les colonnes', exact: true })
  const padding = spacing.getByRole('slider', { name: 'Espacement vertical supplémentaire', exact: true })
  const lineWidth = spacing.getByRole('slider', { name: 'Longueur des traits de réponse', exact: true })
  const automatic = spacing.getByRole('checkbox', { name: 'Traits de réponse sur la largeur disponible', exact: true })
  const firstLine = screen.first().locator('.answer-line-field').first()
  const width = locator => locator.evaluate(line => line.offsetWidth)
  const originalGap = (await screen.first().evaluate(measureGrid)).rowGap
  await padding.fill('15')
  assert.equal((await screen.first().evaluate(measureGrid)).rowGap, originalGap + 15)
  await page.emulateMedia({ media: 'print' })
  assert.equal((await print.first().evaluate(measureGrid)).rowGap, originalGap + 15)
  await page.emulateMedia({ media: 'screen' })
  await button(spacing, 'Rétablir la valeur par défaut · Espacement vertical supplémentaire').click()
  assert.equal((await screen.first().evaluate(measureGrid)).rowGap, originalGap)
  await lineWidth.fill('40')
  assert.equal(await width(firstLine), 40)
  await automatic.check()
  assert(await width(firstLine) > 40)
  assert(await firstLine.evaluate(line => Math.abs(
    line.getBoundingClientRect().right - line.closest('.eq-row').getBoundingClientRect().right) < 1))
  await automatic.uncheck()
  assert.equal(await width(firstLine), 40)
  await button(spacing, 'Rétablir la valeur par défaut · Longueur des traits de réponse').click()

  for (const value of [2, 3]) {
    await button(columns(), String(value)).click()
    assert.equal((await screen.first().evaluate(measureGrid)).columns, value)
  }

  const unchanged = await screen.nth(1).evaluate(measureGrid)
  const statements = await screen.first().locator('.exercise-item').allTextContents()
  for (const [rowGap, columnGap] of [[5, 8], [50, 20], [24, 20]]) {
    await rows.fill(String(rowGap))
    await across.selectOption(String(columnGap))
    const expected = { questions: 6, columns: 3, rowGap, columnGap }
    assert.deepEqual(await screen.first().evaluate(measureGrid), expected)
    assert.deepEqual(await screen.nth(1).evaluate(measureGrid), unchanged)
    assert.deepEqual(await screen.first().locator('.exercise-item').allTextContents(), statements)

    await page.emulateMedia({ media: 'print' })
    assert.deepEqual(await print.first().evaluate(measureGrid), expected)
    assert.deepEqual(await print.nth(1).evaluate(measureGrid), unchanged)
    await page.emulateMedia({ media: 'screen' })
  }

  const quantity = panel.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  await quantity.fill('2')
  assert.equal((await screen.first().evaluate(measureGrid)).rowGap, null)
  assert.equal(await rows.count(), 0, 'Une seule rangée ne peut avoir un espace entre les lignes.')
  assert.equal(await across.inputValue(), '20')

  await button(columns(), '1').click()
  assert.equal(await across.count(), 0)
  assert.equal((await screen.first().evaluate(measureGrid)).rowGap, 24)
  await quantity.fill('1')
  assert.equal(await spacing.count(), 1)
  assert.equal(await columns().count(), 0)
  await quantity.fill('2')
  await openSpacing()
  assert.equal(await rows.inputValue(), '24')
  await button(columns(), '3').click()
  await quantity.fill('6')
  assert.equal((await screen.first().evaluate(measureGrid)).questions, 6)
  assert.equal(await across.inputValue(), '20')

  await button(panel, 'Page 2').click()
  assert.equal(await quantity.count(), 0)
  assert.equal(await columns().count(), 0)
  assert.equal(await title.count(), 0)

  await button(panel, 'Page 3').click()
  await openSpacing()
  assert.equal(await across.count(), 0)
  const innerRows = '.syllable-match-table tr:nth-child(2) td'
  for (const value of [8, 25]) {
    await rows.fill(String(value))
    assert.equal(await page.locator('.a4-frame ' + innerRows).first().evaluate((cell) => getComputedStyle(cell).paddingTop), `${value}px`)
    await page.emulateMedia({ media: 'print' })
    assert.equal(await page.locator('.print-only-sheets ' + innerRows).first().evaluate((cell) => getComputedStyle(cell).paddingTop), `${value}px`)
    await page.emulateMedia({ media: 'screen' })
  }

  await button(panel, 'Page 4').click()
  await openSpacing()
  const answerHeight = spacing.getByRole('slider', { name: 'Hauteur des lignes de réponse', exact: true })
  const writing = '[data-exercise-type="vie-scolaire-reglement-pe"] .tcf-lignes .tcf-ligne'
  const screenLines = page.locator(`.a4-frame ${writing}`)
  const printLines = page.locator(`.print-only-sheets ${writing}`)
  const measured = (locator) => locator.evaluateAll(lines => lines.map(line => line.offsetHeight))
  const originalHeights = await measured(screenLines)
  assert(originalHeights.length > 1)
  for (const value of [20, 38]) {
    await answerHeight.fill(String(value))
    const expected = originalHeights.map(() => value)
    assert.deepEqual(await measured(screenLines), expected)
    await page.emulateMedia({ media: 'print' })
    assert.deepEqual(await measured(printLines), expected)
    await page.emulateMedia({ media: 'screen' })
  }
  await button(spacing, 'Rétablir la valeur par défaut · Hauteur des lignes de réponse').click()
  assert.deepEqual(await measured(screenLines), originalHeights)
  await button(panel, 'Annuler').click()
  assert.deepEqual(await measured(screenLines), originalHeights.map(() => 38))
  await lineWidth.fill('220')
  await automatic.check()
  await padding.fill('7')
  assert.equal(await screenLines.first().evaluate(line => line.offsetWidth), await screenLines.first().evaluate(line => line.parentElement.clientWidth))

  await button(page, 'Enregistrer').click()
  const dialog = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  await dialog.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignante témoin')
  await button(dialog, 'Mettre à jour').click()
  await dialog.waitFor({ state: 'detached' })
  assert.equal(savedRecipe.pages[0].sheetTitle, 'Additions du jour')
  assert.equal(savedRecipe.pages[0].extraBlocks[0].sheetTitle, undefined)
  assert.equal(savedRecipe.pages[3].answerLineHeightPx, 38)
  assert.equal(savedRecipe.pages[3].answerLineWidthPx, 220)
  assert.equal(savedRecipe.pages[3].answerLineAutoWidth, true)
  assert.equal(savedRecipe.pages[3].questionPaddingPx, 7)
  await page.reload()
  await panel.waitFor()
  assert.equal(await screenHeadings.first().textContent(), 'Additions du jour')
  await button(panel, 'Page 4').click()
  assert.deepEqual(await measured(screenLines), originalHeights.map(() => 38))
  await page.setViewportSize({ width: 390, height: 844 })
  await page.reload()
  const mobilePages = page.getByRole('combobox', { name: 'Page de la fiche', exact: true })
  await mobilePages.selectOption(await mobilePages.getByRole('option', { name: /^Page 4(?: ·|$)/ }).getAttribute('value'))
  const mobileView = page.getByRole('group', { name: 'Vue du générateur' })
  await button(mobileView, 'Édition').click()
  await openSpacing()
  assert.equal(await answerHeight.inputValue(), '38')
  assert.equal(await padding.inputValue(), '7')
  assert.equal(await automatic.isChecked(), true)
  await answerHeight.fill('20')
  await button(mobileView, 'Aperçu').click()
  assert.deepEqual(await measured(screenLines), originalHeights.map(() => 20))
  console.log('Titres, colonnes, espacements et hauteur des lignes vérifiés dans l’aperçu, le rendu imprimable et la recette.')
} finally {
  await browser.close()
}
