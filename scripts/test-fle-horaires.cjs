const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = file => load(root + '/src/fle/' + file)
const { unitFor } = get('dossier/parcours')
const { fleMenu } = get('activity-menu')
const { fleTypes } = get('catalog')
const { generateFle } = get('generate')
const { Dossier } = get('dossier/Dossier')
const { practicePool } = get('comprehension/practice-pool')
const { grammarRange } = get('grammaire/questions')
const unit='heureInvitation'
const activity=fleTypes.find(t=>unitFor(t)===unit)
const page={exerciseType:activity.id,topic:activity.topic}
const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
function generate(options) {
  return generateFle({...page,fleDossier:{...options,draw:7}},7).items[0].flePage.dossier
}
function render(face,correction=false) {
  const html=renderToStaticMarkup(createElement(Dossier,{face,lesson:activity.lesson,correction}))
  assert.doesNotMatch(html,/undefined|NaN/)
  if(!correction)assert.doesNotMatch(html,/class="fd-key"/)
  return html
}
const {pratiqueHeure}=get('grammaire/a1/atelierHeure')
test('A1.4.4 · le contraste porte sur la construction, sans lecture du cadran',()=>{
  for (const seed of [0,11,78,214]){
    const exemples=new Set()
    for(const id of [161,162,163,164,165]){
      const rows=pratiqueHeure(id,seed).select()
      assert.equal(new Set(rows.map(r=>r.question+' '+r.suite+' '+r.solution)).size,50)
      assert.deepEqual(rows,pratiqueHeure(id,seed).select())
      if(id===161) assert.equal(rows.filter(r=>r.reponse==='A').length,25)
      for(const r of rows){
        assert.doesNotMatch(JSON.stringify(r),/pile|minuit heures|midi heures|une heures|midi et demie|undefined/)
        if(id===161){
          const bonne=r.reponse==='A'?r.suite:r.solution
          const seconde=r.reponse==='A'?r.solution:r.suite
          assert.equal(seconde.startsWith('À '),r.autre.startsWith('À quelle heure'))
          assert.equal(seconde.startsWith('Il est '),r.autre==='Quelle heure est-il ?')
          assert.equal(bonne.startsWith('Il est '),r.question.endsWith('Quelle heure est-il ?'))
          assert.equal(bonne.startsWith('À '),r.question.startsWith('À quelle heure'))
          assert.equal(r.suite.replace(/^(Il est|À) /,''),r.solution.replace(/^(Il est|À) /,''))
        }
        if(id===162){
          assert.deepEqual([r.reponse,r.solution].sort(),['Il est','à'])
          assert.equal(r.question.startsWith('…'),r.reponse==='Il est')
        }
        if(id===163) assert.equal(r.reponse,r.suite+' à '+r.question.slice(7))
        if(id===164) assert.equal(r.question.replace(' il est ',' à '),r.reponse)
        if(id===165){
          assert.equal(r.reponse,r.question.replace('Maintenant · ','Il est ')+'.')
          assert.equal(r.solution,r.suite.replace(' · ',' à ')+'.')
        }
      }
      for(const {ref} of rows.slice(0,grammarRange(unit,id).value)) {
        assert.ok(!exemples.has(ref))
        exemples.add(ref)
      }
    }
  }
})
test('A1.4.4 · une leçon, cinq ateliers et leurs corrigés, choix manuel et conservation des fiches',()=>{
  assert.deepEqual(menu.map(i=>i.id),['theorie',...[161,162,163,164,165].map(id=>'grammaire-'+id)])
  assert.ok(render(generate(menu[0].options)).includes('Le cours commence'))
  for(const {options} of menu.slice(1)){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,max)
    assert.equal(pool.defaults.length,value)
    const rows=pratiqueHeure(id,7).select()
    assert.equal(new Set(rows.map(r=>r.ref)).size,max,id)
    for(const quantity of [1,value,5,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.doesNotMatch(a,/fd-reading-clock|…/)
      assert.notEqual(a,b)
      assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
      assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
    }
    const values=pool.values[7].slice()
    values[0]='Texte personnalisé '+values[0]
    const changed=generate({...options,practice:{key:pool.key,ids:[7],edits:{7:{values}}}})
    assert.ok(render(changed).includes('Texte personnalisé'),id)
  }
  for(const id of [4,6,7,8,11,16]){
    const f=generate({part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}})
    assert.equal(f.session.tasks[0].id,id)
    assert.doesNotMatch(render(f),/fm-agenda/)
    assert.notEqual(render(f,true),render(f))
  }
})
