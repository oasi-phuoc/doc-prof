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
const unit='dateInvitation'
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
const {pratiqueAgenda}=get('grammaire/a1/atelierAgenda')
const {visites,jours}=get('grammaire/a1/rendezVous')

test('A1.4.1 · cinquante agendas et leurs jours réels, rendez-vous uniques ou réguliers',()=>{
  for(const k of ['action','autre'])assert.equal(new Set(visites.map(v=>v[k])).size,50)
  function jourDeFevrier(date){return jours[(new Date(Date.UTC(2027,1,date)).getUTCDay()+6)%7]}
  for(const seed of [0,13,27,58,15467]){
    const vus=new Set()
    for(const id of [131,132,133,134,135]){
      const {pool,select}=pratiqueAgenda(id,seed)
      assert.deepEqual(select(),pratiqueAgenda(id,seed).select())
      for(const i of pool.defaults){
        assert.ok(!vus.has(select()[i].ref))
        vus.add(select()[i].ref)
      }
      const rows=select()
      for(const [i,r] of rows.entries()){
        const {ref,question,reponse,suite,solution,jour,exception,date}=r
        const {action,autre}=visites[ref-1]
        assert.ok(jours.includes(jour))
        assert.notEqual(jour,exception)
        assert.equal(jourDeFevrier(date),exception)
        assert.equal(pool.check(pool.values[i]),undefined)
        if(id===131){
          assert.deepEqual([reponse,solution],r.inverse?[exception,'le '+jour]:['le '+jour,exception])
          if(i%2===0)assert.notEqual(r.inverse,rows[i+1].inverse)
        }
        if(id===132){
          if(i%2===0)assert.notEqual(suite,rows[i+1].suite)
          assert.equal(reponse,(suite==='Chaque semaine'?'le ':'')+jour)
        }
        if(id===133){
          const v=action[0].toLowerCase()+action.slice(1)
          assert.equal(reponse,'D’habitude, '+v+' le '+jour+'.')
          assert.equal(solution,'Cette semaine, '+v+' '+exception+'.')
        }
        if(id===134){
          assert.equal(reponse,exception+' '+(date===1?'1er':date))
          assert.equal(question,autre+' le '+exception+'.')
          assert.equal(pool.check([question,'le '+reponse]),undefined)
        }
        if(id===135)assert.deepEqual([reponse,solution],[action+' le '+jour+'.',autre+' '+exception+'.'])
      }
    }
  }
  const a=pratiqueAgenda(131,0)
  const edit=['Visite','jeudi','Sortie','le lundi']
  assert.equal(a.pool.check(edit),undefined)
  assert.ok(a.pool.check(['Visite','jeudi','Sortie','le jeudi']))
  const r=a.select({key:a.pool.key,ids:[7],edits:{7:{values:edit}}})[0]
  assert.equal(r.inverse,true)
  assert.equal(r.jour,'lundi')
  assert.equal(jourDeFevrier(r.date),'jeudi')
  const b=pratiqueAgenda(134,0)
  assert.ok(b.pool.check(['Je viens le jeudi.','jeudi 1er']))
  assert.ok(b.pool.check(['Je viens le jeudi.','lundi 1er']))
  assert.equal(b.pool.check(['Je viens le jeudi.','jeudi 4']),undefined)
})
test('A1.4.1 · une théorie, cinq ateliers, sélection, personnalisation et conservation des anciens tirages',()=>{
  assert.deepEqual(menu.map(i=>i.id),['theorie',...[131,132,133,134,135].map(id=>'grammaire-'+id)])
  const theory=render(generate(menu[0].options))
  assert.match(menu[0].label,/Lundi ou le lundi/)
  assert.match(theory,/jeudi 6/)
  for(const {options} of menu.slice(1)){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,max)
    assert.equal(pool.defaults.length,value)
    const rows=pratiqueAgenda(id,7).select()
    assert.equal(new Set(rows.map(r=>r.ref)).size,max,id)
    for(const quantity of [1,value,5,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.notEqual(a,b)
      assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
      assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
      if(id===132){
        assert.doesNotMatch(a,/fle-line|fle-blank/)
        assert.equal((b.match(/<u class="fd-key"/g)??[]).length,quantity)
      }
    }
    const values=pool.values[7].slice()
    values[0]+=' · Exemple personnalisé'
    assert.equal(pool.check(values),undefined)
    const changed=generate({...options,practice:{key:pool.key,ids:[7],edits:{7:{values}}}})
    assert.ok(render(changed).includes(values[0]),id)
  }
  for(const id of [4,6,7,8,11,16]){
    const f=generate({part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}})
    assert.equal(f.session.tasks[0].id,id)
    assert.doesNotMatch(render(f),/fm-agenda/)
    assert.notEqual(render(f,true),render(f))
  }
})
