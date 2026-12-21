import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try {
  const context = await browser.newContext({viewport:{width:1440,height:1020}})
  await context.addCookies([{name:'clairfle-fiche-access',value:'admin',url}])
  const page = await context.newPage()
  const errors = []
  page.on('pageerror',e=>errors.push(e.message))
  const click = name=>page.getByRole('button',{name,exact:true}).first().click()
  page.setDefaultTimeout(120000)
  await page.goto(url+'/generateur',{waitUntil:'domcontentloaded'})
  await generatorButton(page,'Domaine').first().click()
  await page.getByRole('option',{name:'FLE A2',exact:true}).click()
  const sheet = page.locator('.worksheet-sheet.is-fle-page:visible').first()
  await sheet.locator('.fd-cards').waitFor()
  assert.equal(await sheet.locator('figure').count(),15)
  await click('Générer')
  const dialog = page.locator('dialog.fle-pick')
  await dialog.locator('.fd-choices').waitFor()
  page.setDefaultTimeout(20000)
  assert.equal(await dialog.locator('.fd-choices input:checked').count(),15)
  await dialog.getByRole('spinbutton',{name:'Nombre de mots'}).fill('12')
  await click('Choisir les exercices')
  assert.deepEqual(await dialog.locator('.fle-pick-counts input').evaluateAll(inputs=>inputs.map(i=>Number(i.value))),[1,1,1,1])
  assert.equal(await dialog.locator('section[aria-label="Grammaire"] input:checked').count(),19)
  assert.ok(await dialog.getByRole('checkbox',{name:'Théorie et expressions'}).isChecked())
  assert.ok(await dialog.getByRole('checkbox',{name:/Recopie chaque mot sous son image/}).isChecked())
  await click('Tout décocher')
  await click('Parcours de grammaire')
  assert.equal(await dialog.locator('section[aria-label="Grammaire"] input:checked').count(),19)
  await click('Décocher la grammaire')
  for (const name of [/Recopie chaque mot sous son image/,/Retrouve chaque mot à partir de sa définition/,
    /Réécris la phrase en faisant le changement indiqué/,/À toi de transformer cette deuxième phrase/]) {
    await dialog.getByRole('checkbox',{name}).check()
  }
  await dialog.getByRole('combobox',{name:'Aide pour les définitions'}).selectOption('yes')
  await click('Générer la fiche')
  await sheet.locator('[data-format="5"]').waitFor()
  assert.equal(await sheet.locator('figure').count(),12)
  assert.equal(await sheet.locator('audio,.fle-listen,.fle-codes').count(),0)
  assert.match(await sheet.innerText(),/A2 · Vocabulaire/)
  await click('Page 2')
  await sheet.locator('[data-format="11"] small').first().waitFor()
  await click('Page 3')
  await sheet.locator('[data-step="theorie"]').waitFor()
  assert.match(await sheet.innerText(),/Les expressions à mémoriser/)
  await click('Page 4')
  await sheet.locator('.fle-training [data-format="11"]').waitFor()
  assert.equal(await sheet.locator('.ft-key').first().innerText(),'')
  await click('Fiche élève (cliquer pour corrigé)')
  await sheet.getByText(/Corrigé/).first().waitFor()
  assert.ok((await sheet.locator('.ft-key').first().innerText()).length)
  await click('Page 5')
  await sheet.locator('[data-format="12"]').waitFor()
  assert.match(await sheet.innerText(),/Ces deux grands frigos gris coûtent cher/)
  assert.deepEqual(errors,[])
  console.log('A2 · sélection de 12 mots, aide, 17 exercices de grammaire et corrigés G11 et G12 vérifiés.')
} finally {
  await browser.close()
}
