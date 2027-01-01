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
const unit='mois'
const activity=fleTypes.find(t=>unitFor(t)===unit)
const page={exerciseType:activity.id,topic:activity.topic}
const menu=fleMenu(activity,page).items.filter(i=>i.category==='Grammaire')
function generate(options) {
  return generateFle({...page,fleDossier:{...options,draw:7}},7).items[0].flePage.dossier
}
function render(face,correction=false) {
  const html=renderToStaticMarkup(createElement(Dossier,{face,lesson:activity.lesson,correction}))
  assert.doesNotMatch(html,/undefined|NaN/)
  if(!correction)assert.doesNotMatch(html,/class="fd-key"/)
  return html
}
const {pratiqueMois}=get('grammaire/a1/atelierMois')
const {calendrierMois,evenements}=get('grammaire/a1/avisMois')

test('A1.4.2 · douze mois, billets et annonces avec des dates réelles',()=>{
  assert.deepEqual(calendrierMois.map(m=>m.nom),'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' '))
  assert.equal(new Set(evenements.map(e=>e.action)).size,50)
  for(const [i,m] of calendrierMois.entries())assert.equal(m.fin,new Date(Date.UTC(2027,i+1,0)).getUTCDate())
  for(const e of evenements){
    for(const [n,mois] of [[e.numero,e.mois],[e.date,e.periode]]){
      assert.match(n,/^(1er|[2-9]|[1-3][0-9])$/)
      assert.ok(parseInt(n)<=calendrierMois.find(m=>m.nom===mois).fin)
    }
  }
  for(const seed of [0,13,27,58,15467]){
    const billets=pratiqueMois(141,seed).select()
    assert.equal(new Set(billets.map(r=>r.ref)).size,12)
    for(const {ref,question,reponse,suite,solution} of billets){
      const avis=[question,suite,solution]
      const {nom,fin}=calendrierMois[ref-1]
      assert.equal(avis['ABC'.indexOf(reponse)],'en '+nom)
      assert.ok(avis.includes('le 1er '+nom) && avis.includes('le '+fin+' '+nom))
    }
    const choix=pratiqueMois(142,seed).select()
    for(let i=0;i<choix.length;i+=2)assert.notEqual(choix[i].reponse,choix[i+1].reponse)
    const vus=new Set()
    for(const id of [142,143,144,145]){
      const {pool,select}=pratiqueMois(id,seed)
      assert.deepEqual(select(),pratiqueMois(id,seed).select())
      for(const i of pool.defaults){
        assert.ok(!vus.has(select()[i].ref))
        vus.add(select()[i].ref)
      }
      for(const [i,{ref,question,reponse,suite,solution}] of select().entries()){
        const a=evenements[ref-1]
        assert.equal(pool.check(pool.values[i]),undefined)
        const court=a.action+' en '+a.mois+'.'
        const complet=a.action+' le '+a.numero+' '+a.mois+'.'
        if(id===142)assert.equal(question+' '+reponse+' '+suite+'.',reponse==='en'?court:complet)
        if(id===143)assert.deepEqual([question,reponse],[court,complet])
        if(id===144)assert.deepEqual([question,reponse],[complet,court])
        if(id===145)assert.deepEqual([reponse,solution],[court,a.autre+' le '+a.date+' '+a.periode+'.'])
      }
    }
  }
})
test('A1.4.2 · une théorie, cinq ateliers, sélection, personnalisation et conservation des anciens tirages',()=>{
  assert.deepEqual(menu.map(i=>i.id),['theorie',...[141,142,143,144,145].map(id=>'grammaire-'+id)])
  const theory=render(generate(menu[0].options))
  assert.match(menu[0].label,/En mai ou le 12 mai/)
  assert.match(theory,/le premier avril/)
  for(const {options} of menu.slice(1)){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,max)
    assert.equal(pool.defaults.length,value)
    const rows=pratiqueMois(id,7).select()
    assert.equal(new Set(rows.map(r=>r.ref)).size,max,id)
    for(const quantity of [1,value,5,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.notEqual(a,b)
      assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
      assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
      if(id===142){
        assert.doesNotMatch(a,/fle-line|fle-blank/)
        assert.equal((b.match(/<u class="fd-key"/g)??[]).length,quantity)
      }
    }
    const values=pool.values[7].slice()
    values[0]+=id===141?' 2027':' · Exemple personnalisé'
    assert.equal(pool.check(values),undefined)
    const changed=generate({...options,practice:{key:pool.key,ids:[7],edits:{7:{values}}}})
    assert.ok(render(changed).includes(values[0]),id)
  }
  for(const id of [4,6,7,8,11,16]){
    const f=generate({part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids:[id]}})
    assert.equal(f.session.tasks[0].id,id)
    assert.doesNotMatch(render(f),/fm-agenda/)
    assert.notEqual(render(f,true),render(f))
  }
})
