import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { generatorButton } from '../generator-controls.mjs'

const base = 'http://127.0.0.1:5267'
const server = await createServer({
  server: { host: '127.0.0.1', port: 5267, strictPort: true, watch: null, hmr: false },
})
let browser
try {
  await server.listen()
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL: base, viewport: { width: 1440, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await context.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'reading-series-test'))
  const page = await context.newPage()
  page.setDefaultTimeout(60000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/generateur')
  async function select(label, choice) {
    await generatorButton(page, label).click()
    await page.getByRole('option', { name: choice, exact: typeof choice === 'string' }).click()
  }
  function tab(p, label) {
    return p.getByRole('group', { name: 'Feuilles', exact: true }).getByRole('button', { name: `Page ${label}`, exact: true })
  }
  async function hasSeries(p, pages, title) {
    await tab(p, pages).waitFor()
    const group = p.getByRole('group', { name: 'Feuilles', exact: true })
    assert.equal(await group.getByRole('button', { name: /^Page \d+$/ }).count(), pages)
    assert.equal(await tab(p, 1).getAttribute('aria-pressed'), 'true')
    if (title) {
      const preview = p.locator('.a4-frame .worksheet-sheet').first()
      await preview.getByText(title, { exact: true }).waitFor()
    }
  }
  for (const [label, pages, consonants, letter] of [
      [/Soutien (FR|français)/i, 13, 'Consonnes I', 'I'],
      ['Alphabétisation', 10, 'Consonnes qui claquent', 'I'],
    ]) {
    await select('Domaine', label)
    await hasSeries(page, pages, 'Lettre A et le son /a/')
    const preview = page.locator('#activity-preview .a4-frame').first()
    await preview.getByText('Des syllabes et des mots', { exact: true }).waitFor()
    assert.equal(await preview.locator('.sound-memo-row').count(), 5)
    const examples = await preview.locator('.sound-memo-word').allTextContents()
    await tab(page, 2).click()
    await preview.getByText('Exercice 1', { exact: true }).waitFor()
    const words = await preview.locator('.vocab-card-word').allTextContents()
    assert.equal(words.length, 12)
    assert(!words.some(word => examples.includes(word)))
    if (label === 'Alphabétisation') {
      await tab(page, 4).click()
      const inputs = page.getByLabel('Nombre de mots', { exact: true })
      const cells = preview.locator('.mark-letter-grid').first().locator('.mark-letter-cell')
      assert.equal(await inputs.inputValue(), '8')
      await inputs.fill('14')
      await inputs.press('Enter')
      await cells.nth(13).waitFor()
      assert.equal(await cells.count(), 14)
      assert.equal(await preview.locator('.mark-letter-grid').last().locator('.mark-letter-cell').count(), 8)
      const clearance = await preview.locator('.worksheet-sheet').first().evaluate(sheet => {
        const bottom = [...sheet.querySelectorAll('.mark-letter-cell')].at(-1).getBoundingClientRect().bottom
        return (sheet.querySelector('footer').getBoundingClientRect().top - bottom) * sheet.offsetWidth / sheet.getBoundingClientRect().width
      })
      assert(Math.abs(clearance - 50) < 1, String(clearance))
    }
    await tab(page, 5).click()
    await select('Lettre', letter)
    await hasSeries(page, pages, 'Lettre I et le son /i/')
    await tab(page, 4).click()
    await select('Thème', consonants)
    await hasSeries(page, pages, 'Lettre B et le son /b/')
    await select('Lettre', 'C')
    const sound = page.getByRole('group', { name: 'Son de la lettre' })
    assert.match(await sound.getByRole('button', { name: '/k/', exact: true }).getAttribute('class'), /(?:^|\s)active(?:\s|$)/)
    await tab(page, 6).click()
    await sound.getByRole('button', { name: '/s/', exact: true }).click()
    await hasSeries(page, pages)
    assert.match(await sound.getByRole('button', { name: '/s/', exact: true }).getAttribute('class'), /(?:^|\s)active(?:\s|$)/)
    if (typeof label === 'string') {
      await select('Thème', 'Les phrases')
      await hasSeries(page, 4)
    }
    console.log(pages+' pages sur A, puis série complète au changement de lettre, de thème et de son')
  }
  for (const [domain, topic, prefix] of [
    ['soutien-fr', 'soutien-voyelles', 'soutien'],
    ['alphabetisation', 'alpha-voyelles', 'alpha'],
  ]) {
    const savedPage = await context.newPage()
    await savedPage.addInitScript(({ domain, topic, prefix }) => {
      history.replaceState({ ...history.state, clairfleFiche: {
        id: 'lecture-test', name: 'Fiche Y existante', recipe: {
          version: 1, seed: 42, institutional: { documentTitle: 'Fiche Y existante' }, evalMode: false,
          pointsPerQuestion: 1, libreMode: false, libreSnapshot: null, printCorrections: false, sheetFormat: 'a4-portrait',
          pages: [{ domain, topic, exerciseType: `${prefix}-y-mots`, count: 4, columns: 3, difficulty: 'facile' }],
        },
      } }, '')
    }, { domain, topic, prefix })
    await savedPage.goto('/generateur')
    await hasSeries(savedPage, 1, 'Fiche Y existante')
    assert.match(await generatorButton(savedPage, 'Lettre').innerText(), /Y/)
    await savedPage.close()
  }
  assert.deepEqual(errors, [])
  console.log('Les deux fiches enregistrées restent sur Y et conservent leur page.')
} finally {
  await browser?.close()
  await server.close()
}
