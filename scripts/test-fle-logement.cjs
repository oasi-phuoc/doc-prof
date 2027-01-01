const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = file => load(root + '/src/fle/' + file)
const { unitFor } = get('dossier/parcours')
const { fleMenu } = get('activity-menu')
const { fleTypes } = get('catalog')
const { generateFle } = get('generate')
const { Dossier } = get('dossier/Dossier')
const { practicePool } = get('comprehension/practice-pool')
const { grammarRange } = get('grammaire/questions')
const {existsSync}=require('node:fs')
const {theoryFor}=get('../components/generator/fle-selection')
const {dossierPages,dossierSteps}=get('dossier/worksheet')
const {objets,pratiqueAvis}=get('grammaire/a1/courrier')
const {biens,pratiqueOffres}=get('grammaire/a1/offres')
const {pieces,pratiquePiece}=get('grammaire/a1/pieces')

const parcours=[
  ['adresse','adresse-reprise',201,[6,50,12,50]],
  ['logements','offre-logement',211,[22,22,11,55]],
  ['a1-l04','pieces-plan',221,[21,18,9,36]],
]
for(const [unit,notion,first,counts] of parcours) {
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const page={exerciseType:activity.id,topic:activity.topic}
  const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
  function generate(options) {
    return generateFle({...page,fleDossier:{...options,draw:7}},7).items[0].flePage.dossier
  }
  function render(face,correction=false) {
    const html=renderToStaticMarkup(createElement(Dossier,{face,lesson:activity.lesson,correction}))
    assert.doesNotMatch(html,/undefined|NaN|l’ (?!ou )[aeioué]/)
    if(!correction)assert.doesNotMatch(html,/class="fd-key"/)
    return html
  }

  test('A1.6 · '+unit+' · une notion, quatre ateliers et maintien des anciennes fiches',()=>{
    const ids=counts.map((_,i)=>first+i)
    assert.deepEqual(menu.map(m=>m.id),['theorie',...ids.map(id=>'grammaire-'+id)])
    const cours=menu[0].options
    assert.equal(cours.notion,notion)
    for(const m of menu.slice(1))assert.equal(theoryFor(menu,m),menu[0])
    const dossier=dossierPages(page,activity.lesson,unit)
    assert.deepEqual(dossier.filter(p=>p.fleDossier.part==='theorie').map(p=>p.fleDossier.step.notion),[notion])
    const complet=dossierPages(page,activity.lesson,unit,{training:{subject:'grammaire'}})
    assert.deepEqual(complet.map(p=>p.fleDossier.step.session.tasks[0].id),ids)
    const etapes=dossierSteps(activity.lesson,unit,cours)
    assert.equal(etapes.length,first===221?2:1)
    const pages=etapes.map(step=>render({...generate(cours),index:step.index}))
    assert.ok(pages[0].includes('data-notion="'+notion+'"'))
    if(first===221){
      assert.match(pages[1],/data-notion="pieces-nombre"/)
      assert.equal(pages[0].match(/flg-cellule/g).length,4)
      assert.deepEqual(pages[0].match(/<img [^>]+>/g),pages[1].match(/<img [^>]+>/g))
    }
    assert.equal(dossierSteps(activity.lesson,unit,{part:'theorie'}).length,1)
    for(const id of [4,6,7,8,11,16]){
      const f=generate({part:'grammaire',grammarRevision:2,training:{subject:'grammaire',ids:[id]}})
      assert.equal(f.session.tasks[0].id,id)
      assert.doesNotMatch(render(f),/flg-logement/)
      assert.notEqual(render(f,true),render(f))
    }
  })
  test('A1.6 · '+unit+' · quantités, choix et corrigés du même tirage',()=>{
    for(const {options} of menu.slice(1)){
      const id=options.training.ids[0]
      const {value,max}=grammarRange(unit,id)
      const pool=practicePool(activity.lesson,generate(options))
      assert.equal(max,counts[id-first])
      assert.equal(max,pool.values.length)
      assert.equal(pool.defaults.length,value)
      for(const [i,v] of pool.values.entries()){
        assert.equal(pool.check(v),undefined,id+' '+v.join(' / '))
        assert.ok(pool.preview(v,i))
      }
      for(const quantity of [1,value,max]){
        const f=generate({...options,training:{...options.training,quantity}})
        const a=render(f),b=render(f,true)
        assert.notEqual(a,b)
        assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
        assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
        if(id===201)assert.equal(a.match(/<img /g).length,quantity*2)
        if(id===214)assert.equal(a.match(/class="flg-lot"/g).length,quantity*2)
        if(id===224)assert.equal(a.match(/ ×<\/b>/g).length,quantity*2)
        if(quantity===max&&id===202)assert.match(b,/l’<\/b><\/span>étage/)
        if(quantity===max&&id===221)assert.match(b,/les<\/b><\/span> toilettes/)
      }
      const values=pool.values[1].slice()
      const changed=generate({...options,practice:{key:pool.key,ids:[0],edits:{0:{values}}}})
      const firstCase=face=>render(face).split('data-case=')[1].split('data-case=')[0]
      assert.notEqual(firstCase(changed),firstCase(generate(options)),id)
    }
  })
}
test('A1.6 · images locales, trois opérations de lecture et accords sur le plan',()=>{
  const images=[...objets.map(o=>o.image),...biens.map(b=>b[3]),...pieces.map(p=>p[3])]
  for(const image of images)assert.ok(existsSync(root+'/public'+image),image)
  for(const draw of [0,7,42]){
    assert.ok(pratiqueAvis(201,draw).pool.values.every(([lieu])=>/^(à |au |chez )/.test(lieu)))
    const refs=pratiqueAvis(203,draw).pool.values
    assert.equal(new Set(refs.map(v=>v[0])).size,12)
    for(const [nom,article,phrase] of refs)assert.ok(phrase.includes(article+' '+nom))
    for(const [,a,b] of pratiqueAvis(201,draw).pool.values)assert.notEqual(a,b)
    assert.ok(pratiquePiece(223,draw).pool.values.every(v=>v[1]==='2'))
    assert.ok(pratiquePiece(224,draw).pool.values.some(v=>v[1]==='chambres'))
    assert.equal(new Set(pratiqueAvis(204,draw).pool.values.map(v=>v[3])).size,50)
    assert.ok(pratiqueAvis(201,draw).pool.check(['ici','A','A']))
    assert.ok(pratiqueAvis(202,draw).pool.check(['Il y a une lettre.','Je vois','enveloppe','l’']))
    const annonces=pratiqueOffres(214,draw).pool.values
    assert.equal(new Set(annonces.map(([a,,b])=>[a,b].sort().join('/'))).size,55)
    const travaux=pratiquePiece(223,draw).pool.values
    for(const [nom] of travaux)assert.doesNotMatch(nom,/toilettes|salle/)
    for(const [a,b] of pratiquePiece(222,draw).pool.values)assert.ok(a===b+'s'||b===a+'s')
    assert.ok(pratiquePiece(224,draw).pool.check(['salon','salon']))
  }
})
