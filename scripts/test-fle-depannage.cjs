const {test}=require('node:test')
const assert=require('node:assert/strict')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {existsSync}=require('node:fs')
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
const {appareils,usages,ordres,messages}=get('grammaire/a1/interventionsDomicile')
const {atelierDepannage,pouvoir,vient,classe}=get('grammaire/a1/atelierDepannage')
const parcours=[
  ['a1-l05','appareil-pouvoir',231],
  ['reparateurs','intervention-venir',241],
  ['pannes','probleme-prendre',251],
]
for(const [unit,notion,first] of parcours) {
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const page={exerciseType:activity.id,topic:activity.topic}
  const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
  const ids=[first,first+1,first+2,first+3]
  const face=options=>generateFle({...page,fleDossier:{...options,draw:27}},27).items[0].flePage.dossier
  function render(f,correction=false){
    const html=renderToStaticMarkup(createElement(Dossier,{face:f,lesson:activity.lesson,correction}))
    assert.doesNotMatch(html,/undefined|NaN/)
    if(!correction)assert.doesNotMatch(html,/class="fd-key/)
    return html
  }
  test('A1.7 · '+unit+' · théorie, séances et exercices archivés',()=>{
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
      assert.doesNotMatch(render(f),/fgd-depannage/)
      assert.notEqual(render(f,true),render(f))
    }
  })

  test('A1.7 · '+unit+' · quantités, modification et correction du même tirage',()=>{
    for(const {options} of menu.slice(1)){
      const id=options.training.ids[0]
      const {value,max}=grammarRange(unit,id)
      const pool=practicePool(activity.lesson,face(options))
      assert.equal(max,id===231?14:50)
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
        if(id===231)assert.equal(a.match(/<img /g).length,quantity)
        if(id===232)assert.equal(b.match(/fgd-rond/g).length,quantity)
        if(id===233)assert.equal(b.match(/class="fd-key">Je ne peux plus/g).length,quantity)
        if(id===234)assert.equal(b.match(/class="fd-key">Vous pouvez/g).length,quantity)
        if(id===243||id===251){
          assert.equal(a.match(/class="fa-relier"/g).length,quantity)
          assert.equal(b.match(/class="fd-key">[AB]<\/b>/g).length,quantity*2)
        }
        if(id===244)assert.doesNotMatch(b,/L’équipe[^<]+viennent/)
        if(id===253&&quantity===max)for(const form of ['Nous prenons','Vous prenez','Ils prennent','Elles prennent'])assert.ok(b.includes('class="fd-key">'+form+' '))
        if(id===254&&quantity===max)assert.equal(b.match(/class="fd-key">Oui, nous prenons/g).length,quantity)
      }
      const values=pool.values[1].slice()
      const changed=face({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const item=f=>render(f).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(item(changed),item(face(options)),id)
    }
    for(const draw of [2,19,25]){
      const vus=new Set()
      for(const id of ids.filter(x=>x!==231)){
        const {pool,select}=atelierDepannage(unit,id,draw)
        for(const r of select().slice(0,pool.defaults.length)){
          assert.equal(vus.has(r.ref),false)
          vus.add(r.ref)
        }
      }
    }
  })
}

test('A1.7 · situations et rôles distincts, même accord pour une équipe de deux',()=>{
  for(const app of appareils)assert.ok(app.image&&existsSync(root+'/public'+app.image))
  for(const [serie,cle] of [[usages,'action'],[usages,'panne'],[usages,'demande'],[ordres,'motif'],[ordres,'action'],[messages,'message'],[messages,'action']]){
    assert.equal(serie.length,50)
    assert.equal(new Set(serie.map(o=>o[cle])).size,50,cle)
  }
  assert.deepEqual(['Je','Tu','On','Nous','Vous','Ils'].map(pouvoir),['peux','peux','peut','pouvons','pouvez','peuvent'])
  assert.equal(vient('L’équipe de deux serruriers'),'vient')
  assert.equal(vient('Deux serrurières'),'viennent')
  assert.equal(ordres.filter(o=>vient(o.sujet)==='vient').length,25)
  assert.equal(new Set(messages.map(m=>classe(m.action))).size,3)
  assert.ok(atelierDepannage('reparateurs',243,4).pool.check(['Porte','Les techniciens','ouvrir','ouvrir']))
  assert.ok(atelierDepannage('pannes',253,4).pool.check(['Porte','une clé','Tu']))
})
