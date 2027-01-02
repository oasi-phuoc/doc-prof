const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const get = name => load(root + '/src/fle/' + name)
const { labels, readingIndices, readingIndex, extraReading, writtenChoices, writtenOrder } = get('documents')
const { supplements } = get('documents/lectures/catalogue-a1')
const selection = get('documents/lectures/selection-a1.json')
const { sceneCount, scenarios } = get('scenarios/scenes')
const { scenePool, readingText } = get('comprehension/scenarios')
const { questionPrompt } = get('comprehension/questions')
const { readingBank } = get('lectures/bank')
const { redrawDossier } = get('dossier/worksheet')
const { formatCounts, fleActivity } = load(root + '/src/interactive/figaro/fle-sheet')
const units = Object.keys(supplements)
const texts = new Set()
let count = 0, questions = 0, advanced = 0, replaced = 0, shared = 0
for (const unit of units) {
  const rows = writtenChoices(unit, 'CE')
  const bank = readingBank(unit)
  const indices = readingIndices(unit)
  const active = new Set(indices)
  const retained = new Set()
  const byGenre = formatCounts(unit, 'ce')
  const documents = new Set()
  assert.equal(active.size, indices.length, unit)
  assert.deepEqual(new Set(writtenOrder(unit, 'CE', 0)), active, unit)
  for (const genre of Object.keys(labels)) {
    const n = indices.filter(i => rows[i].genre === genre).length
    assert.ok(n >= 10, unit + '/' + genre + ' · ' + n)
    assert.equal(byGenre.get(genre), n, unit + '/' + genre)
    const used = new Set()
    const result = fleActivity({id:unit, name:unit}, 'ce', genre, 41, used)
    assert.deepEqual(result.issues, [], unit + '/' + genre)
    const chosen = new Set()
    const hard = fleActivity({id:unit, name:unit}, 'ce', genre, 41, chosen, true)
    assert.deepEqual(hard.issues, [], unit + '/' + genre)
    assert.deepEqual(chosen, used)
    for (const [draw,n] of [[result,5],[hard,10]]) {
      if (draw.tasks.length) assert.equal((draw.tasks[0].prompt.match(/^\d+\. /gm) ?? []).length,n,unit+'/'+genre)
      else assert.equal(draw.questions.length,n,unit+'/'+genre)
    }
    assert.equal(used.size, 1)
    assert.ok(indices.some(i => rows[i].genre === genre && used.has(rows[i].title)), unit + '/' + genre)
  }
  if (!bank) {
    const replacements = new Set()
    for (let i = 0; i < sceneCount; i++) {
      const next = readingIndex(unit, i)
      assert.ok(!active.has(i) && active.has(next), unit)
      assert.equal(writtenOrder(unit, 'CE', i)[0], next, unit)
      assert.ok(extraReading(unit, next).source.id.startsWith('fle-ce/' + unit + '/'), unit)
      assert.deepEqual(scenePool(unit, i, true), scenePool(unit, next, true), unit)
      replacements.add(next)
      replaced++
    }
    assert.equal(replacements.size, sceneCount, unit)
  }
  const current = indices[0]
  const draws = indices.slice(1).map((_, seed) =>
    redrawDossier({part:'CE',scenario:current}, seed, 0, undefined, unit).scenario)
  assert.deepEqual(new Set(draws), new Set(indices.slice(1)), unit)
  for (const i of indices) {
    const key = unit + '/' + i + ' · ' + rows[i].title
    const extra = extraReading(unit, i)
    const original = bank?.[i]
    assert.ok(extra || original, 'Scénario générique dans les lectures · ' + key)
    if (extra && !extra.source.id.startsWith('fle-ce/' + unit + '/')) {
      retained.add(extra.source.id)
      shared++
    }
    const text = readingText(unit,i,false)
    assert.ok(rows[i].title.trim() && text.trim() && !documents.has(text), key)
    assert.ok((text.match(/[.?!…]+/g) ?? []).length >= 3,key)
    documents.add(text)
    texts.add(text)
    count++
    let common
    for (const more of [false, true]) {
      const body = readingText(unit,i,more)
      if (more) assert.ok(body.length > text.length, key)
      if (rows[i].genre==='dialogue') assert.ok(body.split('\n').every(line=>/^.+ — .+$/.test(line)),key)
      assert.doesNotMatch(body, /À donner\s*:\s*[^.]+\. Bon état\.|d’choisir|\b(?:undefined|null|NaN)\b/iu, key)
      const pool = scenePool(unit, i, more)
      const n=more ? 10 : 5
      assert.equal(pool.questions.length,n,key)
      assert.deepEqual(pool.defaults,Array.from({length:n},(_,j)=>j),key)
      assert.equal(new Set(pool.questions.map(q=>q.prompt.toLowerCase().trim())).size,n,key)
      const firstFive=pool.questions.slice(0,5).map(q=>[q.prompt,q.answer,q.choices.map(c=>[c.text,c.correct])])
      if(more) assert.deepEqual(firstFive,common,key)
      else common=firstFive
      if (more) advanced += pool.questions.length
      else questions += pool.questions.length
      for (const q of pool.questions) {
        if (q.reference) {
          assert.equal(questionPrompt(q,'qcm_texte'),q.prompt)
          for (const choice of q.choices) assert.ok(questionPrompt(q,'lignes').includes(choice.text),key)
        }
        assert.ok(q.prompt.trim() && q.answer.trim(), key)
        assert.ok(q.choices.length >= 2 && q.choices.every(c => c.text.trim()), key)
        assert.equal(q.choices.filter(c => c.correct).length, 1, key)
        assert.equal(new Set(q.choices.map(c => c.text.trim())).size, q.choices.length, key + ' · ' + q.prompt)
      }
    }
    if (rows[i].title === 'Le pantalon de mon fils') {
      assert.match(text, /ticket de caisse/i)
      assert.match(text, /échang/i)
    }
  }
  assert.deepEqual(retained, new Set(selection[unit] ?? []), unit)
}
assert.ok([...texts].some(text => /ticket de caisse/i.test(text) && /échang/i.test(text)))
for (const unit of [...units, 'achatA2']) {
  const ad = scenarios(unit).find(row => row[0] === 'Une petite annonce')
  if (ad) assert.doesNotMatch(ad[1], /ticket de caisse|médicaments|carte d’(?:assurance|embarquement)/i, unit)
}
console.log({units:units.length, count, distinct:texts.size, questions, advanced, replaced, shared})
