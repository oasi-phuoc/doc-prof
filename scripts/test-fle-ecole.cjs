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
  ['a1-l07','cours-planning',311,[50,50,50,50]],
]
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
  test('A1.9 · '+unit+' · théorie et consignes, séance complète et accès aux archives',()=>{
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
      assert.doesNotMatch(render(f),/fge-ecole/)
      assert.notEqual(render(f,true),render(f))
    }
  })
  test('A1.9 · '+unit+' · quantité, choix, modification et même corrigé',()=>{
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
        if(id===311)assert.equal(a.match(/☐/g).length,3*quantity)
        if(id===314)assert.equal(a.match(/class="fle-line"/g).length,2*quantity)
      }
      const values=pool.values[1].slice()
      const changed=face({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const item=f=>render(f).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(item(changed),item(face(options)),id)
    }
  })
}

test('A1.9 · questions du planning, heure ou durée et élision avec est-ce que',()=>{
  const {agendaCours,questionsAgenda,questionCours,pratiqueCours}=get('grammaire/a1/planningCours')
  assert.equal(new Set(agendaCours.map(c=>c.activite)).size,50)
  for(const {jour,heure,duree,guichet:[,r,mot]} of agendaCours){
    assert.match(jour,/^(lundi|mardi|mercredi|jeudi|vendredi|samedi)$/)
    assert.match(heure,/^\d+ h( \d\d)?$/)
    assert.match(duree,/^\d+ (min|h)( \d\d)?$/)
    assert.ok(questionsAgenda.includes(mot))
    assert.equal(/^À /.test(r),mot==='À quelle heure')
    assert.equal(/(lundi|mardi|mercredi|jeudi|vendredi|samedi)/i.test(r),mot==='Quel jour')
  }
  assert.equal(questionCours('Un entretien','Quel jour',true),'Quel jour est-ce qu’un entretien commence ?')
  assert.equal(questionCours('Le cours','Combien de temps',true),'Combien de temps est-ce que le cours dure ?')
  assert.ok(pratiqueCours(313,5).pool.check(['Le cours','Quand']))
  for(const draw of [0,2,37]){
    const vus=new Set()
    for(const id of [311,312,313,314]){
      const {pool,select}=pratiqueCours(id,draw)
      const liste=select().slice(0,pool.defaults.length)
      for(const {ref} of liste){
        assert.ok(!vus.has(ref))
        vus.add(ref)
      }
      if(id===311||id===313)assert.equal(new Set(liste.map(r=>r.texte.at(-1))).size,3)
    }
  }
})
