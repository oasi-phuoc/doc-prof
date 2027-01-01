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
const unit='a1-l03'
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
const {cartons}=get('grammaire/a1/cartons')
const {pratiqueCartons,courtes}=get('grammaire/a1/atelierCartons')
const {theoryFor}=get('../components/generator/fle-selection')
const {dossierPages}=get('dossier/worksheet')
const ateliers=menu.filter(m=>m.options?.training)

test('A1.5.1 · chaque exercice retrouve la bonne théorie, les anciennes séances se rouvrent',()=>{
  assert.deepEqual(menu.map(m=>m.id),['theorie','grammaire-171','grammaire-172','theorie-inviter-repondre',
    'grammaire-173','grammaire-174','grammaire-175','grammaire-176'])
  assert.match(render(generate(menu[0].options)),/Sami/)
  assert.match(render(generate(menu[3].options)),/veux/)
  for(const m of ateliers)assert.equal(theoryFor(menu,m),m.options.training.ids[0]<173?menu[0]:menu[3])
  const dossier=dossierPages(page,activity.lesson,unit)
  assert.deepEqual(dossier.filter(p=>p.fleDossier.part==='theorie').map(p=>p.fleDossier.step.notion),
    ['inviter-qui','inviter-repondre'])
  const complet=dossierPages(page,activity.lesson,unit,{training:{subject:'grammaire'}})
  assert.deepEqual(complet.map(p=>p.fleDossier.step.session.tasks[0].id),[171,172,173,174,175,176])
  const ancienne=generate({part:'theorie',grammarRevision:2})
  assert.equal(ancienne.notion,undefined)
  for(const id of [4,6,7,8,11,16]){
    const f=generate({part:'grammaire',grammarRevision:2,training:{subject:'grammaire',ids:[id]}})
    assert.equal(f.session.tasks[0].id,id)
    assert.doesNotMatch(render(f),/fi-invitations/)
    assert.notEqual(render(f,true),render(f))
  }
})

test('A1.5.1 · cinquante occasions, deux horaires comparables et deux autres jours libres',()=>{
  assert.equal(new Set(cartons.map(c=>c.occasion)).size,50)
  for (const c of cartons) {
    assert.notEqual(c.auteur,c.destinataire)
    assert.equal(new Set([c.jour,c.autre,c.encore]).size,3)
    assert.ok(c.h>=9&&c.h<=20)
  }
  for(const draw of [1,20,482]){
    const vues=new Set()
    for(const {options} of ateliers){
      const id=options.training.ids[0]
      const {pool,select}=pratiqueCartons(id,draw)
      for(const r of select().slice(0,pool.defaults.length)){
        assert.equal(vues.has(r.ref),false)
        vues.add(r.ref)
      }
      for (const r of select()) {
        const [a,b,c,d]=r.texte
        const source=cartons[r.ref-1]
        assert.equal(pool.check(r.texte),undefined)
        if(id===171)assert.ok(a!==b&&c!==d)
        if(id===173||id===174){
          assert.ok(a.includes('à '+source.h+' h'))
          assert.ok(b.includes('de '+(source.h-1)+' h à '+(source.h+2)+' h'))
          assert.equal(c,courtes[Number(b.includes('travaille'))])
        }
        if(id===176)assert.ok(a.includes(b)&&b!==c&&b!==d&&c!==d)
      }
    }
  }
})

test('A1.5.1 · sélection, modification, quantité et corrigé des six ateliers',()=>{
  for(const {options} of ateliers){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,50)
    assert.equal(max,50)
    assert.equal(pool.defaults.length,value)
    for(const quantity of [1,value,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.notEqual(a,b)
      assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
      assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
      if(id===172)assert.equal(a.match(/Quelle occasion \?/g).length,1)
      if(id===175)assert.ok(b.includes('Tu veux venir')&&b.includes('Vous voulez venir'))
      if(id===176)assert.ok(b.includes('Merci ! Je ne peux pas venir')&&b.includes('Ou « On se voit'))
    }
    const values=pool.values[1].slice()
    values[0]='Démonstration · '+values[0]
    assert.equal(pool.check(values),undefined)
    const changed=generate({...options,practice:{key:pool.key,ids:[1],edits:{1:{values}}}})
    assert.ok(render(changed).includes(values[0]),id)
  }
})
