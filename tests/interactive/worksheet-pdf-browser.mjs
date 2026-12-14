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
      name: 'Écoute du corps', sheetFormat: 'a5-double-landscape', landscape: true, expected: [1, 3],
      pages: [{ domain: 'santé', topic: 'sante-corps', exerciseType: 'sante-corps-co-a1',
        count: 2, columns: 1, santeListeningTrack: 'phrases' }],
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
    const print = page.getByRole('button', { name: 'Imprimer la fiche et le corrigé', exact: true })
    if (!landscape) {
      await page.waitForFunction(() => document.documentElement.dataset.initialPrintSheets !== undefined, undefined, { timeout: 120000 })
      assert.equal(await page.locator('html').getAttribute('data-initial-print-sheets'), '0')
      await page.emulateMedia({ media: 'print' })
      const nativePath = join(directory, 'impression-navigateur.pdf')
      await page.pdf({ path: nativePath, preferCSSPageSize: true })
      const info = execFileSync('pdfinfo', [nativePath], { encoding: 'utf8' })
      assert.equal(Number(info.match(/^Pages:\s+(\d+)/m)?.[1]), expected[0] + expected[1])
      await page.emulateMedia({ media: 'screen' })
    }
    await print.click({ timeout: 120000 })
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
      assert.equal(Number(info.match(/^Pages:\s+(\d+)/m)?.[1]), expected[index], filename)
      const dimensions = info.match(/^Page size:\s+([\d.]+) x ([\d.]+) pts/m)?.slice(1).map(Number)
      assert(dimensions, filename)
      assert.equal(dimensions[0] > dimensions[1], landscape, filename)
    }
    await page.close()
    console.log(`${name} — deux PDF vérifiés`)
  }
  const blocked = await context.newPage()
  await blocked.addInitScript(() => {
    history.replaceState({ ...history.state, clairfleFiche: {
      id: 'pdf-overflow', name: 'Fiche trop longue', recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: true,
        pages: [{ domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne',
          count: 30, columns: 1, questionGapPx: 50, difficulty: 'facile' }],
      },
    } }, '')
  })
  await blocked.goto('/generateur')
  const notice = blocked.waitForEvent('dialog', { timeout: 120000 }).then(async dialog => {
    const message = dialog.message()
    await dialog.accept()
    return message
  })
  await blocked.getByRole('button', { name: 'Imprimer la fiche et le corrigé', exact: true }).click({ timeout: 120000 })
  assert.match(await notice, /page 1.*dépasse la place disponible/)
  assert.equal(await blocked.getByRole('link', { name: /Fiche trop longue.*\.pdf$/ }).count(), 0)
} finally {
  await browser.close()
  await rm(directory, { recursive: true, force: true })
}
