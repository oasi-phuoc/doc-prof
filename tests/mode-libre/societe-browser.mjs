import { generatorButton } from '../generator-controls.mjs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
const button = (scope, name) => generatorButton(scope, name)

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const cases = [
    { topic: 'societe-suisse', exerciseType: 'societe-suisse-ex-devoirs', expected: 'societe-participer-ce' },
    { topic: 'societe-voisins', exerciseType: 'societe-voisins-co', expected: 'societe-voisins-co' },
    { topic: 'societe-voisins', exerciseType: 'societe-voisins-co', expected: 'societe-voisins-co', grammarCoFormat: 'true-false' },
    { topic: 'societe-commune', exerciseType: 'societe-commune-po', expected: 'societe-commune-po' },
    { topic: 'societe-transports', exerciseType: 'societe-transports-pe', expected: 'societe-transports-pe' },
  ]
  for (const { expected, grammarCoFormat, ...selection } of cases) {
    const page = await context.newPage()
    let saved
    await page.addInitScript(({ selection, grammarCoFormat, printCorrections }) => {
      localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
      if (history.state?.clairfleFiche) return
      history.replaceState({ ...history.state, clairfleFiche: {
        id: 'fixture', name: 'Société témoin',
        recipe: { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
          libreMode: false, libreSnapshot: null, printCorrections,
          pages: [{ domain: 'société', ...selection, grammarCoFormat, difficulty: 'moyen', count: 1, columns: 1 }],
        },
      } }, '')
    }, { selection, grammarCoFormat, printCorrections: Boolean(grammarCoFormat) || expected.endsWith('-ce') })
    await page.route('**/fiches/fixture', async (route) => {
      assert.equal(route.request().method(), 'PUT')
      const { recipe, name } = route.request().postDataJSON()
      saved = recipe
      await route.fulfill({ json: { fiche: { id: 'fixture', name, domains: ['société'],
        createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
    })
    await page.goto('/generateur')
    const print = page.locator('.print-only-sheets')
    await print.locator('.worksheet-sheet').first().waitFor({ state: 'attached' })
    const before = await print.textContent()
    await button(page, 'Mode libre').click()
    const panel = page.locator('#activity-editor')
    await panel.getByText('Contenu de l’activité', { exact: true }).waitFor()
    assert.equal(await panel.locator('.generic-libre-editor').count(), 0)
    assert.equal(await print.textContent(), before)
    const instruction = panel.getByRole('textbox', { name: 'Consigne (sinon consigne du type)', exact: true })
    await instruction.fill('Consigne Société personnalisée')
    assert.match(await print.textContent(), /Consigne Société personnalisée/)
    if (expected.endsWith('-ce')) {
      await panel.getByText('Exercice valide.', { exact: true }).waitFor()
      await page.evaluate(() => {
        window.print = () => {
          const sheets = document.querySelectorAll('.print-only-sheets .worksheet-sheet')
          document.documentElement.dataset.printedSheets = String(sheets.length)
        }
      })
      await button(page, 'Imprimer la fiche et le corrigé').click()
      await page.locator('html[data-printed-sheets="2"]').waitFor({ state: 'attached' })
    }
    await button(page, 'Annuler').click()
    assert.equal(await print.textContent(), before)
    await button(page, 'Rétablir').click()
    if (expected.endsWith('-ce')) {
      assert.match(before, /participer|consultation/i)
      const question = panel.locator('.tcf-question-editor').first()
      await question.getByRole('textbox', { name: 'Énoncé', exact: true }).fill('Comment transmettre un avis au quartier ?')
      assert.match(await print.textContent(), /Comment transmettre un avis au quartier/)
      await button(question, 'Confirmer le corrigé').click()
      const binaryQuestion = panel.locator('.tcf-question-editor').nth(1)
      await binaryQuestion.getByRole('textbox', { name: 'Choix B', exact: true }).fill('')
      assert.match(await print.textContent(), /Complétez la question ou le support avant d’imprimer/)
      await button(page, 'Annuler').click()
      assert.match(await print.textContent(), /Comment transmettre un avis au quartier/)
    }
    if (grammarCoFormat) {
      const statements = panel.getByRole('region', { name: 'Affirmations vrai ou faux' })
      assert.equal(await panel.locator('.tcf-question-editor').count(), 3)
      const first = statements.getByRole('group', { name: 'Affirmation 1', exact: true })
      await first.getByRole('textbox', { name: 'Énoncé', exact: true }).fill('Le groupe voyage vendredi.')
      await first.getByRole('textbox', { name: 'Justification', exact: true }).fill('Le message indique le vendredi.')
      await button(first, 'Réponse').click()
      await first.getByRole('option', { name: 'Vrai', exact: true }).click()
      assert.match(await print.textContent(), /Le groupe voyage vendredi/)
      assert.match(await print.textContent(), /Le message indique le vendredi/)
      const presentation = button(panel, 'Présentation')
      await presentation.click()
      await panel.getByRole('option', { name: 'Questions', exact: true }).click()
      assert.equal(await statements.count(), 0)
      assert.equal(await instruction.inputValue(), 'Consigne Société personnalisée')
      await presentation.click()
      await panel.getByRole('option', { name: 'Vrai ou faux', exact: true }).click()
      assert.match(await print.textContent(), /Le groupe voyage vendredi/)
    }
    await button(page, 'Enregistrer').click()
    const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
    await save.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignant Témoin')
    await button(save, 'Mettre à jour').click()
    await save.waitFor({ state: 'detached' })
    assert.equal(saved.pages[0].exerciseType, expected)
    assert.equal(saved.pages[0].tcfExercise.id, expected)
    if (grammarCoFormat) assert.equal(saved.pages[0].societeCoStatements[0].text, 'Le groupe voyage vendredi.')
    const edited = await print.textContent()
    await page.reload()
    await print.locator('.worksheet-sheet').first().waitFor({ state: 'attached' })
    assert.equal(await print.textContent(), edited)
    await page.close()
  }
  const archive = await context.newPage()
  await archive.addInitScript(() => history.replaceState({ ...history.state, clairfleFiche: {
    id: 'archive', name: 'Ancienne fiche de Société', recipe: {
      version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
      libreMode: false, libreSnapshot: null, printCorrections: false,
      pages: [{ domain: 'société', topic: 'societe-suisse', exerciseType: 'societe-suisse-ex-devoirs',
        difficulty: 'moyen', count: 1, columns: 1,
        libreItems: [{ layout: 'text', prompt: 'Énoncé d’origine de la fiche archivée.', answer: 'Réponse archivée' }],
      }],
    },
  } }, ''))
  await archive.goto('/generateur')
  const archiveText = archive.locator('.print-only-sheets')
  await archiveText.getByText('Énoncé d’origine de la fiche archivée.', { exact: true }).waitFor({ state: 'attached' })
  await button(archive, 'Mode libre').click()
  await archive.locator('#activity-editor .generic-libre-editor').getByRole('textbox', { name: 'Énoncé', exact: true })
    .fill('Énoncé modifié de la fiche archivée.')
  assert.match(await archiveText.textContent(), /Énoncé modifié de la fiche archivée/)
  console.log('Société suisse : impression après édition, ancienne recette, CE, CO, vrai ou faux, PE et PO vérifiés.')
} finally {
  await browser.close()
}
