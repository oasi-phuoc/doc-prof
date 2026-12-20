import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({executablePath:'/usr/bin/chromium', args:['--no-sandbox']})
try {
  const context = await browser.newContext({viewport:{width:1440,height:1020}})
  await context.addCookies([{name:'clairfle-fiche-access',value:'admin',url}])
  const page = await context.newPage()
  const errors = []
  page.on('pageerror',e => errors.push(e.message))
  const click = name => page.getByRole('button',{name,exact:true}).first().click()
  const pick = async (field,value) => {
    await generatorButton(page,field).first().click()
    await page.getByRole('option',{name:value,exact:true}).click()
  }
  await page.goto(url+'/generateur',{waitUntil:'domcontentloaded'})
  await pick('Domaine','FLE A1')
  await click('Parcours de vocabulaire')
  const sheet = page.locator('.fle-training:visible').first()
  await sheet.waitFor()
  assert.match(await sheet.innerText(),/carte d’identité/)
  assert.equal(await sheet.locator('audio,svg').count(),0)
  const count = page.getByRole('spinbutton',{name:'Nombre de mots',exact:true})
  assert.equal(await count.inputValue(),'12')
  await count.fill('4')
  assert.equal(await count.inputValue(),'4')
  await count.fill('13')
  assert.equal(await count.inputValue(),'13')
  await click('Rétablir le lexique')
  assert.equal(await count.inputValue(),'12')
  await pick('Parcours','10 activités')
  await pick('Sous-thème','3. Les métiers')
  await sheet.getByText('couturière',{exact:true}).waitFor()
  await click('Activités individuelles')
  await click('Parcours de grammaire')
  await pick('Aides','Autonomie')
  await pick('Parcours','Évaluation')
  await click('Générer')
  await sheet.locator('[data-format="9"]').waitFor()
  assert.equal(await sheet.locator('.ft-key').first().innerText(),'')
  await click('Fiche élève (cliquer pour corrigé)')
  await sheet.getByText(/Corrigé/).first().waitFor()
  assert.ok((await sheet.locator('.ft-key').first().innerText()).length)
  await click('Page 2')
  await sheet.locator('[data-format="12"]').waitFor()
  assert.match(await sheet.innerText(),/Ils sont infirmiers/)
  assert.deepEqual(errors,[])
  console.log('Sélection, changement de sous-thème, génération et corrigé vérifiés')
} finally {
  await browser.close()
}
