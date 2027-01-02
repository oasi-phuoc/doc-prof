const {test} = require('node:test')
const assert = require('node:assert/strict')
const {createElement} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const {root,load} = require('./gattegno-loader.cjs')
const get = path=>load(root+'/src/'+path)
const {fleTypes} = get('fle/catalog')
const {defaultPage} = get('math/catalog')
const {buildWorksheets} = get('math/generate')
const {vocabulary,wordBank,unitFor,stepTitle} = get('fle/dossier/parcours')
const {Dossier} = get('fle/dossier/Dossier')
const {clockPractice,clockTitles} = get('fle/vocabulaire/cadrans')
const {timeThemes} = get('fle/vocabulaire/temps')
const {practicePool,withPractice} = get('fle/comprehension/practice-pool')
const {selectionFor,selectedFlePages,fleExerciseChoices} = get('components/generator/fle-selection')
const {describe} = get('fle/entrainement/lexique')
const {phrases} = get('fle/entrainement/textes')
const {phraseTokens} = get('fle/entrainement/SentenceOrder')
const classes = get('fle/entrainement/classes-mots.json')
const domain='fle-a1',topic='fle-a1-l22'
const activity = fleTypes.find(a=>a.topic===topic && unitFor(a)==='heureInvitation')
const block = {...defaultPage(domain),topic,exerciseType:activity.id}
const {lesson}=activity
const labels = unit=>vocabulary(lesson,unit).map(w=>w.word)
const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson,face,correction}))

test('A1.4 · calendrier, mois, fêtes et cadrans',()=>{
  assert.equal(timeThemes.dateInvitation.title,'Le calendrier')
  assert.deepEqual(labels('dateInvitation'),['le calendrier','l’année','le mois','le jour','la semaine','le week-end',
    'lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'])
  const reperes=wordBank(lesson,'dateInvitation').filter(c=>c.optional)
  assert.deepEqual(reperes.map(c=>c.word),['aujourd’hui','demain','hier'])
  assert.ok(reperes.every(c=>c.audio && c.image))
  assert.equal(new Set(reperes.map(c=>c.image)).size,3)
  const jetons=phraseTokens('aujourd’hui','Nous sommes lundi aujourd’hui.',0)
  assert.deepEqual(jetons.at(-1),{text:'aujourd’hui',category:'adverbe'})
  assert.equal(labels('mois').length,12)
  assert.deepEqual(labels('saisons').slice(-2),['Halloween','la Saint-Valentin'])
  assert.deepEqual(wordBank(lesson,'saisons').filter(w=>w.optional).map(w=>w.word),['la Toussaint','la Pentecôte'])
  assert.equal(labels('heureInvitation')[3],'l’heure')
  for (const unit of Object.keys(timeThemes)) for (const word of wordBank(lesson,unit)) {
    assert.ok(word.image,word.word)
    assert.doesNotMatch(word.word,/désalpe|Saint-Nicolas|pile/)
    const card=describe(word)
    const examples=phrases(card).map(p=>p.split(/(?<=[.!?]) +/).find(s=>s.includes('~')).replace('~',card.bare))
    assert.ok(new Set(examples).size>=5,word.word)
    assert.equal(examples.length,classes[word.word].length,word.word)
    examples.forEach((s,i)=>assert.equal(phraseTokens(word.word,s,i).length,classes[word.word][i].length,s))
  }
})

for(const [mode,title] of Object.entries(clockTitles))test('A1.4.4 · '+title,()=>{
  const {items,vocabulary,initial}=fleExerciseChoices(selectionFor(domain,block))
  const item=items.find(i=>i.options?.clockReading===mode)
  assert.ok(vocabulary.includes(item) && initial.has(item.id))
  assert.ok(items.indexOf(item)<items.findIndex(i=>i.category==='Grammaire'))
  assert.equal(item.label,title)
  const pages=selectedFlePages(domain,block,[{id:item.id,quantity:7}],()=>({}))
  assert.equal(pages.length,1)
  assert.equal(selectionFor(domain,pages[0]).current.id,item.id)
  const [face]=buildWorksheets(pages,37).map(page=>page.items[0].flePage.dossier)
  assert.equal(stepTitle(face),title)
  const pool=practicePool(lesson,face)
  assert.equal(pool.defaults.length,7)
  const rows=clockPractice(face.options).select()
  assert.ok(rows.length>=50)
  assert.equal(new Set(rows.map(r=>r.clock)).size,rows.length)
  assert.equal(new Set(rows.slice(0,5).map(r=>r.clock.slice(-2))).size,5)
  for (const row of rows) {
    assert.match(row.question,/\?$/)
    assert.match(row.answer,mode==='time'?/^Il est /:/ à /)
    assert.doesNotMatch(row.answer,/pile|douze heures|une heures|midi et demie|undefined/)
  }
  const comparer=mode==='meeting'
  if(comparer) {
    const emplacements=new Set()
    for(const {clock,slots} of rows) {
      const [a,b]=slots
      assert.equal(a.length,2)
      assert.equal(b.length,2)
      assert.equal(new Set([...a,...b]).size,3)
      const match=a.filter(t=>b.includes(t))
      assert.equal(match.length,1)
      assert.ok(Number(match[0].slice(0,2))>=8)
      assert.equal(Number(match[0].slice(0,2))%12,Number(clock.slice(0,2))%12)
      assert.equal(match[0].slice(-2),clock.slice(-2))
      emplacements.add(a.indexOf(match[0])+'/'+b.indexOf(match[0]))
    }
    assert.equal(emplacements.size,4)
    const old=clockPractice({...face.options,compareClocks:undefined})
    assert.deepEqual(old.select().map(r=>r.clock),rows.map(r=>r.clock))
    assert.ok(old.select().every(r=>!r.slots))
    assert.match(old.pool.key,/^cadrans\/meeting\//)
  }
  const ids=['01:30','11:45','12:30','02:15','08:00'].map(c=>rows.findIndex(r=>r.clock===c))
  assert.ok(ids.every(i=>i!==-1))
  const options=withPractice(face.options,face,{key:pool.key,ids})
  const batch={...face,options,vocabularyBatch:{offset:0,length:3,total:5}}
  const student=render(batch),answer=render(batch,true)
  assert.equal((student.match(/<svg /g)||[]).length,comparer?8:4)
  assert.equal((student.match(/<time /g)||[]).length,comparer?8:0)
  assert.equal((student.match(/class="fle-line"/g)||[]).length,6)
  assert.match(student,/rotate\(45 60 60\)/)
  assert.doesNotMatch(student,/une heure et demie|midi moins le quart|midi et demi/)
  assert.match(answer,/une heure et demie/)
  assert.match(answer,/midi moins le quart/)
  assert.match(answer,/midi et demi/)
  const next=render({...batch,vocabularyBatch:{offset:3,length:2,total:5}},true)
  assert.equal((next.match(/<svg /g)||[]).length,comparer?4:2)
  assert.match(next,/deux heures et quart/)
  assert.match(next,/huit heures\./)
  assert.doesNotMatch(next,/Exemple|midi et demi/)
})

test('A1.4 · une théorie, les ateliers actifs et les cinquante situations archivables par sous-thème',()=>{
  const {situationBank} = get('fle/grammaire/banks')
  const {notions} = get('fle/theorie')
  const {dossierPages} = get('fle/dossier/worksheet')
  const {plan} = get('fle/dossier/parcours')
  for(const unit of ['dateInvitation','mois','saisons','heureInvitation']){
    assert.equal(notions(unit).length,1,unit)
    const pages=dossierPages(block,lesson,unit).map(p=>p.fleDossier)
    const intro=pages.filter(p=>p.part==='grammaire')
    assert.equal(intro.length,1,unit)
    assert.equal(intro[0].grammarRevision,3)
    const ids=unit==='heureInvitation'?[161,162,163,164,165]:unit==='dateInvitation'?[131,132,133,134,135]:unit==='saisons'?[1351,1352,1353,1354,1355,1356,1357,1358,1359,1360]:unit==='mois'?[141,142,143,144,145]:[4,6,7,8,11,16]
    assert.equal(intro[0].step.session.tasks[0].id,ids[0])
    const exercises=plan(lesson,unit,{part:'grammaire',grammarRevision:3,training:{subject:'grammaire',ids}})
    assert.deepEqual(exercises.flatMap(s=>s.session.tasks.map(t=>t.id)).sort((a,b)=>a-b),ids)
    const {cases}=situationBank(unit,3)
    assert.equal(cases.length,50)
    assert.equal(new Set(cases.map(c=>c.full)).size,50)
    for(const {hint,answer,full,wrong,other} of cases){
      if(unit==='dateInvitation'){
        const [context,when]=hint.split(' · ')
        assert.equal(answer,context==='Cette semaine'?when:'le '+when)
        if(context==='Date précise') assert.ok(![wrong,other].includes(when),full)
      }else if(unit==='mois'){
        assert.equal(answer,hint==='Mois seul'?'en':'le')
        assert.match(full,answer==='le'?/ le (?:1er|\d+) [a-zéû]+\.$/:/ en [a-zéû]+\.$/)
      }else if(unit==='saisons'){
        assert.match(full,/ (?:au printemps|en (?:été|automne|hiver)|à (?:Pâques|Noël|la Saint-Valentin|Halloween))\.$/)
      }else{
        assert.equal(answer,hint==='Maintenant'?'Il est':'à')
        assert.doesNotMatch(full,/cadran|aiguille/)
      }
    }
    if(unit==='heureInvitation') assert.equal(cases.filter(c=>c.answer==='Il est').length,25)
  }
})

test('A1.4 · 80 récits illustrés, sélections personnalisées et réouverture des anciennes fiches',()=>{
  const {cloze,clozeTitles}=get('fle/entrainement/textes')
  const texts=get('fle/entrainement/textes-temps.json')
  const titles=new Set()
  for(const unit of Object.keys(timeThemes)) {
    const cards=vocabulary(lesson,unit).map(describe)
    const used=new Set()
    assert.equal(texts[unit].length,20)
    assert.deepEqual(clozeTitles(unit,cards),texts[unit].map(([title])=>title))
    for(const [i,[title,source,ending]] of texts[unit].entries()) {
      const clocks=new Map([...source.matchAll(/\{([^{}]+)@(\d\d:\d\d)\}/g)].map(m=>[m[1],m[2]]))
      const body=source.replace(/@\d\d:\d\d/g,'')
      if(unit==='heureInvitation'){
        for(const [word,minute] of [['et quart','15'],['et demie','30'],['moins le quart','45']]) {
          if(body.includes('{'+word+'}')) assert.equal(clocks.get(word)?.slice(3),minute,title)
        }
      }
      titles.add(title)
      const expected=[...body.matchAll(/\{([^}]+)\}/g)].map(m=>m[1])
      assert.equal(new Set(expected).size,8,title)
      expected.forEach(w=>used.add(w))
      for(const size of [3,8]){
        const t=cloze(unit,cards,107,i,size)
        assert.equal(t.title,title)
        assert.equal(t.ending,ending)
        assert.equal(t.answers.length,size)
        assert.equal(new Set(t.bank).size,size)
        if(size===8) assert.deepEqual(t.answers,expected)
        const filled=t.paragraphs.flat().map(({before,after,index,image,clock})=>{
          assert.equal(clock,clocks.get(t.answers[index]),title)
          const card=cards.find(c=>c.bare===t.answers[index])
          assert.equal(card.image,image)
          assert.ok(t.bank.includes(card.label))
          return before+t.answers[index]+after
        }).join(' ').replace(/’ /g,'’')
        assert.equal(filled,body.replace(/[{}]/g,''),title)
      }
    }
    assert.deepEqual(used,new Set(cards.map(c=>c.bare)))
    const custom=wordBank(lesson,unit).slice(-3).map(describe)
    const short=cloze(unit,custom,41,3,3)
    assert.equal(short.title,clozeTitles(unit,custom)[3])
    assert.deepEqual(new Set(short.answers),new Set(custom.map(c=>c.bare)))
    const type=fleTypes.find(a=>a.topic===topic && unitFor(a)===unit)
    const [page]=selectedFlePages(domain,{...block,exerciseType:type.id},[{id:'vocabulaire-49',textIndex:3}],()=>({}))
    const [sheet]=buildWorksheets([page],37)
    const face=sheet.items[0].flePage.dossier
    assert.equal(face.options.training.storyRevision,2)
    assert.ok(render(face).includes(texts[unit][3][0]))
    if(unit==='heureInvitation'){
      assert.match(render(face),/Cadran à 9 h 15/)
      assert.match(render(face,true),/Cadran à 9 h 30/)
    }
    assert.doesNotMatch(render(face),/singulier ou le pluriel/)
    assert.equal((render(face,true).match(/class="fd-key"/g)||[]).length,8)
    const archived=JSON.parse(JSON.stringify(page))
    delete archived.fleDossier.training.storyRevision
    const previous=buildWorksheets([archived],37)[0].items[0].flePage.dossier
    assert.match(render(previous),/Les bulles de la bande dessinée/)
    assert.equal(clozeTitles(unit,cards,1)[3],'Les bulles de la bande dessinée')
  }
  assert.equal(titles.size,80)
})

test('A1.4 · garder le récit entier et les cadrans choisis quand on sélectionne trois blancs',()=>{
  const [page]=selectedFlePages(domain,block,[{id:'vocabulaire-49',textIndex:3}],()=>({}))
  const face=buildWorksheets([page],37)[0].items[0].flePage.dossier
  const pool=practicePool(lesson,face)
  assert.equal(pool.fixedOrder,true)
  assert.equal(pool.values[1][3],'09:15')
  assert.ok(pool.check([...pool.values[1].slice(0,3),'24:70']))
  const edited=['La vendeuse annonce dix heures ….','et quart','et quart','10:15']
  assert.equal(pool.check(edited),undefined)
  const options=withPractice(face.options,face,{key:pool.key,ids:[1,4,6],edits:{1:{values:edited}}})
  const custom=buildWorksheets([{...page,fleDossier:options}],37)[0].items[0].flePage.dossier
  const student=render(custom)
  assert.match(student,/Ma montre est arrêtée. Je demande l’heure/)
  assert.match(student,/Cadran à 10 h 15/)
  assert.match(student,/rester au marché jusqu’à midi/)
  assert.equal((student.match(/class="va-gap"/g)||[]).length,3)
  assert.equal((render(custom,true).match(/class="fd-key"/g)||[]).length,3)
})
