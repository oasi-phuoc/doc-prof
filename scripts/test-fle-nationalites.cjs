const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root+'/src/fle/catalog')
const { fleMenu } = load(root+'/src/fle/activity-menu')
const { vocabulary, wordBank, unitFor, stepTitle } = load(root+'/src/fle/dossier/parcours')
const { describe } = load(root+'/src/fle/entrainement/lexique')
const { Dossier } = load(root+'/src/fle/dossier/Dossier')
const { generateFle } = load(root+'/src/fle/generate')
const { defaultPage } = load(root+'/src/math/catalog')
const { fleExerciseChoices, selectedFlePages } = load(root+'/src/components/generator/fle-selection')
const topic='fle-a1-l01'
function lesson(unit) {
  const anchor=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const base={...defaultPage('fle-a1'),topic,exerciseType:anchor.id}
  const active=fleMenu(anchor,base)
  // Ces tests relisent les anciennes sélections avec le générateur courant.
  const menu={...active,items:[...active.items.filter(i=>i.category!=='Grammaire'),...active.archives]}
  const select=(picks,block=base)=>selectedFlePages('fle-a1',block,picks,()=>({}))
  const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson:anchor.lesson,face,correction}))
  return {anchor,base,menu,select,render}
}
const faces=page=>generateFle(page,42).items.map(item=>item.flePage.dossier)
const national=lesson('nationalites')
const {anchor,menu,select,render}=national
const words=vocabulary(anchor.lesson,menu.unit)
assert.deepEqual(words.map(c=>c.word),['la Suisse','la France','l’Allemagne','l’Italie','l’Autriche','le Liechtenstein',
  'l’Ukraine','l’Afghanistan','la Syrie','la Somalie','la Turquie','la Russie','l’Érythrée','le Portugal','l’Espagne'])
assert.equal(new Set(wordBank(anchor.lesson,menu.unit).map(c=>c.word)).size,52)
for (const word of words) {
  assert.ok(existsSync(root+'/public'+word.image),word.image)
  assert.ok(describe(word).pair && describe(word).phrase.includes('~'),word.word)
}
const {audioGroup,audioSelection}=load(root+'/src/fle/vocabulaire/groupe')
const group=audioGroup(audioSelection(menu.unit,words))
assert.deepEqual(group.labels,words.map(w=>w.word))
assert.deepEqual(group.tracks.slice(2),words.map(w=>w.audio))
assert.ok(group.tracks.every(t=>existsSync(root+'/public'+t)))
const choices=fleExerciseChoices(menu)
assert.equal(choices.vocabulary[0].id,'lexique')
assert.deepEqual(choices.items.filter(i=>i.category==='Grammaire').slice(0,5).map(i=>i.id),
  ['map','origine-choix','origine-trou','origine-pays','origine-portrait'])
for(const id of ['origine-choix','origine-trou']){
  const [page]=select([{id}])
  const [face]=faces(page)
  assert.equal(face.grammarBatch.length,9)
  assert.equal((render(face).match(/<section/g)||[]).length,9)
  assert.notEqual(render(face),render(face,true))
}
assert.ok(choices.initial.has('map'))
for (const list of [words,words.slice(7)]) {
  const [map,lexicon]=select([{id:'map'},{id:'lexique'}],{...national.base,fleVocabulary:{unit:menu.unit,words:list}}).flatMap(faces)
  assert.ok(map.map && !lexicon.map)
  assert.equal(stepTitle(map),'Théorie · Dire sa provenance')
  assert.doesNotMatch(render(map),/gare|Un lieu garde/)
  assert.match(render(map),/Je viens <b>du<\/b> Liechtenstein/)
  assert.equal(render(lexicon).match(/<figure/g).length,list.length)
}
const greetings=lesson('salutations')
for (const current of [national,greetings]) {
  for (const syllableColumns of [undefined,1,2]) {
    const pages=current.select([{id:'vocabulaire-3',syllableColumns}]).flatMap(faces)
    assert.equal(pages.length,1)
    const html=pages.map(f=>current.render(f)).join('')
    assert.ok(html.includes('data-columns="'+(syllableColumns??1)+'"'))
    assert.equal(html.match(/class="va-puzzle"/g).length,current===national?15:12)
  }
}
for (const page of greetings.select(greetings.menu.items.filter(i=>i.options?.training))) {
  for (const face of faces(page)) {
    assert.doesNotMatch(greetings.render(face,true),/undefined|NaN|~/)
  }
}
console.log('FLE A1 · carte, 15 pays, salutations et deux présentations des syllabes vérifiés.')

const { etreFormats, etreRange, etreRows }=load(root+'/src/fle/grammaire/etre')
const { selectionFor,theoryFor }=load(root+'/src/components/generator/fle-selection')
const { redrawDossier }=load(root+'/src/fle/dossier/worksheet')
for (const jobs of [false,true]) {
const {menu,select,render}=lesson(jobs?'metiers':'nationalites')
const choices=fleExerciseChoices(menu)
const exercises=choices.items.filter(i=>i.options?.etre)
assert.deepEqual(exercises.map(i=>i.options.etre),Object.keys(etreFormats))
assert.ok(!menu.items.some(i=>/fle-a1-l01-[12]-(scenes|text|write|drill)$/.test(i.id)))
const sentences=new Set()
for (const item of exercises) {
  assert.ok(choices.initial.has(item.id))
  assert.equal(theoryFor(choices.items,item).id,jobs?'fle-a1-l01-2-theory':'fle-a1-l01-1-theory')
  const format=item.options.etre
  const {max}=etreRange(format)
  const [page]=select([{id:item.id,quantity:max}])
  const copy=JSON.parse(JSON.stringify(page))
  assert.equal(selectionFor('fle-a1',copy).current.id,item.id)
  const {draw}=copy.fleDossier
  const rows=etreRows(format,draw,jobs)
  assert.equal(rows.length,max)
  assert.ok(max>=50)
  assert.equal(new Set(rows.map(r=>r.sentence??r.word??[r.subject,r.verb,r.end].join(' '))).size,max)
  assert.notDeepEqual(etreRows(format,redrawDossier(copy.fleDossier,1,0,'fle:grammaire-0',menu.unit).draw,jobs),rows)
  const sheets=faces(copy)
  assert.equal(sheets.length,1)
  for (const face of sheets) {
    const print=render(face),key=render(face,true)
    const batch=rows.slice(0,face.grammarBatch.length)
    assert.equal((print.match(/<section/g)||[]).length,batch.length)
    assert.doesNotMatch(print,/<h2|<h3|fd-key|✓|<u>/)
    assert.notEqual(print,key)
    if (format==='images') {
      assert.equal((key.match(/✓/g)||[]).length,batch.length)
      assert.equal(new Set(batch.slice(0,18).flatMap(r=>r.images)).size,54)
    }
    for (const row of batch) {
      if (format==='images') {
        assert.equal(row.images.filter(src=>src===row.file).length,1)
        assert.ok(key.includes('<img src="/lib/images/grammaire/fle/roles/'+row.file+'.webp" alt=""/><span class="tcf-case fle-answer-box is-filled" aria-hidden="true">✓</span>'))
        assert.ok(existsSync(root+'/public/lib/images/grammaire/fle/roles/'+row.file+'.webp'))
      } else if (format==='phrase') {
        assert.match(key,/D’autres phrases sont possibles/)
        assert.ok(row.model.includes(row.word) && (jobs ? /(?:J’ai| (?:as|a|avons|avez|ont)) / : / (suis|es|est|sommes|êtes|sont) /).test(row.model))
        assert.ok(key.includes(row.model))
      } else {
        const text=[row.subject,row.verb,row.end].join(' ').replace('’ ','’')
        assert.ok(!sentences.has(text))
        sentences.add(text)
        if (format==='choix') {
          assert.equal(new Set(row.choices).size,3)
          assert.ok(key.includes('<u>'+row.verb+'</u>') && key.includes(text))
        } else assert.ok(key.includes('class="fd-key">'+row.verb+'</b>'))
      }
    }
  }
}
}
console.log('Être et avoir · 8 banques, tirages, images, réponses et modèles vérifiés.')

const { countryRows, profileRows, originRange }=load(root+'/src/fle/grammaire/origine')
const { practicePool }=load(root+'/src/fle/comprehension/practice-pool')
for(const mode of ['pays','portrait']) {
  const id='origine-'+mode
  assert.equal(theoryFor(choices.items,choices.items.find(c=>c.id===id)).id,'map')
  const {max,value}=originRange(undefined,mode)
  const [page]=select([{id}])
  assert.equal(selectionFor('fle-a1',page).current.id,id)
  const [face]=faces(page)
  assert.equal(face.grammarBatch.length,value)
  const bank=practicePool(anchor.lesson,face)
  assert.equal(bank.key,'origin-'+mode)
  assert.equal(bank.values.length,max)
  assert.equal(bank.defaults.length,value)
  const full=faces(select([{id,quantity:max}])[0])[0]
  const sheet=render(full)
  const key=render(full,true)
  assert.doesNotMatch(key,/undefined|NaN|…|\.\.\./)
  const images=Array.from(sheet.matchAll(/<img [^>]*src="([^"]+)"/g),m=>m[1])
  assert.equal(new Set(images).size,max+1)
  for(const src of images) assert.ok(existsSync(root+'/public'+src),src)
  assert.equal((sheet.match(/class="fle-line"/g)??[]).length,mode==='pays'?max:max*3)
  if(mode==='pays'){
    assert.equal(max,48)
    assert.equal(value,9)
    assert.match(sheet,/Je viens de France\./)
    assert.doesNotMatch(sheet,/Je viens (du Maroc|d’Italie|de Suisse)\./)
    assert.match(key,/Je viens du Maroc\./)
    assert.match(key,/Je viens d’Italie\./)
    assert.match(key,/Je viens de Suisse\./)
    assert.doesNotMatch(key,/d’ |Je viens de (la |le |l’)/)
    assert.equal(new Set(countryRows(2).slice(0,3).map(r=>r.form)).size,3)
    assert.ok(countryRows(5).every(c=>!c.word.startsWith('les ') && c.word!=='la France'))
  } else {
    assert.equal(max,12)
    assert.equal(value,2)
    assert.match(sheet,/Elle s’appelle Fatima Amrani\./)
    assert.match(sheet,/Elle vient du Maroc\./)
    assert.match(sheet,/Elle a 26 ans\./)
    assert.doesNotMatch(key,/Nationalité|Elle est marocaine/)
    assert.equal(sheet.match(/s’appelle/g).length,1)
    assert.equal(key.match(/s’appelle/g).length,max+1)
    assert.match(key,/Il vient d’Italie\./)
    assert.match(key,/Il a 58 ans\./)
    assert.match(key,/Elle vient de Suisse\./)
    assert.match(key,/Elle a 53 ans\./)
    for(let seed=0;seed<40;seed++) {
      const [a,b]=profileRows(seed)
      assert.notEqual(a.subject,b.subject)
      assert.notEqual(a.card.form,b.card.form)
    }
    const index=bank.values.findIndex(v=>v[0]==='Inès')
    const practice={key:bank.key,ids:[index],edits:{[index]:{values:['Aïcha','Portugal']}}}
    const edited=render({...face,options:{...face.options,practice},grammarBatch:{offset:0,length:1,total:1}},true)
    assert.match(edited,/Elle s’appelle Aïcha Berger\./)
    assert.match(edited,/Elle vient du Portugal\./)
    assert.doesNotMatch(edited,/Elle est portugaise\./)
  }
}
console.log('Provenance · modèles, 48 pays, 12 portraits, fiches élèves, modifications et corrigés vérifiés.')

const {accordRows,changeForm}=load(root+'/src/fle/grammaire/accords-a1')
const trades=load(root+'/src/fle/vocabulaire/metiers.json')
const careers=lesson('metiers')
const jobCards=vocabulary(careers.anchor.lesson,'metiers')
assert.deepEqual(jobCards.map(c=>c.word),[
  'un cuisinier','un serveur','un coiffeur','un livreur','un vendeur','un caissier',
  'un mécanicien','un chauffeur','un enseignant','un employé de bureau','un boulanger',
  'un boucher','un contrôleur','un pompier','un policier',
])
const pictures=trades.flatMap(t=>t.pictures.map(p=>p.src))
assert.equal(new Set(pictures).size,30)
assert.deepEqual(jobCards.map(c=>c.image),trades.map(t=>t.pictures[0].src))
for(const file of pictures) assert.ok(existsSync(root+'/public'+file),file)
for(const id of [27,28,29,31,32,33,34]) assert.ok(!careers.menu.items.some(i=>i.id==='vocabulaire-'+id))
for(const current of [national,careers]){
  const jobs=current===careers
  const {menu,select,render}=current
  const section=jobs?'Les noms de métiers':'Les adjectifs de nationalité'
  const formats=menu.items.filter(i=>i.section===section && i.category==='Grammaire')
  const list=['tableau','choix','fin','genre','image','portrait','ordre']
  assert.deepEqual(formats.map(i=>i.id),['theorie',...(jobs?['articles','tableau','genre','nombre','choix','fin','image','portrait','ordre']:list).map(id=>'accord-'+id)])
  for(const item of formats.slice(1)){
    assert.equal(theoryFor(menu.items,item).id,'theorie')
    const [page]=select([{id:item.id}])
    assert.equal(selectionFor('fle-a1',page).current.id,item.id)
    const [face]=faces(page)
    const question=render(face),answer=render(face,true)
    const count=face.grammarBatch.length
    assert.notEqual(question,answer)
    assert.doesNotMatch(question,/fd-key|is-filled|undefined|NaN|<u>/)
    assert.doesNotMatch(answer,/undefined|NaN/)
    const mode=item.options.accordA1
    if(mode==='tableau'){
      assert.equal((question.match(/fle-answer-box/g)||[]).length,count*4)
      assert.equal((answer.match(/is-filled/g)||[]).length,count*2)
    }
    if(mode==='choix'){
      assert.equal((answer.match(/<u>/g)||[]).length,count)
      assert.doesNotMatch(question,/→|fle-line/)
    }
    if(['genre','nombre','articles'].includes(mode)){
      assert.equal(count,6)
      assert.equal((question.match(/fa-transform/g)||[]).length,12)
      const [short]=faces(select([{id:item.id,quantity:5}])[0])
      assert.equal((render(short).match(/fa-transform/g)||[]).length,10)
    }
    if(mode==='image') assert.equal((question.match(/<img /g)||[]).length,count)
    if(mode==='portrait'){
      assert.equal((question.match(/class="fle-line"/g)||[]).length,(jobs?3:4)*count)
      if(jobs) assert.match(answer,/Objet/)
      else {
        assert.match(answer,/Bonjour, comment allez-vous/)
        assert.match(answer,/Salut, comment ça va/)
        assert.match(answer,/Je viens /)
        assert.match(answer,/Je suis /)
      }
    }
    if(mode==='ordre')assert.match(question,/phrase-order-block/)
  }
  for(let seed=1;seed<=50;seed++){
    const pool=jobs?jobCards:words
    const rows=accordRows(jobs,pool,'choix',seed,9)
    assert.equal(new Set(rows.map(r=>r.form)).size,4)
    for(const r of rows){
      assert.equal(r.stem+r.ending+r.tail,r.answer)
      assert.equal(new Set(r.choices).size,3)
      assert.ok(r.choices.includes(r.answer))
      assert.ok(pool.some(c=>c.word===r.word))
      assert.deepEqual(changeForm(r,'genre',0,false),changeForm(r,'genre',0,true).reverse())
    }
  }
}
console.log('Faire connaissance · les 30 portraits et les exercices d’accord sont vérifiés.')
