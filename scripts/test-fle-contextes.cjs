const {test} = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const {createElement} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const {root,load} = require('./gattegno-loader.cjs')
const get = path=>load(root+'/src/'+path)
const {fleTypes,fleTopics} = get('fle/catalog')
const {unitTitles,unitFor,stepTitle} = get('fle/dossier/parcours')
const {redrawDossier} = get('fle/dossier/worksheet')
const {fleExerciseChoices,selectedFlePages,selectionFor} = get('components/generator/fle-selection')
const {defaultPage} = get('math/catalog')
const {buildWorksheets} = get('math/generate')
const {fitFleSheet} = get('fle/pagination')
const {generateFle} = get('fle/generate')
const {contextItems} = get('fle/grammaire/contextes')
const {ContextSheet} = get('fle/grammaire/contextes/ContextSheet')
const {practicePool,withPractice} = get('fle/comprehension/practice-pool')
const goals = get('fle/grammaire/contextes/objectifs.json')
const {variantes} = get('fle/grammaire/contextes/variantes')

function lesson(topic,unit='') {
  const activity=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  assert.ok(activity,topic+' · '+unit)
  const domain=topic.slice(0,6)
  const block={...defaultPage(domain),topic,exerciseType:activity.id}
  const menu=selectionFor(domain,block)
  const {items,initial}=fleExerciseChoices(menu)
  const contexts=items.filter(x=>x.options?.context)
  const make=(picks,base=block)=>selectedFlePages(domain,base,picks,()=>({}))
  return {domain,activity,contexts,initial,make}
}
const faceOf=page=>generateFle(page,0).items[0].flePage.dossier
const render=(face,correction=false)=>renderToStaticMarkup(createElement(ContextSheet,{face,correction}))
const cases=html=>Array.from(html.matchAll(/data-case="([^"]+)"/g),m=>m[1])

test('A1 à B1 · 100 objectifs en contexte et 91 objectifs archivés avec leurs corrigés',()=>{
  const archives={
    'a1-l12':['G065','G066'],viennoiseries:['G067'],patisseries:['G068'],recette:['G069'],
    'a1-l11':['G062'],boissons:['G063'],marche:['G064'],
    'a1-l10':['G056'],cadeaux:['G057'],couleurs:['G058'],accessoires:['G059'],matieres:['G060'],tenue:['G061'],
    'a1-l20':['G100'],musees:['G101'],lieuxCulturels:['G102'],artistes:['G103'],
    'a1-l16':['G086'],billets:['G087'],voiture:['G088'],autocar:['G089'],'a1-l17':['G090'],bagages:['G091'],formalites:['G092'],'a1-l18':['G093'],pension:['G094'],chambre:['G095'],paysages:['G096'],meteo:['G097'],'a1-l19':['G098','G099'],
    outilsBureau:['G052','G053'],'a1-l09':['G054'],entreprise:['G055'],
    'a1-l15':['G083'],itineraire:['G084'],lieuxVille:['G085'],
    'a1-l14':['G077','G078'],medicaments:['G079'],soins:['G080'],blessures:['G081'],garde:['G082'],
    'a1-l13':['G072'],consultation:['G073'],symptomes:['G074'],soignants:['G075'],centres:['G076'],
    monCorps:['G070'],monVisage:['G071'],'a1-l02':['G012'],parente:['G013'],descriptionLieu:['G015','G016'],portrait:['G017'],
    caractere:['G018'],dateInvitation:['G019','G020'],mois:['G021'],saisons:['G022'],heureInvitation:['G023'],'a1-l03':['G024','G025'],buffet:['G026'],
    adresse:['G027'],logements:['G028'],'a1-l04':['G029','G030','G031'],
    'a1-l05':['G032','G033'],reparateurs:['G034'],pannes:['G035'],
    'a1-l06':['G036'],qualites:['G037'],voisinage:['G038'],animaux:['G039'],vieClasse:['G040'],
    'a1-l07':['G041','G042'],campus:['G043'],materiel:['G044'],devoirs:['G045'],inscription:['G046'],
    tempsJournee:['G047'],rituels:['G048'],'a1-l08':['G049'],troisRepas:['G050'],quotidien:['G051']}
  const seen=new Set(),banks=new Set(),prompts=new Set()
  const totals={}
  for(const {id:topic} of fleTopics) {
    if(topic==='fle-b1-communication')continue
    for(const [unit] of unitTitles(topic)??[['']]) {
      const {domain,activity,contexts,initial,make}=lesson(topic,unit)
      const expected=goals.filter(g=>g.unit===(unit||topic))
      const saved=archives[unit]
      assert.ok(expected.length,unit||topic)
      assert.deepEqual(contexts.map(x=>x.options.context),saved?[]:expected.map(g=>g.id))
      if(saved)assert.deepEqual(expected.map(g=>g.id),saved)
      assert.ok(contexts.every(x=>x.category==='Grammaire' && !initial.has(x.id)))
      const pages=saved?saved.map(context=>({...defaultPage(domain),topic,exerciseType:activity.id,
        fleDossier:{part:'grammaire',context}})):make(contexts)
      assert.equal(pages.length,expected.length)
      for(const [i,config] of pages.entries()) {
        const {id,title}=expected[i]
        assert.equal(config.fleDossier.context,id)
        const current=selectionFor(domain,config).current
        if(saved)assert.equal(current.options.context,id)
        else assert.equal(current.id,contexts[i].id)
        const sheet=buildWorksheets([JSON.parse(JSON.stringify(config))],13)[0]
        assert.equal(sheet.fleNumbering.title,'Exercice 1',id)
        const face=sheet.items[0].flePage.dossier
        assert.equal(face.unit,unit||topic)
        assert.equal(stepTitle(face),title)
        const pool=practicePool(activity.lesson,face)
        assert.deepEqual(pool.defaults,[0,1])
        assert.equal(pool.questions.length,2+(variantes[id]?.length??0))
        assert.ok(!banks.has(pool.key))
        banks.add(pool.key)
        seen.add(face.unit)
        if(!saved)totals[domain]=(totals[domain]??0)+1
        const student=render(face),key=render(face,true)
        assert.deepEqual(cases(student),[id+'-A',id+'-B'])
        assert.deepEqual(cases(student),cases(key))
        assert.doesNotMatch(student,/fd-key|fc-note|undefined|NaN|___|\[[^\]]+\]/)
        assert.equal((key.match(/fc-note/g)??[]).length,2)
        assert.match(key,/fd-key/)
        for(const [prompt,answer,heading,note] of pool.values) {
          assert.ok(prompt && answer && heading && note,id)
          const text=prompt.toLowerCase().replace(/[^\p{L}0-9]+/gu,'')
          assert.ok(!prompts.has(text),prompt)
          prompts.add(text)
        }
        const renewed=redrawDossier(config.fleDossier,7,0)
        const changed=faceOf({...config,fleDossier:renewed})
        assert.notDeepEqual(cases(render(changed)),cases(student),id)
        assert.deepEqual(cases(render(changed)),cases(render(changed,true)),id)
        assert.deepEqual(contextItems(renewed),contextItems(JSON.parse(JSON.stringify(renewed))))
        const second=redrawDossier(renewed,7,0)
        assert.notDeepEqual(contextItems(second),contextItems(renewed),id)
      }
    }
  }
  assert.deepEqual(totals,{'fle-a1':12,'fle-a2':66,'fle-b1':22})
  assert.equal(seen.size,155)
  assert.equal(banks.size,191)
  assert.equal(prompts.size,382+Object.values(variantes).flat().length)
})

test('B1 · la bibliothèque propose des renvois aux 22 séries, sans recopier les banques',()=>{
  const {contexts,make}=lesson('fle-b1-communication')
  assert.equal(contexts.length,22)
  const pages=make(contexts)
  assert.equal(pages.length,22)
  for(const page of pages) {
    const face=faceOf(page)
    const original=lesson(face.unit).make([{id:'contexte-'+face.options.context}])[0]
    assert.equal(render(face),render(faceOf(original)))
    assert.equal(render(face,true),render(faceOf(original),true))
    assert.equal(selectionFor('fle-b1',page).current.options.context,face.options.context)
  }
})

test('Sélection, corrections de la personne enseignante et coupures entre les tâches',()=>{
  const {make,activity}=lesson('fle-a1-l01','salutations')
  const [page]=make([{id:'contexte-G001'}])
  const face=faceOf(page)
  const pool=practicePool(activity.lesson,face)
  const values=['Au café, saluez votre ami.','Salut !','Au café','Adressez-vous à un ami.']
  const practice={key:pool.key,ids:[1,0,3,2],edits:{1:{values}}}
  const fleDossier=withPractice(page.fleDossier,face,practice)
  const [config]=make([{id:'contexte-G001'}],{...page,fleDossier})
  const sheet=buildWorksheets([config],5)[0]
  const faces=fitFleSheet(sheet,s=>s.items[0].flePage.dossier.grammarBatch.length<=2).map(s=>s.items[0].flePage.dossier)
  assert.equal(faces.length,2)
  for(const correction of [false,true]) {
    const html=faces.map(f=>render(f,correction)).join('')
    assert.deepEqual(cases(html),['G001-B','G001-A','G001-4','G001-3'])
    assert.ok(html.includes(values[0]))
    assert.equal(html.includes(values[3]),correction)
  }
  assert.equal(render(face).includes(values[0]),false)
  assert.deepEqual(redrawDossier(fleDossier,18,0).practice.edits,practice.edits)
  const one=withPractice(fleDossier,face,{...practice,ids:[1]})
  assert.deepEqual(cases(render(faceOf({...config,fleDossier:one}))),['G001-B'])
})

test('Nationalités · modèle séparé, drapeaux et cartes de Fatima et Luca',()=>{
  const {make}=lesson('fle-a1-l01','nationalites')
  const [country,profile]=make([{id:'contexte-G005'},{id:'contexte-G008'}]).map(faceOf)
  const flags=render(country),people=render(profile)
  assert.equal((flags.match(/<img /g)??[]).length,4)
  assert.ok(flags.includes('Je viens de France.') && !flags.includes('Je viens du Maroc.'))
  assert.ok(render(country,true).includes('Je viens du Maroc.'))
  assert.ok(people.includes('Fatima') && people.includes('Luca') && !people.includes('Il vient d’Italie.'))
  assert.match(people,/Elle est marocaine\./)
  assert.equal((people.match(/<dt>Nationalité<\/dt>/g)??[]).length,2)
  assert.doesNotMatch(people,/<dt>Âge<\/dt>|Il est italien\./)
  const answers=Array.from(render(profile,true).matchAll(/<span class="fd-key">([^<]+)<\/span>/g),m=>m[1])
  assert.equal(answers.length,3)
  assert.equal(answers.join(' '),contextItems(profile.options)[0].answer)
  for(const [,path] of (flags+people).matchAll(/<img [^>]*src="([^"]+)"/g))assert.ok(fs.existsSync(root+'/public'+path),path)
})

test('A2 · chaque groupe à remettre en ordre reste entier dans les deux versions, même après modification',()=>{
  for (const [id,unit,sizes] of [['G106','paiementA2',[3,3]],['G109','savA2',[5]]]) {
    const {make,activity}=lesson('fle-a2-l01',unit)
    const [page]=make([{id:'contexte-'+id}])
    const face=faceOf(page)
    const pool=practicePool(activity.lesson,face)
    const row=pool.values[0]
    const practice={key:pool.key,ids:[0],edits:{0:{values:[...row]}}}
    practice.edits[0].values[0]='Au magasin. '+row[0]
    const fleDossier=withPractice(page.fleDossier,face,practice)
    const edited=faceOf(JSON.parse(JSON.stringify({...page,fleDossier})))
    for(const f of [face,edited]) for(const correction of [false,true]) {
      const html=render(f,correction)
      const groups=Array.from(html.matchAll(/class="fc-labels" data-count="(\d+)"/gu),m=>Number(m[1]))
      assert.deepEqual(groups,sizes,id)
      assert.equal(html.includes('Au magasin.'),f===edited)
      assert.equal(html.includes(row[1]),correction)
      assert.doesNotMatch(html,/\[|\]|<span>[,.?!]<\/span>/)
    }
  }
})
