import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import a1 from '../../src/grammaire/theory/fle/a1.json' with { type: 'json' }
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const page = await context.newPage()
  page.on('pageerror', error => console.error(error.message))
  page.on('console', m=>{if(m.type()==='error') console.error(m.text().slice(0,300))})
  page.setDefaultTimeout(180000)
  await page.goto(url + '/generateur', { waitUntil: 'domcontentloaded' })
  await generatorButton(page, 'Domaine').click()
  await page.getByRole('option', { name: 'FLE A1', exact: true }).click()
  await page.getByRole('button', { name: 'Guide et dossier de la leçon' }).click()
  const dialog = page.getByRole('dialog', { name: 'Cours FLE' })
  const click = name => dialog.getByRole('button', { name, exact: true }).click()
  const choose = (name, value) => dialog.getByRole('combobox', { name, exact: true }).selectOption(value)
  await click('Présentation')
  assert.equal(await dialog.locator('article h2').first().innerText(), 'Faire connaissance')
  await page.evaluate(() => {
    window.print = () => {
      const stack = document.querySelector('.fle-stack')
      stack.dataset.audit = JSON.stringify([...stack.children].map(el=>({
        cls:el.className,
        header: el.querySelector('header')?.textContent ?? '',
        missing:[...el.querySelectorAll('img')].filter(img=>!img.naturalWidth).length,
        overflow:Math.ceil(el.scrollHeight - el.clientWidth*297/210),
        tooWide:el.scrollWidth - el.clientWidth,
        answers:/Corrigé|✓|Message à lire deux fois|Exemple de dialogue/.test(el.innerText)
      })))
    }
  })
  for (const [id,sheets] of Object.entries(Object.groupBy(a1, sheet => sheet.course))) {
    await choose('Leçon',id)
    await dialog.locator('.fle-stack').evaluate(el=>delete el.dataset.audit)
    await click('Imprimer le dossier élève')
    const result = await dialog.locator('[data-audit]').getAttribute('data-audit',{timeout:10000})
    const pages=JSON.parse(result)
    const issues=pages.filter(p=>p.answers||p.missing||p.tooWide>1||p.overflow>3)
    console.log(id,pages.length,JSON.stringify(issues))
    assert.deepEqual(issues, [],id)
    for (const skill of ['Compréhension orale','Compréhension écrite','Production orale','Production écrite']) {
      assert.equal(pages.filter(p => p.header.includes(skill)).length, 1, id + ' · ' + skill)
    }
    assert.equal(pages.filter(p=>p.cls.includes('fle-theory-sheet')).length,2*sheets.length)
  }
} finally { await browser.close() }
