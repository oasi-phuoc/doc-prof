import { generatorButton, seedAdditionSheet } from '../generator-controls.mjs'
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const directory = await mkdtemp(join(tmpdir(), 'doc-prof-libre-browser-'))
const server = process.env.BASE_URL ? null : await createServer({
  cacheDir: join(directory, 'vite'),
  server: { host: '127.0.0.1', port: 0, hmr: false },
})
let browser

const button = (page, name) => generatorButton(page, name)
const frame = '.a4-frame:visible'
const items = '.a4-frame .exercise-item'
const editor = '.side-tool-panel.is-libre'

async function snapshot(page) {
  await page.locator(frame).first().waitFor()
  await page.evaluate(async () => { await document.fonts.ready })
  const box = await page.locator(frame).first().boundingBox()
  const scale = await page.locator(frame).first().evaluate((element) =>
    getComputedStyle(element).getPropertyValue('--a4-scale'),
  )
  return { width: box.width, height: box.height, scale, contents: await page.locator(items).allTextContents() }
}

async function pdfSize(page, name) {
  const path = join(directory, name + '.pdf')
  await page.pdf({ path, preferCSSPageSize: true })
  const info = execFileSync('pdfinfo', [path], { encoding: 'utf8' })
  return {
    size: info.match(/^Page size:\s+([\d.]+) x ([\d.]+) pts/m)?.slice(1).map(Number),
    pages: Number(info.match(/^Pages:\s+(\d+)/m)?.[1]),
    text: execFileSync('pdftotext', ['-layout', path, '-'], { encoding: 'utf8' }),
  }
}

async function chooseDoubleA5(page) {
  await button(page, 'Paramètres').click()
  await page.getByRole('radio', { name: /Paysage — double A5/ }).click()
  await button(page, 'Paramètres').click()
}

async function selectDomainOptions(page) {
  await button(page, 'Domaine').click()
  const options = await page.getByRole('listbox', { name: 'Domaine' }).getByRole('option').allTextContents()
  await page.keyboard.press('Escape')
  return options
}

async function assertNoHorizontalOverflow(page) {
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
  assert(fits, 'Le document déborde horizontalement.')
}

async function checkDesktopEditor(page, width) {
  const panel = page.locator(editor)
  const body = await panel.locator('.side-tool-panel-body').boundingBox()
  const sameRow = async (...controls) => {
    const boxes = await Promise.all(controls.map((control) => control.boundingBox()))
    assert(boxes.every((box, index) => index === 0 || (
      Math.abs(box.y - boxes[0].y) <= 5 && box.x >= boxes[index - 1].x + boxes[index - 1].width
    )), JSON.stringify(boxes))
  }

  assert((await panel.boundingBox()).width <= 1060)
  await sameRow(...['Domaine', 'Thème', 'Type d’exercice'].map((name) => button(panel, name)))
  await sameRow(
    button(panel, 'Niveau'),
    panel.getByRole('spinbutton', { name: 'Nombre de questions', exact: true }),
    panel.getByRole('group', { name: 'Nombre de colonnes', exact: true }).getByRole('button', { name: '1', exact: true }),
  )
  assert((await panel.getByRole('group', { name: 'Mode de la fiche' }).boundingBox()).width < body.width / 2)
  const spacing = panel.getByText('Espacement de l’activité', { exact: true })
  if (width >= 1920) {
    await sameRow(spacing, ...[
      'Mise en page de la fiche', 'En-tête et pied de page', 'Valeurs du prochain tirage',
    ].map((name) => panel.getByText(name, { exact: true })))
  }
  await spacing.click()
  assert((await spacing.boundingBox()).width > body.width * 0.9)
  await spacing.click()
  await sameRow(
    button(panel, 'Régénérer les questions déverrouillées'),
    panel.getByText('Sélectionner des questions', { exact: true }),
  )
  const questions = panel.getByRole('list', { name: 'Questions', exact: true }).getByRole('listitem')
  await sameRow(questions.first(), questions.nth(1))
  await sameRow(...await questions.first().locator('.libre-seq-chip').all())
  assert((await questions.nth(2).boundingBox()).y > (await questions.first().boundingBox()).y)
  assert(await panel.locator('.side-tool-panel-body').evaluate((element) => element.scrollWidth <= element.clientWidth + 1))
}

async function checkLayout(page, width) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/generateur')
  const normal = await snapshot(page)
  const print = width === 1366 ? await pdfSize(page, 'normal') : null
  const domains = await selectDomainOptions(page)
  await page.locator('.workspace > .settings-panel').evaluate((panel) => { panel.dataset.samePanel = 'true' })
  assert.equal(await page.getByText('Espacement de l’activité', { exact: true }).count(), 0)

  await button(page, 'Mode libre').click()
  assert.equal(await page.locator('.settings-panel').count(), 0)
  assert.equal(await page.locator(editor).count(), 1)
  assert.equal(await page.locator(`${editor}[data-same-panel=true]`).count(), 1)
  assert.equal(await page.locator('.result-panel').count(), 1)
  assert.equal(await button(page, 'Paramètres').count(), 0)
  assert.equal(await page.getByRole('radio', { name: /Paysage — double A5/ }).count(), 0)
  assert.deepEqual(await selectDomainOptions(page), domains)
  await assertNoHorizontalOverflow(page)

  if (width <= 550) {
    assert(!(await page.locator('.result-panel').isVisible()))
    const questions = page.locator(editor).getByRole('list', { name: 'Questions', exact: true }).getByRole('listitem')
    assert.equal((await questions.first().boundingBox()).x, (await questions.nth(1).boundingBox()).x)
    const instruction = page.locator(editor).getByRole('textbox', { name: 'Consigne' })
    await instruction.focus()
    await button(page, 'Aperçu').click()
    assert(!(await page.locator(editor).isVisible()))
    await page.locator('#activity-preview:focus').waitFor()
    await assertNoHorizontalOverflow(page)
  } else {
    const left = await page.locator(editor).boundingBox()
    const right = await page.locator('.result-panel').boundingBox()
    if (width >= 851) assert(left.x + left.width <= right.x + 1)
    if (width >= 1366) await checkDesktopEditor(page, width)
    if (width === 1366) {
      const panel = page.locator(editor)
      const layout = panel.getByText('Mise en page de la fiche', { exact: true })
      await layout.click()
      const format = panel.getByRole('radio', { name: /Paysage — double A5/ })
      assert.equal(await format.getAttribute('aria-checked'), 'false')
      await panel.getByRole('radio', { name: /Sans correction/ }).click()
      await button(page, 'Imprimer la fiche').waitFor()
      await button(page, 'Annuler').click()
      await button(page, 'Imprimer la fiche et le corrigé').waitFor()
      await layout.click()
      const footer = panel.getByText('En-tête et pied de page', { exact: true })
      await footer.click()
      const title = panel.getByRole('textbox', { name: /Titre de la fiche/ })
      const previousTitle = await title.inputValue()
      await title.fill('Fiche témoin du panneau Libre')
      await page.locator(frame).first().getByText('Fiche témoin du panneau Libre', { exact: true }).first().waitFor()
      await button(page, 'Annuler').click()
      assert.equal(await title.inputValue(), previousTitle)
      assert(await panel.getByRole('button', { name: 'Domaine' }).isVisible())
      assert.equal(await page.locator('.workspace > .is-footer').count(), 0)
      await footer.click()
    }
  }

  const libre = await snapshot(page)
  assert(Math.abs(libre.width - normal.width) <= 1)
  assert(Math.abs(libre.height - normal.height) <= 1)
  assert(Math.abs(Number(libre.scale) - Number(normal.scale)) <= 0.001)
  assert.deepEqual(libre.contents, normal.contents)
  if (print) {
    const librePrint = await pdfSize(page, 'libre')
    assert.deepEqual(librePrint, print)
    assert.deepEqual(print.size, [594.96, 841.92])
  }

  if (width <= 550) {
    await button(page, 'Édition').click()
    await page.locator(editor + ' textarea:focus').waitFor()
  }
  await button(page, 'Fermer le mode libre').click()
  assert.equal(await page.locator(editor).count(), 0)
  assert.equal(await page.locator('.settings-panel').count(), 1)
  assert.equal(await page.locator('.settings-panel[data-same-panel=true]').count(), 1)
  assert.deepEqual((await snapshot(page)).contents, normal.contents)
}

async function checkDoubleA5Lock(page, width) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/generateur')
  await chooseDoubleA5(page)
  const toggle = button(page, 'Mode libre')
  assert(await toggle.isDisabled())
  assert.equal(await toggle.getAttribute('aria-pressed'), 'false')
  assert.equal(await page.locator(editor).count(), 0)
  assert(await page.locator('.result-panel').isVisible())
  await assertNoHorizontalOverflow(page)
  if (width !== 1366) return

  assert.deepEqual((await pdfSize(page, 'double-a5')).size, [841.92, 594.96])
  const settings = button(page, 'Paramètres')
  await settings.click()
  await page.getByRole('radio', { name: /Portrait A4/ }).click()
  await settings.click()
  await toggle.click()
  const panel = page.locator(editor)
  await panel.getByRole('textbox', { name: 'Consigne', exact: true }).fill('Consigne conservée entre les formats.')
  await panel.getByText('Mise en page de la fiche', { exact: true }).click()
  await panel.getByRole('radio', { name: /Paysage — double A5/ }).click()
  assert(await toggle.isDisabled())
  assert.equal(await panel.count(), 0)
  assert.match(await page.locator(frame).first().innerText(), /Consigne conservée entre les formats/)
  await settings.click()
  await page.getByRole('radio', { name: /Portrait A4/ }).click()
  await settings.click()
  assert(await toggle.isEnabled())
  assert.equal(await panel.count(), 0)
  await toggle.click()
  assert.equal(await panel.getByRole('textbox', { name: 'Consigne', exact: true }).inputValue(), 'Consigne conservée entre les formats.')
}

async function checkAddition(page) {
  await page.setViewportSize({ width: 1366, height: 900 })
  await page.goto('/generateur')
  await button(page, 'Mode libre').click()
  assert.equal(await button(page.locator(editor), 'Valider les changements').count(), 0)
  const quantity = page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  await quantity.fill('2')
  await page.waitForFunction((selector) => document.querySelectorAll(selector).length === 2, items)

  const first = page.getByRole('group', { name: 'Calcul 1', exact: true })
  const operand = first.getByRole('textbox', { name: '1ʳᵉ', exact: true })
  const right = Number((await first.getByRole('textbox', { name: '2ᵉ', exact: true }).inputValue()).replace(/[\s'’]/g, ''))
  await button(page, 'Fiche élève (cliquer pour corrigé)').click()
  const correction = page.locator(items).first().locator('.eq-ans')
  const initialCorrection = await correction.textContent()
  const number = (value) => Number(value.replace(/[\s'’]/g, '').replace(',', '.'))
  for (const value of [17, 29]) {
    await operand.fill(String(value))
    assert.equal(number(await correction.textContent()), value + right)
  }

  await button(page, 'Annuler').click()
  assert.equal(await correction.textContent(), initialCorrection)
  await button(page, 'Rétablir').click()
  assert.equal(number(await correction.textContent()), 29 + right)

  await button(page, 'Annuler').click()
  await operand.fill('31')
  assert.equal(number(await correction.textContent()), 31 + right)
  assert(await button(page, 'Rétablir').isDisabled())
  await operand.fill('29')
  await button(page, 'Annuler').click()
  assert.equal(await correction.textContent(), initialCorrection)
  await button(page, 'Rétablir').click()
  assert.equal(number(await correction.textContent()), 29 + right)

  await operand.fill('-')
  assert.equal(await operand.getAttribute('aria-invalid'), 'true')
  assert.equal(number(await correction.textContent()), 29 + right)

  await page.evaluate(() => {
    window.print = () => { document.documentElement.dataset.printCalled = 'true' }
  })
  const print = button(page, 'Imprimer la fiche et le corrigé')
  let confirmation = ''
  page.once('dialog', async (dialog) => {
    confirmation = dialog.message()
    await dialog.dismiss()
  })
  await print.click()
  assert.match(confirmation, /Calcul 1.*imprimer.*29/)
  await page.locator('#activity-editor input[aria-invalid=true]:focus').waitFor()
  assert.equal(await page.locator('html').getAttribute('data-print-called'), null)

  page.once('dialog', (dialog) => dialog.accept())
  await print.click()
  await page.locator('html[data-print-called=true]').waitFor({ state: 'attached' })
  assert.equal(await operand.inputValue(), '-')

  page.once('dialog', async (dialog) => {
    confirmation = dialog.message()
    await dialog.accept()
  })
  await button(page, 'Enregistrer').click()
  const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  await save.waitFor()
  assert.match(confirmation, /Calcul 1.*enregistrer.*29/)
  await button(save, 'Fermer').click()
  assert.equal(await operand.inputValue(), '-')
  await operand.fill('29')

  await quantity.fill('3')
  await page.waitForFunction((selector) => document.querySelectorAll(selector).length === 3, items)
  assert.equal(await operand.inputValue(), '29')
  assert.equal(number(await correction.textContent()), 29 + right)

  page.once('dialog', (dialog) => dialog.dismiss())
  await quantity.fill('2')
  assert.equal(await quantity.inputValue(), '3')
  assert.equal(await page.locator(items).count(), 3)

  page.once('dialog', (dialog) => dialog.accept())
  await quantity.fill('2')
  await page.waitForFunction((selector) => document.querySelectorAll(selector).length === 2, items)
  assert.equal(await operand.inputValue(), '29')
  assert.equal(number(await correction.textContent()), 29 + right)
  await button(page, 'Fermer le mode libre').click()
  assert.equal(number(await correction.textContent()), 29 + right)
  await button(page, 'Mode libre').click()
  assert.equal(await operand.inputValue(), '29')
  assert.equal(number(await correction.textContent()), 29 + right)

  const row = page.locator('#activity-editor [data-libre-id]').first()
  const identity = await row.getAttribute('data-libre-id')
  assert(identity)
  await operand.fill('-')
  await button(page, '+ Page').click()
  await page.getByRole('button', { name: 'Page 2', exact: true, pressed: true }).waitFor()
  await button(page, 'Fermer le mode libre').click()
  await button(page, 'Mode libre').click()
  await button(page, 'Page 1').click()
  assert.equal(await row.getAttribute('data-libre-id'), identity)
  assert.equal(await operand.inputValue(), '-')
  assert.equal(await operand.getAttribute('data-applied-value'), '29')
  assert.equal(number(await correction.textContent()), 29 + right)
}

async function checkLegacyCoordinateLock(context) {
  const recipes = [
    { exerciseType: 'reperage-lire', coordMarks: [{ x: 2, y: 2, kind: 'triangle' }], expected: /triangle/i },
    { exerciseType: 'reperage-cadrans-lire', coordMarks: [{ x: 2, y: 3, kind: 'point', label: 'A' }], expected: /coordonnées de chaque point/i },
    { exerciseType: 'reperage-droites', coordQuestionsLibre: [{ prompt: 'Repérez la droite témoin.', answer: 'd', reply: 'text' }], expected: /droite témoin/ },
  ]
  for (const { expected, ...data } of recipes) {
    const page = await context.newPage()
    await page.addInitScript((data) => history.replaceState({ ...history.state, clairfleFiche: {
      id: 'repere-double-a5', name: 'Repère historique', recipe: {
        version: 1, seed: 41, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        sheetFormat: 'a5-double-landscape', libreMode: true, libreSnapshot: null,
        pages: [{ ...data, domain: 'géométrie', topic: 'reperage', count: 1, columns: 1,
          difficulty: 'moyen', coordLibre: true, coordCols: 10, coordRows: 10 }],
      },
    } }, ''), data)
    await page.goto('/generateur')
    await page.locator('.a4-frame .coord-grid:visible').first().waitFor()
    assert(await button(page, 'Mode libre').isDisabled())
    assert.equal(await page.locator(editor).count(), 0)
    assert.equal(await page.locator('.a4-frame .coord-hit').count(), 0)
    assert.equal(await button(page, 'Libre').count(), 0)
    assert.equal(await page.getByRole('listbox', { name: 'Formes à placer', exact: true }).count(), 0)
    assert.match(await page.locator('.print-only-sheets .a5-half').first().textContent(), expected)
    await page.close()
  }
}

async function checkRelevantSettings(page) {
  await page.goto('/generateur')
  const settings = page.locator('.settings-panel')
  const select = async (field, option) => {
    await button(settings, field).click()
    await settings.getByRole('listbox', { name: field, exact: true }).getByRole('option', { name: option }).click()
  }
  await button(settings, 'Niveau').waitFor()
  const original = await page.locator(items).allTextContents()
  await select('Niveau', 'Avancé')
  assert.notDeepEqual(await page.locator(items).allTextContents(), original)
  assert.equal(await settings.getByText('Valeurs du prochain tirage', { exact: true }).count(), 0)
  await button(page, 'Mode libre').click()
  const range = page.locator(editor).getByText('Valeurs du prochain tirage', { exact: true })
  await range.click()
  await page.locator(editor).getByRole('checkbox', { name: 'Utiliser des valeurs personnalisées' }).check()
  await page.locator(editor).getByRole('spinbutton', { name: 'De', exact: true }).waitFor()
  await button(page, 'Fermer le mode libre').click()
  await select('Thème', /^Fractions$/)
  assert.equal(await button(settings, 'Niveau').count(), 0)
  await settings.getByRole('spinbutton', { name: 'Nombre de questions' }).waitFor()
  await select('Domaine', /Géométrie/)
  await select('Thème', /Conversions d’unités/)
  await select('Type d’exercice', /Mesurer des segments/)
  assert.equal(await settings.getByRole('spinbutton', { name: 'Nombre de questions' }).count(), 0)
  assert.equal(await settings.getByRole('group', { name: 'Nombre de colonnes' }).count(), 0)
}

async function checkLocks(page) {
  await page.goto('/generateur')
  await button(page, 'Mode libre').click()
  const quantity = page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  await quantity.fill('3')
  await page.waitForFunction((selector) => document.querySelectorAll(selector).length === 3, items)
  const rows = page.locator('#activity-editor .libre-item-card')
  const before = await page.locator(items).allTextContents()
  const firstId = await rows.first().getAttribute('data-libre-id')

  await button(page, 'Verrou de la question 1').click()
  await button(page, 'Verrou de la question 3').click()
  assert.equal(await button(page, 'Verrou de la question 1').getAttribute('aria-pressed'), 'true')
  assert(await button(page, 'Autres nombres pour la question 1').isDisabled())
  await button(page, 'Régénérer les questions déverrouillées').click()
  const regenerated = await page.locator(items).allTextContents()
  assert.equal(regenerated[0], before[0])
  assert.notEqual(regenerated[1], before[1])
  assert.equal(regenerated[2], before[2])
  assert.equal(await rows.first().getAttribute('data-libre-id'), firstId)
  await button(page, 'Annuler').click()
  assert.deepEqual(await page.locator(items).allTextContents(), before)
  await button(page, 'Rétablir').click()
  assert.deepEqual(await page.locator(items).allTextContents(), regenerated)

  page.once('dialog', async (dialog) => {
    assert.match(dialog.message(), /2 questions verrouillées/)
    await dialog.accept()
  })
  await quantity.fill('1')
  assert.equal(await quantity.inputValue(), '3')

  await rows.first().locator('summary').click()
  await button(rows.first(), 'Dupliquer').click()
  assert.equal(await rows.count(), 4)
  const cloneId = await rows.nth(1).getAttribute('data-libre-id')
  assert(cloneId && cloneId !== firstId)
  assert.equal(await button(page, 'Verrou de la question 2').getAttribute('aria-pressed'), 'false')
  await button(rows.first(), 'Descendre').click()
  assert.equal(await rows.first().getAttribute('data-libre-id'), cloneId)
  assert.equal(await rows.nth(1).getAttribute('data-libre-id'), firstId)
  assert.equal(await button(page, 'Verrou de la question 2').getAttribute('aria-pressed'), 'true')
  await button(page, 'Fermer le mode libre').click()
  await button(page, 'Mode libre').click()
  assert.equal(await rows.nth(1).getAttribute('data-libre-id'), firstId)
  assert.equal(await button(page, 'Verrou de la question 2').getAttribute('aria-pressed'), 'true')
}

async function checkLockedDomainChange(context) {
  const page = await context.newPage()
  try {
    await page.setViewportSize({ width: 1366, height: 900 })
    await page.addInitScript(() => {
      const addition = (id, locked, operands) => ({
        topic: 'addition', exerciseType: 'addition-ligne', difficulty: 'moyen', count: operands.length,
        columns: 1, libreId: id,
        libreItems: operands.map((a, index) => ({
          layout: 'inline', op: '+', a, b: 3, result: a + 3, missing: 'result', answer: String(a + 3),
          libreId: `${id}-${index + 1}`, libreLocked: locked,
        })),
      })
      history.replaceState({ ...history.state, clairfleFiche: {
        id: 'verrous-changement-domaine', name: 'Fiche avec verrous', recipe: {
          version: 1, seed: 20261130, institutional: {}, evalMode: true, pointsPerQuestion: 2,
          libreMode: false, libreSnapshot: null, pages: [{
            domain: 'algèbre', ...addition('addition-verrouillee', true, [14, 17]),
            extraBlocks: [addition('addition-libre', false, [23])],
          }, { domain: 'algèbre', ...addition('addition-page-2', true, [45]) }],
        },
      } }, '')
    })
    await page.goto('/generateur')
    await button(page, 'Mode libre').click()
    const quantity = page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
    const alert = page.waitForEvent('dialog')
    const reduce = quantity.fill('1')
    const conflict = await alert
    assert.match(conflict.message(), /2 questions verrouillées/)
    await conflict.dismiss()
    await reduce
    assert.equal(await quantity.inputValue(), '2')

    await button(page, 'Exercice 2').click()
    const before = await page.locator(items).allTextContents()
    const changeDomain = async () => {
      await button(page, 'Domaine').click()
      await page.getByRole('listbox', { name: 'Domaine' }).getByRole('option', { name: /Géométrie/ }).click()
    }
    let warning = ''
    const decline = async (dialog) => { warning = dialog.message(); await dialog.dismiss() }
    page.on('dialog', decline)
    await changeDomain()
    page.off('dialog', decline)
    assert.match(warning, /cette page.*questions verrouillées/)
    assert(await button(page, 'Domaine').evaluate((control) => document.activeElement === control))
    assert.equal(await button(page, 'Exercice 2').getAttribute('aria-pressed'), 'true')
    assert.deepEqual(await page.locator(items).allTextContents(), before)

    const confirmations = []
    const accept = async (dialog) => { confirmations.push(dialog.message()); await dialog.accept() }
    page.on('dialog', accept)
    await changeDomain()
    page.off('dialog', accept)
    assert.equal(confirmations.length, 1)
    assert.match(await button(page, 'Domaine').innerText(), /Géométrie/)
    assert.equal(await button(page, 'Exercice 2').count(), 0)
    await button(page, 'Page 2').click()
    assert.equal(await button(page, 'Verrou de la question 1').getAttribute('aria-pressed'), 'true')
    assert.match(await page.locator(items).first().innerText(), /45/)
  } finally {
    await page.close()
  }
}

try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'partial', url: baseURL }])
  const page = await context.newPage()
  page.setDefaultTimeout(15000)
  await seedAdditionSheet(page)
  for (const width of [320, 390, 768, 851, 1024, 1366, 1440, 1920, 2560]) {
    await checkLayout(page, width)
    console.log(`A4 à ${width} px`)
  }
  for (const width of [390, 1366]) {
    await checkDoubleA5Lock(page, width)
    console.log(`Double A5 à ${width} px`)
  }
  await checkAddition(page)
  await checkLocks(page)
  await checkLockedDomainChange(context)
  await checkRelevantSettings(page)
  await context.close()
  const coordinateContext = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  await coordinateContext.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  await checkLegacyCoordinateLock(coordinateContext)
  await coordinateContext.close()
  console.log('3 recettes historiques de repérage vérifiées en double A5.')
  console.log('11 configurations de présentation, édition, historique et verrous testés.')
} finally {
  await browser?.close()
  await server?.close()
  await rm(directory, { recursive: true, force: true })
}
