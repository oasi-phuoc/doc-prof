const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { QuestionPicker } = load(root + '/src/fle/comprehension/QuestionList')
const { GrammarReadingView } = load(root + '/src/components/item-view/grammar-reading')

test('Contenu · les questions retenues précèdent le reste de la banque', () => {
  const questions = ['Première', 'Deuxième', 'Troisième'].map(prompt =>
    ({ prompt, answer:'oui', choices:[], initial:'lignes' }))
  const html = renderToStaticMarkup(createElement(QuestionPicker, {
    pool:{ key:'texte', questions }, value:{ key:'texte', ids:[2,0] }, change:()=>{},
  }))
  assert.match(html, /Sur la fiche <b>2<\/b>.*Banque <b>2 \/ 3<\/b>/)
  assert.match(html, /Troisième.*Première.*data-bank-start.*Deuxième/)
  assert.equal(html.match(/class="fq-grip"/g).length, 2)
})

test('Lecture · le corrigé conserve le choix illustré modifié sans légende', () => {
  const child = { id:'q', prompt:'Avant', response:'short', answers:['ancienne réponse'], explanation:'ancienne explication' }
  const question = {
    unit:{ kind:'reading', text:'Bonjour', source:{}, questions:[child] },
    readingPart:{ kind:'question', questionId:'q', number:1 },
    readingEdits:{ q:{ tcf:{ type_reponse:'qcm_image', enonce:'Quelle image ?', choix:[
      { id:'a', image:'/lib/images/a.webp' }, { id:'b', image:'/lib/images/b.webp', correct:true },
    ] } } },
  }
  const html = renderToStaticMarkup(createElement(GrammarReadingView, {question, mode:'answers'}))
  assert.match(html,/Quelle image.*>A<.*fle-answer-box".*>B<.*fle-answer-box is-filled/)
  assert.doesNotMatch(html,/ancienne explication|Avant/)
})
