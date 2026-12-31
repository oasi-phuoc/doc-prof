import assert from 'node:assert/strict'
import { chromium } from 'playwright'

// The release fallback is a generator build with the pilot switch turned off.
const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5222'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const context = await browser.newContext({ viewport:{ width:1366,height:900 } })
  await context.addCookies([{ name:'clairfle-fiche-access', value:'admin', url:base }])
  await context.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'figaro-test-local'))
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(240000)
  const recipe = { version:1,seed:13,evalMode:false,pointsPerQuestion:1,institutional:{},
    libreMode:false,libreSnapshot:null,pages:[{ domain:'algèbre',topic:'comparaison',
      exerciseType:'nombres-comparer',difficulty:'facile',count:6,columns:2 }] }
  const sheet = { id:'local',name:'Comparaisons',domains:['algèbre'],createdAt:'v1',updatedAt:'v1',recipe }
  const calls = []
  await page.route('**/fiches', route => {
    if (route.request().isNavigationRequest()) return route.continue()
    calls.push(route.request().method())
    return route.fulfill({json:{fiches:[sheet]}})
  })
  await page.goto(base+'/fiches',{ waitUntil:'domcontentloaded' })
  const open = page.getByRole('button',{ name:'Ouvrir',exact:true })
  await open.waitFor()
  // The saved library has an older independent game. Turning the flag off
  // must leave this route in place rather than delete the historical action.
  await page.getByRole('button',{name:'Jouer cette fiche',exact:true}).click()
  await page.waitForURL(base+'/interactif/local')
  await page.goBack()
  await page.waitForURL(base+'/fiches')
  await open.click()
  await page.waitForURL(base+'/generateur')
  const play = page.getByRole('button',{ name:'Jouer en classe',exact:true })
  await play.waitFor()
  assert.equal(await play.isDisabled(),true)
  await page.setViewportSize({ width:390,height:844 })
  await page.locator('.generator-mobile-menu-button').click()
  const compact = page.getByRole('dialog').getByRole('button',{name:'Jouer en classe',exact:true})
  await compact.waitFor()
  assert.equal(await compact.isDisabled(),true)
  assert.equal(await page.getByText('Jouer cette fiche',{exact:true}).count(),0)
  assert.equal(await page.locator('a[href="/interactif/figaro"]').count(),0)
  assert.ok(calls.length && calls.every(method => method === 'GET'))
  assert.equal(await page.evaluate(() => Object.keys(localStorage).some(key => key.startsWith('clairfle.figaro.'))),false)
  assert.deepEqual(errors,[])
  console.log('Pilote désactivé, ouverture habituelle, boutons inactifs sur ordinateur et téléphone vérifiés.')
} finally {
  await browser.close()
}
