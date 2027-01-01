const { test } = require('node:test')
const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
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
const { vues, dessin, supports } = get('grammaire/a1/lieux')
const { grammarRange } = get('grammaire/questions')
const unit='descriptionLieu'
const activity=fleTypes.find(t=>unitFor(t)===unit)
const page={exerciseType:activity.id,topic:activity.topic}
const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
function generate(options) {
  return generateFle({...page,fleDossier:{...options,draw:7}},7).items[0].flePage.dossier
}
function render(face,correction=false) {
  const html=renderToStaticMarkup(createElement(Dossier,{face,lesson:activity.lesson,correction}))
  assert.doesNotMatch(html,/undefined|NaN/)
  assert.doesNotMatch(html,/il est |elle est |ce sont /i)
  if(!correction)assert.doesNotMatch(html,/class="fd-key"/)
  return html
}

test('A1.3.1 · 50 scènes identifiables, un repère, un ou plusieurs objets et les images correspondantes',()=>{
  assert.equal(vues.length,50)
  assert.equal(new Set(vues.map(v=>JSON.stringify(v))).size,50)
  assert.equal(vues.filter(v=>v.cote==='droite').length,25)
  for(const v of vues) {
    assert.notEqual(v.cible,v.repere)
    for(const o of [v.cible,v.repere]) assert.ok(existsSync(root+'/public'+dessin(o)),o[0])
    const {designation,inventaire,groupe}=supports(v)
    assert.match(designation,/^C’est une? /)
    assert.match(inventaire,/^Il y a .+ à (gauche|droite) (du |de la |de l’)/)
    assert.ok(groupe.startsWith(['','un','deux ','trois '][v.nombre]),groupe)
  }
  assert.equal(supports(vues[0]).inventaire,'Il y a une banane à gauche de la pomme.')
})
test('A1.3.1 · une seule notion et six ateliers modifiables, quantités et corrigés synchronisés',()=>{
  assert.deepEqual(menu.map(i=>i.id),['theorie','grammaire-101','grammaire-102','grammaire-103','grammaire-104','grammaire-105','grammaire-106'])
  assert.equal((render(generate(menu[0].options)).match(/class="fl-vue"/g)??[]).length,2)
  const drawn=new Set()
  for(const {options} of menu.slice(1)) {
    const id=options.training.ids[0]
    const {value,min,max}=grammarRange(unit,id)
    assert.deepEqual([min,max],[1,50])
    const face=generate(options)
    const pool=practicePool(activity.lesson,face)
    assert.equal(pool.values.length,50)
    assert.equal(pool.defaults.length,value)
    for(const [,idx] of render(face).matchAll(/data-case="lieu\/\d+\/(\d+)"/g)){
      assert.ok(!drawn.has(idx),id+' '+idx)
      drawn.add(idx)
    }
    for(const quantity of [min,value,5,max]) {
      const f=generate({...options,training:{...options.training,quantity}})
      const series=correction=>render(f,correction).match(/data-case="[^"]+"/g)
      assert.equal(new Set(series(false)).size,quantity,id)
      assert.deepEqual(series(false),series(true))
    }
    const values=pool.values[17].slice()
    values[0]='Texte personnalisé'
    const changed=generate({...options,practice:{key:pool.key,ids:[17],edits:{17:{values}}}})
    assert.ok(render(changed).includes(values[0]),id)
  }
  assert.equal(drawn.size,18)
})
test('A1.3.1 · les fiches sauvegardées de la révision 3 conservent leurs six anciens exercices',()=>{
  for(const id of [4,6,7,8,11,16]){
    const face=generate({part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}})
    assert.equal(face.session.tasks[0].id,id)
    assert.doesNotMatch(render(face),/fl-lieux/)
    assert.notEqual(render(face,true).replace(/<[^>]*>/g,''),render(face).replace(/<[^>]*>/g,''),id)
  }
})
