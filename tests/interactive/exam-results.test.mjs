import assert from 'node:assert/strict'
import { randomUUID, timingSafeEqual } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'
import { createServer } from 'vite'

test('les compétences TCF regroupent les barèmes et distinguent zéro et résultat manquant', async () => {
  const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { competenceScores, exerciseCompetence, exercisesFor, groupScores, validResults } = await vite.ssrLoadModule('/src/results/model.ts')
    const candidates = ['Camille', 'Nora'].map(givenName => ({
      id: randomUUID(), givenName, familyName: 'Test', className: '1C', level: 'CSC',
    }))
    const exercises = [
      { id: randomUUID(), label: 'CO · Dialogues', max: 10, semester: 1 },
      { id: randomUUID(), label: 'Autre dialogue', max: 20, semester: 2, competence: 'CO' },
      { id: randomUUID(), label: 'Compréhension écrite', max: 10, semester: null },
      { id: randomUUID(), label: 'PO · Sujet à vérifier', max: 10, semester: null, competence: null },
    ]
    const test = { id: randomUUID(), title: 'TCF', kind: 'TCF', date: '', threshold: 60, exercises }
    const groups = [{ id: 'classe:1C', label: 'Classe 1C', candidates }]
    const marks = {
      [candidates[0].id]: { grade: '', points: { [exercises[0].id]: 0, [exercises[1].id]: 15, [exercises[2].id]: 0 } },
      [candidates[1].id]: { grade: '', points: { [exercises[0].id]: 10 } },
    }
    const data = { year: '2026–2027', candidates, tests: [test], marks: { [test.id]: marks } }
    assert(validResults(data))
    assert.equal(exerciseCompetence(exercises[3]), undefined)
    assert.deepEqual(exercisesFor(test, 'CO'), exercises.slice(0, 2))
    const scores = competenceScores(groups, test, marks)
    assert.deepEqual(scores.map(({ competence, hasExercises, rows }) =>
      [competence, hasExercises, rows[0].entered, rows[0].mean]), [
      ['CO', true, 1, 50], ['CE', true, 1, 0], ['PO', false, 0, null], ['PE', false, 0, null],
    ])
    const { createResultsPdf } = await vite.ssrLoadModule('/src/results/pdf.ts')
    const doc = createResultsPdf({ data, test, semester: 1, roster: candidates, global: groupScores(groups, test, 'global', marks),
      term: [], competences: scores, skills: [], options: { totals: true, points: true, charts: true, format: 'both' } }).output()
    for (const label of ['Compréhension orale', 'Compréhension écrite', 'Production orale', 'Production écrite']) assert(doc.includes(label))
    assert.doesNotMatch(doc, /[Ss]emestre/)
  } finally {
    await vite.close()
  }
})

test('Admin et Full personnel partagent un dossier révisé et les enseignants Partial gardent leur dossier privé', async () => {
  const schema = ['0001_fiches.sql', '0002_personal_accounts.sql', '0003_admin_accounts.sql', '0005_fiche_access.sql', '0007_exam_results.sql', '0008_logistique_online.sql']
  const database = new DatabaseSync(':memory:')
  for (const file of schema) database.exec(await readFile('api/fiches/migrations/' + file, 'utf8'))
  const timing = Object.getOwnPropertyDescriptor(crypto.subtle, 'timingSafeEqual')
  Object.defineProperty(crypto.subtle, 'timingSafeEqual', { value: timingSafeEqual, configurable: true })
  const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const worker = (await vite.ssrLoadModule('/api/fiches/src/index.ts')).default
    const admin = 'test-results-admin'
    const env = { ACCESS_ADMIN: admin, ACCESS_FULL: 'test-results-full', DB: { prepare(sql) {
      const query = database.prepare(sql)
      let args = []
      return {
        bind(...values) { args = values; return this },
        async first() { return query.get(...args) ?? null },
        async all() { return { results: query.all(...args) } },
        async run() { return query.run(...args) },
      }
    } } }
    async function request(method, path, auth, body) {
      const result = await worker.fetch(new Request('https://results.example.test' + path, {
        method,
        headers: { 'Content-Type': 'application/json', ...(auth && { Authorization: 'Bearer ' + auth }) },
        ...(body !== undefined && { body: JSON.stringify(body) }),
      }), env)
      return { status: result.status, cache: result.headers.get('cache-control'), body: await result.json() }
    }
    async function teacher(name, role = 'partial') {
      const account = { email: name + '@admin.vs.ch', givenName: name, familyName: 'Test', password: 'Resultats!2026', account: role }
      assert.equal((await request('POST', '/users', admin, account)).status, 201)
      const login = await request('POST', '/auth/login', undefined, account)
      assert.equal(login.status, 200)
      return login.body.token
    }
    const first = await teacher('prof.a')
    const second = await teacher('prof.b')
    const full = await teacher('prof.full', 'full')
    const path = '/exam-results'
    assert.equal((await request('GET', '/health')).body.checks.examResultsSchemaReady, true)
    const { emptyResults } = await vite.ssrLoadModule('/src/results/model.ts')
    const data = emptyResults('2026–2027')
    const candidate = { id: randomUUID(), givenName: 'Camille', familyName: 'Martin', className: '1C', level: 'CSC' }
    const item = { id: randomUUID(), label: 'Numération', max: 3, semester: 1 }
    const exam = { id: randomUUID(), title: 'TCM CSC décembre', kind: 'TCM', date: '2026-12-14', threshold: 60, exercises: [item] }
    data.candidates.push(candidate)
    data.tests.push(exam)
    data.marks[exam.id] = { [candidate.id]: { grade: '4,5', points: { [item.id]: 0 } } }

    assert.equal((await request('GET', path)).status, 401)
    assert.equal((await request('GET', path, env.ACCESS_FULL)).status, 403)
    const saved = await request('PUT', path, first, { revision: 0, data })
    assert.equal(saved.status, 200)
    assert.equal(saved.cache, 'private, no-store')
    assert.equal(saved.body.data.marks[exam.id][candidate.id].grade, '1')
    assert.deepEqual((await request('GET', path, first)).body, { revision: 1, data: saved.body.data })
    assert.deepEqual((await request('GET', path, admin)).body, { revision: 0, data: null })
    assert.deepEqual((await request('GET', path, full)).body, { revision: 0, data: null })
    assert.deepEqual((await request('GET', path, second)).body, { revision: 0, data: null })
    const shared = await request('PUT', path, admin, { revision: 0, data })
    assert.equal(shared.status, 200)
    assert.deepEqual((await request('GET', path, full)).body, shared.body)
    assert.deepEqual((await request('GET', path, first)).body, saved.body)
    assert.equal((await request('PUT', path, first, { revision: 0, data })).status, 409)
    const invalid = structuredClone(data)
    invalid.marks[exam.id][candidate.id].points[item.id] = 4
    assert.equal((await request('PUT', path, first, { revision: 1, data: invalid })).status, 400)
    assert.equal((await request('PUT', path, full, { revision: 1, data: invalid })).status, 400)
    invalid.marks[exam.id][candidate.id].confirmedOverMax = { [item.id]: 3.5 }
    assert.equal((await request('PUT', path, full, { revision: 1, data: invalid })).status, 400)
    invalid.marks[exam.id][candidate.id].confirmedOverMax[item.id] = 4
    const confirmed = await request('PUT', path, full, { revision: 1, data: invalid })
    assert.equal(confirmed.status, 200)
    assert.deepEqual(confirmed.body.data.marks[exam.id][candidate.id], {
      grade: '6', points: { [item.id]: 4 }, confirmedOverMax: { [item.id]: 4 },
    })
    assert.deepEqual((await request('GET', path, admin)).body, confirmed.body)
    assert.equal((await request('PUT', path, admin, { revision: 1, data })).status, 409)
    assert.equal((await request('PUT', path, env.ACCESS_FULL, { revision: 2, data })).status, 403)
    assert.equal((await request('PUT', path, second, { revision: 0, data: emptyResults('Autre année') })).status, 200)
    assert.equal((await request('DELETE', path, first, { revision: 1, year: '2027–2028' })).status, 400)
    assert.deepEqual((await request('DELETE', path, first, { revision: 1, year: '2027–2028', confirm: 'VIDER' })).body,
      { revision: 2, data: emptyResults('2027–2028') })
    assert.equal((await request('PUT', path, first, { revision: 1, data })).status, 409)
    assert.deepEqual((await request('GET', path, second)).body, { revision: 1, data: emptyResults('Autre année') })
  } finally {
    if (timing) Object.defineProperty(crypto.subtle, 'timingSafeEqual', timing)
    else delete crypto.subtle.timingSafeEqual
    await vite.close()
    database.close()
  }
})

test('les scores par semestre ignorent les cases vides et conservent les zéros', async () => {
  const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
  try {
    const { readPoints, parseRoster, scoreFor, groupScores, exercisesFor, exerciseScores, emptyResults } = await vite.ssrLoadModule('/src/results/model.ts')
    const imported = parseRoster('\uFEFFNom;Prénom;Classe;Niveau\n"Lenoir; Rey";Inès;1C;csc\nMartin;Noé;2D;APL\nRoux;Anne;1C;A1')
    assert.equal(imported.rows.length, 2)
    assert.deepEqual(imported.invalid, [4])
    assert.equal(imported.rows[0].familyName, 'Lenoir; Rey')
    assert.equal(readPoints('', 3), undefined)
    assert.equal(readPoints('0', 3), 0)
    assert.equal(readPoints('2,5', 3), 2.5)
    assert.equal(readPoints('3.01', 3), null)
    const candidates = imported.rows.map(row => ({ ...row, id: randomUUID() }))
    const unit = { id: randomUUID(), label: 'Lire un nombre', max: 2, semester: 1 }
    const next = { id: randomUUID(), label: 'Comparer', max: 4, semester: 2 }
    const test = { id: randomUUID(), title: 'Test décembre', kind: 'TCM', date: '', threshold: 60, exercises: [unit, next] }
    const marks = {
      [candidates[0].id]: { grade: '', points: { [unit.id]: 0, [next.id]: 4 } },
      [candidates[1].id]: { grade: '5', points: { [unit.id]: 2 } },
    }
    assert.equal(scoreFor(exercisesFor(test, 1), marks[candidates[1].id]).percentage, 100)
    assert.equal(scoreFor(test.exercises, marks[candidates[1].id]).percentage, null)
    const scope = [{ id: 'school', label: 'École', candidates }]
    assert.equal(groupScores(scope, test, 1, marks)[0].mean, 50)
    assert.equal(groupScores(scope, test, 1, marks)[0].acquired, 1)
    assert.equal(groupScores(scope, test, 2, marks)[0].entered, 1)
    assert.deepEqual(exerciseScores(test, 2, marks, candidates).map(({ entered, acquired, mean, total }) =>
      [entered, acquired, mean, total]), [[1, 1, 4, 2]])
    const { createResultsPdf } = await vite.ssrLoadModule('/src/results/pdf.ts')
    const data = { ...emptyResults('2026–2027'), candidates, tests: [test], marks: { [test.id]: marks } }
    const doc = createResultsPdf({ data, test, semester: 1, roster: candidates,
      global: groupScores(scope, test, 'global', marks), term: groupScores(scope, test, 1, marks), skills: [],
      options: { totals: true, points: true, charts: true } })
    assert.equal(doc.output('arraybuffer').byteLength > 2000, true)
    assert.match(doc.output(), /^%PDF/)
    const individual = createResultsPdf({ data, test, semester: 1, roster: candidates,
      global: groupScores(scope, test, 'global', marks), term: groupScores(scope, test, 1, marks),
      skills: [], referenceIds: ['school'], options: { totals: true, points: true, charts: true, format: 'individual' } })
    assert.equal(individual.getNumberOfPages(), 2)
    assert.equal((individual.output().match(/Fiche individuelle/g) ?? []).length, 2)
    assert.doesNotMatch(individual.output(), /Barème des exercices/)

    const long = { ...test, exercises: Array.from({ length: 26 }, (_, index) => ({
      id: randomUUID(), label: `Résoudre le problème de la série ${index + 1}`, max: 4, semester: index % 2 ? 1 : 2,
    })) }
    const completeMarks = Object.fromEntries(candidates.map(candidate => [candidate.id, { grade: '',
      points: Object.fromEntries(long.exercises.map(item => [item.id, 3])),
    }]))
    const compact = createResultsPdf({ data: { ...data, tests: [long], marks: { [long.id]: completeMarks } },
      test: long, semester: 1, roster: candidates, global: groupScores(scope, long, 'global', completeMarks),
      term: groupScores(scope, long, 1, completeMarks), skills: [], referenceIds: ['school'],
      options: { totals: true, points: true, charts: true, format: 'individual' } })
    assert.equal(compact.getNumberOfPages(), candidates.length)

    const comparison = Array.from({ length: 4 }, (_, index) => ({ ...test, id: randomUUID(), date: `2026-${9 + index}`.replace('-9', '-09') + '-12' }))
    const progressed = { ...data, tests: comparison, marks: Object.fromEntries(comparison.map(exam => [exam.id, marks])) }
    const progressPdf = createResultsPdf({ data: progressed, test: comparison[3], progressTests: comparison,
      semester: 1, roster: candidates, global: [], term: [], skills: [], options: { totals: true, points: true, charts: true, format: 'individual' } })
    assert.equal(progressPdf.getNumberOfPages(), candidates.length)
    assert.match(progressPdf.output(), /Compétences communes/)
  } finally {
    await vite.close()
  }
})
