import assert from 'node:assert/strict'
import { chromium } from 'playwright'

const url = process.env.BASE_URL ?? 'http://127.0.0.1:5173'
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
try {
  const context = await browser.newContext()
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  for (const [domain, topic, exerciseType] of [
    ['fle-a1', 'fle-a1-l01', 'fle-a1-l01-ce'],
    ['fle-a1', 'fle-a1-l01', 'fle-a1-l01-co'],
    ['tcf-csc', 'tcf-ce', 'tcf-ce-ex-4'],
    ['tcf-csc', 'tcf-co', 'tcf-co-ex-3'],
  ]) {
    const page = await context.newPage()
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.addInitScript(config => {
      history.replaceState({ clairfleFiche: { id: null, name: 'Compréhension', recipe: {
        version: 1, seed: 42, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null, printCorrections: true, pages: [config],
      } } }, '', location.href)
    }, { domain, topic, exerciseType, count: 1, columns: 1, difficulty: 'facile' })
    await page.goto(url + '/generateur')
    await page.locator('#activity-editor').waitFor({ timeout: 60000 })
    await page.getByText('Contenu', { exact: true }).first().click()
    const list = page.locator('#activity-content .fq-picker').first()
    await list.waitFor()
    assert.equal(await page.locator('#activity-exercise .fq-picker').count(), 0)
    assert.match(await list.locator(':scope > summary').innerText(), /sur la fiche.*de la banque/)
    await list.locator('.fq-edit').first().click()
    const editor = page.locator('#activity-content .fq-rich-editor').first()
    const formats = editor.getByRole('group', { name: 'Type de réponse' })
    for (const label of ['Texte', 'Image', 'Phrase']) {
      await formats.getByRole('button', { name: new RegExp('^' + label + '( ·)?$') }).waitFor()
    }
    const prompt = editor.getByRole('textbox', { name: 'Énoncé', exact: true })
    await prompt.fill('Quel est le prénom de la personne ?')
    await editor.getByRole('button', { name: domain === 'fle-a1' ? 'Enregistrer' : 'Fermer', exact: true }).click()
    assert.match(await list.locator('.fq-selected').first().innerText(), /Quel est le prénom/)
    assert.deepEqual(errors, [])
    console.log(exerciseType, 'validé')
    await page.close()
  }
} finally {
  await browser.close()
}
