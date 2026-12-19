// LOGISTIQUE_TEST_URL permet de réutiliser un serveur Vite déjà lancé.
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { generatorButton } from '../generator-controls.mjs'

const require = createRequire(import.meta.url)
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const { logistiqueTypes } = load(root + '/src/logistique/catalog.ts')
const { generateLogistique } = load(root + '/src/logistique/generate.ts')
const { LogistiqueWorkshop } = load(root + '/src/components/item-view/logistique-atelier.tsx')
const baseURL = process.env.LOGISTIQUE_TEST_URL ?? 'http://127.0.0.1:5197'
const server = process.env.LOGISTIQUE_TEST_URL ? null : await createServer({
  server: { host: '127.0.0.1', port: 5197, strictPort: true, hmr: false, watch: null },
})
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 1024 } })
await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
const config = type => ({ domain: type.domain, topic: type.topic, exerciseType: type.id, count: 1, columns: 1, difficulty: 'moyen' })
const sample = config(logistiqueTypes.find(t => t.id === 'log-cfc-308-atelier'))
const cases = []
const seen = new Set()
for (const type of logistiqueTypes.filter(t => t.kind === 'atelier')) {
  for (const format of ['fiche', 'texte', 'situation', 'grille']) {
    for (const { logistiqueWorkshopPage: page } of generateLogistique({ ...config(type), logistiqueWorkshop: { format } }, 42).items) {
      for (const answers of [false, true]) {
        const id = [type.diploma, format === 'grille' ? page.grid.name : type.module, page.face, answers].join('/')
        if (seen.has(id)) continue
        seen.add(id)
        cases.push({ id, html: renderToStaticMarkup(createElement(LogistiqueWorkshop, { page, answers })), back: page.face === 'verso' })
      }
    }
  }
}

try {
  await server?.listen()
  for (const sheetFormat of ['a4-portrait', 'a5-double-landscape']) {
    const p = await context.newPage()
    const errors = []
    p.on('pageerror', error => errors.push(error.message))
    p.setDefaultTimeout(9000)
    await p.addInitScript(({ sample, sheetFormat }) => {
      history.replaceState({ ...history.state, clairfleFiche: { name: 'Test atelier', id: null, recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
        libreSnapshot: null, sheetFormat, pages: [sample],
      } } }, '')
    }, { sample, sheetFormat })
    await p.goto('/generateur', { waitUntil: 'domcontentloaded' })
    const preview = p.locator('#activity-preview .sheet-preview-wrap').first()
    const recto = preview.locator('.log-atelier[data-face=recto]').first()
    await recto.waitFor({ timeout: 170000 })
    await p.evaluate(() => document.fonts.ready)
    await recto.locator('img').evaluate(img => img.decode())
    assert((await preview.locator('.doc-header-course').first().innerText()).toLowerCase().includes('logistique'))
    assert.equal(await preview.locator('.atelier-solution').count(), 0)
    const printed = p.locator('.print-only-sheets')
    await printed.locator('.atelier-solution').first().waitFor({ state: 'attached' })
    await p.emulateMedia({ media: 'print' })
    const printStats = await printed.locator('.worksheet-sheet').evaluateAll(sheets => sheets.map(sheet => ({
      faces: [...sheet.querySelectorAll('.log-atelier')].map(article => article.dataset.face),
      solutions: sheet.querySelectorAll('.atelier-solution').length,
      gaps: [...sheet.querySelectorAll('.log-atelier')].map(article => {
        const panel = article.closest('.a5-half') ?? sheet
        const end = Math.max(...Array.from(article.children, el => el.getBoundingClientRect().bottom))
        return panel.querySelector('.doc-footer').getBoundingClientRect().top - end
      }),
    })))
    const copies = sheetFormat === 'a4-portrait' ? 1 : 2
    assert.deepEqual(printStats.map(s => s.faces), ['recto', 'verso', 'verso'].map(face => Array(copies).fill(face)))
    assert.deepEqual(printStats.map(s => s.solutions), [0, 0, 2 * copies])
    assert(printStats.every(s => s.gaps.every(gap => gap >= 25)), JSON.stringify(printStats))
    await p.emulateMedia({ media: 'screen' })
    if (process.env.ATELIER_CAPTURE) {
      await preview.locator('.worksheet-sheet').first().screenshot({ path: process.env.ATELIER_CAPTURE + sheetFormat + '-front.png' })
      await preview.locator('.worksheet-sheet').last().screenshot({ path: process.env.ATELIER_CAPTURE + sheetFormat + '-back.png' })
    }
    // Mesurer les supports dans les vrais gabarits, sans remonter l’application à chaque module.
    const results = await preview.evaluate((wrap, samples) => {
      const panels = [...wrap.querySelectorAll(wrap.querySelector('.a5-half') ? '.a5-half' : '.worksheet-sheet')]
      const fronts = [panels[0], panels.at(-1)]
      const clones = fronts.map(el => {
        const copy = el.cloneNode(true)
        copy.style.position = 'absolute'
        copy.style.visibility = 'hidden'
        el.after(copy)
        return copy
      })
      try {
        return samples.map(({ id, html, back }) => {
          const panel = clones[Number(back)]
          const activity = panel.querySelector('.has-log-atelier')
          activity.querySelector('.log-atelier').outerHTML = html
          const article = activity.querySelector('.log-atelier')
          const scale = panel.getBoundingClientRect().height / panel.offsetHeight
          const end = Math.max(...Array.from(article.children, el => el.getBoundingClientRect().bottom))
          const gap = (panel.querySelector('.doc-footer').getBoundingClientRect().top - end) / scale
          return { id, gap: Math.floor(gap), overflow: article.scrollWidth - article.clientWidth }
        })
      } finally { clones.forEach(el => el.remove()) }
    }, cases)
    console.log(sheetFormat, results.length, results.toSorted((a, b) => a.gap - b.gap).slice(0, 4))
    const failures = results.filter(item => item.gap < 25 || item.overflow > 1)
    if (failures.length) {
      console.log('À corriger', failures.length, failures.slice(0, 5))
      process.exitCode = 1
    }
    const editor = p.locator('#activity-editor')
    await recto.locator('[data-atelier-field=action]').click()
    const action = editor.locator('[data-atelier-input=action]')
    await action.waitFor()
    assert(await action.evaluate(el => document.activeElement === el))
    await action.fill('Comparez les deux masses.')
    await recto.getByText('Comparez les deux masses.').waitFor()
    await p.locator('#tab-exercise').click()
    const select = async name => {
      await generatorButton(editor, 'Support de l’atelier').click()
      await p.getByRole('option', { name, exact: true }).click()
    }
    await select('Mots croisés du thème')
    await preview.locator('.atelier-crossword').first().waitFor()
    assert.equal(await preview.locator('.atelier-key').count(), 0)
    await select('Mini-cas professionnel')
    await preview.locator('[data-atelier-field=documentB]').first().waitFor()
    if (process.env.ATELIER_CAPTURE) {
      await preview.locator('.worksheet-sheet').first().screenshot({ path: process.env.ATELIER_CAPTURE + sheetFormat + '-case.png' })
    }
    await select('Texte à trous')
    await editor.getByLabel('Afficher la liste de mots mélangés').check()
    await preview.locator('.atelier-words').first().waitFor()
    await select('Fiche recto verso')
    await recto.getByText('Comparez les deux masses.').waitFor()
    await p.locator('#tab-exercise').click()
    const changeModule = async accept => {
      p.once('dialog', dialog => accept ? dialog.accept() : dialog.dismiss())
      await generatorButton(editor, 'Module').click()
      await p.getByRole('option', { name: /^307 —/ }).click()
    }
    await changeModule(false)
    await recto.getByText('Comparez les deux masses.').waitFor()
    await changeModule(true)
    await recto.getByText(/Module 307/).waitFor()
    assert.equal(await recto.getByText('Comparez les deux masses.').count(), 0)
    assert(await editor.getByLabel('Afficher la liste de mots mélangés').isChecked())
    for (const name of ['Théorie I', 'Atelier pratique']) {
      await generatorButton(editor, 'Type d’exercice').click()
      await p.getByRole('option', { name, exact: true }).click()
      if (name === 'Théorie I') await recto.waitFor({ state: 'detached' })
    }
    await recto.getByText(/Module 307/).waitFor()
    assert.deepEqual(errors, [])
    await p.close()
  }
} finally { await browser.close(); await server?.close() }
