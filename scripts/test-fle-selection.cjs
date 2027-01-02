const {test} = require('node:test')
const assert = require('node:assert/strict')
const {root,load} = require('./gattegno-loader.cjs')
const get = path=>load(root+'/src/'+path)
const {fleTypes} = get('fle/catalog')
const {subthemes} = get('fle/dossier/debut')
const {unitFor,wordBank} = get('fle/dossier/parcours')
const {supports} = get('fle/co/banque')
const {listeningOrder,documentsFor} = get('fle/co/media')
const {writtenChoices,writingIndices,writingType,readingIndices,readingIndex,extraReading} = get('fle/documents')
const shortLists = {portrait:22,dateInvitation:13,mois:12,saisons:12,heureInvitation:12}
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
      assert.deepEqual(menu.groups,['Vocabulaire','Grammaire','Communication',...(menu.items.some(i=>i.category==='Mise en situation')?['Mise en situation']:[])],key)
      assert.equal(new Set(menu.items.map(i=>i.id)).size,menu.items.length,key)
      const skills = ['CO','CE','PO','PE'].map(s=>comprehensionPicks(menu,block,s))
      const audio = skills[0]
      assert.deepEqual(audio.map(a=>a.track),listeningOrder(key),key)
      assert.equal(new Set(audio.map(a=>documentsFor(key)[a.track].src)).size,audio.length,key)
      assert.ok(audio.length>=4,key)
      if (unit) assert.equal(new Set(audio.map(a=>a.track)).size,audio.length,key)
      audios+=audio.length
      for(const list of skills.slice(1)) {
        const total = list === skills[2] ? 21 : list === skills[1] ? readingIndices(key).length : writtenChoices(key,'PE').length
        assert.equal(list.length,total,key)
        assert.equal(new Set(list.map(p=>p.scenario)).size,total,key)
      }
      if (readingBank(key)) {
        // Les documents ajoutés sont vérifiés avec leurs formats propres dans test-fle-documents.
        const original=skills[1].filter(p=>p.scenario<readingBank(key).length)
        const pages = generate(original.map(p=>({...p,advanced:true,format:'qcm_image'})))
        assert.equal(pages.length,25)
        const generated = buildWorksheets(JSON.parse(JSON.stringify(pages)),37)
        assert.equal(generated.length,25)
        assert.deepEqual(generated.map(s=>s.items[0].flePage.dossier.options.scenario),original.map(p=>p.scenario))
        for (const s of generated) {
          const face = s.items[0].flePage.dossier
          assert.equal(face.unit,key)
          const html = renderToStaticMarkup(createElement(ScenarioPage,{face,level:topic.startsWith('fle-a2')?'A2':'A1',correction:false}))
          assert.ok(html.includes(readingBank(key)[face.options.scenario][2]),key+' · '+face.options.scenario)
        }
        assert.deepEqual(pages.map(p=>p.fleDossier.scenario),original.map(p=>p.scenario))
        if (readingFormats(key).some(f=>f==='qcm_image')) {
          assert.ok(pages.every(p=>p.tcfFormModes?.length===(topic.startsWith('fle-a1')?10:7) && p.tcfFormModes.every(m=>m==='qcm_image')))
        } else {
          assert.ok(pages.every(p=>p.tcfFormModes===undefined),key)
        }
      }
      assert.deepEqual(menu.items.filter(i=>i.options?.part==='PO' || i.id==='roles').map(i=>i.id),topic.startsWith('fle-a1') ? ['PO','PO2'] : ['PO'],key)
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
  assert.equal(units,154)
  assert.ok(audios>=units*4)
})

// Les verbes et les nombres peuvent être balisés dans la consigne.
const instructionText = page => page.replace(/<\/?strong>|<span class="worksheet-numeral">|<\/span>/g,'')

test('Chaque scénario donne un support et un corrigé cohérent',()=>{
  for(const unit of ['identite',...Object.keys(suites)]) {
    const level = unit.startsWith('fle-b1') ? 'B1' : unit.endsWith('A2') || unit.startsWith('a2-') ? 'A2' : 'A1'
    for (const [scenario,scene] of scenarios(unit).entries()) {
      const render = (part,advanced,correction)=>renderToStaticMarkup(createElement(ScenarioPage,{
        face:{part,unit,options:{part,scenario,advanced}},level,correction,
      }))
      for (const part of ['CE','PE']) {
        const standard=render(part,false,false), advanced=render(part,true,false)
        if (part==='CE' && readingIndex(unit,scenario)!==scenario) {
          const index=readingIndex(unit,scenario)
          assert.ok(extraReading(unit,index).source.id.startsWith('fle-ce/'+unit+'/'))
          assert.notEqual(standard,advanced)
          assert.match(standard,/Facile · A1.1/)
          assert.match(advanced,/Difficile · A1.2/)
          assert.ok(standard.includes('data-scenario="'+index+'"'),unit)
          assert.ok(!standard.includes('fd-key'))
          assert.ok(render(part,true,true).includes('fd-key'))
          continue
        }
        assert.notEqual(standard,advanced,unit)
        assert.equal(standard.includes('fd-key'),false)
        const text = part==='CE' ? readingBank(unit)?.[scenario]?.[2] ?? scene[2] : ['identite','nationalites','metiers','salutations'].includes(unit) ? writingBank(unit)[scenario][5] : scene[8]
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
  const {libelleMot}=get('fle/vocabulaire/articles')
  const selected=vocabulary(activity.lesson,'identite')
  assert.deepEqual(selected.map(w=>libelleMot(w.word)),[
    'une personne','un nom de famille','un prénom',
    'une carte d’identité','un permis de séjour','un passeport',
    'un drapeau','un pays d’origine','une nationalité',
    'le domicile','un courriel','un numéro de téléphone',
    'un âge','une profession','une langue parlée',
  ])
  assert.match(selected[12].image,/gateau-24\.webp$/)
  assert.ok(words.slice(15).some(w=>w.word==='l’alphabet'))
  const {audioGroup,audioSelection}=get('fle/vocabulaire/groupe')
  assert.deepEqual(audioGroup(audioSelection('identite',selected)).labels,selected.map(w=>libelleMot(w.word)))
  assert.equal(audioGroup('identite.ABC').labels[0],'une carte d’identité')
  block.fleDossier={part:'lexique',words:words.slice(0,13),track:2}
  const listening = comprehensionPicks(menu,block,'CO')
  assert.deepEqual(listening.map(p=>p.track),listeningOrder('identite'))
  const pages=generate([{id:'guide'},{id:'lexique'},menu.items.find(i=>i.explanation),...listening])
  const printed=buildWorksheets(JSON.parse(JSON.stringify(pages)),10)
  assert.equal(printed.length,4+listening.length)
  assert.equal(printed[3].isContinuation,true)
  assert.equal(isFleGuide(printed[0]),true)
  assert.equal(printed[2].items[0].flePage.dossier.options.view,'explanation')
  assert.deepEqual(studentFolios(printed.map(p=>[p])),{count:1,offsets:Array(printed.length).fill(1)})
  assert.equal(new Set(pages.slice(-listening.length).map(p=>p.fleDossier.track)).size,listening.length)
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

for (const [level,count,wordsCount] of [['a1',84,1306],['a2',55,830]]) test(level.toUpperCase()+' · lexique, activités adaptées, dictée sans modèle et 20 textes par sous-thème',()=>{
  let n=0
  const checked = new Set()
  for (const [topic,units] of Object.entries(subthemes)) if(topic.startsWith('fle-'+level+'-')) for (const unit of units) {
    const {menu,activity,generate}=setup(topic,unit)
    const words=vocabulary(activity.lesson,unit)
    const cards=words.map(describe)
    for (const card of cards) assert.equal(groups(card).join('').replaceAll(' ',''),card.label.replaceAll(' ',''),card.label)
    const sequence=menu.items.filter(i=>i.options?.training?.sequence===level)
    const grammar=(level==='a2'?menu.complements:menu.items).filter(i=>i.options?.training?.subject==='grammaire')
    if (unit==='nationalites'||unit==='metiers') {
      assert.equal(grammar.length,0,unit)
      assert.equal(menu.items.filter(i=>i.options?.accordA1).length,unit==='metiers'?9:7,unit)
    } else if(unit==='parente'||unit==='etatCivil'){
      assert.equal(grammar.length,0,unit)
      assert.equal(menu.items.filter(i=>i.options?.pronoun).length,0)
      assert.equal(menu.items.filter(i=>i.options?.familyMode).length,unit==='parente'?10:14)
    } else if(unit==='a1-l02'){
      assert.deepEqual(grammar.map(i=>i.id),['grammaire-6'])
      assert.equal(menu.items.filter(i=>i.options?.possessive).length,14)
    } else if (unit==='a1-l03') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,3,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[171,172,173,174,175,176,181,182,183,184,185],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===2),unit)
    } else if (unit==='buffet') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[191,192,193,194,195],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===2),unit)
    } else if (['adresse','logements','a1-l04','a1-l05','reparateurs','pannes','a1-l06','qualites','voisinage','animaux','vieClasse','a1-l07','campus','materiel','devoirs','inscription','tempsJournee','rituels','a1-l08','troisRepas','quotidien'].includes(unit)) {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      const codes={adresse:[201,202,203,204],logements:[211,212,213,214],'a1-l04':[221,222,223,224],
        'a1-l05':[231,232,233,234],reparateurs:[241,242,243,244],pannes:[251,252,253,254],
        'a1-l06':[261,262,263,264],qualites:[271,272,273,274],voisinage:[281,282,283,284,285,286],animaux:[291,292,293,294],vieClasse:[301,302,303,304],
      'a1-l07':[311,312,313,314],campus:[321,322,323,324],materiel:[331,332,333,334],devoirs:[341,342,343,344],inscription:[351,352,353,354],
      tempsJournee:[361,362,363,364],rituels:[371,372,373,374],'a1-l08':[381,382,383,384],troisRepas:[391,392,393,394],quotidien:[401,402,403,404]}[unit]
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),codes,unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===2),unit)
    } else if (unit==='saisons') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[1351,1352,1353,1354,1355,1356,1357,1358,1359,1360],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===3),unit)
    } else if (unit==='caractere') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[121,122,123,124,125,126],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===3),unit)
    } else if (unit==='mois' || unit==='dateInvitation') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),unit==='mois'?[141,142,143,144,145]:[131,132,133,134,135],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===3),unit)
    } else if (unit==='heureInvitation') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[161,162,163,164,165],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===3),unit)
    } else if (unit==='portrait') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[1401,1402,1403,1404,1405,1406,1407],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===3),unit)
    } else if (unit==='descriptionLieu') {
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[98,99,100,103,104,105,106,107,108,109,110],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===3),unit)
    } else if (get('fle/grammaire/a1/cahier').parcoursCahier[unit]) {
      const codes=Object.keys(get('fle/grammaire/a1/parcours').ateliers(unit)).map(Number)
      assert.deepEqual(generate(grammar).flatMap(p=>[p,...p.extraBlocks??[]]).map(p=>p.fleDossier.step.session.tasks[0].id),codes,unit)
      assert.equal(new Set(grammar.map(i=>i.section)).size,1,unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===2),unit)
    } else if (situationBanks.get(unit)?.revision===3) {
      assert.equal(new Set(grammar.map(i=>i.stage)).size,5,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),[4,6,7,8,11,16],unit)
      assert.ok(grammar.every(i=>i.options.grammarRevision===3),unit)
    } else {
      assert.equal(new Set(grammar.map(i=>i.stage)).size,unit==='identite'?1:10,unit)
      assert.deepEqual(generate(grammar).map(p=>p.fleDossier.step.session.tasks[0].id),unit==='identite'?[2,4,1,3,7]:Array.from({length:16},(_,i)=>i+1),unit)
    }
    const formats=menu.items.filter(i=>i.options?.training?.subject==='vocabulaire')
    assert.equal(new Set(formats.map(i=>i.id)).size,formats.length,unit)
    if (level==='a2') assert.ok(formats.length>=40 && formats.length<=46,unit+" · "+formats.length)
    assert.ok(!formats.some(item=>item.id==='vocabulaire-18'),unit)
    const {initial,review,vocabulary:defaults}=fleExerciseChoices(menu)
    assert.equal(review.id,'vocabulaire-50',unit)
    assert.ok(!defaults.includes(review) && initial.has(review.id),unit)
    assert.ok(sequence.every(item=>initial.has(item.id)),unit)
    const pages=generate(sequence)
    const ids=pages.flatMap(p=>[p,...p.extraBlocks??[]]).flatMap(p=>p.fleDossier.training.ids)
    assert.deepEqual(ids,[5,3,17,7,9,11,21,22,27,28,29,33,34,31,32,...(unit==='descriptionLieu'?[52,53]:[]),49,36,38,48,40,50]
      .filter(id=>a1Batches(cards,id).length && !(unit==='descriptionLieu'&&id===29) && !(unit==='metiers'&&[27,28,31,32,33,34].includes(id))),unit)
    for(const [id,amount] of [[5,15],[3,15],[17,6],[7,10],[9,12],[11,10],[21,6],[22,6],[48,10],[36,10],[38,7],[40,4]]) {
      const available=unit==='dateInvitation' && id===40 ? 3 : cards.length
      assert.equal(a1Batches(cards,id).flat().length,Math.min(amount,available),unit+' · '+id)
    }
    for (const [left,right] of [[21,22],[27,28],[31,32],[33,34],[48,40]]) {
      // Les listes courtes conservent la dictée de dix mots. L’exercice suivant est indépendant.
      if(left===48 && cards.length<=12) continue
      const pool=[...a1Batches(cards,left).flat(),...a1Batches(cards,right).flat()]
      assert.equal(new Set(pool.map(c=>c.word)).size,pool.length,unit)
    }
    if (unit==='a1-l09') assert.deepEqual(ids.filter(id=>id>25 && id<36),[27,28,29,33,34,31,32])
    for(const page of pages.flatMap(p=>[p,...p.extraBlocks??[]])) {
      const options=page.fleDossier
      for (const step of dossierSteps(activity.lesson,unit,options))
      for (const correction of [false,true]) {
        const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,correction,face:{...step,unit,options}}))
        assert.doesNotMatch(html,/<header>/)
        if ([7,9].includes(options.training.ids[0])) assert.doesNotMatch(html,/fd-illustrated-clue/)
        assert.doesNotMatch(html,/<audio|fle-listen|fle-codes/)
        if (!correction && [11,36].includes(options.training.ids[0])) {
          const assistance = options.training.ids[0]===11?'guide':'autonome'
          const change={...options,training:{...options.training,help:assistance}}
          const variant=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,correction,face:{...step,unit,options:change}}))
          if (assistance==='guide') assert.match(variant,/Je commence par/)
          else assert.doesNotMatch(variant,/<img/)
        }
        assert.doesNotMatch(html,/undefined|\[object Object\]|NaN|>\s*~\s*</)
        if (!correction && html.includes('data-format="40"')) assert.equal((html.match(/class="va-write"/g) ?? []).length,4,unit)
        if (!correction && html.includes('data-format="48"')) {
          const dictation=html.split('data-format="48"')[1].split('</section>')[0]
          assert.equal((dictation.match(/class="va-write"/g) ?? []).length,10,unit)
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
      if(checked.has(c.word)) assert.ok((unit==='couleurs' && c.word==='gris') || (unit==='tempsJournee' && ['midi','minuit'].includes(c.word)) || ['qualites','a1-l09'].includes(unit) && wordBank(activity.lesson,'caractere').some(w=>w.word===c.word),unit+' · '+c.word)
      checked.add(c.word)
      assert.notEqual(example(c,0),example(c,1),c.word)
      const sentences=phrases(c).map(p=>p.split(/(?<=[.!?]) +/).find(s=>s.includes('~')).replace('~',c.bare))
      assert.ok(new Set(sentences).size>=5,c.word)
      assert.ok(classes[c.word],unit+' · '+c.word)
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
  const list=all.filter(w=>w.word!=='un permis de séjour').slice(0,12)
  block.fleDossier={part:'lexique',view:'lexique',words:list}
  const pages=generate([{id:'lexique'},menu.items.find(i=>i.explanation),...[11,17,36,49].map(i=>({id:'vocabulaire-'+i}))])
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
    if (id===17) assert.equal(assisted,without)
    assert.ok(!normal.includes('permis de séjour'))
  }
  const story=cloze('identite',vocabulary(activity.lesson,'identite').map(describe),9,15)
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

test('CE · cinq questions communes et cinq de plus en A1 difficile',()=>{
  for(const unit of ['identite',...Object.keys(suites)]) {
    for(let i=0;i<sceneCount;i++) for(const advanced of [false,true]) {
      const pool=scenePool(unit,i,advanced)
      const graded=get('fle/documents/lectures/support').readingLevel(unit)==='fle-a1'
      assert.equal(pool.questions.length,advanced?(graded?10:readingBank(unit)?7:6):5,pool.key)
      assert.equal(picked(pool).length,graded && advanced ? 10 : 5)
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
  assert.doesNotMatch(student,/fd-key|is-filled/)
  const answers=render(true)
  assert.equal((answers.match(/fle-answer-box is-filled/g)??[]).length,2)
  assert.ok(answers.includes(pool.questions[1].answer))
  assert.doesNotMatch(answers,/<button/)
})

test('CO · le crayon accompagne la poignée et la fiche Identité garde la réponse dans le corrigé',()=>{
  const {QuestionPicker}=get('fle/comprehension/QuestionList')
  const {QuestionEditorPanel}=get('fle/comprehension/forms')
  const {Dossier}=get('fle/dossier/Dossier')
  const {activity}=setup('fle-a1-l01','identite')
  const lesson=activity.lesson
  const face={unit:'identite',part:'CO',index:0,options:{part:'CO',track:0}}
  const pool=dossierPool(lesson,face)
  const panel={current:false,scope:'fiche',target:null,show:()=>{}}
  const picker=renderToStaticMarkup(createElement(QuestionEditorPanel.Provider,{value:panel},
    createElement(QuestionPicker,{pool,change:()=>{}})))
  assert.equal((picker.match(/class="fq-edit"/g)??[]).length,5)
  assert.match(picker,/Modifier la question 2 et sa réponse.*Déplacer la question 2/)
  const index=pool.questions.findIndex(q=>q.answer==='Lina')
  assert.ok(index>=0)
  face.options.questions={key:pool.key,ids:[index],edits:{[index]:{
    prompt:'Quel est son prénom ?',answer:'Elle se prénomme Lina.',
  }}}
  const render=correction=>renderToStaticMarkup(createElement(FleForms.Provider,{value:{
    start:0,modes:pool.questions.map(()=>'lignes'),
  }},createElement(Dossier,{lesson,face:JSON.parse(JSON.stringify(face)),correction})))
  const student=render(false)
  assert.ok(student.includes('1. Quel est son prénom ?'))
  assert.match(student,/audio-fle=co\.001/)
  assert.doesNotMatch(student,/Elle se prénomme Lina|fq-edit/)
  assert.ok(render(true).includes('Elle se prénomme Lina.'))
  assert.equal(dossierPool(lesson,face).questions[index].answer,'Lina')
})

test('FLE · une édition suit la question, reste sur sa fiche et corrige le bon choix',()=>{
  const {editedQuestion}=get('fle/comprehension/questions')
  const pool=scenePool('identite',6,false)
  const original=pool.questions[0]
  const before=JSON.stringify(pool)
  const other=original.images.find(c=>!c.correct)
  const moved=editedQuestion(original,{answer:other.text})
  for(const choices of [moved.images,moved.choices]){
    assert.deepEqual(choices.filter(c=>c.correct).map(c=>c.text),[other.text])
  }
  const modes=['qcm_image','lignes']
  const selection={key:pool.key,ids:[1,0],edits:{
    0:{prompt:'Quel est son métier ?',answer:'Dentiste'},
    1:{prompt:'Où habite-t-elle ?',answer:'Yverdon'},
  }}
  const render=(correction,key=pool.key)=>renderToStaticMarkup(createElement(FleForms.Provider,{value:{start:0,modes}},
    createElement(FleQuestions,{pool,selection:{...selection,key},correction})))
  assert.match(render(true),/1\. Où habite-t-elle \?.*Yverdon.*data-format="qcm_texte".*2\. Quel est son métier \?.*fle-answer-box is-filled[^<]*<\/span><span class="tcf-lettre">[A-Z]<\/span><span class="fd-key">Dentiste<\/span>/)
  assert.doesNotMatch(render(false),/Yverdon|is-filled|<img /)
  assert.doesNotMatch(render(true,'autre'),/Dentiste|Yverdon/)
  assert.equal(JSON.stringify(pool),before)
})

test('CE · une nouvelle réponse remplace le choix corrigé sans changer le document de référence',()=>{
  const {readingItems}=get('fle/comprehension/resources')
  const child={id:'1',prompt:'Où ?',answers:['Sion'],response:'choice',
    options:['Sion','Genève','Bâle'].map((text,id)=>({text,id:String(id)}))}
  const q={unit:{kind:'reading',text:'Rendez-vous demain à Sion.',questions:[child]}}
  const generate=answer=>readingItems({key:'ce',skill:'CE'},
    {fleQuestions:{key:'ce',ids:[0],edits:{0:{answer,prompt:'Dans quelle ville ?'}}}},q)[1]
  const fresh=generate('Lausanne')
  assert.equal(fresh.prompt,'Dans quelle ville ?')
  assert.equal(fresh.answer,'Lausanne')
  assert.deepEqual(fresh.grammar.unit.questions[0].options.map(c=>c.text),['Lausanne','Genève','Bâle'])
  const other=generate('Genève').grammar.unit.questions[0]
  assert.deepEqual(other.answers,['Genève'])
  assert.deepEqual(other.options,child.options)
  assert.deepEqual(child.answers,['Sion'])
})

test('Dossiers · les lectures et les écoutes gardent leurs propres sélections après génération et sauvegarde',()=>{
  const {menu,block,generate,activity}=setup('fle-a1-l01','identite')
  const [reading]=comprehensionPicks(menu,block,'CE')
  const pool=scenePool('identite',0,false)
  block.fleDossier={part:'CE',scenario:0,questions:{key:pool.key,ids:[3,1],edits:{3:{prompt:'Où ?',answer:'Ici'}}}}
  const pages=JSON.parse(JSON.stringify(generate([reading,{...reading,scenario:1}])))
  const [first,second]=pages.map(p=>generateFle(p,7).items[0].flePage.dossier)
  assert.deepEqual(first.options.questions.edits,block.fleDossier.questions.edits)
  assert.deepEqual(picked(dossierPool(activity.lesson,first),first.options.questions),[3,1])
  assert.equal(picked(dossierPool(activity.lesson,second),second.options.questions).length,5)
  const listening=dossierPool(activity.lesson,{unit:'identite',part:'CO',options:{track:0}})
  assert.equal(listening.questions.length,5)
  const {listening:track}=get('fle/dossier/ecoutes')
  const {tcfExerciseById}=get('tcf/loader')
  const ex=tcfExerciseById(track('identite',0).id)
  for(const row of listening.questions){
    const source=ex.questions.find(q=>q.enonce===row.prompt)
    if(row.prompt==="Que demande-t-on après le nom ?") {
      assert.ok(track("identite",0).transcription.includes(row.answer))
      continue
    }
    assert.ok(source)
    assert.equal(row.choices.find(c=>c.correct).text,source.choix.find(c=>c.correct).texte)
  }
  for(const [unit,entries] of Object.entries(supports)) for(const [i] of entries.entries()) {
    const pool=dossierPool(null,{unit,part:'CO',options:{track:i}})
    assert.equal(picked(pool).length,pool.questions.length)
    for(const q of pool.questions){
      assert.ok(q.answer && q.prompt,unit)
      if(q.choices.length) assert.equal(q.choices.filter(c=>c.correct).length,1)
      else assert.equal(q.initial,'lignes')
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

test('FLE · un retour à la première piste conserve l’ordre des questions et des réponses',()=>{
  const {audioItems}=get('fle/comprehension/resources')
  const exercise={
    id:'essai-deux-pistes',competence:'CO',type_exercice:'complet',
    support:{audios:['/lib/audio/essai-1.mp3','/lib/audio/essai-2.mp3'],transcription:['','']},
    questions:[1,1,2].map((audio,i)=>({
      audio,enonce:'Question '+i,type_reponse:'qcm_texte',
      choix:['Réponse '+i,'Autre choix'].map((texte,n)=>({id:String(n+1),texte,correct:n===0})),
    })),
  }
  const choice={skill:'CO',key:exercise.id,source:{type:{label:'Essai'}},support:{kind:'audio',entry:{exercise}}}
  const pool=bankPool(choice)
  const ids=[0,2,1].map(i=>pool.questions.findIndex(q=>q.prompt.endsWith('Question '+i)))
  const config={fleQuestions:{key:choice.key,ids}}
  const frames=audioItems(choice,config,42).items.map(item=>item.tcf).filter(t=>t.kind==='audio_cadre')
  assert.deepEqual(frames.map(f=>f.audioLabel),['Audio 1','Audio 2','Audio 1'])
  assert.deepEqual(frames.map(f=>f.questions[0].enonce),['Question 0','Question 2','Question 1'])
  assert.deepEqual(frames.map(f=>f.questions[0].formModeIndex),[1,2,3])
  const answers=frames.flatMap(f=>f.questions.map(q=>q.choix.find(c=>c.lettre===q.answer).texte))
  assert.deepEqual(answers,['Réponse 0','Réponse 2','Réponse 1'])
  config.fleQuestions.edits={[ids[1]]:{prompt:'À quelle heure ?',answer:'Midi'}}
  const updated=audioItems(choice,config,42).items.flatMap(item=>item.tcf?.questions??[])
  assert.deepEqual(updated.map(q=>q.enonce),['Question 0','À quelle heure ?','Question 1'])
  assert.equal(updated[1].choix.find(c=>c.lettre===updated[1].answer).texte,'Midi')
  assert.equal(exercise.questions[2].choix[0].texte,'Réponse 2')
})

test('A1 et A2 · le dossier proposé commence par les objectifs puis les cartes du lexique et cible la grammaire du sous-thème',()=>{
  const {chapter,dossierActivity} = get('fle/dossier/parcours')
  let count = 0
  for (const [topic,units] of Object.entries(subthemes)) for (const unit of units) {
    const {menu,activity,generate} = setup(topic,unit)
    const {items,initial,objectives} = fleExerciseChoices(menu)
    const words = vocabulary(activity.lesson,unit)
    assert.equal(new Set(words.map(w=>w.word)).size,shortLists[unit]??15,unit)
    assert.ok(words.every(w=>w.image),unit)
    assert.ok(items.every(item=>item.category==='Communication' || unitFor(item.supplement ? dossierActivity(topic,item.id) : item.type)===unit),unit)
    const contexts = items.filter(item=>item.options?.context)
    if(get('fle/grammaire/a1/cahier').parcoursCahier[unit]||unit==='a1-l02'||unit==='parente'||unit==='etatCivil'||['a1-l03','buffet','adresse','logements','a1-l04','a1-l05','reparateurs','pannes','a1-l06','qualites','voisinage','animaux','vieClasse','a1-l07','campus','materiel','devoirs','inscription','tempsJournee','rituels','a1-l08','troisRepas','quotidien'].includes(unit)||situationBanks.get(unit)?.revision===3)assert.equal(contexts.length,0,unit)
    else assert.ok(contexts.length && contexts.every(item=>!initial.has(item.id)),unit)
    const grammar = items.filter(item=>item.options?.part==='grammaire' && !item.options.context)
    assert.equal(initial.has('grammaire-17'),false)
    assert.ok(initial.has('vocabulaire-50'))
    assert.ok(grammar.length>1 && grammar.every(item=>initial.has(item.id)),unit)
    assert.ok(initial.has(objectives.id) && !initial.has('guide'),unit)
    const picks = [...initial].map(id=>({id}))
    const pages = generate(picks)
    const opening=pages.slice(0,5).map(p=>p.fleDossier.view ?? p.fleDossier.part)
    assert.deepEqual(opening.filter(part=>part!=='vocabulaire').slice(0,3),['objectifs','lexique','explanation'],unit)
    assert.equal(pages.flatMap(p=>[p,...p.extraBlocks??[]]).filter(p=>p.fleDossier.part==='grammaire').length,grammar.length,unit)
    assert.equal(pages.filter(p=>p.fleDossier.part==='theorie').length,unit==='nationalites'?3:unit==='metiers'?2:get('fle/dossier/notions').notionsFor(unit)?.length || get('fle/theorie/index').notions(unit).length || 1,unit)
    const theory=pages[pages.findIndex(p=>p.fleDossier.part==='grammaire')-1]
    assert.equal(theory.fleDossier.part,'theorie',unit)
    const face=buildWorksheets([theory],37)[0].items[0].flePage.dossier
    const rule=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction:false}))
    if (unit==='nationalites') assert.match(rule,/Je viens/); else if (unit==='metiers') assert.ok(rule.includes('Le verbe '),unit)
    else if(['a1-l04','voisinage','a1-l07'].includes(unit)){
      const sheets=buildWorksheets([theory],37)
      assert.equal(sheets.length,2)
      const [first,second]={
        'a1-l04':['pieces-plan','pieces-nombre'],voisinage:['buanderie-affiche','buanderie-rappel'],
        'a1-l07':['cours-planning','cours-est-ce-que'],
      }[unit]
      assert.ok(rule.includes('data-notion="'+first+'"'))
      const next=sheets[1].items[0].flePage.dossier
      assert.ok(renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:next,correction:false})).includes('data-notion="'+second+'"'))
    }
    else if(face.notion) assert.ok(rule.includes('data-notion="'+face.notion+'"') && rule.includes('Je retiens'),unit)
    else assert.ok(rule.includes(renderToStaticMarkup(situationBanks.get(unit)?.rule ?? chapter(unit).rule)),unit)
    const [intro,lexicon] = buildWorksheets([pages[0],pages.find(p=>p.fleDossier.view==='lexique')],37).map(page=>page.items[0].flePage.dossier)
    for (const correction of [false,true]) {
      const render = face=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction}))
      const html = render(intro)
      assert.ok(html.includes(chapter(unit).goal),unit)
      assert.doesNotMatch(html,/Garder cette page|Préparation|Guide pédagogique/)
      const lexiconHtml=render(lexicon)
      if(unit==='heureInvitation') {
        assert.match(lexiconHtml,/class="fd-clock-guide"/)
        assert.equal((lexiconHtml.match(/<section>/g)??[]).length,12)
      } else assert.equal((lexiconHtml.match(/<figure/g) ?? []).length,unit==='portrait'?12:words.length,unit)
    }
    assert.equal(generate([grammar[0]]).length,1,unit)
    count++
  }
  assert.equal(count,139)
})

const {redrawDossier} = get('fle/dossier/worksheet')
const {selectFleOption} = get('components/generator/fle-selection')

test('Productions écrites A1 · situations distinctes, corrigés et changement de compétence',()=>{
  const tasks = new Set(), answers = new Set()
  for (const [topic,ids] of Object.entries(subthemes)) for (const unit of ids) {
    const bank = writingBank(unit)
    if (!bank) continue
    const {menu,block,generate} = setup(topic,unit)
    const picks = comprehensionPicks(menu,block,'PE').filter(p=>p.scenario<bank.length).sort((a,b)=>a.scenario-b.scenario)
    assert.equal(bank.length,unit==='mois'?20:25,unit)
    assert.equal(new Set(bank.map(([title])=>title)).size,bank.length,unit)
    const readings = readingBank(unit)
    // Ces productions publiées avant les CE ont leur propre support. Vérifier les
    // deux documents au même numéro pour ne pas écraser le travail de rédaction.
    const linked = unit==='a1-l02'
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
        assert.ok(instructionText(write).includes(target) && !write.includes(source),unit)
      }
    } else if (linked) {
      assert.deepEqual(bank.map(w=>w.slice(0,3)),readings.map(r=>r.slice(0,3)),unit)
    }
    for (const advanced of [false,true]) {
      const pages = generate(picks.map(p=>({...p,advanced})))
      const sheets = buildWorksheets(JSON.parse(JSON.stringify(pages)),37)
      assert.equal(sheets.length,bank.length,unit)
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
        const plain=writingIndices(unit,'prompt').includes(i)
        if (plain) {
          assert.equal(student.replace(/<[^>]*>/g,''),'Production écrite'+(advanced ? plus : easy)+' '+instruction,note)
          assert.doesNotMatch(student,/<img|fd-note|fd-document-heading/u,note)
        } else {
          assert.ok(student.includes(advanced ? 'Avancé' : 'Facile'),note)
          assert.ok(student.includes(advanced ? plus : easy),note)
        }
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
        assert.equal((student.match(/class="fle-line"/g)??[]).length,plain ? 12 : advanced ? (unit==='mois'?8:10) : 7,note)
      }
    }
    const lastIndex=bank.length-1
    const last = generate([{...picks[lastIndex],advanced:true}])[0]
    assert.equal(comprehensionPicks(menu,last,'PE')[0].scenario,lastIndex)
    const reply=writingType(unit,lastIndex)==='sms'
    assert.equal(last.fleDossier.writingMode,reply?'sms':'prompt',unit)
    const other = menu.items.find(i=>i.id===(reply?'PE':'PE2'))
    const switched = selectFleOption(block.domain,last,other).fleDossier
    assert.equal(writingType(unit,switched.scenario),reply?'prompt':'sms',unit)
    for (const skill of ['CE','PO','PE']) {
      const item = menu.items.find(i=>i.id===(skill==='PE' && reply ? 'PE2' : skill))
      const next = selectFleOption(block.domain,last,item).fleDossier
      const total = comprehensionPicks(menu,last,skill).filter(p=>p.scenario!=null).length
      // Les lectures d’un sous-thème gardent leurs identifiants, parfois non consécutifs.
      const lectures=skill==='CE' ? readingIndices(unit) : undefined
      const expected=lectures && !lectures.includes(lastIndex) ? lectures[0] : lastIndex%total
      assert.equal(next.scenario,expected,unit+' '+skill)
    }
    const first = generate([picks[0]])[0].fleDossier
    const variants=writingIndices(unit,first.writingMode).filter(i=>i!==0)
    const draws = variants.map((_,seed)=>redrawDossier(first,seed,0,undefined,unit).scenario)
    assert.deepEqual(new Set(draws),new Set(variants),unit)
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


test('Pluriel et singulier · deux lots distincts sur la même feuille et quantités indépendantes',()=>{
  const {activity,generate}=setup('fle-a1-l01','identite')
  const cards=vocabulary(activity.lesson,'identite').map(describe)
  const orders=new Set()
  for (const [quantity,secondQuantity,plural,singular] of [[undefined,undefined,6,6],[4,7,4,7],[8,2,8,2]]) {
    const pages=generate([{id:'vocabulaire-33',quantity},{id:'vocabulaire-34',quantity:secondQuantity}])
    const [sheet,...rest]=buildWorksheets(pages,42)
    assert.equal(rest.length,0)
    assert.deepEqual(sheet.fleNumbering.exercises,[1,2])
    const faces=sheet.items.map(item=>item.flePage.dossier)
    const lots=faces.map(({options:{training,draw}})=>a1Batches(cards,training.ids[0],training,draw).flat())
    assert.deepEqual(lots.map(l=>l.length),[plural,singular])
    assert.equal(new Set(lots.flat().map(c=>c.singular)).size,plural+singular)
    const answers=faces.map(face=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction:true}))).join('')
    for (const [i,lot] of lots.entries()) for (const c of lot) {
      const given=i ? c.plural : c.singular
      const key=i ? c.singular : c.plural
      assert.ok(answers.includes('<span>'+given+'</span><span class="va-write"><b class="fd-key">'+key+'</b>'))
    }
  }
  for(let seed=1;seed<=10;seed++) {
    const sample=cards.filter(c=>c.plural).slice(0,8)
    const lots=[33,34].map(id=>a1Batches(sample,id,{subject:'vocabulaire',ids:[33,34]},seed).flat())
    assert.deepEqual(lots.map(l=>l.length),[4,4])
    assert.equal(new Set(lots.flat().map(c=>c.singular)).size,8)
    orders.add(lots[0].map(c=>c.word).sort().join(','))
  }
  assert.ok(orders.size>1)
})

test('Accords · deux sens sur une page, tirage sans remise et corrigé',()=>{
  const {activity,generate}=setup('fle-a1-l01','nationalites')
  const cards=vocabulary(activity.lesson,'nationalites').map(describe)
  for (const [quantity,secondQuantity,a,b] of [[undefined,undefined,6,6],[5,7,5,7],[8,4,8,4]]) {
    const sheets=buildWorksheets(generate([{id:'vocabulaire-31',quantity},{id:'vocabulaire-32',quantity:secondQuantity}]),89)
    assert.equal(sheets.length,1)
    assert.deepEqual(sheets[0].fleNumbering.exercises,[1,2])
    const faces=sheets[0].items.map(item=>item.flePage.dossier)
    const lots=faces.map(({options:{training,draw}})=>a1Batches(cards,training.ids[0],training,draw).flat())
    assert.deepEqual(lots.map(l=>l.length),[a,b])
    assert.equal(new Set(lots.flat().map(c=>c.pair.masculine)).size,a+b)
    const answers=faces.map(face=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction:true}))).join('')
    for (const [i,lot] of lots.entries()) for (const {pair} of lot) {
      const given=i ? 'Elle est '+pair.feminine : 'Il est '+pair.masculine
      const key=i ? 'Il est <b class="fd-key">'+pair.masculine : 'Elle est <b class="fd-key">'+pair.feminine
      assert.ok(answers.includes('<span>'+given+'.</span><span class="va-write">'+key+'</b>'))
    }
  }
})

test('FLE · les fiches de référence et les consignes correspondent aux exercices',()=>{
  const {menu,activity,generate}=setup('fle-a1-l01','identite')
  const picks=[{id:'lexique'},menu.items.find(i=>i.explanation),{id:'vocabulaire-3'},
    {id:'vocabulaire-17'},{id:'vocabulaire-11',quantity:15},{id:'theorie'},{id:'grammaire-1'}]
  const sheets=buildWorksheets(generate(picks),42)
  const faces=sheets.map(s=>s.items[0].flePage.dossier)
  const markup=faces.map((face,i)=>renderToStaticMarkup(createElement(Dossier,{
    lesson:activity.lesson,face,correction:false,exerciseNumbers:sheets[i].fleNumbering.exercises,
  })))
  assert.equal(sheets[0].fleNumbering.title,'Vocabulaire')
  assert.match(markup[0],/<b>Apprenez<\/b> les mots\./)
  assert.doesNotMatch(markup[0],/J’apprends les mots/)
  const explanations=markup.filter((_,i)=>faces[i].options.view==='explanation')
  assert.ok(explanations.length>1)
  const definitions=explanations.flatMap(html=>[...html.matchAll(/<p>([^<>]+)<\/p>/g)].map(m=>m[1]))
  assert.ok(definitions.includes('Nom que porte une famille.'))
  const clues=[]
  for (const [i,face] of faces.entries()) {
    const {title}=sheets[i].fleNumbering
    const html=markup[i]
    if(face.options.view==='explanation') {
      assert.equal(title,'Les mots en situation')
      assert.match(html,/<b>Apprenez<\/b> la définition des mots\./)
    }
    if(face.part==='theorie') assert.equal(title,'Notion de grammaire')
    if(face.part==='grammaire') assert.equal(title,'Exercice 1')
    const id=face.session?.tasks[0].id
    if(id===3) {
      assert.match(html,/<b>Répétez<\/b> les syllabes\./)
      assert.match(html,/class="va-puzzle"/)
      assert.doesNotMatch(html,/<\/span><b>/)
    }
    if(id===17) assert.match(html,/<b>Remettez<\/b> les syllabes dans l’ordre et <b>écrivez<\/b> le mot\./)
    if(id===11) clues.push(...[...html.matchAll(/<span>([^<>]+)<\/span><span class="va-write"/g)].map(m=>m[1]))
  }
  assert.deepEqual(clues.sort(),definitions.sort())
})

test('Syllabes · tirage de six mots, quinze sur une feuille du même exercice',()=>{
  const {activity,generate}=setup('fle-a1-l01','identite')
  const cards=vocabulary(activity.lesson,'identite').map(describe)
  const draw=(seed,quantity)=>a1Batches(cards,17,{subject:'vocabulaire',quantity},seed).map(batch=>batch.map(c=>c.word))
  assert.deepEqual(draw(20).map(b=>b.length),[6])
  assert.notDeepEqual(draw(20),draw(21))
  assert.deepEqual(draw(20,15).map(b=>b.length),[15])
  assert.equal(new Set(draw(20,15).flat()).size,15)
  assert.deepEqual(draw(20,15)[0].slice(0,6),draw(20)[0])
  const {flePadding}=get('fle/layout')
  const pages=generate([{id:'vocabulaire-17',quantity:15}])
  assert.equal(flePadding(),25)
  assert.equal(flePadding(0),0)
  const sheets=buildWorksheets(pages,20)
  assert.deepEqual(sheets.map(s=>s.fleNumbering.title),['Exercice 1'])
})

test('FLE · une feuille par exercice, dictée puis bilan sur demande',()=>{
  const {generate,activity,menu}=setup('fle-a1-l01','identite')
  const {initial,review}=fleExerciseChoices(menu)
  assert.equal([...initial].filter(id=>id.startsWith('vocabulaire-')).at(-1),'vocabulaire-40')
  assert.ok(fleExerciseChoices({...menu,current:review}).initial.has(review.id))
  const pages=generate([{id:'vocabulaire-38',quantity:15},{id:'vocabulaire-48'},{id:'vocabulaire-40'},review])
  const sheets=buildWorksheets(pages,45)
  assert.deepEqual(sheets.map(p=>p.fleNumbering.exercises),[[1],[2,3],[4]])
  const html = sheets.map(p=>p.items.map(item=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:item.flePage.dossier,correction:false}))).join(''))
  assert.equal(html[0].match(/class="phrase-order-block"/g).length,15)
  assert.match(html[0],/class="fle-num">8\./)
  assert.match(html[0],/class="fle-num">15\./)
  assert.match(html[1],/data-format="48".*data-format="40"/)
  assert.match(html[2],/data-format="50"/)
})

test('FLE · le titre du texte, les images et le corrigé suivent le choix du texte à trous',()=>{
  const {clozeTitles}=get('fle/entrainement/textes')
  const {generate,activity}=setup('fle-a1-l01','identite')
  const cards=vocabulary(activity.lesson,'identite').map(describe)
  const titles=clozeTitles('identite',cards)
  assert.equal(new Set(titles).size,20)
  for(const textIndex of [0,1,19]) {
    const [sheet]=buildWorksheets(generate([{id:'vocabulaire-49',textIndex}]),37)
    const face=sheet.items[0].flePage.dossier
    assert.equal(face.options.training.textIndex,textIndex)
    const text=cloze('identite',cards,face.options.draw+49*111,textIndex)
    assert.equal(text.title,titles[textIndex])
    for(const correction of [false,true]) {
      const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,correction,face}))
      assert.ok(html.includes('<h3>'+text.title+'</h3>'))
      const gaps=html.split('class="va-gap"').slice(1)
      assert.equal(gaps.length,8)
      text.paragraphs.flat().forEach(({index,image})=>{
        const correct=cards.find(c=>c.bare===text.answers[index] || c.plural==='les '+text.answers[index])
        assert.equal(image,correct.image)
        assert.ok(gaps[index].includes('src="'+image+'"'))
        assert.equal(gaps[index].includes('class="fd-key">'+text.answers[index]+'</b>'),correction)
      })
    }
  }
})

test('Grammaire · les 16 formats dépassent leur quantité initiale et gardent le même tirage sur une feuille',()=>{
  const {grammarRange}=get('fle/grammaire/questions')
  const {trainingCases}=get('fle/entrainement/Grammaire')
  const {activity,generate}=setup('fle-a1-l24','meteo')
  const bank=situationBanks.get('meteo')
  const units=Object.values(subthemes).flat()
  for(const unit of units) for(let id=1;id<=16;id++) {
    const {max,value}=grammarRange(unit,id)
    if (unit==='identite' && id===4) {assert.ok(max>=8); continue}
    if (unit==='identite' && [1,2,3,7,17].includes(id)) {
      assert.equal(max,id===17 ? 100 : id===1 || id===3 ? 9 : 20)
      continue
    }
    assert.ok(max>=50 && max>value,unit+' '+id)
    assert.equal(new Set(trainingCases(situationBanks.get(unit),13,id,max).map(c=>c.id)).size,max)
  }
  for(let id=1;id<=16;id++) {
    const configs=generate([{id:'grammaire-'+id,quantity:9}])
    const sheets=buildWorksheets(configs,127)
    const indexes=[]
    assert.equal(sheets.length,1)
    for (const sheet of sheets) {
      assert.deepEqual(sheet.fleNumbering.exercises,[1])
      const face=sheet.items[0].flePage.dossier
      const {offset,length}=face.grammarBatch
      const {draw,grammarOffset}=face.options
      assert.equal(offset,indexes.length)
      const cases=trainingCases(bank,draw,id,9,grammarOffset).slice(offset,offset+length)
      indexes.push(...cases.map(c=>c.id))
      const answers=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction:true}))
      assert.doesNotMatch(answers,/undefined|NaN/)
      if ([6,8,9,11,12,13,14,15,17].includes(id)) for(const c of cases) assert.ok(answers.includes(c.full),c.id+' '+id)
    }
    assert.equal(new Set(indexes).size,9)
  }
  const many=generate([{id:'grammaire',quantity:7},{id:'grammaire-7',quantity:12},{id:'grammaire-11',quantity:13}])
  const seen=new Set()
  for(const sheet of buildWorksheets(many,29)) {
    const face=sheet.items[0].flePage.dossier
    const {training,draw,grammarOffset}=face.options
    const {offset,length}=face.grammarBatch
    if(training) {
      const entries=trainingCases(bank,draw,training.ids[0],training.quantity,grammarOffset)
      for(const c of entries.slice(offset,offset+length)) seen.add(c.id)
    } else {
      const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction:false}))
      for (const c of bank.cases) if(html.includes('data-case="'+c.id+'"'))seen.add(c.id)
    }
  }
  assert.equal(seen.size,7+2+12+13)
})

test('FLE · numérotation indépendante en vocabulaire et en grammaire',()=>{
  const {generate}=setup('fle-a1-l01','identite')
  const picks=[5,7,9,11,21,22,27,28,36,38,48,40].map(id=>({id:'vocabulaire-'+id,quantity:id===36?13:undefined}))
  const pages=generate([...picks,{id:'grammaire-1'},{id:'grammaire-2'},{id:'grammaire-3'}])
  const sheets=buildWorksheets(JSON.parse(JSON.stringify(pages)),42)
  assert.deepEqual(sheets.map(p=>p.fleNumbering.exercises),[
    [1],[2],[3],[4],[5,6],[7,8],[9],[10],[11,12],[1],[2],[3],
  ])
  assert.deepEqual(sheets.filter(p=>p.isContinuation).map(p=>p.configIndex),[])
  const resized=buildWorksheets([{...pages[0],fleDossier:{...pages[0].fleDossier,
    training:{...pages[0].fleDossier.training,quantity:4}}},...pages.slice(1)],42)
  assert.equal(resized.length,sheets.length)
  assert.equal(resized.at(-1).fleNumbering.title,'Exercice 3')
  const reduced=buildWorksheets(pages.slice(1),42)
  assert.equal(reduced[0].fleNumbering.title,'Exercice 1')
  assert.equal(reduced.at(-4).fleNumbering.title,'Exercice 10')
  assert.equal(reduced.at(-1).fleNumbering.title,'Exercice 3')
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

test('FLE · espacement des doubles exercices, sans modifier les questions ou les réglages',()=>{
  const {fitFleSheet}=get('fle/pagination')
  const {pairs}=get('fle/entrainement/blocs')
  const {flePadding}=get('fle/layout')
  for (const ids of pairs) {
    const {generate}=setup('fle-a1-l01',[21,31].includes(ids[0])?'nationalites':'identite')
    const [sheet]=buildWorksheets(generate(ids.map(id=>({id:'vocabulaire-'+id}))),51)
    assert.deepEqual(sheet.items.map(i=>i.flePage.dossier.session.tasks[0].id),ids)
    const gaps=p=>p.blocks.map(b=>flePadding(b.questionPaddingPx,b.items[0].flePage.dossier))
    for (const limit of [25,20,15,10]) {
      const [page,...rest]=fitFleSheet(sheet,p=>Math.max(...gaps(p))<=limit)
      assert.equal(rest.length,0)
      assert.deepEqual(gaps(page),[limit,limit])
      assert.deepEqual(page.fleNumbering.exercises,[1,2])
      assert.equal(page.items,sheet.items)
    }
    const fixed={...sheet,blocks:[{...sheet.blocks[0],questionPaddingPx:30},sheet.blocks[1]]}
    const [custom]=fitFleSheet(fixed,p=>gaps(p)[1]<=15)
    assert.deepEqual(gaps(custom),[30,15])
    const separate=fitFleSheet(sheet,p=>p.blocks.length===1)
    assert.deepEqual(separate.map(p=>p.fleNumbering.title),['Exercice 1','Exercice 2'])
    assert.equal(separate[1].isContinuation,true)
    assert.equal(separate.filter(p=>!p.isContinuation).length,1)
    assert.deepEqual(separate.flatMap(p=>p.items),sheet.items)
    assert.deepEqual(separate.flatMap(gaps),[25,25])
    assert.deepEqual(gaps(sheet),[25,25])
  }
})

test('FLE · les accords et les anciennes séances en un seul bloc gardent les deux parties',()=>{
  const {fitFleSheet}=get('fle/pagination')
  const {generate}=setup('fle-a1-l01','metiers')
  for (const mode of ['genre','nombre','articles']) {
    const [sheet]=buildWorksheets(generate([{id:'accord-'+mode}]),51)
    const [page,...rest]=fitFleSheet(sheet,p=>p.blocks[0].questionPaddingPx===15)
    assert.equal(rest.length,0)
    assert.equal(page.blocks[0].questionPaddingPx,15)
    assert.equal(page.items[0].flePage.dossier.grammarBatch.length,6)
  }
  const [sheet]=buildWorksheets(setup('fle-a1-l01','identite').generate([{id:'vocabulaire-27'}]),51)
  const [item]=sheet.items
  const face=item.flePage.dossier
  const dossier={...face,vocabularyBatch:undefined,session:{...face.session,tasks:[{id:27,batch:0},{id:28,batch:0}]}}
  const items=[{...item,flePage:{...item.flePage,dossier}}]
  const legacy={...sheet,items,blocks:[{...sheet.blocks[0],items}]}
  const [single]=fitFleSheet(legacy,p=>p.blocks[0].questionPaddingPx===20)
  assert.equal(single.items[0].flePage.dossier.session.tasks.length,2)
  assert.equal(single.blocks[0].questionPaddingPx,20)
})

test('FLE · les cinq paires sont sélectionnables et réglables séparément',()=>{
  const {setPageBlock,removePageBlock,pageBlocks}=get('math/page-model')
  for (const [a,b] of [[21,22],[27,28],[33,34],[31,32],[48,40]]) {
    const {generate,menu}=setup('fle-a1-l01',a===31?'nationalites':'identite')
    const pick=id=>({id:'vocabulaire-'+id})
    for(const id of [a,b]){
      assert.deepEqual(menu.items.find(i=>i.id===pick(id).id).options.training.ids,[id])
      const [alone]=buildWorksheets(generate([pick(id)]),34)
      assert.deepEqual(alone.fleNumbering.exercises,[1])
      assert.equal(alone.items[0].flePage.dossier.session.tasks[0].id,id)
    }
    const [page]=generate([pick(a),pick(b)])
    const [first,second]=pageBlocks(page)
    assert.deepEqual([first,second].map(x=>x.fleDossier.training.ids),[[a],[b]])
    const resized=setPageBlock(page,1,{fleDossier:{...second.fleDossier,training:{...second.fleDossier.training,quantity:2}}})
    const [sheet]=buildWorksheets([resized],42)
    assert.deepEqual(sheet.blocks.map(b=>b.sourceBlockIndex),[0,1])
    assert.deepEqual(sheet.items.map(i=>i.flePage.dossier.options.training.quantity),[undefined,2])
    assert.deepEqual(pageBlocks(removePageBlock(page,0))[0].fleDossier.training.ids,[b])
    const legacy={...page,extraBlocks:undefined,fleDossier:{...first.fleDossier,training:{...first.fleDossier.training,ids:[a,b]}}}
    const restored=JSON.parse(JSON.stringify(legacy))
    assert.deepEqual(pageBlocks(restored).map(x=>x.fleDossier.training.ids),[[a],[b]])
    const edited=editDossier([restored],0,{...first.fleDossier,training:{...first.fleDossier.training,quantity:3}}).pages[0]
    const both=setPageBlock(edited,1,{fleDossier:{...second.fleDossier,training:{...second.fleDossier.training,quantity:2}}})
    const [result]=buildWorksheets([JSON.parse(JSON.stringify(both))],41)
    assert.deepEqual(result.fleNumbering.exercises,[1,2])
    assert.deepEqual(result.items.map(item=>item.flePage.dossier.options.training.quantity),[3,2])
  }
})

test('Identité · formes regroupées, questions dans les deux sens et phrases sans indice',()=>{
  const {identityQuestions}=get('fle/grammaire/expressions-identite')
  const {identityCloze}=get('fle/grammaire/identite-pratique')
  const {generate,activity,menu}=setup('fle-a1-l01','identite')
  const formats=menu.items.filter(i=>i.options?.training?.subject==='grammaire')
  assert.deepEqual(formats.map(i=>i.options.training.ids[0]),[2,4,1,3,7])
  assert.ok(formats.every(i=>i.label.length<32))
  const render=(p,correction=false)=>renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:p.items[0].flePage.dossier,correction}))
  const pages=(id,quantity)=>buildWorksheets(generate([{id,quantity}]),17)
  const html=(id,n,correction=false)=>pages('grammaire-'+id,n).map(p=>render(p,correction)).join('')
  const forms=pages('grammaire',13)
  assert.ok(forms[0].items[0].flePage.dossier.grammarBatch.length>6)
  assert.equal(forms.map(p=>render(p,true)).join('').match(/<u>/g).length,13)
  assert.equal(forms.map(p=>render(p)).join('').match(/class="fd-verb-choices"><span>/g).length,13)
  assert.equal(forms.map(p=>render(p)).join('').match(/ \/ /g).length,26)
  const direct=html(1,9),inverse=html(3,9)
  for (const id of [1,3]) {
    const [page]=generate([{id:'grammaire-'+id,quantity:9}])
    const trial=draw=>render(buildWorksheets([{...page,fleDossier:{...page.fleDossier,draw}}],17)[0])
    assert.notEqual(trial(1),trial(2))
  }
  for (const [q,a] of identityQuestions) {
    assert.ok(direct.includes(q) && !direct.includes(a))
    assert.ok(inverse.includes(a) && !inverse.includes(q))
  }
  assert.match(html(2,3,true),/fd-circled/)
  assert.doesNotMatch(html(2,3),/ft-key|fle-line|ft-goal/)
  assert.match(html(4,4),/fd-word-choices/)
  assert.match(html(7,3),/phrase-bubble/)
  assert.equal(new Set(identityCloze.map(s=>s.replace(/\[.+?\]/,'…'))).size,100)
  assert.equal(html(4).match(/class="fle-blank"/g).length,8)
  assert.equal(html(4,undefined,true).match(/class="fd-key"/g).length,8)
  assert.equal(html(2).match(/class="fle-num"/g).length,10)
  assert.doesNotMatch(html(2),/fd-word-choices/)
  assert.equal(html(7).match(/class="phrase-order-block"/g).length,7)
})

test('Écoute · le texte détermine l’ordre initial et la sélection manuelle reste prioritaire',()=>{
  const {listeningOrder,picked}=get('fle/comprehension/questions')
  const questions=['Sara','Michel','Jeudi'].map(answer=>({answer}))
  const defaults=listeningOrder('Salut Michel, ici Sara. On se voit jeudi.',questions)
  assert.deepEqual(defaults,[1,0,2])
  const pool={questions,defaults,key:'audio'}
  assert.deepEqual(picked(pool),defaults)
  assert.deepEqual(picked(pool,{key:'audio',ids:[2,0,1]}),[2,0,1])
})

test('FLE · la pagination de la fiche et du corrigé conserve tout le tirage',()=>{
  const {fitFleSheet}=get('fle/pagination')
  for(const [unit,id] of [['metiers','avoir-images'],['nationalites','conjugaison'],['identite','grammaire-2'],['identite','vocabulaire-7']]) {
    const {activity,generate}=setup('fle-a1-l01',unit)
    const source=generate([{id,quantity:10}])
    const sheets=buildWorksheets(source,98)
    assert.equal(sheets.length,1)
    const [sheet]=sheets
    const stored=JSON.stringify(sheet)
    const size=s=>{
      const face=s.items[0].flePage.dossier
      return (face.vocabularyBatch??face.grammarBatch).length
    }
    const pages=fitFleSheet(sheet,p=>size(p)<=9)
    assert.equal(pages.length,2)
    assert.equal(size(pages[0])+size(pages[1]),10)
    for(const correction of [true,false]){
      const html=pages.map(result=>{
        assert.equal(result.blocks[0].items[0],result.items[0])
        return renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:result.items[0].flePage.dossier,correction}))
      }).join('')
      assert.deepEqual(Array.from(html.matchAll(/class="fle-num">(\d+)\./g),m=>+m[1]),[1,2,3,4,5,6,7,8,9,10])
      assert.doesNotMatch(html,/undefined|NaN/)
    }
    assert.equal(fitFleSheet(sheet,()=>true)[0],sheet)
    assert.equal(JSON.stringify(sheet),stored)
  }
})

test('FLE · conserver le support, les éditions et les réponses des questions visibles',()=>{
  const {fitFleSheet}=get('fle/pagination')
  const {generate}=setup('fle-a1-l01','identite')
  const [sheet]=buildWorksheets(generate([{id:'CE',scenario:0}]),91)
  const [measured]=fitFleSheet(sheet,p=>(p.items[0].flePage.dossier.options.questions?.ids.length??99)<=3)
  assert.equal(measured.items[0].flePage.dossier.options.questions.ids.length,3)
  const support={tcf:{kind:'support'}}
  const audio={tcf:{kind:'audio_cadre',questions:[1,2,3].map(i=>({answer:String(i),points:1}))}}
  const items=[support,audio]
  const [cut,rest]=fitFleSheet({items,blocks:[{items}]},p=>p.items[1].tcf.questions.length<=2)
  assert.equal(cut.items[0],support)
  assert.equal(cut.items[1].answer,'1 · 2')
  assert.equal(cut.items[1].points,2)
  assert.equal(rest.items[1].answer,'3')
  assert.equal(audio.tcf.questions.length,3)
})

test('La description · une seule fiche par sous-thème et accès aux notions archivées',()=>{
  const topic='fle-a1-l21'
  const {notions}=get('fle/theorie/index')
  const {dossierSteps}=get('fle/dossier/worksheet')
  const {existsSync}=require('node:fs')
  const expected={
    descriptionLieu:['nommer-ou-decrire'],
    portrait:['accord-physique'],
    caractere:['accord-caractere'],
  }
  assert.deepEqual(subthemes[topic],Object.keys(expected))
  assert.deepEqual([...new Set(fleTypes.filter(t=>t.topic===topic).map(unitFor))].filter(id=>id in expected),Object.keys(expected))
  for(const [unit,ids] of Object.entries(expected)){
    const {menu,generate,activity}=setup(topic,unit)
    const entries=menu.items.filter(i=>i.options?.part==='theorie')
    assert.deepEqual(entries.map(e=>e.options.notion),ids)
    assert.deepEqual(dossierSteps(activity.lesson,unit,{part:'theorie'}).map(s=>s.notion),ids)
    for(const item of entries) {
      const configs=generate([{id:item.id}])
      assert.equal(configs.length,1)
      const sheet=buildWorksheets(configs,37)[0].items[0].flePage.dossier
      assert.equal(sheet.notion,item.options.notion)
    }
    for(const page of notions(unit)) assert.ok(existsSync(root+'/public'+page.image+'.webp'),page.image)
    for(const page of get('fle/theorie/description').description[unit]){
      assert.equal(notions(unit,page.id).find(d=>d.id===page.id),page)
      const old=dossierSteps(activity.lesson,unit,{part:'theorie',notion:page.id})
      assert.deepEqual(old.map(s=>s.notion),[page.id])
    }
    const [notion]=notions(unit)
    const texte=JSON.stringify(notion)
    if(unit==='descriptionLieu'){
      assert.match(texte,/Ce sont mes parents|\[Ce sont\] mes parents/i)
      assert.doesNotMatch(texte,/il est|elle est|ils sont|elles sont/i)
    }
    if(unit==='portrait') {
      assert.match(texte,/Être \+ adjectif/)
      assert.match(texte,/avec \[avoir\]/i)
      assert.match(texte,/cheveux/)
      assert.match(texte,/yeux/)
    }
    if(unit==='caractere') assert.doesNotMatch(texte,/patience|de la gentillesse/i)
    const words=vocabulary(activity.lesson,unit)
    for(const w of words) assert.ok(existsSync(root+'/public'+w.image),w.image)
    if(unit==='descriptionLieu') {
      assert.equal(words.filter(w=>w.image.includes('/reperage/positions/')).length,10)
      const extra=words.filter(w=>w.image.includes('/fle/positions/'))
      assert.deepEqual(extra.map(w=>w.word),['à côté de','en haut','en bas','ici','là-bas'])
      assert.equal(new Set(extra.map(w=>w.image)).size,5)
      for(const w of extra) assert.match(w.note,/canari/)
    }
  }
})

test('FLE · copier les 12 mots sans perte, même sur trois feuilles',()=>{
  const {fitFleSheet}=get('fle/pagination')
  const {generate,activity}=setup('fle-a1-l01','nationalites')
  const [sheet]=buildWorksheets(generate([{id:'vocabulaire-5',quantity:12}]),17)
  const range=p=>p.items[0].flePage.dossier.vocabularyBatch
  const pages=fitFleSheet(sheet,(p,index)=>range(p).length<=[4,6,6][index])
  assert.deepEqual(pages.map(p=>[range(p).offset,range(p).length]),[[0,4],[4,6],[10,2]])
  assert.ok(pages.slice(1).every(p=>p.isContinuation))
  for(const correction of [false,true]){
    const rows=p=>{
      const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:p.items[0].flePage.dossier,correction}))
      return Array.from(html.matchAll(/class="fle-num">(\d+)\.<\/b> ([^<]+)/g),m=>m[1]+' '+m[2])
    }
    assert.equal(rows(sheet).length,12)
    assert.deepEqual(pages.flatMap(rows),rows(sheet))
  }
})

test('FLE · les sauts automatiques respectent la sélection et les sauts manuels',()=>{
  const {fitFleSheet}=get('fle/pagination')
  const {generate}=setup('fle-a1-l01','identite')
  const [config]=generate([{id:'CE',scenario:0}])
  const sheets=buildWorksheets([{...config,tcfQuestionPageBreakBefore:[4]}],9)
  const ids=p=>p.items[0].flePage.dossier.options.questions.ids
  assert.deepEqual(sheets.map(ids).map(row=>row.length),[3,2])
  const pages=sheets.flatMap(sheet=>fitFleSheet(sheet,p=>ids(p).length<=2))
  assert.deepEqual(pages.map(p=>p.blocks[0].fleQuestionStart),[0,2,3])
  assert.deepEqual(pages.flatMap(ids),sheets.flatMap(ids))
  const [document,...suite]=fitFleSheet(sheets[0],(p,n)=>n>0 && ids(p).length<=2)
  assert.equal(document.blocks[0].fleSupport,'only')
  assert.equal(suite[0].blocks[0].fleSupport,'after')
  assert.deepEqual(suite.flatMap(ids),ids(sheets[0]))
})

test('A1.3.1 · les trois degrés d’aide partagent 60 phrases sans répétition, même sur plusieurs feuilles',()=>{
  const {fitFleSheet}=get('fle/pagination')
  const {generate,activity}=setup('fle-a1-l21','descriptionLieu')
  const sheets=buildWorksheets(generate([98,99,100].map(id=>({id:'grammaire-'+id,quantity:20}))),17)
  assert.equal(sheets.length,3)
  const vus=new Set()
  for(const [i,sheet] of sheets.entries()){
    const face=p=>p.items[0].flePage.dossier
    const pages=fitFleSheet(sheet,p=>face(p).grammarBatch.length<=7)
    assert.deepEqual(pages.map(p=>face(p).grammarBatch.length),[7,7,6])
    const ids=correction=>pages.flatMap(p=>{
      const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face:face(p),correction}))
      assert.equal(html.includes('fd-word-choices'),i===1)
      assert.doesNotMatch(html,/Qui est-ce|Qu’est-ce que c’est|Que vois-tu/)
      return [...html.matchAll(/data-case="formes\/(\d+)"/g)].map(m=>m[1])
    })
    const eleve=ids(false)
    assert.deepEqual(eleve,ids(true))
    assert.equal(eleve.length,20)
    eleve.forEach(id=>vus.add(id))
  }
  assert.equal(vus.size,60)
})
