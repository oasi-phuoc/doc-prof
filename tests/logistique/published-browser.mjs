import { generatorButton } from '../generator-controls.mjs'
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { readLogistiqueGeneratedBank } from '../../scripts/logistique-reference-blocks.mjs'

const plan = JSON.parse(await readFile(new URL('../../docs/logistique/preparation/references-illustrees-v002.json', import.meta.url), 'utf8'))
const curriculum = JSON.parse(await readFile(new URL('../../src/logistique/curriculum.generated.json', import.meta.url), 'utf8'))
const preparation = new URL('../../docs/logistique/preparation/', import.meta.url)
const requestedModules = process.argv.slice(2)
const photoFiles = (await readdir(preparation)).filter((file) => /^\d{3}-v00[2-9]\.json$/.test(file)
  && (!requestedModules.length || requestedModules.includes(file.slice(0, 3)))).sort()
const photoPlans = new Map(await Promise.all(photoFiles.map(async (file) => [
  file.slice(0, 3),
  JSON.parse(await readFile(new URL(file, preparation), 'utf8')),
])))
const imageCount = (blocks) => blocks.reduce((total, block) =>
  total + (block.kind === 'image' ? 1 : block.kind === 'image-row' ? block.cells.length : 0), 0)
const theories = new Map(photoFiles.map((file) => {
  const bank = new URL('../../src/logistique/banks/module-' + file.replace(/\.json$/, '.generated.ts'), import.meta.url)
  const modules = readLogistiqueGeneratedBank(bank)
  return [file.slice(0, 3), modules.find(({ kind }) => kind === 'theorie')]
}))
const revisedCourses = ['105', '405'].filter((code) => theories.has(code))
if (revisedCourses.length) {
  const require = createRequire(import.meta.url)
  const { load, root } = require('../../scripts/gattegno-loader.cjs')
  const { currentLogistiquePublication } = load(root + '/src/logistique/approved-banks.ts')
  for (const code of revisedCourses) {
    theories.set(code, currentLogistiquePublication.units.find(({ kind, module }) => kind === 'theorie' && module === code))
  }
}
assert(requestedModules.every((module) => photoPlans.has(module)), 'Module illustré inconnu')
const externalUrl = process.env.LOGISTIQUE_TEST_URL
const base = externalUrl ?? 'http://127.0.0.1:5190'
const server = externalUrl ? null : await createServer({ server: { host: '127.0.0.1', port: 5190, strictPort: true, hmr: false, watch: null } })
let browser
try {
  await server?.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ viewport: { width: 1366, height: 1000 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await context.addInitScript(() => { Math.random = () => 0 })
  const page = await context.newPage()
  await page.clock.setFixedTime(20261126)
  page.setDefaultTimeout(90000)
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('dialog', async (dialog) => {
    assert.match(dialog.message(), /^Changer de domaine remplacera les activités/)
    await dialog.accept()
  })
  const sheet = page.locator('.a4-frame .worksheet-sheet').first()

  async function select(label, choice) {
    await generatorButton(page, label).click()
    await page.getByRole('option', { name: choice, exact: true }).click()
  }

  async function inspectPrint(label) {
    await page.emulateMedia({ media: 'print' })
    const printed = page.locator('.print-only-sheets .worksheet-sheet')
    await printed.first().waitFor()
    await page.evaluate(() => document.fonts.ready)
    const pages = await printed.evaluateAll(async (elements) => {
      await Promise.all(elements.flatMap((element) => [...element.querySelectorAll('img')]).map((img) => img.decode()))
      return elements.map((element) => {
        const bounds = element.getBoundingClientRect()
        const items = [...element.querySelectorAll('.exercise-item, .logistique-glossary-table tbody tr')]
        const body = element.querySelector('.sheet-body').getBoundingClientRect()
        const lastBottom = Math.max(...items.map((item) => item.getBoundingClientRect().bottom))
        const footer = element.querySelector('.doc-footer')
        const wraps = [...element.querySelectorAll('.logistique-theory-wrap')].map((wrap) => {
          const figure = wrap.querySelector('figure')
          const image = figure.getBoundingClientRect()
          const paragraph = wrap.querySelector('.theory-paragraph')
          const range = document.createRange()
          range.selectNodeContents(paragraph)
          const beside = [...range.getClientRects()].filter((line) =>
            line.width > 0 && line.top < image.bottom && line.bottom > image.top)
          const onLeft = wrap.classList.contains('is-left')
          return beside.length > 0 && beside.every((line) => onLeft ? line.left > image.right : line.right < image.left)
            && parseFloat(getComputedStyle(figure).borderRightWidth) > 0
        })
        return {
          height: bounds.height,
          count: items.length,
          reserve: Math.min(body.bottom, footer?.getBoundingClientRect().top ?? bounds.bottom) - lastBottom,
          images: element.querySelectorAll('.exercise-item img').length,
          numbers: items.flatMap((item) => [...item.querySelectorAll('.item-number')].map((label) => parseInt(label.textContent, 10))),
          wraps,
        }
      })
    })
    assert(pages.every(({ height }) => Math.abs(height - 1122.52) < 3), label + ' A4')
    assert(pages.every(({ reserve }) => reserve >= 25), label + ' reserve: ' + JSON.stringify(pages))
    assert(pages.every(({ wraps }) => wraps.every(Boolean)), label + ' habillage des images')
    const printText = await page.locator('.print-only-sheets').innerText()
    await page.emulateMedia({ media: 'screen' })
    return { pages, printText }
  }

  async function verifyPdf(label) {
    await page.emulateMedia({ media: 'print' })
    try {
      await page.evaluate(async () => {
        await document.fonts.ready
        await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
      })
      const pdf = await page.pdf({ preferCSSPageSize: true })
      assert.equal(pdf.subarray(0, 4).toString(), '%PDF')
    } catch (error) {
      throw new Error(`Impression PDF du ${label}`, { cause: error })
    } finally {
      await page.emulateMedia({ media: 'screen' })
    }
  }

  async function verifyHistoryTable() {
    const tables = page.locator('.print-only-sheets .theory-image-table')
    const stages = tables.filter({ has: page.locator('figcaption strong', { hasText: /^Chasser$/ }) })
    assert.deepEqual(await stages.locator('figcaption strong').allTextContents(), ['Chasser', 'Transformer', 'Consommer'])
    assert.equal(await stages.locator('img').count(), 3)
    const chain = tables.filter({ has: page.locator('figcaption strong', { hasText: /^Approvisionnement$/ }) })
    assert.deepEqual(await chain.locator('figcaption strong').allTextContents(), ['Approvisionnement', 'Production', 'Distribution'])
    assert.equal(await chain.locator('img').count(), 3)
    for (const route of ['soie', 'ambre']) {
      assert.equal(await page.locator(`.print-only-sheets img[src$="log-101-carte-${route}-v004.webp"]`).count(), 1)
    }
    const dates = (await tables.locator('figcaption strong').allTextContents()).filter((label) => /\d{4}/.test(label))
    assert.deepEqual(dates, [
      '1804', 'Années 1870', '1896', '1907', '1944', '1948', '1949', 'Années 1950',
      'Milieu des années 1950', '1956', 'Années 1960', '1980', '1992', 'Décembre 2020',
    ])
  }

  async function verifyObjectives() {
    const printed = page.locator('.print-only-sheets')
    const diagram = printed.locator('img[src$="log-103-objectifs-schema-v004.webp"]')
    assert.equal(await diagram.count(), 1)
    assert.match(await diagram.getAttribute('alt'), /disponibilité de livraison.*exigences de capital.*minimisation des coûts/)
    const rows = printed.locator('.theory-image-table[aria-label*="B de la logistique"]')
    assert.deepEqual(await rows.locator('caption').allTextContents(), ['Les 6 B de la logistique', 'Les 2 B complémentaires'])
    assert.equal(await rows.locator('img[src$=".webp"]').count(), 8)
  }

  await page.goto(base + '/generateur')
  await sheet.waitFor()
  for (const diploma of ['CFC', 'AFP']) {
    await select('Domaine', 'Logistique ' + diploma)
    let currentTheme = '100'
    for (const { module, figures } of requestedModules.length ? [] : plan.modules) {
      const { title, theme, year } = curriculum.modules.find(({ code }) => code === module)
      if (!year[diploma]) continue
      if (theme !== currentTheme) {
        await select('Thème', theme + ' — ' + curriculum.themes.find(({ code }) => code === theme).title)
        currentTheme = theme
      }
      await select('Sous-thème', module + ' — ' + title)
      await select('Type d’exercice', 'Objectifs et aperçu')
      await sheet.getByText('Objectifs et aperçu : module ' + module, { exact: true }).waitFor()
      const intro = await inspectPrint(`${module} ${diploma} objectifs et aperçu`)
      assert.equal(intro.pages.length, 1, `${module} ${diploma} objectifs et aperçu : ${JSON.stringify(intro.pages)}`)
      assert.match(intro.printText, /Objectifs/)
      assert.match(intro.printText, /Aperçu du module/)
      assert.doesNotMatch(intro.printText, /EnterSite|ASFL|SVBL|^Source$/im)

      await select('Type d’exercice', 'Théorie')
      await sheet.getByText('Théorie : module ' + module, { exact: true }).waitFor()
      const theory = await inspectPrint(`${module} ${diploma} théorie`)
      const expectedImages = theories.has(module) ? imageCount(theories.get(module).blocks) : figures.length + 1
      assert(theory.pages.reduce((sum, item) => sum + item.images, 0) >= expectedImages, `${module} ${diploma} illustrations`)
      assert.doesNotMatch(theory.printText, /Aperçu du module|Objectifs du module/)
      if (module === '105') {
        assert.match(theory.printText, /L’humidité relative est le rapport/)
        assert.match(theory.printText, /5\.7\.2 La manutention des marchandises/)
      }
    }
    if (!requestedModules.length) {
      console.log(`Logistique ${diploma} : objectifs, aperçus et théories illustrées vérifiés sur les modules actifs.`)

      await select('Thème', '100 — ' + curriculum.themes.find(({ code }) => code === '100').title)
      currentTheme = '100'
      await select('Sous-thème', '105 — Marchandises')
      await select('Type d’exercice', 'Glossaires')
      const glossary = await inspectPrint('Glossaire ' + diploma)
      assert.equal(glossary.pages.reduce((sum, item) => sum + item.count, 0), 45)
      const glossaries = page.locator('.print-only-sheets .logistique-glossary-table')
      assert.deepEqual(await glossaries.first().locator('thead th').allTextContents(), ['Image', 'Notion', 'Explication / définition'])
      assert.equal(await glossaries.locator('tbody figure img').count(), 45)
      await select('Type d’exercice', 'Mathématiques')
      const questionCount = page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
      const max = Number(await questionCount.getAttribute('max'))
      assert(max > 30, 'La limite de calcul provient de la banque Logistique')
      await questionCount.fill(String(max))
      const calculations = await inspectPrint('Mathématiques ' + diploma)
      assert.equal(calculations.pages.reduce((sum, item) => sum + item.count, 0), max * 2)
      assert(calculations.pages.some(({ count }) => count >= 2))
      assert.match(calculations.printText, /1 200 CHF/)
      await select('Type d’exercice', 'Vérification des connaissances')
      const maxVerification = Number(await questionCount.getAttribute('max'))
      assert(maxVerification >= 50)
      await questionCount.fill(String(maxVerification))
      const verification = await inspectPrint('Vérification ' + diploma)
      assert.equal(verification.pages.reduce((sum, item) => sum + item.count, 0), maxVerification * 2)
      await select('Type d’exercice', 'Mises en situation')
      const maxSituations = Number(await questionCount.getAttribute('max'))
      assert(maxSituations >= 20)
      await questionCount.fill(String(maxSituations))
      const situations = await inspectPrint('Situations ' + diploma)
      assert.equal(situations.pages.reduce((sum, item) => sum + item.count, 0), maxSituations * 2)

      await select('Sous-thème', '110 — ' + curriculum.modules.find(({ code }) => code === '110').title)
      await select('Type d’exercice', 'Mathématiques')
      const warehouse = await inspectPrint('Mathématiques 110 ' + diploma)
      const count = Number(await questionCount.inputValue())
      const numbers = Array.from({ length: count }, (_, index) => index + 1)
      assert.deepEqual(warehouse.pages.flatMap((sheet) => sheet.numbers), [...numbers, ...numbers])
      assert(warehouse.pages.every((sheet) => sheet.count >= 2))
      console.log(`Modules 105 et 110 ${diploma} : questions groupées dans la fiche élève et le corrigé.`)
    }

    let checkedModules = 0
    for (const [code, { visuals, summaryVisuals }] of photoPlans) {
      if (requestedModules.length && !requestedModules.includes(code)) continue
      const theory = theories.get(code)
      const caption = visuals?.[0]?.summaryAnchor ?? summaryVisuals?.[0]?.cells?.[0]?.caption ?? summaryVisuals?.[0]?.caption
        ?? theory.summaryBlocks.find((block) => block.kind === 'image')?.caption
      const { title, theme, year } = curriculum.modules.find(({ code: module }) => code === module)
      if (!year[diploma]) continue
      if (theme !== currentTheme) {
        await select('Thème', theme + ' — ' + curriculum.themes.find(({ code }) => code === theme).title)
        currentTheme = theme
      }
      await select('Sous-thème', code + ' — ' + title)
      await select('Type d’exercice', 'Théorie')
      assert.equal(await page.getByRole('group', { name: 'Nombre de colonnes', exact: true }).count(), 0)
      const complete = await inspectPrint(`${code} ${diploma} complet`)
      if (code === '306') assert(complete.pages.some(({ wraps }) => wraps.length > 0), 'Photos de palettes habillées')
      const images = page.locator('.print-only-sheets .exercise-item img[src$=".webp"]')
      assert.equal(await images.count(), imageCount(theory.blocks))
      if (code === '306') assert.equal(await page.locator('.print-only-sheets .theory-image-table img[src$="log-306-palette-synthetique-photo-v011.webp"]').count(), 1)
      if (code === '101') await verifyHistoryTable()
      if (code === '103') await verifyObjectives()
      await verifyPdf(`${code} ${diploma} complet`)
      await page.getByRole('button', { name: 'Résumé', exact: true }).click()
      const summary = await inspectPrint(`${code} ${diploma} résumé`)
      assert(summary.printText.includes(caption))
      assert.notEqual(summary.printText, complete.printText)
      assert.equal(await images.count(), imageCount(theory.summaryBlocks))
      if (code === '306') assert.equal(await page.locator('.print-only-sheets .theory-image-table img[src$="log-306-palette-synthetique-photo-v011.webp"]').count(), 1)
      if (code === '101') await verifyHistoryTable()
      if (code === '103') await verifyObjectives()
      assert(summary.pages.length <= complete.pages.length)
      await verifyPdf(`${code} ${diploma} résumé`)
      await page.getByRole('button', { name: 'Complet', exact: true }).click()
      checkedModules += 1
      const restored = await inspectPrint(`${code} ${diploma} complet restauré`)
      assert.equal(restored.printText, complete.printText)
    }
    if (checkedModules) console.log(`Logistique ${diploma} : illustrations intégrées au cours et au résumé de ${checkedModules} modules.`)
  }
  assert.deepEqual(errors, [])
} finally {
  await browser?.close()
  await server?.close()
}
