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
    await page.getByRole('option',{name:value,exact:true}).click()
  }
  await page.goto(url+'/generateur',{waitUntil:'domcontentloaded'})
  await pick('Domaine','FLE A1')
  const sheet = page.locator('.worksheet-sheet.is-fle-page:visible').first()
  await sheet.locator('.fd-cards').waitFor()
  page.setDefaultTimeout(15000)
  const checkboxes = page.locator('.fd-choices input[type=checkbox]')
  assert.equal(await checkboxes.count(),35)
  assert.equal(await sheet.locator('figure').count(),12)
  assert.equal(await generatorButton(page,'Niveau').count(),0)
  assert.equal(await page.locator('.fd-choices input:checked').count(),12)
  await checkboxes.nth(12).check()
  assert.equal(await page.getByRole('spinbutton',{name:'Nombre de mots'}).inputValue(),'13')
  await click('Rétablir le lexique')
  await click('Générer')
  const dialog = page.locator('dialog.fle-pick')
  assert.equal(await dialog.locator('section').count(),3)
  assert.ok(await dialog.locator('input:checked').count()>=22)
  await dialog.getByRole('button',{name:'Tout décocher'}).click()
  await dialog.getByRole('checkbox',{name:'J’apprends les mots',exact:true}).check()
  await dialog.getByRole('checkbox',{name:'Les mots de l’identité',exact:true}).check()
  assert.equal(await dialog.locator('input:checked').count(),2)
  await dialog.getByRole('checkbox',{name:/Guide pédagogique/}).check()
  await dialog.locator('select').selectOption('plus')
  for (const name of ['Compréhension orale','Compréhension écrite','Production orale','Production écrite']) {
    await dialog.getByRole('spinbutton',{name}).fill('2')
  }
  await click('Générer la fiche')
  await sheet.locator('[data-step=guide]').waitFor()
  assert.equal(await sheet.locator('.doc-footer').count(),0)
  const margins = ()=>sheet.evaluate(el=>[getComputedStyle(el).paddingLeft,getComputedStyle(el).paddingRight].map(parseFloat))
  const [left,right]=await margins()
  assert.equal(left,right)
  assert.ok(Math.abs(left-20*96/25.4)<1)
  await click('Page 2')
  await sheet.locator('.fd-cards').waitFor()
  assert.equal(await sheet.locator('.doc-footer-page').innerText(),'Page 1 / 10')
  const [inner,outer]=await margins()
  assert.ok(Math.abs(inner/outer-3)<.01)
  assert.ok(await sheet.evaluate(el=>getComputedStyle(el,'::before').borderStyle==='solid'))
  assert.equal(await sheet.locator('figure').count(),12)
  await click('Page 3')
  await sheet.getByText('La fiche d’identité de Sara').waitFor()
  assert.deepEqual(await margins(),[outer,inner])
  for (let i=0;i<8;i++) {
    await click('Page '+(4+i))
    const part = ['CO','CE','PO','PE'][i%4]
    await sheet.locator('[data-step='+part+']').waitFor()
    assert.match(await sheet.innerText(),new RegExp('Situation '+(1+Math.floor(i/4))))
    if (part === 'CE' || part === 'PE') assert.match(await sheet.innerText(),/Écrit renforcé/)
    assert.ok(await sheet.evaluate(el=>{
      const a=el.querySelector('article').getBoundingClientRect()
      const footer=el.querySelector('.doc-footer').getBoundingClientRect()
      return a.bottom<=footer.top
    }))
  }
  await pick('Niveau de l’écrit','A1 standard')
  assert.match(await sheet.innerText(),/Écrit standard/)
  await click('Fiche élève (cliquer pour corrigé)')
  await sheet.locator('.fd-key').first().waitFor()
  await pick('Sous-thème','3. Les métiers')
  await pick('Thématique','Vocabulaire')
  await sheet.getByText('couturière',{exact:true}).first().waitFor()
  assert.deepEqual(errors,[])
  console.log('Banque, sélection, marges, guide, quatre compétences et corrigé vérifiés')
} finally {
  await browser.close()
}
