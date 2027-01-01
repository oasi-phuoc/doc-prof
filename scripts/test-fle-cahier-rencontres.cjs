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
assert.equal(titres.length,64)
const domain='fle-a1'
const saved=pages=>JSON.parse(JSON.stringify(pages))
const exercisesOf=pages=>pages.flatMap(p=>[p,...(p.extraBlocks??[])])
const faces=pages=>buildWorksheets(saved(pages),37).flatMap(sheet=>sheet.blocks.map(block=>block.items[0].flePage.dossier))
for(const [unit,first,last,n] of [
  ['salutations',1,9,2],['identite',10,15,1],['nationalites',16,23,3],['metiers',24,30,2],
  ['a1-l02',31,45,1],['etatCivil',46,54,1],['parente',55,64,1],
]){
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const lesson=activity.lesson
  const block={...defaultPage(domain),topic:activity.topic,exerciseType:activity.id}
  const menu=selectionFor(domain,block)
  const {items,initial}=fleExerciseChoices(menu)
  const grammar=unit==='a1-l02'?items.filter(i=>i.category==='Grammaire'):
    [...(menu.complements.some(i=>i.options.part==='theorie')?[]:items.filter(i=>i.options?.part==='theorie')),...menu.complements]
  const exercises=grammar.filter(i=>i.options?.part==='grammaire')
  const generate=picks=>selectedFlePages(domain,block,picks,()=>({}))
  const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson,face,correction}))
  test(unit+' · progression conforme au cahier, choix cumulés et ordre de sélection',()=>{
    assert.deepEqual(exercises.map(i=>i.label),titres.slice(first-1,last))
    assert.equal(grammar.length,exercises.length+n)
    for(const exercise of exercises){
      assert.equal(initial.has(exercise.id),unit==='a1-l02',exercise.id)
      assert.equal(theoryFor([...items,...menu.complements],exercise)?.section,exercise.section,exercise.id)
    }
    for(const picks of [grammar,[...grammar].reverse()]){
      const pages=generate(picks)
      assert.deepEqual(exercisesOf(saved(pages)).map(p=>selectionFor(domain,p).current.id),picks.map(i=>i.id))
      const list=faces(pages)
      assert.deepEqual(list.filter(f=>f.part==='grammaire').map(f=>f.session?.tasks[0]?.id??f.options.possessive),
        picks.filter(i=>i.options.part==='grammaire').map(i=>i.options.training?.ids[0]??i.options.possessive))
      for(const face of list.filter(f=>f.part==='theorie')){
        assert.ok(stepTitle(face))
        assert.equal(render(face,true),render(face))
      }
    }
  })
  for(const {id,options} of [...exercises,...(unit==='a1-l02'?menu.complements:[])])test(unit+' · '+id+' · lecture, quantité, corrigé et modification',()=>{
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
  assert.ok(fleExerciseChoices(current).items.some(item=>item.id==='grammaire-1'))
  const [personnalisee]=faces([page])
  const html=correction=>renderToStaticMarkup(createElement(Dossier,{lesson:anchor.lesson,face:personnalisee,correction}))
  assert.match(html(false),/Comment vous appelez-vous/)
  assert.doesNotMatch(html(false),/Je m’appelle Fanny/)
  assert.match(html(true),/Je m’appelle Fanny/)
})

test('État civil · les accords et les couples restent cohérents avec les portraits disponibles',()=>{
  const {civil}=get('fle/grammaire/a1/rencontres/proches')
  for (const id of [1052,1057])for(const {valeurs} of civil(id,17)) {
    assert.doesNotMatch(valeurs.join(' '),/célibatairee|en couples/)
  }
  const famille=image=>image.match(/arbres\/(\d+)-/)[1]
  for(const {images} of civil(1058,17))assert.notEqual(famille(images[0]),famille(images[1]))
})

test('Les correspondances de deux éléments ne se résolvent pas systématiquement en croix',()=>{
  const {Relier}=get('fle/grammaire/supports/Reponses')
  const keys=new Set()
  for(let i=0;i<12;i++){
    const html=renderToStaticMarkup(createElement(Relier,{paires:[['A','a'],['B','b']],afficher:true,tirage:1003*17+i*3917}))
    keys.add(html.match(/fd-key">\((\d)\)/)[1])
  }
  assert.deepEqual(keys,new Set(['1','2']))
})

const references={
  'salutations':'fle-a1-l01-salutations-politesse fle-a1-l01-salutations-observer fle-a1-l01-salutations-relier fle-a1-l01-salutations-ordre fle-a1-l01-salutations-completer fle-a1-l01-salutations-pronom fle-a1-l01-salutations-sujets fle-a1-l01-salutations-choisirSujet fle-a1-l01-salutations-ecrireSujet fle-a1-l01-salutations-remplacerSujet contexte-G001 contexte-G002',
  'identite':'theorie grammaire grammaire-2 grammaire-4 grammaire-1 grammaire-3 grammaire-7 contexte-G003 contexte-G004',
  'nationalites':'map origine-choix origine-trou origine-pays origine-portrait fle-a1-l01-1-theory conjugaison etre-trou etre-images etre-phrase theorie accord-tableau accord-choix accord-fin accord-genre accord-image accord-portrait accord-ordre contexte-G005 contexte-G006 contexte-G007 contexte-G008',
  'metiers':'fle-a1-l01-2-theory conjugaison avoir-trou avoir-images avoir-phrase fle-a1-l01-2-verbs theorie accord-articles accord-tableau accord-genre accord-nombre accord-choix accord-fin accord-image accord-portrait accord-ordre contexte-G009 contexte-G010 contexte-G011',
  'a1-l02':'theorie possessif-relier possessif-choix possessif-indices possessif-genre possessif-classer possessif-pluriel possessif-singulier possessif-personne possessif-remplacer possessif-proprietaire possessif-erreurs possessif-tableau possessif-repondre possessif-demander grammaire-6',
  'etatCivil':'theorie-ton theorie-son theorie theorie-temps theorie-feminin theorie-pluriel grammaire-ton grammaire-son grammaire famille-repere famille-calendrier famille-duree famille-chronologie famille-reformuler famille-raconter grammaire-feminin grammaire-pluriel grammaire-1 grammaire-2 grammaire-3 grammaire-4 grammaire-5 grammaire-6 grammaire-7 grammaire-8 grammaire-9 grammaire-10 grammaire-11 grammaire-12 grammaire-13 grammaire-14 grammaire-15 grammaire-16 contexte-G014',
  'parente':'theorie theorie-lien theorie-presentation famille-observer famille-comparerDeux famille-choix grammaire famille-seul famille-relier famille-classer famille-comparer famille-intrus famille-doubles famille-carte famille-corriger famille-ordre famille-inverse famille-construire famille-demander famille-presenter grammaire-lien grammaire-presentation grammaire-10 grammaire-11 grammaire-15 grammaire-16',
}
test('Les anciennes fiches et leur copie libre retrouvent leurs entrées après export et import',()=>{
  const {buildFicheRecipe,parseFicheRecipe}=get('fiches/recipe')
  for (const unit of ['salutations','identite','nationalites','metiers','a1-l02','etatCivil','parente']){
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const source={...defaultPage(domain),topic:activity.topic,exerciseType:activity.id}
    const archives=selectionFor(domain,source).items.filter(i=>i.category==='Grammaire')
    assert.deepEqual(archives.map(i=>i.id),references[unit].split(' '))
    assert.ok(archives.every(i=>!i.options?.cahierA1))
    const pages=selectedFlePages(domain,source,archives,()=>({}))
    // Les identifiants de la famille n’ont pas changé. Une fiche historique
    // ne possède pas le marqueur de la nouvelle banque.
    for(const page of pages)if(page.fleDossier)delete page.fleDossier.cahierA1
    const recipe=buildFicheRecipe({pages,seed:37,institutional:{},evalMode:false,pointsPerQuestion:1,libreMode:true,libreSnapshot:pages})
    const opened=parseFicheRecipe(saved(recipe))
    assert.ok(opened,unit)
    for(const series of [opened.pages,opened.libreSnapshot]){
      assert.deepEqual(exercisesOf(series).map(page=>selectionFor(domain,page).current.id),archives.map(item=>item.id),unit)
      assert.deepEqual(saved(series.map(page=>page.fleDossier)),saved(pages.map(page=>page.fleDossier)))
    }
    const sheets=buildWorksheets(opened.pages,opened.seed)
    assert.ok(sheets.length>=opened.pages.length)
    for(const sheet of sheets){
      const face=sheet.items[0].flePage.dossier
      if(!face)continue
      for(const correction of [false,true]){
        const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction}))
        assert.ok(html)
        assert.doesNotMatch(html,/undefined|NaN|\[object Object\]/)
      }
    }
  }
})

test('Composer à partir de la fiche conserve les questions choisies et les corrections du support actif',()=>{
  const {buildFicheRecipe,parseFicheRecipe}=get('fiches/recipe')
  const activity=fleTypes.find(t=>unitFor(t)==='a1-l02')
  const block={...defaultPage(domain),topic:activity.topic,exerciseType:activity.id}
  for(const historique of [true,false]){
    const pick={id:historique?'possessif-choix':'cahier-possessif-choix'}
    const [source]=selectedFlePages(domain,block,[pick],()=>({}))
    const [face]=faces([source])
    const pool=practicePool(activity.lesson,face)
    const ids=[4,0,2]
    const values=historique?['Je retrouve … voisine.','mon','ma','mes','ma']:['Je retrouve … voisine.','mon / ma / mes','ma']
    const edited=withPractice(source.fleDossier,face,{key:pool.key,ids,edits:{4:{values}}})
    const recipe=buildFicheRecipe({pages:[{...source,fleDossier:edited}],seed:37,institutional:{},evalMode:false,pointsPerQuestion:1,libreMode:false,libreSnapshot:null})
    const [page]=parseFicheRecipe(saved(recipe)).pages
    const series=selectedFlePages(domain,page,[{id:'theorie'},pick,{id:'possessif-indices'}],()=>({}))
    assert.equal(series.length,3)
    assert.equal(!!series[1].fleDossier.cahierA1,!historique)
    assert.deepEqual(series[1].fleDossier.practice,page.fleDossier.practice)
    assert.equal(series[2].fleDossier.practice,undefined)
    for(const correction of [false,true]){
      const html=p=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:faces([p])[0],correction}))
      assert.match(html(page),/voisine/)
      assert.equal(html(series[1]),html(page))
    }
  }
})
