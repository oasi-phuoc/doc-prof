import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
try {
  const page = await browser.newPage({ viewport:{ width:360, height:820 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('request', () => errors.push('Connexion externe'))
  const documentText = await readFile(new URL('../../docs/jouer-en-classe/figaro/Essai-en-classe.html',import.meta.url),'utf8')
  await page.setContent(documentText)
  const status = () => page.locator('#decision').getAttribute('data-code')
  assert.equal(await status(),'wait')
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  const print = async (path) => {
    const pdf = await page.pdf({ path, preferCSSPageSize:true, printBackground:true })
    assert.equal((pdf.toString('latin1').match(/\/Type\s*\/Page\b/g) ?? []).length,4)
  }
  await print(process.argv.includes('--pdf') ? 'docs/jouer-en-classe/figaro/Essai-en-classe.pdf' : undefined)
  // Synthetic observations test strict thresholds and incomplete fields.
  // No data is persisted or sent, and this fixture never counts as a field trial.
  await page.evaluate(() => {
    for (const element of document.querySelectorAll('input,select')) {
      element.value = element.tagName === 'SELECT' ? 'yes' : element.type === 'number' ? '42' : 'Exemple'
    }
    const times = document.querySelectorAll('#teachers input[type=number]')
    times[4].value='60'
    document.querySelector('#phone input[type=number]').value='8000'
    const local = document.querySelectorAll('#phone-table td:nth-child(3) input')
    local[0].value = '700'
    local[1].value = '149'
    document.dispatchEvent(new Event('input'))
  })
  assert.equal(await status(),'review')
  assert.match(await page.locator('#teachers-summary').textContent(),/4 \/ 5/)
  assert.match(await page.locator('#phone-summary').textContent(),/149 ms/)
  await print()
  const time = page.locator('#phone-table td:nth-child(3) input').nth(1)
  await time.fill('150')
  assert.equal(await status(),'stop')
  await time.fill('')
  assert.equal(await status(),'wait')
  await time.fill('149')
  const seconds = page.locator('#teachers input[type=number]').first()
  await seconds.fill('60')
  assert.equal(await status(),'stop')
  await seconds.fill('59.9')
  assert.equal(await status(),'review')
  await page.locator('#checks-table select').last().selectOption('no')
  assert.equal(await status(),'stop')
  await page.reload()
  await page.setContent(documentText)
  assert.equal(await status(),'wait')
  assert.deepEqual(errors,[])
  console.log('Essai Figaro · quatre pages, relevés incomplets, seuils, contrôle bloquant et absence de requête externe vérifiés.')
} finally { await browser.close() }
