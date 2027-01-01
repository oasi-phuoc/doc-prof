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
const parcours=[
  ['tempsJournee','jour-etapes',361],
  ['rituels','jour-pronoms',371],
  ['a1-l08','jour-apostrophe',381],
  ['troisRepas','jour-repas',391],
  ['quotidien','jour-frequence',401],
].map(row=>[...row,[50,50,50,50]])
for(const [unit,notion,first,capacites] of parcours) {
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const page={exerciseType:activity.id,topic:activity.topic}
  const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
  const ids=capacites.map((_,i)=>first+i)
  const face=options=>generateFle({...page,fleDossier:{...options,draw:33}},33).items[0].flePage.dossier
  function render(f,correction=false){
    const html=renderToStaticMarkup(createElement(Dossier,{face:f,lesson:activity.lesson,correction}))
    assert.doesNotMatch(html,/undefined|NaN|la entrée| !\.|\.\./)
    if(!correction)assert.doesNotMatch(html,/class="fd-key/)
    return html
  }
  test('A1.10 · '+unit+' · théorie et consignes, séance complète et accès aux archives',()=>{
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
      assert.doesNotMatch(render(f),/fjo-journee/)
      assert.notEqual(render(f,true),render(f))
    }
  })
  test('A1.10 · '+unit+' · quantité, choix, modification et même corrigé',()=>{
    for(const {options} of menu.slice(1)){
      const id=options.training.ids[0]
      const {value,max}=grammarRange(unit,id)
      const pool=practicePool(activity.lesson,face(options))
      assert.equal(max,capacites[id-first])
      assert.equal(max,pool.values.length)
      assert.equal(pool.defaults.length,value)
      for(const [i,v] of pool.values.entries()){
        assert.equal(pool.check(v),undefined,id+' '+v.join(' / '))
        assert.ok(pool.preview(v,i))
      }
      for(const quantity of [1,value,max]){
        const f=face({...options,training:{...options.training,quantity}})
        const a=render(f),b=render(f,true)
        assert.notEqual(a,b)
        assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
        assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
        if([364,374,384,394,404].includes(id))assert.equal(a.match(/class="fle-line"/g).length,2*quantity)
        if([362,364].includes(id))assert.equal(a.match(/<img /g).length,3*quantity)
      }
      const values=pool.values[1].slice()
      const changed=face({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const item=f=>render(f).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(item(changed),item(face(options)),id)
    }
  })
}

test('A1.10 · cinquante situations par banque, visuels disponibles et horaires dans l’ordre',()=>{
  const {existsSync}=require('node:fs')
  const {pratiqueJournee}=get('grammaire/a1/programmeJournee')
  const {actionsJour}=get('grammaire/a1/etapesJour')
  const {gestes,toiletteJour,repereGeste}=get('grammaire/a1/gestesJour')
  const sources=[...Object.values(actionsJour),...Object.values(toiletteJour)].map(x=>x[2])
  for(const path of [...sources,...Object.keys(gestes).map(repereGeste)])assert.ok(existsSync(root+'/public'+path),path)
  for(const [unit,,first] of parcours){
    for(let id=first;id<first+4;id++){
      const {pool}=pratiqueJournee(unit,id,33)
      assert.equal(new Set(pool.values.map(v=>v.join('/'))).size,50,id)
      const changed=pool.values[0].slice()
      changed[0]=''
      assert.ok(pool.check(changed))
      if(id===361||id===391){
        changed[0]='23 h'
        assert.ok(pool.check(changed))
      }
    }
  }
})

test('A1.10 · élision, marques de personne, repas en Suisse et zéro activité',()=>{
  const {conjuguerToilette,formeGeste}=get('grammaire/a1/gestesJour')
  const {phraseFrequence}=get('grammaire/a1/frequenceJour')
  const {marqueMoment,verbesRepas}=get('grammaire/a1/repasJour')
  assert.deepEqual(conjuguerToilette('Je','habiller'),['m’','habille'])
  assert.deepEqual(conjuguerToilette('Elles','essuyer'),['s’','essuient'])
  assert.deepEqual(conjuguerToilette('Tu','laver'),['te','laves'])
  assert.deepEqual(formeGeste('lever','Nous'),['nous','levons'])
  assert.deepEqual(formeGeste('détendre','Il'),['se','détend'])
  assert.deepEqual(formeGeste('changer','Nous'),['nous','changeons'])
  assert.deepEqual(formeGeste('coucher','Léo et Ali'),['se','couchent'])
  assert.deepEqual(['matin','midi','19 h'].map(marqueMoment),['le','à','à'])
  assert.deepEqual(verbesRepas,['déjeune','dîne','soupe'])
  assert.equal(phraseFrequence('Elle','fait','du vélo','jamais'),'Elle ne fait jamais de vélo')
  assert.equal(phraseFrequence('Nora','écrit','une lettre','jamais'),'Nora n’écrit jamais de lettre')
})

test('A1.10 · deux fréquences contrastées, un seul jour type et un agenda du jour',()=>{
  const {controleJournee,pratiqueJournee}=get('grammaire/a1/programmeJournee')
  assert.ok(controleJournee(402,['lecture','1','vélo','2']))
  assert.ok(controleJournee(404,['Paul','fait','du sport','5','5']))
  assert.ok(controleJournee(363,['je lis','je lis']))
  for(const draw of [0,12,18,142]){
    const cas=pratiqueJournee('quotidien',402,draw).pool.values
    for(const [a,n,b,m] of cas){
      assert.notEqual(a,b)
      assert.notEqual(+n<3,+m<3)
    }
  }
})
