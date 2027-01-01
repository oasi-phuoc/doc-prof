const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=p=>load(root+'/src/'+p)
const {Dossier}=get('fle/dossier/Dossier')
const {fleTypes}=get('fle/catalog')
const {stepTitle,unitFor}=get('fle/dossier/parcours')
const {defaultPage}=get('math/catalog')
const {buildWorksheets}=get('math/generate')
const {selectionFor,selectedFlePages,fleExerciseChoices,theoryFor}=get('components/generator/fle-selection')
const {practicePool,withPractice}=get('fle/comprehension/practice-pool')
const {rencontres}=get('fle/grammaire/a1/rencontres/modeles')
const document=fs.readFileSync(root+'/docs/grammaire/refonte-a1-b1/parcours/a1-01-02.md','utf8')
const titres=Array.from(document.matchAll(/^\| \*\*\d+\. ([^\n]+?)\*\*<br>/gm),m=>m[1])
assert.equal(titres.length,70)
const domain='fle-a1'
const saved=pages=>JSON.parse(JSON.stringify(pages))
const faces=pages=>buildWorksheets(saved(pages),37).map(sheet=>sheet.items[0].flePage.dossier)
for(const [unit,first,last,n] of [
  ['salutations',1,9,2],['identite',10,15,1],['nationalites',16,23,3],['metiers',24,30,2],
  ['a1-l02',31,51,1],['etatCivil',52,60,1],['parente',61,70,1],
]){
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const lesson=activity.lesson
  const block={...defaultPage(domain),topic:activity.topic,exerciseType:activity.id}
  const menu=selectionFor(domain,block)
  const {items,initial}=fleExerciseChoices(menu)
  const grammar=items.filter(i=>i.category==='Grammaire')
  const exercises=grammar.filter(i=>i.options?.part==='grammaire')
  const generate=picks=>selectedFlePages(domain,block,picks,()=>({}))
  const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson,face,correction}))
  test(unit+' · progression conforme au cahier, choix cumulés et ordre de sélection',()=>{
    assert.deepEqual(exercises.map(i=>i.label),titres.slice(first-1,last))
    assert.equal(grammar.length,exercises.length+n)
    for(const exercise of exercises){
      assert.ok(initial.has(exercise.id),exercise.id)
      assert.equal(theoryFor(items,exercise)?.section,exercise.section,exercise.id)
    }
    for(const picks of [grammar,[...grammar].reverse()]){
      const pages=generate(picks)
      assert.deepEqual(saved(pages).map(p=>selectionFor(domain,p).current.id),picks.map(i=>i.id))
      const list=faces(pages)
      assert.deepEqual(list.filter(f=>f.part==='grammaire').map(f=>f.session?.tasks[0]?.id??f.options.possessive),
        picks.filter(i=>i.options.part==='grammaire').map(i=>i.options.training?.ids[0]??i.options.possessive))
      for(const face of list.filter(f=>f.part==='theorie')){
        assert.ok(stepTitle(face))
        assert.equal(render(face,true),render(face))
      }
    }
  })
  for(const {id,options} of exercises)test(unit+' · '+id+' · lecture, quantité, corrigé et modification',()=>{
    const [page]=generate([{id}])
    const [face]=faces([page])
    const code=face.session?.tasks[0].id
    const modele=rencontres[unit]?.[code]
    const student=render(face),answer=render(face,true)
    assert.ok(student!==answer)
    assert.doesNotMatch(student+answer,/undefined|NaN|\[object Object\]/)
    for (const [,src] of student.matchAll(/<img[^>]+src="([^"]+)"/g))
      assert.ok(fs.existsSync(root+'/public'+src),src)
    if(options.possessive==='texte')return
    const pool=practicePool(lesson,face)
    assert.ok(pool,id)
    const qty=pool.defaults.length
    assert.ok(qty>0)
    if(!modele)return
    assert.equal(qty,modele[2])
    assert.equal(pool.values.length,modele[3])
    assert.equal((student.match(/data-case=/g)??[]).length,qty)
    for(const v of pool.values){
      assert.equal(v.length,pool.fields.length)
      assert.ok(v.every(s=>typeof s==='string'&&s.trim()),JSON.stringify(v))
      assert.ok(!pool.check?.(v),JSON.stringify(v))
    }
    const ids=[pool.values.length-1,0]
    const options2=withPractice(page.fleDossier,face,{key:pool.key,ids})
    const chosen=faces([{...page,fleDossier:options2}])[0]
    const student2=render(chosen)
    const order=s=>Array.from(s.matchAll(/data-case="([^"]+)"/g),m=>m[1])
    assert.equal(order(student2).length,2)
    assert.equal(order(student2)[1],order(student)[0])
    assert.deepEqual(order(student2),order(render(chosen,true)))
    const values=[...pool.values[ids[0]]]
    const marker='Test de relecture'
    if([1004,1013,1011,1066].includes(code))return
    values[0]=marker+' · '+values[0]
    const edited=withPractice(options2,chosen,{key:pool.key,ids,edits:{[ids[0]]:{values}}})
    const modified=faces([{...page,fleDossier:edited}])[0]
    assert.ok(render(modified).includes(marker))
    assert.ok(render(modified,true).includes(marker))
  })
}

test('Une sélection enregistrée mêlant deux anciens formats et un exercice actuel conserve son ordre et ses corrections',()=>{
  const anchor=fleTypes.find(t=>unitFor(t)==='identite')
  const block={...defaultPage(domain),topic:anchor.topic,exerciseType:anchor.id}
  const picks=['grammaire-1','grammaire-1015','grammaire-3'].map(id=>({id,quantity:3}))
  const pages=selectedFlePages(domain,block,picks,()=>({}))
  assert.deepEqual(pages.map(page=>page.fleDossier.training.ids[0]),[1,1015,3])
  const [face]=faces(pages)
  const pool=practicePool(anchor.lesson,face)
  const ids=[pool.values.length-1,1,0]
  const values=['Comment vous appelez-vous ?','Je m’appelle Fanny.']
  const d=withPractice(pages[0].fleDossier,face,{key:pool.key,ids,edits:{[ids[0]]:{values}}})
  const page=saved({...pages[0],fleDossier:d})
  const current=selectionFor(domain,page)
  assert.equal(current.current.id,'grammaire-1')
  assert.deepEqual(current.current.options,page.fleDossier)
  assert.ok(!fleExerciseChoices(current).items.some(item=>item.id==='grammaire-1'))
  const [personnalisee]=faces([page])
  const html=correction=>renderToStaticMarkup(createElement(Dossier,{lesson:anchor.lesson,face:personnalisee,correction}))
  assert.match(html(false),/Comment vous appelez-vous/)
  assert.doesNotMatch(html(false),/Je m’appelle Fanny/)
  assert.match(html(true),/Je m’appelle Fanny/)
})
