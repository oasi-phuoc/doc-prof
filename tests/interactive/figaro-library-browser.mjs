import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const url = base + '/interactif/figaro'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await context.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'figaro-test-local'))
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(240000)
  const source = { domain:'algèbre',topic:'comparaison',exerciseType:'nombres-comparer',
    difficulty:'facile',count:6,columns:2 }
  const recipe = { version:1,pages:[source, source],seed:13,evalMode:false,pointsPerQuestion:1,
    institutional:{},libreMode:false,libreSnapshot:null }
  const sheet = { id:'local',name:'Mes comparaisons',domains:['algèbre'],createdAt:'v1',updatedAt:'v1',recipe }
  let calls = 0
  let disconnected = false
  let empty = false
  const history = []
  await page.route('**/fiches', route => {
    if (route.request().isNavigationRequest()) return route.continue()
    if (disconnected) return route.abort('internetdisconnected')
    history.push(route.request().method())
    calls++
    return route.fulfill({ json:{ fiches:empty ? [] : [
      sheet, { ...sheet, id:'forbidden',name:'Interdit',domains:['domain-absent'] },
    ] } })
  })
  const click = name => page.getByRole('button', { name:new RegExp('^'+name) }).first().click()
  await page.goto(url, { waitUntil:'domcontentloaded' })
  await click('Utiliser une fiche')
  const filter = page.getByLabel('Matière et niveau de la fiche')
  await filter.selectOption('algèbre')
  assert.deepEqual(await filter.locator('option').allTextContents(),['Toutes les matières','Algèbre'])
  await page.getByRole('searchbox').fill('inconnue')
  await page.getByText('Aucun résultat').waitFor()
  await click('Retirer les filtres')
  assert.equal(await filter.inputValue(),'')
  assert.equal(await page.getByRole('searchbox').inputValue(),'')
  await page.getByRole('searchbox').fill('mes comparaisons')
  await click(sheet.name)
  assert.equal(calls,1)
  await page.getByText('12 questions · Sans chrono').waitFor()
  await page.getByText('Voir les questions').click()
  const prompts = await page.locator('ol li').allTextContents()
  assert.equal(prompts.length,12)
  await click('Ajouter un thème ou module')
  assert.doesNotMatch(await page.getByLabel('Matière et niveau').innerText(),/Logistique PQ/)
  await click('Tout retirer')
  await page.getByText('Les salutations', { exact:true }).click()
  await click('Préparer le jeu')
  await page.getByText('Aperçu du jeu composé').waitFor()
  const combined = await page.locator('ol li').allTextContents()
  assert.deepEqual(combined.slice(0,12),prompts)
  assert.ok(combined.length > 12)
  await click('Ajouter cette sélection')
  await page.getByText('Sources conservées dans cet onglet').waitFor()
  assert.equal(await page.getByText('Sur les téléphones ou en défi local').count(),0)
  assert.equal(calls,2)
  await click('En solo')
  await click('Lancer le quiz')
  assert.equal(await page.locator('.fg-turn h2').innerText(),prompts[0])
  assert.equal(calls,3)
  await click('Pause')
  disconnected = true
  await context.setOffline(true)
  await click('Reprendre')
  await page.getByText('Connexion interrompue').waitFor()
  assert.equal(await page.locator('.fg-turn').isVisible(),false)
  assert.equal(await page.getByRole('button',{ name:'Reprendre' }).count(),0)
  disconnected = false
  await context.setOffline(false)
  await click('Réessayer')
  await page.locator('.fg-turn h2').waitFor()
  assert.equal(await page.locator('.fg-turn h2').innerText(),prompts[0])
  assert.equal(calls,4)
  await click('Pause')
  sheet.updatedAt = 'v2'
  await click('Reprendre')
  await page.getByText(/La fiche a changé/).waitFor()
  assert.equal(calls,5)
  sheet.recipe = { ...recipe, pages:Array.from({ length:18 },()=>source) }
  await click('Mes fiches')
  await click(sheet.name)
  await page.getByText('108 questions · Sans chrono').waitFor()
  await click('En classe')
  await page.getByText('Voir les questions').click()
  const all = await page.locator('ol li').allTextContents()
  assert.equal(all.length,108)
  assert.equal(await page.getByText('Du numéro 1 au numéro 54').count(),1)
  assert.equal(await page.getByText('Du numéro 55 au numéro 108').count(),1)
  await click('Manche 2')
  await page.getByText('Manche 2 sur 2').waitFor()
  await page.getByText('Seuls les QCM du programme', { exact:false }).waitFor()
  assert.equal(await page.getByLabel('Clé enseignant').count(),0)
  await click('Retour au tableau')
  assert.deepEqual(await page.locator('ol li').allTextContents(),all)
  // Direct handoff from the saved list must preserve the exact first draw
  // and return to the search. Stale rows never start a replacement game.
  sheet.recipe = recipe
  sheet.readOnly = true
  await page.goto(base+'/fiches',{ waitUntil:'domcontentloaded' })
  const search = page.getByRole('searchbox')
  await search.fill('mes comparaisons')
  await page.getByText('Partagée en lecture').waitFor()
  await click('Jouer cette fiche')
  await page.waitForURL(url)
  await page.getByText('12 questions · Sans chrono').waitFor()
  await page.getByText('Voir les questions').click()
  assert.deepEqual(await page.locator('ol li').allTextContents(),prompts)
  assert.equal(await page.evaluate(() => JSON.stringify(window.history.state).includes('comparaisons')),false)
  await click('Retour à la bibliothèque')
  await page.waitForURL(base+'/fiches')
  await page.getByText('Partagée en lecture').waitFor()
  assert.equal(await search.inputValue(),'mes comparaisons')
  sheet.updatedAt = 'v3'
  await click('Jouer cette fiche')
  await page.getByText('Impossible d’ouvrir cette copie.',{exact:false}).waitFor()
  assert.equal(page.url(),base+'/fiches')
  empty = true
  await page.goto(url,{ waitUntil:'domcontentloaded' })
  await click('Utiliser une fiche')
  await page.getByText('Aucune fiche disponible pour ces matières.').waitFor()
  await click('Créer un jeu')
  await page.getByRole('heading',{ name:'Créer un jeu' }).waitFor()
  empty = false
  await click('Retour')
  await click('Utiliser une fiche')
  await click(sheet.name)
  await page.getByText('12 questions · Sans chrono').waitFor()
  await page.getByRole('button',{name:'Retour',exact:true}).click()
  assert.equal(await page.getByText(sheet.name,{exact:false}).count(),0)
  sheet.updatedAt = 'v4'
  await click('Reprendre la préparation')
  await page.getByText(/La fiche a changé/).waitFor()
  await click('Mes fiches')
  await click(sheet.name)
  await page.getByText('12 questions · Sans chrono').waitFor()
  await click('En solo')
  await page.evaluate(() => {
    const write = Storage.prototype.setItem
    Storage.prototype.setItem = function (key, value) {
      if (key.startsWith('clairfle.figaro.v1.')) throw new DOMException('Plein','QuotaExceededError')
      write.call(this, key, value)
    }
  })
  await click('Lancer le quiz')
  await page.getByText('Stockage indisponible.',{ exact:false }).waitFor()
  await page.getByText('Cette partie sera perdue si tu fermes la page.',{ exact:false }).waitFor()
  assert.equal(await page.locator('.fg-turn').count(), 0)
  await page.getByRole('button', {name:'Retour', exact:true}).click()
  await page.getByText('12 questions · Sans chrono').waitFor()
  await click('Lancer le quiz')
  await click('Continuer ici')
  await page.locator('.fg-turn .fg-choices button').first().click()
  await click('Pause')
  await page.getByText('Cette séance reste ouverte dans cet onglet.',{ exact:false }).waitFor()
  await click('Reprendre')
  await page.locator('.fg-turn h2').waitFor()
  assert.equal(await page.evaluate(() => Object.keys(localStorage).some(k => k.startsWith('clairfle.figaro.v1.'))),false)
  await page.reload({waitUntil:'domcontentloaded'})
  await page.getByRole('heading',{name:'Jouer en classe'}).waitFor()
  assert.equal(await page.getByRole('button',{name:/^Reprendre/}).count(),0)
  assert.ok(history.every(method => method === 'GET'))
  assert.deepEqual(errors,[])
  console.log('Bibliothèque simulée, conservation du tirage, lecture seule et contrôle de révision vérifiés.')
} finally {
  await browser.close()
}
