import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { chromium } from 'playwright'

const require = createRequire(import.meta.url)
const { load, root } = require('../../scripts/gattegno-loader.cjs')
const { exerciseTypeById } = load(root + '/src/math/catalog.ts')
const { createRng } = load(root + '/src/math/rng.ts')
const { tryGenerateSanteBlock } = load(root + '/src/sante/generate.ts')
const { tryGenerateSocieteBlock } = load(root + '/src/societe/generate.ts')
const { tryGenerateVieScolaireBlock, vieScolaireAudiosForType } = load(root + '/src/vie-scolaire/generate.ts')

const labels = { ce: 'Texte de la banque', co: 'Audio principal de la banque',
  pe: 'Sujet de production écrite', po: 'Scénario de production orale' }
const health = {
  ce: ['sante-soins-ce-adresse-a1', 'sante-specialistes-ce-a1'],
  co: ['sante-soins-co-rendez-vous-a1', 'sante-specialistes-co-cabinet-a1'],
  pe: ['sante-soins-pe-pharmacie-a1', 'sante-hygiene-pe-a2'],
  po: ['sante-soins-po-rendez-vous-a1', 'sante-hygiene-po-a2'],
}
const cases = [
  ['santé', tryGenerateSanteBlock, (skill) => health[skill]],
  ['société', tryGenerateSocieteBlock, (skill) => [`societe-voisins-${skill}`, `societe-paysages-${skill}`]],
  ['vie-scolaire', tryGenerateVieScolaireBlock,
    (skill) => [`vie-scolaire-reglement-${skill}`, `vie-scolaire-consignes-${skill}`]],
]
const config = (domain, exerciseType, extra) => ({
  domain, exerciseType, topic: exerciseTypeById[exerciseType].topic, count: 1, columns: 1, difficulty: 'facile', ...extra,
})
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const normalize = (text) => text.replace(/\s+/g, ' ').trim()
const button = (page, name) => page.getByRole('button', { name, exact: true })
const printed = (page) => page.locator('.print-only-sheets')

function expectedContent(generate, settings, skill) {
  const { items } = generate(settings, createRng(42))
  const tcf = items.map(({ tcf }) => tcf).filter(Boolean)
  if (skill === 'co') return tcf.flatMap((item) => item.kind === 'audio_cadre'
    ? item.questions.map(({ enonce }) => enonce) : [])
  if (skill === 'ce') return tcf.flatMap((item) => 'enonce' in item ? [item.enonce] : [])
  if (skill === 'po') return tcf.flatMap((item) => item.kind === 'dialogue' ? [item.situation.split('\n')[0]] : [])
  return tcf.flatMap((item) => item.kind === 'support' && 'consigne' in item.exercise.support
    ? [item.exercise.support.consigne.split('\n')[0]] : [])
}

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext({ baseURL, viewport: { width: 1440, height: 940 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url: baseURL }])
  for (const [domain, generate, types] of cases) {
    for (const [skill, label] of Object.entries(labels)) {
      const [origin, target] = types(skill)
      const targetAudio = skill === 'co' && domain === 'vie-scolaire' ? vieScolaireAudiosForType(target)[1] : undefined
      const targetValue = targetAudio ? `${target}:${targetAudio.id}` : target
      const expected = expectedContent(generate, config(domain, target, { grammarCoAudioId: targetAudio?.id }), skill)
      assert(expected.length > 0, target)
      const page = await context.newPage()
      try {
        page.setDefaultTimeout(12000)
        page.on('dialog', (dialog) => dialog.accept())
        await page.addInitScript((settings) => {
          localStorage.setItem('clairfle-fiche-sync', 'libre-test-only')
          history.replaceState({ clairfleFiche: { id: 'curriculum-support', name: 'Choix du support', recipe: {
            version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
            libreMode: false, libreSnapshot: null, printCorrections: false, pages: [settings],
          } } }, '')
        }, config(domain, origin))
        await page.goto('/generateur')
        const normal = page.locator('#activity-settings').getByLabel(label, { exact: true })
        const prior = await normal.inputValue()
        assert.notEqual(prior, targetValue, target)
        await normal.selectOption(targetValue)
        assert.equal(await normal.inputValue(), targetValue)
        const after = normalize(await printed(page).textContent())
        for (const content of expected) assert(after.includes(normalize(content)), `${target} · ${content}`)
        await button(page, 'Mode libre').click()
        const libre = page.locator('#activity-editor').getByLabel(label, { exact: true })
        assert.equal(await libre.inputValue(), targetValue)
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
