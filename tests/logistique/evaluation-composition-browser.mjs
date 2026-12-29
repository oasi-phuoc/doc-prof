import assert from 'node:assert/strict'
import { timingSafeEqual } from 'node:crypto'
import { readFile, readdir } from 'node:fs/promises'
import { DatabaseSync } from 'node:sqlite'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const formatsOnly = process.argv.includes('--formats')
const baseURL = 'http://127.0.0.1:5192'
const server = await createServer({
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__composition') },
  server: { host: '127.0.0.1', port: 5192, strictPort: true, hmr: false, watch: null },
})
const migrations = new URL('../../api/fiches/migrations/', import.meta.url)
const db = new DatabaseSync(':memory:')
const cryptoDescriptor = Object.getOwnPropertyDescriptor(crypto.subtle, 'timingSafeEqual')
const code = 'fixture-synchronisation-logistique'
const env = {
  ACCESS_LOG: code,
  ACCESS_DOMAINS_LOG: 'logistique-eva',
  ACCESS_LOG_RATE_LIMIT: { async limit() { return { success: true } } },
  DB: {
    prepare(sql) {
      const statement = db.prepare(sql)
      let values = []
      return {
        bind(...params) { values = params; return this },
        async all() { return { results: statement.all(...values) } },
        async first() { return statement.get(...values) ?? null },
        async run() { return statement.run(...values) },
      }
    },
  },
}
let browser
try {
  Object.defineProperty(crypto.subtle, 'timingSafeEqual', { value: timingSafeEqual, configurable: true })
  for (const file of (await readdir(migrations)).filter((name) => name.endsWith('.sql')).sort()) {
    db.exec(await readFile(new URL(file, migrations), 'utf8'))
  }
  const { default: worker } = await server.ssrLoadModule('/api/fiches/src/index.ts')
  await server.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })

  async function login(context) {
    await context.route('**/__composition/**', async (route) => {
      const request = route.request()
      const url = new URL(request.url())
      url.pathname = url.pathname.replace(/^\/__composition/, '')
      const response = await worker.fetch(new Request(url, {
        method: request.method(), headers: await request.allHeaders(), body: request.postDataBuffer(),
      }), env)
      await route.fulfill({ status: response.status, headers: Object.fromEntries(response.headers), body: await response.text() })
    })
    const page = await context.newPage()
    page.setDefaultTimeout(30000)
    await page.goto('/acces')
    await page.getByRole('button', { name: 'Admin LOG', exact: true }).click({ timeout: 90000 })
    await page.getByLabel('Mot de passe', { exact: true }).fill(code)
    await page.getByRole('button', { name: 'Continuer vers les fiches' }).click()
    await page.waitForURL('**/generateur')
    return page
  }

  async function openSaved(page) {
    await page.goto('/fiches')
    await page.getByRole('button', { name: 'Ouvrir', exact: true }).click().catch(async (error) => {
      throw new Error(`${error.message}\n${(await page.locator('main').innerText()).slice(0, 1400)}`)
    })
    await page.waitForURL('**/generateur')
  }

  async function saveWorksheet(page, method, label) {
    await page.getByRole('button', { name: 'Enregistrer', exact: true }).click()
    const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
    await save.getByLabel('Enregistré par').fill('Formateur de test')
    const result = page.waitForResponse((response) =>
      new URL(response.url()).pathname.startsWith('/__composition/fiches') && response.request().method() === method)
    await save.getByRole('button', { name: label, exact: true }).click()
    const response = await result
    const body = await response.json()
    assert.equal(response.status(), method === 'POST' ? 201 : 200, body.error)
    await save.waitFor({ state: 'hidden' })
    return body.fiche
  }

  for (const diploma of ['afp', 'cfc']) {
    const context = await browser.newContext({ baseURL, viewport: diploma === 'afp' ? { width: 390, height: 844 } : { width: 1440, height: 1000 } })
    await context.addInitScript((diploma) => {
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
    const page = await login(context)
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    await page.goto('/generateur')
    const editor = page.getByRole('region', { name: 'Composition de l’évaluation' })
    const bank = page.getByRole('dialog', { name: 'Choisir mes questions' })
    const content = () => page.getByRole('tab', { name: 'Contenu', exact: true }).click({ timeout: 180000 })
    await content()
    await editor.waitFor({ timeout: 90000 })
    const rows = editor.getByRole('list', { name: 'Questions', exact: true }).locator('.logistique-composition-row')
    async function checkFormatsAndGroups() {
      if (await bank.isVisible()) await page.keyboard.press('Escape')
      await editor.getByRole('button', { name: 'Format de la question 1', exact: true }).click()
      const formats = editor.getByRole('group', { name: 'Formats de la question 1' })
      const qcm = formats.getByRole('button', { name: 'QCM texte' })
      await (await qcm.isDisabled() ? formats.getByRole('button', { name: 'Énumération' }) : qcm).click()
      await formats.getByText(/^Corrigé · /).waitFor()
      await formats.getByRole('button', { name: /Appliquer le format|Remplacer par cette question/ }).click()
      await formats.waitFor({ state: 'hidden' })
      await page.getByRole('tab', { name: 'Exercice', exact: true }).click()
      await page.getByText('Composer par thème', { exact: true }).click({ timeout: 90000 })
      const groups = page.getByRole('list', { name: 'Groupes de questions par thème' })
      await groups.getByRole('checkbox', { name: /^300 / }).check()
      await groups.getByRole('checkbox', { name: /^400 / }).check()
      page.once('dialog', dialog => dialog.accept())
      await page.getByRole('button', { name: 'Appliquer les groupes' }).click()
      await page.getByRole('list', { name: 'Modules retenus' }).getByRole('spinbutton').nth(5).waitFor()
      await content()
      const groupLabels = await rows.locator('.logistique-composition-question small').allTextContents()
      assert.deepEqual(groupLabels.map(label => label.match(/Module (\d)/)?.[1]), ['3', '3', '3', '4', '4', '4'])
    }
    if (formatsOnly) {
      await checkFormatsAndGroups()
      assert.deepEqual(errors, [])
      await context.close()
      continue
    }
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
    await maximum.press('Enter')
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
      await rows.nth(1).getByRole('button', { name: 'Verrou de la question 2' }).click()
      await page.emulateMedia({ media: 'print' })
      assert((await page.pdf({ preferCSSPageSize: true })).subarray(0, 4).equals(Buffer.from('%PDF')))
      await page.emulateMedia({ media: 'screen' })
      const saved = await saveWorksheet(page, 'POST', 'Enregistrer une nouvelle fiche')
      const savedPage = saved.recipe.pages[0]
      assert.notEqual(savedPage.libreItems[0].libreId, savedPage.a5RightLibre.items[0].libreId)
      assert.equal(savedPage.libreItems[0].logistiqueManual, true)
      assert.equal(savedPage.libreItems[1].libreLocked, true)
      const rightPrompt = savedPage.a5RightLibre.items[0].prompt
      await openSaved(page)
      await halves.getByRole('button', { name: 'Droite' }).click()
      assert.equal((await prompts())[0], rightPrompt)
      for (let number = (await prompts()).length; number > 0; number--) {
        await rows.nth(number - 1).getByText('Autres actions', { exact: true }).click()
        await rows.nth(number - 1).getByRole('button', { name: `Supprimer la question ${number}` }).click()
      }
      await editor.getByText(new RegExp(`0 questions sur ${drawnCount}`)).waitFor()
      const updated = await saveWorksheet(page, 'PUT', 'Mettre à jour')
      assert.equal(updated.id, saved.id)
      assert.deepEqual(updated.recipe.pages[0].libreItems, savedPage.libreItems)
      assert.deepEqual(updated.recipe.pages[0].a5RightLibre.items, [])

      const otherSession = await browser.newContext({ baseURL, viewport: { width: 1440, height: 1000 } })
      const reopened = await login(otherSession)
      await openSaved(reopened)
      const reopenedHalves = reopened.getByRole('group', { name: 'Demi-feuille à modifier' })
      assert.equal(await reopened.locator('.logistique-composition-prompt').first().innerText(), right[0])
      await reopenedHalves.getByRole('button', { name: 'Droite' }).click()
      await reopened.getByText(new RegExp(`0 questions sur ${drawnCount}`)).waitFor()
      await otherSession.close()

      await page.goto('/generateur?multi=1')
      await content()
      await trigger.click()
      assert.equal(await bank.getByLabel('Module de la banque').inputValue(), '')
      for (const code of ['306', '308']) {
        assert(await bank.locator('.logistique-picker-results small').getByText(new RegExp(`Module ${code}`)).count() > 0)
      }
    }
    await checkFormatsAndGroups()
    assert.deepEqual(errors, [])
    await context.close()
  }
  console.log(formatsOnly ? 'Formats et groupes de questions AFP et CFC vérifiés dans le générateur.'
    : 'Banque AFP/CFC, tirage au barème, PDF et réouverture A5 après création et mise à jour par le Worker Fiches vérifiés.')
} finally {
  await browser?.close()
  await server.close()
  db.close()
  if (cryptoDescriptor) Object.defineProperty(crypto.subtle, 'timingSafeEqual', cryptoDescriptor)
  else delete crypto.subtle.timingSafeEqual
}
