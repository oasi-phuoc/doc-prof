const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root+'/src/fle/catalog')
const { fleMenu } = load(root+'/src/fle/activity-menu')
const { vocabulary, wordBank, unitFor } = load(root+'/src/fle/dossier/parcours')
const { describe } = load(root+'/src/fle/entrainement/lexique')
const { Dossier } = load(root+'/src/fle/dossier/Dossier')
const { generateFle } = load(root+'/src/fle/generate')
const { defaultPage } = load(root+'/src/math/catalog')
const { fleExerciseChoices, selectedFlePages } = load(root+'/src/components/generator/fle-selection')
const topic='fle-a1-l01'
function lesson(unit) {
  const anchor=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const base={...defaultPage('fle-a1'),topic,exerciseType:anchor.id}
  const menu=fleMenu(anchor,base)
  const select=(picks,block=base)=>selectedFlePages('fle-a1',block,picks,()=>({}))
  const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson:anchor.lesson,face,correction}))
  return {anchor,base,menu,select,render}
}
const faces=page=>generateFle(page,42).items.map(item=>item.flePage.dossier)
const national=lesson('nationalites')
const {anchor,menu,select,render}=national
const words=vocabulary(anchor.lesson,menu.unit)
assert.deepEqual(words.map(c=>c.word),['la Suisse','la France','l’Allemagne','l’Italie','l’Autriche','le Liechtenstein',
  'l’Ukraine','l’Afghanistan','la Syrie','la Somalie','la Turquie','la Russie','l’Érythrée','l’Algérie','le Maroc'])
assert.equal(new Set(wordBank(anchor.lesson,menu.unit).map(c=>c.word)).size,52)
for (const word of words) {
  assert.ok(existsSync(root+'/public'+word.image),word.image)
  assert.ok(describe(word).pair && describe(word).phrase.includes('~'),word.word)
}
const choices=fleExerciseChoices(menu)
assert.deepEqual(choices.vocabulary.slice(0,2).map(i=>i.id),['map','lexique'])
assert.ok(choices.initial.has('map'))
for (const list of [words,words.slice(7)]) {
  const [map,lexicon]=select([{id:'map'},{id:'lexique'}],{...national.base,fleVocabulary:{unit:menu.unit,words:list}}).flatMap(faces)
  assert.ok(map.map && !lexicon.map)
  assert.match(render(map),/La Suisse et ses cinq voisins/)
  assert.equal(render(lexicon).match(/<figure/g).length,list.length)
}
const greetings=lesson('salutations')
for (const current of [national,greetings]) {
  for (const syllableColumns of [undefined,1,2]) {
    const pages=current.select([{id:'vocabulaire-3',syllableColumns}]).flatMap(faces)
    assert.equal(pages.length,syllableColumns===2?1:2)
    const html=pages.map(f=>current.render(f)).join('')
    assert.ok(html.includes('data-columns="'+(syllableColumns??1)+'"'))
    assert.equal(html.match(/class="va-puzzle"/g).length,current===national?15:12)
  }
}
for (const page of greetings.select(greetings.menu.items.filter(i=>i.options?.training))) {
  for (const face of faces(page)) {
    assert.doesNotMatch(greetings.render(face,true),/undefined|NaN|~/)
  }
}
console.log('FLE A1 · carte, 15 pays, salutations et deux présentations des syllabes vérifiés.')
