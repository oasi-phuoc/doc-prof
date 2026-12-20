import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({executablePath:'/usr/bin/chromium', args:['--no-sandbox']})
try {
  const context = await browser.newContext({viewport:{width:1440,height:1020}})
  await context.addCookies([{name:'clairfle-fiche-access',value:'admin',url}])
  const page = await context.newPage()
  page.setDefaultTimeout(120000)
  const errors = []
  page.on('pageerror',e => errors.push(e.message))
  const click = name => page.getByRole('button',{name,exact:true}).first().click()
  const pick = async (field,value) => {
    await generatorButton(page,field).first().click()
    await page.getByRole('listbox').getByRole('option',{name:value,exact:true}).click()
  }
  await page.goto(url+'/generateur',{waitUntil:'domcontentloaded'})
  await pick('Domaine','FLE A1')
  const sheet = page.locator('.worksheet-sheet.is-fle-page:visible').first()
  await sheet.locator('.fd-cards').waitFor()
  page.setDefaultTimeout(15000)
  await pick('Thématique','Communication')
  await pick('Type d’exercice','Compréhension écrite')
  const reading = sheet.locator('.fle-scenario[data-step=CE]')
  await reading.locator('h2').getByText('Le G oublié').waitFor()
  assert.equal(await reading.locator('.fq-question').count(),5)
  await pick('Niveau de l’écrit','A1 avancé')
  await pick('Situation','25. Une place sur scène')
  await reading.getByText('Une place sur scène').waitFor()
  assert.equal(await reading.locator('.fq-question').count(),5)
  const countQuestions = page.locator('.fq-picker input[type=number]').first()
  assert.equal(await countQuestions.getAttribute('max'),'7')
  await countQuestions.fill('7')
  const rows = reading.locator('.fq-question')
  for(const mode of ['Phrase','Texte','Image']){
    for(let i=0;i<7;i++) await rows.nth(i).getByRole('button',{name:'Forme '+mode,exact:true}).click()
    if(mode==='Phrase') assert.equal(await reading.locator('.fq-write').count(),7)
    if(mode==='Texte') assert.equal(await reading.locator('[data-format=qcm_texte]').count(),7)
  }
  assert.equal(await reading.locator('img').count(),21)
  await reading.evaluate(async row=>Promise.all([...row.querySelectorAll('img')].map(i=>i.decode())))
  assert.ok(await sheet.evaluate(e=>e.querySelector('.fq-list').getBoundingClientRect().bottom <
    e.querySelector('footer').getBoundingClientRect().top))
  await click('Générer')
  const dialog = page.locator('dialog.fle-pick')
  await dialog.getByRole('button',{name:'Choisir les exercices'}).click()
  const count = dialog.getByRole('spinbutton',{name:'Compréhension écrite'})
  assert.equal(await count.getAttribute('max'),'25')
  await dialog.getByRole('button',{name:'Tout décocher'}).click()
  await count.fill('2')
  await dialog.getByRole('combobox',{name:'Réponses en lecture'}).selectOption('qcm_image')
  await dialog.getByRole('button',{name:'Générer la fiche'}).click()
  await reading.getByText('Une place sur scène').waitFor()
  await click('Page 2')
  await reading.getByText('Le G oublié').waitFor()
  await click('Fiche élève (cliquer pour corrigé)')
  await reading.locator('.fd-key').first().waitFor()
  assert.equal(await reading.locator('.fd-key').count(),5)
  assert.deepEqual(errors,[])
  console.log('A1 · situation 25, trois formats, réglage individuel, génération et corrigé OK')
} finally {
  await browser.close()
}
