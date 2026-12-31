import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { serveCompetition } from './competition-server.mjs'

// Entirely local. The real room router receives two independent credentials.
// The worksheet account store is replaced by a one-account fixture.
const base = 'http://127.0.0.1:5191'
const api = 'http://127.0.0.1:5194'
const teacherKey = 'test-' + crypto.randomUUID(), account = 'test-' + crypto.randomUUID()
process.env.VITE_COMPETITION_API_URL = api + '/competition'
process.env.VITE_FICHES_API_URL = api
const vite = await createServer({ server: { watch: null, host: '127.0.0.1', port: 5191, strictPort: true, hmr: false } })
await vite.listen()
const service = await serveCompetition(vite, {
  port: 5194, origin: base, teacherKey,
  verify: async t => t === account ? { account: 'admin', domains: ['algèbre'] } : undefined,
})
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium', args: ['--no-sandbox'],
})
const errors = []
async function open(width) {
  const context = await browser.newContext({ viewport: { width, height: 845 } })
  const page = await context.newPage()
  page.setDefaultTimeout(180000)
  page.on('pageerror', error => errors.push(error.message))
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:)/, route => {
    const origin = new URL(route.request().url()).origin
    return [base, api, 'null'].includes(origin) ? route.continue() : route.abort()
  })
  return page
}
const button = (page, name) => page.getByRole('button', { name })
const press = (page, name) => button(page, name).first().click()
try {
  const host = await open(1366)
  await host.context().addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await host.addInitScript(value => {
    localStorage.setItem('clairfle-fiche-sync', value)
    localStorage.setItem('clairfle.interactive.shapes.v1', JSON.stringify(['heart','square','triangle','diamond','star','cross']))
    localStorage.setItem('clairfle.interactive.palette.v2', JSON.stringify(['#43CCEF','#CAABCC','#ABDDEF','#AF9876','#0F76FF','#CEEDCE']))
  }, account)
  await host.goto(base + '/interactif/figaro', { waitUntil: 'domcontentloaded' })
  console.log('Pilote chargé')
  await press(host, 'Par thème')
  await host.locator('select').first().selectOption('algèbre', { timeout: 300000 })
  await host.locator('select').last().selectOption('comparaison')
  await press(host, 'Préparer le jeu')
  await host.getByText('Voir les questions').click()
  console.log('Programme chargé')
  const first = await host.locator('.fg-page ol li').first().textContent()
  const share = () => press(host, 'Sur les téléphones')
  const status = api + '/competition/status'
  await host.route(status, route => route.abort('internetdisconnected'))
  await share()
  await host.getByText('Les téléphones ne peuvent pas se connecter.',{ exact:false }).waitFor()
  await press(host,'Jouer au tableau')
  assert.equal(await host.locator('.fg-turn h2').innerText(), first)
  await press(host,'Pause')
  await press(host,'Retour à la préparation')
  await share()
  await button(host,'Réessayer la connexion').waitFor()
  await host.unroute(status)
  await press(host,'Réessayer la connexion')
  await host.getByLabel('Clé enseignant').waitFor()
  await press(host,'Retour au tableau')
  await share()
  await host.getByLabel('Clé enseignant').waitFor()
  assert.equal(await button(host, 'Créer la salle').isDisabled(), true)
  await host.getByLabel('Clé enseignant').fill('invalide')
  await press(host, 'Créer la salle')
  await host.getByRole('alert').waitFor()
  await press(host, 'Retour au tableau')
  assert.equal(await host.locator('.fg-page ol li').first().textContent(), first)
  await share()
  await host.getByLabel('Clé enseignant').fill(teacherKey)
  await press(host, 'Créer la salle')
  await host.locator('.ci-competition-code').waitFor()
  console.log('Salle ouverte')
  await press(host, 'Contraste')
  assert.equal(await host.getByRole('button', { name: 'Contraste' }).getAttribute('aria-pressed'), 'true')
  await press(host, 'Contraste')
  const code = (await host.locator('.ci-competition-code').innerText()).trim()
  await host.getByAltText('Scanner pour rejoindre la salle ' + code).waitFor()
  const stored = service.snapshot(code)
  assert.equal(stored.room.quiz.items[0].question.prompt, first)
  assert.equal(stored.room.colors[0], '#43CCEF')
  assert.equal(stored.room.shapes[0], 'heart')
  assert.ok(!JSON.stringify(stored).includes(account))
  assert.ok(!JSON.stringify(stored).includes(teacherKey))
  console.log('Contrôle d’accès, QR et tirage vérifiés')
  const learners = []
  for (const avatar of ['Panda', 'Renard']) {
    const page = await open(390)
    await page.goto(base + '/interactif/rejoindre/' + code)
    await press(page, avatar)
    await press(page, 'Rejoindre la salle')
    await page.getByText(/dans la salle.*départ/).waitFor()
    console.log('Participant connecté')
    learners.push(page)
  }
  await host.getByRole('status').filter({ hasText: '2 joueur(s)' }).waitFor()
  await press(host, 'Commencer la compétition')
  for (const page of [host,...learners]) {
    await page.locator('.ci-answer').first().getByLabel('Cœur').waitFor({state:'attached'})
  }
  await learners[0].locator('.ci-answer').first().click()
  await learners[0].getByText(/Réponse envoyée/).waitFor()
  service.restart(code)
  await learners[0].reload()
  await learners[0].getByText(/Réponse envoyée/).waitFor()
  assert.equal(await learners[0].locator('.ci-answer:enabled').count(), 0)
  await press(host, 'Afficher la correction')
  await host.getByText(/sans réponse · 1/).waitFor()
  await learners[1].getByText(/Sans réponse · 0 point/).waitFor()
  await press(host, 'Terminer la compétition')
  await press(host, 'Terminer et voir')
  await host.getByText('Bilan de la classe').waitFor()
  await host.locator('.ci-competition-report').getByText('Comparer',{exact:true}).waitFor({timeout:7000})
  await learners[1].getByRole('heading',{name:'Ton bilan'}).waitFor({timeout:7000})
  const report = await learners[1].locator('.ci-competition-report').innerText()
  assert.match(report,/Réponses justes · 0 sur 1/)
  assert.match(report,/Sans réponse · 1/)
  assert.match(report,/Non présentées/)
  assert.match(report,/Comparer/)
  assert.ok(await learners[1].evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  assert.equal(await host.getByRole('list', { name: 'Classement' }).count(), 0)
  await host.getByText('Voir le classement').click()
  await host.getByRole('list', { name: 'Classement' }).waitFor()
  await press(host, 'Quitter la compétition')
  console.log('Deux participants, redémarrage, omission et bilan vérifiés')
  await share()
  await press(host, 'Préparer le défi local')
  await host.getByText('Défi sur cet appareil').waitFor()
  await press(host, 'Ajouter cette mascotte')
  await press(host, 'Renard')
  await press(host, 'Ajouter cette mascotte')
  await press(host, 'Commencer la compétition')
  await press(host, 'Je suis prêt')
  await host.locator('.ci-answer').first().getByLabel('Cœur').waitFor({state:'attached'})
  await host.locator('.ci-answer').first().click()
  await press(host, 'Je suis prêt')
  await press(host, 'Passer mon tour')
  await host.getByText(/sans réponse · 1/).waitFor()
  await press(host, 'Terminer la compétition')
  await press(host, 'Terminer et voir le bilan')
  await host.getByText('Bilan de la classe').waitFor({timeout:7000})
  await host.getByText('Résultats par question').click()
  assert.match(await host.locator('.ci-competition-report').innerText(),/1 sans réponse/)
  console.log('Défi local sur le même tirage vérifié')
  // The facilitator returns to the exact room after a reload. Its grant
  // cannot be found by a different login or the legacy room route.
  const grants = await host.evaluate(() => Object.fromEntries(Object.entries(sessionStorage)))
  assert.ok(!Object.keys(grants).some(key => key.startsWith('clairfle.competition.host.')))
  assert.ok(!grants['clairfle.figaro.console.v1'].includes(account))
  assert.ok(!grants['clairfle.figaro.console.v1'].includes(teacherKey))
  assert.ok(!grants['clairfle.figaro.console.v1'].includes(first))
  await host.reload({waitUntil:'domcontentloaded'})
  await press(host, 'Reprendre la salle '+code)
  await host.getByText('Bilan de la classe').waitFor()
  await press(host,'Quitter la compétition')
  await host.evaluate(() => localStorage.removeItem('clairfle-login-session'))
  await button(host, 'Reprendre la salle '+code).waitFor({state:'detached', timeout:5000})
  assert.equal(await host.getByText('Bilan de la classe').count(),0)
  assert.deepEqual(errors, [])
  console.log('Reprise de la console après actualisation et changement de connexion vérifiés')
} finally {
  await browser.close()
  await service.close()
  await vite.close()
}
