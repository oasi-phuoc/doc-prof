// Vérifie le chargement de l’outil PDF sur une fiche déjà enregistrée.
import assert from 'node:assert/strict'
import { preview } from 'vite'
import { chromium } from 'playwright'
import { exportDefaultPdf, generatorButton, seedAdditionSheet } from './generator-controls.mjs'

const server = await preview({
  build: { outDir: process.argv[2] || 'dist' },
  preview: { host: '127.0.0.1', port: 5198, strictPort: true },
})
const url = 'http://127.0.0.1:5198'
const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined })
try {
  const page = await browser.newPage()
  const errors = []
  const downloads = []
  page.on('pageerror', e => errors.push(e.message))
  page.on('download', download => downloads.push(download))
  await page.context().addCookies([{name:'clairfle-fiche-access', value:'admin', url}])
  await seedAdditionSheet(page)
  await page.goto(url + '/generateur')
  const domain = generatorButton(page, 'Domaine')
  await domain.waitFor({timeout:60000})
  const sheet = page.locator('.worksheet-sheet:visible').first()
  const before = await sheet.innerText()
  assert.match(await domain.innerText(), /Algèbre/)
  const moduleReady = Promise.withResolvers()
  const started = page.waitForRequest('**/worksheet-pdf-*.js')
  await page.route('**/worksheet-pdf-*.js', async route => {
    await moduleReady.promise
    await route.continue()
  })
  const modal = page.getByRole('dialog', {name:'Export PDF'})
  try {
    await exportDefaultPdf(page)
    await Promise.all([modal.waitFor(), started])
    assert.equal(await modal.evaluate(el => el.matches(':modal')), true)
    assert.equal(await domain.click({trial:true, timeout:400}).then(()=>true,()=>false), false)
    await modal.getByRole('button',{name:'Annuler'}).click()
    await modal.waitFor({state:'hidden'})
    await domain.click({trial:true})
    assert.equal(downloads.length,0)
    assert.equal(await sheet.innerText(),before)
  } finally {
    moduleReady.resolve()
  }
  // Retenir le JPEG du corrigé après la première page pour tester l’annulation
  // à mi-parcours. Une conversion tardive ne doit livrer aucun fichier.
  await page.evaluate(() => {
    let rendered = 0
    // L’export crée son propre cadre d’impression. Le canevas appartient à ce cadre.
    const watch = new MutationObserver(() => {
      const frame = document.querySelector('iframe[aria-hidden="true"]')
      if (!frame?.contentWindow) return
      watch.disconnect()
      const canvas = frame.contentWindow.HTMLCanvasElement.prototype
      const encode = canvas.toBlob
      canvas.toBlob = function (done, type, quality) {
        if (type !== 'image/jpeg' || ++rendered !== 2) return encode.call(this, done, type, quality)
        canvas.toBlob = encode
        encode.call(this, blob => { window.finishPage = () => done(blob) }, type, quality)
      }
    })
    watch.observe(document.body, { childList:true })
  })
  await exportDefaultPdf(page)
  await page.waitForFunction(() => !!window.finishPage)
  assert.equal(await modal.getByRole('progressbar').evaluate(el => el.value), 50)
  await modal.getByRole('button',{name:'Annuler'}).click()
  await modal.waitFor({state:'hidden'})
  assert.equal(await sheet.innerText(),before)
  assert.equal(downloads.length,0)
  const completed = page.waitForEvent('download', { predicate: () => downloads.length === 2, timeout: 60000 })
  await exportDefaultPdf(page)
  await page.evaluate(() => window.finishPage())
  await Promise.all([modal.waitFor({state:'hidden',timeout:60000}), completed])
  assert.deepEqual(downloads.map(d=>d.suggestedFilename()).sort(), ['Additions témoins.pdf','Additions témoins_CORRIGE.pdf'])
  for (const doc of downloads) {
    const stream = await doc.createReadStream()
    const parts = []
    for await (const part of stream) parts.push(part)
    assert.equal(Buffer.concat(parts).subarray(0,5).toString(),'%PDF-')
  }
  assert.equal(await sheet.innerText(),before)
  assert.deepEqual(errors,[])
  console.log('Export PDF · attente bloquante, annulation, même fiche, PDF élève et corrigé')
} finally {
  await browser.close()
  await server.close()
}
