const {test}=require('node:test')
const assert=require('node:assert/strict')
const {existsSync}=require('node:fs')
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
  ['a1-l20','montrer-spectacle',881,[12,12,16,12]],
  ['musees','nombre-oeuvres',891,[9,18,18,14]],
  ['lieuxCulturels','montrer-lieu',901,[12,12,16,12]],
  ['artistes','montrer-artistes',911,[12,12,12,12]],
  ['meteo','tournures-meteo',861,[16,12,12,16]],
  ['a1-l19','faire-sport',871,[12,16,16,16]],
  ['a1-l18','ou-chambre',821,[16,16,10,12]],
  ['pension','interroger-sejour',831,[16,16,16,8]],
  ['chambre','position-chambre',841,[12,8,21,16]],
  ['paysages','promenade-suisse',851,[12,20,12,20]],
  ['a1-l17','arriver-pays',791,[14,24,20,20]],
  ['bagages','provenance-valises',801,[16,20,20,20]],
  ['formalites','controle-trajet',811,[20,20,20,20]],
  ['a1-l16','quel-train',751,[18,12,18,18]],
  ['billets','combien-billets',761,[24,24,12,24]],
  ['voiture','pouvoir-voiture',771,[12,16,18,16]],
  ['autocar','partir-arriver',781,[20,20,20,20]],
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
        if(quantity===max)for(const image of (a+b).match(/<img\b[^>]*>/g)??[]){
          const source=image.match(/\bsrc="([^"]+)"/)?.[1]
          assert.ok(source&&existsSync(root+'/public'+source),id+' · '+image)
        }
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
  assert.match(corrige(743,'l’épicerie','les toilettes publiques'),/Fermée.*Ouvertes/)
  assert.match(corrige(744,'la pharmacie','les toilettes publiques'),/Je vais aux toilettes publiques pour me laver les mains[.]/)
})

test('A1.19 · titres de transport, voyageurs et trajet du retour',()=>{
  const {depart}=get('grammaire/a1/cahier/route')
  assert.equal(depart('Aigle'),'d’Aigle')
  assert.equal(depart('Yverdon'),'d’Yverdon')
  assert.equal(depart('Sion'),'de Sion')
  const {Train}=get('grammaire/a1/cahier/TrainFiche')
  const {Route}=get('grammaire/a1/cahier/RouteFiche')
  const corrige=(component,id,...texte)=>renderToStaticMarkup(createElement(component,{id,texte,correction:true}))
  assert.match(corrige(Train,763,'la carte journalière'),/Combien coûtent les deux cartes journalières/)
  assert.match(corrige(Route,783,'Sion','Aigle'),/Le car part d’Aigle et arrive à Sion[.]/)
  assert.match(corrige(Route,774,'au parking Sud','deux'),/Oui, je peux vous prendre au parking Sud[.]/)
})

test('A1.20 · provenance, destination et accords des bagages',()=>{
  const {arrivee,provenance}=get('grammaire/a1/cahier/avion')
  const pays=['la France','l’Italie','le Portugal','les Pays-Bas','l’Iran']
  assert.deepEqual(pays.map(arrivee),['en France','en Italie','au Portugal','aux Pays-Bas','en Iran'])
  assert.deepEqual(pays.map(provenance),['de France','d’Italie','du Portugal','des Pays-Bas','d’Iran'])
  const {Avion}=get('grammaire/a1/cahier/AvionFiche')
  const corrige=(id,...texte)=>renderToStaticMarkup(createElement(Avion,{id,texte,correction:true}))
  assert.match(corrige(803,'les Pays-Bas','31','32'),/Ces valises viennent des Pays-Bas[.]/)
  assert.match(corrige(813,'l’Italie','la France'),/Je viens de France[.] Je vais en Italie[.]/)
  assert.match(corrige(794,'Genève','Paris','Rome'),/Je vais à Rome, en Italie[.]/)
})

test('A1.21 · objets du client et positions relatives',()=>{
  const {de}=get('grammaire/a1/cahier/sejour')
  assert.deepEqual(['le lac','la rivière','l’eau','les vignes'].map(de),['du lac','de la rivière','de l’eau','des vignes'])
  const {Sejour}=get('grammaire/a1/cahier/SejourFiche')
  const {Hotel}=get('grammaire/a1/cahier/HotelFiche')
  const corrige=(component,id,...texte)=>renderToStaticMarkup(createElement(component,{id,texte,correction:true}))
  assert.match(corrige(Sejour,843,'l’armoire','le lit','à gauche'),/Le lit est à droite de l’armoire[.]/)
  assert.match(corrige(Hotel,822,'clés'),/Où sont mes clés/)
  assert.match(corrige(Hotel,823,'chambre double'),/Où sont nos chambres doubles/)
})

test('A1.22 · pluie et neige, A1.23 · accord de faire et du sport',()=>{
  const {temps}=get('grammaire/a1/cahier/pleinair')
  assert.deepEqual(['pluie','neige','du vent'].map(temps),['pleut','neige','y a du vent'])
  const {PleinAir}=get('grammaire/a1/cahier/PleinAirFiche')
  const corrige=(id,...texte)=>renderToStaticMarkup(createElement(PleinAir,{id,texte,correction:true}))
  assert.match(corrige(873,'le judo','samedi'),/Oui, nous faisons du judo samedi[.]/)
  assert.match(corrige(874,'le ski','lundi','la natation','mardi','18 h'),/Tom et Lina font de la natation mardi à 18 h[.]/)
})

test('A1.24 · ce, cet, cette, ces et les pronoms de reprise',()=>{
  const {montrer}=get('grammaire/a1/cahier/spectacles')
  assert.deepEqual(['le concert','un orchestre','une affiche','les billets'].map(montrer),['ce concert','cet orchestre','cette affiche','ces billets'])
  const {Spectacles}=get('grammaire/a1/cahier/SpectaclesFiche')
  const {Sorties}=get('grammaire/a1/cahier/SortiesFiche')
  const corrige=(component,id,...texte)=>renderToStaticMarkup(createElement(component,{id,texte,correction:true}))
  assert.match(corrige(Spectacles,893,'une aquarelle','dans la salle 2'),/Cette aquarelle est dans la salle 2[.]/)
  assert.match(corrige(Sorties,913,'Alba','Inès','violon'),/Elles jouent du violon[.]/)
  assert.match(corrige(Sorties,913,'Marc','Inès','chant'),/Ils chantent[.]/)
  assert.match(corrige(Sorties,904,'le stade','la gare','le parc','18 h'),/À 18 h, on se retrouve à cette entrée, côté parc[.]/)
})
