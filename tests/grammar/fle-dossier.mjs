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
  const click = name => page.getByRole('button', { name, exact:true }).first().click({timeout:12000})
  const pick = async (field, value) => {
    await generatorButton(page, field).click()
    await page.getByRole('option', {name:value, exact:true}).click({timeout:8000})
  }
  await page.goto(url + '/generateur', {waitUntil:'domcontentloaded'})
  await pick('Domaine', 'FLE A1')
  await page.locator('[data-identity="alphabetWords"]:visible').first().waitFor()
  const sheets = page.locator('.fle-dossier:visible')
  const part = p => page.locator('.fle-dossier[data-step="'+p+'"]:visible')
  for (const [unit, choice] of [['identite','1. L’identité'],['nationalites','2. Les nationalités'],['metiers','3. Les métiers']]) {
    if (unit !== 'identite') {
      await click('Activités individuelles')
      await pick('Sous-thème', choice)
      await page.locator('.fle-accords:visible').first().waitFor()
    }
    await click('Générer')
    await part('bilan').first().waitFor()
    const steps = await sheets.evaluateAll(els => els.map(el=>[el.dataset.unit,el.dataset.step]))
    assert.deepEqual([...new Set(steps.map(([u])=>u))], [unit])
    assert.deepEqual([...new Set(steps.map(([,p])=>p))], ['guide','lexique','vocabulaire','theorie','grammaire','CO','CE','PO','PE','bilan'])
    const lex = part('lexique').first()
    const listen = part('CO').locator('.fle-listen a')
    const qr = await listen.locator('svg').getAttribute('data-audio-url')
    assert.equal(await listen.getAttribute('href'), qr)
    await listen.click()
    await page.waitForFunction(() => [...document.querySelectorAll('.fle-dossier[data-step="CO"] audio')].some(a=>a.currentTime>0))
    assert.ok(await lex.locator('.fle-listen a').count() >= 3)
    if (unit === 'nationalites') {
      await part('lexique').locator('img[src$="suisse-voisins.webp"]').waitFor()
      assert.doesNotMatch(await part('CO').innerText(), /métier/)
    }
    if (unit === 'identite') {
      assert.doesNotMatch((await sheets.allTextContents()).join(' '), /couturière|mécanicien|nationalité|boulanger/)
    }
    const text = () => part('CE').locator('.fd-text').innerText()
    const normal = await text()
    const writing = await part('PE').locator('.fd-note').first().innerText()
    await pick('Niveau de l’écrit', 'A1 renforcé · fin A1')
    assert.notEqual(await text(),normal)
    assert.notEqual(await part('PE').locator('.fd-note').first().innerText(),writing)
    assert.ok((await text()).length>normal.length)
    const overflow = await sheets.evaluateAll(els=>els.filter(el=>el.scrollHeight>el.clientWidth*297/210+3 || el.scrollWidth>el.clientWidth+1).map(el=>el.dataset.step))
    assert.deepEqual(overflow,[])
    console.log(unit,steps.length,'pages')
  }
  await click('+ Ajouter un mot')
  await page.getByLabel('Mot ou expression',{exact:true}).fill('une fleuriste')
  await click('Changer l’image')
  await page.getByPlaceholder('Ex. passeport').fill('fleur')
  await click('Chercher')
  const first = page.locator('.fd-gallery button').first()
  await first.waitFor()
  const src = await first.locator('img').getAttribute('src')
  await first.click()
  await click('Appliquer')
  await part('lexique').nth(1).waitFor()
  assert.equal(await part('lexique').nth(1).locator('img').getAttribute('src'),src)
  assert.match(await part('vocabulaire').nth(1).innerText(),/une fleuriste/)
  await click('Modifier le mot 7')
  await page.getByLabel('Mot ou expression',{exact:true}).fill('un fleuriste')
  await click('Appliquer')
  await click('Générer')
  await part('lexique').nth(1).getByText('un fleuriste').waitFor()
  await click('Retirer un fleuriste')
  assert.equal(await part('lexique').count(),1)
  await pick('Pages du dossier', 'Compréhension orale')
  assert.equal(await sheets.count(),1)
  assert.deepEqual(errors,[])
  console.log('Édition, ajout, galerie, pagination, nouvelle génération et retrait vérifiés.')
} finally {
  await browser.close()
}
