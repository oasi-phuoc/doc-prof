import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium', args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const page = await context.newPage()
  page.setDefaultTimeout(240000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const click = name => page.getByRole('button', { name:new RegExp('^'+name) }).first().click()
  const profile = () => page.evaluate(() => JSON.parse(localStorage.getItem('clairfle-logistique-session')))
  const fixture = 'cfl_' + '1'.repeat(64)
  await page.route('**/auth/logistique', route => route.fulfill({json:{
    account:'log', token:fixture, expiresAt: Date.now()+3600000, domains:['logistique-eva','logistique-pq'],
  }}))
  const login = async () => {
    await page.goto(base+'/acces?reconnexion=logistique&retour=figaro', { waitUntil:'domcontentloaded' })
    await page.getByLabel('Mot de passe',{ exact:true }).fill('test-local')
    await click('Continuer vers Figaro')
    await page.getByRole('heading',{name:'Jouer en classe'}).waitFor()
    return (await profile()).gameProfile
  }
  await page.goto(base+'/', { waitUntil:'domcontentloaded' })
  await page.getByRole('link',{name:'Jouer en classe',exact:true}).click()
  await page.waitForURL(base+'/acces?reconnexion=login&retour=figaro')
  await page.getByRole('button',{name:'Continuer vers Figaro',exact:true}).waitFor()
  const first = await login()
  assert.match(first,/^[0-9a-f]{32}$/)
  await click('Par thème')
  await page.getByLabel('Matière et niveau').waitFor()
  const subjects = await page.getByLabel('Matière et niveau').locator('option').allTextContents()
  assert.deepEqual(subjects,['Logistique EVA','Logistique PQ'])
  await page.getByLabel('Matière et niveau').selectOption('logistique-pq')
  await page.getByLabel('Ajouter un cas d’entraînement',{ exact:false }).check()
  await click('Préparer le jeu')
  await click('Lancer le quiz')
  await page.getByText('Question 1 sur 3').waitFor()
  await click('Pause')
  await click('Retour à l’accueil')
  await page.getByRole('button',{name:'Reprendre la dernière partie'}).waitFor()
  const raw = await page.evaluate(() => Object.entries(localStorage).filter(([k]) => k.startsWith('clairfle.figaro.')))
  assert.equal(raw.length,1)
  assert.ok(!JSON.stringify(raw).includes(fixture))
  const second = await login()
  assert.notEqual(first,second)
  assert.equal(await page.getByRole('button',{name:'Reprendre la dernière partie'}).count(),0)
  console.log('Deux sessions Logistique de mêmes droits restent séparées.')
  await click('Créer un jeu')
  await click('Logistique PQ')
  await page.getByLabel('Situation de travail').fill('Une mission à protéger.')
  await page.evaluate(() => {
    const key='clairfle-logistique-session'
    const user=JSON.parse(localStorage.getItem(key))
    localStorage.setItem(key,JSON.stringify({...user,expiresAt:Date.now()-1000}))
  })
  await page.getByRole('heading',{name:'Jeu indisponible'}).waitFor({timeout:5000})
  assert.equal(await page.locator('textarea,input').count(),0)
  await page.evaluate(() => sessionStorage.setItem('clairfle-logistique-student','evaluation-locale'))
  await page.route('**/logistique-en-ligne/espace',route=>route.fulfill({ json:{ evaluations:[] } }))
  for (const path of ['/interactif/rejoindre/123456','/interactif/figaro']) {
    await page.goto(base+path,{waitUntil:'domcontentloaded'})
    await page.waitForURL(base+'/logistique-en-ligne/eleve')
    await page.getByRole('heading',{name:'Évaluations',exact:true}).waitFor()
    assert.equal(await page.getByRole('button',{name:'Rejoindre la salle'}).count(),0)
    assert.equal(await page.getByLabel('Situation de travail').count(),0)
  }
  assert.deepEqual(errors,[])
  console.log('Expiration de l’accès et priorité de l’évaluation élève vérifiées.')
} finally { await browser.close() }
