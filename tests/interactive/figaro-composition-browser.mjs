import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5221'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width:390, height:844 } })
  await context.addCookies([{ name:'clairfle-fiche-access', value:'admin', url:base }])
  await context.addInitScript(() => localStorage.setItem('clairfle-fiche-sync','figaro-test-local'))
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(240000)
  const source = { domain:'algèbre',topic:'comparaison',exerciseType:'nombres-comparer',
    difficulty:'facile',count:6,columns:2 }
  const recipe = { version:1,pages:[source],seed:13,evalMode:false,pointsPerQuestion:1,
    institutional:{},libreMode:false,libreSnapshot:null }
  const sheet = { id:'local',name:'Mes comparaisons',domains:['algèbre'],createdAt:'v1',updatedAt:'v1',recipe }
  const history = []
  await page.route('**/fiches', route => {
    history.push(route.request().method())
    return route.fulfill({json:{fiches:[sheet]}})
  })
  const click = name => page.getByRole('button',{ name:new RegExp('^'+name) }).first().click()
  const exact = name => page.getByRole('button',{ name,exact:true }).click()
  const saved = () => page.evaluate(() => Object.entries(localStorage).filter(([k]) =>
    k.startsWith('clairfle.figaro.composition.v1.')).map(([,v])=>v).join(''))
  await page.goto(base+'/interactif/figaro',{waitUntil:'domcontentloaded'})
  await click('Utiliser une fiche')
  await click(sheet.name)
  await click('Ajouter un thème ou module')
  await click('Tout retirer')
  await page.getByText('Les salutations',{exact:true}).click()
  await click('Préparer le jeu')
  await click('Ajouter cette sélection')
  await page.getByRole('button',{name:/Ajouter une question/}).click()
  await page.getByLabel('Question',{exact:true}).fill('Dans quel canton est Sion ?')
  await click('Retirer le dernier choix')
  await click('Retirer le dernier choix')
  await page.getByLabel('Réponse 1').check()
  await page.getByLabel('Proposition 1').fill('Valais')
  await page.getByLabel('Proposition 2').fill('Vaud')
  await exact('Ajouter')
  await page.getByText('Voir les questions').click()
  const prompts = await page.locator('.fg-review ol li').allTextContents()
  assert.ok(prompts.length > 7)
  assert.equal(prompts.at(-1),'Dans quel canton est Sion ?')
  await page.getByText('Enregistrer le jeu sur cet appareil').click()
  await page.getByLabel('Titre du jeu').fill('Révision du mardi')
  await click('Enregistrer une version')
  await page.getByText('Version enregistrée',{exact:false}).waitFor()
  const raw = await saved()
  assert.ok(raw.includes(prompts.at(-1)))
  assert.ok(!raw.includes(sheet.name))
  for (const prompt of prompts.slice(0,-1)) assert.ok(!raw.includes(prompt))
  await exact('Retour')
  await click('Créer un jeu')
  await click('Révision du mardi')
  await page.getByText('Voir les questions').click()
  assert.deepEqual(await page.locator('.fg-review ol li').allTextContents(),prompts)
  assert.equal(await page.getByText('Sur les téléphones ou en défi local').count(),0)
  await click('En solo')
  await click('Lancer le quiz')
  await page.locator('.fg-turn .fg-choices button').first().click()
  await click('Question suivante')
  await click('Pause')
  await click('Retour à l’accueil')
  await click('Reprendre la dernière partie')
  await exact('Reprendre')
  assert.equal(await page.locator('.fg-turn h2').innerText(),prompts[1])
  await click('Pause')
  await click('Retour à l’accueil')
  sheet.updatedAt = 'v2'
  await click('Reprendre la dernière partie')
  await page.getByRole('alert').waitFor()
  assert.equal(await page.getByText(prompts[1],{exact:true}).count(),0)
  await click('Retour à l’accueil')
  await click('Créer un jeu')
  page.once('dialog', dialogue => dialogue.accept())
  await click('Supprimer Révision du mardi')
  assert.equal(await saved(),'')
  await click('Retour')
  assert.equal(await page.getByRole('button',{name:/Reprendre la dernière partie/}).count(),0)
  assert.ok(history.length >= 5 && history.every(method => method === 'GET'))
  assert.deepEqual(errors,[])
  console.log('Jeu composé · trois sources, version nommée, reprise, refus après modification et suppression vérifiés.')
} finally {
  await browser.close()
}
