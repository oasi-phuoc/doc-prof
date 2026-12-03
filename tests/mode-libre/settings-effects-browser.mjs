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
  await context.addInitScript(() => {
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

  await button(page, 'Mode libre').click()
  const panel = page.locator('#activity-editor')
  const spacing = panel.locator('details').filter({ has: page.getByText('Espacement de l’activité', { exact: true }) })
  async function openSpacing() {
    if (await spacing.getAttribute('open') === null) await spacing.locator('summary').click()
  }
  await openSpacing()
  const rows = spacing.getByRole('slider', { name: 'Entre les lignes de questions', exact: true })
  const across = spacing.getByRole('combobox', { name: 'Entre les colonnes', exact: true })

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
  assert.equal(await spacing.count(), 0)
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
  console.log('Colonnes et espacements mesurés à deux valeurs sur l’aperçu et le rendu imprimable, avec cas inapplicables.')
} finally {
  await browser.close()
}
