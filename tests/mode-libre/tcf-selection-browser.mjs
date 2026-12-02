import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { tcfSlotByTypeId } = load(root + '/src/tcf/catalog.ts')
const { tcfSlotBank, tcfBankAllLevels, tcfExerciseById } = load(root + '/src/tcf/loader.ts')
const { tcfLongAudioEntries, tcfMoyenAudioEntries, tcfScenarioAudioEntries } = load(root + '/src/tcf/audio-bank.ts')
const { resolveTcfExercise } = load(root + '/src/tcf/generate.ts')
const { drawSixCourtsCompose, drawAssociationCompose } = load(root + '/src/tcf/draw-series.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { grammarBankFor } = load(root + '/src/grammaire/curriculum/registry.ts')
const { grammarCoEntries, GRAMMAR_CO_BANK } = load(root + '/src/grammaire/exercises/co-bank.ts')
const { grammarCoStatements } = load(root + '/src/grammaire/exercises/co-true-false.ts')
const { GRAMMAR_CO_THEMES, grammarCoTypeId } = load(root + '/src/grammaire/exercises/co-themes.ts')
const { grammarSkillGroupForType, grammarSkillSupports, grammarSupportKey } = load(root + '/src/grammaire/exercises/skill-banks.ts')
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'

const config = (domain, exerciseType, topic, extra = {}) =>
  ({ domain, exerciseType, topic, count: 1, columns: 1, difficulty: 'facile', ...extra })
const button = (scope, name) => scope.getByRole('button', { name, exact: true })
const panel = (page) => page.locator('#activity-editor')
const normalPanel = (page) => page.locator('#activity-settings')
const printed = (page) => page.locator('.print-only-sheets')
const statements = (page) => panel(page).getByRole('textbox', { name: 'Énoncé', exact: true })
const values = (locator) => locator.evaluateAll((fields) => fields.map(({ value }) => value))
const questions = (page) => panel(page).getByRole('list', { name: 'Questions de la banque', exact: true }).getByRole('checkbox')
const mainAudioPicker = (page) => panel(page).getByLabel('Audio principal de la banque', { exact: true })
const oralScenarioPicker = (page) => panel(page).getByLabel('Scénario de production orale', { exact: true })
const bankLabels = { CO: 'Audio principal de la banque', CE: 'Texte de la banque',
  PE: 'Sujet de production écrite', PO: 'Scénario de production orale' }

const chooseGrammarActivity = (page, topic, type, id) => {
  const group = grammarSkillGroupForType(topic, type)
  const options = grammarSkillSupports(group)
  const row = options.find(({ source }) => source.type.id === type)
  const support = row.supports.find((entry) => entry.id === id && entry.level === 'A1')
  assert(support, id)
  return page.locator('#activity-settings, #activity-editor').getByLabel(bankLabels[group.skill], { exact: true })
    .selectOption(grammarSupportKey(row.source, support))
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 940 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  async function open(pages, evaluation = false, startLibre = true) {
    const page = await context.newPage()
    page.setDefaultTimeout(12000)
    page.on('dialog', (dialog) => dialog.accept())
    let saved
    await page.route('**/fiches/selection-temoin', async (route) => {
      assert.equal(route.request().method(), 'PUT')
      const { name, recipe } = route.request().postDataJSON()
      saved = recipe.pages.at(-1)
      await route.fulfill({ json: { fiche: { id: 'selection-temoin', name, recipe,
        domains: [pages[0].domain], createdAt: '2026-11-30T08:00:00Z', updatedAt: '2026-11-30T08:00:00Z' } } })
    })
    await page.addInitScript((recipe) => {
      localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
      if (!history.state?.clairfleFiche) history.replaceState({ ...history.state, clairfleFiche: {
        id: 'selection-temoin', name: 'Choix des supports', recipe,
      } }, '')
    }, { version: 1, seed: 42, institutional: {}, evalMode: evaluation, pointsPerQuestion: 1,
      libreMode: false, libreSnapshot: null, printCorrections: false, pages })
    await page.goto('/generateur')
    if (evaluation && pages.length > 1) await button(page, 'Page 2').click()
    if (startLibre) await button(page, 'Mode libre').click()
    return { page, save: async () => {
      await button(page, 'Enregistrer').click()
      const dialog = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
      await dialog.getByRole('textbox', { name: 'Enregistré par', exact: true }).fill('Enseignante témoin')
      await button(dialog, 'Mettre à jour').click()
      await dialog.waitFor({ state: 'detached' })
      return saved
    } }
  }
  const openTcf = (exerciseType, topic, extra, startLibre = true) => open([
    config('tcf-csc', 'tcf-consignes', 'tcf-info', { customFrenchAssessment: true, pointsPerQuestion: 0 }),
    config('tcf-csc', exerciseType, topic, extra),
  ], true, startLibre)

  const longAudios = tcfLongAudioEntries(tcfBankAllLevels('CO'))
  const longAudio = longAudios.find(({ audio }) => audio.endsWith('/ah-fait-beau-aujourd-hui.mp3'))
  assert(longAudio)
  const oldAudio = longAudios.find(({ audio }) => audio !== longAudio.audio)
  assert(oldAudio)
  const normalOral = await open([config('tcf-csc', 'tcf-co-ex-3', 'tcf-co', {
    tcfAudioPickMode: 'libre', tcfAudioSlots: [oldAudio.audio], tcfQuestionCount: 3, tcfQuestionPoints: [6, 5, 4],
  })], false, false)
  const simpleAudio = normalPanel(normalOral.page).getByLabel(bankLabels.CO, { exact: true })
  assert.equal(await simpleAudio.inputValue(), oldAudio.audio)
  await simpleAudio.selectOption(longAudio.audio)
  const printedOral = await printed(normalOral.page).textContent()
  for (const { enonce } of longAudio.questionPool) assert(printedOral.includes(enonce), enonce)
  assert.equal(await normalPanel(normalOral.page).getByLabel('Nombre de questions', { exact: true }).inputValue(), String(longAudio.questionPool.length))
  const savedNormalOral = await normalOral.save()
  assert.deepEqual(savedNormalOral.tcfAudioSlots, [longAudio.audio])
  assert.equal(savedNormalOral.tcfQuestionPoints, undefined)
  await normalOral.page.reload()
  assert.equal(await simpleAudio.inputValue(), longAudio.audio)
  await button(normalOral.page, 'Mode libre').click()
  assert.equal(await mainAudioPicker(normalOral.page).inputValue(), longAudio.audio)
  assert.deepEqual(await values(statements(normalOral.page)), longAudio.questionPool.map(({ enonce }) => enonce))
  await normalOral.page.close()
  const oral = await openTcf('tcf-co-ex-3', 'tcf-co', {
    tcfAudioPickMode: 'libre', tcfAudioSlots: [oldAudio.audio],
  })
  const audio = mainAudioPicker(oral.page)
  assert.equal(await audio.inputValue(), oldAudio.audio)
  const oldQuestions = await values(statements(oral.page))
  await audio.selectOption(longAudio.audio)
  assert.equal(await audio.inputValue(), longAudio.audio)
  const bankOrder = longAudio.questionPool.map(({ enonce }) => enonce)
  assert.equal(bankOrder[0], 'Au début, quel temps fait-il aujourd’hui ?')
  assert.equal(bankOrder.at(-1), 'Quel temps va-t-il faire demain ?')
  assert.deepEqual(await values(statements(oral.page)), bankOrder)
  assert(!oldQuestions.some((question) => bankOrder.includes(question)))
  assert.equal(await panel(oral.page).locator('.tcf-audio-player').getAttribute('src'), longAudio.audio)
  const transcriptionField = panel(oral.page).getByRole('textbox', { name: 'Transcription (corrigé)', exact: true })
  assert.equal(await transcriptionField.inputValue(), longAudio.exercise.support.transcription)
  await button(oral.page, 'Annuler').click()
  assert.equal(await audio.inputValue(), oldAudio.audio)
  assert.deepEqual(await values(statements(oral.page)), oldQuestions)
  await button(oral.page, 'Rétablir').click()
  assert.equal(await audio.inputValue(), longAudio.audio)
  assert.deepEqual(await values(statements(oral.page)), bankOrder)
  await panel(oral.page).getByText(/^Questions de la banque \(/).click()
  const coChecks = questions(oral.page)
  await coChecks.nth(5).check()
  await coChecks.first().check()
  for (let i = 1; i < await coChecks.count(); i++) if (i !== 5) await coChecks.nth(i).uncheck()
  assert.deepEqual(await values(statements(oral.page)), [bankOrder[0], bankOrder[5]])
  const savedOral = await oral.save()
  assert.equal(savedOral.tcfExercise.support.audio, longAudio.audio)
  assert.deepEqual(savedOral.tcfExercise.questions.map(({ enonce }) => enonce), [bankOrder[0], bankOrder[5]])
  await oral.page.reload()
  await button(oral.page, 'Page 2').click()
  assert.deepEqual(await values(statements(oral.page)), [bankOrder[0], bankOrder[5]])
  await oral.page.close()

  const legacyAudio = await open([config('tcf-csc', 'tcf-co-complet', 'tcf-co')])
  await mainAudioPicker(legacyAudio.page).selectOption(longAudio.audio)
  assert.deepEqual(await values(statements(legacyAudio.page)), bankOrder)
  const savedLegacy = await legacyAudio.save()
  assert.equal(resolveTcfExercise(savedLegacy, createRng(42)).support.audio, longAudio.audio)
  await legacyAudio.page.close()

  const independentConfig = config('tcf-csc', 'tcf-co-ex-3', 'tcf-co', {
    tcfAudioPickMode: 'libre', tcfAudioSlots: [longAudio.audio], tcfQuestionCount: 3, tcfQuestionPoints: [2, 3, 5],
  })
  const independent = await open([independentConfig], true)
  await panel(independent.page).getByText(/^Questions de la banque \(/).click()
  const independentChecks = questions(independent.page)
  const firstSelected = await independentChecks.evaluateAll((inputs) => inputs.findIndex((input) => input.checked))
  await independentChecks.nth(firstSelected).uncheck()
  const independentSaved = await independent.save()
  assert.deepEqual(independentSaved.tcfQuestionPoints, [3, 5])
  assert.deepEqual(resolveTcfExercise(independentSaved, createRng(42)).questions.map(({ points }) => points), [3, 5])
  await independent.page.close()

  const mediumAudio = await openTcf('tcf-co-ex-2', 'tcf-co')
  const slots = panel(mediumAudio.page).locator('.tcf-co-audio-slots').getByRole('combobox')
  const previousTracks = await values(slots)
  const previousQuestions = await values(statements(mediumAudio.page))
  const replacementTrack = tcfMoyenAudioEntries(tcfBankAllLevels('CO')).find(({ audio }) => !previousTracks.includes(audio))
  assert(replacementTrack)
  await slots.first().selectOption(replacementTrack.audio)
  assert.deepEqual(await values(slots), [replacementTrack.audio, ...previousTracks.slice(1)])
  assert.deepEqual(await values(statements(mediumAudio.page)), [
    ...replacementTrack.questionPool.slice(0, 2).map(({ enonce }) => enonce), ...previousQuestions.slice(2),
  ])
  const mediumPanel = panel(mediumAudio.page)
  const middleQuestions = mediumPanel.locator('fieldset.tcf-question-editor')
  const editedMiddle = 'Quel détail est donné dans la deuxième piste ?'
  await statements(mediumAudio.page).nth(2).fill(editedMiddle)
  await middleQuestions.nth(2).getByRole('spinbutton', { name: 'Points de la question' }).fill('7')
  await button(middleQuestions.nth(2), 'Verrouiller la question').click()
  const beforeTrackDraw = await mediumAudio.save()

  const audioThree = slots.nth(2)
  await audioThree.selectOption({ label: 'Tirer cette piste au hasard' })
  const afterSingleDraw = await values(slots)
  assert.deepEqual(afterSingleDraw.slice(0, 2), beforeTrackDraw.tcfExercise.support.audios.slice(0, 2))
  assert(!beforeTrackDraw.tcfExercise.support.audios.includes(afterSingleDraw[2]))
  assert.equal(await statements(mediumAudio.page).nth(2).inputValue(), editedMiddle)
  assert.equal(await button(middleQuestions.nth(2), 'Question verrouillée').getAttribute('aria-pressed'), 'true')

  const regenerate = button(mediumPanel, 'Autre série au hasard')
  await regenerate.click()
  const afterSeriesDraw = await values(slots)
  assert.equal(afterSeriesDraw[1], afterSingleDraw[1])
  assert(!afterSingleDraw.includes(afterSeriesDraw[0]))
  assert(!afterSingleDraw.includes(afterSeriesDraw[2]))
  assert.equal(new Set(afterSeriesDraw).size, 3)
  assert(await regenerate.evaluate((control) => control === document.activeElement))
  const afterTrackDraw = await mediumAudio.save()
  assert.deepEqual(afterTrackDraw.tcfExercise.questions.filter(({ audio }) => audio === 2),
    beforeTrackDraw.tcfExercise.questions.filter(({ audio }) => audio === 2))
  assert.equal(afterTrackDraw.tcfExercise.questions[2].points, 7)
  await button(middleQuestions.nth(0), 'Verrouiller la question').click()
  await button(middleQuestions.nth(4), 'Verrouiller la question').click()
  assert(await regenerate.isDisabled())
  await mediumAudio.page.close()

  const oldShorts = drawSixCourtsCompose('A0-A1', createRng(42))
  assert(oldShorts)
  oldShorts.questions = oldShorts.questions.map(({ audio: _audio, ...question }, index) => index === 0
    ? { ...question, points: 4, libreLocked: true, libreId: 'court-temoin' } : question)
  const shortAudio = await open([config('tcf-csc', 'tcf-co-ex-1', 'tcf-co', { tcfExercise: oldShorts })])
  await button(shortAudio.page, 'Fermer le mode libre').click()
  await button(shortAudio.page, 'Régénérer cet exercice').click()
  await button(shortAudio.page, 'Mode libre').click()
  const savedShorts = (await shortAudio.save()).tcfExercise
  assert.equal(savedShorts.support.audios[0], oldShorts.support.audios[0])
  assert(savedShorts.support.audios.slice(1).every((track) => !oldShorts.support.audios.includes(track)))
  assert.deepEqual(savedShorts.questions[0], { ...oldShorts.questions[0], audio: 1 })
  await shortAudio.page.close()

  const defaultDraw = await open([config('tcf-csc', 'tcf-co-ex-2', 'tcf-co')])
  await button(defaultDraw.page, 'Fermer le mode libre').click()
  await button(defaultDraw.page, 'Régénérer cet exercice').click()
  await button(defaultDraw.page, 'Mode libre').click()
  const defaultSaved = await defaultDraw.save()
  assert.equal(defaultSaved.tcfExercise, undefined)
  assert.notEqual(defaultSaved.tcfAudioPickMode, 'libre')
  await defaultDraw.page.close()

  const scenarios = tcfScenarioAudioEntries(tcfBankAllLevels('CO'))
  const originalAssociation = drawAssociationCompose('A0-A1', createRng(42))
  assert(originalAssociation)
  const scores = [1, 2, 3, 4, 5, 6]
  const customDecoy = originalAssociation.situations.find((situation) => situation.dialogue == null)
  customDecoy.image = '/lib/images/tcf/co/objets/5-tomates.webp'
  const association = await open([
    config('tcf-csc', 'tcf-consignes', 'tcf-info', { customFrenchAssessment: true, pointsPerQuestion: 0 }),
    config('tcf-csc', 'tcf-co-ex-4', 'tcf-co', { tcfExercise: originalAssociation, tcfQuestionPoints: scores }),
  ], true)
  const assocPanel = panel(association.page)
  const assocSlots = assocPanel.locator('.tcf-co-audio-slots').getByRole('combobox')
  const oldTracks = await values(assocSlots)
  const transcription = assocPanel.getByRole('textbox', { name: 'Transcription 2', exact: true })
  const teacherNote = (await transcription.inputValue()) + ' Précision conservée pour le corrigé.'
  await transcription.fill(teacherNote)
  const retainedKeys = new Set(oldTracks.slice(1).map((path) => scenarios.find(({ audio }) => audio === path).scenarioScene.sceneKey))
  const candidate = scenarios.find(({ audio, scenarioScene }) =>
    !oldTracks.includes(audio) && !retainedKeys.has(scenarioScene.sceneKey) &&
    !originalAssociation.situations.some(({ image }) => image === scenarioScene.image))
  assert(candidate)
  await assocSlots.first().selectOption(candidate.audio)
  const explicitTracks = [candidate.audio, ...oldTracks.slice(1)]
  assert.deepEqual(await values(assocSlots), explicitTracks)
  assert.equal(await transcription.inputValue(), teacherNote)
  await button(association.page, 'Annuler').click()
  assert.deepEqual(await values(assocSlots), oldTracks)
  await button(association.page, 'Rétablir').click()
  assert.deepEqual(await values(assocSlots), explicitTracks)
  await assocSlots.nth(2).selectOption({ label: 'Tirer cette piste au hasard' })
  const drawnTracks = await values(assocSlots)
  assert.deepEqual([drawnTracks[0], drawnTracks[1], drawnTracks[3]], [explicitTracks[0], explicitTracks[1], explicitTracks[3]])
  assert(!explicitTracks.includes(drawnTracks[2]))
  assert.equal(await transcription.inputValue(), teacherNote)
  const confirm = button(assocPanel, 'Confirmer le corrigé du support')
  await confirm.click()
  const savedAssociation = await association.save()
  assert.deepEqual(savedAssociation.tcfQuestionPoints, scores)
  assert.equal(savedAssociation.tcfExercise.points, 21)
  assert.equal(savedAssociation.tcfExercise.libreSupportReview, false)
  assert.deepEqual(savedAssociation.tcfExercise.support.audios, drawnTracks)
  assert.equal(savedAssociation.tcfExercise.support.transcription[1], teacherNote)
  assert.deepEqual(savedAssociation.tcfExercise.situations.filter(({ dialogue }) => dialogue !== 1 && dialogue !== 3),
    originalAssociation.situations.filter(({ dialogue }) => dialogue !== 1 && dialogue !== 3))
  assert.deepEqual(savedAssociation.tcfExercise.situations.map(({ id }) => id), originalAssociation.situations.map(({ id }) => id))
  await association.page.reload()
  await button(association.page, 'Page 2').click()
  assert.equal(await transcription.inputValue(), teacherNote)
  assert.deepEqual(await values(assocSlots), drawnTracks)
  await association.page.close()

  const standaloneAssociation = await open([config('tcf-csc', 'tcf-co-ex-4', 'tcf-co', {
    tcfAudioPickMode: 'libre', tcfAudioSlots: oldTracks,
  })])
  await button(standaloneAssociation.page, 'Fermer le mode libre').click()
  await normalPanel(standaloneAssociation.page).getByText('Pistes de la série', { exact: true }).click()
  const normalSlots = standaloneAssociation.page.locator('.settings-panel .tcf-co-audio-slots select')
  assert.deepEqual(await values(normalSlots), oldTracks)
  assert.equal(await normalSlots.first().locator('option[value=""]').textContent(), 'Tirer cette piste au hasard')
  await standaloneAssociation.page.close()

  for (const [type, topic, label] of [
    ['tcf-ce-ex-4', 'tcf-ce', 'Texte de la banque'],
    ['tcf-pe-ex-4', 'tcf-pe', 'Sujet de production écrite'],
    ['tcf-po', 'tcf-po', 'Scénario de production orale'],
  ]) {
    const { page, save } = await openTcf(type, topic, undefined, false)
    const picker = normalPanel(page).getByLabel(label, { exact: true })
    const current = await picker.inputValue()
    const source = tcfSlotBank('A0-A1', tcfSlotByTypeId[type]).find((entry) =>
      entry.id !== current && (topic !== 'tcf-ce' || entry.questions.length >= 2))
    assert(source, type)
    const before = await printed(page).textContent()
    await picker.selectOption(source.id)
    assert.equal(await picker.inputValue(), source.id)
    assert.notEqual(await printed(page).textContent(), before, type)
    await button(page, 'Mode libre').click()
    assert.equal(await panel(page).getByLabel(label, { exact: true }).inputValue(), source.id)
    if (topic === 'tcf-ce') {
      assert.deepEqual(await values(statements(page)), source.questions.map(({ enonce }) => enonce))
      await panel(page).getByText(/^Questions de la banque \(/).click()
      const ceChecks = questions(page)
      assert.equal(await ceChecks.count(), source.questions.length)
      await ceChecks.first().uncheck()
      assert(!(await values(statements(page))).includes(source.questions[0].enonce))
    }
    assert.equal(resolveTcfExercise(await save(), createRng(42)).id, source.id)
    await page.close()
  }

  const train = tcfExerciseById('tcf-a0a1-po-img-controle-train')
  const doctor = tcfExerciseById('tcf-a0a1-po-img-chez-le-docteur')
  const scene = await open([config('tcf-csc', 'tcf-po', 'tcf-po', {
    tcfBankId: train.id, tcfExercise: { ...train, support: { ...train.support,
      questions: [...train.support.questions, 'Question ajoutée sur le train'],
    } },
  })])
  const domain = generatorButton(panel(scene.page), 'Domaine')
  const pickScene = oralScenarioPicker(scene.page)
  const [domainBounds, activityBounds] = await Promise.all([domain.boundingBox(), pickScene.boundingBox()])
  assert(domainBounds && activityBounds && domainBounds.x < activityBounds.x)
  assert(Math.abs(domainBounds.y - activityBounds.y) < 8)
  const visibleScene = () => printed(scene.page).locator('.tcf-timeline img').evaluateAll((images) =>
    [...new Set(images.map((image) => image.getAttribute('src')))])
  assert.deepEqual(await visibleScene(), train.support.images)
  await pickScene.selectOption({ label: 'Chez le médecin' })
  assert.deepEqual(await visibleScene(), doctor.support.images)
  assert.match(await printed(scene.page).textContent(), /Qu’est-ce que la médecin donne à la patiente/)
  assert.doesNotMatch(await printed(scene.page).textContent(), /homme en uniforme|Question ajoutée sur le train/)
  await button(scene.page, 'Annuler').click()
  assert.deepEqual(await visibleScene(), train.support.images)
  assert.match(await printed(scene.page).textContent(), /Question ajoutée sur le train/)
  await button(scene.page, 'Rétablir').click()
  assert.deepEqual(await visibleScene(), doctor.support.images)
  const savedScene = await scene.save()
  assert.equal(savedScene.tcfBankId, doctor.id)
  assert.equal(savedScene.tcfExercise, undefined)
  assert.deepEqual(resolveTcfExercise(savedScene, createRng(42)).support, doctor.support)
  await scene.page.reload()
  await printed(scene.page).locator('.tcf-timeline img').first().waitFor({ state: 'attached' })
  assert.deepEqual(await visibleScene(), doctor.support.images)
  await scene.page.close()

  const standard = await open([
    config('tcf-csc', 'tcf-consignes', 'tcf-info'),
    config('tcf-csc', 'tcf-po', 'tcf-po', { tcfBankId: train.id }),
  ], true, false)
  const normalScenario = normalPanel(standard.page).getByLabel(bankLabels.PO, { exact: true })
  await normalScenario.selectOption(doctor.id)
  await normalPanel(standard.page).getByRole('status').filter({ hasText: /^Évaluation personnalisée/ }).waitFor()
  assert.equal(await normalScenario.inputValue(), doctor.id)
  const copy = await standard.page.evaluate(() => history.state.clairfleFiche)
  assert.equal(copy.id, null)
  assert.equal(copy.recipe.pages[1].tcfBankId, doctor.id)
  await standard.page.goBack()
  await button(standard.page, 'Mode libre').click()
  await button(standard.page, 'Page 2').click()
  assert.equal(await oralScenarioPicker(standard.page).inputValue(), train.id)
  await standard.page.close()

  const theme = GRAMMAR_CO_THEMES.find(({ id }) =>
    grammarCoEntries(id, 'A1').filter(({ exercise }) => exercise.questions.length >= 2).length >= 2)
  assert(theme)
  const recordings = grammarCoEntries(theme.id, 'A1').filter(({ exercise }) => exercise.questions.length >= 2)
  const co = await open([config('grammaire', grammarCoTypeId(theme.subId), theme.topic, {
    count: 2, grammarCoLevel: 'A1', grammarCoAudioId: recordings[0].exercise.id,
  })], false, false)
  await chooseGrammarActivity(co.page, theme.topic, grammarCoTypeId(theme.subId), recordings[1].exercise.id)
  const grammarAudio = normalPanel(co.page).getByLabel(bankLabels.CO, { exact: true })
  const chosenGrammarAudio = await grammarAudio.inputValue()
  assert(chosenGrammarAudio.endsWith(`:${recordings[1].exercise.id}`))
  await button(co.page, 'Mode libre').click()
  assert.equal(await mainAudioPicker(co.page).inputValue(), chosenGrammarAudio)
  await panel(co.page).getByText(/^Questions de la banque \(/).click()
  const grammarCoChecks = questions(co.page)
  const grammarPool = await grammarCoChecks.count()
  await grammarCoChecks.first().uncheck()
  assert.equal(await grammarCoChecks.count(), grammarPool)
  const savedGrammarCo = await co.save()
  assert.equal(savedGrammarCo.tcfExercise.id, recordings[1].exercise.id)
  assert.equal(savedGrammarCo.tcfExercise.questions.length, grammarPool - 1)
  await co.page.reload()
  await panel(co.page).getByText(/^Questions de la banque \(/).click()
  assert.equal(await grammarCoChecks.count(), grammarPool)
  assert.equal(await grammarCoChecks.first().isChecked(), false)
  await co.page.close()

  const route = GRAMMAR_CO_BANK.find(({ exercise }) => exercise.id === 'gram-co-se-deplacer-piste170')
  assert(route)
  const routeTheme = GRAMMAR_CO_THEMES.find(({ id }) => id === route.theme)
  const listening = await open([config('grammaire', grammarCoTypeId(routeTheme.subId), routeTheme.topic, {
    count: 2, grammarCoLevel: route.level, grammarCoAudioId: route.exercise.id,
  })], true)
  const listeningPanel = panel(listening.page)
  const variant = async (label) => {
    await generatorButton(listening.page, 'Présentation').click()
    await listening.page.getByRole('option', { name: label, exact: true }).click()
  }
  const customQuestion = 'Comment traverse-t-on la rue ?'
  await statements(listening.page).first().fill(customQuestion)
  await variant('Vrai ou faux')
  const statementSelector = listeningPanel.getByText(/^Affirmations de la banque \(/)
  const statementChecks = listeningPanel.getByRole('list', { name: 'Affirmations de la banque' }).getByRole('checkbox')
  const printedTable = printed(listening.page).locator('.grammar-co-true-false').first()
  const printedStatements = () => printedTable.locator('tbody th > span').allTextContents()
  const options = grammarCoStatements(route.exercise)
  const rowText = (indices) => indices.map((index, position) => `${position + 1}. ${options[index].text}`)
  await statementSelector.click()
  assert.equal(await statementChecks.count(), options.length)
  await statementChecks.nth(-1).check()
  await statementChecks.first().uncheck()
  const selection = [1, options.length - 1]
  assert.deepEqual(await printedStatements(), rowText(selection))
  await button(listening.page, 'Annuler').click()
  assert.deepEqual(await printedStatements(), rowText([0, ...selection]))
  await button(listening.page, 'Rétablir').click()
  assert.deepEqual(await printedStatements(), rowText(selection))
  await variant('Questions')
  assert.equal(await statements(listening.page).first().inputValue(), customQuestion)
  await variant('Vrai ou faux')
  assert.deepEqual(await printedStatements(), rowText(selection))
  const savedStatements = await listening.save()
  assert.deepEqual(savedStatements.grammarCoStatementSelection, {
    audioId: route.exercise.id,
    ids: selection.map((index) => options[index].id),
  })
  assert.equal(savedStatements.tcfExercise.questions[0].enonce, customQuestion)
  await listening.page.reload()
  await printedTable.waitFor({ state: 'attached' })
  assert.deepEqual(await printedStatements(), rowText(selection))
  await statementSelector.click()
  await statementChecks.first().check()
  await statementChecks.nth(1).uncheck()
  await statementChecks.first().uncheck()
  assert(await statementChecks.nth(-1).isDisabled())
  await button(listeningPanel, 'Réinitialiser le choix').click()
  assert.deepEqual(await printedStatements(), rowText([0, 1]))
  await listening.page.close()

  const readingType = 'gram-ex-futur-proche-communication-ce'
  const readingBank = grammarBankFor(readingType, 'A1')
  const grammar = await open([config('grammaire', readingType, 'gram-avenir', {
    grammarActivityId: readingType, grammarBankRevision: readingBank.revision, grammarLevel: 'A1',
    grammarPresentation: 'document-set', grammarDocumentCount: 1,
  })])
  const grammarPanel = panel(grammar.page)
  await grammarPanel.getByText('Textes de la banque', { exact: true }).click()
  const docs = grammarPanel.getByRole('list', { name: 'Textes de la banque', exact: true })
  const unselected = await docs.getByRole('checkbox').evaluateAll((inputs) => inputs.findIndex((input) => !input.checked))
  await docs.getByRole('checkbox').nth(unselected).check()
  assert.equal(await docs.locator('input:checked').count(), 2)
  const firstDocument = grammarPanel.getByRole('group', { name: 'Question 1', exact: true })
  await firstDocument.getByText('Questions du texte', { exact: true }).click()
  const details = firstDocument.getByRole('list', { name: 'Questions du texte', exact: true })
  const count = await details.locator('input:checked').count()
  await details.getByRole('checkbox').first().uncheck()
  const savedReading = await grammar.save()
  assert.equal(savedReading.grammarDocumentCount, 2)
  assert.equal(savedReading.grammarSnapshot.questions[0].unit.questions.length, count - 1)
  await grammar.page.reload()
  await grammarPanel.getByText('Textes de la banque', { exact: true }).click()
  assert.equal(await docs.locator('input:checked').count(), 2)
  await firstDocument.getByText('Questions du texte', { exact: true }).click()
  assert.equal(await details.locator('input:checked').count(), count - 1)
  const selectedReading = readingBank.units.find(({ id }) => !savedReading.grammarSnapshot.questions.some((question) => question.id === id))
  assert(selectedReading)
  await chooseGrammarActivity(grammar.page, 'gram-avenir', readingType, selectedReading.id)
  const newReading = await grammar.save()
  assert.equal(newReading.grammarSupportId, selectedReading.id)
  assert.equal(newReading.grammarDocumentCount, 1)
  assert.equal(newReading.grammarSnapshot.editedInLibre, undefined)
  assert.deepEqual(newReading.grammarSnapshot.questions.map(({ id }) => id), [selectedReading.id])
  await grammar.page.close()
  for (const [skill, presentation] of [['pe', 'open-written'], ['po', 'open-oral']]) {
    const type = `gram-ex-e2-communication-${skill}`
    const bank = grammarBankFor(type, 'A1')
    const production = await open([config('grammaire', type, 'gram-temps', {
      grammarActivityId: type, grammarBankRevision: bank.revision, grammarLevel: 'A1', grammarPresentation: presentation,
    })])
    await panel(production.page).getByText('Sujets de la banque', { exact: true }).click()
    const subjects = panel(production.page).getByRole('list', { name: 'Sujets de la banque' })
    const original = await subjects.getByRole('checkbox').evaluateAll((inputs) => inputs.findIndex((input) => input.checked))
    const chosen = (original + 1) % bank.units.length
    await subjects.getByRole('checkbox').nth(chosen).check()
    await subjects.getByRole('checkbox').nth(original).uncheck()
    const savedProduction = await production.save()
    assert.equal(savedProduction.count, 1)
    assert.equal(savedProduction.grammarSnapshot.questions[0].id, bank.units[chosen].id)
    await chooseGrammarActivity(production.page, 'gram-temps', type, bank.units[original].id)
    const newProduction = await production.save()
    assert.equal(newProduction.grammarSupportId, bank.units[original].id)
    assert.equal(newProduction.grammarSnapshot.editedInLibre, undefined)
    assert.deepEqual(newProduction.grammarSnapshot.questions.map(({ id }) => id), [bank.units[original].id])
    await production.page.close()
  }
  console.log('Banques CO, CE, PE et PO du TCF et de Grammaire, passage entre les modes et réouverture vérifiés.')
} finally {
  await browser.close()
}
