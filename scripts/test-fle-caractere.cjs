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
const unit='caractere'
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
const {pratiqueEquipe,phraseEquipe,membres}=get('grammaire/a1/atelierEquipe')
test('A1.3.3 · répliques, sujets, accords et changement de nombre',()=>{
  const exemples=new Set()
  for(const id of [121,122,123,124,125,126]){
    const rows=pratiqueEquipe(id,7).select()
    assert.equal(new Set(rows.map(r=>r.question)).size,50,id)
    assert.equal(new Set(rows.map(r=>r.ref)).size,50,id)
    assert.deepEqual(rows,pratiqueEquipe(id,7).select())
    if(id===121)assert.equal(rows.filter(r=>r.reponse==='A').length,25)
    for(const r of rows){
      assert.doesNotMatch(JSON.stringify(r),/undefined/)
      if(rows.indexOf(r)<grammarRange(unit,id).value)assert.ok(!exemples.has(r.ref))
      if(id===121){
        const [a,b]=[r.suite,r.fin].map(texte=>texte.split(' · ')[0])
        assert.notEqual(a,b)
        assert.ok(r.question.startsWith('« '))
        const nom=r.reponse==='A'?a:b
        assert.ok(phraseEquipe(r).startsWith(r.reponse+' · '+nom+(nom.includes(' et ')?' sont ':' est ')))
        assert.equal(r.question.includes(' · '+nom),false)
      }
      if(id===123 || id===126){
        const {prenoms}=membres(r,id===126)
        assert.equal(prenoms.length,id===126||r.question.endsWith(' sont')?2:1)
        assert.equal(new Set(prenoms).size,prenoms.length)
      }
      if(id===122){
        assert.ok(r.question.startsWith(r.reponse+' '))
        assert.ok(r.question.includes('. '+r.suite+' '))
      }
      if(id===124)assert.notEqual(r.question.includes(' sont '),r.reponse.includes(' sont '))
      if(id===125) {
        assert.notEqual(r.question,r.reponse)
        assert.equal(r.question.split(' ').slice(0,-1).join(' '),r.reponse.split(' ').slice(0,-1).join(' '))
      }
      if(id===126)assert.match(r.reponse,/ est \S+\. .+ sont \S+\.$/)
    }
    for(const r of rows.slice(0,grammarRange(unit,id).value))exemples.add(r.ref)
  }
  const recits=pratiqueEquipe(122,1).select().map(s=>s.question)
  assert.ok(recits.includes('Mila et Nora attendent leur tour sans protester. Elles sont patientes.'))
  assert.ok(recits.includes('Rose et Elsa écoutent bien le message au micro. Elles sont attentives.'))
  assert.ok(recits.includes('Hugo et Loïc rient et chantent après le match. Ils sont joyeux.'))
})
test('A1.3.3 · une leçon, six ateliers et leurs corrigés, choix manuel et conservation des fiches',()=>{
  assert.deepEqual(menu.map(i=>i.id),['theorie',...[121,122,123,124,125,126].map(id=>'grammaire-'+id)])
  assert.ok(render(generate(menu[0].options)).includes('m’aide souvent'))
  for(const {options} of menu.slice(1)){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,max)
    assert.equal(pool.defaults.length,value)
    const rows=pratiqueEquipe(id,7).select()
    assert.equal(new Set(rows.map(r=>r.ref)).size,max,id)
    for(const quantity of [1,value,5,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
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
    assert.doesNotMatch(render(f),/fa-portraits/)
    assert.notEqual(render(f,true),render(f))
  }
})
