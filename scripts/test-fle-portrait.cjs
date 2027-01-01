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
test('A1.3.2 · une leçon, sept ateliers et leurs corrigés, choix manuel et conservation des fiches',()=>{
  assert.deepEqual(menu.map(i=>i.id),['theorie',...[111,112,113,114,115,116,117].map(id=>'grammaire-'+id)])
  assert.ok(render(generate(menu[0].options)).includes('modele-12.webp'))
  for(const {options} of menu.slice(1)){
    const id=options.training.ids[0]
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
