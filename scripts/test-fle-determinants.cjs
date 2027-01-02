const {test}=require('node:test')
const assert=require('node:assert/strict')
const {existsSync}=require('node:fs')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=path=>load(root+'/src/'+path)
const {ateliersDeterminants}=get('fle/grammaire/a1/determinants/index')
const {pratique}=get('fle/grammaire/a1/determinants/modele')
const {fleTypes}=get('fle/catalog')
const {unitFor}=get('fle/dossier/parcours')
const {Dossier}=get('fle/dossier/Dossier')
const {practicePool}=get('fle/comprehension/practice-pool')
const {defaultPage}=get('math/catalog')
const {buildWorksheets}=get('math/generate')
const {selectionFor,selectedFlePages}=get('components/generator/fle-selection')

for(const [unit,ateliers] of Object.entries(ateliersDeterminants)){
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const page={...defaultPage('fle-a1'),topic:activity.topic,exerciseType:activity.id}
  const menu=selectionFor('fle-a1',page)
  const items=menu.items.filter(i=>i.options?.part==='grammaire')
  const pages=selectedFlePages('fle-a1',page,items,()=>({}))
  const sheets=buildWorksheets(pages,37)
  const faces=sheets.flatMap(sheet=>sheet.blocks.map(b=>b.items[0].flePage.dossier))
  test(unit+' · quinze exercices et deux transformations sur une même feuille',()=>{
    assert.equal(items.length,15)
    assert.equal(menu.complements.filter(i=>i.options?.part==='grammaire').length,0)
    assert.equal(pages.length,14)
    assert.equal(sheets[5].blocks.length,2)
    assert.deepEqual(faces.map(f=>f.session.tasks[0].id),Object.keys(ateliers).map(Number))
    assert.deepEqual(faces.slice(5,7).map(f=>f.grammarBatch.total),[5,5])
  })
  for(const face of faces){
    const id=face.session.tasks[0].id
    const atelier=ateliers[id]
    test(unit+' · '+atelier.etape[0]+' · sélection, correction et tirage',()=>{
      const pool=practicePool(activity.lesson,face)
      const {type,etape:[,,n,max]}=atelier
      assert.equal(pool.defaults.length,n)
      assert.equal(pool.values.length,max)
      assert.equal(new Set(pool.values.map(JSON.stringify)).size,max)
      if(!['relier','genre','classer','tableau'].includes(type))assert.ok(max>=50)
      for(const ligne of pool.values){
        assert.equal(ligne.length,pool.fields.length)
        assert.equal(pool.check(ligne),undefined,ligne.join(' / '))
        pool.fields.forEach((f,i)=>{if(f.choices)assert.ok(f.choices.includes(ligne[i]),ligne[i])})
      }
      const render=(f,correction)=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:f,correction}))
      const a=render(face,false),b=render(face,true)
      assert.notEqual(a,b)
      assert.doesNotMatch(a+b,/undefined|NaN|\[object Object\]/)
      assert.equal(render(JSON.parse(JSON.stringify(face)),false),a)
      assert.notEqual(render({...face,options:{...face.options,draw:777}},false),a)
      if(type==='relier')assert.equal(new Set(pool.values.map(v=>v[0])).size,4)
      if(type==='images'){
        assert.equal(new Set([...a.matchAll(/<img .*?src="([^"]+)"/g)].map(m=>m[1])).size,6)
        for(const mot of atelier.lecon.mots)assert.ok(existsSync(root+'/public'+mot.image),mot.image)
      }
      if(type==='choix')assert.equal((a.match(/fd-verb-choices/g)??[]).length,n)
      if(type==='genre')assert.equal((a.match(/<td/g)??[]).length,6*n)
      if(type==='ordre')assert.equal((a.match(/phrase-order-block/g)??[]).length,7)
      const edition=pool.values[1].slice()
      const champ=pool.fields.findIndex(f=>typeof f==='string')
      edition[champ]='Test '+edition[champ]
      const practice={key:pool.key,ids:[0],edits:{0:{values:edition}}}
      const selection=pratique(atelier,unit,id,face.options.draw,n,face.options.grammarOffset).select(practice)
      assert.deepEqual(selection[0],edition)
      const modifie={...face,options:{...face.options,practice},grammarBatch:{offset:0,length:1,total:1}}
      assert.match(render(modifie,true),/Test /)
    })
  }
}
test('Démonstratifs · élision, nombre et noms composés',()=>{
  const lecon=ateliersDeterminants.accessoires[1101].lecon
  for(const [s,p] of [['cet anneau','ces anneaux'],['ce chapeau','ces chapeaux'],['ce sac à main','ces sacs à main'],['cette valisette','ces valisettes']]){
    assert.ok(lecon.transformations.some(([a,b])=>a===s&&b===p))
  }
})
