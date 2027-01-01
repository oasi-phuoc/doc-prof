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
  ['a1-l15','aller-bus',721,[20,16,20,20]],
  ['itineraire','imperatif-pieton',731,[20,20,20,8]],
  ['lieuxVille','destination-ville',741,[20,40,16,20]],
  ['a1-l14','obligation-pharmacie',671,[16,20,20,20]],
  ['medicaments','quel-medicament',681,[24,15,18,12]],
  ['soins','inventaire-trousse',691,[16,15,20,16,12]],
  ['blessures','tomber-passe-compose',701,[8,20,12,16]],
  ['garde','devoir-itineraire',711,[16,20,20,12]],
  ['a1-l13','localiser-douleur',621,[20,15,14,30]],
  ['consultation','proposer-rendez-vous',631,[12,20,14,12]],
  ['symptomes','sensations',641,[16,12,14,16]],
  ['soignants','chez-soignant',651,[28,14,14,15]],
  ['centres','service-soins',661,[32,16,16,20]],
  ['monCorps','nombre-corps',601,[16,42,8,32]],
  ['monVisage','reprise-visage',611,[6,42,4,6]],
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
  test('Cahier A1 · '+unit+' · ordre, théorie et archives',()=>{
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
  test('Cahier A1 · '+unit+' · banques, modifications et pagination',()=>{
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
        if([601,603,604,611,613,621].includes(id))assert.equal(a.match(/<svg/g)?.length,2*quantity,id)
        if([602,614].includes(id))assert.equal(a.match(/class="fle-line"/g)?.length,2*quantity,id)
        if([601,621].includes(id))assert.equal(b.match(/☑/g)?.length,quantity)
      }
      const values=pool.values[1].slice()
      const changed=face({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const item=f=>render(f,true).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(item(changed),item(face(options)),id)
      assert.deepEqual(pratiqueModeleA1(unit,id,9,1,1).select()[0],pratiqueModeleA1(unit,id,9,2).select()[1])
    }
  })
}
test('A1.15 · les bras, les épaules et les yeux',()=>{
  const {double,reprise}=get('grammaire/a1/cahier/corps')
  assert.equal(double('Levez le bras'),'Levez les bras')
  assert.equal(double('Pliez la jambe'),'Pliez les jambes')
  assert.equal(reprise('une oreille'),'l’oreille')
  assert.equal(reprise('un œil'),'l’œil')
  assert.equal(reprise('une bouche'),'la bouche')
  const {Corps}=get('grammaire/a1/cahier/CorpsFiche')
  const pair=renderToStaticMarkup(createElement(Corps,{id:613,texte:['œil'],correction:true}))
  assert.match(pair,/L’œil\./)
  assert.match(pair,/Les yeux\./)
})

test('A1.16 · le cabinet, le service et les accords',()=>{
  const {destination,pluriel}=get('grammaire/a1/cahier/cabinet')
  assert.equal(destination(pluriel('le genou')),'aux genoux')
  assert.equal(destination('l’épaule'),'à l’épaule')
  assert.equal(destination('le laboratoire'),'au laboratoire')
  const corrige=(module,nom,id,texte)=>renderToStaticMarkup(createElement(get('grammaire/a1/cahier/'+module)[nom],{id,texte,correction:true})).replace(/<[^>]+>/g,'')
  assert.match(corrige('CabinetFiche','Cabinet',632,['lundi 4','mercredi 6']),/reporter/)
  assert.match(corrige('SanteFiche','Sante',643,['Nous','en hiver']),/Nous sommes enrhumées en hiver/)
  assert.match(corrige('CentresFiche','Centres',664,['l’accueil','le laboratoire','deuxième étage','en haut']),/On se retrouve au laboratoire, au deuxième étage/)
})
test('A1.17 · ordonnances, inventaire et chute',()=>{
  const {personnel,quel}=get('grammaire/a1/cahier/pharmacie')
  assert.equal(personnel('donner son adresse','nous'),'donner notre adresse')
  assert.deepEqual(['flacon','étiquette','tubes','gouttes'].map(quel),['Quel','Quelle','Quels','Quelles'])
  const {chute,imageDe,objets,compte}=get('grammaire/a1/cahier/trousse')
  assert.deepEqual(['Il','Elle','Ils','Elles'].map(chute),['est tombé','est tombée','sont tombés','sont tombées'])
  for(const produit of objets)assert.ok(require('node:fs').existsSync(root+'/public'+imageDe(produit)),produit)
  assert.equal(compte('un pansement',2),'deux pansements')
  const {Trousse}=get('grammaire/a1/cahier/TrousseFiche')
  const corrige=(id,...texte)=>renderToStaticMarkup(createElement(Trousse,{id,texte,correction:true}))
  assert.match(corrige(693,'un pansement','3','1'),/Il manque deux pansements\./)
  assert.match(corrige(695,'une brosse','du dentifrice','complète'),/Il ne manque rien\./)
  assert.match(corrige(703,'Alba','Inès'),/Alba et Inès sont tombées\./)
})

test('A1.18 · suivre le plan et passer à l’impératif',()=>{
  const {guider}=get('grammaire/a1/cahier/ville')
  assert.equal(guider('aller tout droit','ami'),'va tout droit.')
  assert.equal(guider('tourner au feu','vous'),'tournez au feu.')
  assert.equal(guider('suivre le trottoir','tu'),'Tu suis le trottoir.')
  const {Ville}=get('grammaire/a1/cahier/VilleFiche')
  const corrige=(id,...texte)=>renderToStaticMarkup(createElement(Ville,{id,texte,correction:true}))
  assert.match(corrige(731,'le pont','la place','la fontaine','à droite'),/La fontaine[.]/)
  assert.match(corrige(723,'2','5','la piscine'),/Les lignes 2 et 5 vont à la piscine[.]/)
  assert.match(corrige(743,'la boutique','le marché'),/Je vais au marché[.]/)
})
