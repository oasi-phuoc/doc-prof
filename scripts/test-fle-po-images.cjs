const assert = require('node:assert/strict')
const { test } = require('node:test')
const { readFileSync } = require('node:fs')
const { createHash } = require('node:crypto')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { scenarioPlay, RoleCards } = load(root + '/src/fle/dossier/RoleCards')
const { ScenarioPage } = load(root + '/src/fle/scenarios/ScenarioPage')
const { scenarioArt } = load(root + '/src/fle/scenarios/scenario-art')
const { sceneCount } = load(root + '/src/fle/scenarios/scenes')
const pictures = require('../src/fle/scenarios/illustrations.json')
const records = require('../docs/grammaire/illustrations-jeux-de-roles.json')
const gallery = new Map(require('../src/gallery/catalog.generated.json').map(row => [row.src, row]))
const units = Object.keys(records).filter(key => !key.includes('/'))
const sha256 = data => createHash('sha256').update(data).digest('hex')
const read = src => readFileSync(root + '/public' + src)
const render = (component, props) => renderToStaticMarkup(createElement(component, props))

test('Chaque situation illustrée possède son propre dessin WebP transparent et sa légende', t => {
  const hashes = new Set()
  for (const unit of units) {
    const record = records[unit]
    hashes.add(record.sha256Png)
    hashes.add(sha256(read(record.src ?? '/lib/images/grammaire/fle/roles/' + unit + '.webp')))
  }
  const keys = Object.keys(pictures)
  assert.deepEqual(keys.sort(), Object.keys(records).filter(key => key.includes('/')).sort())
  for (const key of keys) {
    const { src, title, sha256Webp, sha256Png } = records[key]
    assert.equal(src, '/lib/images/grammaire/fle/po/' + key + '.webp')
    assert.equal(title, pictures[key].title)
    const file = read(src)
    assert.equal(file.toString('ascii', 8, 16), 'WEBPVP8X', key)
    assert.ok(file[20] & 0x10, 'Canal alpha manquant pour ' + key)
    assert.equal(sha256(file), sha256Webp, key)
    for (const hash of [sha256Webp, sha256Png]) {
      assert.match(hash, /^[a-f0-9]{64}$/)
      assert.ok(!hashes.has(hash), 'Dessin déjà utilisé pour ' + key)
      hashes.add(hash)
    }
    assert.equal(gallery.get(src)?.label, title, key)
    assert.equal(gallery.get(src)?.bytes, file.length, key)
  }
  t.diagnostic(keys.length + ' situations numérotées illustrées sur ' + units.length * sceneCount)
})

test('Fiche, corrigé et cartes suivent la situation et ses deux rôles dans les deux sens', () => {
  for (const [key, { title, people }] of Object.entries(pictures)) {
    const [unit, number] = key.split('/')
    const scenario = Number(number) - 1
    assert.ok(units.includes(unit) && scenario >= 0 && scenario < sceneCount, key)
    assert.equal(scenarioArt(unit, scenario, title + ' modifié'), undefined)
    assert.equal(people.length, 2)
    assert.ok(people[0][1] < people[1][1], key)
    for (const person of people) {
      assert.equal(person.length, 5)
      assert.ok(person.slice(1).every(n => n > 0 && n < 100), key)
    }
    for (const advanced of [false, true]) for (const draw of [0, 1]) {
      const face = { unit, part: 'PO', options: { part: 'PO', scenario, advanced, draw } }
      const play = scenarioPlay(face)
      assert.equal(play.title, title, key)
      assert.equal(play.src, records[key].src)
      assert.deepEqual(play.actors.map(a => [a.name, a.x, a.y, a.dotX, a.dotY]), people, key)
      assert.equal(play.actors.map(a => a.letter).join(''), draw ? 'BA' : 'AB')
      for (const correction of [false, true]) {
        const sheet = render(ScenarioPage, { face, level: records[key].lesson.slice(0, 2).toUpperCase(), correction })
        assert.ok(sheet.includes('src="' + play.src + '"'), key)
        for (const a of play.actors) assert.ok(sheet.includes('Rôle ' + a.letter + ' · ' + a.name), key)
      }
      const front = render(RoleCards, { play, side: 'recto' })
      const back = render(RoleCards, { play, side: 'verso' })
      assert.equal(front.split('src="' + play.src + '"').length - 1, 3, key)
      const labels = html => [...html.matchAll(/aria-label="Rôle ([AB] · [^"]+)"/g)].map(m => m[1])
      const actors = play.actors.map(a => a.letter + ' · ' + a.name)
      assert.deepEqual(labels(front), actors, key)
      assert.deepEqual(labels(back), actors.reverse(), key)
    }
  }
})
