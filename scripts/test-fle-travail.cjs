const {test}=require('node:test')
const assert=require('node:assert/strict')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=file=>load(root+'/src/fle/'+file)
const {unitFor}=get('dossier/parcours')
const {fleMenu}=get('activity-menu')
const {fleTypes}=get('catalog')
const {generateFle}=get('generate')
const {Dossier}=get('dossier/Dossier')
const {practicePool}=get('comprehension/practice-pool')
const {grammarRange}=get('grammaire/questions')
const {theoryFor}=get('../components/generator/fle-selection')
const {dossierPages}=get('dossier/worksheet')
const {parcoursCahier,pratiqueModeleA1}=get('grammaire/a1/cahier')
const parcours=[
  ['outilsBureau','poste-besoin',411,[15,50,50,50]],
  ['a1-l09','equipe-qualites',421,[50,32,50,50]],
  ['entreprise','entreprise-projets',431,[50,50,50,50]],
]
for(const [unit,notion,first,capacites] of parcours) {
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const page={exerciseType:activity.id,topic:activity.topic}
  const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
  const ids=capacites.map((_,i)=>first+i)
  const face=options=>generateFle({...page,fleDossier:{...options,draw:33}},33).items[0].flePage.dossier
  function render(f,correction=false){
    const html=renderToStaticMarkup(createElement(Dossier,{face:f,lesson:activity.lesson,correction}))
    assert.doesNotMatch(html,/undefined|NaN|\[object Object\]|___|\.\.\./)
    if(!correction)assert.doesNotMatch(html,/class="fd-key/)
    return html
  }
  test('A1.11 · '+unit+' · ordre, théorie et archives',()=>{
    assert.deepEqual(menu.map(m=>m.id),['theorie',...ids.map(id=>'grammaire-'+id)])
    assert.equal(menu[0].options.notion,notion)
    assert.ok(render(face(menu[0].options)).includes('data-notion="'+notion+'"'))
    for(const m of menu.slice(1))assert.equal(theoryFor(menu,m),menu[0])
    const dossier=dossierPages(page,activity.lesson,unit)
    assert.deepEqual(dossier.filter(p=>p.fleDossier.part==='theorie').map(p=>p.fleDossier.step.notion),[notion])
    const complet=dossierPages(page,activity.lesson,unit,{training:{subject:'grammaire'}})
    assert.deepEqual(complet.map(p=>p.fleDossier.step.session.tasks[0].id),ids)
    for(const id of [4,6,7,8,11,16]){
      const f=face({part:'grammaire',grammarRevision:2,training:{subject:'grammaire',ids:[id]}})
      assert.equal(f.session.tasks[0].id,id)
      assert.doesNotMatch(render(f),/fgc-cahier/)
      assert.notEqual(render(f,true),render(f))
    }
  })
  test('A1.11 · '+unit+' · banques, modifications et pagination',()=>{
    for(const {options} of menu.slice(1)){
      const id=options.training.ids[0]
      const {value,max}=grammarRange(unit,id)
      const pool=practicePool(activity.lesson,face(options))
      assert.equal(max,capacites[id-first])
      assert.equal(max,pool.values.length)
      assert.equal(pool.defaults.length,value)
      assert.equal(new Set(pool.values.map(v=>JSON.stringify(v))).size,max)
      for(const [i,v] of pool.values.entries()){
        assert.equal(pool.check(v),undefined,id+' '+v.join(' / '))
        assert.ok(pool.preview(v,i))
      }
      assert.ok(pool.check(['']))
      for(const quantity of [1,value,max]){
        const f=face({...options,training:{...options.training,quantity}})
        const a=render(f),b=render(f,true)
        assert.notEqual(a,b)
        assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
        assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
        assert.ok(b.includes(parcoursCahier[unit][id][4]))
        if(id===411)assert.equal(a.match(/<img /g)?.length,5*quantity,id)
        if(id===413)assert.equal(a.match(/<img /g)?.length,6*quantity,id)
        if(id===414||id===434)assert.equal(a.match(/class="fle-line"/g)?.length,2*quantity,id)
      }
      const values=pool.values[1].slice()
      const changed=face({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const item=f=>render(f,true).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(item(changed),item(face(options)),id)
      assert.deepEqual(pratiqueModeleA1(unit,id,9,1,1).select()[0],pratiqueModeleA1(unit,id,9,2).select()[1])
    }
  })
}

test('A1.11 · objet à fournir, genre et nombre des lots',()=>{
  const {existsSync}=require('node:fs')
  const {fourniture,etiquette,materiel}=get('grammaire/a1/travail/fournitures')
  for(const objet of materiel)assert.ok(existsSync(root+'/public'+fourniture(objet).image),objet)
  assert.equal(fourniture('papier').demande,'de')
  assert.equal(fourniture('écran').demande,'d’un')
  assert.equal(fourniture('souris').demande,'d’une')
  assert.deepEqual(etiquette('clé USB',1),['Une clé USB','neuve'])
  assert.deepEqual(etiquette('souris',2),['Deux souris','neuves'])
  assert.deepEqual(etiquette('ordinateur portable',3),['Trois ordinateurs portables','neufs'])
  const demandes=pratiqueModeleA1('outilsBureau',412,33).pool
  assert.equal(new Set(demandes.values.map(v=>[...v].sort().join('/'))).size,50)
  assert.ok(demandes.check(['clavier','clavier']))
})

test('A1.11 · une équipe ou des collègues, projet et trajet',()=>{
  const {accordGroupe,qualite}=get('grammaire/a1/travail/equipe')
  const {aller}=get('grammaire/a1/travail/projets')
  assert.deepEqual(accordGroupe('L’équipe','sérieux'),['est','sérieuse'])
  assert.deepEqual(accordGroupe('Les collègues','sérieux'),['sont','sérieux'])
  assert.equal(qualite('travailleur',true,true),'travailleuses')
  assert.equal(qualite('ponctuel',true,true),'ponctuelles')
  assert.deepEqual(['Je','Tu','Lina','Nous','Vous','Les stagiaires'].map(aller),['vais','vas','va','allons','allez','vont'])
  const horaires=pratiqueModeleA1('entreprise',434,33).pool
  assert.ok(horaires.check(['9 h','signer le contrat','8 h','participer à la réunion']))
})
