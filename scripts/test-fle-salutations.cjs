const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root + '/src/fle/catalog')
const { fleMenu } = load(root + '/src/fle/activity-menu')
const { unitFor } = load(root + '/src/fle/dossier/parcours')
const { selectFleOption, selectionFor } = load(root + '/src/components/generator/fle-selection')
const topic = 'fle-a1-l01'
const first = fleTypes.find(t => t.topic === topic)
const block = {topic, exerciseType:first.id}
const menu = fleMenu(first, block)
assert.deepEqual([...menu.units.keys()].slice(0, 2), ["salutations", "identite"])
assert.equal(menu.items.length, 12)
const identity = fleTypes.find(t => t.topic === topic && unitFor(t) === "identite")
const other = fleMenu(identity, {topic, exerciseType:identity.id})
for (const item of menu.items) {
  const next = {...block, ...selectFleOption('fle-a1',block,item)}
  assert.ok(!other.items.some(i => i.id === item.id), item.id)
  const reopened = selectionFor('fle-a1',next)
  assert.equal(reopened.current.id, item.id)
  assert.equal(reopened.unit, 'salutations')
  if (item.category === 'Mise en situation') assert.equal(next.count, 1)
  if (item.label === 'Compréhension orale') assert.equal(next.grammarCoAudioId, 'gram-co-bonjour-a11-020')
}
