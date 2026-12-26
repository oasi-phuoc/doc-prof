const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root + '/src/fle/catalog')
const { unitFor } = load(root + '/src/fle/dossier/parcours')
const { categories, fleMenu } = load(root + '/src/fle/activity-menu')

assert.deepEqual(categories, ['Vocabulaire', 'Grammaire', 'Communication', 'Mise en situation'])
const seen = new Set()
const levels = new Set()
for (const type of fleTypes) {
  const key = type.topic + ':' + unitFor(type)
  if (seen.has(key)) continue
  seen.add(key)
  const block = { topic: type.topic, exerciseType: type.id }
  const menu = fleMenu(type, block)
  for (const item of menu.items) {
    if (item.skill || item.section === 'Autres supports de la leçon') {
      assert.equal(item.category, 'Communication', item.id)
    }
    if (item.supplement?.notion === 'Mise en situation' || item.id === 'bilan' ||
        item.id === 'application' || item.id.endsWith('-task')) {
      assert.equal(item.category, 'Mise en situation', item.id)
    }
    if (item.category !== 'Mise en situation') continue
    levels.add(type.topic.slice(4, 6))
    assert.equal(menu.groups.at(-1), item.category)
    if (item.options) {
      const reopened = fleMenu(type, { ...block, exerciseType: item.type.id, fleDossier: item.options })
      assert.equal(reopened.current.id, item.id, key)
      assert.equal(reopened.current.category, item.category, key)
    }
  }
}
assert.deepEqual(levels, new Set(['a1', 'a2', 'b1']))
console.log(seen.size, 'menus FLE vérifiés')
