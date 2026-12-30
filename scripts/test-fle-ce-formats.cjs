const assert = require('node:assert/strict')
const fs = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = name => load(root + '/src/fle/' + name)
const { extraReading, labels, writtenChoices } = get('documents')
const { scenePool } = get('comprehension/scenarios')
const { ScenarioPage } = get('scenarios/ScenarioPage')
const texts = new Set()

// La première série conserve ses indices et précède les nouveaux supports.
for (const [unit, first] of Object.entries({salutations:22, identite:34, nationalites:33, metiers:34, descriptionLieu:29, portrait:31})) {
  const rows = writtenChoices(unit, 'CE')
  const counts = Object.keys(labels).map(genre => rows.filter(r => r.genre === genre).length)
  assert.ok(counts.every(n => n >= 10), unit + ' · ' + counts)
  assert.ok(!extraReading(unit, first - 1)?.source.id.startsWith('fle-ce/'))
  for (let scenario = first; scenario < rows.length; scenario++) {
    const { genre, source, title, image, from, to } = extraReading(unit, scenario)
    const key = unit + '/' + title
    assert.ok(source.id.startsWith('fle-ce/' + unit + '/'), key)
    assert.deepEqual(rows[scenario], { title, genre }, key)
    const text = source.support.texte
    assert.ok(!texts.has(text), key)
    texts.add(text)
    assert.ok(text.split(/\s+/).length <= 60, key)
    const pool = scenePool(unit, scenario, false)
    assert.deepEqual(pool.defaults, [0, 1, 2, 3], key)
    assert.equal(new Set(pool.questions.map(q => q.prompt)).size, 4, key)
    for (const q of pool.questions) {
      assert.equal(new Set(q.choices.map(c => c.text)).size, 3, key)
      assert.equal(q.choices.filter(c => c.correct).length, 1, key)
      assert.ok(q.answer.trim(), key)
    }
    const face = { unit, part:'CE', options:{part:'CE', scenario}, index:0, count:1 }
    const render = correction => renderToStaticMarkup(createElement(ScenarioPage, {face, correction}))
    const student = render(false)
    assert.ok(student.includes('data-format="' + genre + '"'), key)
    assert.doesNotMatch(student, /fd-key|undefined|\[object Object\]/, key)
    assert.equal((render(true).match(/fd-key/g) || []).length, 4, key)
    if (['advert', 'dialogue', 'situation'].includes(genre)) {
      assert.ok(image && image[1] && fs.existsSync(root + '/public' + image[0]), key)
      assert.ok(student.includes(image[0]), key)
    }
    if (genre === 'dialogue') {
      assert.match(student, /gs-speakers/, key)
      assert.ok(text.split('\n').every(line => /^.+ — .+$/.test(line)), key)
    }
    if (genre === 'sms') {
      assert.equal((student.match(/class="fd-bubble"/g) || []).length, text.split('\n').length, key)
      assert.match(student, /data-outgoing="true"/, key)
    }
    if (genre === 'mail' || genre === 'sent') {
      assert.ok(from && to && student.includes(from) && student.includes(to), key)
      assert.ok(student.includes(genre === 'sent' ? 'Messages envoyés' : 'Boîte de réception'), key)
    }
  }
  console.log(unit, first, '→', rows.length, 'lectures ·', counts.join(' / '))
}
console.log(texts.size, 'textes inédits ·', 4 * texts.size, 'questions corrigées')
