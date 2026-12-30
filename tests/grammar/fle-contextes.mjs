import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url=process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try {
  const context=await browser.newContext({viewport:{width:1500,height:1150}})
  await context.addCookies([{name:'clairfle-fiche-access',value:'admin',url}])
  const page=await context.newPage()
  page.setDefaultTimeout(150000)
  const errors=[]
  const confirmations=[]
  page.on('dialog',async dialog=>{
    if(dialog.type()==='confirm' && dialog.message().startsWith('Changer de support')) {
      confirmations.push(dialog.message())
      await dialog.accept()
    } else {
      errors.push(dialog.message())
      await dialog.dismiss()
    }
  })
  page.on('pageerror',error=>errors.push(error.message))
  const click=name=>page.getByRole('button',{name,exact:true}).first().click()
  async function pick(field,name) {
    await generatorButton(page,field).first().click()
    await page.getByRole('option',{name,exact:typeof name==='string'}).first().click()
  }
  const sheets=page.locator('.worksheet-sheet:visible').filter({has:page.locator('.fc-sheet')})
  const cases=sheets.locator('.fc-task')
  async function inspect(expected,answer) {
    await page.evaluate(()=>document.fonts.ready)
    await cases.nth(expected.length-1).waitFor()
    if(answer)await sheets.locator('.fc-note').nth(expected.length-1).waitFor()
    else await sheets.locator('.fc-note').first().waitFor({state:'detached'})
    await page.waitForFunction(()=>Array.from(document.querySelectorAll('.worksheet-sheet:has(.fc-sheet)'))
      .every(sheet=>!sheet.clientHeight || sheet.querySelector('.fc-task:last-child').getBoundingClientRect().bottom
        <=sheet.querySelector('.doc-footer').getBoundingClientRect().top+1))
    assert.deepEqual(await cases.evaluateAll(rows=>rows.map(row=>row.dataset.case)),expected)
    assert.equal(await sheets.locator('.fc-note').count(),answer?expected.length:0)
    assert.ok(await cases.evaluateAll(rows=>rows.every(row=>row.scrollWidth<=row.clientWidth+1)))
    return sheets.count()
  }
  async function compare(id,count=2) {
    const ids=Array.from({length:count},(_,i)=>id+'-'+(['A','B'][i]??i+1))
    await sheets.locator('[data-case="'+id+'-A"]').first().waitFor()
    const pages=await inspect(ids,false)
    if(process.env.FLE_GRAMMAR_SCREENSHOTS)await sheets.first().screenshot({path:process.env.FLE_GRAMMAR_SCREENSHOTS+"/"+id+".png"})
    assert.equal(await cases.locator('.fd-key').count(),0)
    await click('Fiche élève (cliquer pour corrigé)')
    const keys=await inspect(ids,true)
    assert.ok(await cases.locator('.fd-key').count()>=count)
    if(count>2)assert.ok(pages>1 && keys>1)
    console.log(id, count, 'questions, feuilles élève et corrigé',pages,keys)
    await click('Corrigé (cliquer pour fiche élève)')
    await inspect(ids,false)
  }
  await page.goto(url+'/generateur',{waitUntil:'domcontentloaded'})
  await pick('Domaine','FLE A1')
  await page.locator('.worksheet-sheet:visible .fd-cards').first().waitFor()
  page.setDefaultTimeout(30000)
  await pick('Thématique','Grammaire')
  await pick('Notion','Grammaire en contexte')
  await cases.first().waitFor()
  await page.getByRole('tab',{name:'Contenu',exact:true}).click()
  const quantity=page.getByRole('spinbutton',{name:'Nombre de questions',exact:true}).first()
  assert.equal(await quantity.inputValue(),'2')
  await quantity.fill('10')
  await cases.nth(9).waitFor()
  assert.equal(await sheets.locator('.fc-labels[data-count="6"] span').count(),6)
  await compare('G001',10)
  await click('Valider les changements')
  await page.getByRole('tab',{name:'Exercice',exact:true}).click()
  await pick('Sous-thème',/Les nationalités/)
  await compare('G005')
  assert.equal(confirmations.length,1)
  assert.equal(await cases.locator('.fo-country img').count(),4)
  await pick('Type d’exercice','Identité, provenance et nationalité')
  await compare('G008')
  const photos=cases.locator('.fo-information img')
  assert.equal(await photos.count(),2)
  assert.ok(await photos.evaluateAll(list=>list.every(img=>img.naturalWidth && img.clientWidth===img.clientHeight)))
  assert.ok(await cases.locator('.fo-information dd').evaluateAll(list=>list.every(dd=>dd.clientHeight<=32)))
  for(const [level,id] of [['A2','G104'],['B1','G170']]) {
    await pick('Domaine','FLE '+level)
    await pick('Thématique','Grammaire')
    await pick('Notion','Grammaire en contexte')
    await compare(id)
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
