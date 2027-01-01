const {test}=require('node:test')
const assert=require('node:assert/strict')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {existsSync}=require('node:fs')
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
const {adjectifs,gestes,accordVoisin,panneaux,pratiqueEntree}=get('grammaire/a1/entreeImmeuble')
const parcours=[
  ['a1-l06','immeuble-consigne',261,[50,7,50,12]],
  ['qualites','voisins-conseil',271,[50,50,24,12]],
  ['voisinage','buanderie-affiche',281,[50,50,50,8,50,51]],
  ['animaux','animaux-permission',291,[50,50,50,50]],
  ['vieClasse','classe-participer',301,[50,50,50,50]],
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
  test('A1.8 · '+unit+' · théorie et consignes, séance complète et accès aux archives',()=>{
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
      assert.doesNotMatch(render(f),/fgi-immeuble/)
      assert.notEqual(render(f,true),render(f))
    }
  })
  test('A1.8 · '+unit+' · quantité, choix, modification et même corrigé',()=>{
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
        if(id===262||id===271)assert.equal(a.match(/<img /g).length,quantity*2)
        if(id===261||id===291)assert.equal(a.match(/☐/g).length,quantity*2)
        if(id===272)assert.equal(a.match(/class="fle-blank"/g).length,quantity*2)
        if(id===273)assert.equal(a.match(/<img /g).length,quantity*3)
        if(id===281)assert.equal(b.match(/<u class="fd-key"/g).length,quantity*2)
        if(id===264)assert.equal(a.match(/class="fle-line"/g).length,quantity*2)
        if(id===273&&quantity===max)for(const mot of ['patientes','patient','discrètes','discret'])assert.ok(b.includes('soyez '+mot+'.</div>'))
        if(id===274)assert.equal(b.match(/class="fd-key">Soyez/g).length,quantity)
        if(id===291||id===294){assert.equal(a.match(/data-acces=/g).length,quantity);assert.equal(a.match(/<img /g).length,quantity)}
      }
      const values=pool.values[1].slice()
      const changed=face({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const item=f=>render(f).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(item(changed),item(face(options)),id)
    }
  })
}

test('A1.8 · immeuble et voisins · appuis, gestes, degrés de politesse et accords',()=>{
  for(const p of panneaux)assert.ok(p.alt&&p.lieu&&p.image!==p.autre&&[p.image,p.autre].every(image=>existsSync(root+'/public'+image)))
  for(const [,,image] of adjectifs)assert.ok(existsSync(root+'/public'+image))
  assert.equal(new Set(gestes.map(g=>g.geste)).size,50)
  assert.ok(gestes.every(g=>g.qualite!==g.autre))
  assert.deepEqual(['m','f','mp','fp'].map(f=>accordVoisin('discret',f)),['discret','discrète','discrets','discrètes'])
  assert.ok(pratiqueEntree('a1-l06',261,5).pool.check(['Portail.','vous ouvrez','le portail']))
  assert.ok(pratiqueEntree('qualites',271,8).pool.check(['Un ami.','calme','calme']))
  for(const draw of [0,2,37]){
    for(const [unit,a,b] of [['a1-l06',261,263],['qualites',271,272]]){
      const vus=new Set()
      for(const id of [a,b]){
        const {pool,select}=pratiqueEntree(unit,id,draw)
        for(const r of select().slice(0,pool.defaults.length)){
          assert.equal(vus.has(r.ref),false)
          vus.add(r.ref)
        }
      }
    }
  }
})

test('A1.8 · buanderie · élision, groupes Gattegno, panneaux, permission, obligation et souhait',()=>{
  const {reglement,pratiqueBuanderie,interdiction,obstacles}=get('grammaire/a1/panneauBuanderie')
  const {groupesInterdits}=get('grammaire/a1/Buanderie')
  assert.equal(new Set(reglement.map(r=>r.texte.slice(0,3).join(' '))).size,50)
  assert.equal(interdiction('laissez','de sacs dans le couloir'),'Ne laissez pas de sacs dans le couloir.')
  assert.equal(interdiction('ouvrez','la porte'),'N’ouvrez pas la porte.')
  for(const {texte:[,verbe,,fin]} of reglement){
    const mots=groupesInterdits(verbe,fin).map(t=>t.text)
    assert.equal(mots.join(' '),interdiction(verbe,fin))
    assert.equal(mots.at(-1),fin+'.')
    assert.ok(!mots.includes('N’'))
    assert.equal(mots.at(-2),'pas')
  }
  for(const [carte,,interdit,permis] of obstacles){
    assert.notEqual(interdit,permis)
    assert.ok(existsSync(root+'/public'+carte.image))
  }
  for(let draw=0;draw<25;draw++){
    const {pool}=pratiqueBuanderie(286,draw)
    assert.equal(new Set(pool.values.slice(0,3).map(r=>r[2])).size,3)
    const refs=[281,282,283,285].flatMap(id=>{
      const r=pratiqueBuanderie(id,draw)
      return r.select().slice(0,r.pool.defaults.length).map(a=>a.ref)
    })
    assert.equal(new Set(refs).size,refs.length)
  }
  assert.ok(pratiqueBuanderie(281,3).pool.check(['ne courez pas','ici']))
  assert.ok(pratiqueBuanderie(284,3).pool.check(['le seau','ici','ici']))
})

test('A1.8 · animaux · deux lieux, règles contraires et nouveau panneau explicite',()=>{
  const {animauxIllustres,jardins,permis,interdit,pratiqueAnimal}=get('grammaire/a1/zoneAnimaux')
  assert.equal(new Set(jardins.map(c=>c.action)).size,50)
  for(const c of jardins){
    assert.ok(existsSync(root+'/public'+animauxIllustres[c.animal]),c.animal)
    assert.notEqual(c.oui,c.non)
  }
  for(const draw of [0,1,37]){
    const refs=[]
    for(const id of [291,292,293,294]){
      const {select,pool}=pratiqueAnimal(id,draw)
      assert.equal(new Set(select().slice(0,pool.defaults.length).map(c=>c.animal)).size,pool.defaults.length)
      refs.push(...select().slice(0,pool.defaults.length).map(c=>c.ref))
      if(id===292)continue
      assert.equal(pool.values.filter(([, ,s])=>s===permis).length,25)
      for(const {ref,texte:[action,zone,permission]} of select()){
        const c=jardins[ref-1]
        assert.equal(c.action,action)
        const attendu=(c.oui===zone)!==(id===294)
        assert.equal(permission,attendu?permis:interdit)
      }
    }
    assert.equal(new Set(refs).size,refs.length)
  }
  assert.ok(pratiqueAnimal(292,0).pool.check(['entrer avec un chat','ici','ici']))
})

test('A1.8 · classe · trois groupes, verbes irréguliers, mêmes compléments et deux actions distinctes',()=>{
  const {actionsClasse,groupeClasse,pratiqueClasse}=get('grammaire/a1/duoClasse')
  assert.equal(new Set(actionsClasse.map(c=>c.infinitif)).size,50)
  for(const [,image] of groupeClasse) assert.ok(existsSync(root+'/public'+image))
  for(const {formes,infinitif,action,solution} of actionsClasse){
    assert.equal(new Set(formes).size,3)
    assert.equal(new Set(formes.map(f=>f.slice(f.indexOf(' ')))).size,1)
    assert.notEqual(action,infinitif)
    assert.match(solution,/^[^ ]+ons /)
    assert.ok(formes.every(f=>!/(votre|notre|ton|ta) /.test(f)))
  }
  assert.deepEqual(actionsClasse[20].formes,['Dis le mot lentement.','Dites le mot lentement.','Disons le mot lentement.'])
  assert.equal(actionsClasse[41].formes[2],'Rangeons le téléphone portable dans le casier.')
  for(const draw of [1,7,18]){
    const refs=[]
    for(const id of [301,302,303,304]){
      const {select,pool}=pratiqueClasse(id,draw)
      if(id===301)assert.equal(new Set(pool.values.slice(0,3).map(t=>t[1])).size,3)
      refs.push(...select().slice(0,pool.defaults.length).map(t=>t.ref))
    }
    assert.equal(new Set(refs).size,refs.length)
  }
})
