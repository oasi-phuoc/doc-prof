const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root + '/src/fle/catalog')
const { fleMenu } = load(root + '/src/fle/activity-menu')
const { unitFor } = load(root + '/src/fle/dossier/parcours')
const { selectFleOption, selectionFor } = load(root + '/src/components/generator/fle-selection')
const topic = 'fle-a1-l01'
const first = fleTypes.find(t => t.topic === topic)
const block = {topic, exerciseType:first.id}
const menu = fleMenu(first, block)
assert.deepEqual([...menu.units.keys()].slice(0, 2), ["salutations", "identite"])
assert.deepEqual(menu.items.filter(item => item.category === 'Communication').map(item=>item.id), ['CO','CO2','CE','PO','PO2','PE','PE2','PE3'])
assert.ok(menu.items.some(item=>item.guide))
assert.ok(menu.items.some(item=>item.id==='objectifs'))
const identity = fleTypes.find(t => t.topic === topic && unitFor(t) === "identite")
const other = fleMenu(identity, {topic, exerciseType:identity.id})
const sequence = m=>m.items.filter(item=>item.options?.training?.sequence).map(i=>i.id)
assert.deepEqual(sequence(menu).filter(id=>!['vocabulaire-31','vocabulaire-32','vocabulaire-51'].includes(id)),sequence(other).filter(id=>!/^vocabulaire-(27|28|31|32|33|34|38)$/.test(id)))
assert.equal(sequence(menu).indexOf('vocabulaire-51')+1,sequence(menu).indexOf('vocabulaire-49'))
assert.ok(['vocabulaire-31','vocabulaire-32','vocabulaire-38'].every(id=>!sequence(menu).includes(id)))
assert.equal(new Set(sequence(menu)).size,sequence(menu).length)
for (const item of menu.items) {
  const next = {...block, ...selectFleOption('fle-a1',block,item)}
  assert.ok(!other.items.some(i => i.type.id === item.type.id), item.id)
  const reopened = selectionFor('fle-a1',next)
  assert.equal(reopened.current.id, item.id)
  assert.equal(reopened.unit, 'salutations')
  if (item.category === 'Mise en situation') assert.equal(next.count, 1)
  if (item.label === 'Compréhension orale') assert.equal(next.fleDossier.part, 'CO')
}
const { selectedFlePages, fleExerciseChoices } = load(root + '/src/components/generator/fle-selection')
const { wordBank, vocabulary } = load(root + '/src/fle/dossier/parcours')
const { generateFle } = load(root + '/src/fle/generate')
const { review, initial } = fleExerciseChoices(menu)
assert.ok(initial.has(review.id))
assert.equal(wordBank(first.lesson,menu.unit).length,12)
assert.equal(vocabulary(first.lesson,menu.unit).length,12)
const words = wordBank(first.lesson,menu.unit).slice(1,5)
const pages = selectedFlePages('fle-a1',{...block,fleVocabulary:{unit:menu.unit,words}},
  ['guide','objectifs',first.id,'vocabulaire-11',review.id].map(id=>({id})),()=>({}))
assert.equal(pages.length,5)
const faces = pages.map(page => generateFle(page,1).items[0].flePage.dossier)
assert.deepEqual(faces.map(face=>face.part),['guide','objectifs','lexique','vocabulaire','vocabulaire'])
assert.deepEqual(faces[2].options.words,words)
assert.equal(faces.at(-1).session.tasks[0].id,50)
const { existsSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { Salutations, GreetingSheet } = load(root + '/src/fle/Salutations')
const cards = vocabulary(first.lesson,menu.unit)
assert.deepEqual(cards.map(w=>w.word), ['bonjour','bonsoir','monsieur','salut','au revoir','madame','merci','bien','le matin','oui','non','le soir'])
assert.equal(new Set(cards.map(w=>w.image)).size,12)
for (const card of cards) assert.ok(existsSync(root+'/public'+card.image),card.word)
const sheet = renderToStaticMarkup(createElement(GreetingSheet,{face:faces[2],words}))
assert.equal(sheet.match(/<figure/g).length,4)
for (const page of ['observer','relier','ordre','completer','pronom','conversation']) {
  const render = correction => renderToStaticMarkup(createElement(Salutations,{page,correction}))
  assert.notEqual(render(false),render(true),page)
}

const { Dossier } = load(root + '/src/fle/dossier/Dossier')
const { buildWorksheets } = load(root + '/src/math/generate')
const { defaultPage } = load(root + '/src/math/catalog')
const renderFace = (lesson, face) => renderToStaticMarkup(createElement(Dossier,{lesson,face,correction:false}))
const renderGreeting = (page,correction=false) => renderToStaticMarkup(createElement(Salutations,{page,correction}))
const theory = renderGreeting('politesse')
for (const html of [renderFace(first.lesson,faces[0]),renderFace(first.lesson,faces[1]),theory,renderGreeting('observer')]) {
  assert.match(html,/Avec un professeur/)
  assert.doesNotMatch(html,/À l’accueil/)
}
assert.match(theory,/vouvoiement/)
assert.match(theory,/tutoiement/)
assert.match(theory,/registre <b>formel/)
assert.match(theory,/registre <b>informel/)
assert.match(renderFace(first.lesson,faces[1]),/Ce que je vais apprendre/)
const identityTheory = renderFace(identity.lesson, {unit:'identite',part:'theorie',options:{part:'theorie'},index:0,count:1})
const layout = html => html.match(/<h[23]>.*?<\/h[23]>|class="fd-(?:note|table)"/g).map(tag=>tag.replace(/<h2>.*<\/h2>/,'<h2>'))
assert.deepEqual(layout(theory),layout(identityTheory))

assert.deepEqual(menu.items.filter(item=>item.options?.context).map(item=>item.options.context),['G001','G002'])
const grammar = menu.items.filter(item=>item.category==='Grammaire' && !item.options?.context)
const configs = selectedFlePages('fle-a1',{...defaultPage('fle-a1'),...block},grammar.map(({id})=>({id})),()=>({}))
const sheets = buildWorksheets(configs,52)
const headings = sheets.filter(s=>!s.isContinuation).map(s=>s.fleNumbering?.title ?? s.blocks[0].title)
assert.deepEqual(headings,['Théorie · La politesse', ...grammar.slice(1,6).map((_,i)=>'Exercice '+(i+1)),
  'Théorie · Les pronoms sujets','Exercice 6','Exercice 7','Exercice 8'])
assert.equal(buildWorksheets([configs[3]],52)[0].fleNumbering.title,'Exercice 1')

// Une sélection limitée aux banques garde les mêmes titres que le dossier complet.
const supplements = menu.items.filter(item=>item.supplement)
const extra = selectedFlePages('fle-a1',{...defaultPage('fle-a1'),...block},supplements.map(({id})=>({id})),()=>({}))
const extraTitles = buildWorksheets(extra,52).filter(s=>!s.isContinuation).map(s=>s.blocks[0].title)
assert.deepEqual(extraTitles,supplements.map(s=>s.label))
assert.ok(!menu.items.some(i=>i.id==='gram-ex-b2-curriculum-o'))

const { stepTitle } = load(root + '/src/fle/dossier/parcours')
const { redrawDossier } = load(root + '/src/fle/dossier/worksheet')
const { exchanges, roleImage, expressions, completionPair, discussions, exchangeCapacity, listeningSet } = load(root + '/src/fle/salutations-bank')
assert.equal(grammar.length, 10)
assert.deepEqual(grammar.slice(6).map(g=>g.section),Array(4).fill('Les pronoms sujets'))
assert.ok(!other.items.some(i=>/Pronoms sujet/i.test(i.section)))
const subjects=generateFle(configs[6],42).items.map(i=>renderFace(first.lesson,i.flePage.dossier))
assert.equal(subjects.length,2)
assert.match(subjects[0],/Les expressions à mémoriser/)
assert.equal(subjects[0].match(/scope="row"/g).length,9)
assert.match(subjects[1],/Je choisis le pronom sujet/)
assert.match(subjects[1],/Par politesse/)
assert.match(subjects[1],/Devant une voyelle/)
for(const html of subjects) assert.match(html,/Je retiens/)
for(const page of ['choisirSujet','ecrireSujet','remplacerSujet']) assert.notEqual(renderGreeting(page),renderGreeting(page,true))
assert.deepEqual(sheets.map(s=>stepTitle(s.items[0].flePage.dossier)),grammar.flatMap((g,i)=>i===6?[g.label,g.label]:[g.label]))
assert.equal((renderFace(first.lesson,faces[1]).match(/class="fd-register"/g)||[]).length,2)
assert.match(renderGreeting('observer'),/Bonjour, Monsieur !<br\/>.*Comment allez-vous/)
assert.equal(renderGreeting('relier').match(/<p>/g).length,10)
const { PHRASE_COLORS } = load(root + '/src/francais/phrase-banks')
const order = renderToStaticMarkup(createElement(Salutations,{page:'ordre',correction:false,quantity:17}))
assert.doesNotMatch(order,/gs-mark|>\s*[,.?!]\s*<\/span>/)
assert.match(order,/\p{L}\u202f\?<\/span>/u)
assert.match(order,/\p{L}\.<\/span>/u)
for (const [word,category] of [['vas','verbe'],['allez','verbe'],['-tu','pronom'],['-vous','pronom']]) {
  assert.match(order,new RegExp('data-category="'+category+'" style="background-color:'+PHRASE_COLORS[category]+'[^>]+>'+word+'(?:\\u202f[!?]|[.,])?</span>'))
}
assert.doesNotMatch(order,/>vas-tu<|>allez-vous</)
const templates = new Set()
const illustrations = new Set()
const combinations = new Set()
const neutral = new Set()
for (let draw=0;draw<100;draw++) {
  const choices = expressions(draw)
  assert.equal(new Set(choices.map(r=>r.line)).size,5)
  assert.deepEqual(choices.map(r=>r.key).sort(), ['A','A','AB','B','B'])
  neutral.add(choices.find(r=>r.key==='AB').line)
  assert.equal(new Set(expressions(draw,12).map(r=>r.line)).size,12)
  const pair = completionPair(draw)
  assert.equal(new Set(pair.flatMap(d=>d[3])).size,4)
  combinations.add(pair.map(d=>d[0]).sort().join('|'))
  for (const [title,image,lines,answers] of pair) {
    illustrations.add(image)
    assert.ok(existsSync(root+'/public'+roleImage(image)))
    templates.add(title)
    assert.equal(lines.join('').split('~').length-1,answers.length)
    assert.ok(!completionPair(draw+1).some(d=>d[0]===title))
  }
}
assert.ok(neutral.has('Au revoir !'))
assert.equal(templates.size,20)
assert.equal(illustrations.size,20)
assert.equal(combinations.size,100)
assert.equal(renderGreeting('completer').match(/<img /g).length,3)
assert.equal(renderGreeting('completer').match(/class="fle-blank greeting-line"/g).length,6)
assert.equal(renderGreeting('observer').match(/class="fle-dialogue-line"/g).length,8)
for (const [,image,turns,questions] of discussions) {
  assert.ok(existsSync(root+'/public'+roleImage(image)))
  assert.ok(turns.length>=6 && questions.length>=5)
}

const selection = selected => selectedFlePages('fle-a1',{...defaultPage('fle-a1'),...block},selected,()=>({}))
assert.equal(exchangeCapacity,8)
assert.equal(exchanges.length,30)
assert.equal(new Set(exchanges.map(row=>row[0])).size,30)
for (const [img,,cue,,answer] of exchanges) {
  assert.ok(existsSync(root+'/public'+roleImage(img)))
  assert.equal(cue.split('~').length,2)
  assert.ok(['tu','vous'].includes(answer))
}
const big = selection([{id:grammar[5].id,quantity:30}])
const largeSheets = buildWorksheets(big,52)
assert.deepEqual(largeSheets.map(s=>s.fleNumbering.title),['Exercice 1'])
const largeFaces = largeSheets.map(s=>s.items[0].flePage.dossier)
const images = (face,correction) => Array.from(renderToStaticMarkup(createElement(Dossier,{lesson:first.lesson,face,correction})).matchAll(/<img src="([^"]+)"/g),m=>m[1])
const all = largeFaces.map(f=>images(f,false))
assert.deepEqual(all.map(list=>list.length),[30])
assert.equal(new Set(all.flat()).size,30)
assert.deepEqual(all,largeFaces.map(f=>images(f,true)))
for (const config of configs.filter(c=>c.fleDossier.part==='grammaire')) {
  const options = redrawDossier(config.fleDossier,42,0,undefined,menu.unit)
  const original=generateFle(config,42).items[0].flePage.dossier
  const changed=generateFle({...config,fleDossier:options},42).items[0].flePage.dossier
  assert.notEqual(renderFace(first.lesson,original),renderFace(first.lesson,changed),options.greeting)
}

const { dossierPool } = load(root + '/src/fle/comprehension/dossier')
const { ScenarioPage } = load(root + '/src/fle/scenarios/ScenarioPage')
const { FleForms } = load(root + '/src/fle/comprehension/forms')
const formats = ['qcm_texte','qcm_image','lignes']
for (let draw=0;draw<discussions.length;draw++) {
  const [config]=selection([{id:'CE',scenario:4+draw}])
  const face=generateFle({...config,fleDossier:{...config.fleDossier,draw}},1).items[0].flePage.dossier
  const pool=dossierPool(first.lesson,face)
  assert.equal(pool.questions.length,5)
  assert.deepEqual(pool.questions.map(q=>q.initial),[...formats,...formats].slice(0,5))
  for(const q of pool.questions){
    assert.ok(q.answer && q.prompt)
    assert.equal(q.images.filter(c=>c.correct).length,1)
    assert.equal(q.choices.find(c=>c.correct).text,q.images.find(c=>c.correct).text)
    assert.equal(new Set(q.images.map(c=>c.image)).size,3)
    for(const c of q.images) assert.ok(existsSync(root+'/public'+c.image),c.image)
  }
  for (const mode of formats) {
    const render=correction=>renderToStaticMarkup(createElement(FleForms.Provider,{value:{start:0,modes:Array(5).fill(mode)}},
      createElement(ScenarioPage,{lesson:first.lesson,face,correction})))
    const html=render(false)
    assert.equal(html.split('data-format="'+mode+'"').length-1,5)
    assert.equal(html.match(/<img /g).length,mode==='qcm_image'?16:1)
    assert.equal((render(true).match(/fd-key/g)||[]).length,5)
  }
  const reordered=renderToStaticMarkup(createElement(ScenarioPage,{level:'A1',face:{...face,options:{...face.options,questions:{
    key:pool.key,ids:[4,0],edits:{4:{prompt:'Nouvelle question ?'}}
  }}}}))
  assert.match(reordered,/1\. Nouvelle question \?/)
  assert.equal(reordered.match(/class="fq-question"/g).length,2)
}

const { comprehensionPicks } = load(root + '/src/components/generator/fle-selection')
const { scenarioPlay } = load(root + '/src/fle/dossier/RoleCards')
const skills = ['CO','CE','PO','PE'].map(skill=>comprehensionPicks(menu,block,skill))
const { writtenChoices, extraReading, readingIndices }=load(root+'/src/fle/documents')
const { listeningOrder }=load(root+'/src/fle/co/media')
assert.deepEqual(skills.map(picks=>picks.length), [listeningOrder('salutations').length,readingIndices('salutations').length,20,32])
assert.deepEqual(comprehensionPicks(menu,block,'PO2').length,10)
assert.equal(comprehensionPicks(menu,block,'CO2').length,6)
for (const seed of [12,13]) {
  const {clips,pictures} = listeningSet(seed)
  assert.equal(new Set(clips.map(c=>c.src)).size,4)
  assert.equal(new Set(pictures).size,6)
  for (const c of clips) {
    assert.ok(pictures.includes(c.image))
    assert.ok(existsSync(root+'/public'+c.src))
  }
  for (const art of pictures) assert.ok(existsSync(root+'/public'+art))
}
for (const pick of [...skills[1],...skills[3]]) for (const advanced of [false,true]) {
  const [page]=selection([{...pick,advanced}])
  const face=generateFle(page,42).items[0].flePage.dossier
  const render=correction=>renderToStaticMarkup(createElement(ScenarioPage,{face,level:'A1',correction}))
  const student=render(false)
  const { genre }=writtenChoices('salutations',face.part)[pick.scenario]
  const dialogue=face.part==='CE' && genre==='dialogue'
  assert.equal(student.includes('class="gs-speakers"'),dialogue)
  if (face.options.writingMode==='prompt') assert.doesNotMatch(student,/<img|fd-document-heading/)
  else if (dialogue || genre==='situation') assert.match(student,/class="fd-reading-scene"/)
  else assert.ok(student.includes('data-format="'+genre+'"'))
  if (dialogue) {
    const {readingText}=load(root+'/src/fle/comprehension/scenarios')
    const turns=readingText('salutations',pick.scenario,advanced).split('\n').length
    assert.equal(student.match(/<span>–<\/span>/g).length,turns)
  }
  assert.notEqual(student,render(true))
}
for (const pick of skills[2]) {
  const [page]=selection([pick])
  const items=generateFle(page,42).items
  assert.deepEqual(items.map(i=>i.flePage.dossier.cardSide),[undefined,'recto','verso'])
  const play=scenarioPlay(items[0].flePage.dossier)
  assert.ok(existsSync(root+'/public'+play.src))
  assert.equal(play.actors.length,2)
  assert.ok(play.actors.every(actor=>actor.task && actor.cue && actor.name))
}

for (const [unit,verb,agreement,example] of [
  ['nationalites','être','Les adjectifs de nationalité','italienne'],
  ['metiers','avoir','Les noms de métiers','mécanicienne'],
]) {
  const anchor=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const base={...defaultPage('fle-a1'),topic,exerciseType:anchor.id}
  const current=fleMenu(anchor,base)
  const choices=fleExerciseChoices(current)
  assert.equal(current.items.find(i=>i.section===agreement).id,'theorie')
  const selected=choices.items.filter(i=>i.category==='Grammaire' && choices.initial.has(i.id) &&
    !i.options?.origin && (!i.options?.etre || i.options.etre==='choix'))
  const title='Le verbe '+verb+' au présent'
  assert.deepEqual(selected.slice(0,4).map(i=>i.section),[title,title,agreement,agreement])
  const configs=selectedFlePages('fle-a1',base,selected.slice(0,4),()=>({}))
  assert.equal(configs.length,4)
  const output=buildWorksheets(JSON.parse(JSON.stringify(configs)),52)
  assert.equal(output.length,6)
  assert.deepEqual(output.map(s=>s.items[0].flePage.dossier.index),[0,1,0,0,1,0])
  for(const [index,config] of configs.entries()) {
    assert.equal(selectionFor('fle-a1',config).current.id,selected[index].id)
    const start=[0,2,3,5][index]
    const face=output[start].items[0].flePage.dossier
    assert.equal(face.unit,unit)
    const html=renderFace(anchor.lesson,face)
    if (index===1) {
      assert.equal(html.match(/class="fd-verb-choices"/g).length,6)
      continue
    }
    assert.equal(html.includes(index<2?title:agreement),index%2===0,html.slice(0,250))
    if(index%2===0) {
      const next=output[start+1].items[0].flePage.dossier
      const details=renderFace(anchor.lesson,next)
      assert.equal(next.count,2)
      assert.equal(next.verb,face.verb)
      assert.match(html,/Les expressions à mémoriser/)
      assert.match(details,/Je retiens/)
      assert.equal(details.match(/class="fg-change"/g).length>=2,true)
      assert.doesNotMatch(details,/Les expressions à mémoriser/)
      for (const [,src] of (html+details).matchAll(/<img src="([^"]+)"/g)) assert.ok(existsSync(root+'/public'+src),src)
      if(index===2) assert.ok(html.replace(/<[^>]+>/g,'').includes(example))
    }
    if(index===3) {
      // La première activité d’accord est spécialisée. Les anciennes fiches
      // sans mode d’accord gardent leurs cinq questions et leur propre corrigé.
      const mode=unit==='nationalites'?'tableau':'articles'
      assert.equal(face.options.accordA1,mode)
      const count=face.grammarBatch.length
      const answer=renderToStaticMarkup(createElement(Dossier,{lesson:anchor.lesson,face,correction:true}))
      assert.notEqual(html,answer)
      assert.doesNotMatch(html,/fd-key|is-filled|undefined|NaN/)
      if(mode==='tableau'){
        assert.equal((html.match(/fle-answer-box/g)??[]).length,4*count)
        assert.equal((answer.match(/is-filled/g)??[]).length,2*count)
      }else assert.equal((html.match(/fa-transform/g)??[]).length,2*count)
      const ancienne={...base,fleDossier:{part:'grammaire',grammarRevision:2,draw:52}}
      const archived=generateFle(ancienne,52).items[0].flePage.dossier
      const student=renderFace(anchor.lesson,archived)
      assert.equal((student.match(/data-case=/g)||[]).length,5)
      const key=renderToStaticMarkup(createElement(Dossier,{lesson:anchor.lesson,face:archived,correction:true}))
      const solutions=[...key.matchAll(/<section[^>]*data-case="([^"]+)".*?<\/section>/g)]
      assert.deepEqual(solutions.map(m=>m[1]),[...student.matchAll(/data-case="([^"]+)"/g)].map(m=>m[1]))
      for (const [section] of solutions) assert.match(section,/class="fd-key"/)
      assert.match(solutions[4][0],/Exemple de réponse.*Accepter aussi toute réponse/)
      assert.doesNotMatch(student,/class="fd-key"|Exemple de réponse|Accepter aussi toute réponse/)
      assert.match(key,/féminin|masculin|ne change pas/)
    }
  }
}
console.log('Salutations · 2 notions, 8 exercices, 20 dialogues à compléter, 30 scènes, 4 compétences et 20 jeux de rôle vérifiés.')
console.log('Nationalités et métiers · conjugaison, accords, ordre des feuilles et corrigés vérifiés.')

const {greetingRange,completionSet} = load(root+'/src/fle/salutations-bank')
for(let i=0;i<100;i++) assert.equal(new Set(completionSet(i).flatMap(row=>row[3])).size,6)
assert.equal(new Set(completionSet(6,20).map(d=>d[0])).size,20)
for (const [name,pattern] of [
  ['observer',/<tbody>.*?<\/tbody>/g],['relier',/<p>/g],['ordre',/class="phrase-bubble-row"/g],
  ['completer',/class="gs-fill"/g],['choisirSujet',/class="fle-num"/g],['remplacerSujet',/class="fle-num"/g],
]) {
  const option=grammar.find(g=>g.options?.greeting===name)
  const max=greetingRange(name).max
  for (const quantity of [2,max]) {
    const list=buildWorksheets(selection([{id:option.id,quantity}]),52)
    assert.equal(list.length,1,name)
    const face=list[0].items[0].flePage.dossier
    assert.equal(face.options.practiceQuantity,quantity)
    const html=renderFace(first.lesson,face)
    const matches=html.match(pattern)
    assert.equal(name==='observer'?matches[0].match(/<tr>/g).length:matches.length,quantity,name)
    assert.doesNotMatch(html,/undefined|NaN/)
  }
}

const { audioGroup }=load(root+'/src/fle/vocabulaire/groupe')
const { TCF_EX4_INTRO }=load(root+'/src/tcf/co-audio-playlist')
for (let seed=0;seed<24;seed++) {
  const {clips,selection:code}=listeningSet(seed)
  const {tracks}=audioGroup(code)
  assert.equal(tracks[0],TCF_EX4_INTRO)
  assert.deepEqual(tracks.filter(src=>clips.some(c=>c.src===src)),clips.flatMap(c=>[c.src,c.src]))
  for (const src of tracks) assert.ok(existsSync(root+'/public'+src),src)
}
assert.equal(audioGroup('dialogues.0000'),undefined)
const [readingConfig]=selection([{id:'CE',scenario:4}])
const split=buildWorksheets([{...readingConfig,tcfQuestionPageBreakBefore:[3,5]}],1)
assert.deepEqual(split.map(s=>s.blocks[0].fleQuestionStart),[0,2,4])
assert.deepEqual(split.flatMap(s=>s.items[0].flePage.dossier.options.questions.ids),[0,1,2,3,4])
const [longConfig]=selection([{id:'CE',scenario:4,advanced:true}])
const longSplit=buildWorksheets([{...longConfig,tcfQuestionPageBreakBefore:[6]}],1)
assert.deepEqual(longSplit.map(s=>s.blocks[0].fleQuestionStart),[0,5])
assert.deepEqual(longSplit.flatMap(s=>s.items[0].flePage.dossier.options.questions.ids),[0,1,2,3,4,5,6,7,8,9])
assert.equal(buildWorksheets([readingConfig],1).length,1)

const { productionAssessment, ProductionAssessment }=load(root+'/src/fle/ProductionAssessment')
for (const skill of ['PO','PE']) {
  const pages=buildWorksheets(selection([{id:skill,scenario:0}]),1)
  for (const [domain,level] of [['fle-a1','A1'],['fle-a2','A2']]) {
    const grids=pages.flatMap(page=>productionAssessment({...page,domain})??[])
    assert.equal(grids.length,1)
    assert.equal(grids[0].level,level)
    assert.equal(grids[0].skill,skill)
    const html=renderToStaticMarkup(createElement(ProductionAssessment,{assessment:grids[0],pageNumber:2,total:2,hideChrome:true}))
    assert.equal(html.match(/scope="row"/g).length,5)
    assert.match(html,/\/ 10/)
  }
}
assert.ok(split.every(page=>!productionAssessment(page)))
