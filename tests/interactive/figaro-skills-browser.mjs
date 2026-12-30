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
      const intro = '**/ex4-intro.mp3'
      if (skill === 'co-scenes') await page.route(intro, route => route.abort())
      await click('Atelier guidé')
      if (skill === 'co-scenes') {
        await page.getByText('Activités concernées · 1').waitFor()
        assert.equal(await page.locator('.fg-workshop').count(),0)
        await page.unroute(intro)
        await click('Réessayer')
      }
      await page.locator('.fg-workshop').waitFor()
      assert.equal(await page.locator('.fg-workshop details').getAttribute('open'), null)
      if (skill === 'co-scenes') {
        assert.equal(await page.locator('.fg-task-pictures strong').count(),6)
        const cells = await page.locator('.fg-dialogues > div').evaluateAll(items => items.map(e => [e.offsetLeft, e.offsetTop]))
        assert.equal(new Set(cells.map(([x]) => x)).size,2)
        assert.equal(new Set(cells.map(([,y]) => y)).size,3)
        assert.equal(await page.locator('.fg-task-pictures .ci-image-zoom img[src^="blob:"]').count(),6)
        await context.setOffline(true)
        await click('Écouter les quatre dialogues')
        await page.waitForFunction(() => document.querySelector('audio')?.currentTime > 0)
        await click('Mettre en pause')
        const player = page.locator('audio')
        const stopped = await player.evaluate(a => [a.paused, a.currentTime])
        assert.ok(stopped[0] && stopped[1] > 0)
        await click('Reprendre l’écoute')
        await page.waitForFunction(t => document.querySelector('audio')?.currentTime > t, stopped[1])
        const tracks = []
        for (let part = 0; part < 30; part++) {
          await page.waitForFunction(index => {
            const audio = document.querySelector('audio')
            return Number(audio.dataset.part) === index && !audio.paused && audio.readyState >= 2
          },part,{ timeout:5000 })
          const src = await player.evaluate(a => {
            a.currentTime = a.duration - 0.05
            return a.currentSrc
          })
          assert.match(src,/^blob:/)
          tracks.push(src)
        }
        await page.getByText('Écoute terminée.').waitFor({timeout:5000})
        assert.equal(await page.getByRole('button',{name:'Écouter les quatre dialogues'}).count(),0)
        const documents = [4,11,18,25]
        assert.equal(new Set(documents.map(i => tracks[i])).size,4)
        for (const i of documents) assert.equal(tracks[i],tracks[i+3])
        await context.setOffline(false)
      }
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
