import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { chromium } from 'playwright'

const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
const button = (scope, name) => scope.getByRole('button', { name, exact: true })
const shortAudioInstruction = [
  'Vous allez écouter [[em]]6 documents audio[[/em]] différents. Il y a 2 écoutes.',
  'Avant chaque écoute, vous entendez le son suivant [[bell]].',
  '[[em]]1.[[/em]] Lisez les questions.',
  '[[em]]2.[[/em]] Écoutez les documents audio',
  '[[em]]3.[[/em]] Répondez aux questions',
  'Il y a 1 question par document audio.',
].join('\n')

try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 900 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  const page = await context.newPage()
  const config = (exerciseType, topic, extra = {}) =>
    ({ domain: 'tcf-csc', exerciseType, topic, count: 1, columns: 1, difficulty: 'facile', ...extra })
  const question = (word, audio) => ({ audio, enonce: word, type_reponse: 'qcm_texte', melanger: false,
    choix: ['a', 'b', 'c'].map((id) => ({ id, texte: `${word} ${id}`, correct: id === 'a' })) })
  const tracks = ['/lib/audio/temoin-1.mp3', '/lib/audio/temoin-2.mp3', '/lib/audio/temoin-3.mp3']
  const standard = { version: 1, seed: 42, institutional: { course: 'Français', documentTitle: 'TCF témoin' },
    evalMode: true, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null, printCorrections: false,
    pages: [
      config('tcf-consignes', 'tcf-info', { pointsPerQuestion: 0 }),
      config('tcf-co-ex-1', 'tcf-co', { pointsPerQuestion: 1, tcfQuestionPoints: [1, 2, 1],
        tcfExercise: { id: 'audio-temoin', niveau: 'A0-A1', competence: 'CO', type_exercice: 'six_courts', consigne: shortAudioInstruction,
          support: { audios: tracks }, questions: ['Gare', 'Musée', 'Piscine'].map((word, index) => question(word, index + 1)) } }),
      config('tcf-ce-ex-1', 'tcf-ce', { pointsPerQuestion: 1,
        tcfExercise: { id: 'lecture-temoin', niveau: 'A0-A1', competence: 'CE', type_exercice: 'sms',
          support: { expediteur: 'Nadia', texte: 'Rendez-vous demain.' }, questions: [question('Quand ?')] } }),
    ] }
  await page.addInitScript((recipe) => {
    localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
    if (!history.state?.clairfleFiche) history.replaceState({
      ...history.state, clairfleFiche: { id: 'standard', name: 'TCF témoin', recipe },
    }, '')
  }, standard)
  let saved
  await page.route('**/__libre_fiches/fiches', async (route) => {
    assert.equal(route.request().method(), 'POST')
    const { recipe, name } = route.request().postDataJSON()
    saved = recipe
    await route.fulfill({ json: { fiche: { id: 'copy', name, domains: ['tcf-csc'],
      createdAt: '2026-11-29T08:00:00Z', updatedAt: '2026-11-29T08:00:00Z', recipe } } })
  })
  await page.route('**/fiches/standard', () => assert.fail('La fiche standard doit conserver sa recette enregistrée.'))

  await page.goto('/generateur')
  const printed = page.locator('.print-only-sheets')
  const sheets = printed.locator('.worksheet-sheet')
  await sheets.nth(2).waitFor({ state: 'attached' })
  const standardText = await printed.textContent()
  await button(page, 'Page 2').click()
  await button(page, 'Mode libre').click()
  const panel = page.locator('#activity-editor')
  const points = panel.getByRole('spinbutton', { name: 'Points de la question', exact: true })
  assert.equal(await panel.getByRole('spinbutton', { name: /Points/ }).count(), 0)
  assert.equal(await button(panel, 'Descendre la page').count(), 0)
  assert.equal(await button(panel, 'Supprimer l’audio 3 et ses questions').count(), 0)
  assert.equal(await printed.textContent(), standardText)
  await button(panel, 'Créer une copie personnalisée').click()
  const customStatus = panel.getByRole('status').filter({ hasText: 'Évaluation personnalisée' })
  await customStatus.waitFor()
  assert.match(await customStatus.textContent(), /5 pts/)
  await button(page, 'Page 2').click()
  assert.equal(await points.nth(1).inputValue(), '2')
  await points.nth(1).fill('4')
  await button(panel, 'Monter l’audio 2').click()
  assert.equal(await panel.getByRole('textbox', { name: 'Énoncé', exact: true }).first().inputValue(), 'Musée')
  assert.equal(await points.first().inputValue(), '4')
  await button(panel, 'Supprimer l’audio 3 et ses questions').click()
  assert.equal(await points.count(), 2)
  assert.match(await customStatus.textContent(), /6 pts/)
  assert.match(await sheets.first().locator('.tcf-info-partie').first().textContent(), /Compréhension orale.*5 pts/s)
  await button(panel, 'Descendre la page').click()
  assert.match(await sheets.first().locator('.tcf-info-partie').first().textContent(), /Compréhension écrite.*1 pts/s)
  assert.equal(await sheets.nth(2).locator('[data-exercise-type="tcf-co-ex-1"]').count(), 1)

  await button(page, 'Enregistrer').click()
  const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  assert.equal(await button(save, 'Mettre à jour').count(), 0)
  await save.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignant Témoin')
  await button(save, 'Enregistrer').click()
  await save.waitFor({ state: 'detached' })
  assert.equal(saved.pages[0].customFrenchAssessment, true)
  const audio = saved.pages[2]
  assert.deepEqual(audio.tcfExercise.support.audios, [tracks[1], tracks[0]])
  assert.deepEqual(audio.tcfExercise.questions.map(({ enonce, audio, points }) => [enonce, audio, points]),
    [['Musée', 1, 4], ['Gare', 2, 1]])
  assert.equal(audio.tcfQuestionPoints, undefined)
  await page.reload()
  await customStatus.waitFor()
  assert.match(await customStatus.textContent(), /6 pts/)
  assert.match(await sheets.first().textContent(), /Évaluation personnalisée/)
  const pdf = await page.pdf({ preferCSSPageSize: true })
  const pdfText = execFileSync('pdftotext', ['-layout', '-', '-'], { input: pdf, encoding: 'utf8' })
  assert.match(pdfText, /Évaluation personnalisée/)
  assert.match(pdfText, /Compréhension orale[\s\S]*?5 pts/)
  assert.match(pdfText, /écouter 2 documents audio/)
  await page.goBack()
  await page.getByRole('status').filter({ hasText: /^Évaluation standard$/ }).waitFor()
  assert.equal(await printed.textContent(), standardText)
  console.log('Copie TCF distincte, barème et pistes audio conservés après réouverture.')
} finally {
  await browser.close()
}
