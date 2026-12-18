import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import a1 from '../../src/grammaire/theory/fle/a1.json' with { type: 'json' }
import a2 from '../../src/grammaire/theory/fle/a2.json' with { type: 'json' }
import { generatorButton } from '../generator-controls.mjs'

const url = process.env.GRAMMAR_TEST_URL ?? 'http://127.0.0.1:5183'
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1050 } })
  await context.addCookies([{ name: 'clairfle-fiche-access', value: 'admin', url }])
  const page = await context.newPage()
  page.setDefaultTimeout(90000)
  await page.goto(url + '/generateur', { waitUntil: 'domcontentloaded' })
  const pick = async (field, label) => {
    await generatorButton(page, field).click()
    await page.getByRole('option', { name: label, exact: true }).click({ timeout: 8000 })
  }
  const guide = () => page.getByRole('button', { name: 'Guide et dossier de la leçon' }).click()
  const switchCourse = async level => {
    await click('Fermer')
    await dialog.waitFor({ state: 'detached' })
    await pick('Domaine', 'FLE ' + level)
    if (level === 'B1') await page.getByRole('button', { name: 'Rechercher un support' }).click()
    else await guide()
  }
  await pick('Domaine', 'FLE A1')
  await guide()
  const dialog = page.getByRole('dialog', { name: 'Cours FLE' })
  const click = name => dialog.getByRole('button', { name, exact: true }).click()
  const choose = (name, value) => dialog.getByRole('combobox', { name, exact: true }).selectOption(value)
  assert.equal(await dialog.locator('article h2').innerText(), 'Enchanté !')
  await click('Vocabulaire')
  await dialog.getByRole('button', { name: /l’alphabet/ }).click()
  await dialog.locator('.fle-word-audio audio').evaluate(audio => new Promise((resolve, reject) => {
    if (audio.readyState >= 2) return resolve()
    audio.onloadeddata = resolve
    audio.onerror = () => reject(new Error(audio.src))
  }))
  await choose('Leçon', 'a1-l05')
  assert.equal(await dialog.locator('.fle-word-audio').count(), 0)
  await click('Grammaire')
  await choose('Notion', 'a1-l05-3')
  const assertTwoPages = async () => {
    const sheets = dialog.locator('.fle-theory-sheet:visible')
    assert.equal(await sheets.count(), 2)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.querySelectorAll('.fle-theory-sheet img')].map(image => image.decode()))
    })
    for (const sheet of await sheets.all()) {
      const [extraWidth, extraHeight] = await sheet.evaluate(node => [node.scrollWidth - node.clientWidth, node.scrollHeight - node.clientWidth * 297 / 210])
      assert.ok(extraWidth <= 1 && extraHeight <= 2, 'Les deux faces tiennent sur deux pages A4')
    }
  }
  await assertTwoPages()
  const positions = await dialog.locator('.fle-action').evaluateAll(lines => lines.map(line => {
    // Des témoins de hauteur nulle mesurent la ligne de base, même avec plusieurs lignes.
    const baselines = [...line.children].map(span => {
      const marker = document.createElement('span')
      marker.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'
      span.prepend(marker)
      const y = marker.getBoundingClientRect().top
      marker.remove()
      return y
    })
    return Math.abs(baselines[0] - baselines[1])
  }))
  assert.equal(positions.length, 3)
  assert.ok(positions.every(delta => delta < 0.5), 'Chaque numéro doit être aligné sur la première ligne de sa phrase')
  await click('Présenter pas à pas')
  assert.equal(await dialog.locator('.fle-method:visible').count(), 0)
  for (let step = 1; step <= 3; step++) {
    await click('Étape suivante')
    assert.equal(await dialog.locator('.fle-method li:visible').count(), step)
    assert.equal(await dialog.locator('.fle-landmarks:visible').count(), step === 3 ? 1 : 0)
  }
  await click('Étape suivante')
  assert.ok(await dialog.locator('.fle-paradigm').isVisible())
  await click('Étape suivante')
  assert.equal(await dialog.locator('.fle-examples figcaption p:visible').count(), 2)
  await page.emulateMedia({ media: 'print' })
  await assertTwoPages()
  await page.emulateMedia({ media: 'screen' })
  await click('Étape suivante')
  assert.equal(await dialog.locator('.fle-examples figcaption p:visible').count(), 4)
  assert.ok(await dialog.locator('.fle-reason').isVisible())
  await click('Étape précédente')
  assert.ok(!await dialog.locator('.fle-reason').isVisible())
  await click('Voir la fiche entière')
  await assertTwoPages()
  await choose('Fiche', 'scenes')
  await click('Voir le corrigé')
  await click('Renouveler la fiche')
  assert.equal(await dialog.locator('figcaption').filter({ hasText: '✓' }).count(), 3)
  await page.evaluate(() => {
    window.print = () => {
      const stack = document.querySelector('.fle-stack')
      stack.dataset.pages = String(stack.children.length)
      stack.dataset.clean = String(!/Guide pédagogique|Corrigé|✓|Message à lire/.test(stack.textContent))
    }
  })
  await click('Imprimer le dossier élève')
  await dialog.locator('[data-pages="22"][data-clean="true"]').waitFor()
  // Vérifier les deux faces de chaque notion avec les images réellement chargées.
  for (const level of [a1, a2]) {
    if (level === a2) await switchCourse('A2')
    for (const [course, sheets] of Object.entries(Object.groupBy(level, sheet => sheet.course))) {
      await choose('Leçon', course)
      await click('Grammaire')
      for (const sheet of sheets) {
        if (sheets.length > 1) await choose('Notion', sheet.id)
        await assertTwoPages()
        const images = await dialog.locator('.fle-theory-sheet img').evaluateAll(nodes =>
          nodes.map(img => [img.getAttribute('src'), img.alt, getComputedStyle(img).objectFit]))
        assert.deepEqual(images, [sheet, ...sheet.exemples].map(v => [v.image, v.alt, 'contain']), sheet.id)
      }
    }
  }
  await choose('Leçon', 'a2-l24')
  await click('Communication')
  await choose('Fiche', 'task')
  for (const skill of ['CO', 'CE', 'PO', 'PE']) {
    await choose('Compétence', skill)
    assert.equal(await dialog.locator('article').count(), 1)
    const label = { CO: 'Compréhension orale', CE: 'Compréhension écrite', PO: 'Production orale', PE: 'Production écrite' }
    assert.ok((await dialog.locator('article header').innerText()).includes(label[skill]))
  }
  await click('Supports de la leçon')
  const support = dialog.getByRole('combobox', { name: 'Support de communication' })
  assert.match(await support.inputValue(), /:A2:/)
  await choose('Compétence de la banque', 'CE')
  assert.ok(await dialog.locator('.fle-bank-document').isVisible())
  await choose('Compétence de la banque', 'PO')
  assert.ok(await support.locator('option').count() >= 2)
  await switchCourse('B1')
  for (const skill of ['CO', 'CE', 'PO', 'PE']) {
    await choose('Compétence de la banque', skill)
    assert.match(await support.inputValue(), /:B1:/)
  }
  await dialog.getByRole('searchbox').fill('zzzzzzz')
  await dialog.getByText('Aucun support trouvé.').waitFor()
  await switchCourse('A1')
  await click('Communication')
  await click('Supports de la leçon')
  await support.selectOption({ index: 1 })
  const selected = await support.inputValue()
  assert.ok(await dialog.locator('.fle-bank audio').count() >= 1)
  await click('Utiliser dans la fiche')
  await dialog.waitFor({ state: 'detached' })
  assert.ok(selected)
  await page.locator('.activity-settings-pair audio').first().waitFor()
  await guide()
  await click('Grammaire')
  await click('Exercices de la notion')
  await choose('Exercice de grammaire', 'gram-ex-etre-qcm-conj')
  await click('Utiliser dans la fiche')
  await dialog.waitFor({ state: 'detached' })
  await page.locator('[data-worksheet-domain="fle-a1"][data-worksheet-questions="6"]').first().waitFor()
  await guide()
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'detached' })
  await pick('Partie', 'Vocabulaire')
  const worksheet = page.locator('.worksheet-sheet.is-fle-page:visible').first()
  await worksheet.locator('.fle-words').waitFor({ timeout: 10000 })
  const captions = worksheet.locator('.fle-words figcaption')
  const before = await captions.allTextContents()
  assert.equal(before.length, 3)
  await page.getByRole('button', { name: 'Changer le mot 2' }).click()
  await page.waitForFunction(old => {
    const labels = document.querySelectorAll('.worksheet-sheet .fle-words figcaption')
    return labels.length >= 3 && labels[1].textContent !== old
  }, before[1])
  const after = await captions.allTextContents()
  assert.equal(after[0], before[0])
  assert.equal(after[2], before[2])
  assert.equal(new Set(after).size, 3)
  await pick('Sous-thème', '2. Les nationalités')
  await worksheet.locator('.fle-accords').waitFor()
  assert.equal(await worksheet.locator('.fle-accords tbody tr').count(), 3)
  await pick('Partie', 'Grammaire')
  await worksheet.locator('.fle-text').waitFor()
  await pick('Type d’exercice', 'Transformer les phrases')
  await worksheet.locator('.fle-write').waitFor()
  await pick('Sous-thème', '3. Les métiers')
  await worksheet.locator('.fle-accords').waitFor()
  assert.match(await worksheet.innerText(), /Les métiers/)
  await pick('Sous-thème', '1. L’identité')
  await pick('Partie', 'Grammaire')
  await worksheet.locator('[data-sheet="a1-l01-1"]').waitFor({ timeout: 10000 })
  await pick('Notion', 'Le verbe avoir au présent')
  await worksheet.locator('[data-sheet="a1-l01-2"]').waitFor({ timeout: 10000 })
  await pick('Type d’exercice', 'Écrire en situation')
  const workshop = worksheet.locator('.fle-workshop')
  await workshop.waitFor({ timeout: 10000 })
  assert.equal(await workshop.locator('.fle-try').count(), 2)
  assert.equal(await workshop.locator('.fle-solution').count(), 0)
  assert.match(await workshop.innerText(), /Tu inscris ton frère/)
  await pick('Type d’exercice', 'Théorie')
  await page.getByRole('button', { name: 'Guide et dossier de la leçon' }).click()
  await dialog.waitFor({ state: 'visible' })
  assert.equal(await dialog.getByRole('button', { name: 'FLE A2' }).count(), 0)
  await click('Fermer')
  await dialog.waitFor({ state: 'detached' })
  await pick('Partie', 'Communication')
  await pick('Type d’exercice', 'Compréhension orale')
  await page.locator('.activity-settings-pair summary').filter({ hasText: 'Message à lire par l’enseignant' }).waitFor()
  assert.equal(await page.locator('.fle-draw input:checked').count(), 3)
  await pick('Type d’exercice', 'Les quatre compétences')
  await worksheet.locator('.fle-opening img').waitFor()
  assert.equal(await page.locator('.fle-draw fieldset').count(), 2)
  await pick('Thème', 'Vie scolaire')
  await pick('Sous-thème', 'Matériel scolaire')
  await pick('Type d’exercice', 'Vocabulaire illustré')
  await pick('Thème', 'Sciences et santé')
  await pick('Sous-thème', 'Parties du visage')
  await pick('Type d’exercice', 'Compréhension écrite')
  await pick('Domaine', 'FLE A2')
  await pick('Thème', 'Société suisse')
  await pick('Sous-thème', 'A1 · Cantons et villes')
  await pick('Type d’exercice', 'Compréhension écrite')
  await page.getByRole('combobox', { name: 'Texte de la banque' }).waitFor()
  await pick('Thème', "3. Les nouveaux locataires vont emménager demain.")
  await pick('Partie', 'Grammaire')
  await worksheet.locator('[data-sheet="a2-l03-1"]').waitFor({ timeout: 10000 })
  await pick('Type d’exercice', 'Entraînement')
  await page.locator('[data-worksheet-domain="fle-a2"][data-worksheet-questions="6"]').first().waitFor({ timeout: 10000 })
  await pick('Domaine', 'FLE B1')
  await pick('Compétence', 'Production écrite')
  await generatorButton(page, 'Support').waitFor({ timeout: 10000 })
  await generatorButton(page, 'Domaine').click()
  for (const label of ['Grammaire', 'Vie scolaire', 'Sciences et santé', 'Société suisse']) {
    assert.equal(await page.getByRole('option', { name: label, exact: true }).count(), 0, label)
  }
  await page.keyboard.press('Escape')
  await pick('Partie', 'Grammaire')
  await generatorButton(page, 'Notion').waitFor()
  await pick('Domaine', 'FLE A1')
  await pick('Partie', 'Grammaire')
  await pick('Notion', 'Pronoms sujet')
  await generatorButton(page, 'Type d’exercice').filter({ hasText: 'Fiche de référence' }).waitFor()
  await pick('Type d’exercice', 'Remplacer le sujet par un pronom')
  await page.locator('[data-worksheet-domain="fle-a1"][data-worksheet-questions="6"]').first().waitFor()
  await pick('Partie', 'Communication')
  await pick('Type d’exercice', 'Compréhension orale')
  await pick('Domaine', 'Soutien FR')
  await pick('Thème', 'HarmoS · Les classes grammaticales')
  await generatorButton(page, 'Sous-thème').waitFor()
  await pick('Thème', 'Voyelles')
  await generatorButton(page, 'Lettre').waitFor()
  console.log('Domaines et thèmes FLE, leçons, supports, corrigés et impression vérifiés.')
} finally {
  await browser.close()
}
