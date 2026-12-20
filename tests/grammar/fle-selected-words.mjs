import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1020 } })
  await context.addCookies([{ name:'clairfle-fiche-access', value:'admin', url }])
  const page = await context.newPage()
  page.setDefaultTimeout(60000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const click = name => page.getByRole('button', {name, exact:true}).first().click()
  const part = name => page.locator('.fle-dossier[data-step="' + name + '"]:visible').first()
  const show = async (n, step, figures) => {
    await click('Page ' + n)
    const sheet = part(step)
    await sheet.waitFor()
    if (figures) await sheet.locator('figure').nth(figures - 1).waitFor()
    if (figures) assert.equal(await sheet.locator('figure').count(), figures)
    return sheet
  }
  await page.goto(url + '/generateur', { waitUntil:'domcontentloaded', timeout:120000 })
  await generatorButton(page, 'Domaine').click({timeout:160000})
  await page.getByRole('option', { name: 'FLE A2', exact:true }).click()
  const dialog = page.locator('dialog.fle-pick')
  const count = dialog.getByRole('spinbutton', {name:'Nombre de mots', exact:true})
  const choose = () => dialog.getByRole('button',{name:'Choisir les exercices'}).click()
  const generate = () => dialog.getByRole('button',{name:'Générer la fiche'}).click()
  await click('Générer')
  assert.equal(await count.inputValue(),'15')
  await choose()
  const grammar = dialog.locator('section[aria-label="Grammaire"]')
  assert.equal(await grammar.locator('input:checked').count(),18)
  // Garder cinq pages fixes, indépendamment des parcours proposés par défaut.
  await dialog.getByRole('button',{name:'Tout décocher'}).click()
  await dialog.getByRole('checkbox',{name:/Première page de l’élève/}).check()
  for (const name of ['J’apprends les mots','Fiche explicative des mots','Comparer deux offres en images','Choisir et réécrire la phrase']) {
    await dialog.getByRole('checkbox',{name,exact:true}).check()
  }
  await generate()
  await part('objectifs').waitFor()
  assert.match(await part('objectifs').innerText(),/Je peux comparer deux appareils/)
  const lexicon = await show(2,'lexique',15)
  assert.equal(await lexicon.getAttribute('data-unit'),'a2-l01')
  const firstGrammar = await (await show(5,'grammaire')).innerText()
  const exercise = await show(4,'vocabulaire',15)
  const old = await exercise.locator('img').first().getAttribute('src')
  await page.locator('.worksheet-sheet:visible .fle-refresh').first().click()
  await exercise.locator('img').first().evaluate((img,src)=>{
    if (img.getAttribute('src') === src) throw new Error('Le tirage est resté identique')
  },old)
  assert.equal(await (await show(5,'grammaire')).innerText(), firstGrammar)
  await show(2,'lexique',15)
  await page.getByRole('checkbox',{name:'un lave-linge',exact:true}).uncheck()
  assert.doesNotMatch(await lexicon.locator('.fd-cards').innerText(), /lave-linge/)
  assert.doesNotMatch(await (await show(3,'lexique')).innerText(), /lave-linge/)
  assert.doesNotMatch(await (await show(4,'vocabulaire',14)).locator('.fd-choices-list').innerText(), /lave-linge/)
  await click('Actualiser')
  await show(2,'lexique',14)

  await generatorButton(page, 'Domaine').first().click()
  await page.getByRole('option', {name:'FLE A1',exact:true}).click()
  await click('Générer')
  assert.equal(await count.inputValue(),'15')
  await dialog.getByRole('checkbox',{name:'une profession',exact:true}).uncheck()
  await count.selectText()
  await count.pressSequentially('16')
  assert.equal(await dialog.getByRole('checkbox',{name:'une profession',exact:true}).isChecked(),false)
  await choose()
  await generate()
  await part('objectifs').waitFor()
  assert.doesNotMatch(await (await show(2,'lexique',15)).innerText(),/une profession/)
  await show(3,'lexique',1)
  await show(2,'lexique',15)
  await click('Tous les mots')
  await show(4,'lexique',5)
  await show(2,'lexique',15)
  await click('Rétablir le lexique')
  await show(2,'lexique',15)
  assert.equal(await (await show(3,'lexique')).locator('.fd-definitions section').count(),15)
  await show(4,'vocabulaire',15)
  assert.deepEqual(errors,[])
  console.log('FLE A1 et A2 · sélection, pagination, mise à jour locale et actualisation complète validées')
} finally {
  await browser.close()
}
