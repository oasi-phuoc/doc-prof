import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'

const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const url = base + '/interactif/figaro'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
const errors = []
async function open(role, width = 390, path = '') {
  const context = await browser.newContext({ viewport: { width, height: 840 } })
  if (role) await context.addCookies([{ name: 'clairfle-fiche-access', value: role, url: base }])
  const page = await context.newPage()
  page.setDefaultTimeout(10000)
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(url + path, { waitUntil: 'domcontentloaded', timeout: 90000 })
  await page.locator('h1').first().waitFor({ timeout: 90000 })
  return page
}
const button = (page, name) => page.getByRole('button', { name: new RegExp('^' + name) }).first()
const click = async (page, name) => button(page, name).click()
async function fit(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false)
}
async function axe(page) {
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  assert.deepEqual(r.violations.map(v => [v.id, v.nodes.map(n => n.target)]), [])
}

try {
  const guest = await open(null)
  assert.equal(new URL(guest.url()).pathname, '/acces')
  assert.equal(new URL(guest.url()).searchParams.get('retour'), 'figaro')
  await guest.getByText('Continuer vers Figaro').waitFor()
  await guest.context().close()
  for (const suffix of ['?domain=logistique-pq', '/logistique-pq', '?pool=42']) {
    const blocked = await open('full', 390, suffix)
    await blocked.getByRole('heading', { name: 'Jeu indisponible' }).waitFor()
    assert.doesNotMatch(await blocked.locator('main').innerText(), /palette|salutations|Logistique/i)
    await blocked.context().close()
  }
  const restricted = await open('full')
  await click(restricted, 'Par thème')
  assert.doesNotMatch(await restricted.locator('select').first().textContent(), /Logistique/)
  await restricted.locator('select').first().selectOption('Algèbre')
  assert.doesNotMatch(await restricted.locator('select').last().textContent(), /Additions/)
  await restricted.context().close()
  console.log('Accès directs et compte restreint vérifiés')

  for (const width of [360, 390, 768, 1366]) {
    const page = await open('admin', width)
    await click(page, 'En solo')
    await click(page, 'Essayer Figaro')
    await fit(page)
    const transforms = await page.locator('.fg-mascot').evaluateAll(es => es.map(e => getComputedStyle(e).transform))
    assert.deepEqual(transforms, ['none', 'matrix(-1, 0, 0, 1, 0, 0)'])
    assert.doesNotMatch(await page.locator('main').innerText(), /La journée commence|Le matin, on dit/)
    await page.locator('.fg-choices button').nth(1).dblclick()
    await page.getByText('Indice ·').waitFor()
    assert.equal(await page.locator('.fg-choices button').count(), 4)
    await click(page, 'Pause')
    await click(page, 'Reprendre')
    await page.getByText('Indice ·').waitFor()
    await page.locator('.fg-choices button').first().click()
    await button(page, 'Attaquer').dblclick()
    await page.getByText('Dragon −10 PV.', { exact: false }).waitFor()
    assert.equal(await page.locator('.fg-gauge').count(), 2)
    await click(page, 'Question suivante')
    await click(page, 'Pause')
    await click(page, 'Arrêter')
    await page.getByText('Non vues').waitFor()
    await click(page, 'Revoir les questions')
    await page.locator('.fg-choices button').first().click()
    await click(page, 'Voir le bilan')
    await page.getByText('Bilan initial').click()
    await fit(page)
    await click(page, 'Quitter')
    assert.equal(await button(page, 'En solo').getAttribute('aria-pressed'), 'true')
    await page.context().close()
    console.log('Double clic, pause, révision et bilan vérifiés à ' + width + ' px')
  }

  const page = await open('admin', 360)
  await click(page, 'Par thème')
  await page.getByText('15 questions sélectionnées').waitFor()
  await click(page, 'Tout retirer')
  assert.ok(await button(page, 'Préparer le jeu').isDisabled())
  await page.getByText('L’identité', { exact: true }).click()
  await page.getByText('3 questions sélectionnées').waitFor()
  await page.locator('select').first().selectOption('Logistique')
  await page.locator('input[type=checkbox]').first().uncheck()
  await page.getByText('12 questions sélectionnées').waitFor()
  await click(page, 'Préparer le jeu')
  await page.getByText('Manches · 6 + 6').waitFor()
  await fit(page)
  await click(page, 'Modifier la sélection')
  await page.locator('select').nth(1).selectOption('PQ')
  await page.locator('select').last().selectOption('sta2')
  assert.equal(await page.locator('input[type=checkbox]').count(), 0)
  await click(page, 'Préparer le jeu')
  assert.equal(await page.getByText('Ajouter une question').count(), 0)
  await click(page, 'Lancer Figaro')
  await page.getByText('Tu contrôles les lampes', { exact: false }).waitFor()
  await fit(page)
  await click(page, 'Quitter l’essai')
  await click(page, 'Retour')
  await click(page, 'Utiliser une fiche')
  await click(page, 'FLE A1')
  await page.getByText('Ajouter une question', { exact: false }).click()
  await page.getByLabel('Question', { exact: true }).fill('Quel mot indique que tu pars ?')
  for (const [i, value] of ['Au revoir', 'Bonjour', 'Bienvenue', 'Merci'].entries()) {
    await page.getByLabel('Proposition ' + (i + 1)).fill(value)
  }
  await page.getByLabel('Réponse 1').check()
  await page.getByLabel('Indice').fill('Tu quittes la classe.')
  await page.getByLabel('Explication').fill('On prend congé.')
  await fit(page)
  await axe(page)
  await click(page, 'Aperçu élève')
  assert.doesNotMatch(await page.locator('main').innerText(), /On prend congé|Tu quittes la classe/)
  await click(page, 'Retour à la question')
  await page.getByRole('button', { name: 'Ajouter', exact: true }).click()
  await page.getByText('Manches · 4 + 3').waitFor()
  await click(page, 'Quiz')
  await click(page, 'Lancer le quiz')
  await click(page, 'Révéler la réponse')
  await click(page, 'À revoir')
  await click(page, 'Question suivante')
  await click(page, 'Pause')
  await click(page, 'Arrêter')
  await page.getByText('Présentées au tableau').waitFor()
  await fit(page)
  await axe(page)
  await page.context().close()
  assert.deepEqual(errors, [])
  console.log('Sélections, missions PQ, QCM et quiz au tableau vérifiés')
} finally { await browser.close() }
