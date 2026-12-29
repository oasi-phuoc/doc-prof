const {test} = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const {createHash} = require('node:crypto')
const {root,load} = require('./gattegno-loader.cjs')
const get = file => load(root+'/src/fle/'+file)
const {courses} = load(root+'/src/grammaire/theory/fle/course')
const {unitTitles} = get('dossier/parcours')
const {dossierPool} = get('comprehension/dossier')
const {readingBank} = get('lectures/bank')
const {sceneCount} = get('scenarios/scenes')
const {scenePool} = get('comprehension/scenarios')
const {FleForms} = get('comprehension/forms')
const {FleQuestion} = get('comprehension/QuestionList')
const {createElement:h} = require('react')
const {renderToStaticMarkup:html} = require('react-dom/server')

const folder='/lib/images/grammaire/fle/lectures/ce/'
const hashes=new Map()
function fingerprint(url) {
  assert.match(url,/^\/lib\/images\/.+\.webp$/)
  if(!hashes.has(url)) {
    const file=fs.readFileSync(root+'/public'+url)
    assert.equal(file.toString('ascii',8,12),'WEBP',url)
    if(url.startsWith(folder)) {
      assert.equal(file.toString('ascii',12,16),'VP8X',url)
      assert.ok(file[20]&0x10,'Canal alpha manquant '+url)
    }
    hashes.set(url,createHash('sha256').update(file).digest('hex'))
  }
  return hashes.get(url)
}

function checkRendering(q) {
  for(const correction of [false,true]) {
    const view=html(h(FleForms.Provider,{value:{modes:['qcm_image'],start:0}},
      h(FleQuestion,{q,slot:0,correction})))
    assert.equal((view.match(/<img /g)??[]).length,3,q.prompt)
    assert.equal((view.match(/fle-answer-box is-filled/g)??[]).length,Number(correction),q.prompt)
    assert.equal((view.match(/fle-answer-box"/g)??[]).length,3-Number(correction),q.prompt)
  }
}

test('CE A1 et A2 · les situations et les dossiers gardent les réponses et les trois choix après permutation',()=>{
  const seen=new Set(), units=new Set()
  for(const lesson of courses.filter(c=>['A1','A2'].includes(c.level))) {
    for(const [index,[unit]] of (unitTitles('fle-'+lesson.id)??[]).entries()) {
      const count=unit==='salutations'?readingBank(unit).length:readingBank(unit)?0:sceneCount
      for(let n=-1;n<count;n++) for(const advanced of [false,true]) {
        const options={part:'CE',advanced,scenario:n<0?undefined:n}
        const {questions}=dossierPool(lesson,{unit,index,part:'CE',options})
        assert.ok(questions.some(q=>q.images),[unit,n,advanced].join('/'))
        for(const q of questions) {
          const label=unit+' · '+q.prompt
          if(q.choices.length===3 && q.choices.some(c=>c.image)) assert.ok(q.images,label)
          if(!q.images)continue
          assert.equal(q.images.length,3,label)
          assert.equal(q.images.filter(c=>c.correct).length,1,label)
          if(q.choices.length) assert.deepEqual(q.images.map(c=>[c.text,c.correct]),q.choices.map(c=>[c.text,c.correct]),label)
          else assert.equal(q.images.find(c=>c.correct).text,q.answer,label)
          assert.equal(new Set(q.images.map(c=>fingerprint(c.image))).size,3,label)
          units.add(unit)
          if(q.images.some(c=>c.image.startsWith(folder)&&!seen.has(c.image))) checkRendering(q)
          for(const c of q.images)seen.add(c.image)
        }
      }
    }
  }
  // Les banques de 25 lectures remplacent progressivement des situations.
  // Les anciennes cartes restent disponibles aux fiches sauvegardées.
  for(const entries of Object.values(get('lectures/reperes.json'))) {
    for(const url of Object.values(entries)) fingerprint(url)
  }
  console.log(units.size+' sous-thèmes · '+hashes.size+' WebP distincts')
})

test('CE · la même position ne désigne pas le même objet dans deux lectures',()=>{
  for(const [term,expected] of [['ticket','ticket-table'],['télécommande','telecommande-table']]) {
    const question=Array.from({length:25},(_,i)=>scenePool(term==='ticket'?'metiers':'nationalites',i,true).questions).flat()
      .find(q=>q.prompt.includes(term)&&q.choices.some(c=>c.text.startsWith('Sur la table')))
    assert.ok(question,term)
    assert.ok(question.images.find(c=>c.text.startsWith('Sur la table')).image.endsWith('/'+expected+'.webp'))
    checkRendering(question)
  }
})
