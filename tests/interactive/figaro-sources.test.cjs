const { test } = require('node:test')
const assert = require('node:assert/strict')
const { root, load } = require('../../scripts/gattegno-loader.cjs')
const figaro = path => load(root + '/src/interactive/figaro/' + path)
const { labels, inventory } = figaro('policy')
const { items } = require('../../src/interactive/pools/catalog.generated.json')
const access = { account: 'admin', domains: [...Object.keys(labels), 'logistique-cfc', 'français'] }
const full = { ...access, account: 'full' }
const numbers = { domain: 'algèbre', topic: 'comparaison', exerciseType: 'nombres-comparer' }
const plus = { domain: 'algèbre', topic: 'addition', exerciseType: 'addition-ligne' }
function sheet(pages, options = {}) {
  return { id: 'test', name: 'Comparaison', updatedAt: 'v1', domains: [...new Set(pages.map(page => page.domain))],
    recipe: { version: 1, seed: 13, pages, libreSnapshot: null, evalMode: false, ...options } }
}

test('Inventaire de la banque directe, après droits et avant validation des formats', () => {
  const all = inventory(access, items)
  assert.equal(all.length, 86)
  assert.equal(all.filter(i => i.guided).length, 2)
  assert.equal(inventory(full, items).length, 82)
  assert.equal(inventory({ ...access, account: null }, items).length, 0)
  assert.equal(inventory({ account: 'partial', domains: ['géométrie'] }, items).length, 18)
  assert.equal(inventory({ ...access, domains: ['logistique-cfc', 'tpf', 'logisitique-eva'] }, items).length, 0)
})

test('Droits des fiches, blocs secondaires, instantanés, contenus hors périmètre et tentatives de renommage', () => {
  const { accessibleWorksheet: check } = figaro('worksheet-access')
  assert.ok(check(access, sheet([numbers, plus])))
  assert.ok(check(full, sheet([numbers])))
  const french = { ...numbers, domain: 'français' }
  assert.ok(check(access, sheet([numbers, french])))
  assert.equal(check(access, sheet([french])), false)
  assert.equal(check({ ...access, domains: ['algèbre'] }, sheet([numbers, french])), false)
  for (const source of [sheet([numbers, plus]), sheet([numbers], { libreSnapshot: [plus] }),
    sheet([{ ...numbers, extraBlocks: [plus] }]), sheet([{ ...plus, topic: 'comparaison' }]),
    sheet([{ ...numbers, domain: 'logistique-eva' }]), sheet([{ ...numbers, domain: 'logistique-pq' }]),
    sheet([{ ...numbers, extraBlocks: [{ ...numbers, domain: 'logistique-cfc' }] }]),
    { ...sheet([numbers]), domains: ['algèbre', 'logistique-pq'] }]) {
    assert.equal(check(full, source), false)
  }
  assert.equal(check(access, sheet([{ ...numbers, domain: 'logistique-pq' }])), false)
  assert.equal(check(access, sheet([{ ...numbers, domain: 'géométrie' }])), false)
  assert.equal(check(access, sheet([{ ...numbers, domain: 'logistique-cfc' }])), false)
})

test('Douze comparaisons sur plusieurs pages, une saisie libre et le même tirage que la fiche', () => {
  const { copyWorksheet } = figaro('worksheet')
  const { buildWorksheets, buildPage } = load(root + '/src/math/generate')
  const { defaultPage } = load(root + '/src/math/catalog')
  const first = { ...defaultPage('algèbre'), ...numbers, count: 6 }
  const rows = buildPage(first, 13, 1, 13).blocks[0].items
  const edited = structuredClone(rows)
  edited[0] = { layout: 'compare', left: '1/3', right: '0,3', answer: '>' }
  const worksheet = sheet([{ ...first, libreItems: edited }, { ...first }])
  const input = structuredClone(worksheet)
  const copy = copyWorksheet(access, worksheet)
  assert.deepEqual(input, worksheet)
  assert.deepEqual(copy, copyWorksheet(access, worksheet))
  assert.equal(copy.questions.length, 12, JSON.stringify(copy.source.issues))
  const print = buildWorksheets(worksheet.recipe.pages, 13).flatMap(p => p.blocks.flatMap(b => b.items))
  assert.equal(print.length, 12)
  assert.equal(new Set(copy.questions.map(q => q.origin.id)).size, 12)
  copy.questions.forEach((q, i) => {
    assert.equal(q.prompt, 'Compare : ' + print[i].left + ' □ ' + print[i].right)
    assert.equal(q.choices[q.correct], print[i].answer)
    assert.equal(q.origin.source.page, Math.floor(i / 6))
  })
  const rerolled = copyWorksheet(access, worksheet, 14)
  assert.deepEqual(copy.questions.slice(0, 6).map(q => q.prompt), rerolled.questions.slice(0, 6).map(q => q.prompt))
  assert.notDeepEqual(copy.questions.slice(6).map(q => q.prompt), rerolled.questions.slice(6).map(q => q.prompt))
  const mixed = copyWorksheet(access, sheet([{ ...first, domain: 'français' }, first]))
  assert.deepEqual(mixed.questions, copy.questions.slice(6))
  assert.match(mixed.source.issues[0].reason, /périmètre/)
  assert.throws(() => copyWorksheet(full, sheet([plus])))
})
