import { generatorButton } from '../generator-controls.mjs'
import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { createServer } from 'vite'

const server = process.env.BASE_URL ? null : await createServer({ server: { host: '127.0.0.1', port: 0, hmr: false, watch: null } })
let browser

const firstNumber = (page) => page.getByRole('group', { name: 'Calcul 1', exact: true })
  .getByRole('textbox', { name: '1ʳᵉ', exact: true })

function storeAccount(account) {
  const { id, domains } = typeof account === 'string' ? { id: account, domains: ['algèbre', 'géométrie'] } : account
  localStorage.setItem('clairfle-fiche-sync', 'cfu_test-' + id)
  localStorage.setItem('clairfle-personal-session', JSON.stringify({
    expiresAt: Date.now() + 10_000_000,
    user: {
      id,
      givenName: 'Enseignant',
      familyName: 'Témoin',
      email: id + '@example.test',
      account: 'partial',
      domains,
    },
  }))
}

function inspectDrafts({ worksheet, owner }) {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open('doc-prof-mode-libre', 1)
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const db = open.result
      if (!db.objectStoreNames.contains('worksheets')) {
        db.close()
        resolve([])
        return
      }
      const read = db.transaction('worksheets', 'readonly').objectStore('worksheets').get([owner, worksheet])
      read.onsuccess = () => {
        db.close()
        resolve(read.result?.revisions.map(({ snapshot, id, parent }) => ({
          id, parent,
          operand: snapshot.revision.pages[0]?.libreItems?.[0]?.a,
          fields: snapshot.fields,
          locked: snapshot.revision.pages[0]?.libreItems?.[0]?.libreLocked,
        })) ?? [])
      }
      read.onerror = () => { db.close(); reject(read.error) }
    }
  })
}

async function waitForDraft(page, worksheet, count, owner = 'alice', matches = () => true) {
  // Browser-side storage is asynchronous, including the hook's debounce.
  const deadline = Date.now() + 10_000
  for (;;) {
    const result = await page.evaluate(inspectDrafts, { worksheet, owner })
    if (result.length === count && matches(result)) return result
    if (Date.now() >= deadline) assert.fail(`Attendu ${count} brouillons, reçu ${result.length}`)
    await new Promise((resolve) => setTimeout(resolve, 100))
  }
}

async function openSpacingFixture(context, owner, id) {
  const page = await context.newPage()
  await page.addInitScript(storeAccount, owner)
  await page.addInitScript(({ owner, id }) => history.replaceState({ ...history.state, clairfleFiche: {
    id, name: 'Espacements témoins', sessionOwner: owner,
    recipe: {
      version: 1, seed: 20261127, institutional: {}, evalMode: false, pointsPerQuestion: 1,
      libreMode: false, libreSnapshot: null, printCorrections: false,
      pages: [{ domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne',
        difficulty: 'moyen', count: 3, columns: 1, questionGapPx: 8 }],
    },
  } }, ''), { owner, id })
  await page.goto('/generateur')
  await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
  return page
}

async function openLogistiqueEvaluation(context, diploma) {
  const page = await context.newPage()
  page.setDefaultTimeout(90_000)
  const domain = `logistique-${diploma.toLowerCase()}`
  await page.addInitScript(({ domain, diploma }) => {
    const owner = 'evaluation-logistique'
    localStorage.setItem('clairfle-fiche-sync', 'cfu_test-evaluation')
    localStorage.setItem('clairfle-personal-session', JSON.stringify({
      expiresAt: Date.now() + 10_000_000,
      user: { id: owner, givenName: 'Enseignant', familyName: 'Témoin', email: 'logistique@example.test', account: 'admin', domains: [domain] },
    }))
    if (!history.state?.clairfleFiche) history.replaceState({ ...history.state, clairfleFiche: {
      id: `evaluation-${diploma}`, name: `Évaluation ${diploma}`, sessionOwner: owner,
      recipe: {
        version: 1, seed: 20261128, institutional: {}, evalMode: true, pointsPerQuestion: 1,
        libreMode: false, libreSnapshot: null,
        pages: [{ domain, topic: `log-${diploma.toLowerCase()}-theme-300`, exerciseType: `log-${diploma.toLowerCase()}-303-maths`, count: 3, columns: 1,
          logistiqueSelection: { modules: ['303', '312', '601'], quantities: { 303: 1, 312: 1, 601: 1 } },
          logistiqueEvaluation: { mode: 'histoire', story: { company: 'Entrepôt témoin', article: 'bacs', expected: 60, received: 56, held: 5, ordered: 44 } },
        }],
      },
    } }, '')
  }, { domain, diploma })
  await page.goto('/generateur')
  return page
}

async function verifyInvalidMultilineOutput(context) {
  const page = await context.newPage()
  const id = 'document-libre'
  await page.addInitScript(storeAccount, { id, domains: ['grammaire'] })
  await page.addInitScript((id) => {
    if (!history.state?.clairfleFiche) history.replaceState({ ...history.state, clairfleFiche: {
      id, sessionOwner: id, name: 'Document témoin', recipe: {
        version: 1, seed: 20261127, institutional: {}, evalMode: false, pointsPerQuestion: 1,
        libreMode: true, libreSnapshot: null, printCorrections: true,
        pages: [{ domain: 'grammaire', topic: 'gram-se-presenter', gramSubtheme: 'a1',
          exerciseType: 'gram-ex-a1-ce-texte', grammarActivityId: 'gram-ex-a1-ce-texte',
          grammarLevel: 'A1', grammarPresentation: 'document-set', grammarDocumentCount: 1,
          grammarBankRevision: 'a1-ce-texte-2026-11-21.1', grammarPreview: true, count: 1, columns: 1 }],
      },
    } }, '')
  }, id)
  let saved
  await page.route(`**/fiches/${id}`, async (route) => {
    assert.equal(route.request().method(), 'PUT')
    const { name, recipe } = route.request().postDataJSON()
    saved = recipe
    await route.fulfill({ json: { fiche: { id, name, recipe, domains: ['grammaire'],
      createdAt: '2026-11-27T00:00:00Z', updatedAt: '2026-11-27T00:00:00Z' } } })
  })
  await page.goto('/generateur')
  const list = page.getByRole('list', { name: 'Questions de grammaire' })
  const text = list.getByRole('textbox', { name: 'Texte du document', exact: true })
  const paragraph = 'Nous nous retrouvons à quinze heures devant l’atelier.'
  const applied = `${await text.inputValue()}\n\n${paragraph}`
  await text.fill(applied)
  await list.getByText('Corrigé à vérifier', { exact: true }).waitFor()
  const unfinished = 'Brouillon interrompu.'
  await text.fill(unfinished)
  assert.equal(await text.getAttribute('aria-invalid'), 'true')
  await list.locator(':scope > li > details > summary').click()
  assert.equal(await text.isVisible(), false)

  await page.evaluate(() => {
    window.print = () => {
      document.documentElement.dataset.printedText = document.querySelector('.print-only-sheets').textContent
    }
  })
  const print = generatorButton(page, 'Imprimer la fiche et le corrigé')
  async function confirm(button, accept, action) {
    const asked = page.waitForEvent('dialog')
    const click = button.click()
    const dialog = await asked
    const message = dialog.message()
    await (accept ? dialog.accept() : dialog.dismiss())
    await click
    assert.match(message, /Question 1 · Texte du document contient une saisie invalide/)
    assert.match(message, /Un corrigé est à vérifier/)
    assert.match(message, /dernière valeur valide/)
    assert(message.includes(applied.replace(/\s+/g, ' ').trim().slice(0, 24)))
    assert.match(message, action)
  }
  await confirm(print, false, /imprimer la fiche élève seule/)
  await list.locator('textarea[aria-invalid="true"]:focus').waitFor()
  assert.equal(await page.locator('html').getAttribute('data-printed-text'), null)
  await confirm(print, true, /imprimer la fiche élève seule/)
  await page.waitForFunction(() => Boolean(document.documentElement.dataset.printedText))
  const printed = await page.locator('html').getAttribute('data-printed-text')
  assert(printed.includes(paragraph))
  assert(!printed.includes(unfinished))

  await confirm(generatorButton(page, 'Enregistrer'), true, /enregistrer la fiche/)
  const save = page.getByRole('dialog', { name: 'Enregistrer la fiche' })
  await generatorButton(save, 'Mettre à jour').click()
  await save.waitFor({ state: 'detached' })
  const snapshot = saved.pages[0].grammarSnapshot
  assert.equal(snapshot.questions[0].unit.text, applied)
  assert.deepEqual(snapshot.libreCorrectionsPending, [snapshot.questions[0].id])
  await waitForDraft(page, `fiche-${id}`, 1, id, ([draft]) => Object.values(draft.fields).includes(unfinished))
  await page.reload()
  await page.getByText('Brouillon récupéré.', { exact: true }).waitFor()
  assert.equal(await text.inputValue(), unfinished)
  assert.equal(await text.getAttribute('data-applied-value'), applied)
  await page.close()
  console.log('Texte incomplet, retour au champ, sortie élève et brouillon conservé après enregistrement vérifiés.')
}

try {
  await server?.listen()
  const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:' + server.httpServer.address().port
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' })
  const context = await browser.newContext({ baseURL, viewport: { width: 1366, height: 900 } })
  await verifyInvalidMultilineOutput(context)
  const page = await context.newPage()
  await page.addInitScript(storeAccount, 'alice')
  await page.goto('/generateur')
  await page.getByRole('button', { name: 'Mode libre', exact: true }).click()
  await generatorButton(page, 'Fiche élève (cliquer pour corrigé)').click()
  const correction = page.locator('.a4-frame .eq-ans').first()
  await firstNumber(page).fill('29')
  const appliedAnswer = await correction.textContent()
  await page.getByRole('button', { name: 'Verrou de la question 1', exact: true }).click()
  await firstNumber(page).fill('-')
  await page.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
  const identity = await page.evaluate(() => history.state.clairfleLibreDraft)
  const [first] = await waitForDraft(page, identity.worksheet, 1, 'alice', ([entry]) => Object.values(entry.fields).includes('-'))
  assert.equal(first.operand, 29)
  assert(first.locked)
  assert(Object.values(first.fields).includes('-'))

  await page.reload()
  await page.getByText('Brouillon récupéré.', { exact: true }).waitFor()
  assert.equal(await firstNumber(page).inputValue(), '-')
  assert.equal(await firstNumber(page).getAttribute('data-applied-value'), '29')
  assert.equal(await page.getByRole('button', { name: 'Verrou de la question 1', exact: true }).getAttribute('aria-pressed'), 'true')
  assert(await generatorButton(page, 'Corrigé (cliquer pour fiche élève)').isVisible())
  assert.equal(await correction.textContent(), appliedAnswer)

  const other = await context.newPage()
  await other.addInitScript((stored) => {
    history.replaceState({ ...history.state, clairfleLibreDraft: stored }, '')
  }, identity)
  await other.goto('/generateur')
  await other.getByText('Brouillon récupéré.', { exact: true }).waitFor()
  assert.equal(await firstNumber(other).inputValue(), '-')
  assert(await generatorButton(other, 'Corrigé (cliquer pour fiche élève)').isVisible())
  await firstNumber(page).fill('41')
  await page.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
  await firstNumber(other).fill('55')
  await other.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
  const branches = await waitForDraft(page, identity.worksheet, 2)
  assert.deepEqual(branches.map(({ operand }) => operand).sort(), [41, 55])
  assert(branches.every(({ parent }) => parent === first.id))

  await other.reload()
  await other.getByText('Plusieurs révisions de cette fiche sont disponibles.', { exact: true }).waitFor()
  await other.getByText('Brouillons sur cet appareil', { exact: true }).click()
  const recover = other.getByRole('button', { name: 'Reprendre', exact: true })
  assert.equal(await recover.count(), 2)
  const latest = other.getByRole('listitem').filter({ hasText: /Révision 1 .*Feuille 1, exercice 1/ })
  const earlier = other.getByRole('listitem').filter({ hasText: /Révision 2 .*Feuille 1, exercice 1/ })
  assert.equal(await latest.getByRole('button', { name: 'Reprendre', exact: true }).count(), 1)
  const resumeEarlier = earlier.getByRole('button', { name: 'Reprendre', exact: true })
  assert.match(await resumeEarlier.getAttribute('aria-describedby'), /.+/)
  await resumeEarlier.click()
  await other.getByText('Brouillon récupéré.', { exact: true }).waitFor()
  assert.equal(Number(await firstNumber(other).inputValue()), 41)
  assert.equal((await waitForDraft(page, identity.worksheet, 2)).length, 2)

  const independent = await context.newPage()
  await independent.goto('/generateur')
  await independent.getByRole('button', { name: 'Mode libre', exact: true }).click()
  await firstNumber(independent).fill('62')
  await independent.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
  const secondWorksheet = await independent.evaluate(() => history.state.clairfleLibreDraft.worksheet)
  assert.notEqual(secondWorksheet, identity.worksheet)
  const [separateDraft] = await waitForDraft(independent, secondWorksheet, 1)
  assert.equal(separateDraft.operand, 62)
  assert.deepEqual((await waitForDraft(page, identity.worksheet, 2)).map(({ operand }) => operand).sort(), [41, 55])
  await independent.close()

  const blocked = await context.newPage()
  await blocked.addInitScript((stored) => {
    history.replaceState({ ...history.state, clairfleLibreDraft: stored }, '')
    const open = indexedDB.open
    indexedDB.open = function (name, ...args) {
      if (name === 'doc-prof-mode-libre') throw new DOMException('Stockage témoin bloqué', 'SecurityError')
      return open.call(this, name, ...args)
    }
  }, identity)
  await blocked.goto('/generateur')
  await blocked.getByRole('alert').filter({ hasText: 'Le stockage local des brouillons est indisponible.' }).waitFor()
  await blocked.getByRole('button', { name: 'Mode libre', exact: true }).click()
  await firstNumber(blocked).fill('73')
  await blocked.getByRole('alert').filter({ hasText: 'Le brouillon n’a pas pu être conservé.' }).waitFor()
  assert.equal(await firstNumber(blocked).inputValue(), '73')
  assert.deepEqual((await waitForDraft(page, identity.worksheet, 2)).map(({ operand }) => operand).sort(), [41, 55])
  await blocked.close()

  await other.evaluate(({ owner, worksheet }) => new Promise((resolve, reject) => {
    const open = indexedDB.open('doc-prof-mode-libre', 1)
    open.onerror = () => reject(open.error)
    open.onsuccess = () => {
      const db = open.result
      const tx = db.transaction('worksheets', 'readwrite')
      const store = tx.objectStore('worksheets')
      const read = store.get([owner, worksheet])
      read.onsuccess = () => {
        const row = read.result
        const base = row.revisions[0]
        const invalid = (id, name, version, imageOverrides) => ({
          ...base, id, version, snapshot: { ...base.snapshot, fiche: { id, name },
            revision: { ...base.snapshot.revision, imageOverrides } },
        })
        row.revisions.push(invalid('version-inconnue', 'Version inconnue témoin', 2, {}))
        row.revisions.push(invalid('illustration-manquante', 'Illustration indisponible témoin', 1, {
          '/lib/images/temoin.png': 'blob:https://example.test/illustration-perimee',
        }))
        store.put(row)
      }
      tx.oncomplete = () => { db.close(); resolve() }
      tx.onabort = () => { db.close(); reject(tx.error) }
    }
  }), identity)
  await other.bringToFront()
  await other.evaluate(() => window.dispatchEvent(new Event('focus')))
  for (const [name, message, count] of [
    ['Version inconnue témoin', 'Ce brouillon est illisible', 4],
    ['Illustration indisponible témoin', 'Une illustration du brouillon est indisponible', 3],
  ]) {
    const row = other.getByRole('listitem').filter({ hasText: name })
    await row.getByRole('button', { name: 'Reprendre', exact: true }).click()
    await other.getByRole('alert').filter({ hasText: message }).waitFor()
    assert.equal(await firstNumber(other).inputValue(), '41')
    await waitForDraft(page, identity.worksheet, count)
    other.once('dialog', (dialog) => dialog.accept())
    await row.getByRole('button', { name: 'Abandonner', exact: true }).click()
    await row.waitFor({ state: 'detached' })
  }
  assert.deepEqual((await waitForDraft(page, identity.worksheet, 2)).map(({ operand }) => operand).sort(), [41, 55])

  await page.close()
  await other.evaluate(storeAccount, 'bob')
  await other.reload()
  await generatorButton(other, 'Domaine').waitFor()
  assert.equal(await other.getByText('Brouillons sur cet appareil', { exact: true }).count(), 0)
  assert.equal(await other.locator('#activity-editor').count(), 0)
  await other.getByRole('button', { name: 'Mode libre', exact: true }).click()
  await firstNumber(other).fill('17')
  await other.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
  const bobWorksheet = await other.evaluate(() => history.state.clairfleLibreDraft.worksheet)
  await other.evaluate(() => {
    const put = IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put = function (...args) {
      if (this.name === 'worksheets') throw new DOMException('Quota témoin', 'QuotaExceededError')
      return put.apply(this, args)
    }
  })
  await firstNumber(other).fill('84')
  await other.getByText(/Le stockage local est plein/).waitFor()
  assert.equal(await firstNumber(other).inputValue(), '84')
  assert.equal((await waitForDraft(other, bobWorksheet, 1, 'bob'))[0].operand, 17)

  const teacher = await openSpacingFixture(context, 'alice', 'preferences-source')
  const fieldName = 'Entre les lignes de questions'
  const openSpacing = (tab) => tab.getByText('Espacement de l’activité', { exact: true }).click()
  const gap = (tab) => tab.getByRole('combobox', { name: fieldName, exact: true })
  const addExercise = (tab) => tab.getByRole('button', { name: '+ Exercice', exact: true }).click()
  await openSpacing(teacher)
  await gap(teacher).selectOption('24')
  await teacher.close()
  const reopened = await openSpacingFixture(context, 'alice', 'preferences-reopen')
  assert.equal(await gap(reopened).inputValue(), '8')
  await addExercise(reopened)
  assert.equal(await gap(reopened).inputValue(), '24')
  await reopened.close()
  const separate = await openSpacingFixture(context, 'bob', 'preferences-separate')
  assert.equal(await gap(separate).count(), 0)
  await openSpacing(separate)
  assert.equal(await gap(separate).inputValue(), '8')
  await addExercise(separate)
  assert.equal(await gap(separate).inputValue(), '')
  await separate.close()

  await context.close()
  const logistics = await browser.newContext({ baseURL, viewport: { width: 1366, height: 1000 } })
  for (const diploma of ['CFC', 'AFP']) {
    const editing = await openLogistiqueEvaluation(logistics, diploma)
    const sheet = (tab) => tab.locator('.a4-frame .worksheet-sheet').first()
    await sheet(editing).getByText(/Vous en comptez 56/).waitFor()
    await editing.getByText('Données et passages de l’histoire', { exact: true }).click()
    await editing.getByLabel('Quantité reçue', { exact: true }).fill('48')
    await sheet(editing).getByText(/Vous en comptez 48/).waitFor()
    await editing.getByText('Brouillon conservé sur cet appareil.', { exact: true }).waitFor()
    assert.equal(await editing.locator('#activity-editor').count(), 0)
    await editing.reload()
    await editing.getByText('Brouillon récupéré.', { exact: true }).waitFor()
    await sheet(editing).getByText(/Vous en comptez 48/).waitFor()
    await editing.close()

    const original = await openLogistiqueEvaluation(logistics, diploma)
    await original.getByText('Un brouillon de cette évaluation est disponible.', { exact: true }).waitFor()
    await sheet(original).getByText(/Vous en comptez 56/).waitFor()
    await original.getByText('Brouillons sur cet appareil', { exact: true }).click()
    await original.getByRole('button', { name: 'Reprendre', exact: true }).click()
    await sheet(original).getByText(/Vous en comptez 48/).waitFor()
    await original.getByRole('button', { name: 'Fiche élève (cliquer pour corrigé)', exact: true }).click()
    await sheet(original).getByText('48 − 60 = -12', { exact: true }).waitFor()
    original.on('dialog', (dialog) => dialog.accept())
    await original.getByRole('button', { name: 'Abandonner', exact: true }).click()
    await original.getByText('Brouillons sur cet appareil', { exact: true }).waitFor({ state: 'hidden' })
    await original.close()
    const afterDiscard = await openLogistiqueEvaluation(logistics, diploma)
    await sheet(afterDiscard).getByText(/Vous en comptez 56/).waitFor()
    assert.equal(await afterDiscard.getByText('Un brouillon de cette évaluation est disponible.', { exact: true }).count(), 0)
    await afterDiscard.close()
  }
  await logistics.close()
  console.log('Reprise, saisies transitoires, quotas, préférences et isolation entre comptes vérifiés.')
} finally {
  await browser?.close()
  await server?.close()
}
