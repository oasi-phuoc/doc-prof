import assert from 'node:assert/strict'
import { chromium } from 'playwright'
const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium', args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport: { width: 360, height: 820 } })
  await context.addCookies([{ name:'clairfle-fiche-access', value:'admin', url:base }])
  const page = await context.newPage()
  page.setDefaultTimeout(180000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  const click = name => page.getByRole('button', { name }).first().click()
  const fit = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
  await page.goto(base + '/interactif/figaro', { waitUntil:'domcontentloaded' })
  await click('Par thème')
  await click('Tout retirer')
  await page.getByText('Les salutations', {exact:true}).click()
  for (const [skill,genre] of [['ce','advert'],['pe','mail'],['pe','sms'],['po'],['po-scenes'],['co-scenes'],['co','Publicité']]) {
    await page.getByRole('combobox',{name:'Activité',exact:true}).selectOption(skill)
    if (genre) await page.getByLabel('Format du support').selectOption(genre)
    await fit()
    await click('Préparer le jeu')
    if (skill === 'ce' || skill === 'co') {
      await page.getByText('Voir les questions').click()
      await page.locator('.fg-review li button').first().click()
      if (skill === 'ce') await page.locator('.fg-review .fg-document').waitFor()
      else await page.getByText('Écoute limitée', {exact:false}).waitFor()
      await fit()
    } else {
      await click('Atelier guidé')
      await page.locator('.fg-workshop').waitFor()
      assert.equal(await page.locator('.fg-workshop details').getAttribute('open'), null)
      if (skill === 'co-scenes') assert.equal(await page.locator('.fg-task-pictures strong').count(),6)
      await fit()
      await click('Retour')
    }
    await click('Modifier la sélection')
    assert.equal(await page.getByRole('combobox',{name:'Activité',exact:true}).inputValue(),skill)
    if (genre) assert.equal(await page.getByLabel('Format du support').inputValue(),genre)
    console.log('Sélection vérifiée',skill,genre ?? '')
  }
  await page.getByRole('combobox',{name:'Activité'}).selectOption('ce')
  await page.getByRole('combobox',{name:'Thème',exact:true}).selectOption('fle-a1-l22')
  await click('Tout retirer')
  await page.getByText('Lire l’heure sur un cadran',{exact:true}).click()
  await page.getByLabel('Format du support').selectOption('situation')
  await page.locator('.fg-unit').filter({hasText:'Lire l’heure sur un cadran'}).getByText('25 supports dans ce format').waitFor()
  await click('Préparer le jeu')
  await page.getByText('Voir les questions').click()
  await page.locator('.fg-review li button').first().click()
  await page.locator('.fg-review .fd-reading-clock:visible').waitFor()
  await fit()
  await click('Agrandir les supports')
  await page.locator('dialog .fd-reading-clock:visible').waitFor()
  await click('Fermer')
  await click('Modifier la sélection')
  await page.getByLabel('Matière et niveau').selectOption('algèbre')
  assert.equal(await page.getByLabel('Format du support').count(),0)
  assert.deepEqual(errors,[])
} finally { await browser.close() }
