// Comparer le générateur aux tableaux qui servent à produire le cahier A1.
// Le numéro de leçon dans le livre diffère parfois de sa clé informatique.
const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {root,load}=require('./gattegno-loader.cjs')
const get=module=>load(root+'/src/'+module)
const {fleTypes}=get('fle/catalog')
const {unitFor}=get('fle/dossier/parcours')
const {defaultPage}=get('math/catalog')
const {fleExerciseChoices,selectionFor,selectedFlePages,theoryFor}=get('components/generator/fle-selection')

const unites={
  1:['salutations','identite','nationalites','metiers'],
  2:['a1-l02','etatCivil','parente'],
  3:['descriptionLieu','portrait','caractere'],
  4:['dateInvitation','mois','saisons','heureInvitation'],
  // Invitations et fête ont deux rubriques de grammaire dans une même unité.
  5:['a1-l03','a1-l03','buffet'],
  6:['adresse','logements','a1-l04'],
  7:['a1-l05','reparateurs','pannes'],
  8:['a1-l06','qualites','voisinage','animaux','vieClasse'],
  9:['a1-l07','campus','materiel','devoirs','inscription'],
  10:['tempsJournee','rituels','a1-l08','troisRepas','quotidien'],
  11:['outilsBureau','a1-l09','entreprise'],
  12:['a1-l10','cadeaux','couleurs','accessoires','matieres','tenue'],
  13:['a1-l11','boissons','marche'],
  14:['a1-l12','viennoiseries','patisseries','recette'],
  15:['monCorps','monVisage'],
  16:['a1-l13','consultation','symptomes','soignants','centres'],
  17:['a1-l14','medicaments','soins','blessures','garde'],
  18:['a1-l15','itineraire','lieuxVille'],
  19:['a1-l16','billets','voiture','autocar'],
  20:['a1-l17','bagages','formalites'],
  21:['a1-l18','pension','chambre','paysages'],
  22:['meteo'],
  23:['a1-l19'],
  24:['a1-l20','musees','lieuxCulturels','artistes'],
}
const programme=new Map()
const rubriques=new Set()
for(const source of ['01-02','03-04','05','06-14','15-24']){
  const path=root+'/docs/grammaire/refonte-a1-b1/parcours/a1-'+source+'.md'
  let liste
  for(const line of fs.readFileSync(path,'utf8').split('\n')){
    const section=/^### A1\.(\d+)\.(\d+) · /.exec(line)
    if(section){
      const [,n,i]=section
      const cle=unites[n]?.[i-1]
      assert.ok(cle,line)
      assert.ok(!rubriques.has(section[0]),line)
      rubriques.add(section[0])
      if(!programme.has(cle))programme.set(cle,{n,titres:[]})
      liste=programme.get(cle).titres
    }
    const ex=/^\| \*\*\d+\. (.+?)\*\*<br>/.exec(line)
    if(ex)liste.push(ex[1])
  }
}
test('Le cahier A1 couvre les 24 leçons, les 86 rubriques et les 405 exercices',()=>{
  assert.equal(new Set([...programme.values()].map(t=>t.n)).size,24)
  assert.equal(rubriques.size,86)
  assert.equal(programme.size,85)
  assert.equal([...programme.values()].flatMap(t=>t.titres).length,405)
})
for(const [unit,{n,titres}] of programme){
  test('A1.'+n+' · '+unit+' · exercices du cahier dans le menu et dans le dossier',()=>{
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const domain='fle-a1'
    const page={...defaultPage(domain),topic:activity.topic,exerciseType:activity.id}
    const menu=selectionFor(domain,page)
    const {items,initial}=fleExerciseChoices(menu)
    const exercices=items.filter(i=>i.category==='Grammaire'&&i.options?.part==='grammaire')
    assert.deepEqual(exercices.map(i=>i.label),titres)
    const ids=exercices.map(i=>i.id)
    assert.equal(new Set(ids).size,titres.length)
    for(const ex of exercices){
      assert.ok(initial.has(ex.id),ex.id)
      assert.ok(theoryFor(items,ex),ex.id)
    }
    const fiches=selectedFlePages(domain,page,ids.map(id=>({id})),()=>({}))
    assert.deepEqual(fiches.map(f=>selectionFor(domain,f).current.id),ids)
  })
}

test('Les sélections A1 par numéro gardent leur ancien format sans le réafficher à la création',()=>{
  for(const unit of ['descriptionLieu','dateInvitation','boissons','meteo']){
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const domain='fle-a1'
    const page={...defaultPage(domain),topic:activity.topic,exerciseType:activity.id}
    const anciens=Array.from({length:16},(_,i)=>({id:'grammaire-'+(i+1),quantity:3}))
    const menu=selectionFor(domain,page)
    assert.ok(!menu.items.some(i=>anciens.some(ex=>ex.id===i.id)),unit)
    const nouveau=menu.items.find(i=>i.options?.training?.subject==='grammaire')
    const selection=[...anciens,{id:'grammaire-9999'},{id:nouveau.id}]
    const fiches=selectedFlePages(domain,page,selection,()=>({}))
    const codes=fiches.map(p=>p.fleDossier.step.session.tasks.map(t=>t.id))
    assert.deepEqual(codes,[...anciens.map((_,i)=>[i+1]),nouveau.options.training.ids],unit)
    assert.ok(fiches.slice(0,16).every(p=>p.fleDossier.training.quantity===3),unit)
  }
})
