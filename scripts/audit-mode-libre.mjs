import { generatorButton, seedAdditionSheet } from '../tests/generator-controls.mjs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'
import { createServer } from 'vite'
import { auditTypes } from './audit-mode-libre-types.mjs'
import { auditRecipes } from './audit-mode-libre-recipes.mjs'

const [, , output, section] = process.argv
const sections = ['types', 'recettes', 'controles', 'performances']
if (!output || (section && !sections.includes(section))) {
  throw new Error('Usage : node scripts/audit-mode-libre.mjs <dossier de sortie> [types|recettes|controles|performances]')
}
const commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim()
const tree = execFileSync('git', ['rev-parse', 'HEAD^{tree}'], { encoding: 'utf8' }).trim()
const seed = 20261126
const root = await mkdtemp(join(tmpdir(), 'doc-prof-audit-libre-'))
const externalUrl = section === 'controles' || section === 'performances' ? process.env.LIBRE_TEST_URL : undefined
const server = externalUrl ? null : await createServer({
  cacheDir: join(root, 'vite'),
  server: { host: '127.0.0.1', port: 0, strictPort: true, hmr: false },
})
let base
const profile = {
  commit, tree, node: process.version,
  workingTreeModified: Boolean(execFileSync('git', ['status', '--porcelain'], { encoding: 'utf8' }).trim()),
  vite: JSON.parse(await readFile(new URL('../node_modules/vite/package.json', import.meta.url), 'utf8')).version,
}
let browser

const round = (number) => Math.round(number * 100) / 100
const previewItems = '.a4-frame .worksheet-sheet .exercise-item'

async function measure(page) {
  await page.evaluate(async () => { await document.fonts.ready })
  return page.evaluate(() => {
    function dimensions(selector) {
      const element = document.querySelector(selector)
      if (!element) return null
      const { width, height } = element.getBoundingClientRect()
      return [width, height].map((value) => Math.round(value * 100) / 100)
    }
    function controls(selector) {
      const panel = document.querySelector(selector)
      if (!panel) return []
      return [...panel.querySelectorAll('button, input, textarea, select')]
        .filter((element) => element.getClientRects().length)
        .map((element) => ({
          element: element.tagName.toLowerCase(),
          label: (element.getAttribute('aria-label') || element.getAttribute('title') ||
            element.labels?.[0]?.textContent || element.textContent || '').trim().replace(/\s+/g, ' '),
          disabled: element.disabled || element.getAttribute('aria-disabled') === 'true',
        }))
    }
    return {
      frame: dimensions('.a4-frame'),
      scale: document.querySelector('.a4-frame .worksheet-sheet')?.getBoundingClientRect().width /
        document.querySelector('.a4-frame .worksheet-sheet')?.offsetWidth || null,
      horizontalOverflow: document.documentElement.scrollWidth - window.innerWidth,
      loadedFonts: [...document.fonts].filter(({ status }) => status === 'loaded').map(({ family }) => family),
      missingImages: [...document.querySelectorAll('.a4-frame img')]
        .filter((img) => !img.complete || !img.naturalWidth)
        .map((img) => new URL(img.src).pathname),
      sheet: dimensions('.a4-frame .worksheet-sheet'),
      settings: controls('.settings-panel'),
      libre: controls('.side-tool-panel.is-libre'),
      settingsPanels: document.querySelectorAll('.settings-panel').length,
      librePanels: document.querySelectorAll('.side-tool-panel.is-libre').length,
      visibleItems: [...document.querySelectorAll('.a4-frame .worksheet-sheet .exercise-item')]
        .map((element) => (element.textContent ?? '').trim()),
    }
  })
}

async function pdfMeasure(page, path) {
  await page.pdf({ path, preferCSSPageSize: true })
  try {
    const info = execFileSync('pdfinfo', [path], { encoding: 'utf8' })
    const text = execFileSync('pdftotext', ['-layout', path, '-'], { encoding: 'utf8' })
    const normalizedText = text.replace(/[^\S\f]+/g, ' ').trim()
    const textHash = createHash('sha256').update(normalizedText).digest('hex')
    return {
      pages: Number(info.match(/^Pages:\s+(\d+)/m)?.[1]),
      textHash,
      sizePoints: info.match(/^Page size:\s+([\d.]+) x ([\d.]+) pts/m)?.slice(1).map(Number) ?? null,
    }
  } catch (error) {
    return { status: 'bloqué', reason: error.code === 'ENOENT' ? 'outils Poppler absents' : error.message }
  }
}

async function auditAdditionControls(page) {
  const rows = []
  const quantity = page.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  const items = page.locator(previewItems)
  async function changeQuantity() {
    const observations = []
    for (const value of [2, 3]) {
      await quantity.fill(String(value))
      observations.push({ value, renderedItems: await items.count() })
    }
    return observations
  }

  const normal = await changeQuantity()
  await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
  const libre = await changeQuantity()
  rows.push({
    control: 'Nombre de questions',
    normal,
    libre,
    status: [...normal, ...libre].every(({ value, renderedItems }) => value === renderedItems) ? 'réussi' : 'échoué',
  })
  rows.push({
    control: 'Audio',
    status: await page.locator('.workspace').getByRole('button', { name: 'Audio', exact: true }).count() === 0
      ? 'réussi' : 'échoué',
    expected: 'absent pour une addition',
  })

  const calculation = page.getByRole('group', { name: 'Calcul 1', exact: true })
  const operand = calculation.getByRole('textbox', { name: '1ʳᵉ', exact: true })
  const other = Number(await calculation.getByRole('textbox', { name: '2ᵉ', exact: true }).inputValue())
  await page.getByRole('button', { name: 'Fiche élève (cliquer pour corrigé)', exact: true }).click()
  const observations = []
  for (const value of [17, 29]) {
    await operand.fill(String(value))
    const beforeCommit = (await items.first().innerText()).replace(/\s/g, '')
    await operand.press('Tab')
    const afterCommit = (await items.first().innerText()).replace(/\s/g, '')
    observations.push({ value, other, expected: `${value}+${other}=${value + other}`, beforeCommit, afterCommit })
  }
  rows.push({
    control: 'Premier opérande et corrigé',
    status: observations.every(({ expected, beforeCommit, afterCommit }) =>
      beforeCommit.includes(expected) && afterCommit.includes(expected)) ? 'réussi' : 'échoué',
    observations,
  })
  const timings = []
  for (let value = 31; value < 55; value++) {
    const start = performance.now()
    await operand.fill(String(value))
    const rendered = (await items.first().innerText()).replace(/\s/g, '')
    timings.push({ value, elapsedMs: round(performance.now() - start),
      applied: rendered.includes(`${value}+${other}=${value + other}`),
      focusKept: await operand.evaluate((field) => field.ownerDocument.activeElement === field),
    })
  }
  const ordered = timings.map(({ elapsedMs }) => elapsedMs).sort((a, b) => a - b)
  const p95 = ordered[Math.ceil(ordered.length * 0.95) - 1]
  rows.push({
    control: 'Temps de saisie et rendu d’une addition',
    status: p95 <= 150 && timings.every(({ applied, focusKept }) => applied && focusKept) ? 'réussi' : 'échoué',
    thresholdMs: 150,
    p95Ms: p95,
    quantity: await items.count(),
    method: 'Playwright, du remplissage du champ à la lecture du corrigé',
    timings,
  })
  return rows
}

async function auditControls() {
  browser ??= await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium' })
  const cases = [
    { domain: 'Algèbre' },
    { domain: 'Logistique CFC', module: '105 — Marchandises', type: 'Mathématiques' },
    { domain: 'Logistique AFP', module: '105 — Marchandises', type: 'Mathématiques' },
  ]
  const rows = []
  let effects = []
  for (const width of [320, 390, 768, 1024, 1366, 1440, 1920]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } })
    try {
      await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
      const variants = width === 1366 || width === 390
        ? [...cases, { domain: 'Algèbre', format: 'a5-double-landscape' }]
        : cases.slice(0, 1)
      for (const entry of variants) {
        const page = await context.newPage()
        page.setDefaultTimeout(20000)
        try {
          if (entry.domain === 'Algèbre') await seedAdditionSheet(page)
          await page.goto(base + '/generateur')
          await page.locator('.a4-frame .worksheet-sheet').first().waitFor()
          async function select(label, choice) {
            await generatorButton(page, label).click()
            await page.getByRole('option', { name: choice, exact: true }).click()
          }
          if (entry.domain !== 'Algèbre') await select('Domaine', entry.domain)
          if (entry.module) await select('Sous-thème', entry.module)
          if (entry.type) await select('Type d’exercice', entry.type)
          if (entry.format === 'a5-double-landscape') {
            const settings = page.getByRole('button', { name: 'Paramètres', exact: true })
            await settings.click()
            await page.getByRole('radio', { name: /Paysage — double A5/ }).click()
            await settings.click()
          }
          await page.locator('.a4-frame .worksheet-sheet').first().waitFor()
          const normal = await measure(page)
          const normalPdf = await pdfMeasure(page, join(root, 'normal.pdf'))
          const libreToggle = page.getByRole('button', { name: 'Mode libre', exact: true })
          if (entry.format === 'a5-double-landscape') {
            const disabled = await libreToggle.isDisabled()
            const editorCount = await page.locator('#activity-editor').count()
            delete normal.visibleItems
            rows.push({ ...entry, width, normal, normalPdf, disabled, editorCount,
              status: disabled && editorCount === 0 ? 'réussi' : 'échoué' })
            continue
          }
          await libreToggle.click()
          await page.locator('.side-tool-panel.is-libre').waitFor()
          const editor = await measure(page)
          const showPreview = page.getByRole('button', { name: 'Aperçu', exact: true })
          if (await showPreview.isVisible()) await showPreview.click()
          const libre = { ...await measure(page), libre: editor.libre }
          const frameDelta = libre.frame?.map((value, i) => round(value - normal.frame[i])) ?? null
          const itemCounts = [normal.visibleItems.length, libre.visibleItems.length]
          const sameItems = itemCounts[0] > 0 && JSON.stringify(normal.visibleItems) === JSON.stringify(libre.visibleItems)
          const librePdf = await pdfMeasure(page, join(root, 'libre.pdf'))
          const samePdf = normalPdf.textHash && librePdf.textHash
            ? normalPdf.textHash === librePdf.textHash && normalPdf.pages === librePdf.pages &&
              JSON.stringify(normalPdf.sizePoints) === JSON.stringify(librePdf.sizePoints)
            : null
          const showEditor = page.getByRole('button', { name: 'Édition', exact: true })
          if (await showEditor.isVisible()) await showEditor.click()
          await page.getByRole('button', { name: 'Fermer le mode libre', exact: true }).click()
          await page.locator('.side-tool-panel.is-libre').waitFor({ state: 'detached' })
          const closed = await measure(page)
          const sameAfterClose = JSON.stringify(normal.visibleItems) === JSON.stringify(closed.visibleItems)
          if (width === 1366 && entry.domain === 'Algèbre' && !entry.format) {
            try {
              effects = await auditAdditionControls(page)
            } catch (error) {
              effects = [{ status: 'bloqué', reason: error.message }]
            }
          }
          delete normal.visibleItems
          delete libre.visibleItems
          rows.push({
            ...entry, width, normal, libre, frameDelta, itemCounts, sameItems, sameAfterClose,
            normalPdf, librePdf, samePdf,
          })
        } catch (error) {
          rows.push({ ...entry, width, status: 'bloqué', reason: error.message })
        } finally {
          await page.close()
        }
      }
    } finally {
      await context.close()
    }
  }
  return { ...profile, browser: browser.version(), viewportHeight: 900, rows, effects }
}

async function auditPerformances() {
  browser ??= await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || '/usr/bin/chromium' })
  const viewport = { width: 1366, height: 900 }
  const context = await browser.newContext({ viewport })
  const timings = async (test, config, run) => {
    const page = await context.newPage()
    try {
      page.setDefaultTimeout(12000)
      await page.addInitScript(({ config, test }) => history.replaceState({ ...history.state, clairfleFiche: {
        id: null, name: test,
        recipe: { version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
          libreMode: false, libreSnapshot: null, printCorrections: false,
          pages: [{ difficulty: 'facile', count: 1, columns: 1, ...config }],
        },
      } }, ''), { config, test })
      await page.goto(base + '/generateur')
      await page.locator('.a4-frame .worksheet-sheet').first().waitFor()
      await page.evaluate(async () => { await document.fonts.ready })
      await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
      const report = await run(page, page.locator('#activity-editor'))
      const ordered = report.samples.map(({ elapsedMs }) => elapsedMs).sort((a, b) => a - b)
      const p95Ms = ordered[Math.ceil(ordered.length * 0.95) - 1]
      return { test, ...report, p95Ms,
        status: report.samples.every(({ focusKept }) => focusKept) &&
          (report.objectiveMs == null || p95Ms <= report.objectiveMs) ? 'réussi' : 'échoué' }
    } catch (error) {
      return { test, status: 'bloqué', reason: error.message }
    } finally {
      await page.close()
    }
  }
  const collect = async (field, values, check) => {
    const samples = []
    for (const value of values) {
      const start = performance.now()
      await field.fill(value)
      await check(value)
      const elapsedMs = round(performance.now() - start)
      const focusKept = await field.evaluate((element) => element === document.activeElement)
      samples.push({ value, elapsedMs, focusKept })
    }
    return samples
  }
  try {
    await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
    const arithmetic = await timings('Saisie et correction d’une addition', {
      domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', count: 8,
    }, async (page, panel) => {
      await page.getByRole('button', { name: 'Fiche élève (cliquer pour corrigé)', exact: true }).click()
      const calculation = panel.getByRole('group', { name: 'Calcul 1', exact: true })
      const field = calculation.getByRole('textbox', { name: '1ʳᵉ', exact: true })
      const other = Number(await calculation.getByRole('textbox', { name: '2ᵉ', exact: true }).inputValue())
      const items = page.locator(previewItems)
      const samples = await collect(field, Array.from({ length: 24 }, (_, index) => String(31 + index)), async (value) => {
        const text = (await items.first().innerText()).replace(/\s/g, '')
        if (!text.includes(`${value}+${other}=${Number(value) + other}`)) throw new Error('Le corrigé ne reflète pas la saisie.')
      })
      return { samples, questions: await items.count(), objectiveMs: 150 }
    })
    const ruler = await timings('Recalcul et rendu de la règle graduée', {
      domain: 'géométrie', topic: 'conversions', exerciseType: 'mesures-lire-segment',
    }, async (page, panel) => {
      const field = panel.getByLabel('Arrivée sur la règle (mm)', { exact: true })
      const correction = panel.getByRole('status', { name: 'Corrigé 1', exact: true })
      const lengths = ['80', '90', '100', '70']
      const samples = await collect(field, [...lengths, ...lengths, ...lengths], async (value) => {
        if (!(await correction.textContent()).includes(`${Number(value) / 10} − 0 = ${Number(value) / 10} cm`)) {
          throw new Error('La longueur attendue ne figure pas dans le corrigé.')
        }
        const selector = `.a4-frame img.math-ruler-segment[alt="Sur la règle, le segment part de 0 cm et arrive à ${Number(value) / 10} cm."]`
        await page.waitForFunction((selector) => {
          const image = document.querySelector(selector)
          return image?.complete && image.naturalWidth > 0
        }, selector)
      })
      return { samples, questions: 1 }
    })

    const acm = await timings('Édition et pagination d’un atelier illustré', {
      domain: 'acm', topic: 'acm-origami', exerciseType: 'acm-origami-chien',
    }, async (page, panel) => {
      const sheets = page.locator('.print-only-sheets .worksheet-sheet')
      const printedSteps = sheets.locator('.acm-step-text')
      const firstStep = panel.getByRole('group', { name: 'Étapes de l’activité' }).locator('summary').first()
      await firstStep.click()
      const field = panel.getByRole('textbox', { name: 'Texte de l’étape 1', exact: true })
      const pages = await sheets.count()
      const steps = await printedSteps.count()
      if (pages < 2 || steps < 3) throw new Error('L’atelier témoin doit couvrir plusieurs pages.')
      const samples = await collect(field, Array.from({ length: 12 }, (_, index) => `Pliez le papier pour former le pli ${index + 1}.`), async (value) => {
        if ((await printedSteps.first().textContent()) !== value || await printedSteps.count() !== steps || await sheets.count() !== pages) {
          throw new Error('L’atelier imprimable ne reflète pas la saisie ou perd des étapes.')
        }
      })
      return { samples, pages, steps }
    })

    return { ...profile, browser: browser.version(), viewport,
      method: 'Playwright, du remplissage du champ à la lecture du contenu appliqué, avec contrôle du focus',
      rows: [arithmetic, ruler, acm] }
  } finally {
    await context.close()
  }
}

try {
  await server?.listen()
  base = externalUrl ?? `http://127.0.0.1:${server.httpServer.address().port}`
  await mkdir(output, { recursive: true })
  const reports = [
    ['audit-types', () => auditTypes(server, profile, seed)],
    ['audit-recettes', () => auditRecipes(server, profile, seed)],
    ['audit-controles', auditControls],
    ['audit-performances', auditPerformances],
  ]
  for (const [name, execute] of reports) {
    if (section && name !== 'audit-' + section) continue
    const report = await execute()
    await writeFile(join(output, name + '.json'), JSON.stringify(report, null, 2) + '\n')
    console.log(name, report.summary ?? { cases: report.rows.length })
  }
} finally {
  await browser?.close()
  await server?.close()
  await rm(root, { recursive: true, force: true })
}
