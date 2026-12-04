import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { tryGenerateSanteBlock } = load(root + '/src/sante/generate.ts')
const { santeReadingBank } = load(root + '/src/sante/reading.ts')
const { santeWritingBank } = load(root + '/src/sante/writing.ts')
const { santeOralBank } = load(root + '/src/sante/oral.ts')
const { tryGenerateSocieteBlock } = load(root + '/src/societe/generate.ts')
const { societeSupportBank } = load(root + '/src/societe/communication-bank.ts')
const { tryGenerateVieScolaireBlock } = load(root + '/src/vie-scolaire/generate.ts')
const { vieScolaireAudiosForType } = load(root + '/src/vie-scolaire/listening.ts')
const { schoolCommunicationBank } = load(root + '/src/vie-scolaire/communication.ts')

const labels = { ce: 'Texte de la banque', co: 'Audio principal de la banque',
  pe: 'Sujet de production écrite', po: 'Scénario de production orale' }
const health = {
  ce: ['sante-corps-ce-a1', 'sante-corps-ce-a1', santeReadingBank('sante-corps-ce-a1')],
  co: ['sante-soins-co-rendez-vous-a1', 'sante-soins-co-edito-065-b1'],
  pe: ['sante-soins-pe-a2', 'sante-soins-pe-a2', santeWritingBank('sante-soins-pe-a2').filter(({ type_exercice }) => type_exercice === 'question_texte')],
  po: ['sante-soins-po-rendez-vous-a1', 'sante-soins-po-rendez-vous-a1', santeOralBank('sante-soins-po-rendez-vous-a1')],
}
const cases = [
  ['santé', tryGenerateSanteBlock, (skill) => health[skill]],
  ['société', tryGenerateSocieteBlock, (skill) => {
    const type = skill === 'co' ? 'societe-langues-co' : `societe-voisins-${skill}`
    return [type, type]
  }],
  ['vie-scolaire', tryGenerateVieScolaireBlock,
    (skill) => [`vie-scolaire-reglement-${skill}`, `vie-scolaire-reglement-${skill}`,
      skill === 'co' ? undefined : schoolCommunicationBank('reglement', skill).map(({ exercise }) => exercise)]],
]
const config = (domain, exerciseType, extra) => ({
  domain, exerciseType, topic: exerciseTypeById[exerciseType].topic, count: 1, columns: 1, difficulty: 'facile', ...extra,
})
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const normalize = (text) => text.replace(/\s+/g, ' ').trim()
const button = (page, name) => page.getByRole('button', { name, exact: true })
const printed = (page) => page.locator('.print-only-sheets')

function supportSelection(domain, id) {
  return domain === 'vie-scolaire' ? { schoolSupportId: id } : { santeBodyTextId: id }
}

function expectedContent(generate, settings, skill) {
  const { instruction, items } = generate(settings, createRng(42))
  const tcf = items.map(({ tcf }) => tcf).filter(Boolean)
  if (skill === 'co') return tcf.flatMap((item) => item.kind === 'audio_cadre'
    ? item.questions.map(({ enonce }) => enonce) : [])
  if (skill === 'ce') return tcf.flatMap((item) => 'enonce' in item ? [item.enonce] : [])
  if (skill === 'po') return tcf.some((item) => item.kind === 'support' && item.exercise.type_exercice === 'image_interaction')
    ? [instruction.split('\n').at(-1)]
    : tcf.flatMap((item) => item.kind === 'dialogue' ? [item.situation.split('\n')[0]] : [])
  return tcf.flatMap((item) => item.kind === 'support' && 'consigne' in item.exercise.support
    ? [item.exercise.support.consigne.split('\n')[0]] : [])
}

async function checkHealthReadingQuantity(page, expected) {
  const normalQuantity = page.locator('#activity-settings').getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  const rendered = printed(page).locator('.tcf-enonce-text')
  await page.emulateMedia({ media: 'print' })
  const pages = await printed(page).locator('.sheet-body').evaluateAll((bodies) => bodies.map((body) =>
    ({ height: body.clientHeight, scrollHeight: body.scrollHeight })))
  assert(pages.length > 1)
  assert(pages.every(({ height, scrollHeight }) => height > 0 && scrollHeight <= height + 2), JSON.stringify(pages))
  await page.emulateMedia({ media: 'screen' })
  for (const count of [2, 4]) {
    await normalQuantity.fill(String(count))
    assert.deepEqual(await rendered.allTextContents(), expected.slice(0, count))
  }
  await button(page, 'Mode libre').click()
  const panel = page.locator('#activity-editor')
  const quantity = panel.getByRole('spinbutton', { name: 'Nombre de questions', exact: true })
  const edit = 'Question adaptée à cette classe.'
  const statements = panel.getByRole('textbox', { name: 'Énoncé', exact: true })
  await statements.first().fill(edit)
  await panel.getByText(`Questions de la banque (4 / ${expected.length})`, { exact: true }).click()
  const listed = panel.getByRole('list', { name: 'Questions de la banque', exact: true }).getByRole('checkbox')
  assert.equal(await listed.count(), expected.length)
  await button(panel, 'Verrouiller la question').nth(3).click()
  await quantity.fill('2')
  assert.deepEqual(await rendered.allTextContents(), [edit, expected[3]])
  await quantity.fill('4')
  assert.deepEqual(await rendered.allTextContents(), [edit, expected[3], expected[1], expected[2]])
  assert.equal(await panel.getByRole('button', { name: 'Question verrouillée', exact: true }).count(), 1)
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 940 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const [domain, generate, types] of cases) {
    for (const [skill, label] of Object.entries(labels)) {
      const [origin, target, bank] = types(skill)
      const [firstSupport, nextSupport] = bank ?? []
      if (bank) assert(nextSupport, target)
      const targetAudio = skill === 'co' && domain === 'vie-scolaire'
        ? vieScolaireAudiosForType(target).find(({ id }) => id.startsWith('gram-co-')) : undefined
      const societyBank = domain === 'société' ? societeSupportBank(target) : []
      const societySupport = domain === 'société' ? (skill === 'co'
        ? societyBank.find(({ bank }) => bank === 'tcf')?.exercise : societyBank[1]?.exercise) : undefined
      if (domain === 'société') assert(societySupport, target)
      const targetId = targetAudio?.id ?? nextSupport?.id ?? societySupport?.id
      const targetValue = targetId ? `${target}:${targetId}` : target
      const expected = expectedContent(generate, config(domain, target, {
        grammarCoAudioId: targetAudio?.id, ...supportSelection(domain, nextSupport?.id),
        societeSupportId: societySupport?.id, count: nextSupport?.questions.length || 1,
      }), skill)
      assert(expected.length > 0, target)
      const page = await context.newPage()
      try {
        page.setDefaultTimeout(60000)
        page.on('dialog', (dialog) => dialog.accept())
        await page.addInitScript((settings) => {
          localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
          history.replaceState({ clairfleFiche: { id: 'curriculum-support', name: 'Choix du support', recipe: {
            version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
            libreMode: false, libreSnapshot: null, printCorrections: false, pages: [settings],
          } } }, '')
        }, config(domain, origin, supportSelection(domain, firstSupport?.id)))
        await page.goto('/generateur')
        const normal = page.locator('#activity-settings').getByLabel(label, { exact: true })
        const prior = await normal.inputValue()
        assert.notEqual(prior, targetValue, target)
        await normal.selectOption(targetValue)
        assert.equal(await normal.inputValue(), targetValue)
        const after = normalize(await printed(page).textContent())
        for (const content of expected) assert(after.includes(normalize(content)), `${target} · ${content}`)
        if (domain === 'société' && skill === 'ce') {
          const image = printed(page).locator('.tcf-ce-art img')
          assert.equal(await image.count(), 1)
          assert.match(await image.getAttribute('src'), /societe\/ce-documents\//)
          const format = page.locator('#activity-settings').getByRole('group', { name: 'Format du document de compréhension écrite' })
          await button(format, 'Texte').click()
          assert.equal(await image.count(), 0)
          await button(format, 'Image').click()
          assert.equal(await image.count(), 1)
        }
        if (domain === 'société' && skill === 'po') {
          const frames = await printed(page).locator('.tcf-timeline-step img').evaluateAll((images) => images.map((img) => img.src))
          assert.equal(frames.length, 4)
          assert.equal(new Set(frames).size, 4)
        }
        if (skill === 'ce' && domain === 'santé') await checkHealthReadingQuantity(page, expected)
        else await button(page, 'Mode libre').click()
        const libre = page.locator('#activity-editor').getByLabel(label, { exact: true })
        if (skill === 'po' && domain === 'santé') assert.equal(await page.locator('#activity-editor')
          .getByRole('spinbutton', { name: 'Nombre de questions', exact: true }).count(), 0)
        assert.equal(await libre.inputValue(), targetValue)
        if (societySupport?.type_exercice === 'complet') {
          assert.equal(await page.locator('#activity-editor').getByRole('textbox', { name: 'Audio : Audio', exact: true }).count(), 1)
          assert.equal(await page.locator('#activity-editor').getByRole('textbox', { name: 'Audio : Audio', exact: true })
            .inputValue(), societySupport.support.audio)
          const previousQuestions = expectedContent(generate, config(domain, origin), 'co')
          assert(previousQuestions.every((question) => !after.includes(normalize(question))))
          await page.locator('#activity-editor').getByRole('textbox', { name: 'Énoncé', exact: true }).first().fill('Question sur la nouvelle écoute')
          assert(normalize(await printed(page).textContent()).includes('Question sur la nouvelle écoute'))
        }
        await libre.selectOption(prior)
        assert.equal(await libre.inputValue(), prior)
        assert.notEqual(normalize(await printed(page).textContent()), after)
        await button(page, 'Fermer le mode libre').click()
        assert.equal(await normal.inputValue(), prior)
      } finally {
        await page.close()
      }
    }
    console.log(`Banques CE, CO, PE et PO vérifiées dans les deux modes pour ${domain}.`)
  }
} finally {
  await browser.close()
}
