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
exports.verifierParcours=(chapitre,parcours,blancs,illustrations)=>{
for(const [unit,notion,first,capacites] of parcours) {
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const page={exerciseType:activity.id,topic:activity.topic}
  const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
  const ids=capacites.map((_,i)=>first+i)
  const debut={'a1-l11':1121,'a1-l12':1141}[unit]
  const actifs=debut?Array.from({length:15},(_,i)=>debut+i):ids
  const face=options=>generateFle({...page,fleDossier:{...options,draw:33}},33).items[0].flePage.dossier
  function render(f,correction=false){
    const html=renderToStaticMarkup(createElement(Dossier,{face:f,lesson:activity.lesson,correction}))
    assert.doesNotMatch(html,/undefined|NaN|\[object Object\]|___|\.\.\./)
    if(!correction)assert.doesNotMatch(html,/class="fd-key/)
    return html
  }
  test('A1.'+chapitre+' · '+unit+' · ordre, théorie et archives',()=>{
    assert.deepEqual(menu.map(m=>m.id),['theorie',...actifs.map(id=>'grammaire-'+id)])
    assert.equal(menu[0].options.notion,notion)
    assert.ok(render(face(menu[0].options)).includes('data-notion="'+notion+'"'))
    for(const m of menu.slice(1))assert.equal(theoryFor(menu,m),menu[0])
    const dossier=dossierPages(page,activity.lesson,unit)
    assert.deepEqual(dossier.filter(p=>p.fleDossier.part==='theorie').map(p=>p.fleDossier.step.notion),[notion])
    const complet=dossierPages(page,activity.lesson,unit,{training:{subject:'grammaire'}})
    assert.deepEqual(complet.map(p=>p.fleDossier.step.session.tasks[0].id),actifs)
    for(const id of [4,6,7,8,11,16]){
      const f=face({part:'grammaire',grammarRevision:2,training:{subject:'grammaire',ids:[id]}})
      assert.equal(f.session.tasks[0].id,id)
      assert.doesNotMatch(render(f),/fgc-cahier/)
      assert.notEqual(render(f,true),render(f))
    }
  })
  test('A1.'+chapitre+' · '+unit+' · banques, modifications et pagination',()=>{
    // Lire aussi les anciens identifiants, même après remplacement du menu.
    for(const code of ids){
      const options={...menu[1].options,training:{subject:'grammaire',ids:[code]}}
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
        if(blancs[id])assert.equal(a.match(/class="fle-line"/g)?.length,blancs[id]*quantity,id)
        if(id===511||id===531)for(const html of [a,b]){
          const texte=html.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ')
          for(const repere of ['A','B'])assert.equal(texte.split(repere+'. ').length-1,quantity,id)
          assert.doesNotMatch(texte,/\b([AB])\. (?:Ticket )?\1 ●/)
        }
        if(illustrations[id])assert.equal(a.match(/<img /g)?.length,illustrations[id]*quantity,id)
        const {existsSync}=require('node:fs')
        for(const m of a.matchAll(/<img .*?src="([^"]+)"/g))assert.ok(existsSync(root+'/public'+m[1]),m[1])
      }
      const values=pool.values[1].slice()
      const changed=face({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const item=f=>render(f,true).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(item(changed),item(face(options)),id)
      assert.deepEqual(pratiqueModeleA1(unit,id,9,1,1).select()[0],pratiqueModeleA1(unit,id,9,2).select()[1])
    }
  })
}
}
