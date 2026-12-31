import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { timingSafeEqual } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'
import { createServer } from 'vite'

const tests = ['tcf-csc', 'tcf-cfr', 'tcf-b1', 'tcm-csc', 'tcm-cfr']
const template = JSON.parse(await readFile('docs/interactive/demo-source-recipe.json', 'utf8'))
const migrations = await Promise.all(['0001_fiches.sql', '0002_personal_accounts.sql', '0003_admin_accounts.sql', '0005_fiche_access.sql', '0008_logistique_online.sql']
  .map(name => readFile(`api/fiches/migrations/${name}`, 'utf8')))
const originalTimingSafeEqual = Object.getOwnPropertyDescriptor(crypto.subtle, 'timingSafeEqual')
Object.defineProperty(crypto.subtle, 'timingSafeEqual', { value: timingSafeEqual, configurable: true })
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
  define: {
    'import.meta.env.VITE_ACCESS_ADMIN': JSON.stringify('admin-fixture'),
    'import.meta.env.VITE_ACCESS_FULL': JSON.stringify('full-fixture'),
    'import.meta.env.VITE_FICHES_API_URL': JSON.stringify('https://fiches.example'),
  },
})

async function clientAccess(domains) {
  const server = await createServer({
    configFile: false,
    resolve: { alias: { '@': resolve('src') } },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
    appType: 'custom',
    optimizeDeps: { noDiscovery: true, include: [] },
    define: {
      'import.meta.env.VITE_ACCESS_DOMAINS_FULL': domains === undefined ? 'undefined' : JSON.stringify(domains),
    },
  })
  try { return await server.ssrLoadModule('/src/access.ts') } finally { await server.close() }
}

try {
  const worker = (await vite.ssrLoadModule('/api/fiches/src/index.ts')).default
  function harness(fullDomains, { withSharingMigration = true } = {}) {
    const db = new DatabaseSync(':memory:')
    db.exec(migrations.filter((_, index) => withSharingMigration || index !== 3).join(''))
    const env = { ACCESS_ADMIN: 'admin-fixture', ACCESS_FULL: 'full-fixture', ACCESS_PARTIAL: 'partial-fixture', ACCESS_DOMAINS_FULL: fullDomains, DB: {
      prepare(sql) {
        let values = []
        const statement = db.prepare(sql)
        return {
          bind(...args) { values = args; return this },
          async all() { return { results: statement.all(...values) } },
          async first() { return statement.get(...values) ?? null },
          async run() { return statement.run(...values) },
        }
      },
    } }
    return { db, close: () => db.close(), async request(method, path = '/fiches', body, role = 'full') {
      const token = role?.startsWith('cfu_') ? role : role ? `${role}-fixture` : ''
      const headers = { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
      const response = await worker.fetch(new Request(`https://fiches.example${path}`, { method, headers, ...(body ? { body: JSON.stringify(body) } : {}) }), env)
      return { status: response.status, body: await response.json() }
    } }
  }
  const data = (...domains) => ({ name: 'Fiche de vérification', recipe: {
    ...template, libreMode: false, libreSnapshot: null,
    pages: domains.map(domain => ({
      ...template.pages[0], domain, topic: 'soustraction', exerciseType: 'soustraction-ligne', libreItems: undefined,
    })),
  } })

  async function activateOwner(h, domains, { email = 'fiche-access@admin.vs.ch', account = 'partial' } = {}) {
    const credentials = { email, password: 'Temoin-2026!' }
    const owner = await h.request('POST', '/users', {
      ...credentials, givenName: 'Camille', familyName: 'Exemple', domains,
    }, 'admin')
    assert.equal(owner.status, 201)
    if (account !== 'partial') h.db.prepare('UPDATE users SET account = ? WHERE email = ?').run(account, email)
    const login = await h.request('POST', '/auth/login', credentials, null)
    assert.equal(login.status, 200)
    return login.body.token
  }

  await test('full client access includes all TCF/TCM tests without a domain environment variable', async () => {
    const { domainsForAccount, accountCanAccessDomain } = await clientAccess()
    const allowed = domainsForAccount('full')
    for (const domain of ['algèbre', 'grammaire', ...tests]) assert(allowed.includes(domain), domain)
    assert.equal(new Set(allowed).size, allowed.length)
    assert.equal(accountCanAccessDomain(null, 'tcf-csc'), false)
    assert.equal(accountCanAccessDomain('partial', 'tcf-csc'), false)
    assert.equal(accountCanAccessDomain('partial', 'tcf-b1'), false)
    assert.deepEqual(new Set(domainsForAccount('partial')), new Set(['algèbre','géométrie','alphabetisation']))
  })

  await test('Les trois niveaux FLE ont des droits distincts et les anciennes fiches de grammaire gardent leurs droits', async () => {
    const { domainsForAccount, ACTIVE_DOMAIN_OPTIONS, parseAccessDomainList } = await clientAccess()
    const fle = ['fle-a1', 'fle-a2', 'fle-b1']
    assert.deepEqual(ACTIVE_DOMAIN_OPTIONS.filter(({ id }) => fle.includes(id)).map(({ label }) => label),
      ['FLE A1', 'FLE A2', 'FLE B1'])
    assert.deepEqual(parseAccessDomainList('fle-b1,fle-a2,fle-a1'), fle)
    for (const domain of ['grammaire', 'vie-scolaire', 'société', 'santé']) {
      assert.ok(!ACTIVE_DOMAIN_OPTIONS.some(option => option.id === domain))
    }
    const { fleSections, fleSourceDomain } = await vite.ssrLoadModule('/src/fle/domains.ts')
    // Santé et vie scolaire sont dans les leçons. Les anciens exercices
    // continuent à charger leurs banques sous les droits du niveau FLE.
    assert.deepEqual(fleSections.map(section => section.id), ['société'])
    for (const domain of fle) {
      assert.equal(fleSourceDomain(domain, 'sante-exemple'), 'santé')
      assert.equal(fleSourceDomain(domain, 'vie-scolaire-exemple'), 'vie-scolaire')
      assert.equal(fleSourceDomain(domain, 'gram-exemple'), 'grammaire')
      assert.equal(fleSourceDomain(domain, 'societe-exemple'), 'société')
    }
    for (const role of ['admin', 'full']) {
      const allowed = domainsForAccount(role)
      for (const domain of [...fle, 'grammaire']) {
        assert.ok(allowed.includes(domain), domain)
      }
    }
    assert.ok(domainsForAccount('partial').every(domain => !fle.includes(domain)))
    const h = harness()
    try {
      const owner = await activateOwner(h, ['fle-a1'])
      for (const domain of fle) {
        const saved = await h.request('POST', '/fiches', data(domain))
        assert.equal(saved.status, 201)
        assert.deepEqual(saved.body.fiche.domains, [domain])
        assert.equal((await h.request('POST', '/fiches', data(domain), 'partial')).status, 403)
        assert.equal((await h.request('POST', '/fiches', data(domain), owner)).status, domain === 'fle-a1' ? 201 : 403)
      }
      assert.equal((await h.request('POST', '/fiches', data('fle-a1', 'fle-a2'), owner)).status, 403)
      assert.deepEqual((await h.request('GET', '/fiches', undefined, owner)).body.fiches.map(f => f.domains), [['fle-a1']])
    } finally { h.close() }
  })

  await test('Full accède au catalogue hors Logistique malgré une ancienne configuration', async () => {
    const { domainsForAccount, ACCESS_DOMAIN_OPTIONS } = await clientAccess('algèbre,logistique-cfc')
    assert.deepEqual(domainsForAccount('full'), ACCESS_DOMAIN_OPTIONS.map(({ id }) => id)
      .filter(domain => !domain.startsWith('logistique-')))
  })

  for (const configured of [undefined, 'algèbre']) {
    await test(`full can save, list and update all tests with ${configured ? 'an old' : 'no'} server domain configuration`, async () => {
      const h = harness(configured)
      try {
        for (const domain of tests) {
          const created = await h.request('POST', '/fiches', data(domain))
          assert.equal(created.status, 201, domain)
          const changed = await h.request('PUT', `/fiches/${created.body.fiche.id}`, { ...data(domain), name: `Fiche ${domain} mise à jour` })
          assert.equal(changed.status, 200)
          assert.equal(changed.body.fiche.name, `Fiche ${domain} mise à jour`)
        }
        const list = await h.request('GET')
        assert.equal(list.status, 200)
        assert.deepEqual(new Set(list.body.fiches.flatMap(f => f.domains)), new Set(tests))
      } finally { h.close() }
    })
  }

  await test('la synchronisation Full utilise son propre code et conserve la fiche si le serveur le refuse', async () => {
    const h = harness()
    const originalFetch = globalThis.fetch
    const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
    const storage = new Map([['clairfle-fiche-sync', 'admin-fixture']])
    const localStorage = {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: key => storage.delete(key),
    }
    let acceptFull = true
    const credentials = []
    try {
      const { createFiche, updateFiche } = await vite.ssrLoadModule('/src/fiches/api.ts')
      Object.defineProperty(globalThis, 'localStorage', { value: localStorage, configurable: true })
      globalThis.window = { localStorage }
      globalThis.document = { cookie: 'clairfle-fiche-access=full' }
      globalThis.fetch = async (url, init) => {
        const token = init.headers.Authorization
        credentials.push(token)
        assert.equal(token, 'Bearer full-fixture')
        if (!acceptFull) return new Response(null, { status: 401 })
        const result = await h.request(init.method, new URL(url).pathname, JSON.parse(init.body))
        return Response.json(result.body, { status: result.status })
      }
      const worksheet = data('algèbre')
      await assert.rejects(createFiche(worksheet.name, worksheet.recipe), { code: 'password' })
      assert.equal(credentials.length, 0)
      const { rememberAccessPassword } = await vite.ssrLoadModule('/src/fiches/password.ts')
      rememberAccessPassword('full-fixture')
      const saved = await createFiche(worksheet.name, worksheet.recipe)
      acceptFull = false
      await assert.rejects(updateFiche(saved.id, 'Mise à jour', worksheet.recipe), { code: 'config' })
      assert.equal(storage.get('clairfle-fiche-sync'), 'full-fixture')
      acceptFull = true
      const updated = await updateFiche(saved.id, 'Mise à jour', worksheet.recipe)
      assert.equal(updated.id, saved.id)
      assert.equal(updated.name, 'Mise à jour')
    } finally {
      globalThis.fetch = originalFetch
      if (originalStorage) Object.defineProperty(globalThis, 'localStorage', originalStorage)
      else delete globalThis.localStorage
      delete globalThis.window
      delete globalThis.document
      h.close()
    }
  })

  await test('saving regular and mixed permitted worksheets remains possible for full', async () => {
    const h = harness('algèbre')
    try {
      assert.equal((await h.request('POST', '/fiches', data('algèbre'))).status, 201)
      assert.equal((await h.request('POST', '/fiches', data('algèbre', ...tests))).status, 201)
      for (const domain of ['grammaire', 'tpm', 'tpf', 'alicia']) {
        assert.equal((await h.request('POST', '/fiches', data(domain))).status, 201, domain)
      }
    } finally { h.close() }
  })

  await test('partial access and unauthenticated requests cannot save or list the TCF/TCM worksheets', async () => {
    const h = harness()
    try {
      for (const domain of tests) {
        assert.equal((await h.request('POST', '/fiches', data(domain), 'admin')).status, 201)
        assert.equal((await h.request('POST', '/fiches', data(domain), 'partial')).status, 403)
      }
      assert.deepEqual((await h.request('GET', '/fiches', undefined, 'partial')).body.fiches, [])
      assert.equal((await h.request('GET', '/fiches', undefined, null)).status, 401)
      assert.equal((await h.request('POST', '/fiches', data('tcf-csc'), null)).status, 401)
      assert.equal((await h.request('POST', '/fiches', data('algèbre'), 'partial')).status, 201)
      assert.equal((await h.request('POST', '/fiches', data('alphabetisation'), 'partial')).status, 201)
    } finally { h.close() }
  })

  await test('Full ne peut ni enregistrer ni consulter les fiches contenant le thème Additions', async () => {
    const h = harness('algèbre,logistique-pq')
    try {
      const mixed = data('algèbre', 'tpf')
      Object.assign(mixed.recipe.pages[0], { topic: 'addition', exerciseType: 'addition-ligne' })
      const pq = data('logistique-pq')
      Object.assign(pq.recipe.pages[0], { topic: 'logistique-pq-entretien', exerciseType: 'logistique-pq-entretien-methode' })
      for (const body of [mixed, pq]) {
        const restricted = await h.request('POST', '/fiches', body, 'admin')
        assert.equal(restricted.status, 201)
        assert.equal((await h.request('POST', '/fiches', body)).status, 403)
        assert.equal((await h.request('PUT', `/fiches/${restricted.body.fiche.id}`, data('tcf-csc'))).status, 403)
      }
      assert.deepEqual((await h.request('GET')).body.fiches, [])
    } finally { h.close() }
  })

  await test('Full fiche sharing respects its domains and preserves legacy worksheet access', async () => {
    const h = harness('algèbre')
    try {
      const legacy = await h.request('POST', '/fiches', data('algèbre'), 'admin')
      assert.equal(legacy.status, 201)
      const legacyId = legacy.body.fiche.id

      const owner = await activateOwner(h, ['algèbre', 'grammaire'])
      const restricted = data('algèbre', 'grammaire')
      Object.assign(restricted.recipe.pages[0], { topic: 'addition', exerciseType: 'addition-ligne' })
      const personal = await h.request('POST', '/fiches', restricted, owner)
      assert.equal(personal.status, 201)
      const personalId = personal.body.fiche.id

      const management = await h.request('GET', '/fiche-access', undefined, 'admin')
      assert.equal(management.status, 200)
      const byId = new Map(management.body.fiches.map(fiche => [fiche.id, fiche]))
      assert.equal(byId.get(legacyId).personal, false)
      assert.equal(byId.get(legacyId).fullDomainAccess, true)
      assert.equal(byId.get(personalId).personal, true)
      assert.equal(byId.get(personalId).fullDomainAccess, false)

      for (const id of [legacyId, personalId]) {
        const refused = await h.request('PUT', `/fiche-access/${id}`, { sharedWithFull: true }, 'admin')
        assert.equal(refused.status, 400)
      }
      for (const role of ['full', 'partial']) {
        const list = await h.request('GET', '/fiches', undefined, role)
        assert.equal(list.status, 200)
        assert.deepEqual(list.body.fiches.map(fiche => fiche.id), [legacyId])
        assert.notEqual(list.body.fiches[0].readOnly, true)
      }
      const updated = await h.request('PUT', `/fiches/${legacyId}`, {
        ...data('algèbre'), name: 'Fiche historique modifiée',
      }, 'full')
      assert.equal(updated.status, 200)
      assert.equal(updated.body.fiche.name, 'Fiche historique modifiée')
    } finally { h.close() }
  })

  await test('les comptes individuels voient leurs fiches et les accès partagés voient les fiches mises à disposition', async () => {
    const h = harness('algèbre')
    try {
      const first = await activateOwner(h, ['algèbre'])
      const second = await activateOwner(h, ['algèbre'], { email: 'fiche-access-full@admin.vs.ch', account: 'full' })
      const worksheet = data('algèbre')
      const common = await h.request('POST', '/fiches', worksheet, 'full')
      const shared = await h.request('POST', '/fiches', worksheet, first)
      const personal = await h.request('POST', '/fiches', worksheet, second)
      for (const result of [common, shared, personal]) assert.equal(result.status, 201)
      const commonId = common.body.fiche.id
      const sharedId = shared.body.fiche.id
      const personalId = personal.body.fiche.id
      assert.equal((await h.request('PUT', `/fiche-access/${sharedId}`, { sharedWithFull: true }, 'admin')).status, 200)

      const list = async role => (await h.request('GET', '/fiches', undefined, role)).body.fiches
      assert.deepEqual((await list(first)).map(fiche => fiche.id), [sharedId])
      assert.deepEqual((await list(second)).map(fiche => fiche.id), [personalId])
      assert.deepEqual(new Set((await list('full')).map(fiche => fiche.id)), new Set([commonId, sharedId]))
      assert.equal((await list('full')).find(fiche => fiche.id === sharedId).readOnly, true)
      assert.deepEqual(new Set((await list('admin')).map(fiche => fiche.id)), new Set([commonId, sharedId, personalId]))
      assert.equal((await h.request('PUT', `/fiches/${sharedId}`, worksheet, second)).status, 404)
      assert.equal((await h.request('PUT', `/fiches/${personalId}`, worksheet, second)).status, 200)
    } finally { h.close() }
  })

  await test('Full keeps its legacy worksheet access while migration 0005 is pending', async () => {
    const h = harness(undefined, { withSharingMigration: false })
    try {
      const legacy = await h.request('POST', '/fiches', data('algèbre'), 'admin')
      assert.equal(legacy.status, 201)
      const owner = await activateOwner(h, ['algèbre'])
      const personal = await h.request('POST', '/fiches', data('algèbre'), owner)
      assert.equal(personal.status, 201)

      const full = await h.request('GET')
      assert.equal(full.status, 200)
      assert.deepEqual(full.body.fiches.map(fiche => fiche.id), [legacy.body.fiche.id])
      const personalList = await h.request('GET', '/fiches', undefined, owner)
      assert.equal(personalList.status, 200)
      assert.deepEqual(personalList.body.fiches.map(fiche => fiche.id), [personal.body.fiche.id])

      const access = await h.request('GET', '/fiche-access', undefined, 'admin')
      assert.equal(access.status, 503)
      assert.match(access.body.error, /migration 0005/)
      const grant = await h.request('PUT', `/fiche-access/${personal.body.fiche.id}`, { sharedWithFull: true }, 'admin')
      assert.equal(grant.status, 503)
      assert.match(grant.body.error, /migration 0005/)
    } finally { h.close() }
  })

  await test('Full grant checks saved page and exercise domains after an edit', async () => {
    const h = harness('algèbre')
    try {
      const owner = await activateOwner(h, ['algèbre', 'tpf'])
      const base = data('algèbre')
      const restrictedBlock = { ...base.recipe.pages[0], topic: 'addition', exerciseType: 'addition-ligne' }
      const recipes = [
        { ...base.recipe, libreMode: true, libreSnapshot: [restrictedBlock] },
        { ...base.recipe, pages: [{ ...base.recipe.pages[0], extraBlocks: [restrictedBlock] }] },
      ]
      for (const recipe of recipes) {
        const created = await h.request('POST', '/fiches', base, owner)
        assert.equal(created.status, 201)
        const id = created.body.fiche.id
        const accessPath = `/fiche-access/${id}`
        const grant = { sharedWithFull: true }
        assert.equal((await h.request('PUT', accessPath, grant, 'admin')).status, 200)
        assert((await h.request('GET')).body.fiches.some(fiche => fiche.id === id))

        const edited = await h.request('PUT', `/fiches/${id}`, { ...base, recipe }, owner)
        assert.equal(edited.status, 200)
        assert.deepEqual(edited.body.fiche.domains, ['algèbre'])
        const full = await h.request('GET')
        assert.equal(full.status, 200)
        assert.deepEqual(full.body.fiches, [])
        const listing = await h.request('GET', '/fiche-access', undefined, 'admin')
        assert.equal(listing.status, 200)
        assert.equal(listing.body.fiches.find(fiche => fiche.id === id).fullDomainAccess, false)
        assert.equal((await h.request('PUT', accessPath, grant, 'admin')).status, 400)
      }
    } finally { h.close() }
  })

  await test('le client retrouve le double A5 et les verrous après un aller-retour Worker', async () => {
    const { parseFicheRecipe, buildFicheRecipe } = await vite.ssrLoadModule('/src/fiches/recipe.ts')
    const h = harness()
    try {
      const base = data('algèbre')
      const original = await h.request('POST', '/fiches', base, 'partial')
      assert.equal(original.status, 201)
      const historical = parseFicheRecipe(original.body.fiche.recipe)
      assert(historical)
      const route = `/fiches/${original.body.fiche.id}`
      const rewritten = await h.request('PUT', route, { ...base, recipe: buildFicheRecipe(historical) }, 'partial')
      assert.equal(rewritten.status, 200)
      assert.deepEqual(parseFicheRecipe(rewritten.body.fiche.recipe), historical)
      const half = {
        id: 'droite-temoin', instruction: 'Calculez.', items: [
          { layout: 'inline', op: '+', a: 9, b: 7, result: 16, answer: '16', libreId: 'addition-temoin', libreLocked: true },
        ],
      }
      const imageOverrides = {
        '/lib/images/temoin.webp': 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAFElEQVR4nGPU9r7DgA0wYRUdtBIAC9IBYkd6Sd0AAAAASUVORK5CYII=',
      }
      const enriched = parseFicheRecipe({ ...base.recipe, sheetFormat: 'a5-double-landscape', imageOverrides, pages: [{
        domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne', difficulty: 'moyen', count: 1, columns: 1,
        a5RightLibre: half,
      }] })
      assert(enriched)
      const saved = await h.request('PUT', route, { ...base, recipe: buildFicheRecipe(enriched) }, 'partial')
      assert.equal(saved.status, 200)
      const listed = await h.request('GET', '/fiches', undefined, 'partial')
      const parsed = parseFicheRecipe(listed.body.fiches[0].recipe)
      assert.equal(parsed.sheetFormat, enriched.sheetFormat)
      assert.deepEqual(parsed.pages[0].a5RightLibre, half)
      assert.deepEqual(parsed.imageOverrides, imageOverrides)
      const invalid = structuredClone(saved.body.fiche.recipe)
      invalid.pages[0].a5RightLibre.items.push(half.items[0])
      assert.equal(parseFicheRecipe(invalid), null)
      assert.equal((await h.request('PUT', route, { ...base, recipe: invalid }, 'partial')).status, 400)
      const ephemeral = { ...saved.body.fiche.recipe, imageOverrides: { '/lib/images/temoin.webp': 'blob:https://exemple.invalid/image' } }
      assert.equal((await h.request('PUT', route, { ...base, recipe: ephemeral }, 'partial')).status, 400)
      const unknown = { ...saved.body.fiche.recipe, version: 2 }
      assert.equal(parseFicheRecipe(unknown), null)
      const rejected = await h.request('PUT', route, { name: 'Tentative incompatible', recipe: unknown }, 'partial')
      assert.equal(rejected.status, 400)
      assert.match(rejected.body.error, /version de fiche n’est pas prise en charge/)
      const refreshed = await h.request('GET', '/fiches', undefined, 'partial')
      assert.deepEqual(refreshed.body.fiches[0], listed.body.fiches[0])
    } finally { h.close() }
  })

  await test('le Worker conserve les affirmations de Grammaire sélectionnées pour une piste', async () => {
    const h = harness()
    try {
      const body = data('grammaire')
      const selection = { audioId: 'gram-co-se-deplacer-piste170', ids: ['bus', 'direct'] }
      body.recipe.pages = [{
        domain: 'grammaire', topic: 'gram-espace', exerciseType: 'gram-ex-co-se-deplacer-co-theme',
        difficulty: 'facile', count: 2, columns: 1, grammarCoLevel: 'A1', grammarCoFormat: 'true-false',
        grammarCoAudioId: selection.audioId, grammarCoStatementSelection: selection,
      }]
      const created = await h.request('POST', '/fiches', body)
      assert.equal(created.status, 201)
      const invalid = structuredClone(body)
      invalid.recipe.pages[0].grammarCoStatementSelection.ids = ['bus', 'bus']
      assert.equal((await h.request('PUT', `/fiches/${created.body.fiche.id}`, invalid)).status, 400)
      const saved = await h.request('GET')
      assert.equal(saved.status, 200)
      assert.deepEqual(saved.body.fiches[0].recipe.pages[0].grammarCoStatementSelection, selection)
    } finally { h.close() }
  })

  await test('les comptes enseignants AFP et CFC gardent leurs droits et fiches distincts', async () => {
    const h = harness()
    try {
      const create = async (diploma) => {
        const credentials = { email: `test-libre-${diploma}@admin.vs.ch`, password: 'Temoin-2026!' }
        const account = await h.request('POST', '/users', { ...credentials, givenName: 'Enseignant', familyName: diploma, domains: [`logistique-${diploma}`] }, 'admin')
        assert.equal(account.status, 201)
        const login = await h.request('POST', '/auth/login', credentials, null)
        assert.equal(login.status, 200)
        return login.body.token
      }
      const [afp, cfc] = await Promise.all([create('afp'), create('cfc')])
      const load = (diploma) => ({ ...data(`logistique-${diploma}`), recipe: {
        ...data(`logistique-${diploma}`).recipe,
        pages: [{
          domain: `logistique-${diploma}`, topic: `log-${diploma}-theme-100`, exerciseType: `log-${diploma}-101-theorie`,
          difficulty: 'moyen', count: 1, columns: 1,
          libreItems: [{ layout: 'theory', answer: '', theoryBlock: { kind: 'heading', text: `Cours ${diploma}` } }],
        }],
      } })
      const own = await h.request('POST', '/fiches', load('afp'), afp)
      assert.equal(own.status, 201)
      assert.equal((await h.request('POST', '/fiches', load('cfc'), afp)).status, 403)
      assert.equal((await h.request('POST', '/fiches', load('cfc'), cfc)).status, 201)
      const other = await h.request('GET', '/fiches', undefined, cfc)
      assert.deepEqual(other.body.fiches.map((fiche) => fiche.domains), [['logistique-cfc']])
      assert.equal((await h.request('PUT', `/fiches/${own.body.fiche.id}`, load('afp'), cfc)).status, 404)
    } finally { h.close() }
  })
} finally {
  await vite.close()
  if (originalTimingSafeEqual) Object.defineProperty(crypto.subtle, 'timingSafeEqual', originalTimingSafeEqual)
  else delete crypto.subtle.timingSafeEqual
}
