import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { timingSafeEqual } from 'node:crypto'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'
import { createServer } from 'vite'

const migrations = await Promise.all(['0001_fiches.sql', '0002_personal_accounts.sql', '0003_admin_accounts.sql', '0004_logistique_sessions.sql', '0005_fiche_access.sql', '0007_exam_results.sql', '0008_logistique_online.sql']
  .map(name => readFile(`api/fiches/migrations/${name}`, 'utf8')))
const descriptor = Object.getOwnPropertyDescriptor(crypto.subtle, 'timingSafeEqual')
Object.defineProperty(crypto.subtle, 'timingSafeEqual', { value: timingSafeEqual, configurable: true })
const vite = await createServer({ optimizeDeps: { noDiscovery: true }, server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom' })
try {
  const worker = (await vite.ssrLoadModule('/api/fiches/src/index.ts')).default
  const { logistiqueTypes } = await vite.ssrLoadModule('/src/logistique/catalog.ts')
  function harness({ secret = 'fixture-admin', schema = migrations.join(''), missingBinding = false } = {}) {
    const db = new DatabaseSync(':memory:')
    db.exec(schema)
    const env = { ACCESS_ADMIN: secret, DB: missingBinding ? undefined : {
      prepare(sql) {
        const statement = db.prepare(sql)
        let values = []
        return {
          bind(...args) { values = args; return this },
          async all() { return { results: statement.all(...values) } },
          async first() { return statement.get(...values) ?? null },
          async run() { return statement.run(...values) },
        }
      },
    } }
    return { db, env, close: () => db.close(), async request(path = '/health', token, { method = 'GET', body } = {}) {
      const response = await worker.fetch(new Request(`https://api.example.test${path}`, {
        method,
        body: body === undefined ? undefined : JSON.stringify(body),
        headers: { Origin: 'https://doc-prof.vercel.app', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      }), env)
      return { response, body: await response.json() }
    } }
  }

  await test('health vérifie les schémas sans retourner les secrets ni lire les lignes', async () => {
    const h = harness()
    try {
      const sql = []
      const prepare = h.env.DB.prepare.bind(h.env.DB)
      h.env.DB.prepare = query => { sql.push(query); return prepare(query) }
      const { response, body } = await h.request()
      assert.equal(response.status, 200)
      assert.equal(response.headers.get('Cache-Control'), 'no-store')
      assert.equal(response.headers.get('Access-Control-Allow-Origin'), 'https://doc-prof.vercel.app')
      assert.deepEqual(body, { ok: true, service: 'clairfle-fiches', checks: {
        adminAccessConfigured: true, databaseBound: true, fichesSchemaReady: true, accountsSchemaReady: true,
        examResultsSchemaReady: true, logistiqueOnlineSchemaReady: true,
      } })
      assert.equal(sql.length, 5)
      assert(sql.every(query => /^SELECT .+ LIMIT 0$/s.test(query)))
      assert(!JSON.stringify(body).includes('fixture-admin'))
      assert.equal(h.db.prepare('SELECT COUNT(*) AS n FROM users').get().n, 0)
    } finally { h.close() }
  })

  await test('health distingue un secret administrateur absent ou vide', async () => {
    for (const secret of [null, '', '   ']) {
      const h = harness({ secret })
      try {
        const { response, body } = await h.request()
        assert.equal(response.status, 503)
        assert.equal(body.checks.adminAccessConfigured, false)
        assert.equal(body.checks.accountsSchemaReady, true)
      } finally { h.close() }
    }
  })

  await test('health distingue une liaison D1 absente', async () => {
    const h = harness({ missingBinding: true })
    try {
      const { response, body } = await h.request()
      assert.equal(response.status, 503)
      assert.deepEqual(body.checks, { adminAccessConfigured: true, databaseBound: false, fichesSchemaReady: false,
        accountsSchemaReady: false, examResultsSchemaReady: false, logistiqueOnlineSchemaReady: false })
    } finally { h.close() }
  })

  await test('health détecte la migration des comptes manquante et préserve les fiches existantes', async () => {
    const h = harness({ schema: migrations[0] })
    try {
      h.db.prepare('INSERT INTO fiches VALUES (?, ?, ?, ?, ?, ?)').run('historique', 'Fiche historique', '[]', '{}', '2026-11-23', '2026-11-23')
      const { response, body } = await h.request()
      assert.equal(response.status, 503)
      assert.equal(body.checks.databaseBound, true)
      assert.equal(body.checks.fichesSchemaReady, false)
      assert.equal(body.checks.accountsSchemaReady, false)
      assert.equal(h.db.prepare('SELECT name FROM fiches WHERE id = ?').get('historique').name, 'Fiche historique')
    } finally { h.close() }
  })

  await test('health attend la migration du partage Full, qui préserve les fiches sans les partager', async () => {
    const h = harness({ schema: migrations.slice(0, 4).join('') })
    try {
      h.db.prepare('INSERT INTO fiches (id, name, domains, recipe, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)')
        .run('historique', 'Fiche historique', '[]', '{}', '2026-11-23', '2026-11-23')
      const before = await h.request()
      assert.equal(before.response.status, 503)
      assert.equal(before.body.checks.fichesSchemaReady, false)
      assert.equal(before.body.checks.accountsSchemaReady, true)

      h.db.exec(migrations[4])
      const after = await h.request()
      assert.equal(after.response.status, 200)
      assert.equal(after.body.checks.fichesSchemaReady, true)
      const row = h.db.prepare('SELECT name, shared_with_full FROM fiches WHERE id = ?').get('historique')
      assert.equal(row.name, 'Fiche historique')
      assert.equal(row.shared_with_full, 0)
    } finally { h.close() }
  })

  await test('health contrôle aussi le stockage des sessions et masque les erreurs D1', async () => {
    const h = harness()
    try {
      h.db.exec('DROP TABLE user_sessions')
      let result = await h.request()
      assert.equal(result.response.status, 503)
      assert.equal(result.body.checks.fichesSchemaReady, true)
      assert.equal(result.body.checks.accountsSchemaReady, false)
      h.env.DB.prepare = () => { throw Error('Détail interne à ne pas exposer') }
      result = await h.request()
      assert.equal(result.response.status, 503)
      assert(!JSON.stringify(result.body).includes('Détail interne'))
    } finally { h.close() }
  })

  await test('sans secret serveur, la page des comptes reçoit une erreur de configuration distincte', async () => {
    const h = harness({ secret: null })
    try {
      const { response, body } = await h.request('/users', 'fixture-submitted')
      assert.equal(response.status, 503)
      assert(body.error.includes('ACCESS_ADMIN'))
      assert(body.error.includes('en dehors de la section Builds'))
      assert(!JSON.stringify(body).includes('fixture-submitted'))
      assert.equal((await h.request('/users')).response.status, 401)
    } finally { h.close() }
  })

  await test('un secret configuré ne permet pas de contourner un mot de passe incorrect', async () => {
    const h = harness()
    try {
      assert.equal((await h.request('/users', 'fixture-wrong')).response.status, 401)
      const good = await h.request('/users', 'fixture-admin')
      assert.equal(good.response.status, 200)
      assert.deepEqual(good.body, { users: [] })
      assert.deepEqual((await h.request('/')).body, { ok: true })
      assert.equal((await h.request('/health/extra')).response.status, 404)
    } finally { h.close() }
  })

  await test('le code Logistique donne une session révocable limitée aux domaines du Worker', async () => {
    const h = harness()
    try {
      const code = 'fixture-logistique'
      const login = code => h.request('/auth/logistique', null, { method: 'POST', body: { code } })
      assert.equal((await login(code)).response.status, 503)

      h.env.ACCESS_LOG = code
      h.env.ACCESS_DOMAINS_LOG = 'logistique-afp,algèbre'
      h.env.ACCESS_LOG_RATE_LIMIT = { limit: async () => ({ success: false }) }
      assert.equal((await login(code)).response.status, 429)
      h.env.ACCESS_LOG_RATE_LIMIT = { limit: async () => ({ success: true }) }
      assert.equal((await login('faux-code')).response.status, 401)
      assert.equal((await h.request('/fiches', code)).response.status, 401)

      const { response, body } = await login(code)
      assert.equal(response.status, 200)
      assert.equal(response.headers.get('Cache-Control'), 'no-store')
      assert(!JSON.stringify(body).includes(code))
      assert.match(body.token, /^cfl_[a-f0-9]{64}$/)
      assert.equal(body.account, 'log')
      assert.deepEqual(body.domains, ['logistique-afp', 'logistique-pq'])
      assert(body.expiresAt > Date.now())
      const stored = h.db.prepare('SELECT token_hash, expires_at FROM logistique_sessions').get()
      assert.match(stored.token_hash, /^[a-f0-9]{64}$/)
      assert.equal(stored.expires_at, body.expiresAt)

      const save = domain => {
        const type = logistiqueTypes.find(type => type.domain === domain)
        return h.request('/fiches', body.token, { method: 'POST', body: {
          name: 'Fiche de test',
          recipe: {
            version: 1, seed: 1, pages: [{ domain, exerciseType: type?.id ?? 'addition', topic: type?.topic }],
            institutional: {}, evalMode: false, pointsPerQuestion: 1, libreMode: false, libreSnapshot: null,
          },
        } })
      }
      assert.equal((await save('logistique-afp')).response.status, 201)
      assert.equal((await save('logistique-pq')).response.status, 201)
      assert.equal((await save('logistique-cfc')).response.status, 403)
      assert.equal((await save('algèbre')).response.status, 403)
      assert.equal((await h.request('/fiches', body.token)).body.fiches.length, 2)
      assert.equal((await h.request('/users', body.token)).response.status, 403)

      const expired = await login(code)
      h.db.prepare('UPDATE logistique_sessions SET expires_at = 0 WHERE expires_at = ?').run(expired.body.expiresAt)
      assert.equal((await h.request('/fiches', expired.body.token)).response.status, 401)
      const fresh = await login(code)
      h.env.ACCESS_LOG = 'fixture-rotated'
      assert.equal((await h.request('/fiches', fresh.body.token)).response.status, 401)
      h.env.ACCESS_LOG = code
      assert.equal((await h.request('/auth/logout', fresh.body.token, { method: 'POST' })).response.status, 200)
      assert.equal((await h.request('/fiches', fresh.body.token)).response.status, 401)
    } finally { h.close() }
  })

  await test('Logistique PQ est réservé à Log et Admin même avec une attribution explicite', async () => {
    const h = harness()
    try {
      Object.assign(h.env, {
        ACCESS_FULL: 'fixture-full', ACCESS_PARTIAL: 'fixture-partial',
        ACCESS_DOMAINS_FULL: 'algèbre,logistique-pq', ACCESS_DOMAINS_PARTIAL: 'algèbre,logistique-pq',
      })
      const page = { domain: 'logistique-pq', exerciseType: 'logistique-pq-entretien-methode' }
      const recipe = { version: 1, seed: 1, pages: [page], institutional: {}, evalMode: false,
        pointsPerQuestion: 1, libreMode: false, libreSnapshot: null }
      const options = { method: 'POST', body: { name: 'Entretien PQ', recipe } }
      const saved = await h.request('/fiches', 'fixture-admin', options)
      assert.equal(saved.response.status, 201)
      assert.equal((await h.request('/fiches', 'fixture-admin')).body.fiches.length, 1)
      for (const token of ['fixture-full', 'fixture-partial']) {
        assert.equal((await h.request('/fiches', token, options)).response.status, 403)
        assert.equal((await h.request('/fiches', token)).body.fiches.length, 0)
        const mixed = { ...recipe, pages: [{ domain: 'algèbre', exerciseType: 'addition-ligne' }],
          libreMode: true, libreSnapshot: [page] }
        assert.equal((await h.request('/fiches', token, { ...options, body: { name: 'Mixte', recipe: mixed } })).response.status, 403)
        assert.equal((await h.request(`/fiches/${saved.body.fiche.id}`, token, { method: 'DELETE' })).response.status, 403)
      }

      const identity = { email: 'role.admin@admin.vs.ch', password: 'Temoin!2026' }
      const created = await h.request('/users', 'fixture-admin', { method: 'POST', body: {
        ...identity, givenName: 'Camille', familyName: 'Exemple', domains: [],
      } })
      assert.equal(created.response.status, 201)
      h.db.prepare("UPDATE users SET account = 'admin' WHERE id = ?").run(created.body.user.id)
      const loggedIn = await h.request('/auth/login', null, { method: 'POST', body: identity })
      assert.equal(loggedIn.response.status, 200)
      assert.equal((await h.request('/fiches', loggedIn.body.token, options)).response.status, 201)
      assert.equal((await h.request('/fiches', loggedIn.body.token)).body.fiches.length, 1)
    } finally { h.close() }
  })
} finally {
  await vite.close()
  if (descriptor) Object.defineProperty(crypto.subtle, 'timingSafeEqual', descriptor)
  else delete crypto.subtle.timingSafeEqual
}
