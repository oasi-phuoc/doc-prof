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
test('A1.3.1 · deux activités du canari avant le texte et une seule notion en grammaire',()=>{
  const {items,complements}=fleMenu(activity,page)
  const vocab=items.filter(i=>i.category==='Vocabulaire')
  const pos=vocab.findIndex(i=>i.id==='vocabulaire-49')
  assert.deepEqual(vocab.slice(pos-2,pos+1).map(i=>i.label),['La bonne forme','Relier les deux parties','Le texte à compléter'])
  assert.ok(![...items,...complements].some(i=>i.id==='vocabulaire-29'||i.id==='grammaire-11'))
  assert.deepEqual(menu.map(i=>i.id),['theorie',...Array.from({length:10},(_,i)=>'grammaire-'+(101+i))])
  for(const correction of [false,true]){
    const html=render(generate(menu[0].options),correction)
    const intro=html.split('data-notion="nommer-ou-decrire">')[1].split('<section')[0]
    assert.ok(intro.startsWith('<p>Je dis <b>c’est</b> pour donner un nom. Je dis <b>il y a</b> pour dire ce que je vois dans un lieu.</p><div class="fl-double">'))
    assert.equal((html.match(/pour donner un nom/g)??[]).length,1)
    assert.equal((intro.match(/class="fl-vue"/g)??[]).length,2)
    const {designation,inventaire}=supports(vues[0])
    const captions=[...intro.matchAll(/<p>(.*?)<\/p>/g)].slice(1).map(m=>m[1].replace(/<[^>]+>/g,''))
    assert.deepEqual(captions,[designation,inventaire])
    assert.doesNotMatch(intro,/\?/)
  }
  for(const item of vocab.slice(pos-2,pos)){
    const face=generate(item.options)
    const bank=practicePool(activity.lesson,face)
    const choix=item.id==='vocabulaire-52'
    assert.equal(bank.minimum,choix?1:2)
    assert.equal(bank.defaults.length,choix?6:7)
    assert.equal(bank.values.length,choix?15:14)
    const student=render(face),key=render(face,true)
    assert.equal((student.match(/<img /g)??[]).length,bank.defaults.length)
    assert.notEqual(student,key)
    if(choix) {
      for(const [,answer,...words] of bank.values) {
        assert.equal(new Set(words).size,3)
        assert.ok(words.includes(answer))
      }
      assert.equal((key.match(/<u>/g)??[]).length,6)
    } else assert.equal((key.match(/<line /g)??[]).length,7)
  }
})
test('A1.3.1 · les six scènes de G7.1 suivent le tirage et les modifications des questions',()=>{
  const {pratiqueScene}=get('grammaire/a1/objetsScene')
  const images=new Set()
  for(let draw=0;draw<6;draw++){
    const seen=new Set()
    for(const id of [107,108,109,110]){
      const {image,pool}=pratiqueScene(id,draw)
      assert.ok(existsSync(root+'/public'+image))
      images.add(image)
      seen.add(image)
      const {max,value}=grammarRange(unit,id)
      assert.equal(pool.values.length,max)
      assert.equal(pool.defaults.length,value)
      if(id===107)assert.equal(pool.values.slice(0,value).filter(r=>r[1]==='Vrai').length,3)
      for(const [prompt,answer,solution] of pool.values){
        if(id===107){
          assert.match(prompt,/^Il y a /)
          assert.equal(prompt===solution,answer==='Vrai')
        }else assert.match(answer,id===108?/^C’est /:/il y a /i)
      }
    }
    assert.equal(seen.size,4)
  }
  assert.equal(images.size,6)
  for(const item of menu.slice(-4)){
    const face=generate(item.options)
    const bank=practicePool(activity.lesson,face)
    const student=render(face),key=render(face,true)
    assert.notEqual(student,key)
    assert.equal((student.match(/class="fl-ligne"/g)??[]).length,bank.defaults.length)
    assert.equal(student.match(/<img [^>]+>/)[0],key.match(/<img [^>]+>/)[0])
    const values=bank.values[1].slice()
    values[0]='Question personnalisée'
    const changed=generate({...item.options,practice:{key:bank.key,ids:[1],edits:{1:{values}}}})
    assert.match(render(changed),/Question personnalisée/)
    const suite=render({...face,grammarBatch:{offset:2,length:2,total:bank.defaults.length}})
    assert.equal((suite.match(/class="fl-ligne"/g)??[]).length,2)
    assert.match(suite,/description-[1-6].webp/)
  }
})
test('A1.3.1 · les anciennes fiches de prépositions restent lisibles',()=>{
  for(let id=1301;id<=1310;id++){
    const face=generate({part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}})
    assert.equal(face.session.tasks[0].id,id)
    const html=correction=>renderToStaticMarkup(createElement(Dossier,{face,lesson:activity.lesson,correction}))
    assert.notEqual(html(false),html(true))
  }
})
test('A1.3.1 · les six ateliers sur objets conservent les tirages et modifications enregistrés',()=>{
  assert.equal((render(generate(menu[0].options)).match(/class="fl-vue"/g)??[]).length,2)
  const drawn=new Set()
  for(const id of [101,102,103,104,105,106]) {
    const options={part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}}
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
