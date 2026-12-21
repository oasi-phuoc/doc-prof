const {test} = require('node:test')
const assert = require('node:assert/strict')
const {root,load} = require('./gattegno-loader.cjs')
const get = path=>load(root+'/src/'+path)
const {fleTypes} = get('fle/catalog')
const {subthemes} = get('fle/dossier/debut')
const {unitFor,wordBank} = get('fle/dossier/parcours')
const {tracks} = get('fle/dossier/ecoutes')
const {programme} = get('fle/b1/programme')
const {writingBank} = get('fle/ecriture/bank')
const {readingBank,readingFormats} = get('fle/lectures/bank')
const {scenarios,sceneCount} = get('fle/scenarios/scenes')
const {suites} = get('fle/scenarios/ecoutes')
const {selectionFor,selectedFlePages,comprehensionPicks,fleExerciseChoices} = get('components/generator/fle-selection')
const {defaultPage} = get('math/catalog')
const {buildWorksheets} = get('math/generate')
const {studentFolios,isFleGuide} = get('fle/folio')
const {createElement} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const {ScenarioPage} = get('fle/scenarios/ScenarioPage')
const {rolePlay,RoleCards} = get('fle/dossier/RoleCards')
const {situationBanks} = get('fle/grammaire/banks')

function setup(topic,unit) {
  const domain = topic.slice(0,6)
  const activity = fleTypes.find(t=>t.topic === topic && unitFor(t) === unit)
  const block = {...defaultPage(domain),topic,exerciseType:activity.id}
  const menu = selectionFor(domain,block)
  const generate = selected=>selectedFlePages(domain,block,selected,()=>({}))
  return {menu,block,generate,activity}
}

test('Le sélecteur couvre chaque sous-thème et les quatre compétences',()=>{
  let units = 0, audios = 0
  for (const [topic,ids] of Object.entries({...subthemes,...Object.fromEntries(Object.keys(programme).map(k=>[k,['']]))})) {
    for (const unit of ids) {
      const key = unit || topic
      const {menu,block,generate,activity} = setup(topic,unit)
      assert.deepEqual(menu.groups,['Vocabulaire','Grammaire','Communication'],key)
      assert.equal(new Set(menu.items.map(i=>i.id)).size,menu.items.length,key)
      const skills = ['CO','CE','PO','PE'].map(s=>comprehensionPicks(menu,block,s))
      const audio = skills[0]
      assert.equal(audio.length,key === 'identite'?4:suites[key].length,key)
      if (unit) assert.equal(audio.length,tracks[unit].length,key)
      audios+=audio.length
      for(const list of skills.slice(1)) {
        const total = list === skills[2] ? 21 : (list === skills[1] && readingBank(key)) || (list === skills[3] && writingBank(key)) ? 25 : 20
        assert.equal(list.length,total,key)
        assert.equal(new Set(list.map(p=>p.scenario)).size,total,key)
      }
      if (readingBank(key)) {
        const pages = generate(skills[1].map(p=>({...p,advanced:true,format:'qcm_image'})))
        assert.equal(pages.length,25)
        const generated = buildWorksheets(JSON.parse(JSON.stringify(pages)),37)
        assert.equal(generated.length,25)
        assert.deepEqual(generated.map(s=>s.items[0].flePage.dossier.options.scenario),skills[1].map(p=>p.scenario))
        for (const s of generated) {
          const face = s.items[0].flePage.dossier
          assert.equal(face.unit,key)
          const html = renderToStaticMarkup(createElement(ScenarioPage,{face,level:topic.startsWith('fle-a2')?'A2':'A1',correction:false}))
          assert.ok(html.includes(readingBank(key)[face.options.scenario][2]),key+' · '+face.options.scenario)
        }
        assert.deepEqual(pages.map(p=>p.fleDossier.scenario),skills[1].map(p=>p.scenario))
        if (readingFormats(key).some(f=>f==='qcm_image')) {
          assert.ok(pages.every(p=>p.tcfFormModes?.length===7 && p.tcfFormModes.every(m=>m==='qcm_image')))
        } else {
          assert.ok(pages.every(p=>p.tcfFormModes===undefined),key)
        }
      }
      assert.deepEqual(menu.items.filter(i=>i.options?.part==='PO' || i.id==='roles').map(i=>i.id),['PO'],key)
      const stories = scenarios(key)
      const pick=skills[2][0]
      const configs=generate([{...pick,advanced:true}])
      assert.equal(configs.length,1,key)
      const faces=buildWorksheets(JSON.parse(JSON.stringify(configs)),37).map(page=>page.items[0].flePage.dossier)
      assert.deepEqual(faces.map(face=>face.cardSide),[undefined,'recto','verso'],key)
      const letters=rolePlay(activity.lesson,faces[0]).actors.map(a=>a.letter)
      for (const face of faces.slice(1)) {
        const play=rolePlay(activity.lesson,face)
        const [title,text,more,q1,q2,q3]=stories[pick.scenario]
        assert.equal(play.title,title,key)
        assert.equal(play.situation,text+'\n'+more,key)
        assert.doesNotMatch(play.goal,/Écris|Rédige|Recopie/,key)
        assert.deepEqual(play.actors.find(actor=>actor.letter==='A').steps.slice(0,3),[q1[0],q2[0],q3[0]],key)
        const html=renderToStaticMarkup(createElement(RoleCards,{play,side:face.cardSide}))
        assert.deepEqual([...html.matchAll(/data-letter="([AB])" class="rc-person"/g)].map(m=>m[1]),
          face.cardSide==='recto'?letters:[...letters].reverse(),key)
        assert.doesNotMatch(html,/undefined|\[object Object\]/)
      }
      const solo={...configs[0],fleDossier:{...configs[0].fleDossier,oralCards:false}}
      assert.equal(buildWorksheets([solo],37).length,3,key)
      const all = generate(skills[2])
      assert.equal(all.length,21,key)
      const restored = buildWorksheets(JSON.parse(JSON.stringify(all)),42)
      assert.equal(restored.length,63,key)
      for (let i=0;i<all.length;i++) {
        const group=restored.slice(3*i,3*i+3).map(s=>s.items[0].flePage.dossier)
        assert.deepEqual(group.map(s=>s.cardSide),[undefined,'recto','verso'],key)
        const [face]=group
        const play=rolePlay(activity.lesson,face)
        assert.ok(play.src.endsWith('.webp') && require('node:fs').existsSync(root+'/public'+play.src),play.src)
        assert.ok(play.actors.every(a=>a.name && a.task && a.cue && a.steps.length===4),key+' '+i)
        for(const side of group.slice(1)) assert.deepEqual(rolePlay(activity.lesson,side),play)
        if (i===20) {
          assert.equal(face.options.scenario,undefined)
          assert.equal(selectionFor(all[i].domain,all[i]).current.id,'PO')
          continue
        }
        assert.equal(face.options.scenario,i)
        for (const correction of [false,true]) {
          const html=renderToStaticMarkup(createElement(ScenarioPage,{face,level:topic.slice(4,6),correction}))
          assert.ok(html.includes(play.src) && html.includes(play.goal),key)
          for (const a of play.actors) assert.ok(html.includes('Rôle '+a.letter+' · '+a.name) && html.includes(a.task),key)
        }
      }
      assert.equal(stories.length,sceneCount,key)
      for (const j of [0,1,6,7]) assert.equal(new Set(stories.map(s=>s[j])).size,sceneCount,key+' champ '+j)
      assert.doesNotMatch(JSON.stringify(stories),/undefined|\[object Object\]/)
      const pages = generate(skills.flatMap(list=>list.slice(0,2)))
      for (const page of pages) {
        const actual = selectionFor(page.domain,page).current
        assert.ok(actual.skill,key+' '+actual.label)
      }
      if (unit) {
        const words = menu.items.find(o=>o.options?.view === 'lexique')
        const explain = menu.items.find(o=>o.explanation)
        assert.ok(words && explain,unit)
        assert.equal(generate([words,explain]).length,2,key)
      }
      units++
    }
  }
  assert.equal(units,151)
  assert.equal(audios,268)
})

// Les verbes et les nombres peuvent être balisés dans la consigne.
const instructionText = page => page.replace(/<\/?strong>|<span class="worksheet-numeral">|<\/span>/g,'')

test('Chaque scénario donne deux écrits et un corrigé cohérent',()=>{
  for(const unit of ['identite',...Object.keys(suites)]) {
    const level = unit.startsWith('fle-b1') ? 'B1' : unit.endsWith('A2') || unit.startsWith('a2-') ? 'A2' : 'A1'
    for (const [scenario,scene] of scenarios(unit).entries()) {
      const render = (part,advanced,correction)=>renderToStaticMarkup(createElement(ScenarioPage,{
        face:{part,unit,options:{part,scenario,advanced}},level,correction,
      }))
      for (const part of ['CE','PE']) {
        const standard=render(part,false,false), advanced=render(part,true,false)
        assert.notEqual(standard,advanced,unit)
        assert.equal(standard.includes('fd-key'),false)
        const text = part==='CE' ? readingBank(unit)?.[scenario]?.[2] ?? scene[2] : scene[8]
        assert.ok(instructionText(advanced).includes(text),unit+' · '+part+' '+scenario)
        assert.ok(render(part,true,true).includes('fd-key'),unit)
      }
    }
  }
})

test('Identité · les mots choisis, le guide hors pagination et les pistes restent indépendants',()=>{
  const {menu,block,activity,generate}=setup('fle-a1-l01','identite')
  const words=wordBank(activity.lesson,'identite')
  assert.ok(words.length>=17)
  assert.deepEqual(words.slice(0,12).map(w=>w.word),['la carte d’identité','le prénom','le nom de famille','le pays d’origine','la nationalité','l’âge','le domicile','la langue parlée','la profession','le courriel','le numéro de téléphone','un permis de séjour'])
  assert.ok(words.slice(12).some(w=>w.word==='un passeport'))
  block.fleDossier={part:'lexique',words:words.slice(0,13),track:2}
  const listening = comprehensionPicks(menu,block,'CO')
  assert.deepEqual(listening.map(p=>p.track),[2,3,0,1])
  const pages=generate([{id:'guide'},{id:'lexique'},menu.items.find(i=>i.explanation),...listening])
  const printed=buildWorksheets(JSON.parse(JSON.stringify(pages)),10)
  assert.equal(printed.length,8)
  assert.equal(printed[3].isContinuation,true)
  assert.equal(isFleGuide(printed[0]),true)
  assert.equal(printed[2].items[0].flePage.dossier.options.view,'explanation')
  assert.deepEqual(studentFolios(printed.map(p=>[p])),{count:1,offsets:Array(8).fill(1)})
  assert.equal(new Set(pages.slice(-4).map(p=>p.fleDossier.group)).size,4)
})

const {describe} = get('fle/entrainement/lexique')
const {dossierSteps} = get('fle/dossier/worksheet')
const {a1Batches,groups} = get('fle/entrainement/progression')
const {phraseTokens} = get('fle/entrainement/SentenceOrder')
const classes = get('fle/entrainement/classes-mots.json')
const {cloze,example,phrases} = get('fle/entrainement/textes')
const {Dossier} = get('fle/dossier/Dossier')
const {vocabulary} = get('fle/dossier/parcours')
const {identityStories} = get('fle/entrainement/textes-identite')
const {editDossier} = get('fle/dossier/worksheet')

for (const [level,count,wordsCount] of [['a1',81,1275],['a2',55,830]]) test(level.toUpperCase()+' · quinze mots, activités adaptées, dictée sans modèle et 20 textes par sous-thème',()=>{
  let n=0
  const checked = new Set()
  for (const [topic,units] of Object.entries(subthemes)) if(topic.startsWith('fle-'+level+'-')) for (const unit of units) {
    const {menu,activity,generate}=setup(topic,unit)
    const words=vocabulary(activity.lesson,unit)
    const cards=words.map(describe)
    for (const card of cards) assert.equal(groups(card).join('').replaceAll(' ',''),card.label.replaceAll(' ',''),card.label)
    const sequence=menu.items.filter(i=>i.options?.training?.sequence===level)
    const grammar=menu.items.filter(i=>i.options?.training?.subject==='grammaire')
    assert.equal(new Set(grammar.map(i=>i.stage)).size,10,unit)
    assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),Array.from({length:17},(_,i)=>i+1),unit)
    const formats=menu.items.filter(i=>i.options?.training?.subject==='vocabulaire')
    assert.equal(new Set(formats.map(i=>i.id)).size,formats.length,unit)
    if (level==='a2') assert.ok(formats.length>=40 && formats.length<=45,unit+" · "+formats.length)
    assert.ok(sequence.every(item=>fleExerciseChoices(menu).initial.has(item.id)),unit)
    const pages=generate(sequence)
    const ids=pages.flatMap(p=>p.fleDossier.training.ids)
    assert.deepEqual(ids,[5,3,17,7,9,11,18,21,22,27,28,29,33,31,32,48,36,38,40,49,50]
      .filter(id=>a1Batches(cards,id).length),unit)
    for(const [id,amount] of [[5,15],[3,15],[7,10],[9,12],[11,10],[21,6],[22,6],[48,15],[36,10],[38,5],[40,6]]) {
      assert.equal(a1Batches(cards,id).flat().length,amount,unit+' · '+id)
    }
    for (const [left,right] of [[21,22],[27,28]]) {
      const pool=[...a1Batches(cards,left).flat(),...a1Batches(cards,right).flat()]
      assert.equal(new Set(pool.map(c=>c.word)).size,pool.length,unit)
    }
    if (unit==='a1-l09') assert.deepEqual(ids.filter(id=>id>25 && id<36),[27,28,29,33,31,32])
    for(const page of pages) {
      const options=page.fleDossier
      for (const step of dossierSteps(activity.lesson,unit,options))
      for (const correction of [false,true]) {
        const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,correction,face:{...step,unit,options}}))
        assert.doesNotMatch(html,/<header>/)
        assert.doesNotMatch(html,/<audio|fle-listen|fle-codes/)
        if (!correction && [11,36].includes(options.training.ids[0])) {
          const assistance = options.training.ids[0]===11?'guide':'autonome'
          const change={...options,training:{...options.training,help:assistance}}
          const variant=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,correction,face:{...step,unit,options:change}}))
          if (assistance==='guide') assert.match(variant,/Je commence par/)
          else assert.doesNotMatch(variant,/<img/)
        }
        assert.doesNotMatch(html,/undefined|\[object Object\]|NaN|>\s*~\s*</)
        if (!correction && html.includes('data-format="48"')) {
          const dictation=html.split('data-format="48"')[1]
          for(const c of cards) assert.ok(!dictation.includes('>'+c.label+'<'),unit)
          assert.doesNotMatch(dictation,/fd-key/)
        }
      }
    }
    const names=new Set()
    for(let i=0;i<20;i++){
      const t=cloze(unit,cards,137,i)
      names.add(t.title)
      if(unit==='identite')assert.ok(identityStories(cards,i,137),'identité '+(i+1))
      assert.equal(t.answers.length,8)
      assert.equal(new Set(t.bank).size,8,unit)
      assert.ok(t.answers.every(a=>cards.some(c=>c.bare===a || c.plural==='les '+a)))
      assert.ok(t.bank.every(w=>cards.some(c=>c.label===w)))
      assert.doesNotMatch(JSON.stringify(t),/[~#]|\{[a-zà-ÿ]/)
    }
    assert.equal(names.size,20,unit)
    for(const w of wordBank(activity.lesson,unit)){
      const c=describe(w)
      assert.ok(!checked.has(c.word),unit+' · '+c.word)
      checked.add(c.word)
      assert.notEqual(example(c,0),example(c,1),c.word)
      const sentences=phrases(c).map(p=>p.split(/(?<=[.!?]) +/).find(s=>s.includes('~')).replace('~',c.bare))
      assert.ok(new Set(sentences).size>=5,c.word)
      assert.equal(classes[c.word].length,sentences.length,c.word)
      sentences.forEach((s,i)=>assert.equal(phraseTokens(c.word,s,i).length,classes[c.word][i].length,c.word+' · '+s))
      for (const seed of [0,1]) assert.equal(example(c,seed).split('~').length,2,c.word)
    }
    n++
  }
  assert.equal(n,count)
  assert.equal(checked.size,wordsCount)
})

test('A1 · deux variantes, choix personnel et corrigé au pluriel',()=>{
  const {menu,block,generate,activity}=setup('fle-a1-l01','identite')
  const all=wordBank(activity.lesson,'identite')
  const list=all.slice(0,11).concat(all.find(w=>w.word==='un passeport'))
  block.fleDossier={part:'lexique',view:'lexique',words:list}
  const pages=generate([{id:'lexique'},menu.items.find(i=>i.explanation),...[11,17,18,36,49].map(i=>({id:'vocabulaire-'+i}))])
  for (const page of pages.slice(2)) {
    const options=page.fleDossier
    const step=dossierSteps(activity.lesson,'identite',options)[0]
    const id=options.training.ids[0]
    assert.deepEqual(options.words,list)
    const render = help=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,correction:false,
      face:{...step,unit:'identite',options:{...options,training:{...options.training,help}}}}))
    const normal=render(), assisted=render('guide'), without=render('autonome')
    if (id===36) {
      assert.equal(normal,assisted)
      assert.ok(normal.includes('<img') && !without.includes('<img'))
    }
    if (id===11) {
      assert.equal(normal,without)
      assert.ok(!normal.includes('Je commence') && assisted.includes('Je commence'))
    }
    if ([17,18].includes(id)) assert.equal(assisted,without)
    assert.ok(!normal.includes('permis de séjour'))
  }
  const story=cloze('identite',all.slice(0,12).map(describe),9,15)
  assert.ok(story.answers.includes('noms de famille') && story.answers.includes('domiciles'))
  const update=editDossier(pages,2,{...pages[2].fleDossier,training:{...pages[2].fleDossier.training,help:'guide'}})
  assert.equal(update.pages[2].fleDossier.training.help,'guide')
  assert.equal(update.pages[2].fleDossier.draw,pages[2].fleDossier.draw)
})

test('Changer la banque de départ après génération garde les variantes et les pages indépendantes',()=>{
  const {activity,menu,generate}=setup('fle-a1-l01','identite')
  const cards=wordBank(activity.lesson,'identite')
  const pages=generate([{id:'lexique'},menu.items.find(i=>i.explanation),...[11,36,49].map(i=>({id:'vocabulaire-'+i}))])
  const own=editDossier(pages,2,{...pages[2].fleDossier,words:cards.slice(1,10)})
  const next=editDossier(own.pages,0,{...pages[0].fleDossier,words:cards.slice(0,17)})
  assert.equal(next.pages.length,5)
  assert.deepEqual(next.pages.map(p=>p.fleDossier?.words?.length ?? p.fleVocabulary?.words?.length),[17,17,9,17,17])
  assert.equal(next.pages[3].fleDossier.draw,pages[3].fleDossier.draw)
  const reset=editDossier(next.pages,0,{...next.pages[0].fleDossier,words:undefined})
  assert.equal(reset.pages.length,5)
  assert.equal(reset.pages[2].fleDossier.words.length,9)
})

const {scenePool}=get('fle/comprehension/scenarios')
const {dossierPool}=get('fle/comprehension/dossier')
const {FleForms}=get('fle/comprehension/forms')
const {FleQuestions}=get('fle/comprehension/QuestionList')
const {picked}=get('fle/comprehension/questions')
const {bankPool}=get('fle/comprehension/resources')
const {fleResources,generateFle}=get('fle/generate')

test('CE · cinq questions choisies par défaut, des questions avancées et un corrigé par choix',()=>{
  for(const unit of ['identite',...Object.keys(suites)]) {
    for(let i=0;i<sceneCount;i++) for(const advanced of [false,true]) {
      const pool=scenePool(unit,i,advanced)
      assert.equal(pool.questions.length,advanced?(readingBank(unit)?7:6):5,pool.key)
      assert.equal(picked(pool).length,5)
      for(const q of pool.questions){
        assert.ok(q.prompt && q.answer && q.choices.length>=2,pool.key+' '+q.prompt)
        assert.equal(q.choices.filter(c=>c.correct).length,1)
        if(q.images) {
          assert.equal(q.images.filter(c=>c.correct).length,1)
          assert.equal(new Set(q.images.map(c=>c.image)).size,q.images.length)
        }
      }
    }
  }
})

test('CE · cocher dans un ordre différent conserve la forme de chaque question et masque les solutions',()=>{
  const pool=scenePool('identite',6,false)
  const selection={key:pool.key,ids:[4,0,1,0,100]}
  assert.deepEqual(picked(pool,selection),[4,0,1])
  assert.deepEqual(picked(scenePool('identite',7,false),selection),[0,1,2,3,4])
  const modes=['qcm_image','lignes',undefined,undefined,'qcm_texte']
  const render=correction=>renderToStaticMarkup(createElement(FleForms.Provider,{value:{start:0,modes,change:()=>{}}},
    createElement(FleQuestions,{pool,selection,correction})))
  const student=render(false)
  assert.deepEqual([...student.matchAll(/data-format="([^"]+)"/g)].map(m=>m[1]),['qcm_texte','qcm_image','lignes'])
  assert.equal((student.match(/<img /g)??[]).length,3)
  assert.doesNotMatch(student,/fd-key|☑/)
  const answers=render(true)
  assert.equal((answers.match(/☑/g)??[]).length,2)
  assert.ok(answers.includes(pool.questions[1].answer))
  assert.doesNotMatch(answers,/<button/)
})

test('Dossiers · les lectures et les écoutes gardent leurs propres sélections après génération et sauvegarde',()=>{
  const {menu,block,generate,activity}=setup('fle-a1-l01','identite')
  const [reading]=comprehensionPicks(menu,block,'CE')
  const pool=scenePool('identite',0,false)
  block.fleDossier={part:'CE',scenario:0,questions:{key:pool.key,ids:[3,1]}}
  const pages=JSON.parse(JSON.stringify(generate([reading,{...reading,scenario:1}])))
  const [first,second]=pages.map(p=>generateFle(p,7).items[0].flePage.dossier)
  assert.deepEqual(picked(dossierPool(activity.lesson,first),first.options.questions),[3,1])
  assert.equal(picked(dossierPool(activity.lesson,second),second.options.questions).length,5)
  const listening=dossierPool(activity.lesson,{unit:'identite',part:'CO',options:{track:0}})
  assert.equal(listening.questions.length,5)
  const {listening:track}=get('fle/dossier/ecoutes')
  const {tcfExerciseById}=get('tcf/loader')
  const ex=tcfExerciseById(track('identite',0).id)
  for(const row of listening.questions){
    const source=ex.questions.find(q=>q.enonce===row.prompt)
    assert.ok(source)
    assert.equal(row.choices.find(c=>c.correct).text,source.choix.find(c=>c.correct).texte)
  }
  for(const [unit,entries] of Object.entries(tracks)) for(const [i] of entries.entries()) {
    const pool=dossierPool(null,{unit,part:'CO',options:{track:i}})
    assert.equal(picked(pool).length,Math.min(pool.questions.length,5))
    for(const q of pool.questions){
      assert.ok(q.answer && q.prompt,unit)
      assert.equal(q.choices.filter(c=>c.correct).length,1)
      if(q.images)assert.ok(q.images.every(c=>c.image))
    }
  }
})

test('FLE · les pistes de la bibliothèque utilisent le même indice pour la sélection et le format TCF',()=>{
  const activity=fleTypes.find(a=>a.kind==='skill' && a.lesson==='B1' && a.skill==='CO')
  const choice=fleResources(activity)[0]
  const pool=bankPool(choice)
  const config={exerciseType:activity.id,topic:activity.topic,fleResourceKey:choice.key,
    fleQuestions:{key:pool.key,ids:[3,0]},tcfFormModes:[undefined,'lignes','qcm_texte']}
  const rows=generateFle(config,42).items.flatMap(i=>i.tcf?.kind==='audio_cadre'?i.tcf.questions:[])
  assert.deepEqual(rows.map(q=>q.enonce),[pool.questions[3].prompt,pool.questions[0].prompt])
  assert.deepEqual(rows.map(q=>q.formModeIndex),[1,2])
  assert.equal(rows[0].kind,'lignes')
  assert.equal(rows[1].kind,'qcm')
})

test('A1 et A2 · le dossier proposé commence par les objectifs puis 15 cartes et cible la grammaire du sous-thème',()=>{
  const {chapter} = get('fle/dossier/parcours')
  let count = 0
  for (const [topic,units] of Object.entries(subthemes)) for (const unit of units) {
    const {menu,activity,generate} = setup(topic,unit)
    const {items,initial,objectives} = fleExerciseChoices(menu)
    const words = vocabulary(activity.lesson,unit)
    assert.equal(new Set(words.map(w=>w.word)).size,15,unit)
    assert.ok(words.every(w=>w.image),unit)
    assert.ok(items.every(item=>item.category==='Communication' || item.options && unitFor(item.type)===unit),unit)
    const grammar = items.filter(item=>item.options?.part==='grammaire')
    assert.ok(grammar.length>1 && grammar.every(item=>initial.has(item.id)),unit)
    assert.ok(initial.has(objectives.id) && !initial.has('guide'),unit)
    const picks = [...initial].map(id=>({id}))
    const pages = generate(picks)
    assert.deepEqual(pages.slice(0,3).map(p=>p.fleDossier.view ?? p.fleDossier.part),['objectifs','lexique','explanation'],unit)
    assert.equal(pages.filter(p=>p.fleDossier.part==='grammaire').length,grammar.length,unit)
    assert.equal(pages.filter(p=>p.fleDossier.part==='theorie').length,1,unit)
    const theory=pages[pages.findIndex(p=>p.fleDossier.part==='grammaire')-1]
    assert.equal(theory.fleDossier.part,'theorie',unit)
    const face=buildWorksheets([theory],37)[0].items[0].flePage.dossier
    const rule=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction:false}))
    assert.ok(rule.includes(renderToStaticMarkup(situationBanks.get(unit)?.rule ?? chapter(unit).rule)),unit)
    const [intro,lexicon] = buildWorksheets(pages.slice(0,2),37).map(page=>page.items[0].flePage.dossier)
    for (const correction of [false,true]) {
      const render = face=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction}))
      const html = render(intro)
      assert.ok(html.includes(chapter(unit).goal),unit)
      assert.doesNotMatch(html,/Garder cette page|Préparation|Guide pédagogique/)
      assert.equal((render(lexicon).match(/<figure/g) ?? []).length,15,unit)
    }
    assert.equal(generate([grammar[0]]).length,1,unit)
    count++
  }
  assert.equal(count,136)
})

const {redrawDossier} = get('fle/dossier/worksheet')
const {selectFleOption} = get('components/generator/fle-selection')

test('Productions écrites A1 · situations distinctes, corrigés et changement de compétence',()=>{
  const tasks = new Set(), answers = new Set()
  for (const [topic,ids] of Object.entries(subthemes)) for (const unit of ids) {
    const bank = writingBank(unit)
    if (!bank) continue
    const {menu,block,generate} = setup(topic,unit)
    const picks = comprehensionPicks(menu,block,'PE')
    assert.equal(bank.length,25,unit)
    assert.equal(new Set(bank.map(([title])=>title)).size,25,unit)
    const readings = readingBank(unit)
    // Ces productions publiées avant les CE ont leur propre support. Vérifier les
    // deux documents au même numéro pour ne pas écraser le travail de rédaction.
    const linked = ['identite','nationalites','metiers','a1-l02'].includes(unit)
    if (readings && !linked) {
      const name = {
        'a1-l03':'invitations', 'a1-l04':'pieces', 'a1-l05':'appareils',
        'a1-l06':'immeuble', 'a1-l07':'cours', 'a1-l08':'toilette', 'a1-l09':'collegues',
        'a1-l10':'essayage',
      }[unit] ?? unit
      const originals = get('fle/ecriture/a1/'+name)[name]
      assert.deepEqual(bank, originals)
      for(const advanced of [false,true]) {
        const pair = generate([{id:'CE',scenario:1,advanced},{id:'PE',scenario:1,advanced}])
        const [read,write] = buildWorksheets(pair,37).map(page=>{
          const face=page.items[0].flePage.dossier
          return renderToStaticMarkup(createElement(ScenarioPage,{face,level:'A1',correction:true}))
        })
        const source = readings[1][advanced ? 2 : 1]
        const target = originals[1][advanced ? 2 : 1]
        assert.ok(read.includes(source) && !read.includes(target),unit)
        assert.ok(write.includes(target) && !write.includes(source),unit)
      }
    } else if (linked) {
      assert.deepEqual(bank.map(w=>w.slice(0,3)),readings.map(r=>r.slice(0,3)),unit)
    }
    for (const advanced of [false,true]) {
      const pages = generate(picks.map(p=>({...p,advanced})))
      const sheets = buildWorksheets(JSON.parse(JSON.stringify(pages)),37)
      assert.equal(sheets.length,25,unit)
      for (const [i,sheet] of sheets.entries()) {
        const face = sheet.items[0].flePage.dossier
        assert.equal(face.options.writingRevision,1,unit)
        assert.equal(face.options.scenario,i)
        const render = correction=>renderToStaticMarkup(createElement(ScenarioPage,{face,level:'A1',correction}))
        const student = render(false), key = render(true)
        const [title,easy,plus,task,model,challenge,example] = bank[i]
        const note = unit+' · '+title
        const instruction = advanced ? challenge : task
        const answer = advanced ? example : model
        assert.notEqual(easy,plus,note)
        assert.ok(!tasks.has(instruction) && !answers.has(answer),note)
        tasks.add(instruction)
        answers.add(answer)
        assert.ok(student.includes(advanced ? 'Avancé' : 'Facile'),note)
        assert.ok(student.includes(advanced ? plus : easy),note)
        const clock = bank[i][7]
        assert.ok(bank[i].slice(0,7).every(value=>value.trim().length>0), note)
        if (clock !== undefined) {
          assert.ok(['2h30','5h10','8h15','9h45'].includes(clock), note)
          const src = '/lib/images/grammaire/fle/supports/horloge-'+clock+'.webp'
          assert.ok(require('node:fs').existsSync(root+'/public'+src),note)
          assert.ok(student.includes(src) && key.includes(src),note)
        }
        for (const page of [student,key]) assert.ok(instructionText(page).includes(instruction),note)
        assert.doesNotMatch(student,/Exemple de réponse|fd-key|undefined/)
        assert.ok(key.includes(answer),note)
        assert.equal((student.match(/class="fle-line"/g)??[]).length,advanced ? 10 : 7,note)
      }
    }
    const last = generate([{...picks[24],advanced:true}])[0]
    assert.equal(comprehensionPicks(menu,last,'PE')[0].scenario,24)
    for (const skill of ['CE','PO','PE']) {
      const item = menu.items.find(i=>i.id===skill)
      const next = selectFleOption(block.domain,last,item).fleDossier
      const total = comprehensionPicks(menu,last,skill).filter(p=>p.scenario!=null).length
      assert.equal(next.scenario,24%total,unit+' '+skill)
    }
    const first = generate([picks[0]])[0].fleDossier
    const draws = Array.from({length:24},(_,seed)=>redrawDossier(first,seed,0,undefined,unit).scenario)
    assert.equal(new Set(draws).size,24,unit)
    assert.ok(!draws.includes(0) && draws.includes(24),unit)
  }
  const lessons = ['01','02','21','22','03','04','05','06','07','08','09','10']
  for (const lesson of lessons) {
    for (const unit of subthemes['fle-a1-l'+lesson]) assert.ok(writingBank(unit),unit)
  }
})

test('Productions écrites · repérer les doublons après retrait des prénoms et nombres',()=>{
  const titles = new Set(), seen = []
  for (const unit of new Set(Object.values(subthemes).flat())) {
    for (const [title,easy,advanced,task,,challenge] of writingBank(unit) ?? []) {
      assert.ok(!titles.has(title),title)
      titles.add(title)
      for (const text of [easy+' '+task,advanced+' '+challenge]) {
        const words = text.replace(/\p{Lu}\p{L}*|\d+/gu,'#').toLowerCase().match(/[\p{L}#]+/gu)
        const triples = new Set(words.slice(2).map((_,i)=>words.slice(i,i+3).join(' ')))
        for (const other of seen) {
          if (other.title===title) continue
          let common=0
          for (const t of triples) if (other.triples.has(t)) common++
          const similarity=2*common/(triples.size+other.triples.size)
          assert.ok(similarity<.45,other.title+' / '+title+' · '+similarity)
        }
        seen.push({title,triples})
      }
    }
  }
})


test('FLE · groupes, exercices et feuilles conservent des compteurs distincts',()=>{
  const {generate}=setup('fle-a1-l01','identite')
  const picks=[5,7,9,11,21,27,36,38,40].map(id=>({id:'vocabulaire-'+id,quantity:id===36?13:undefined}))
  const pages=generate([...picks,{id:'grammaire-1'},{id:'grammaire-2'},{id:'grammaire-3'}])
  const sheets=buildWorksheets(JSON.parse(JSON.stringify(pages)),42)
  assert.deepEqual(sheets.map(p=>[p.fleNumbering.group,p.fleNumbering.exercise]),[
    [1,1],[1,1],[2,2],[2,3],[2,4],[3,5],[4,7],[5,9],[5,9],[5,10],[5,11],[1,12],[1,13],[2,14],
  ])
  assert.deepEqual(sheets.filter(p=>p.isContinuation).map(p=>p.configIndex),[0,6])
  const resized=buildWorksheets([{...pages[0],fleDossier:{...pages[0].fleDossier,
    training:{...pages[0].fleDossier.training,quantity:4}}},...pages.slice(1)],42)
  assert.equal(resized.length,sheets.length-1)
  assert.equal(resized.at(-1).fleNumbering.exercise,14)
  const reduced=buildWorksheets(pages.slice(1),42)
  assert.equal(reduced[0].fleNumbering.group,1)
  assert.equal(reduced.at(-1).fleNumbering.exercise,13)
})

test('La bordure est désactivée par défaut et reste réglable par famille',()=>{
  const {defaultPageBorder,readPageBorder,storePageBorder}=get('components/generator/page-border')
  const saved=global.window
  const prefs=new Map()
  global.window={localStorage:{getItem:k=>prefs.get(k),setItem:(k,v)=>prefs.set(k,v)}}
  try {
    for (const domain of [undefined,'fle-a1','fle-a2','fle-b1','tcf-cfr','tpf','algebra']) {
      assert.equal(defaultPageBorder(domain),false)
      assert.equal(readPageBorder(domain),false)
    }
    storePageBorder(true,'fle-a1')
    assert.equal(readPageBorder('fle-a2'),true)
    assert.equal(readPageBorder('tcf-cfr'),false)
    assert.equal(readPageBorder('algebra'),false)
  } finally {
    if (saved===undefined) delete global.window
    else global.window=saved
  }
})
