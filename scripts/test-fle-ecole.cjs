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
  ['campus','ecole-lieu',321,[50,50,50,11]],
  ['materiel','ecole-objet',331,[50,50,10,50]],
  ['devoirs','ecole-echeance',341,[50,50,50,50]],
  ['inscription','ecole-guichet',351,[50,12,50,12]],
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
        if(id===311)assert.equal(a.match(/•/g).length,6*quantity)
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
    assert.notEqual(mot,'À quelle heure')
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
      if(id===313)assert.equal(new Set(liste.map(r=>r.texte.at(-1))).size,3)
    }
  }
})

test('A1.9 · distinguer un lieu, un itinéraire et le numéro de salle',()=>{
  const {accueils,pratiqueAccueil,destinations}=get('grammaire/a1/orientation')
  for(const cle of ['repere','activite'])assert.equal(new Set(accueils.map(r=>r[cle])).size,50)
  for(const {repere,nature} of accueils){
    const chemin=/^(Prenez|Passez|Suivez|Descendez|Tournez|Montez|Sortez|Longez) /.test(repere)
    assert.equal(chemin,nature==='Comment',repere)
  }
  for(const draw of [0,1,17,32]){
    const tous=new Set()
    for(const id of [321,322,323]){
      const {pool,select}=pratiqueAccueil(id,draw)
      for(const {ref} of select().slice(0,pool.defaults.length)){
        assert.ok(!tous.has(ref))
        tous.add(ref)
      }
      if(id<323)assert.equal(new Set(pool.values.slice(0,4).map(t=>t[1])).size,2)
      if(id===323)assert.ok(pool.values.every(t=>/salle/.test(t[1])))
    }
    const plans=pratiqueAccueil(324,draw)
    assert.deepEqual(new Set(plans.pool.values.map(t=>t[0])),new Set(destinations))
    assert.ok(plans.pool.values.every(t=>new Set(t).size===3))
  }
})

test('A1.9 · 50 consignes, élision et 10 objets à emprunter',()=>{
  const {postes,quantiteObjet,outils,pratiqueMateriel}=get('grammaire/a1/preparerAtelier')
  assert.equal(new Set(postes.map(p=>p.mots[0]+' '+p.mots[3])).size,50)
  assert.equal(quantiteObjet('expressions'),'combien d’expressions')
  assert.equal(quantiteObjet('feuilles'),'combien de feuilles')
  for(const {objet,image} of outils)assert.ok(require('node:fs').existsSync(root+'/public'+image),objet)
  assert.equal(new Set(outils.map(o=>o.image)).size,10)
  for(const draw of [0,1,17,32]){
    const tous=new Set()
    for(const id of [331,332,334]){
      const {pool,select}=pratiqueMateriel(id,draw)
      for(const {ref} of select().slice(0,pool.defaults.length)){
        assert.ok(!tous.has(ref))
        tous.add(ref)
      }
      if(id!==334)assert.equal(new Set(pool.values.slice(0,3).map(t=>t[4])).size,3)
    }
  }
})

test('A1.9 · le jour de la consigne précède la date limite',()=>{
  const {notesClasse,pratiqueCahier}=get('grammaire/a1/cahierEcole')
  const jours=['lundi','mardi','mercredi','jeudi','vendredi']
  assert.equal(new Set(notesClasse.map(p=>p.mots.slice(1,3).join(' '))).size,50)
  for(const {mots:[,a,b,c,d]} of notesClasse){
    assert.ok(a&&b)
    assert.ok(jours.indexOf(c)>=0&&jours.indexOf(c)<jours.indexOf(d))
  }
  assert.ok(pratiqueCahier(343,5).pool.check(['rendre le texte','jeudi','mardi']))
})

test('A1.9 · confirmer, se renseigner ou retirer un document',()=>{
  const {guichet,confirmation,pratiqueGuichet}=get('grammaire/a1/guichetEcole')
  assert.equal(new Set(guichet.map(r=>r.mots[0])).size,50)
  assert.equal(confirmation('On peut signer ici'),'Est-ce qu’on peut signer ici ?')
  for(const draw of [1,2,29]){
    for(const ids of [[351,353],[352,354]]){
      const tous=new Set()
      for(const id of ids){
        const {pool,select}=pratiqueGuichet(id,draw)
        for(const {ref} of select().slice(0,pool.defaults.length)){
          assert.ok(!tous.has(ref))
          tous.add(ref)
        }
      }
    }
  }
})
