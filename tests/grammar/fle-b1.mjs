import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width:1440, height:1020 } })
  await context.addCookies([{ name:'clairfle-fiche-access', value:'admin', url }])
  const page = await context.newPage()
  page.setDefaultTimeout(30000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const pick = async (field, name) => {
    await generatorButton(page,field).click({ timeout:field === 'Domaine' ? 120000 : 30000 })
    await page.getByRole('option', { name, exact:true }).click({ timeout:8000 })
  }
  const click = name => page.getByRole('button', { name, exact:true }).first().click()
  const sheet = part => page.locator('.fle-b1[data-step="' + part + '"]:visible').first()
  await page.goto(url+'/generateur', { waitUntil:'domcontentloaded', timeout:120000 })
  await pick('Domaine','FLE B1')
  await sheet('guide').waitFor()
  await pick('Type d’exercice','Les mots pour agir')
  await sheet('words').waitFor()
  assert.equal(await sheet('words').locator('figure').count(),4)
  await pick('Partie','Grammaire')
  await sheet('point').getByText('Plus-que-parfait',{exact:true}).waitFor()
  await pick('Type d’exercice','Fiche de référence')
  await generatorButton(page,'Type d’exercice').click()
  await page.getByRole('option',{name:'La règle en situation'}).click()
  await pick('Notion','Accord du participe passé')
  await sheet('point').getByText('Accord du participe passé',{exact:true}).waitFor()
  await pick('Thème','9. La santé et les demandes d’aide')
  await sheet('guide').waitFor()
  await pick('Partie','Communication')
  await sheet('task').waitFor()
  await pick('Type d’exercice','Compréhension orale')
  await generatorButton(page,'Support').click()
  const options = page.getByRole('option')
  assert.equal(await options.count(),2)
  await options.last().click()
  const selected = await generatorButton(page,'Support').innerText()
  await click('Générer')
  await sheet('guide').waitFor()
  await click('Page 7')
  assert.equal(await generatorButton(page,'Support').innerText(),selected)
  await click('Page 10')
  assert.match(await generatorButton(page,'Type d’exercice').innerText(),/Production écrite/)
  await pick('Thème','Bibliothèque B1 · Toutes les ressources')
  await generatorButton(page,'Compétence').waitFor()
  assert.deepEqual(errors,[])
  console.log('B1 · guide, lexique, grammaire, communication, génération, bibliothèque OK')
} finally {
  await browser.close()
}
