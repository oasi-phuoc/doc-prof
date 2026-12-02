import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const pdfDirectory = process.env.PDF_DIR
const words = ['sous-sol', 'logement', 'veuf', 'veuve']
const fixtures = [
  { domain: 'soutien-fr', topic: 'soutien-voyelles', prefix: 'soutien-y' },
  { domain: 'alphabetisation', topic: 'alpha-voyelles', prefix: 'alpha-y' },
]

if (pdfDirectory) await mkdir(pdfDirectory, { recursive: true })
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 960 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const { domain, topic, prefix } of fixtures) {
    for (const sheetFormat of ['a4-portrait', 'a5-double-landscape']) {
      const page = await context.newPage()
      const config = { domain, topic, count: 4, columns: 3, difficulty: 'facile' }
      await page.addInitScript(({ config, prefix, words, sheetFormat }) => {
        localStorage.setItem('clairfle-fiche-sync', 'qr-impression-test')
        history.replaceState({ ...history.state, clairfleFiche: {
          id: 'fiche-qr', name: 'Contrôle des QR audio', recipe: {
            version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false,
            libreSnapshot: null, printCorrections: false, sheetFormat,
            pages: [{ ...config, exerciseType: `${prefix}-mots`, soutienMotsLibre: true,
              soutienMotsEntries: words.map((label) => ({ id: label, label })) },
            { ...config, exerciseType: `${prefix}-lettres-phrase` }],
          },
        } }, '')
      }, { config, prefix, words, sheetFormat })
      await page.goto('/generateur')
      const print = page.locator('.print-only-sheets')
      await print.locator('.vocab-card-qr svg').first().waitFor({ state: 'attached' })
      await page.emulateMedia({ media: 'print' })
      const qrs = await print.locator('.vocab-card-qr svg').evaluateAll((codes) =>
        codes.map((svg) => ({ url: svg.dataset.audioUrl, width: svg.getBoundingClientRect().width,
          ink: svg.querySelector('path')?.getAttribute('d')?.length ?? 0,
          quiet: svg.getAttribute('viewBox').startsWith('-4 -4 '),
        })))
      assert.deepEqual(new Set(qrs.map(({ url }) => new URL(url).pathname.split('/').at(-1))),
        new Set(words.map((word) => `${word}.mp3`)))
      assert(qrs.every(({ url, width, ink, quiet }) => url.startsWith('https://') && width >= 40 && ink > 200 && quiet))
      const heading = await print.locator('.exercise-heading-title-row').first().evaluate((row) => ({
        text: row.querySelector('h3').textContent,
        titleColor: getComputedStyle(row.querySelector('h3')).color,
        borderColor: getComputedStyle(row).borderBottomColor,
        borderWidth: parseFloat(getComputedStyle(row).borderBottomWidth),
      }))
      assert.match(heading.text, /Exercice 1/)
      assert.equal(heading.titleColor, heading.borderColor)
      assert(heading.borderWidth > 0 && heading.borderWidth <= 1)
      const verbs = await print.locator('.exercise-instruction strong').allTextContents()
      assert(verbs.includes('Écrivez') && verbs.includes('contient') && verbs.includes('entend'))
      const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: false,
        ...(pdfDirectory && { path: join(pdfDirectory, `${domain}-${sheetFormat}.pdf`) }),
      })
      assert.equal(pdf.subarray(0, 4).toString(), '%PDF')
      await page.close()
      console.log(`${domain} · ${sheetFormat} · ${qrs.length} QR imprimables`)
    }
  }
} finally {
  await browser.close()
}
