import assert from 'node:assert/strict'
import { timingSafeEqual } from 'node:crypto'
import { mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { createServer } from 'vite'
import { prepareOfficePacks } from '../../api/fiches/bureautique.mjs'
import { createRequire } from 'node:module'

const requireWorker = createRequire(new URL('../../api/fiches/package.json', import.meta.url))
const { unzipSync } = requireWorker('fflate')
const catalogue = JSON.parse(await readFile('src/logistique/bureautique/activites.json', 'utf8'))

test('Chaque activité conserve ses pièces, les ressources et le corrigé dans des lots séparés', async t => {
  const dir = await mkdtemp(join(tmpdir(), 'office-'))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const stats = await prepareOfficePacks(dir)
  assert.equal(stats.activities, catalogue.length)
  assert.equal(stats.packs, catalogue.length * 4)
  assert.ok(stats.activities >= 162 && stats.files >= 929)
  for (const { id, folder, kind } of catalogue) {
    const lot = async part => unzipSync(await readFile(join(dir, id + '-' + part + '.zip')))
    const d = await lot('donnees'), b = await lot('base'), r = await lot('resultat')
    assert.ok(Object.keys(d).every(f => /^01-/.test(f)))
    assert.ok(Object.keys(b).every(f => /^(02-|Annexe-|Ressources\/)/.test(f)))
    assert.ok(Object.keys(r).every(f => /^0[345]-/.test(f)))
    if (kind === 'evaluation') assert.ok(r['04-Bareme.pdf'] && r['04-Bareme.docx'], id)
    const full = await lot('complet')
    assert.deepEqual(Object.keys(full).sort(), [...Object.keys(d), ...Object.keys(b), ...Object.keys(r)].sort())
    for (const [name, data] of Object.entries({ ...d, ...b, ...r })) {
      assert.ok(Buffer.from(data).equals(full[name]), name)
      assert.ok((await readFile(join('docs/logistique/bureautique', folder, name))).equals(data), name)
    }
  }
})

test('Le Worker applique les accès AFP et CFC avant de transmettre un lot privé', async t => {
  const original = Object.getOwnPropertyDescriptor(crypto.subtle, 'timingSafeEqual')
  Object.defineProperty(crypto.subtle, 'timingSafeEqual', { value: timingSafeEqual, configurable: true })
  t.after(() => original ? Object.defineProperty(crypto.subtle, 'timingSafeEqual', original) : delete crypto.subtle.timingSafeEqual)
  const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false },
    appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
  t.after(() => server.close())
  const worker = (await server.ssrLoadModule('/api/fiches/src/index.ts')).default
  const hits = []
  const env = {
    ACCESS_ADMIN: 'adm-test', ACCESS_PARTIAL: 'afp-test', ACCESS_DOMAINS_PARTIAL: 'logistique-afp', ACCESS_FULL: 'full-test',
    OFFICE_ASSETS: { fetch: req => {
      assert.equal(req.headers.get('authorization'), null)
      hits.push(new URL(req.url).pathname)
      return new Response('zip')
    } },
  }
  const get = (path, key = 'adm-test', method = 'GET') =>
    worker.fetch(new Request('https://api.example.test/' + path, {
      method, headers: key ? { Authorization: 'Bearer ' + key } : {},
    }), env)
  const base = 'bureautique/W1-E4A?lot=base'
  assert.equal((await get(base, '')).status, 401)
  assert.equal((await get(base, 'full-test')).status, 403)
  assert.equal((await get(base, 'adm-test', 'POST')).status, 405)
  assert.equal((await get('bureautique/absent?lot=base')).status, 404)
  assert.equal((await get('bureautique/W1-E4A?lot=all')).status, 404)
  assert.equal((await get(base + '&lot=resultat')).status, 404)
  assert.equal((await get('W1-E4A-resultat.zip')).status, 404)
  assert.equal((await get('bureautique/XL1-E05A-CFC?lot=complet', 'afp-test')).status, 403)
  assert.deepEqual(hits, [])
  const zip = await get(base, 'afp-test')
  assert.equal(zip.status, 200)
  assert.equal(zip.headers.get('content-type'), 'application/zip')
  assert.match(zip.headers.get('cache-control'), /no-store/)
  assert.equal((await get('bureautique/XL1-E05A-AFP?lot=donnees', 'afp-test')).status, 200)
  assert.equal((await get('bureautique/XL1-E05A-CFC?lot=resultat')).status, 200)
  assert.deepEqual(hits, ['/W1-E4A-base.zip', '/XL1-E05A-AFP-donnees.zip', '/XL1-E05A-CFC-resultat.zip'])
  delete env.OFFICE_ASSETS
  assert.equal((await get(base)).status, 503)
})
