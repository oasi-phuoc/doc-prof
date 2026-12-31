import assert from 'node:assert/strict'
import { chromium } from 'playwright'

// Launch Vite with VITE_FIGARO_PILOT=true for this opt-in integration suite.
const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(240000)
  const source = { domain:'algèbre',topic:'comparaison',exerciseType:'nombres-comparer',
    difficulty:'facile',count:6,columns:2 }
  const recipe = { version:1,pages:[source, source],seed:13,evalMode:false,pointsPerQuestion:1,
    institutional:{},libreMode:true,libreSnapshot:null }
  await context.addInitScript(data => {
    if (location.pathname === '/generateur') history.replaceState({ clairfleFiche: data }, '', location.href)
  }, { id:null, name:'Comparaisons au tableau', recipe })
  const click = name => page.getByRole('button', { name, exact:true }).first().click()
  await page.goto(base + '/generateur', { waitUntil:'domcontentloaded' })
  await click('Jouer cette fiche')
  await page.waitForURL(base + '/interactif/figaro')
  await page.getByRole('heading',{ name:'Comparaisons au tableau' }).waitFor()
  assert.equal(await page.evaluate(() => history.state?.clairfleFiche ?? null),null)
  await page.getByText('12 questions · Sans chrono').waitFor()
  await page.getByText('Voir les questions').click()
  const questions = await page.locator('ol li').allTextContents()
  assert.equal(questions.length,12)
  await click('Organiser les questions')
  await click('Tout retirer')
  assert.equal(await page.getByRole('button',{name:'Appliquer à la copie'}).isDisabled(),true)
  await click('Tout sélectionner')
  await click('Descendre le bloc 1')
  await page.getByLabel('Garder le bloc 3',{exact:true}).uncheck()
  await page.getByText('11 sur 12',{exact:false}).waitFor()
  await click('Appliquer à la copie')
  await page.getByText('11 questions · Sans chrono').waitFor()
  await page.getByText('Voir les questions').click()
  assert.deepEqual(await page.locator('ol li').allTextContents(),[questions[1],questions[0],...questions.slice(3)])
  await click('Annuler la modification')
  assert.deepEqual(await page.locator('ol li').allTextContents(),questions)
  await page.locator('ol li button').nth(6).click()
  await page.locator('ol li').nth(6).getByText(/Page 2 · Bloc 1 · Élément 1/).waitFor({ timeout:5000 })
  await click('Modifier cette question')
  await page.getByLabel('Question',{exact:true}).fill('Sur la copie, compare les valeurs.')
  await click('Valider la modification')
  await page.getByText('Voir les questions').click()
  assert.equal(await page.locator('ol li').nth(6).innerText(),'Sur la copie, compare les valeurs.')
  await click('Annuler la modification')
  assert.deepEqual(await page.locator('ol li').allTextContents(),questions)
  await page.getByRole('button', { name:/^Nouveau tirage/ }).click()
  await page.getByText('Aperçu du nouveau tirage').waitFor()
  assert.notDeepEqual(await page.locator('ol li').allTextContents(),questions)
  await click('Annuler')
  await page.getByText('Voir les questions').click()
  assert.deepEqual(await page.locator('ol li').allTextContents(),questions)
  await click('Mélanger l’ordre')
  await page.getByText('Aperçu du nouvel ordre').waitFor()
  const reordered = await page.locator('ol li').allTextContents()
  assert.deepEqual([...reordered].sort(),[...questions].sort())
  assert.notDeepEqual(reordered,questions)
  await click('Utiliser cet ordre')
  await click('Lancer le quiz')
  assert.equal(await page.locator('.fg-turn h2').innerText(),reordered[0])
  await click('Quitter l’essai')
  await click('Retour à la fiche')
  await page.waitForURL(base + '/generateur')
  await page.getByRole('button',{ name:'Jouer cette fiche',exact:true }).waitFor()
  assert.equal(await page.evaluate(() => history.state.clairfleFiche.recipe.seed),13)
  assert.equal(await page.evaluate(() => history.state.clairfleFiche.recipe.pages.length),2)
  assert.equal(await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('clairfle.figaro.')).length),0)
  assert.deepEqual(errors,[])
  console.log('Fiche courante, copie du tirage et retour sans reprise stockée vérifiés.')
} finally {
  await browser.close()
}
