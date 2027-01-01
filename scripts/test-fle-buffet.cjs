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
const unit='buffet'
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
const {services}=get('grammaire/a1/repas')
const {pratiqueService,scenes}=get('grammaire/a1/atelierService')
const {theoryFor}=get('../components/generator/fle-selection')
const {dossierPages}=get('dossier/worksheet')
const {existsSync}=require('node:fs')

test('A1.5.3 · un seul cours, deux gestes et cinq ateliers du buffet',()=>{
  assert.deepEqual(menu.map(m=>m.id),['theorie',...[191,192,193,194,195].map(id=>'grammaire-'+id)])
  assert.match(render(generate(menu[0].options)),/partag<b>e<\/b>ons/)
  for(const m of menu.slice(1))assert.equal(theoryFor(menu,m),menu[0])
  const dossier=dossierPages(page,activity.lesson,unit)
  assert.deepEqual(dossier.filter(p=>p.fleDossier.part==='theorie').map(p=>p.fleDossier.step.notion),['buffet-present'])
  const complet=dossierPages(page,activity.lesson,unit,{training:{subject:'grammaire'}})
  assert.deepEqual(complet.map(p=>p.fleDossier.step.session.tasks[0].id),[191,192,193,194,195])
  for(const scene of scenes)assert.ok(scene.alt&&existsSync(root+'/public'+scene.image))
  for(const id of [4,6,7,8,11,16]){
    const f=generate({part:'grammaire',grammarRevision:2,training:{subject:'grammaire',ids:[id]}})
    assert.equal(f.session.tasks[0].id,id)
    assert.doesNotMatch(render(f),/fi-service/)
    assert.notEqual(render(f,true),render(f))
  }
})

test('A1.5.3 · cinquante buffets différents, rôles distincts et formes de partager',()=>{
  assert.equal(services.length,50)
  assert.equal(new Set(services.map(s=>s.plat)).size,50)
  for(const s of services){
    assert.equal(new Set([s.premier,s.second,s.absent]).size,3)
    assert.equal(new Set([s.plat,s.objet,s.autre]).size,3)
  }
  for(const draw of [0,92,12]){
    const vues=new Set()
    for(const id of [192,193,194,195]){
      const {pool,select}=pratiqueService(id,draw)
      for(const r of select().slice(0,pool.defaults.length)){
        assert.equal(vues.has(r.ref),false)
        vues.add(r.ref)
      }
      for(const r of select())assert.equal(pool.check(r.texte),undefined)
    }
  }
})

test('A1.5.3 · corrigés, édition et quantités du buffet',()=>{
  for(const {options} of menu.slice(1)){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,id===191?2:50)
    assert.equal(max,pool.values.length)
    assert.equal(pool.defaults.length,value)
    for(const quantity of [1,value,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.notEqual(a,b)
      assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
      assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
      assert.doesNotMatch(b,/partagons|partageez|Je apporte/)
      if(id===191)assert.equal(a.match(/<img /g).length,quantity)
      if(id===192&&quantity===50)assert.ok(b.includes('J’apporte')&&b.includes('Je partage'))
      if(id===193&&quantity===50)assert.ok(b.includes('Nous apportons')&&b.includes('Nous partageons'))
      if(id===194&&quantity===50)assert.ok(b.includes('apportent')&&b.includes('partagent'))
      if(id===195)assert.ok(b.includes('Tu apportes')&&b.includes('Nous partageons'))
    }
    const values=pool.values[1].slice()
    values[0]='Démonstration · '+values[0]
    assert.equal(pool.check(values),undefined)
    const changed=generate({...options,practice:{key:pool.key,ids:[1],edits:{1:{values}}}})
    assert.ok(render(changed).includes(values[0]),id)
  }
})
