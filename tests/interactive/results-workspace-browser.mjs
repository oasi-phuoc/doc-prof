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
const tcf = { id: 'tcf', title: 'TCF de décembre', date: '2026-12-12', kind: 'TCF', threshold: 60,
  exercises: ['CO', 'CE', 'PO', 'PE'].map(id => ({ id, label: 'Exercice ' + id, max: 10, semester: 1, competence: id })) }
let data = { year: '2026–2027', tests: [...tests].reverse().concat(tcf), candidates, marks: {
  'test-0': { camille: { grade: '6', points: { A: 1, B: 3 } }, nora: { grade: '', points: { A: 2, B: 2 } } },
  'test-1': { camille: { grade: '', points: { A: 3, B: 3 } }, nora: { grade: '', points: { A: 3, B: 1 } } },
  'test-2': { camille: { grade: '', points: { A: 2, B: 3.5 } }, nora: { grade: '', points: { B: 3 } } },
  'test-3': { camille: { grade: '', points: { A: 4, B: 4 } }, nora: { grade: '', points: { A: 4, B: 4 } } },
  tcf: { camille: { grade: '', points: { CO: 9, CE: 5, PO: 7, PE: 3 } }, nora: { grade: '', points: { CO: 5, CE: 9, PO: 7 } } },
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
  async function selectResultOption(label, query, expected) {
    const input = page.getByRole('combobox', { name: label, exact: true })
    await input.fill(query)
    const option = page.getByRole('option', { name: expected, exact: true })
    await option.waitFor()
    assert.equal(await input.getAttribute('aria-activedescendant'), await option.getAttribute('id'))
    await input.press('Enter')
    assert.equal(await input.inputValue(), expected)
  }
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
  await selectResultOption('Test sélectionné', 'sept', 'Septembre')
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

  const savePoints = page.getByRole('button', { name: 'Enregistrer les points' })
  const confirmation = page.getByRole('dialog', { name: 'Confirmer les points hors barème' })
  await camilleA.fill('6')
  await noraB.fill('7')
  await page.getByText('2 cases à corriger avant d’enregistrer.', { exact: true }).waitFor()
  await page.getByRole('row', { name: /Martin Camille/ }).getByRole('button', { name: 'À corriger' }).click()
  await confirmation.getByText('Martin Camille · Calcul · 6 / 5 points').waitFor()
  await confirmation.getByRole('button', { name: 'Confirmer les points', exact: true }).click()
  assert.equal(await camilleA.getAttribute('aria-invalid'), 'false')
  assert(await savePoints.isDisabled())
  await camilleA.fill('8')
  assert.equal(await camilleA.getAttribute('aria-invalid'), 'true')
  await page.getByRole('button', { name: 'Confirmer les dépassements' }).click()
  await confirmation.getByText('Meyer Nora · Mesure · 7 / 5 points').waitFor()
  await confirmation.getByRole('button', { name: 'Confirmer les points', exact: true }).click()
  await savePoints.click()
  await page.getByText('Points enregistrés.', { exact: true }).waitFor()
  assert.deepEqual(data.marks['test-0'].camille, { points: { A: 8, B: 3 }, grade: '6', confirmedOverMax: { A: 8 } })
  assert.deepEqual(data.marks['test-0'].nora.confirmedOverMax, { B: 7 })

  await page.getByRole('button', { name: 'Graphiques', exact: true }).click()
  await selectResultOption('Test sélectionné', 'tcf de decembre', 'TCF de décembre')
  const skills = page.getByLabel('Résultats par compétence TCF')
  await skills.waitFor()
  assert.equal(await page.getByLabel('Graphique du semestre').count(), 0)
  const classRates = skills.locator('.results-competence-bars .results-bar-label > span')
  assert.deepEqual(await classRates.allTextContents(), ['70 %', '70 %', '70 %', '30 %'])
  assert.equal(new Set(await skills.locator('.results-competence-bars .results-track > span')
    .evaluateAll(bars => bars.map(bar => getComputedStyle(bar).backgroundColor))).size, 4)
  const comparison = page.getByRole('combobox', { name: 'Comparer par', exact: true })
  await comparison.click()
  await comparison.press('ArrowUp')
  assert.equal(await page.getByRole('option', { name: 'Élève', exact: true }).getAttribute('aria-selected'), 'true')
  await comparison.press('Enter')
  assert.equal(await comparison.inputValue(), 'Élève')
  await selectResultOption('Fiche élève', 'camille', 'Martin Camille · 1C · CSC')
  await comparison.fill('sans correspondance')
  await page.getByText('Aucun choix correspondant', { exact: true }).waitFor()
  await comparison.press('Escape')
  assert.equal(await comparison.inputValue(), 'Élève')
  assert.deepEqual(await classRates.allTextContents(), ['90 %', '50 %', '70 %', '30 %'])
  await page.getByRole('button', { name: 'Tests et barèmes', exact: true }).click()
  assert.equal(await page.getByLabel('Compétence de l’exercice 1', { exact: true }).inputValue(), 'Compréhension orale')
  assert.equal(await page.getByLabel('Semestre de l’exercice 1', { exact: true }).count(), 0)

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
    await selectResultOption('Format d’export', format, format === 'csv' ? 'CSV (.csv)' : 'Excel (.xlsx)')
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
