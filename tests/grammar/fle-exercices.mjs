import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({executablePath:'/usr/bin/chromium', args:['--no-sandbox']})
try {
  const context = await browser.newContext({viewport:{width:1440,height:1020}})
  await context.addCookies([{name:'clairfle-fiche-access',value:'admin',url}])
  const page = await context.newPage()
  page.setDefaultTimeout(210000)
  const errors = []
  page.on('pageerror',e => errors.push(e.message))
  const click = name => page.getByRole('button',{name,exact:true}).first().click()
  const pick = async (field,value) => {
    await generatorButton(page,field).first().click()
    await page.getByRole('option',{name:value,exact:true}).click()
  }
  await page.goto(url+'/generateur',{waitUntil:'domcontentloaded'})
  await pick('Domaine','FLE A1')
  const sheet = page.locator('.worksheet-sheet.is-fle-page:visible').first()
  await sheet.locator('.fd-cards').waitFor()
  page.setDefaultTimeout(35000)

  await click('Générer')
  const dialog=page.locator('dialog.fle-pick')
  await dialog.getByRole('button',{name:'Choisir les exercices'}).click()
  const optIn=dialog.getByRole('checkbox',{name:/Fais le point/})
  assert.ok(!await optIn.isChecked())
  await dialog.getByRole('button',{name:'Tout décocher'}).click()
  for (const name of [/au pluriel, puis au singulier/,/Remets les mots dans l’ordre/,/Complète le texte avec les mots manquants/,/Dictée et phrases personnelles/]) await dialog.getByRole('checkbox',{name}).check()
  const text=dialog.getByRole('combobox',{name:/Texte à compléter/})
  assert.equal(await text.locator('option').count(),21)
  await text.selectOption('1')
  await dialog.getByRole('spinbutton',{name:/Nombre de phrases/}).fill('9')
  await dialog.getByRole('button',{name:'Générer la fiche'}).click()
  await sheet.locator('[data-format="33"]').waitFor()
  assert.equal(await sheet.locator('[data-format="33"] .va-row').count(),6)
  assert.equal(await sheet.locator('[data-format="34"] .va-row').count(),6)
  await click('Page 2')
  const blocks=page.locator('.worksheet-sheet:visible [data-format="38"]')
  await blocks.nth(1).waitFor()
  assert.equal(await blocks.first().locator('.va-row').count(),7)
  assert.equal(await blocks.nth(1).locator('.va-row').count(),2)
  await click('Page 3')
  await sheet.getByText('Un sac oublié',{exact:true}).waitFor()
  assert.equal(await sheet.locator('.va-gap img').count(),8)
  await page.getByRole('combobox',{name:/Texte à compléter/}).selectOption('0')
  await sheet.getByText('Ma première inscription',{exact:true}).waitFor()
  await click('Page 4')
  await sheet.locator('.va-dictation').waitFor()
  assert.equal(await sheet.locator('.va-dictation .va-write').count(),10)
  assert.equal(await sheet.locator('[data-format="40"] .va-row').count(),3)
  assert.equal(await page.getByRole('button',{name:'Page 5',exact:true}).count(),0)
  assert.deepEqual(errors,[])
  console.log('FLE · deux séries distinctes, phrases paginées, texte illustré, dictée et bilan facultatif vérifiés.')
} finally { await browser.close() }
