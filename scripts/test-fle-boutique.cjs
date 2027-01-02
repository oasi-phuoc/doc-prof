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
  ['a1-l10','cabine-demande',441,[50,50,50,20]],
  ['cadeaux','cadeaux-prix',451,[50,50,50,50]],
  ['couleurs','nuancier-accord',461,[50,50,50,50]],
  ['accessoires','objets-montrer',471,[50,50,50,50]],
  ['matieres','etiquette-matiere',481,[50,50,50,50]],
  ['tenue','tenue-porter',491,[42,50,50,50]],
]
for(const [unit,notion,first,capacites] of parcours) {
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const page={exerciseType:activity.id,topic:activity.topic}
  const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
  const ids=capacites.map((_,i)=>first+i)
  const actifs=unit==='accessoires'?Array.from({length:15},(_,i)=>1101+i):ids
  const face=options=>generateFle({...page,fleDossier:{...options,draw:33}},33).items[0].flePage.dossier
  function render(f,correction=false){
    const html=renderToStaticMarkup(createElement(Dossier,{face:f,lesson:activity.lesson,correction}))
    assert.doesNotMatch(html,/undefined|NaN|\[object Object\]|___|\.\.\./)
    if(!correction)assert.doesNotMatch(html,/class="fd-key/)
    return html
  }
  test('A1.12 · '+unit+' · ordre, théorie et archives',()=>{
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
  test('A1.12 · '+unit+' · banques, modifications et pagination',()=>{
    // Les quatre anciennes fiches de la vitrine restent lisibles par identifiant.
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
        if([444,453,454,464,492,493,494].includes(id))assert.equal(a.match(/class="fle-line"/g)?.length,2*quantity,id)
        if([494,491,462].includes(id))assert.equal(a.match(/<svg /g)?.length,3*quantity,id)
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

const data=file=>get('grammaire/a1/travail/'+file)
test('A1.12 · accords de l’étiquette et du sujet après le verbe',()=>{
  const {taille,actionPluriel}=data('cabine')
  assert.equal(taille('baskets','40','38').taille,'les baskets en 40 sont trop grandes')
  assert.equal(taille('imperméable','40','38').demande,'Je voudrais cet imperméable en 38.')
  assert.equal(actionPluriel('laisser mes sacs ici'),'laisser nos sacs ici')
  const {achat,offre}=data('cadeaux')
  assert.deepEqual(achat('boucles d’oreilles','À la pièce'),{groupe:'cette paire de boucles d’oreilles',noyau:'paire',verbe:'coûte'})
  assert.equal(achat('boucles d’oreilles','Séparément').verbe,'coûtent')
  assert.equal(achat('cadeau','Ensemble').groupe,'ce lot de cadeaux')
  assert.equal(offre('boucles d’oreilles','en vitrine')[0],'De quelle couleur sont les boucles d’oreilles en vitrine ?')
})
test('A1.12 · couleurs des vêtements, accessoires et commandes',()=>{
  const {habille,accord}=data('nuancier')
  for(const couleur of ['marron','orange'])assert.equal(accord(couleur,true,true),couleur)
  assert.equal(habille('gants','gris'),'des gants gris')
  assert.equal(habille('chaussures','blanc'),'des chaussures blanches')
  assert.equal(accord('violet',true,true),'violettes')
  const {article}=data('rayon')
  assert.equal(article('anneau').ce,'cet anneau')
  assert.equal(article('chapeau').ce,'ce chapeau')
  assert.equal(article('sac à main').plusieurs,'sacs à main')
  assert.equal(article('sandales').ce,'ces sandales')
  const test=pratiqueModeleA1('matieres',484,2).pool.check
  assert.ok(test(['écharpe','coton','coton']))
  assert.ok(test(['pull','métal','coton']))
  assert.equal(test(['écharpe','laine','nylon']),undefined)
})
