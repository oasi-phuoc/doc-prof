import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1020 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const page = await context.newPage()
  page.setDefaultTimeout(60000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const click = name => page.getByRole('button', { name, exact:true }).first().click({timeout:30000})
  const pick = async (field, value) => {
    await generatorButton(page, field).click()
    await page.getByRole('option', {name:value, exact:true}).click({timeout:30000})
  }
  await page.goto(url + '/generateur', {waitUntil:'domcontentloaded'})
  await pick('Domaine', 'FLE A1')
  await page.locator('[data-identity="alphabetWords"]:visible').first().waitFor()
  const sheets = page.locator('.fle-dossier:visible')
  const part = step => page.locator('.fle-dossier[data-step="'+step+'"]:visible')
  for (const [theme, topics] of [
    ['4. Le temps', [
      ['dateInvitation','1. Les jours, les mois et les années','le calendrier','la nuit'],
      ['saisons','2. Les quatre saisons','le printemps','la saison'],
      ['heureInvitation','3. Lire l’heure sur un cadran','huit heures','douze heures'],
    ]],
    ['5. Les invitations', [
      ['a1-l03','1. Les invitations','l’invitation','la boîte de chocolats'],
      ['buffet','2. Le buffet','la baguette','le chocolat'],
    ]],
    ['6. J’habite dans un appartement.', [
      ['adresse','1. L’adresse','la rue','le village'],
      ['logements','2. Les types de logement','le studio','la cabane'],
      ['a1-l04','3. Les pièces et l’extérieur','la cuisine','le sous-sol'],
    ]],
    ['7. Ça ne marche pas !', [
      ['a1-l05','1. Les appareils de la maison','le réfrigérateur','le ventilateur'],
      ['reparateurs','2. Les réparateurs','le serrurier','le plombier'],
      ['pannes','3. Les pannes et les problèmes domestiques','la fuite','la prise'],
    ]],
  ]) {
    await pick('Thème',theme)
    for (const [unit, name, word, extra] of topics) {
      if (!name.startsWith('1.')) await pick('Sous-thème',name)
      await part('lexique').first().waitFor({timeout:30000})
      assert.equal(await part('lexique').first().getAttribute('data-unit'),unit)
      await pick('Rubrique','Fiches')
      await part('vocabulaire').first().getByText(/le numéro du mot sous chaque image/).waitFor()
      await pick('Rubrique','Exercices')
      await part('vocabulaire').first().getByText(/chaque phrase et/).waitFor()
      const task = await part('vocabulaire').first().locator('h2').innerText()
      await click('Générer')
      await part('bilan').first().waitFor()
      assert.equal(await sheets.count(),13)
      assert.ok(await sheets.evaluateAll((els,unit)=>els.every(e=>e.dataset.unit===unit),unit))
      assert.equal(await part('vocabulaire').nth(1).locator('h2').innerText(),task)
      const application = await part('vocabulaire').last().locator('h2').innerText()
      assert.notEqual(application,task)
      assert.ok((await part('lexique').innerText()).includes(word))
      const images = part('lexique').locator('img')
      assert.equal(await images.count(),15)
      await images.evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())))
      assert.ok(await images.evaluateAll(imgs=>imgs.every(i=>i.src.endsWith('.webp') && i.naturalWidth > 0)))
      const link = part('CO').locator('.fle-listen a')
      assert.equal(await link.getAttribute('href'),await link.locator('svg').getAttribute('data-audio-url'))
      await link.click()
      await page.waitForFunction(() => [...document.querySelectorAll('.fle-dossier[data-step="CO"] audio')].some(a=>a.currentTime>0))
      const firstTrack = await link.getAttribute('href')
      await pick('Écoute TCF','Piste 2')
      assert.notEqual(await link.getAttribute('href'),firstTrack)
      const before = await part('CE').locator('.fd-text').innerText()
      await pick('Niveau de l’écrit', 'A1 renforcé · fin A1')
      assert.notEqual(before,await part('CE').locator('.fd-text').innerText())
      const overflow = await sheets.evaluateAll(els=>els.filter(el=>el.scrollHeight>el.clientWidth*297/210+3 || el.scrollWidth>el.clientWidth+1).map(el=>el.dataset.step))
      assert.deepEqual(overflow,[])
      await click('+ Ajouter un mot')
      await pick('Banque du sous-thème',extra)
      await click('Appliquer')
      await click('Générer')
      await part('lexique').nth(1).waitFor()
      assert.ok((await part('lexique').nth(1).innerText()).includes(extra))
      await click('Retirer ' + extra)
      assert.equal(await part('lexique').count(),1)
      await click('Retirer ' + word)
      assert.equal(await part('vocabulaire').count(),1)
      assert.ok(!(await part('vocabulaire').innerText()).includes(word))
      await click('Rétablir le lexique')
      assert.equal(await part('vocabulaire').count(),3)
      await click('Activités individuelles')
      console.log(unit,application)
    }
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
