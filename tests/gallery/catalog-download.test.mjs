import assert from 'node:assert/strict'
import { test } from 'node:test'
import { catalogProgress, checkCatalogSize, writeCatalogFiles } from '../../src/lib/catalog-download.ts'

test('ZIP · fenêtre de quatre lectures et écriture dans l’ordre choisi', async () => {
  const items = [7, 1, 8, 3, 6, 2, 9]
  const starts = [], writes = []
  const gate = Promise.withResolvers()
  const loading = writeCatalogFiles(items, new AbortController().signal, async id => {
    starts.push(id)
    if (id === 7) await gate.promise
    return new Blob([String(id)])
  }, async (id, file, index) => {
    assert.equal(index, writes.length)
    assert.equal(await file.text(), String(id))
    writes.push(id)
  })
  await new Promise(resolve => setImmediate(resolve))
  assert.deepEqual(starts, items.slice(0, 4))
  assert.deepEqual(writes, [])
  gate.resolve()
  await loading
  assert.deepEqual(writes, items)
})

for (const reason of ['annulation', 'erreur réseau', 'disque plein']) {
  test('ZIP · arrêt des requêtes après ' + reason, async () => {
    const abort = new AbortController()
    const failure = new Error(reason)
    const stopped = []
    const loading = writeCatalogFiles([0, 1, 2, 3, 4], abort.signal, async (id, signal) => {
      if (id === 0 && reason === 'disque plein') return new Blob()
      if (id === 3 && reason === 'erreur réseau') throw failure
      return new Promise((_, reject) => signal.addEventListener('abort', () => {
        stopped.push(id)
        reject(signal.reason)
      }))
    }, async () => { throw failure })
    if (reason === 'annulation') abort.abort(failure)
    await assert.rejects(loading, error => error === failure)
    assert.deepEqual(stopped, reason === 'annulation' ? [0,1,2,3] :
      reason === 'disque plein' ? [1,2,3] : [0,1,2])
  })
}

test('ZIP · refuser les archives impossibles avant le premier téléchargement', () => {
  const part = { bytes: 300 * 1024 * 1024 }
  assert.throws(() => checkCatalogSize([part, part], false), /trop volumineux/)
  checkCatalogSize([part, part], true)
  assert.throws(() => checkCatalogSize([{ bytes: 0xffffffff }], true), /trop volumineux/)
})

test('ZIP · le compteur suit les lots rapides et affiche le total', () => {
  const values = []
  const tick = catalogProgress(100, value => values.push(value))
  for (let done = 1; done <= 100; ++done) tick(done)
  assert.deepEqual(values[0], { done: 1, total: 100 })
  assert.deepEqual(values.at(-1), { done: 100, total: 100 })
  assert.ok(values.length < 100)
})
