const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=p=>load(root+'/src/'+p)
const {Dossier}=get('fle/dossier/Dossier')
const {fleTypes}=get('fle/catalog')
const {unitFor,unitTitles}=get('fle/dossier/parcours')
const {defaultPage}=get('math/catalog')
const {buildWorksheets}=get('math/generate')
const {selectionFor,selectedFlePages,fleExerciseChoices,theoryFor}=get('components/generator/fle-selection')
const {practicePool,withPractice}=get('fle/comprehension/practice-pool')
const {grammarRange}=get('fle/grammaire/questions')
const {parcoursA2,seriesA2}=get('fle/grammaire/a2/parcours')
const {pratiqueA2}=get('fle/grammaire/a2/pratique')
const objectifs=require('../src/fle/grammaire/contextes/objectifs.json').filter(o=>o.bank.startsWith('GR-A2-'))
const domain='fle-a2'
const saved=x=>JSON.parse(JSON.stringify(x))
const ids=items=>items.map(i=>i.id)
const faces=pages=>buildWorksheets(saved(pages),37).map(sheet=>sheet.items[0].flePage.dossier)
const vraiChoix=(html,reponse)=>html.includes('class="fd-key fd-circled">'+reponse+'</b>') ||
  html.includes('class="fd-key">☒ '+reponse+'</span>')
const ancien=Array.from({length:17},(_,i)=>i?'grammaire-'+i:'grammaire')
const cases=html=>Array.from(html.matchAll(/data-case="([^"]+)"/g),m=>m[1])

// Lire le contrat éditorial indépendamment du registre et du menu. Les codes
// de l’éditeur sont aussi ceux des fiches enregistrées, y compris après tri.
const cahier=fs.readFileSync(root+'/docs/grammaire/refonte-a1-b1/parcours/a2.md','utf8')
const chapitres=cahier.split(/^### A2\./m).slice(1).map((texte,i)=>{
  const [,lecon,n,titre]=texte.match(/^(\d+)\.(\d+) · (.+)/)
  const topic='fle-a2-l'+lecon.padStart(2,'0')
  const [unit,label]=unitTitles(topic)[Number(n)-1]
  assert.equal(label,titre)
  const nombre=Number(texte.match(/^\*\*Modèles d’exercices · (\d+)\*\*/m)[1])
  const modeles=Array.from(texte.matchAll(/^\| \*\*(\d+)\. (.+?)\*\*<br>/gm),([,num,titre],j)=>{
    assert.equal(Number(num),j+1)
    const code=2000+10*i+Number(num)
    return {code,id:'grammaire-'+code,titre}
  })
  assert.equal(modeles.length,nombre,unit)
  return {unit,topic,modeles}
})

test('Le cahier A2 couvre 55 sous-thèmes, 229 modèles, 1 231 cas distincts et 66 contextes',()=>{
  assert.equal(chapitres.length,55)
  assert.deepEqual(Object.keys(parcoursA2).sort(),chapitres.map(c=>c.unit).sort())
  const codes=chapitres.flatMap(c=>c.modeles.map(m=>m.code))
  assert.equal(codes.length,229)
  assert.deepEqual(Object.keys(seriesA2).map(Number),codes)
  assert.equal(new Set(ids(objectifs)).size,66)
  assert.deepEqual(new Set(objectifs.map(o=>o.unit)),new Set(Object.keys(parcoursA2)))
  const enonces=new Set()
  for(const code of codes){
    const {consigne,cas}=seriesA2[code]
    assert.ok(consigne.trim() && cas.length>=4, String(code))
    const positions=new Set()
    for(const {reponse,explication,...question} of cas){
      const cle=JSON.stringify(Object.keys(question).sort().map(k=>[k,question[k]]))
      assert.ok(!enonces.has(cle),'Doublon '+code+' · '+cle)
      enonces.add(cle)
      assert.ok(reponse.trim() && reponse===reponse.trim(),String(code))
      const {phrase,choix,paires,lignes,colonnes,image,alt,photos,clock}=question
      const blancs=phrase?.match(/…/g)?.length??0
      if(blancs){
        assert.equal(reponse.split(' | ').length,blancs,code+' · '+phrase)
        assert.ok(reponse.split(' | ').every(r=>r.trim()))
      }
      if(choix){
        assert.ok(choix.length>=2 && choix.includes(reponse) && blancs<=1,code+' · '+reponse)
        assert.equal(new Set(choix).size,choix.length)
        positions.add(choix.indexOf(reponse))
      }
      if(paires){
        assert.ok(paires.length>=2)
        for(const cote of [0,1])assert.equal(new Set(paires.map(p=>p[cote])).size,paires.length)
      }
      if(lignes)for(const ligne of lignes)assert.equal(ligne.length,colonnes.length)
      if(clock)assert.match(clock,/^(?:[01]\d|2[0-3]):[0-5]\d$/)
      for(const photo of photos??(image?[{image,alt}]:[])){
        assert.ok(photo.alt?.trim() && photo.image.startsWith('/') && fs.existsSync(root+'/public'+photo.image),code+' · '+photo.image)
      }
    }
    if(positions.size)assert.ok(positions.size>1,code+' · bonne réponse toujours à la même place')
  }
  assert.equal(enonces.size,1231)
})

for(const {unit,topic,modeles} of chapitres){
  const activity=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const block={...defaultPage(domain),topic,exerciseType:activity.id}
  const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction}))
  const generate=(picks,base=block)=>selectedFlePages(domain,base,picks,()=>({}))
  test(unit+' · titres et ordre du cahier, 17 compléments, contextes et anciennes fiches',()=>{
    const menu=selectionFor(domain,block)
    const {items,initial}=fleExerciseChoices(menu)
    const grammaire=items.filter(i=>i.category==='Grammaire')
    const contextes=objectifs.filter(o=>o.unit===unit).map(o=>'contexte-'+o.id)
    assert.deepEqual(ids(grammaire),['theorie',...ids(modeles),...contextes])
    assert.deepEqual(grammaire.slice(1,1+modeles.length).map(i=>i.label),modeles.map(m=>m.titre))
    assert.deepEqual(grammaire.filter(i=>initial.has(i.id)).map(i=>i.id),['theorie',...ids(modeles)])
    assert.deepEqual(ids(menu.complements),ancien)
    assert.ok(!ancien.some(id=>initial.has(id)))
    for(const item of grammaire.slice(1))
      assert.equal(theoryFor(items,item)?.id,item.options.context?undefined:'theorie',item.id)
    const ordre=[...contextes,...ancien,...ids(modeles)].reverse()
    const pages=generate(ordre.map(id=>({id})))
    assert.deepEqual(saved(pages).map(p=>selectionFor(domain,p).current.id),ordre)
    const liste=faces(pages)
    assert.deepEqual(liste.map(f=>f.options.context?'contexte-'+f.options.context:
      f.session?'grammaire-'+f.session.tasks[0].id:'grammaire'),ordre)
    for(const f of liste.filter(f=>f.options.context)){
      assert.notEqual(render(f),render(f,true))
      assert.ok(!render(f).includes('fg-a2'))
    }
  })

  for(const {id,code} of modeles)test(unit+' · '+id+' · tirage, corrigé, choix des cas et modification',()=>{
    const {cas}=seriesA2[code]
    const {max,value}=grammarRange(unit,code)
    assert.equal(max,cas.length)
    const [page]=generate([{id}])
    page.fleDossier.draw=37
    const [face]=faces([page])
    const pool=practicePool(activity.lesson,face)
    assert.equal(pool.defaults.length,value)
    assert.equal(pool.values.length,max)
    const ordre=cases(render(face))
    assert.equal(ordre.length,value)
    const complet=generate([{id,quantity:max}])
    complet[0].fleDossier.draw=37
    const [tous]=faces(complet)
    const eleve=render(tous),corrige=render(tous,true)
    assert.doesNotMatch(eleve+corrige,/undefined|NaN|\[object Object\]/)
    assert.doesNotMatch(eleve,/class="fd-key/)
    assert.match(corrige,/class="fd-key/)
    assert.deepEqual(cases(eleve),cases(corrige))
    assert.deepEqual(cases(eleve).slice(0,value),ordre)
    assert.deepEqual(cases(eleve).sort(),cas.map((_,i)=>unit+'/'+code+'/'+i).sort())
    const pratique=pratiqueA2(unit,code,37)
    const originaux=pratique.select()
    for(const [i,values] of pool.values.entries()){
      assert.equal(values.length,pool.fields.length)
      values.forEach((s,j)=>assert.ok(s.trim() || pool.optionalFields.includes(j),id+' · '+pool.fields[j]))
      assert.equal(pool.check(values),undefined)
      const choix={key:pool.key,ids:[i],edits:{[i]:{values}}}
      assert.deepEqual(saved(pratique.select(saved(choix))[0]),saved(originaux[i]))
    }
    // L’ordre imprimé doit correspondre aux références de la banque, et
    // chaque bloc du corrigé contient uniquement sa propre réponse.
    const blocs=corrige.split('data-case="').slice(1)
    for(const [i,c] of originaux.entries()){
      const html=blocs[i]
      assert.ok(html.startsWith(unit+'/'+code+'/'+c.ref+'"'))
      if(c.paires){
        c.paires.forEach(([,droite],j)=>{
          assert.ok(html.includes(droite+' <b class="fd-key">('+(j+1)+')</b>'),id+' · '+droite)
        })
      }else if(c.choix){
        assert.ok(vraiChoix(html,c.reponse))
      }else{
        const attendus=c.phrase?.includes('…') ? c.reponse.split(' | ') : [c.reponse]
        const marques=Array.from(html.matchAll(/<b class="fd-key">([^<]+)<\/b>/g),m=>m[1])
        assert.deepEqual(marques,attendus)
      }
    }
    const selection=[max-1,0]
    const values=[...pool.values[max-1]]
    const reponse=pool.fields.findIndex(s=>s.startsWith('Réponse'))
    assert.ok(reponse>=0)
    const invalide=values.slice()
    invalide[reponse]=''
    assert.ok(pool.check(invalide))
    const marque='Essai de relecture'
    const source=originaux[max-1]
    if(source.paires){
      const associations=pool.fields.findIndex(s=>s.startsWith('Associations'))
      values[associations]=marque+' '+values[associations]
    }else if(source.choix)values[reponse]=source.choix.find(s=>s!==source.reponse)
    else values[reponse]=marque+' '+values[reponse]
    assert.equal(pool.check(values),undefined)
    const practice={key:pool.key,ids:selection,edits:{[max-1]:{values}}}
    const edited=saved({...page,fleDossier:withPractice(page.fleDossier,face,practice)})
    const [reopened]=generate([{id,quantity:2}],edited)
    assert.deepEqual(reopened.fleDossier.practice,edited.fleDossier.practice)
    const [chosen]=faces([reopened])
    const avant=render(chosen),apres=render(chosen,true)
    assert.deepEqual(cases(avant),[cases(eleve).at(-1),ordre[0]])
    assert.deepEqual(cases(apres),cases(avant))
    if(source.choix)assert.ok(vraiChoix(apres.split('data-case="')[1],values[reponse]))
    else {
      assert.equal(avant.includes(marque),!!source.paires)
      assert.ok(apres.includes(marque))
    }
  })
}
