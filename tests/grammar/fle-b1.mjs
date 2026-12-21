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
  await pick('Thématique','Grammaire')
  await sheet('point').getByText('Plus-que-parfait',{exact:true}).waitFor()
  await pick('Type d’exercice','Fiche de référence')
  await generatorButton(page,'Type d’exercice').click()
  await page.getByRole('option',{name:'La règle en situation'}).click()
  await pick('Notion','Accord du participe passé')
  await sheet('point').getByText('Accord du participe passé',{exact:true}).waitFor()
  await pick('Thème','9. La santé et les demandes d’aide')
  await sheet('guide').waitFor()
  await pick('Thématique','Communication')
  await pick('Rubrique','Mises en situation')
  await sheet('task').waitFor()
  await pick('Type d’exercice','Jeu de rôles illustré et cartes à découper')
  await sheet('PO').getByText('Rôle A · Dany').waitFor()
  const annex = page.getByRole('checkbox',{name:'Inclure l’annexe à découper'})
  const printCards = page.getByRole('button',{name:'Imprimer les cartes seules'})
  assert.ok(await annex.isChecked())
  await annex.uncheck()
  await printCards.waitFor({state:'hidden'})
  await annex.check()
  await printCards.waitFor()
  await page.locator('.fle-refresh:visible').first().click()
  await sheet('PO').getByText('Rôle B · Dany').waitFor()
  // Intercepter uniquement l’impression de l’annexe, sans ouvrir la boîte système.
  await page.evaluate(() => {
    const observer = new MutationObserver(() => {
      const frame = document.querySelector('iframe[title="Cartes de production orale"]')
      if (!frame) return
      observer.disconnect()
      frame.contentWindow.print = () => { frame.dataset.ready = 'true' }
    })
    observer.observe(document.body, { childList:true })
  })
  await printCards.click()
  const frame = page.locator('iframe[title="Cartes de production orale"][data-ready="true"]')
  await frame.waitFor({state:'attached'})
  const sides = await frame.evaluate(f => [...f.contentDocument.querySelectorAll('.rc-page')].map(card =>
    [card.dataset.side, ...[...card.querySelectorAll('.rc-person')].map(p=>p.dataset.letter)]))
  assert.deepEqual(sides,[['recto','B','A'],['verso','A','B']])
  await frame.evaluate(f=>f.contentWindow.dispatchEvent(new Event('afterprint')))
  await frame.waitFor({state:'detached'})
  await click('Générer')
  const modal=page.locator('dialog.fle-pick')
  assert.ok(await modal.getByRole('checkbox',{name:'Jeu de rôles illustré et cartes à découper'}).isChecked())
  for (const name of ['Compréhension orale','Compréhension écrite','Production écrite']) {
    await modal.getByRole('spinbutton',{name}).fill('0')
  }
  assert.equal(await modal.getByRole('spinbutton',{name:'Production orale'}).inputValue(),'1')
  await modal.getByRole('button',{name:'Générer la fiche'}).click()
  await sheet('PO').getByText('Rôle B · Dany').waitFor()
  assert.equal(await page.locator('.rc-page').count(),2)
  await page.locator('.rc-page[data-side="recto"] .rc-person[data-letter="B"]').getByText('Dany').first().waitFor({state:'attached'})
  await page.locator('.rc-page[data-side="verso"] .rc-person[data-letter="B"]').getByText('Dany').first().waitFor({state:'attached'})
  await pick('Rubrique','Les quatre compétences')
  await generatorButton(page,'Support').click()
  const options = page.getByRole('option')
  assert.equal(await options.count(),2)
  await options.last().click()
  const selected = await generatorButton(page,'Support').innerText()
  await click('Générer')
  for (const name of ['Compréhension orale','Compréhension écrite','Production orale','Production écrite']) {
    assert.equal(await modal.getByRole('spinbutton',{name}).inputValue(),'1')
  }
  await modal.getByRole('checkbox',{name:/Guide pédagogique/}).check()
  await modal.getByRole('button',{name:'Générer la fiche'}).click()
  await sheet('guide').waitFor()
  await click('Page 2')
  assert.equal(await generatorButton(page,'Support').innerText(),selected)
  await click('Page 3')
  assert.match(await generatorButton(page,'Type d’exercice').innerText(),/Compréhension écrite/)
  await click('Page 4')
  assert.match(await generatorButton(page,'Type d’exercice').innerText(),/Production orale/)
  await click('Page 5')
  await page.locator('.fle-scenario[data-scenario="1"]:visible').first().waitFor()
  assert.match(await generatorButton(page,'Type d’exercice').innerText(),/Production écrite/)
  await pick('Thème','Bibliothèque B1 · Toutes les ressources')
  await generatorButton(page,'Type d’exercice').first().waitFor()
  assert.deepEqual(errors,[])
  console.log('B1 · guide, lexique, grammaire, communication, génération, bibliothèque OK')
} finally {
  await browser.close()
}
