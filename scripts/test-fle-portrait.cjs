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
const { grammarRange } = get('grammaire/questions')
const unit='portrait'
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
test('A1.3.2 · deux pages de douze et dix portraits et QR dans le même ordre après mélange',()=>{
  const {vocabulary,plan}=get('dossier/parcours')
  const {lexiconOrder,ordered}=get('dossier/worksheet')
  const {audioGroup,audioSelection}=get('vocabulaire/groupe')
  const words=vocabulary(activity.lesson,unit)
  const options={part:'lexique',view:'lexique',draws:{'lexique-0':4,'lexique-1':13}}
  const pages=plan(activity.lesson,unit,options)
  assert.deepEqual(pages.map(step=>(render({...step,unit,options}).match(/<figure/g)??[]).length),[12,10])
  const order=lexiconOrder(words,options,unit)
  assert.deepEqual(order,[...ordered(words.slice(0,12),4),...ordered(words.slice(12),13)])
  assert.deepEqual(audioGroup(audioSelection(unit,order)).labels,order.filter(w=>w.audio).map(w=>w.word))
})
const {modeles,visage,planches,legendes}=get('grammaire/a1/album')
const {fiches}=get('grammaire/a1/accordsPortrait')
const {pratiquePortrait}=get('grammaire/a1/atelierPortrait')
test('A1.3.2 · un seul portrait avec les deux indices, taille et couleur stables, albums mixtes',()=>{
  assert.equal(new Set(modeles.map(m=>visage(m.fiche))).size,12)
  for(const m of modeles)assert.ok(existsSync(root+'/public'+visage(m.fiche)))
  for(const seed of [0,1,37,71,101,4765]) {
    for(const prod of [false,true]){
      const tirage=planches(seed,prod)
      assert.deepEqual(tirage,planches(seed,prod))
      assert.equal(new Set(tirage.map(t=>t.nom)).size,12)
      for(const {question,reponse,selection,nom} of tirage){
        assert.equal(new Set(selection).size,prod?4:3)
        const cible=selection.find(m=>m.fiche[0]===nom)
        const texte=prod?reponse:question
        assert.ok(texte.includes(cible.grand?'grand':'petit'))
        assert.ok(texte.includes(cible.fiche[2]))
        assert.equal(selection.filter(m=>m.grand===cible.grand).length,2)
        assert.equal(selection.filter(m=>m.fiche[2]===cible.fiche[2]).length,2)
        assert.equal(selection.filter(m=>m.grand===cible.grand && m.fiche[2]===cible.fiche[2]).length,1)
        if(!prod)assert.equal(selection['ABC'.indexOf(reponse)],cible)
      }
    }
    assert.equal(legendes(seed).length,20)
    for(const l of legendes(seed)) {
      for(const m of l.selection) {
        assert.ok(modeles.includes(m))
        assert.ok(m.fiche.includes(l.solution))
        assert.equal(l.indice,m.grand?'grand':'petit')
        assert.equal(l.reponse,l.indice+(m.fiche[1]==='m'?'':'e')+(l.selection.length===2?'s':''))
      }
    }
  }
})
test('A1.3.2 · accords de la personne, des cheveux et des yeux, une seule erreur par fiche de casting',()=>{
  for(const champ of ['depart','apres','a','est','fautive','juste'])assert.equal(new Set(fiches.map(x=>x[champ])).size,50,champ)
  assert.equal(new Set(fiches.map(x=>x.depart+' '+x.autre)).size,50)
  for(const r of fiches) {
    assert.equal(r.juste.split(' ').filter((t,i)=>t!==r.fautive.split(' ')[i]).length,1,r.nom)
    assert.ok(r.apres.endsWith('les '+r.detail+'.'))
    assert.match(r.apres,/^(Il|Elle) est .+ (Il|Elle) a les |^(Ils|Elles) sont .+ (Ils|Elles) ont les /)
  }
})
const {pratiquePhysique}=get('grammaire/a1/physique')
test('A1.3.2 · sujet avec être, nom avec avoir et deux portraits après le modèle',()=>{
  assert.deepEqual(menu.map(i=>i.id),['theorie',...[1401,1402,1403,1404,1405,1406,1407].map(id=>'grammaire-'+id)])
  const lesson=render(generate(menu[0].options))
  assert.match(lesson,/Avec être, je regarde le sujet/)
  assert.match(lesson,/Avec avoir, je regarde le nom/)
  assert.equal(lesson.match(/class="fg-forms"/g).length,2)
  const colors=/\b(?:blonds?|bruns?|roux|bleus?|verts?|noirs?|gris|blancs?|châtains?)\b/i
  assert.doesNotMatch(lesson,colors)
  for(const {options} of menu.slice(1)){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const face=generate(options)
    const pool=practicePool(activity.lesson,face)
    assert.equal(pool.values.length,max)
    assert.equal(pool.defaults.length,value)
    for(const quantity of [1,value,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.notEqual(a,b)
      assert.doesNotMatch(a+b,colors)
      const numbers=html=>html.match(/class="fle-num">\d+\./g)??[]
      assert.deepEqual(numbers(a),numbers(b))
      assert.equal(numbers(a).length,id===1407?quantity*4+3:quantity,id)
    }
    const values=pool.values[7].slice()
    values[0]='Texte personnalisé '+values[0]
    const changed=generate({...options,practice:{key:pool.key,ids:[7],edits:{7:{values}}}})
    assert.ok(render(changed).includes('Texte personnalisé'),id)
    if(id===1407){
      const first=render(face)
      assert.equal((first.match(/class="fo-information"/g)??[]).length,3)
      assert.equal((first.match(/data-model="true"/g)??[]).length,1)
      assert.match(first,/Elle est élégante\./)
      assert.doesNotMatch(render({...face,grammarBatch:{offset:1,length:1,total:2}}),/data-model/)
    }
  }
})
test('A1.3.2 · les tirages mêlent les genres et gardent le nom décrit après avoir',()=>{
  for(const seed of [0,1,2,7,17,97,44321]){
    const rows=id=>pratiquePhysique(id,seed).select()
    for(const r of rows(1401))assert.ok(r.question.includes(r.reponse))
    for(const r of rows(1402))assert.match(r.question,/ (est|sont) …/)
    for(const r of rows(1403)){
      assert.match(r.question,/ (a|ont) /)
      if(/cheveux|yeux/.test(r.question))assert.ok(r.reponse.endsWith('s'))
      if(/les jambes/.test(r.question))assert.match(r.reponse,/^(longues|courtes)$/)
    }
    for(const r of rows(1404)){
      assert.equal(new Set(r.choix).size,3)
      assert.ok(r.choix.includes(r.reponse))
    }
    for(const r of rows(1405)){
      assert.ok(r.reponse.startsWith(r.indice+' '))
      assert.equal(r.question.split(/ (?:a|ont) /)[1],r.reponse.split(/ (?:a|ont) /)[1])
    }
    for(const r of rows(1406))assert.notEqual(r.question,r.reponse)
    const cards=rows(1407)
    assert.equal(new Set(cards.map(r=>r.image)).size,10)
    for(const r of cards){
      assert.ok(existsSync(root+'/public'+r.image))
      assert.ok(r.phrases[0].includes(r.question))
      assert.match(r.phrases[1],/^(Elle|Il) est /)
      assert.match(r.phrases[2],/ a les cheveux \p{L}+s et les yeux (clairs|foncés)\./u)
    }
  }
})
test('A1.3.2 · les sept anciennes fiches restent accessibles dans les dossiers enregistrés',()=>{
  for(const id of [111,112,113,114,115,116,117]){
    const options={part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}}
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,max)
    assert.equal(pool.defaults.length,value)
    const rows=pratiquePortrait(id,7).select()
    if(id===113)for(const r of rows){
      const mots=r.reponse.split(' / ')
      assert.equal(mots.length,2)
      assert.equal(mots.filter(m=>['cheveux','yeux'].includes(m)).length,1)
      mots.forEach((mot,i)=>assert.ok(r.question.split('. ')[i].includes(mot)))
    }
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
