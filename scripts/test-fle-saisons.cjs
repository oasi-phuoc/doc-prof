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
const unit='saisons'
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
const {pratiqueSaisons,affiches,voeux}=get('grammaire/a1/atelierSaisons')
const {cycle,fetes,programmes}=get('grammaire/a1/programmesSaisons')
const {wordBank,vocabulary}=get('dossier/parcours')
const {describe}=get('entrainement/lexique')
const {phrases}=get('entrainement/textes')
const {audioSelection,audioGroup}=get('vocabulaire/groupe')
const {existsSync}=require('node:fs')

test('A1.4.3 · noms des saisons et des fêtes, images et pistes des cartes',()=>{
  const labels=['le printemps','l’été','l’automne','l’hiver','une saison','Noël','Pâques','le Nouvel An','le carnaval','la fête nationale suisse','Halloween','la Saint-Valentin']
  const premiers=vocabulary(activity.lesson,unit)
  const tous=wordBank(activity.lesson,unit)
  assert.deepEqual(premiers.map(w=>describe(w).label),labels)
  assert.deepEqual(tous.map(w=>describe(w).label),[...labels,'la Toussaint','la Pentecôte'])
  for(const liste of [premiers,tous]){
    const pistes=audioGroup(audioSelection(unit,liste))
    assert.deepEqual(pistes.labels,liste.map(w=>describe(w).label))
    assert.deepEqual(pistes.tracks.slice(-liste.length),liste.map(w=>w.audio))
    for(const w of liste){
      for(const src of [w.image,w.audio])assert.ok(src&&existsSync(root+'/public'+src),w.word)
      assert.doesNotMatch(phrases(describe(w)).join(' '),/désalpe|Saint-Nicolas|dans le livre|sur la photo/)
    }
  }
  assert.deepEqual(cycle.map(c=>c.quand),['au printemps','en été','en automne','en hiver'])
  assert.deepEqual(fetes.map(c=>c.quand),['à Noël','à Pâques','au Nouvel An','à la Saint-Valentin'])
  const theorie=render(generate(menu[0].options))
  assert.match(theorie,/fs-roue/)
  assert.match(theorie,/Halloween/)
  for(const c of [...cycle,...fetes])assert.ok(theorie.includes(c.quand))
})

test('A1.4.3 · 50 programmes, deux sens de déplacement et quatre cartes avec leur date',()=>{
  for(const k of ['action','autre'])assert.equal(new Set(programmes.map(r=>r[k])).size,50)
  for(const draw of [0,1,7,13,19,539]){
    assert.equal(new Set(affiches(draw)).size,4)
    assert.equal(new Set(voeux(draw)).size,4)
    const vus=new Set()
    for(const id of [151,152,153,154,155]){
      const {pool,select}=pratiqueSaisons(id,draw)
      assert.deepEqual(select(),pratiqueSaisons(id,draw).select())
      const rows=select()
      if(id===151)assert.equal(new Set(pool.defaults.map(i=>rows[i].reponse)).size,4)
      if(id===153)assert.equal(new Set(pool.defaults.map(i=>rows[i].suite==='le printemps')).size,2)
      if(id===154)assert.equal(new Set(rows.map(r=>r.reponse)).size,4)
      if(id!==154)for(const i of pool.defaults){
        assert.ok(!vus.has(rows[i].ref))
        vus.add(rows[i].ref)
      }
      for(const [i,r] of rows.entries()){
        assert.equal(pool.check(pool.values[i]),undefined,id+' · '+r.question)
        if(id===154){assert.equal(fetes[r.ref-1].quand,r.reponse);continue}
        const {action,depart,arrivee,autre,carte}=programmes[r.ref-1]
        const initial=action+' '+depart.quand+'.'
        assert.notEqual(depart.debut,arrivee.debut)
        if(id===151)assert.deepEqual([r.question,r.reponse],[action,depart.word])
        if(id===152)assert.deepEqual([r.question,r.reponse,r.suite],[action,depart.debut,depart.word])
        if(id===153)assert.deepEqual([r.question,r.reponse],[initial,action+' '+arrivee.quand+'.'])
        if(id===155)assert.deepEqual([r.reponse,r.solution],[initial,autre+' '+carte.quand+'.'])
      }
    }
  }
})

require('./check-fle-prepositions.cjs')(unit,1351)
test('A1.4.3 · personnalisation et accès aux anciennes séances illustrées',()=>{
  for(const id of [151,152,153,154,155]){
    const options={part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}}
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,max)
    assert.equal(pool.defaults.length,value)
    for(const quantity of [1,value,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.notEqual(a,b)
      assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
      assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
      assert.doesNotMatch(a,/Halloween|désalpe|Saint-Nicolas/)
      if(id===151 || id===154)assert.equal(a.match(/<img /g).length,4)
      if(id===154 && quantity===4)for(const c of fetes){
        assert.ok(b.includes(c.quand),c.quand)
        assert.ok(a.includes(c.date+' 2027'),c.date)
      }
    }
    const values=pool.values[1].slice()
    values[0]='Démonstration · '+values[0]
    if(id===153)values[1]='Démonstration · '+values[1]
    assert.equal(pool.check(values),undefined)
    const changed=generate({...options,practice:{key:pool.key,ids:[1],edits:{1:{values}}}})
    assert.ok(render(changed).includes(values[0]),id)
  }
  for(const id of [4,6,7,8,11,16]){
    const f=generate({part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}})
    assert.equal(f.session.tasks[0].id,id)
    assert.doesNotMatch(render(f),/fs-programme/)
    assert.notEqual(render(f,true),render(f))
  }
})
