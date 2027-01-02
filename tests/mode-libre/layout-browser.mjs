import { exportDefaultPdf, generatorButton, seedAdditionSheet, observeWorksheetPdfDownload } from '../generator-controls.mjs'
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
const editor = '#activity-editor'
const options = '#activity-options-panel'
const questionButton = (page, number) => button(page.locator(editor), `Question ${number}`)
async function openMobileActions(page) {
  await button(page, 'Actions').click()
  const dialog = page.getByRole('dialog', { name: 'Actions de la fiche', exact: true })
  await dialog.waitFor()
  return dialog
}

async function openOptions(page, name) {
  const scope = page.viewportSize().width < 900 ? await openMobileActions(page) : page.locator(editor)
  const toggle = button(scope, name)
  if (await toggle.getAttribute('aria-expanded') !== 'true') await toggle.click()
  return page.locator(options)
}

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

async function chooseFormat(page, name) {
  const layout = await openOptions(page, 'Mise en page de la fiche')
  await layout.getByRole('radio', { name }).click()
  await button(layout, 'Fermer les réglages').click()
}

async function assertNoHorizontalOverflow(page) {
  const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)
  assert(fits, 'Le document déborde horizontalement.')
}

async function checkDesktopEditor(page) {
  const panel = page.locator(editor)
  const preview = page.locator('#activity-preview')
  const head = panel.locator('.workspace-panel-head')
  const previewHead = preview.locator('.workspace-panel-head')
  assert.equal((await head.boundingBox()).y, (await previewHead.boundingBox()).y)
  const toolbar = head.getByRole('group', { name: 'Actions de la fiche' })
  assert(await previewHead.getByRole('group', { name: 'Mode de la fiche' }).isVisible())
  assert.equal(await toolbar.getByRole('group', { name: 'Mode de la fiche' }).count(), 0)
  const groups = [
    ['Historique', ['Annuler', 'Rétablir']],
    ['Tirage', ['Générer', 'Actualiser']],
    ['Fichiers', ['Enregistrer', 'Exporter en PDF']],
    ['Affichage', ['Fiche élève (cliquer pour corrigé)']],
    ['Réglages', ['Mise en page de la fiche', 'En-tête et pied de page']],
  ]
  for (const [label, names] of groups) {
    const group = toolbar.getByRole('group', { name: label, exact: true })
    assert.deepEqual(await group.getByRole('button').evaluateAll((buttons) => buttons.map((control) => control.getAttribute('aria-label') ?? control.textContent.trim())), names)
    assert(await group.locator('small').isVisible())
  }
  const layout = await openOptions(page, 'Mise en page de la fiche')
  await panel.getByText('Options spéciales', { exact: true }).waitFor()
  const side = await layout.boundingBox()
  const center = await panel.boundingBox()
  assert(side.x >= center.x + center.width - 1)
  assert.equal((await head.boundingBox()).y, (await previewHead.boundingBox()).y)
  await button(layout, 'Fermer les réglages').click()
  await questionButton(page, 3).click()
  await questionButton(page, 1).click()
  const rows = layout.getByRole('list', { name: 'Questions sélectionnées' }).getByRole('listitem')
  assert.deepEqual(await rows.locator('.libre-item-num').allTextContents(), ['1.', '3.'])
  assert.equal(await panel.locator('.libre-item-card').count(), 0)
  assert.equal(await panel.getByText('Sélectionner des questions', { exact: true }).count(), 0)
  await button(layout, 'Fermer les questions').click()
  assert(await panel.locator('.side-tool-panel-body').evaluate((element) => element.scrollWidth <= element.clientWidth + 1))
}

async function checkLayout(page, width) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/generateur')
  const panel = page.locator(editor)
  const preview = page.locator('#activity-preview')
  await panel.waitFor()
  assert.equal(await panel.count(), 1)
  assert.equal(await page.locator('.settings-panel').count(), 0)
  assert.equal(await button(page, 'Mode libre').count(), 0)
  assert.equal(await button(page, 'Fermer le mode libre').count(), 0)
  if (width >= 900) assert(await button(page, 'Jouer cette fiche').isEnabled())
  await assertNoHorizontalOverflow(page)

  if (width < 900) {
    assert(!(await preview.isVisible()))
    const instruction = panel.getByRole('textbox', { name: 'Consigne' })
    await instruction.focus()
    await button(page, 'Aperçu').click()
    await preview.and(page.locator(':focus')).waitFor()
    assert(!(await panel.isVisible()))
    assert(await button(page, 'Actions').isVisible())
    const menu = await openMobileActions(page)
    assert(await button(menu, 'Jouer cette fiche').isEnabled())
    assert(await menu.getByRole('group', { name: 'Mode de la fiche' }).isVisible())
    const saveControl = button(menu, 'Enregistrer')
    assert(await saveControl.isVisible())
    const menuBounds = await menu.boundingBox(), saveBounds = await saveControl.boundingBox()
    assert(saveBounds.width >= 115 && saveBounds.x >= menuBounds.x &&
      saveBounds.x + saveBounds.width <= menuBounds.x + menuBounds.width)
    await page.keyboard.press('Escape')
    await menu.waitFor({ state: 'hidden' })
    assert.equal(await button(page, 'Actions').and(page.locator(':focus')).count(), 1)
    await assertNoHorizontalOverflow(page)
    const printed = await snapshot(page)
    assert(printed.width > 0 && printed.width <= width)
    await button(page, 'Édition').click()
    await instruction.and(page.locator(':focus')).waitFor()
    return
  }

  const left = await preview.boundingBox()
  const right = await panel.boundingBox()
  assert(left.x + left.width <= right.x + 1)
  assert(left.width >= 340 && right.width >= 480)
  if (width >= 1366) {
    assert(Math.abs(2 * left.width - right.width) <= 2)
    await checkDesktopEditor(page)
  }
  if (width !== 1366) return

  const printed = await pdfSize(page, 'a4')
  assert.deepEqual(printed.size, [594.96, 841.92])
  const layout = await openOptions(page, 'Mise en page de la fiche')
  await layout.getByRole('radio', { name: /Sans correction/ }).click()
  assert(await layout.getByRole('radio', { name: /Sans correction/ }).isChecked())
  await button(panel, 'Annuler').click()
  assert(await layout.getByRole('radio', { name: /Avec correction/ }).isChecked())
  const footer = await openOptions(page, 'En-tête et pied de page')
  const number = footer.getByRole('textbox', { name: 'Numéro de la fiche', exact: true })
  await number.fill('3')
  const displayedNumber = preview.locator('.a4-frame .doc-numero-box .doc-sheet-number strong')
  await displayedNumber.waitFor()
  assert.equal(await displayedNumber.textContent(), '3')
  assert.equal(await page.locator('.print-only-sheets .doc-numero-box .doc-sheet-number strong').first().textContent(), '3')
  const title = footer.getByRole('textbox', { name: /Titre de la fiche/ })
  const previousTitle = await title.inputValue()
  await title.fill('Fiche témoin du panneau de paramètres')
  await page.locator(frame).first().getByText('Fiche témoin du panneau de paramètres', { exact: true }).first().waitFor()
  await button(panel, 'Annuler').click()
  assert.equal(await title.inputValue(), previousTitle)
  assert(await button(panel, 'Domaine').isVisible())

  const mode = preview.locator('.workspace-panel-head').getByRole('group', { name: 'Mode de la fiche' })
  await button(mode, 'Évaluation').click()
  assert.equal(await button(mode, 'Évaluation').getAttribute('aria-pressed'), 'true')
  await preview.locator('.a4-frame .worksheet-sheet.is-eval').waitFor()
  assert.equal(await preview.locator('.a4-frame .doc-eval-grid .doc-sheet-number strong').first().textContent(), '3')
  await button(mode, 'Exercice').click()
  assert.equal(await button(mode, 'Exercice').getAttribute('aria-pressed'), 'true')
  await preview.locator('.a4-frame .worksheet-sheet.is-eval').waitFor({ state: 'detached' })
  await (await openOptions(page, 'En-tête et pied de page')).getByRole('textbox', { name: 'Numéro de la fiche', exact: true }).fill('')
  await displayedNumber.waitFor({ state: 'detached' })
}

async function checkMobileActions(page) {
  await page.setViewportSize({ width: 390, height: 668 })
  await page.goto('/generateur')
  const workspace = page.locator('.generator-workspace')
  const preview = page.locator('#activity-preview')
  await button(page, 'Aperçu').click()
  const bounds = await workspace.boundingBox()
  const toolbar = await button(page, 'Actions').boundingBox()
  assert(bounds.y + bounds.height <= 669)
  assert(toolbar.y + toolbar.height < 120)
  const editor = page.locator('#activity-editor')
  assert(!(await editor.isVisible()))

  let menu = await openMobileActions(page)
  await button(menu, 'Ajouter une page').click()
  await menu.waitFor({ state: 'hidden' })
  const pages = page.getByLabel('Page de la fiche', { exact: true })
  assert(await pages.isVisible())
  assert.equal(await pages.locator('option').count(), 2)
  await pages.selectOption({ label: 'Page 1' })
  assert(await preview.locator(frame).first().isVisible())

  menu = await openMobileActions(page)
  await button(menu, 'Enregistrer').click()
  await menu.waitFor({ state: 'hidden' })
  const save = page.getByRole('dialog', { name: /Enregistrer/ })
  await save.waitFor()
  await button(save, 'Fermer').click()

  const layout = await openOptions(page, 'Mise en page de la fiche')
  await layout.waitFor()
  assert(!(await editor.isVisible()))
  assert(!(await preview.isVisible()))
  const body = layout.locator('.side-tool-panel-body')
  await body.evaluate((node) => { node.scrollTop = node.scrollHeight })
  assert((await button(page, 'Actions').boundingBox()).y < 120)
  assert.equal(await page.evaluate(() => window.scrollY), 0)
  await button(layout, 'Fermer les réglages').click()
  assert(await editor.isVisible())
  assert(!await layout.isVisible())

  menu = await openMobileActions(page)
  await button(menu, 'Ajouter un exercice').click()
  assert.equal(await editor.getByLabel('Exercice de la page').locator('option').count(), 2)
  assert(await editor.getByLabel('Exercice de la page').isVisible())
  menu = await openMobileActions(page)
  await button(menu, 'Retirer cet exercice').press('Enter')
  await menu.waitFor({ state: 'hidden' })
  assert(await button(page, 'Actions').and(page.locator(':focus')).isVisible())
  assert.equal(await editor.getByLabel('Exercice de la page').count(), 0)
}

async function checkDoubleA5(page, width) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('/generateur')
  const panel = page.locator(editor)
  const instruction = panel.getByRole('textbox', { name: 'Consigne', exact: true })
  await instruction.fill('Consigne conservée entre les formats.')
  await chooseFormat(page, /Paysage — double A5/)
  assert(await panel.isVisible())
  assert.equal(await button(page, 'Mode libre').count(), 0)
  await assertNoHorizontalOverflow(page)
  if (width < 900) await button(page, 'Aperçu').click()
  await page.locator('.a4-frame.is-landscape:visible').first().waitFor()
  assert.match(await page.locator(frame).first().innerText(), /Consigne conservée entre les formats/)
  if (width >= 900) assert.deepEqual((await pdfSize(page, 'double-a5')).size, [841.92, 594.96])
  if (width < 900) await button(page, 'Édition').click()
  await chooseFormat(page, /Portrait A4/)
  assert.equal(await instruction.inputValue(), 'Consigne conservée entre les formats.')
}

async function checkAddition(page) {
  await page.setViewportSize({ width: 1366, height: 900 })
  await page.goto('/generateur')
  assert.equal(await button(page.locator(editor), 'Valider les changements').count(), 0)
  const quantity = page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  await quantity.fill('2')
  await page.waitForFunction((selector) => document.querySelectorAll(selector).length === 2, items)

  await questionButton(page, 1).click()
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

  await observeWorksheetPdfDownload(page)
  let confirmation = ''
  page.once('dialog', async (dialog) => {
    confirmation = dialog.message()
    await dialog.dismiss()
  })
  await exportDefaultPdf(page)
  assert.match(confirmation, /Calcul 1.*imprimer.*29/)
  await page.locator('#activity-options-panel input[aria-invalid=true]:focus').waitFor()
  assert.equal(await page.locator('html').getAttribute('data-print-called'), null)

  page.once('dialog', (dialog) => dialog.accept())
  await exportDefaultPdf(page)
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
  assert.equal(number(await correction.textContent()), 29 + right)
  assert.equal(await operand.inputValue(), '29')
  assert.equal(number(await correction.textContent()), 29 + right)

  const row = page.locator('#activity-options-panel [data-libre-id]').first()
  const identity = await row.getAttribute('data-libre-id')
  assert(identity)
  await operand.fill('-')
  await button(page, '+ Page').click()
  await page.getByRole('button', { name: 'Page 2', exact: true, pressed: true }).waitFor()
  await button(page, 'Page 1').click()
  await questionButton(page, 1).click()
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
    assert.equal(await button(page, 'Mode libre').count(), 0)
    assert(await page.locator(editor).isVisible())
    await page.getByText(/choisissez le format Portrait A4/).waitFor()
    assert.equal(await page.locator('.a4-frame .coord-hit').count(), 0)
    assert.equal(await button(page, 'Libre').count(), 0)
    assert.equal(await page.getByRole('listbox', { name: 'Formes à placer', exact: true }).count(), 0)
    assert.match(await page.locator('.print-only-sheets .a5-half').first().textContent(), expected)
    await page.close()
  }
}

async function checkRelevantSettings(page) {
  await page.goto('/generateur')
  const settings = page.locator(editor)
  const select = async (field, option) => {
    await button(settings, field).click()
    await settings.getByRole('listbox', { name: field, exact: true }).getByRole('option', { name: option }).click()
  }
  await button(settings, 'Niveau').waitFor()
  const original = await page.locator(items).allTextContents()
  await select('Niveau', 'Avancé')
  assert.notDeepEqual(await page.locator(items).allTextContents(), original)
  assert.equal(await settings.getByText('Valeurs du prochain tirage', { exact: true }).count(), 1)
  const range = page.locator(editor).getByText('Valeurs du prochain tirage', { exact: true })
  await range.click()
  await page.locator(editor).getByRole('checkbox', { name: 'Utiliser des valeurs personnalisées' }).check()
  await page.locator(editor).getByRole('spinbutton', { name: 'De', exact: true }).waitFor()
  await select('Thème', /^Fractions$/)
  await select('Type d’exercice', /^Colorier une fraction$/)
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
  const quantity = page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  await quantity.fill('3')
  await page.waitForFunction((selector) => document.querySelectorAll(selector).length === 3, items)
  const rows = page.locator('#activity-options-panel .libre-item-card')
  await questionButton(page, 1).click()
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

  await button(page, 'Dupliquer la question 1').click()
  await questionButton(page, 4).waitFor()
  await questionButton(page, 2).click()
  const cloneId = await rows.nth(1).getAttribute('data-libre-id')
  assert(cloneId && cloneId !== firstId)
  assert.equal(await button(page, 'Verrou de la question 2').getAttribute('aria-pressed'), 'false')
  await button(page, 'Descendre la question 1').click()
  assert.equal(await rows.first().getAttribute('data-libre-id'), cloneId)
  assert.equal(await rows.nth(1).getAttribute('data-libre-id'), firstId)
  assert.equal(await button(page, 'Verrou de la question 2').getAttribute('aria-pressed'), 'true')
  assert(await button(page, 'Supprimer la question 2').isDisabled())
  await button(page, 'Supprimer la question 1').click()
  await questionButton(page, 4).waitFor({ state: 'detached' })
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
  page.setDefaultTimeout(45000)
  await seedAdditionSheet(page)
  for (const width of [320, 390, 768, 899, 900, 1024, 1366, 1440, 1920, 2560]) {
    await checkLayout(page, width)
    console.log(`A4 à ${width} px`)
  }
  for (const width of [390, 1366]) {
    await checkDoubleA5(page, width)
    console.log(`Double A5 à ${width} px`)
  }
  await checkMobileActions(page)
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
  console.log('12 configurations de présentation, édition, historique et verrous testés.')
} finally {
  await browser?.close()
  await server?.close()
  await rm(directory, { recursive: true, force: true })
}
