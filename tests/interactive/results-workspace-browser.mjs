import assert from 'node:assert/strict'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createServer } from 'vite'
import { chromium } from 'playwright'

const base = 'http://127.0.0.1:5199'
const cacheDir = await mkdtemp(join(tmpdir(), 'clairfle-results-browser-'))
const server = await createServer({
  cacheDir,
  server: { host: '127.0.0.1', port: 5199, strictPort: true, hmr: false, watch: null },
  define: { 'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__workspace_results') },
})
const testDates = ['2026-09-18', '2026-10-16', '2026-11-20', '2026-12-11']
const tests = ['Septembre', 'Octobre', 'Novembre', 'Décembre'].map((title, i) => ({
  id: `test-${i}`, title, date: testDates[i], kind: 'TCM', threshold: 60,
  exercises: [{ id: 'A', label: 'Calcul', max: 5, semester: 1 }, { id: 'B', label: 'Mesure', max: 5, semester: 2 }],
}))
const candidates = [
  { id: 'camille', familyName: 'Martin', givenName: 'Camille', className: '1C', level: 'CSC' },
  { id: 'nora', familyName: 'Meyer', givenName: 'Nora', className: '1C', level: 'CSC' },
]
let data = { year: '2026–2027', tests: [...tests].reverse(), candidates, marks: {
  'test-0': { camille: { grade: '6', points: { A: 1, B: 3 } }, nora: { grade: '', points: { A: 2, B: 2 } } },
  'test-1': { camille: { grade: '', points: { A: 3, B: 3 } }, nora: { grade: '', points: { A: 3, B: 1 } } },
  'test-2': { camille: { grade: '', points: { A: 2, B: 3.5 } }, nora: { grade: '', points: { B: 3 } } },
  'test-3': { camille: { grade: '', points: { A: 4, B: 4 } }, nora: { grade: '', points: { A: 4, B: 4 } } },
} }
let browser
try {
  await server.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL: base, acceptDownloads: true })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: base }])
  await context.addInitScript(() => localStorage.setItem('clairfle-fiche-sync', 'fixture-results-admin'))
  const page = await context.newPage()
  page.setDefaultTimeout(90_000)
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  let revision = 1
  await page.route('**/__workspace_results/exam-results', route => {
    if (route.request().method() === 'PUT') {
      data = route.request().postDataJSON().data
      revision++
    }
    return route.fulfill({ json: { data, revision } })
  })
  await page.goto('/resultats', { waitUntil: 'commit' })
  await page.getByRole('button', { name: 'Progression', exact: true }).click()
  const progression = page.getByRole('table', { name: 'Progression des élèves par session' })
  assert.match(await progression.locator('thead').innerText(), /Septembre[\s\S]+Octobre[\s\S]+Novembre[\s\S]+Décembre/)
  assert.match(await progression.getByRole('row', { name: /Martin Camille/ }).innerText(), /Hausse \+20[\s\S]+Baisse -5[\s\S]+Hausse \+25/)
  assert.match(await progression.getByRole('row', { name: /Meyer Nora/ }).innerText(), /Saisie incomplète[\s\S]+Écart indisponible/)
  assert.match(await page.getByRole('table', { name: 'Écarts par compétence' }).innerText(), /Calcul/)

  await page.getByRole('button', { name: 'Saisie des points' }).click()
  await page.getByLabel('Test sélectionné').selectOption('test-0')
  const camilleA = page.getByRole('textbox', { name: 'Martin Camille · Calcul · sur 5' })
  const camilleB = page.getByRole('textbox', { name: 'Martin Camille · Mesure · sur 5' })
  const noraB = page.getByRole('textbox', { name: 'Meyer Nora · Mesure · sur 5' })
  const mark = page.getByLabel('Note · Martin Camille')
  assert.equal(await mark.innerText(), '3')
  await camilleA.press('ArrowRight')
  assert(await camilleB.evaluate(element => element === document.activeElement))
  await camilleB.press('ArrowDown')
  assert(await noraB.evaluate(element => element === document.activeElement))
  await noraB.press('ArrowUp')
  await camilleB.press('ArrowLeft')
  assert(await camilleA.evaluate(element => element === document.activeElement))
  await camilleA.fill('6')
  assert.equal(await camilleA.getAttribute('aria-invalid'), 'true')
  assert(await page.getByRole('button', { name: 'Enregistrer les points' }).isDisabled())
  await camilleA.clear()
  assert.equal(await mark.innerText(), '—')
  await page.getByText('1 pointage manquant', { exact: true }).waitFor()
  await camilleA.fill('5')
  assert.equal(await mark.innerText(), '5')
  await page.getByText('Complète · à enregistrer', { exact: true }).waitFor()
  await page.getByRole('button', { name: 'Enregistrer les points' }).click()
  await page.getByText('Points enregistrés.', { exact: true }).waitFor()
  assert.equal(data.marks['test-0'].camille.grade, '5')

  await page.getByRole('button', { name: 'Candidats', exact: true }).click()
  await page.getByText('Importer une liste CSV ou Excel', { exact: true }).click()
  const { excelContent } = await server.ssrLoadModule('/src/results/spreadsheet.ts')
  const xlsx = await excelContent({ name: 'Candidats', rows: [['Nom', 'Prénom', 'Classe', 'Niveau'], ['Alves', 'Léa', '2C', 'CFR']] })
  const upload = page.getByLabel('Fichier CSV ou Excel')
  await upload.setInputFiles({ name: 'candidats.xlsx', mimeType: xlsx.type, buffer: Buffer.from(await xlsx.arrayBuffer()) })
  await page.getByText('1 candidats à ajouter · 0 doublons ignorés').waitFor()
  await page.getByRole('button', { name: 'Importer la liste' }).click()
  await page.getByText('Alves Léa', { exact: true }).waitFor()
  await upload.setInputFiles({ name: 'candidats.csv', mimeType: 'text/csv', buffer: Buffer.from('Nom;Prénom;Classe;Niveau\nGómez;Maya;2C;CFR') })
  await page.getByRole('button', { name: 'Importer la liste' }).click()
  await page.getByText('Gómez Maya', { exact: true }).waitFor()
  for (const format of ['xlsx', 'csv']) {
    await page.getByLabel('Format d’export').selectOption(format)
    const download = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Exporter les candidats affichés' }).click()
    assert.equal((await download).suggestedFilename(), `candidats.${format}`)
  }
  assert.deepEqual(errors, [])
  console.log('Catalogue Résultats vérifié : progression, flèches, barème, note et import/export Excel et CSV.')
} finally {
  await browser?.close()
  await server.close()
  await rm(cacheDir, { recursive: true, force: true, maxRetries: 3 })
}
