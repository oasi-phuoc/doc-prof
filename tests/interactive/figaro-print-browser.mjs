import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium', args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(120000)
  const click = name => page.getByRole('button',{ name }).first().click()
  await page.goto(base + '/interactif/figaro', { waitUntil:'domcontentloaded' })
  await click('Utiliser une fiche')
  await click(/FLE A1 · Les salutations/)
  await page.getByText('Options du jeu').click()
  await page.getByLabel('Renforcer le contraste').check()
  const cardsTab = context.waitForEvent('page')
  await page.getByText('Vérifier les cartes sur papier').click()
  const cards = await cardsTab
  cards.setDefaultTimeout(240000)
  await cards.getByLabel('Forme de la carte A').selectOption('heart')
  await cards.getByLabel('Cartes par jeu').selectOption('6')
  await cards.locator('.ci-paper-card').first().getByLabel('Cœur').waitFor({ state:'attached' })
  const sides = () => cards.locator('.ci-card-sheet').evaluateAll(sheets => sheets.map(sheet =>
    Array.from(sheet.querySelectorAll('[data-card-slot]')).map(card => card.dataset.cardSlot).join('')))
  assert.deepEqual(await sides(),['ABCDEF','BADCFE'])
  await cards.getByLabel('Retournement recto verso').selectOption('short')
  assert.deepEqual(await sides(),['ABCDEF','EFCDAB'])
  const pdf = (await cards.pdf({ preferCSSPageSize:true, printBackground:true })).toString('latin1')
  assert.equal([...pdf.matchAll(/\/Type\s*\/Page\b/g)].length,2)
  for (const [,width,height] of pdf.matchAll(/MediaBox\s*\[\s*0\s+0\s+([\d.]+)\s+([\d.]+)\s*\]/g)) {
    assert.ok(Math.abs(Number(width)-595.28)<1 && Math.abs(Number(height)-841.89)<1)
  }
  await cards.close()
  await click('Recharger la palette')
  await page.locator('.fg-swatch').getByLabel('Cœur').waitFor()
  await click('Quiz')
  await click('Lancer le quiz')
  const choices = page.locator('.fg-contrast .fg-choices b')
  await choices.first().getByLabel('Cœur').waitFor({ state:'attached' })
  assert.deepEqual((await choices.allTextContents()).map(c => c.trim()),['A','B','C','D'])
  assert.deepEqual(errors,[])
  console.log('Deux pages A4, deux sens de retournement, palette modifiée, contraste et quatre réponses vérifiés.')
} finally { await browser.close() }
