import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const themes = [
  ['6. Respectons notre immeuble !', [
    ['a1-l06', 'L’immeuble', 'la boîte aux lettres', 'le couloir'],
    ['qualites', 'Les qualités des voisins', 'patient', 'timide'],
    ['voisinage', 'Les règles de voisinage', 'la machine à laver', 'la balayette'],
    ['animaux', 'Les animaux domestiques', 'le lapin', 'le chaton'],
    ['vieClasse', 'Les règles de la classe', 'lever la main', 'le cahier'],
  ]],
]
const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1020 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const page = await context.newPage()
  page.setDefaultTimeout(60000)
  const errors = []
  page.on('pageerror', err => errors.push(err.message))
  const click = name => page.getByRole('button', {name, exact:true}).first().click({timeout:12000})
  const pick = async (field, name) => {
    await generatorButton(page, field).click()
    await page.getByRole('option', {name, exact:true}).click({timeout:8000})
  }
  const sheets = page.locator('.fle-dossier:visible')
  const step = name => page.locator(`.fle-dossier[data-step="${name}"]:visible`)
  await page.goto(url + '/generateur', {waitUntil:'domcontentloaded'})
  await pick('Domaine','FLE A1')
  await page.locator('[data-identity="alphabetWords"]:visible').first().waitFor()
  for (const [lesson, units] of themes) {
    await pick('Thème',lesson)
    for (const [i,[unit, title, word, extra]] of units.entries()) {
      if (i) await pick('Sous-thème', (i+1) + '. ' + title)
      await step('lexique').first().getByText(word, {exact:true}).waitFor()
      await pick('Rubrique','Fiches')
      await step('vocabulaire').first().getByText('Je retrouve les mots').waitFor()
      await pick('Rubrique','Exercices')
      await step('vocabulaire').first().getByText('Les mots en situation').waitFor()
      await click('Générer')
      await step('bilan').first().waitFor()
      assert.equal(await sheets.count(),11)
      assert.ok(await sheets.evaluateAll((els,key) => els.every(el => el.dataset.unit === key),unit))
      await step('lexique').locator('img').evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())))
      assert.equal(await step('lexique').locator('.fle-listen a').count(),6)
      const listen = step('CO').locator('.fle-listen a')
      assert.equal(await listen.getAttribute('href'),await listen.locator('svg').getAttribute('data-audio-url'))
      await listen.click()
      await page.waitForFunction(() => [...document.querySelectorAll('.fle-dossier[data-step="CO"] audio')].some(a=>a.currentTime>0))
      const normal = await step('CE').locator('.fd-text').innerText()
      await pick('Niveau de l’écrit','A1 renforcé · fin A1')
      assert.notEqual(normal, await step('CE').locator('.fd-text').innerText())
      const overflow = await sheets.evaluateAll(els => els.filter(el =>
        el.scrollHeight > el.clientWidth*297/210+3 || el.scrollWidth > el.clientWidth+1).map(el => el.dataset.step))
      assert.deepEqual(overflow,[])
      await click('+ Ajouter un mot')
      await pick('Banque du sous-thème',extra)
      await click('Appliquer')
      await step('lexique').nth(1).getByText(extra,{exact:true}).waitFor()
      await click('Retirer ' + extra)
      assert.equal(await step('lexique').count(),1)
      await click('Activités individuelles')
      console.log(lesson,title,'OK')
    }
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
