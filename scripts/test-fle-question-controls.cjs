const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { FleQuestion, QuestionPicker } = load(root + '/src/fle/comprehension/QuestionList')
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

test('CE et CO · une ligne par choix, dans l’ordre case, lettre et réponse', () => {
  const labels = ['Le matin', 'Après le dernier cours de français de la journée', 'Le soir']
  const q = { prompt:'Quand part le bus ?', initial:'qcm_texte', answer:labels[1],
    choices:labels.map((text,i)=>({text,correct:i===1})) }
  for (const correction of [false,true]) {
    const html = renderToStaticMarkup(createElement(FleQuestion,{q,slot:0,correction}))
    const rows = [...html.matchAll(/<li>(.*?)<\/li>/g)].map(match=>match[1])
    assert.equal(rows.length,3)
    rows.forEach((row,i)=>{
      assert.match(row,/^<span class="tcf-case fle-answer-box/)
      assert.equal(row.includes('is-filled'),correction && i===1)
      assert.equal(row.replace(/<[^>]+>/g,''),(correction && i===1?'✓':'')+'ABC'[i]+labels[i])
    })
  }
})
