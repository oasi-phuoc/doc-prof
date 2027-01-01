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
const unit='a1-l03'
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
const {cartons}=get('grammaire/a1/cartons')
const {pratiqueCartons,courtes}=get('grammaire/a1/atelierCartons')
const {theoryFor}=get('../components/generator/fle-selection')
const {dossierPages}=get('dossier/worksheet')
const ateliers=menu.filter(m=>m.options?.training && m.options.training.ids[0]<181)

test('A1.5.1 · chaque exercice retrouve la bonne théorie, les anciennes séances se rouvrent',()=>{
  assert.deepEqual(menu.map(m=>m.id),['theorie','grammaire-171','grammaire-172','theorie-inviter-repondre',
    'grammaire-173','grammaire-174','grammaire-175','grammaire-176',
    'theorie-fete-classe','grammaire-181','grammaire-182','grammaire-183','grammaire-184','grammaire-185'])
  assert.match(render(generate(menu[0].options)),/Sami/)
  assert.match(render(generate(menu[3].options)),/veux/)
  for(const m of ateliers)assert.equal(theoryFor(menu,m),m.options.training.ids[0]<173?menu[0]:menu[3])
  const dossier=dossierPages(page,activity.lesson,unit)
  assert.deepEqual(dossier.filter(p=>p.fleDossier.part==='theorie').map(p=>p.fleDossier.step.notion),
    ['inviter-qui','inviter-repondre','fete-classe'])
  const complet=dossierPages(page,activity.lesson,unit,{training:{subject:'grammaire'}})
  assert.deepEqual(complet.map(p=>p.fleDossier.step.session.tasks[0].id),[171,172,173,174,175,176,181,182,183,184,185])
  const ancienne=generate({part:'theorie',grammarRevision:2})
  assert.equal(ancienne.notion,undefined)
  for(const id of [4,6,7,8,11,16]){
    const f=generate({part:'grammaire',grammarRevision:2,training:{subject:'grammaire',ids:[id]}})
    assert.equal(f.session.tasks[0].id,id)
    assert.doesNotMatch(render(f),/fi-invitations/)
    assert.notEqual(render(f,true),render(f))
  }
})

test('A1.5.1 · cinquante occasions, deux horaires comparables et deux autres jours libres',()=>{
  assert.equal(new Set(cartons.map(c=>c.occasion)).size,50)
  for (const c of cartons) {
    assert.notEqual(c.auteur,c.destinataire)
    assert.equal(new Set([c.jour,c.autre,c.encore]).size,3)
    assert.ok(c.h>=9&&c.h<=20)
  }
  for(const draw of [1,20,482]){
    const vues=new Set()
    for(const {options} of ateliers){
      const id=options.training.ids[0]
      const {pool,select}=pratiqueCartons(id,draw)
      for(const r of select().slice(0,pool.defaults.length)){
        assert.equal(vues.has(r.ref),false)
        vues.add(r.ref)
      }
      for (const r of select()) {
        const [a,b,c,d]=r.texte
        const source=cartons[r.ref-1]
        assert.equal(pool.check(r.texte),undefined)
        if(id===171)assert.ok(a!==b&&c!==d)
        if(id===173||id===174){
          assert.ok(a.includes('à '+source.h+' h'))
          assert.ok(b.includes('de '+(source.h-1)+' h à '+(source.h+2)+' h'))
          assert.equal(c,courtes[Number(b.includes('travaille'))])
        }
        if(id===176)assert.ok(a.includes(b)&&b!==c&&b!==d&&c!==d)
      }
    }
  }
})

test('A1.5.1 · sélection, modification, quantité et corrigé des six ateliers',()=>{
  for(const {options} of ateliers){
    const id=options.training.ids[0]
    const {value,max}=grammarRange(unit,id)
    const pool=practicePool(activity.lesson,generate(options))
    assert.equal(pool.values.length,50)
    assert.equal(max,50)
    assert.equal(pool.defaults.length,value)
    for(const quantity of [1,value,max]){
      const f=generate({...options,training:{...options.training,quantity}})
      const a=render(f),b=render(f,true)
      assert.notEqual(a,b)
      assert.equal(new Set(a.match(/data-case="[^"]+"/g)).size,quantity,id)
      assert.deepEqual(a.match(/data-case="[^"]+"/g),b.match(/data-case="[^"]+"/g))
      if(id===171)assert.equal(a.match(/class="fle-blank"/g).length,4*quantity)
      if(id===173)assert.ok(b.includes(' peut venir.')&&b.includes(' ne peut pas venir.'))
      if(id===172)assert.equal(a.match(/Quelle occasion \?/g).length,1)
      if(id===175)assert.ok(b.includes('Tu veux venir')&&b.includes('Vous voulez venir'))
      if(id===176)assert.ok(b.includes('Merci ! Je ne peux pas venir')&&b.includes('Ou « On se voit'))
    }
    const values=pool.values[1].slice()
    values[0]='Démonstration · '+values[0]
    assert.equal(pool.check(values),undefined)
    const changed=generate({...options,practice:{key:pool.key,ids:[1],edits:{1:{values}}}})
    assert.ok(render(changed).includes(values[0]),id)
  }
})
test('A1.5.2 · cinq activités, cinquante préparatifs, images et réponses distinctes',()=>{
  const {preparatifs,pratiqueFete}=get('grammaire/a1/preparatifs')
  const {existsSync}=require('node:fs')
  assert.equal(new Set(preparatifs.map(t=>t.verbe+' '+t.objet)).size,50)
  const theorie=menu.find(m=>m.id==='theorie-fete-classe')
  assert.match(render(generate(theorie.options)),/installons/)
  for(const t of preparatifs)assert.ok(existsSync(root+'/public'+t.image),t.image)
  for(const draw of [7,25,102]){
    const vus=new Set()
    for(const id of [181,182,183,184,185]){
      const item=menu.find(m=>m.id==='grammaire-'+id)
      assert.equal(theoryFor(menu,item),theorie)
      const {pool,select}=pratiqueFete(id,draw)
      const rows=select()
      assert.equal(new Set(rows.map(r=>r.texte.join('|'))).size,50)
      for(const r of rows.slice(0,pool.defaults.length)){
        assert.ok(!vus.has(r.ref))
        vus.add(r.ref)
      }
      for(const r of rows){
        const [a,b,c,d]=r.texte
        assert.equal(pool.check(r.texte),undefined)
        if(id===181)assert.notEqual(b.split(' ')[0].replace(/^.*?(ons|ez|es|ent|e)$/,'$1'),d.split(' ')[0].replace(/^.*?(ons|ez|es|ent|e)$/,'$1'))
        if(id===182)assert.ok(b.startsWith(d.slice(0,-2)))
        if(id===183)assert.ok(b.startsWith(c+' ') && b.includes('ent '))
        if(id===184)assert.equal(d.split(' ').filter((w,j)=>w!==b.split(' ')[j]).length,1)
        if(id===185){
          assert.match(b,/^(J’|Je )/)
          assert.match(d,/^Nous \S+ons /)
        }
      }
      if(draw!==7)continue
      for(const quantity of [1,grammarRange(unit,id).value,50]){
        const f=generate({...item.options,training:{...item.options.training,quantity}})
        const eleve=render(f),prof=render(f,true)
        assert.equal( practicePool(activity.lesson,f).values.length,50)
        assert.notEqual(eleve,prof)
        const cles=s=>s.match(/data-case="fete\/[^"]+"/g)
        assert.equal(new Set(cles(eleve)).size,quantity)
        assert.deepEqual(cles(eleve),cles(prof))
        if(id===182)assert.equal(eleve.match(/<img /g).length,quantity)
      }
      const values=pool.values[19].slice()
      values[0]='Consigne adaptée · '+values[0]
      const edited=generate({...item.options,practice:{key:pool.key,ids:[19],edits:{19:{values}}}})
      assert.ok(render(edited).includes(values[0]))
      assert.ok(render(edited,true).includes(values[0]))
    }
  }
})
