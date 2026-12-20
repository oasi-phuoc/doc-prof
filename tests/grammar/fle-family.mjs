import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.setDefaultTimeout(60000)
  await page.goto(url + '/generateur', { waitUntil: 'domcontentloaded' })
  const pick = async (field, name) => {
    await generatorButton(page, field).click()
    await page.getByRole('option', { name, exact: true }).click({ timeout: 8000 })
  }
  await pick('Domaine', 'FLE A1')
  for (const intro of [true, false]) {
    if (!intro) await pick('Thème', '2. Parler de sa famille')
    const sheet = page.locator('.worksheet-sheet.is-fle-page:visible').first()
    if (intro) {
      await sheet.locator('[data-identity="alphabetWords"]').waitFor({ timeout: 10000 })
      await pick('Sous-thème', '3. Les métiers')
      await pick('Rubrique', 'Pages de vocabulaire')
      await sheet.locator('[data-identity="jobWords"]').waitFor()
      assert.equal(await sheet.locator('.iv-jobs img').count(), 6)
    } else {
      await sheet.locator('[data-family="familyWords"]').waitFor({ timeout: 10000 })
      assert.equal(await sheet.locator('.fv-blank').count(), 0)
      await pick('Thème', '15. Mon corps')
      await pick('Sous-thème', '2. Les parties du visage')
      await sheet.locator('[data-family="faceWords"]').waitFor()
      await page.getByRole('button', { name: /le menton/ }).first().click()
      await page.waitForFunction(() => [...document.querySelectorAll('.fle-word-audio audio')]
        .some(audio => audio.src.endsWith('/menton.mp3') && audio.readyState >= 2))
      await pick('Thème', '2. Parler de sa famille')
    }
    await page.getByRole('button', { name: 'Guide et dossier de la leçon' }).click()
    const dialog = page.getByRole('dialog', { name: 'Cours FLE' })
    const click = name => dialog.getByRole('button', { name, exact: true }).click()
    const select = dialog.getByRole('combobox', { name: 'Fiche', exact: true })
    assert.equal(await select.inputValue(), intro ? 'jobWords' : 'familyWords')
    await page.evaluate(() => {
      window.print = () => {
        const stack = document.querySelector('.fle-stack')
        window.printed = stack.innerHTML
        window.metrics = [...stack.children].map(el => ({
          page: el.dataset.family ?? el.dataset.identity ?? el.querySelector('h2')?.textContent,
          overflow: Math.ceil(el.scrollHeight - el.clientWidth * 297 / 210),
          wide: el.scrollWidth - el.clientWidth,
          missing: [...el.querySelectorAll('img')].filter(i => !i.naturalWidth).length,
          answer: el.innerText.includes('Corrigé'),
        }))
      }
    })
    const groups = {}
    const [pages, sheets, n] = intro ? [10, 5, 12] : [5, 3, 6]
    for (const [action, count, file] of [
      ['Imprimer les ' + pages + ' pages de vocabulaire', pages, 'lexique'],
      ['Imprimer les fiches de vocabulaire', sheets, 'fiches'],
      ['Imprimer les exercices de vocabulaire', n, 'exercices'],
      ['Imprimer le dossier de vocabulaire', pages + sheets + n, 'eleve'],
      ['Imprimer les corrigés de vocabulaire', sheets + n, 'corriges'],
    ]) {
      await page.evaluate(() => { window.metrics = null })
      await click(action)
      await page.waitForFunction(() => window.metrics)
      const rows = await page.evaluate(() => window.metrics)
      assert.equal(rows.length, count)
      groups[file] = rows.map(r => r.page)
      assert.equal(new Set(groups[file]).size, count)
      if (file === 'eleve') assert.deepEqual(groups.eleve, [...groups.lexique, ...groups.fiches, ...groups.exercices])
      if (file === 'corriges') assert.deepEqual(groups.corriges, [...groups.fiches, ...groups.exercices])
      for (const row of rows) {
        assert.ok(row.page && row.overflow <= 3 && row.wide <= 1 && !row.missing, JSON.stringify(row))
        assert.equal(row.answer, file === 'corriges', row.page)
      }
      if (process.env.FLE_PDF_DIR) {
        const output = await context.newPage()
        await output.setContent(await page.evaluate(() => '<base href="' + location.origin + '/">' +
          [...document.querySelectorAll('style,link[rel=stylesheet]')].map(s => s.outerHTML).join('') +
          '<dialog class="fle-modal" open><div class="fle-course"><div class="fle-stack">' + window.printed + '</div></div></dialog>'))
        await output.emulateMedia({ media: 'print' })
        await output.evaluate(async () => {
          await document.fonts.ready
          await Promise.all([...document.images].map(img => img.decode()))
        })
        await output.pdf({ path: process.env.FLE_PDF_DIR + (intro ? '/A1-01-' : '/A1-02-') + file + '.pdf', preferCSSPageSize: true, format: 'A4', printBackground: true })
        await output.close()
      }
    }
    if (intro) {
      await click('Fermer')
      await pick('Sous-thème', '1. L’identité')
      await pick('Rubrique', 'Fiches')
      await pick('Fiche', 'Je lis un formulaire')
      await sheet.locator('[data-identity="registerSheet"]').waitFor()
      await pick('Sous-thème', '3. Les métiers')
      await pick('Rubrique', 'Exercices')
      await pick('Type d’exercice', 'Associer une activité à un métier')
      await sheet.locator('[data-identity="jobQuiz"]').waitFor()
      continue
    }
    const lesson = dialog.getByRole('combobox', { name: 'Leçon', exact: true })
    await lesson.selectOption('a1-l10')
    await click('Vocabulaire')
    await select.selectOption('detailsQuiz')
    await click('Voir le corrigé')
    assert.deepEqual(await dialog.locator('.fv-blank').allTextContents(), ['F','H','D','B','G','A','C','E'])
    await click('Voir la fiche élève')
    await lesson.selectOption('a1-l23')
    await click('Vocabulaire')
    await select.selectOption('labelFace')
    await click('Voir le corrigé')
    assert.equal(await dialog.locator('.fv-blank').count(), 6)
    assert.match(await dialog.innerText(), /le menton/)
    await click('Fermer')
    await pick('Thème', '3. Décrire une personne')
    await pick('Rubrique', 'Exercices')
    await pick('Type d’exercice', 'Associer une description à un portrait')
    await sheet.locator('[data-family="matchPortraits"]').waitFor()
    await pick('Thème', '2. Parler de sa famille')
    await pick('Rubrique', 'Fiches')
    await pick('Fiche', 'Les mots en images')
    const words = sheet.locator('.fle-words figcaption')
    await words.first().waitFor()
    await pick('Mot 2', 'la mère')
    await words.filter({ hasText: 'la mère' }).waitFor()
    const labels = await words.allTextContents()
    await pick('Rubrique', 'Exercices')
    const questions = sheet.locator('.fle-images h3')
    await questions.first().waitFor()
    assert.deepEqual(await questions.allTextContents(), labels.map((w, i) => (i + 1) + '. ' + w))
  }
  assert.deepEqual(errors, [])
  console.log('A1.1 et A1.2 · lexiques, écoute, fiches, exercices, sélection et dix impressions vérifiés.')
} finally {
  await browser.close()
}
