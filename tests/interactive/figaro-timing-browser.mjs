// Local, repeatable rendering sample. This is not a physical classroom benchmark.
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
const base = process.env.INTERACTIVE_TEST_URL ?? 'http://127.0.0.1:5180'
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
const p95 = values => Math.round(values.slice().sort((a,b) => a - b)[Math.ceil(values.length * .95) - 1])
try {
  for (const [width,height] of [[360,820],[1366,768]]) {
    const context = await browser.newContext({ viewport:{ width,height } })
    await context.addCookies([{name:'clairfle-fiche-access',value:'admin',url:base}])
    const page = await context.newPage()
    await page.goto(base + '/interactif/figaro',{waitUntil:'domcontentloaded',timeout:180000})
    await page.getByRole('button',{name:'En solo'}).click()
    const data = await page.evaluate(async () => {
      const paint = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      const run = async (name, ready) => {
        const action = [...document.querySelectorAll('main button')].find(b => b.textContent.includes(name) && b.getClientRects().length)
        if (!action || action.disabled) throw Error('Commande indisponible · ' + name)
        const started = performance.now()
        action.click()
        await paint()
        while (!ready()) {
          if (performance.now() - started > 30000) throw Error('Délai dépassé · ' + name)
          await paint()
        }
        return performance.now() - started
      }
      const initial = () => !!document.querySelector('.fg-start button')
      const asking = () => !!document.querySelector('.fg-choices button')
      const attempts = []
      for (let i = 0; i < 21; i++) {
        const start = await run('Essayer Figaro', asking)
        const choice = document.querySelector('.fg-choices button').textContent
        const answer = await run(choice, () => !!document.querySelector('.fg-energy'))
        const action = await run('Attaquer', () => !document.querySelector('.fg-energy'))
        const next = await run('Question suivante', asking)
        await run('Quitter l’essai', initial)
        attempts.push({ start,answer,action,next })
      }
      return attempts
    })
    assert.equal(data.length,21)
    const [first,...samples] = data
    console.log(JSON.stringify({ chromium: browser.version(), width, height, samples:samples.length,
      firstDemo:Math.round(first.start), p95ms:Object.fromEntries(Object.keys(first).map(k=>[k,p95(samples.map(s=>s[k]))])) }))
    await context.close()
  }
} finally { await browser.close() }
