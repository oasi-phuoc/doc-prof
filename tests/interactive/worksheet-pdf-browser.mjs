import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const directory = await mkdtemp(join(tmpdir(), 'doc-prof-pdf-'))
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, acceptDownloads: true })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const cases = [
    {
      name: 'Additions de décembre', sheetFormat: 'a4-portrait', landscape: false, expected: [2, 2],
      pages: [{ domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', count: 4, columns: 2 },
        { domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', count: 3, columns: 2 }],
    },
    {
      name: 'Calcul en double A5', sheetFormat: 'a5-double-landscape', landscape: true, expected: [1, 1],
      pages: [{ domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', count: 4, columns: 1 }],
    },
    {
      // La Santé est rattachée au FLE. Le domaine historique seul ouvre le domaine de repli.
      name: 'Écoute du corps', sheetFormat: 'a4-portrait', landscape: false, expected: [1, 3],
      pages: [{ domain: 'fle-a1', topic: 'sante-corps', exerciseType: 'sante-corps-co-a1',
        count: 2, columns: 1, santeListeningTrack: 'phrases' }],
    },
    {
      name: 'Fiche de plusieurs pages', sheetFormat: 'a4-portrait', landscape: false,
      pages: [{ domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne',
        count: 30, columns: 1, questionGapPx: 50 }],
    },
  ]
  for (const { name, sheetFormat, landscape, expected, pages } of cases) {
    const page = await context.newPage()
    await page.addInitScript(({ name, sheetFormat, pages }) => {
      history.replaceState({ ...history.state, clairfleFiche: { id: 'pdf-proof', name, recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
        libreSnapshot: null, printCorrections: true, sheetFormat, pages: pages.map(config => ({ ...config, difficulty: 'facile' })),
      } } }, '')
      if (sheetFormat === 'a4-portrait') {
        const observer = new MutationObserver(() => {
          if (!document.querySelector('.a4-frame .worksheet-sheet')) return
          observer.disconnect()
          document.documentElement.dataset.initialPrintSheets =
            String(document.querySelectorAll('.print-only-sheets .worksheet-sheet').length)
        })
        observer.observe(document, { childList: true, subtree: true })
      }
    }, { name, sheetFormat, pages })
    const downloads = []
    page.on('download', download => downloads.push(download))
    await page.goto('/generateur')
    const print = page.getByRole('button', { name: 'Exporter en PDF', exact: true })
    if (!landscape && expected) {
      await page.waitForFunction(() => document.documentElement.dataset.initialPrintSheets !== undefined, undefined, { timeout: 120000 })
      assert.equal(await page.locator('html').getAttribute('data-initial-print-sheets'), '0')
      await page.emulateMedia({ media: 'print' })
      const nativePath = join(directory, 'impression-navigateur.pdf')
      await page.pdf({ path: nativePath, preferCSSPageSize: true })
      const info = execFileSync('pdfinfo', [nativePath], { encoding: 'utf8' })
      assert.equal(Number(info.match(/^Pages:\s+(\d+)/m)?.[1]), expected[0] + expected[1])
      await page.emulateMedia({ media: 'screen' })
    }
    const choice = page.getByRole('dialog', { name: 'Exporter en PDF' })
    const progress = page.getByRole('dialog', { name: 'Export PDF' })
    async function centered(dialog) {
      const box = await dialog.boundingBox()
      const { width, height } = page.viewportSize()
      assert(box && Math.abs(box.x * 2 + box.width - width) < 3 && Math.abs(box.y * 2 + box.height - height) < 3)
    }
    if (pages.length > 1) {
      for (const n of [2,1]) {
        const tab = page.getByRole('button', { name: 'Page ' + n, exact: true })
        await tab.click()
        await page.getByRole('button',{ name:'Page ' + n, exact:true, pressed:true }).waitFor()
      }
    }
    await print.click({ timeout: 120000 })
    await centered(choice)
    assert(await choice.getByRole('radio', { name: /Les deux/ }).isChecked())
    await choice.getByRole('button', { name: 'Exporter' }).click()
    await progress.locator('.cfl-loading-scene').waitFor()
    await centered(progress)
    const names = [`${name}.pdf`, `${name}_CORRIGE.pdf`]
    for (const [index, filename] of names.entries()) {
      const link = page.getByRole('link', { name: filename, exact: true })
      await link.waitFor({ timeout: 120000 })
      const existing = downloads.find(download => download.suggestedFilename() === filename)
      const [download] = existing ? [existing] : await Promise.all([page.waitForEvent('download'), link.click()])
      assert.equal(download.suggestedFilename(), filename)
      const file = join(directory, filename)
      await download.saveAs(file)
      const info = execFileSync('pdfinfo', [file], { encoding: 'utf8' })
      const pageCount = Number(info.match(/^Pages:\s+(\d+)/m)?.[1])
      if (expected) assert.equal(pageCount, expected[index], filename)
      else assert(pageCount > 1, filename)
      const dimensions = info.match(/^Page size:\s+([\d.]+) x ([\d.]+) pts/m)?.slice(1).map(Number)
      assert(dimensions, filename)
      assert.equal(dimensions[0] > dimensions[1], landscape, filename)
    }
    if (!landscape && expected) {
      await page.setViewportSize({ width: 390, height: 760 })
      for (const [index, label] of ['Fiche élève seule', 'Corrigé seul'].entries()) {
        downloads.length = 0
        await page.getByRole('button', { name: 'Actions', exact: true }).click()
        await print.click()
        await centered(choice)
        await choice.getByRole('radio', { name: label }).check()
        await choice.getByRole('button', { name: 'Exporter' }).click()
        await progress.locator('.cfl-loading-scene').waitFor()
        await centered(progress)
        await progress.waitFor({ state: 'hidden', timeout: 120000 })
        await page.getByRole('link', { name: names[index], exact: true }).waitFor()
        assert.equal(await page.getByRole('link', { name: names[1-index], exact: true }).count(), 0)
        assert.deepEqual(downloads.map(file => file.suggestedFilename()), [names[index]])
        const path = join(directory, 'single.pdf')
        await downloads[0].saveAs(path)
        const info = execFileSync('pdfinfo', [path], { encoding: 'utf8' })
        assert.equal(Number(info.match(/^Pages:\s+(\d+)/m)?.[1]), expected[index])
      }
    }
    await page.close()
    console.log(`${name} — deux PDF vérifiés`)
  }
} finally {
  await browser.close()
  await rm(directory, { recursive: true, force: true })
}
