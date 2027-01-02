// Build with VITE_FICHES_API_URL=/__test_api to exercise the personal login path.
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright'
import { generatorButton } from './generator-controls.mjs'

const server = await preview({
  build: { outDir: process.argv[2] || 'dist' },
  preview: { host: '127.0.0.1', port: 5194, strictPort: true },
})
const url = 'http://127.0.0.1:5194'
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined })
try {
  const page = await browser.newPage()
  const start = new Date()
  await page.clock.install({time:start})
  const errors = [], requests = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('request', request => requests.push(request.url()))
  const user = { id: 'test', givenName: 'Alex', familyName: 'Exemple', account: 'partial',
    email: 'alex@admin.vs.ch', domains: ['algèbre', 'fle-a1'] }
  const login = Promise.withResolvers()
  await page.route('**/__test_api/auth/login', async route => {
    await login.promise
    await route.fulfill({
      json: { user, token: 'cfu_' + 'a'.repeat(64), expiresAt: Date.now() + 3600000 },
    })
  })
  await page.route('**/__test_api/auth/me', route => route.fulfill({ json: { user } }))
  const gate = Promise.withResolvers()
  await page.route('**/GeneratorPage-*.js', async route => {
    await gate.promise
    await route.continue()
  })
  await page.addInitScript(() => {
    window.values = []
    new MutationObserver(() => {
      const bar = document.querySelector('.cfl-loading progress')
      if (!bar) return
      const value = bar.value
      if (value !== window.values.at(-1)) window.values.push(value)
    }).observe(document, { subtree: true, childList: true, attributes: true })
  })
  await page.goto(url + '/acces')
  await page.getByLabel('Adresse e-mail professionnelle').fill('alex')
  await page.getByLabel('Mot de passe', { exact: true }).fill('test-local')
  assert.ok(!requests.some(src => /\/(GeneratorPage|grammar-data|tcf-data)-/.test(src)))
  await page.clock.pauseAt(new Date(start.getTime()+60000))
  await page.getByRole('button', { name: 'Continuer vers les fiches' }).click()
  await page.getByText('Vérification du compte…').waitFor()
  assert.ok(!requests.some(src=>src.includes('/GeneratorPage-')))
  login.resolve()
  await page.waitForURL('**/generateur')
  await page.getByRole('progressbar').waitFor()
  // Garder le module en attente, sans imposer deux minutes de chargement au test.
  const message = page.locator('.cfl-loading-body p span')
  const phrases = [await message.innerText()]
  await page.clock.fastForward(4999)
  assert.equal(await message.innerText(), phrases[0])
  for (let i = 1; i <= 25; i++) {
    await page.clock.fastForward(i === 1 ? 1 : 5000)
    await message.filter({hasNotText:phrases.at(-1)}).waitFor()
    assert.equal(await page.locator('.cfl-loading button, .cfl-loading-ring').count(), 0)
    assert.doesNotMatch(await page.locator('.cfl-loading').innerText(), /plus de temps que prévu/)
    if (i === 3) {
      const meter = page.locator('.cfl-loading-meter')
      // Le chargement peut avancer entre deux appels Playwright.
      const {value,label,fill} = await meter.evaluate(el => ({
        value: el.querySelector('progress').value,
        label: el.querySelector('strong').innerText,
        fill: el.querySelector('.cfl-loading-fill').getAttribute('stroke-dasharray'),
      }))
      assert.equal(label, value + ' %')
      assert.equal(fill, value + ' 200')
      // Même valeur de chargement pendant toute la traversée simulée.
      const positions = await meter.locator('.cfl-loading-wave').evaluate(svg => {
        const boat = svg.querySelector('.cfl-loading-boat')
        const animations = svg.getAnimations({subtree:true}).filter(a => a.animationName)
        const positions = [0.1, 0.25].map(fraction => {
          for (const animation of animations) {
            animation.pause()
            const {duration,delay} = animation.effect.getTiming()
            animation.currentTime = duration * fraction + delay
          }
          const {e,b} = boat.getCTM()
          return {x:e, slope:b}
        })
        for (const animation of animations) animation.play()
        return positions
      })
      assert.ok(positions[1].x > positions[0].x)
      assert.ok(positions[0].slope < 0 && positions[1].slope > 0)
      for (const part of ['track','fill']) {
        assert.equal(await meter.locator('.cfl-loading-' + part).evaluate(el => getComputedStyle(el).strokeLinecap), 'round')
      }
    }
    phrases.push(await message.innerText())
  }
  assert.equal(new Set(phrases.slice(0,25)).size,25)
  assert.equal(phrases[25],phrases[0])
  await page.clock.resume()
  console.log('25 phrases distinctes, renouvelées toutes les 5 secondes')
  assert.equal(await page.locator('.cfl-loading select').count(), 0)
  await page.waitForFunction(() => window.values.some(value => value > 0 && value < 100))
  assert.equal(await page.locator('.generator-shell').count(), 0)
  gate.resolve()
  await generatorButton(page, 'Domaine').waitFor({ timeout: 60000 })
  assert.match(await generatorButton(page, 'Domaine').innerText(), /Algèbre/)
  const values = await page.evaluate(() => window.values)
  assert.deepEqual(values, values.toSorted((a, b) => a - b))
  assert.equal(values.at(-1), 100)
  assert.ok(!requests.some(src => /\/(BookStudio|TcfExerciseEditor|SaveFicheDialog|AudioCatalogPage|ImageGalleryPage)-/.test(src)))
  assert.deepEqual(errors, [])
  const open = page.getByRole('dialog', {name:'Changement de domaine'})
  const load = Promise.withResolvers()
  const bank = Promise.withResolvers()
  await page.route('**/catalogue-*.js', async route => {
    bank.resolve()
    await load.promise
    await route.continue()
  })
  const chooseFle = async () => {
    await generatorButton(page, 'Domaine').click()
    await page.getByRole('option', {name:'FLE A1',exact:true}).click()
    await open.waitFor()
    assert.match(await open.innerText(), /FLE A1/)
  }
  await chooseFle()
  await bank.promise
  // La dernière banque est retenue. Les autres font avancer la fenêtre.
  const domainProgress = open.getByRole('progressbar', {name:'Ouverture du domaine'})
  await domainProgress.waitFor()
  await open.locator('.cfl-loading-wave').waitFor()
  assert.ok(await open.locator('.cfl-loading-meter').evaluate(el =>
    el.querySelector('strong')?.textContent === el.querySelector('progress')?.value + ' %'))
  const value = await domainProgress.evaluate(bar => bar.value)
  assert.ok(value > 0 && value < 100)
  assert.ok(await open.evaluate(dialog=>dialog.matches(':modal')))
  await page.keyboard.press('Tab')
  assert.ok(await open.evaluate(dialog=>dialog.contains(document.activeElement) || document.activeElement===document.body))
  await open.getByRole('button',{name:'Annuler'}).click()
  await open.waitFor({state:'hidden'})
  assert.match(await generatorButton(page,'Domaine').innerText(),/Algèbre/)
  await chooseFle()
  load.resolve()
  await open.waitFor({state:'hidden',timeout:60000})
  await page.locator('.worksheet-sheet:visible .fd-cards').first().waitFor()
  assert.equal(requests.filter(src=>src.includes('/catalogue-')).length,1)
  assert.deepEqual(errors,[])
  console.log('Changement de domaine bloquant, annulation et reprise validés')
  console.log('Progression et choix du domaine validés', values)

  // Start a fresh browser context to check the default path without a warm cache.
  const maths = await browser.newPage()
  maths.on('dialog', dialog => dialog.accept())
  await maths.context().addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const scripts = []
  maths.on('pageerror', error => errors.push(error.message))
  maths.on('request', request => {
    if (request.url().endsWith('.js')) scripts.push(new URL(request.url()).pathname)
  })
  await maths.goto(url + '/generateur')
  const domain = generatorButton(maths, 'Domaine')
  await domain.waitFor({ timeout: 60000 })
  assert.match(await domain.innerText(), /Algèbre/)
  // L’ouverture en algèbre ne dépend d’aucun autre domaine.
  for (const bank of ['registry','ecrits','ateliersPersonnalises','banks','grammar-data','tcf-data','phrases-data','approved-banks','vocab-registry','catalogue','sujets','banque']) {
    assert.ok(!scripts.some(path=>path.includes('/'+bank+'-')),bank)
  }
  const initialBytes = await maths.evaluate(() => performance.getEntriesByType('resource')
    .filter(entry => entry.name.endsWith('.js')).reduce((n, entry) => n + entry.decodedBodySize, 0))
  console.log('Octets JavaScript au démarrage en algèbre', initialBytes)
  async function select(label) {
    await domain.click()
    await maths.getByRole('option', { name: label, exact: true }).click()
    await domain.filter({ hasText: label }).waitFor()
    await maths.getByRole('dialog',{name:'Changement de domaine'}).waitFor({state:'hidden'})
    assert.deepEqual(errors, [])
  }
  // Plusieurs matières ont un fichier catalog. Compter seulement les nouveaux imports.
  const cold = scripts.length
  await select('ACM')
  assert.ok(scripts.slice(cold).some(path=>path.includes('/catalog-')))
  await select('Alphabétisation')
  await select('Gattegno')
  await select('Soutien FR')
  assert.ok(scripts.some(path => path.includes('/phrases-data-')))
  await generatorButton(maths, 'Thème').click()
  await maths.getByRole('option', { name: /^HarmoS/ }).first().click()
  await generatorButton(maths, 'Thème').filter({ hasText: 'HarmoS' }).waitFor()
  assert.ok(scripts.some(path => path.includes('/registry-')))
  await select('Calligraphie')
  assert.ok(scripts.some(path => path.includes('/vocab-registry-')))
  await select('Logistique AFP')
  assert.ok(scripts.some(path => path.includes('/approved-banks-')))
  await select('TCF CSC')
  assert.ok(scripts.slice(cold).some(path => path.includes('/tcf-data-')))
  assert.ok(scripts.slice(cold).some(path => path.includes('/loader-')))
  // Le menu de français a aussi un fichier communication. Le second
  // contient les supports des thèmes FLE et de Vie scolaire.
  const beforeFle = scripts.length
  await select('FLE A1')
  assert.ok(scripts.slice(beforeFle).some(path => path.includes('/communication-')))
  for (const bank of ['registry','ecrits','ateliersPersonnalises','banks','catalogue','sujets','banque'])
    assert.ok(scripts.some(path => path.includes('/'+bank+'-')), bank)
  assert.ok(scripts.some(path => path.includes('/catalogue-a1-')))
  assert.ok(scripts.some(path => path.includes('/banque-a1-')))
  assert.ok(!scripts.some(path => /\/(catalogue|banque)-(a2|b1)-/.test(path)))
  const before = scripts.length
  await select('Algèbre')
  await select('FLE A1')
  assert.equal(scripts.filter(path => path.includes('/registry-')).length, 1)
  assert.deepEqual(scripts.slice(before).filter(path=>/\/(registry|ecrits|loader|phrases-data|approved-banks|vocab-registry|catalogue|sujets|banque)-/.test(path)),[])
  console.log('Chargement à la demande et réutilisation des banques validés')

  await select('FLE A2')
  assert.ok(scripts.some(path => path.includes('/catalogue-a2-')))
  assert.ok(scripts.some(path => path.includes('/banque-a2-')))
  assert.ok(!scripts.some(path => /\/(catalogue|banque)-b1-/.test(path)))
  await select('FLE B1')
  assert.ok(scripts.some(path => path.includes('/catalogue-b1-')))
  assert.ok(scripts.some(path => path.includes('/banque-b1-')))
  for (const label of ['Géométrie', 'Grilles de cartes', 'Logique', 'Alicia',
    'Logistique CFC', 'Logistique Évaluation', 'Logistique PQ', 'TCF CFR', 'TCF B1', 'TCM CSC', 'TCM CFR', 'TPF', 'TPM']) {
    await select(label)
  }
  console.log('Navigation entre les domaines validée')

  // La liste ne doit pas ouvrir toutes les banques. Seule la fiche choisie les déclenche.
  // Connexion lente, puis interruption pendant l'import du module de la page.
  const attempt = await browser.newPage({viewport:{width:390,height:844}})
  attempt.on('pageerror', error => errors.push(error.message))
  await attempt.context().addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  await attempt.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'test-local'))
  await attempt.clock.install()
  const moduleRequest = Promise.withResolvers()
  await attempt.route('**/SavedFichesPage-*.js', route => moduleRequest.resolve(route), {times:1})
  let apiSlow = true
  await attempt.route('**/__test_api/fiches', route => {
    if (!apiSlow) return route.fulfill({json:{fiches:[]}})
  })
  const path = url + '/fiches?test=reprise'
  await attempt.goto(path,{waitUntil:'domcontentloaded'})
  await attempt.getByRole('status',{name:'Ouverture des fiches'}).waitFor()
  await attempt.clock.fastForward(13000)
  assert.equal(await attempt.getByRole('button',{name:'Réessayer'}).count(), 0)
  await attempt.locator('.cfl-loading-wave').waitFor()
  await (await moduleRequest.promise).abort('failed')
  await attempt.getByRole('alert').filter({hasText:'Impossible d’afficher cette page'}).waitFor()
  await attempt.getByRole('button',{name:'Réessayer'}).click()
  await attempt.locator('.fiches-page').waitFor()
  assert.equal(attempt.url(),path)
  await attempt.getByRole('status',{name:'Chargement des fiches'}).waitFor()
  await attempt.clock.fastForward(31000)
  await attempt.getByRole('alert').filter({hasText:'Le chargement des fiches prend trop de temps'}).waitFor()
  assert.equal(await attempt.locator('.fiches-empty').count(),0)
  apiSlow = false
  await attempt.getByRole('button',{name:'Réessayer'}).click()
  await attempt.locator('.fiches-empty').waitFor()
  await attempt.close()
  console.log('Reprise de la page après interruption sur mobile validée')

  const library = await browser.newPage()
  const traffic = []
  library.on('request', request => traffic.push(request.url()))
  library.on('pageerror', error => errors.push(error.message))
  await library.context().addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  await library.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'test-local'))
  const example = { id:'1', name:'Écoute du corps', domains:['fle-a1'], createdAt:'2026-01-01', updatedAt:'2026-01-01',
    recipe: {version:1, seed:42, institutional:{}, evalMode:false, pointsPerQuestion:1, libreMode:false, libreSnapshot:null,
      pages:[{domain:'fle-a1', topic:'sante-corps', exerciseType:'sante-corps-co-a1',
        count:2, columns:1, difficulty:'facile', santeListeningTrack:'phrases'}]} }
  const mixed = { ...example, id:'2', name:'Lectures A1 et A2', domains:['fle-a1','fle-a2'],
    recipe:{...example.recipe, pages:[
      {domain:'fle-a1',topic:'fle-a1-l01',exerciseType:'fle-a1-l01-salutations-lexique',
        difficulty:'moyen', count:1, columns:1, fleDossier:{part:'CE',scenario:22,group:1,step:{part:'CE',index:0,count:1}}},
      {domain:'fle-a2',topic:'fle-a2-l01',exerciseType:'fle-a2-l01-a2-l01Words',
        difficulty:'moyen', count:1, columns:1, fleDossier:{part:'CE',scenario:43,group:2,step:{part:'CE',index:0,count:1}}},
    ]} }
  await library.route('**/__test_api/fiches', route => route.fulfill({json:{fiches:[example, mixed]}}))
  await library.goto(url+'/fiches')
  const row = library.locator('.fiches-row').filter({hasText:example.name})
  await row.waitFor()
  assert.ok(!traffic.some(src => /\/(registry|ecrits|catalogue|sujets|banque)-/.test(src)))
  await row.getByRole('button',{name:'Ouvrir',exact:true}).click()
  await generatorButton(library,'Domaine').filter({hasText:'FLE A1'}).waitFor({timeout:60000})
  assert.ok(traffic.some(src => src.includes('/catalogue-a1-')))
  assert.ok(!traffic.some(src => src.includes('/catalogue-a2-')))
  await library.goto(url+'/fiches')
  await library.locator('.fiches-row').filter({hasText:mixed.name}).getByRole('button',{name:'Ouvrir',exact:true}).click()
  const sheets = library.locator('.worksheet-sheet')
  await sheets.filter({hasText:'Le pain de la pause'}).first().waitFor({timeout:60000})
  await sheets.filter({hasText:'Le coût des escaliers'}).first().waitFor({state:'attached'})
  assert.ok(traffic.some(src => src.includes('/catalogue-a2-')))
  assert.ok(!traffic.some(src => src.includes('/catalogue-b1-')))
  assert.deepEqual(errors,[])
  console.log('Chargement différé des fiches de la bibliothèque validé')
  await library.close()

  const mobile = await browser.newPage({viewport:{width:390,height:820},hasTouch:true})
  mobile.on('pageerror', error => errors.push(error.message))
  await mobile.context().addCookies([{name:'clairfle-fiche-access',value:'admin',url}])
  await mobile.goto(url+'/generateur')
  const mobileDomain = generatorButton(mobile,'Domaine')
  await mobileDomain.waitFor({timeout:60000})
  const outage = Promise.withResolvers()
  await mobile.route('**/approved-banks-*.js', async route => {
    await outage.promise
    await route.abort('failed')
  })
  await mobileDomain.tap()
  await mobile.getByRole('option',{name:'Logistique AFP',exact:true}).tap()
  const modal = mobile.getByRole('dialog',{name:'Changement de domaine'})
  await modal.waitFor()
  assert.ok(await modal.evaluate(el => {
    const box = el.getBoundingClientRect()
    return el.matches(':modal') && box.left >= 0 && box.right <= innerWidth && box.top >= 0 && box.bottom <= innerHeight
  }))
  outage.resolve()
  await mobile.getByRole('alert').filter({hasText:'Chargement impossible'}).waitFor()
  await modal.waitFor({state:'hidden'})
  assert.match(await mobileDomain.innerText(),/Algèbre/)
  await mobileDomain.tap()
  await mobile.getByRole('option',{name:'Géométrie',exact:true}).tap()
  await mobileDomain.filter({hasText:'Géométrie'}).waitFor()
  await modal.waitFor({state:'hidden'})
  assert.equal(await mobile.getByRole('alert').filter({hasText:'Chargement impossible'}).count(),0)
  assert.deepEqual(errors,[])
  console.log('Mobile, coupure réseau, conservation de la fiche et changement suivant validés')
  await mobile.close()

  // Sans accès à l’algèbre, la première banque doit être prête dès la première fiche.
  const limited = await browser.newPage()
  const partial = {...user, domains:['fle-a1']}
  limited.on('pageerror', error => errors.push(error.message))
  await limited.route('**/__test_api/auth/login', route => route.fulfill({
    json: {user:partial, token:'cfu_'+'b'.repeat(64), expiresAt:Date.now()+3600000},
  }))
  await limited.route('**/__test_api/auth/me', route => route.fulfill({json:{user:partial}}))
  await limited.goto(url+'/acces')
  await limited.getByLabel('Adresse e-mail professionnelle').fill('alex')
  await limited.getByLabel('Mot de passe',{exact:true}).fill('test-local')
  await limited.getByRole('button',{name:'Continuer vers les fiches'}).click()
  // Le sélecteur de domaine est masqué quand le compte n’en a qu’un.
  await limited.locator('.worksheet-sheet:visible .fd-cards').first().waitFor({timeout:60000})
  assert.match(await limited.locator('.worksheet-sheet:visible').first().innerText(),/bonjour/i)
  assert.deepEqual(errors,[])
  console.log('Compte limité au FLE A1 validé')
} finally {
  await browser.close()
  await server.close()
}
