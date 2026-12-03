import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const baseURL = 'http://127.0.0.1:5192'
const server = await createServer({
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__composition') },
  server: { host: '127.0.0.1', port: 5192, strictPort: true, hmr: false, watch: null },
})
let browser
try {
  await server.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  for (const diploma of ['afp', 'cfc']) {
    const context = await browser.newContext({ baseURL, viewport: diploma === 'afp' ? { width: 390, height: 844 } : { width: 1440, height: 1000 } })
    await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
    await context.addInitScript((diploma) => {
      localStorage.setItem('clairfle-fiche-sync', 'test-composition')
      if (location.pathname !== '/generateur') return
      const multi = new URLSearchParams(location.search).has('multi')
      history.replaceState({ ...history.state, clairfleFiche: { id: 'composition-logistique', name: 'Évaluation logistique',
        recipe: { version: 1, seed: 42, institutional: {}, evalMode: true, pointsPerQuestion: 2,
          libreMode: false, libreSnapshot: null, printCorrections: true, sheetFormat: 'a4-portrait',
          pages: [{ domain: 'logistique-eva', topic: `log-${diploma}-theme-300`, exerciseType: `log-${diploma}-306-verification`,
            count: 3, columns: 1, difficulty: 'moyen', logistiqueSelection: { modules: multi ? ['306', '308'] : ['306'] } }],
        },
      } }, '')
    }, diploma)
    let saved
    await context.route('**/__composition/fiches', async (route) => {
      if (route.request().method() === 'POST') {
        saved = { ...route.request().postDataJSON(), id: 'composition-saved', domains: ['logistique-eva'],
          createdAt: '2026-12-03T08:00:00Z', updatedAt: '2026-12-03T08:00:00Z' }
        await route.fulfill({ json: { fiche: saved } })
      } else await route.fulfill({ json: { fiches: saved ? [saved] : [] } })
    })
    const page = await context.newPage()
    page.setDefaultTimeout(15000)
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/generateur')
    const libre = page.getByRole('button', { name: 'Mode libre', exact: true })
    await libre.click({ timeout: 90000 })
    const editor = page.getByRole('region', { name: 'Composition de l’évaluation' })
    const bank = page.getByRole('dialog', { name: 'Choisir mes questions' })
    const rows = editor.getByRole('list', { name: 'Questions', exact: true }).locator('.logistique-composition-row')
    const trigger = editor.getByRole('button', { name: 'Choisir mes questions' })
    const prompts = () => rows.locator('.logistique-composition-prompt').allTextContents()
    const selectable = () => bank.locator('input[type=checkbox]:enabled:not(:checked)')
    const apply = (count) => bank.getByRole('button', { name: `Appliquer la sélection (${count})`, exact: true }).click()
    const original = await prompts()
    assert.equal(original.length, 3)
    await trigger.click()
    const search = bank.getByRole('searchbox')
    assert(await search.evaluate((input) => input === document.activeElement))
    assert((await selectable().count()) > 20)
    assert.equal(await bank.locator('input[type=checkbox]:checked').count(), 3)
    if (diploma === 'afp') {
      assert((await bank.boundingBox()).width <= 390)
      await search.fill('xyz introuvable')
      await bank.getByText('Aucun résultat. Modifiez la recherche ou le filtre.').waitFor()
      await page.keyboard.press('Escape')
      await bank.waitFor({ state: 'hidden' })
      assert(await trigger.evaluate((button) => button === document.activeElement))
      await trigger.click()
      assert.equal(await search.inputValue(), 'xyz introuvable')
      await search.clear()
    }
    const first = selectable().first().locator('..').locator('..')
    await first.getByRole('button', { name: 'Voir le corrigé' }).click()
    assert(await first.locator('.logistique-picker-correction').isVisible())
    await selectable().first().check()
    await selectable().first().check()
    await apply(2)
    const chosen = await prompts()
    assert.notEqual(chosen[0], original[0])
    assert.notEqual(chosen[1], original[1])
    assert.equal(chosen[2], original[2])
    await page.getByRole('button', { name: 'Annuler', exact: true }).click()
    assert.deepEqual(await prompts(), original)
    await page.getByRole('button', { name: 'Rétablir', exact: true }).click()
    assert.deepEqual(await prompts(), chosen)
    await rows.nth(0).getByRole('button', { name: 'Remplacer la question 1' }).click()
    await selectable().first().check()
    await apply(1)
    const twice = await prompts()
    assert.notEqual(twice[0], chosen[0])
    assert.equal(twice[1], chosen[1])
    assert.equal(await rows.nth(0).getByRole('button', { name: 'Verrou de la question 1' }).getAttribute('aria-pressed'), 'false')
    await rows.nth(2).getByText('Autres actions').click()
    await rows.nth(2).getByRole('button', { name: 'Supprimer la question 3' }).click()
    await editor.getByText(/2 questions sur 3/).waitFor()
    await editor.getByRole('button', { name: 'Tirer les places libres' }).click()
    assert.deepEqual((await prompts()).slice(0, 2), twice.slice(0, 2))
    await editor.getByText('Tirer au barème', { exact: true }).click()
    const maximum = editor.getByLabel('Maximum de points')
    const draw = editor.getByRole('button', { name: 'Tirer jusqu’au maximum' })
    await maximum.fill('3')
    await draw.click()
    await editor.getByText(/Les questions protégées dépassent/).waitFor()
    await maximum.fill('9')
    await draw.click()
    await editor.getByText(/Tirage terminé · (8 points sur 9 points|9 points)/).waitFor()
    assert.deepEqual((await prompts()).slice(0, 2), twice.slice(0, 2))
    const drawnCount = (await prompts()).length
    await editor.getByText(new RegExp(`${drawnCount} questions sur ${drawnCount} · (8|9) points`)).waitFor()

    if (diploma === 'cfc') {
      const panel = page.locator('#activity-editor')
      await panel.getByText('Mise en page de la fiche', { exact: true }).click()
      await panel.getByRole('radio', { name: /Paysage — double A5/ }).click()
      const halves = panel.getByRole('group', { name: 'Demi-feuille à modifier' })
      await halves.getByRole('button', { name: 'Droite' }).click()
      const right = await prompts()
      await editor.getByRole('button', { name: 'Remplacer la question 1' }).click()
      await selectable().first().check()
      await apply(1)
      assert.notEqual((await prompts())[0], right[0])
      await halves.getByRole('button', { name: 'Gauche' }).click()
      assert.equal((await prompts())[0], right[0])
      await page.emulateMedia({ media: 'print' })
      assert((await page.pdf({ preferCSSPageSize: true })).subarray(0, 4).equals(Buffer.from('%PDF')))
      await page.emulateMedia({ media: 'screen' })
      await page.getByRole('button', { name: 'Enregistrer', exact: true }).click()
      const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
      await save.getByLabel('Enregistré par').fill('Formateur de test')
      await save.getByRole('button', { name: 'Enregistrer une nouvelle fiche', exact: true }).click()
      await save.waitFor({ state: 'hidden' })
      const savedPage = saved.recipe.pages[0]
      assert.notEqual(savedPage.libreItems[0].libreId, savedPage.a5RightLibre.items[0].libreId)
      const rightPrompt = savedPage.a5RightLibre.items[0].prompt
      await page.goto('/fiches')
      await page.getByRole('button', { name: 'Ouvrir', exact: true }).click().catch(async (error) => {
        throw new Error(`${error.message}\n${(await page.locator('main').innerText()).slice(0, 1400)}`)
      })
      await page.waitForURL('**/generateur')
      await halves.getByRole('button', { name: 'Droite' }).click()
      assert.equal((await prompts())[0], rightPrompt)
      await page.goto('/generateur?multi=1')
      await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
      await trigger.click()
      assert.equal(await bank.getByLabel('Module de la banque').inputValue(), '')
      for (const code of ['306', '308']) {
        assert(await bank.locator('.logistique-picker-results small').getByText(new RegExp(`Module ${code}`)).count() > 0)
      }
    }
    assert.deepEqual(errors, [])
    await context.close()
  }
  console.log('Banque AFP/CFC à quota rempli, sélection multiple, filtre mobile, tirage au barème et édition indépendante en A5 vérifiés.')
} finally {
  await browser?.close()
  await server.close()
}
