import assert from 'node:assert/strict'
import { timingSafeEqual } from 'node:crypto'
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import { createServer } from 'vite'

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE_URL ?? 'playwright')

const adminPassword = 'Fixture-Admin-Online-42'
const teacherPassword = 'Fixture-Teacher-42!'
const studentPassword = 'Fixture-Student-42!'
const baseURL = 'http://127.0.0.1:5198'
const api = '/logistique-en-ligne'
const cacheDir = await mkdtemp(join(tmpdir(), 'clairfle-online-browser-'))
const server = await createServer({
  cacheDir,
  define: {
    'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('/__logistique_test'),
    'import.meta.env.VITE_ACCESS_ADMIN': JSON.stringify(adminPassword),
  },
  server: { host: '127.0.0.1', port: 5198, strictPort: true, hmr: false, watch: null },
})
const migrations = new URL('../../api/fiches/migrations/', import.meta.url)
const db = new DatabaseSync(':memory:')
const cryptoDescriptor = Object.getOwnPropertyDescriptor(crypto.subtle, 'timingSafeEqual')
const env = {
  ACCESS_ADMIN: adminPassword,
  ACCESS_LOG: 'Logistique-Shared-Fixture',
  ACCESS_LOG_RATE_LIMIT: { async limit() { return { success: true } } },
  LOGISTIQUE_STUDENT_RATE_LIMIT: { async limit() { return { success: true } } },
  DB: {
    prepare(sql) {
      const statement = db.prepare(sql)
      let values = []
      return {
        bind(...params) { values = params; return this },
        async all() { return { results: statement.all(...values) } },
        async first() { return statement.get(...values) ?? null },
        async run() { return statement.run(...values) },
      }
    },
  },
}

let browser
try {
  Object.defineProperty(crypto.subtle, 'timingSafeEqual', { value: timingSafeEqual, configurable: true })
  for (const file of (await readdir(migrations)).filter(name => name.endsWith('.sql')).sort()) {
    db.exec(await readFile(new URL(file, migrations), 'utf8'))
  }
  const { default: worker } = await server.ssrLoadModule('/api/fiches/src/index.ts')
  const call = async (path, { method = 'GET', token, body, status = 200 } = {}) => {
    const response = await worker.fetch(new Request(`${baseURL}${path}`, {
      method, headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: body === undefined ? undefined : JSON.stringify(body),
    }), env)
    const payload = await response.json()
    assert.equal(response.status, status, `${method} ${path}: ${JSON.stringify(payload)}`)
    return payload
  }
  const { checks } = await call('/health')
  assert.equal(checks.logistiqueOnlineSchemaReady, true)
  const loginTeacher = email => call('/auth/login', { method: 'POST', body: { email, password: teacherPassword } })
  const createTeacher = (email, permissions) => call('/users', { method: 'POST', token: adminPassword, status: 201, body: {
    email, password: teacherPassword, givenName: 'Prof', familyName: 'Test', domains: ['logistique-eva'], ...permissions,
  } })
  const { user: teacher } = await createTeacher('prof.testeur@admin.vs.ch', { manageStudents: true, createFiches: false })
  await createTeacher('prof.consultation@admin.vs.ch', { createFiches: true })
  const { token: teacherToken } = await loginTeacher(teacher.email)
  const { token: otherToken } = await loginTeacher('prof.consultation@admin.vs.ch')
  await call('/fiches', { method: 'POST', token: teacherToken, body: {}, status: 403 })
  await call('/users', { token: teacherToken, status: 403 })
  await call(`${api}/eleves`, { token: otherToken, status: 403 })
  const { token: log } = await call('/auth/logistique', { method: 'POST', body: { code: env.ACCESS_LOG } })
  await call('/fiches', { token: log })
  await call(`${api}/eleves`, { token: log, status: 401 })

  const { fiche } = await call('/fiches', { method: 'POST', token: adminPassword, status: 201, body: {
    name: 'Évaluation de réception', recipe: {
      version: 1, seed: 42, institutional: {}, evalMode: true, pointsPerQuestion: 2,
      libreMode: false, libreSnapshot: null, sheetFormat: 'a4-portrait',
      pages: [{ domain: 'logistique-eva', topic: 'log-afp-theme-300', exerciseType: 'log-afp-306-verification',
        count: 3, columns: 1, difficulty: 'moyen', logistiqueSelection: { modules: ['306'] } }],
    },
  } })

  await server.listen()
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/chromium' })
  const open = async () => {
    const context = await browser.newContext({ baseURL })
    await context.route('**/__logistique_test/**', async route => {
      const incoming = route.request()
      const url = new URL(incoming.url()); url.pathname = url.pathname.replace(/^\/__logistique_test/, '')
      const response = await worker.fetch(new Request(url, {
        method: incoming.method(), headers: await incoming.allHeaders(), body: incoming.postDataBuffer(),
      }), env)
      await route.fulfill({ status: response.status, headers: Object.fromEntries(response.headers), body: await response.text() })
    })
    const page = await context.newPage()
    page.setDefaultTimeout(90000)
    return page
  }

  const admin = await open()
  await admin.goto(`/acces?retour=${api.slice(1)}`, { waitUntil: 'commit' })
  await admin.getByRole('button', { name: 'Admin', exact: true }).click({ timeout: 90_000 })
  await admin.getByLabel('Mot de passe', { exact: true }).fill(adminPassword)
  await admin.getByRole('button', { name: 'Continuer vers les fiches' }).click()
  await admin.waitForURL(`**${api}`)
  await admin.getByLabel('Fiche enregistrée').selectOption(fiche.id)
  await admin.getByRole('button', { name: 'Préparer la publication' }).click()
  await admin.getByText('Vérifier les 3 questions').waitFor({ timeout: 90_000 }).catch(async error => {
    throw Error(`${error.message}\n${await admin.locator('main').innerText()}`)
  })
  await admin.getByRole('button', { name: 'Publier pour les élèves' }).click()
  await admin.getByText('L’évaluation est disponible pour les élèves.').waitFor()
  const { evaluations: [evaluation] } = await call(`${api}/evaluations`, { token: adminPassword })
  const evaluationPath = `${api}/evaluations/${evaluation.id}`
  const studentPath = `${api}/espace/${evaluation.id}`

  const supervisor = await open()
  await supervisor.goto('/acces')
  await supervisor.getByLabel('Adresse e-mail professionnelle').fill(teacher.email)
  await supervisor.getByLabel('Mot de passe', { exact: true }).fill(teacherPassword)
  await supervisor.getByRole('button', { name: 'Continuer vers les fiches' }).click()
  await supervisor.waitForURL(`**${api}`)
  await supervisor.goto('/comptes')
  const form = supervisor.getByRole('form', { name: 'Créer un compte élève' })
  await form.getByLabel('Prénom').fill('Camille')
  await form.getByLabel('Nom', { exact: true }).fill('Test')
  await form.getByLabel('Identifiant').fill('camille.test')
  await form.getByLabel('Mot de passe', { exact: true }).fill(studentPassword)
  await form.getByLabel('Confirmer le mot de passe').fill(studentPassword)
  await form.getByRole('button', { name: 'Créer le compte élève' }).click()
  await supervisor.getByText(/Compte créé. Communiquez à l’élève/).waitFor()

  const student = await open()
  await student.goto('/acces')
  await student.getByRole('button', { name: 'Élève LOG', exact: true }).click()
  assert.equal(new URL(student.url()).pathname, '/acces')
  assert.equal(await student.getByLabel('Adresse e-mail professionnelle').count(), 0)
  await student.getByLabel('Identifiant élève').fill('camille.test')
  await student.getByLabel('Mot de passe', { exact: true }).fill(studentPassword)
  await student.getByRole('button', { name: 'Se connecter à l’évaluation' }).click()
  await student.waitForURL(`**${api}/eleve`)
  await student.getByRole('heading', { name: 'Évaluation de réception' }).waitFor()
  const token = await student.evaluate(() => sessionStorage.getItem('clairfle-logistique-student'))
  await call('/fiches', { token, status: 401 })
  await call(`${api}/eleves`, { token, status: 401 })
  await call(studentPath, { token, status: 403 })
  await student.goto('/comptes')
  await student.waitForURL(`**${api}/eleve`)
  const start = student.waitForResponse(response => response.url().endsWith('/demarrer'))
  await student.getByRole('button', { name: 'Commencer' }).click()
  const paper = await (await start).json()
  assert.equal(paper.questions.length, 3)
  assert(paper.questions.every(question => !Object.hasOwn(question, 'correction')))
  await call(`${studentPath}/demarrer`, { method: 'POST', token, status: 409 })
  const first = student.getByRole('region', { name: /^Question 1/ })
  const textInput = first.getByRole('textbox')
  const isOpen = await textInput.count() > 0
  const firstAnswer = isOpen ? 'Réponse conservée après le blocage' : paper.questions[0].options[0]
  if (isOpen) await textInput.fill(firstAnswer)
  else await first.getByRole('radio').first().check()
  await student.evaluate(() => window.dispatchEvent(new Event('blur')))
  await student.getByText(/L’évaluation est bloquée/).waitFor()
  await student.getByText('Bloquée', { exact: true }).waitFor()
  await call(`${studentPath}/demarrer`, { method: 'POST', token, status: 409 })
  await supervisor.goto(api)
  await supervisor.getByRole('button', { name: 'Voir les copies' }).click()
  await supervisor.getByRole('button', { name: 'Débloquer' }).click()
  await supervisor.getByText(/débloquée pour Camille/).waitFor()
  await student.bringToFront()
  await student.getByRole('button', { name: 'Actualiser la liste' }).click()
  await student.getByRole('button', { name: 'Reprendre' }).click()
  if (isOpen) assert.equal(await textInput.inputValue(), firstAnswer)
  else assert(await first.getByRole('radio').first().isChecked())
  await student.getByRole('button', { name: 'Rendre mon évaluation' }).click()
  await student.getByRole('button', { name: 'Confirmer l’envoi' }).click()
  await student.getByText('Rendue', { exact: true }).waitFor()
  await call(`${studentPath}/demarrer`, { method: 'POST', token, status: 409 })
  await call(`${evaluationPath}/${(await call(`${api}/eleves`, { token: adminPassword })).students[0].id}/debloquer`, { method: 'POST', token: teacherToken, status: 409 })
  await call(studentPath, { token, status: 403 })

  await supervisor.getByRole('button', { name: 'Actualiser les copies' }).click()
  await supervisor.getByRole('button', { name: 'Corriger' }).click()
  for (const mark of await supervisor.getByRole('spinbutton', { name: /Points sur/ }).all()) await mark.fill((await mark.getAttribute('max')) ?? '0')
  const validation = supervisor.waitForResponse(response => response.url().endsWith('/valider'))
  await supervisor.getByRole('button', { name: 'Valider et publier le corrigé' }).click()
  const validated = await validation
  assert.equal(validated.status(), 200, await validated.text())
  await supervisor.getByText(/Copie validée/).waitFor()
  await student.getByRole('button', { name: 'Actualiser la liste' }).click()
  await student.getByRole('button', { name: 'Voir mon corrigé' }).click()
  await student.getByText('Note 6', { exact: true }).waitFor()
  await student.getByText(firstAnswer, { exact: false }).first().waitFor()
  assert.equal(await student.locator('textarea, input').count(), 0)
  assert.equal((await call(studentPath, { token })).answers[0], firstAnswer)
  console.log('Parcours Logistique vérifié : publication, accès restreint, blocage, reprise, rendu, validation et corrigé.')
} finally {
  await browser?.close()
  await server.close()
  await rm(cacheDir, { recursive: true, force: true, maxRetries: 3 })
  db.close()
  if (cryptoDescriptor) Object.defineProperty(crypto.subtle, 'timingSafeEqual', cryptoDescriptor)
  else delete crypto.subtle.timingSafeEqual
}
