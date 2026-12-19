import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH ?? (existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined),
})
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1280, height: 950 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(12000)
  await page.addInitScript(() => {
    if (location.pathname !== '/generateur') return
    const drawing = { domain: 'algèbre', topic: 'nombres', exerciseType: 'nombres-compter-jusqua-100',
      difficulty: 'facile', count: 1, columns: 1 }
    const comparison = { ...drawing, topic: 'decimaux', exerciseType: 'decimaux-comparer', count: 6, columns: 2 }
    history.replaceState({ ...history.state, clairfleFiche: { id: null, name: 'Options', recipe: {
      version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
      libreSnapshot: null, sheetFormat: 'a4-portrait', printCorrections: true,
      pages: [drawing, { ...comparison, extraBlocks: [comparison] }, ...Array(22).fill(comparison)],
    } } }, '')
  })
  await page.goto('/generateur', { waitUntil: 'domcontentloaded' })
  const editor = page.locator('#activity-editor')
  const sheet = page.locator('#activity-preview .a4-frame').first()
  const options = page.locator('#activity-options-panel')
  const button = (name, root = editor) => root.getByRole('button', { name, exact: true })
  const tab = name => page.locator('#tab-' + name).click()
  const navigation = editor.locator('.page-navigation-controls')
  await navigation.waitFor({ timeout: 180000 })
  await page.evaluate(() => document.fonts.ready)
  const [pages, exercises] = await navigation.locator('.page-tabs').all()
  const [addPage, addExercise] = await navigation.locator(':scope > button').all()
  const box = locator => locator.boundingBox()
  assert.equal((await box(addPage)).width, (await box(addExercise)).width)
  assert.equal((await box(pages)).x, (await box(exercises)).x)
  assert.equal(await exercises.innerText(), '1')
  const strip = pages.locator('.tab-strip')
  assert(await strip.evaluate(el => el.scrollWidth > el.clientWidth))
  assert((await box(strip)).x + (await box(strip)).width <= (await box(pages.locator('.tab-remove'))).x)
  assert.equal(await editor.getByText('Régénérer cet exercice').count(), 0)
  assert.equal(await editor.getByText('Variante', { exact: true }).count(), 0)
  await tab('content')
  const correction = editor.getByRole('textbox', { name: 'Consigne de correction', exact: true })
  assert.equal(await correction.count(), 0)
  assert((await box(button('Modifier'))).y < (await box(editor.locator('.activity-instructions'))).y)
  const title = editor.locator('.activity-title-setting input')
  const original = await title.inputValue()
  await title.fill('Dessine')
  await button('Rétablir le titre d’origine').click()
  assert.equal(await title.inputValue(), original)
  await button('Modifier').click()
  const drawing = options.getByRole('combobox', { name: 'Dessin' })
  assert.equal(await drawing.locator('option').count(), 5)
  assert.equal(await drawing.inputValue(), '0')
  await drawing.selectOption('2')
  assert.match(await sheet.locator('.connect-number-art').getAttribute('src'), /cerf-volant/)
  const first = options.getByLabel('Premier nombre')
  const n = Number(await first.inputValue())
  const before = await sheet.locator('.connect-number-image').getAttribute('src')
  await first.press(n > 1 ? 'ArrowDown' : 'ArrowUp')
  await button('Valider la question 1', options).click()
  assert.notEqual(await sheet.locator('.connect-number-image').getAttribute('src'), before)
  await button('Fermer les questions', options).click()
  await sheet.locator('button[aria-label^="Régénérer "]').first().click()
  assert.match(await sheet.locator('.connect-number-art').getAttribute('src'), /cerf-volant/)
  const mode = page.getByRole('group', { name: 'Mode de la fiche' })
  await button('Évaluation', mode).click()
  await tab('content')
  const note = 'Un point si les numéros sont reliés dans l’ordre.'
  await correction.fill(note)
  assert.equal(await sheet.getByText(note).count(), 0)
  await button('Fiche élève (cliquer pour corrigé)', page).click()
  await sheet.locator('.exercise-heading-title-row').getByText(note).waitFor()
  await button('Après l’exercice').click()
  await sheet.locator('.exercise-block > .tcm-marking-rule.is-after').waitFor()
  await correction.fill((note + ' ').repeat(6))
  assert(await sheet.locator('.sheet-body').evaluate(el => el.scrollHeight <= el.clientHeight + 2))
  await button('Exercice', mode).click()
  assert.equal(await sheet.locator('.tcm-marking-rule').count(), 0)
  await button('Page 2').click()
  await tab('exercise')
  const values = editor.locator('.activity-math-values')
  await values.locator('summary').click()
  await button('Avec', values).click()
  const scope = values.getByRole('group', { name: 'Appliquer les valeurs à' })
  assert.equal(await scope.getByRole('button').count(), 3)
  await button('Cette page', scope).click()
  await button('Appliquer les valeurs', values).click()
  await values.getByRole('status').waitFor()
  for (const width of [390, 320, 1280]) {
    await page.setViewportSize({ width, height: 950 })
    await values.getByRole('group', { name: 'Appliquer les valeurs à' }).waitFor()
    assert(await editor.locator('.side-tool-panel-body').evaluate(el => el.scrollWidth <= el.clientWidth + 1),
      'Débordement des valeurs à ' + width + ' px')
  }
  await tab('layout')
  for (const name of ['Dimensions et position', 'Ordre dans la fiche']) {
    assert(await editor.getByRole('heading', { name }).evaluate(el =>
      getComputedStyle(el.closest('section')).borderTopStyle === 'solid'))
  }
  await button('Page 24').click()
  assert((await box(button('Page 24'))).x + (await box(button('Page 24'))).width <= (await box(pages.locator('.tab-remove'))).x)
  assert.deepEqual(errors, [])
  console.log('Navigation, questions, dessins, consignes et valeurs vérifiés')
} finally {
  await browser.close()
}
