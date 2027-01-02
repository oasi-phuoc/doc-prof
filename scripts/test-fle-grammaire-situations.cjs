const { test } = require('node:test')
const assert = require('node:assert/strict')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = file => load(root + '/src/fle/' + file)
const { situationBanks } = get('grammaire/banks')
const { grammarTarget } = get('grammaire/cibles')
const { trainingCases, Grammar } = get('entrainement/Grammaire')
const { chapter, unitFor } = get('dossier/parcours')
const { ordered, redrawDossier } = get('dossier/worksheet')
const { fleMenu } = get('activity-menu')
const { fleTypes } = get('catalog')
const { generateFle } = get('generate')
const { EncounterPage } = get('enchante/EncounterPage')
const { LessonPage } = get('b1/LessonPage')
const { Dossier } = get('dossier/Dossier')

function render(view, props, correction) {
  const html = renderToStaticMarkup(createElement(view, { ...props, correction }))
  assert.doesNotMatch(html, /undefined|NaN|\[[^\]]+\]/)
  if (!correction) assert.doesNotMatch(html, /Corrigé|✓|class="fd-key"/)
  return html
}

test('Une situation compte une fois, même avec plusieurs présentations', () => {
  const all = new Set()
  const units = [...get('entrainement/plan').objectives.keys()]
  assert.equal(units.length,84+55)
  const {a2Banks}=get('grammaire/a2')
  assert.equal(a2Banks.length,55)
  assert.equal(new Set(a2Banks.map(b=>b.unit)).size,55)
  for (const bank of a2Banks) assert.equal(situationBanks.get(bank.unit), bank)
  for (const unit of units) assert.ok(situationBanks.has(unit),unit)
  const {shortSeries} = get('grammaire/a1/lecons')
  assert.equal(shortSeries.length,5)
  const banks = new Map(situationBanks)
  for(const bank of shortSeries) banks.set(bank.unit,bank)
  for (const [unit, bank] of banks) {
    const { cases } = bank
    assert.ok(cases.length >= 50, unit)
    assert.equal(new Set(cases.map(c => c.id)).size, cases.length)
    for (const field of ['cue','full','source','prompt']) {
      const keys = cases.map(c => c[field].toLowerCase().replace(/\d+/g,'#').replace(/[^\p{L}#]/gu,''))
      assert.equal(new Set(keys).size, cases.length, unit + ' · ' + field)
    }
    // Repère aussi les mots réordonnés ou les variantes trop proches.
    // Ce seuil signale les paires à relire, il ne juge pas le sens d'un scénario.
    const tokens = cases.map(c => c.full.toLowerCase().match(/\p{L}+/gu))
    tokens.forEach((a,i) => {
      for (let j = i+1; j < tokens.length; j++) {
        const b = tokens[j]
        const common = a.filter(w => b.includes(w))
        assert.ok(common.length < 0.72*Math.max(a.length,b.length), cases[i].id + ' et ' + cases[j].id)
      }
    })
    for (const c of cases) {
      for (const field of ['source','full','prompt','change','reason','production']) {
        assert.doesNotMatch(c[field], /undefined|NaN|\bne (allons|allez)\b|(?<!\p{L})de une? /u, c.id+' '+field)
      }
      assert.ok(!all.has(c.full), c.full)
      all.add(c.full)
      if(!unit.startsWith('b1-')) assert.doesNotMatch(c.cue,/Que dis-tu \?$/u,c.id)
      assert.equal(c.gap.split('…').length, 2)
      assert.equal(c.gap.replace('…',c.answer), c.full)
      assert.equal(new Set([c.answer,c.wrong,c.other]).size, 3)
      assert.ok(c.wrong && c.other && c.reason && c.change && c.cue.endsWith('?'), c.id)
      assert.doesNotMatch(c.full, /[[\]]| +[.,]|(?<!-)[Jj]e [aéiou]|[’] |n’a pas (une? |des )/)
      if (unit === 'a1-l03' || unit === 'banqueA2') assert.match(c.answer, /^n(e |’)\S+ pas$/)
      if (unit === 'a2-l12' || unit === 'poterieA2') {
        assert.match(c.answer, /^(le|la|l’|les)$/)
        assert.ok(c.source.includes(c.change.split('« ')[1].split(' »')[0]))
      }
    }
  }
})

test('A2 · les indices justifient les formes du corrigé', () => {
  const cases = unit => situationBanks.get(unit).cases
  const bookmark = cases('venteLivresA2').find(c=>c.source.includes('marque-page'))
  assert.ok(bookmark.source.includes('Tu fabriques le marque-page à la main.'))
  assert.ok(bookmark.full.includes('le marque-page que tu fabriques à la main.'))
  for(const c of cases('demenagementA2').filter(c=>c.hint==='À éviter')) {
    assert.match(c.answer,/^(ne (vais|vas|va|vont)|n’(allons|allez)) pas$/)
  }
  for (const c of [...cases('loyersA2'),...cases('a2-l18')]) {
    const [a,b] = c.hint.split(' puis ').map(parseFloat)
    assert.equal(c.answer==='aussi',a===b,c.id)
    if (c.full.includes(' rapide que ')) assert.equal(c.answer,a===b?'aussi':a<b?'plus':'moins',c.id)
  }
  for (const c of [...cases('menuVegetarienA2'),...cases('a2-l11')]) {
    const words = {'Moment à venir':'dans','Moment passé':'il y a','Ça continue':'depuis','Durée terminée':'pendant'}
    assert.equal(c.answer,words[c.hint],c.id)
  }
})

test('Les fiches et les 16 activités ne se donnent pas les réponses', () => {
  for (const [unit, bank] of situationBanks) {
    if (unit.startsWith('b1-')) continue
    const activity = fleTypes.find(t => unitFor(t) === unit)
    const menu = fleMenu(activity,{topic:activity.topic, exerciseType:activity.id})
    const archived=({'a1-l02':'G012',parente:'G013',etatCivil:'G014'})[unit]
    const parcoursA1={
    'a1-l12':Array.from({length:15},(_,i)=>1141+i),viennoiseries:[541,542,543,544],patisseries:[551,552,553,554],recette:[561,562,563,564],
    'a1-l11':Array.from({length:15},(_,i)=>1121+i),boissons:[511,512,513,514],marche:[521,522,523,524],
    'a1-l10':[441,442,443,444],cadeaux:[451,452,453,454],couleurs:[461,462,463,464],accessoires:Array.from({length:15},(_,i)=>1101+i),matieres:[481,482,483,484],tenue:[491,492,493,494],
    'a1-l20':[881,882,883,884],musees:[891,892,893,894],lieuxCulturels:[901,902,903,904],artistes:[911,912,913,914],
    'a1-l16':[751,752,753,754],billets:[761,762,763,764],voiture:[771,772,773,774],autocar:[781,782,783,784],'a1-l17':[791,792,793,794],bagages:[801,802,803,804],formalites:[811,812,813,814],'a1-l18':[821,822,823,824],pension:[831,832,833,834],chambre:[841,842,843,844],paysages:[851,852,853,854],meteo:[861,862,863,864],'a1-l19':[871,872,873,874],
    outilsBureau:[411,412,413,414],'a1-l09':[421,422,423,424],entreprise:[431,432,433,434],
    'a1-l15':[721,722,723,724],itineraire:[731,732,733,734],lieuxVille:[741,742,743,744],
    'a1-l14':[671,672,673,674],medicaments:[681,682,683,684],soins:[691,692,693,694,695],blessures:[701,702,703,704],garde:[711,712,713,714],
    'a1-l13':[621,622,623,624],consultation:[631,632,633,634],symptomes:[641,642,643,644],soignants:[651,652,653,654],centres:[661,662,663,664],
    monCorps:[601,602,603,604],monVisage:[611,612,613,614],'a1-l03':[171,172,173,174,175,176,181,182,183,184,185],buffet:[191,192,193,194,195],
      adresse:[201,202,203,204],logements:[211,212,213,214],'a1-l04':[221,222,223,224],
      'a1-l05':[231,232,233,234],reparateurs:[241,242,243,244],pannes:[251,252,253,254],
      'a1-l06':[261,262,263,264],qualites:[271,272,273,274],voisinage:[281,282,283,284,285,286],animaux:[291,292,293,294],vieClasse:[301,302,303,304],
      'a1-l07':[311,312,313,314],campus:[321,322,323,324],materiel:[331,332,333,334],devoirs:[341,342,343,344],inscription:[351,352,353,354],
      tempsJournee:[361,362,363,364],rituels:[371,372,373,374],'a1-l08':[381,382,383,384],troisRepas:[391,392,393,394],quotidien:[401,402,403,404]}
    if (parcoursA1[unit]) {
      assert.deepEqual(menu.items.filter(t=>t.options?.part==='grammaire').map(t=>t.options.training.ids[0]),
        parcoursA1[unit],unit)
      for(let id=0;id<=16;id++){
        const training=id ? {subject:'grammaire',ids:[id]} : undefined
        const fleDossier={part:'grammaire',training,grammarRevision:2}
        const saved=fleMenu(activity,{topic:activity.topic,exerciseType:activity.id,fleDossier})
        const supplement=menu.complements.find(i=>i.options?.grammarRevision===2 && i.id==='grammaire-'+id)
        if(supplement)assert.equal(saved.current.id,supplement.id,unit+'/'+id)
        else assert.equal(saved.current.id,'archive-grammaire',unit+'/'+id)
        assert.deepEqual(saved.current.options,fleDossier)
      }
      continue
    }
    if (bank.revision===3) {
      const grammaire=menu.items.filter(t=>t.category==='Grammaire')
      const parcours=unit==='heureInvitation'?[161,162,163,164,165]:unit==='dateInvitation'?[131,132,133,134,135]:unit==='saisons'?[1351,1352,1353,1354,1355,1356,1357,1358,1359,1360]:unit==='mois'?[141,142,143,144,145]:unit==='descriptionLieu'?[1301,1302,1303,1304,1305,1306,1307,1308,1309,1310]:unit==='portrait'?[111,112,113,114,115,116,117]:unit==='caractere'?[121,122,123,124,125,126]:undefined
      assert.deepEqual(grammaire.map(t=>t.id),parcours?['theorie',...parcours.map(n=>'grammaire-'+n)]:['theorie','grammaire-4','grammaire-6','grammaire-7','grammaire-8','grammaire-11','grammaire-16'],unit)
      assert.ok(grammaire.every(t=>t.options.grammarRevision===3),unit)
      for (const id of [4,6,7,8,11,16]) {
        const task={id,draw:42,unit,chapter:chapter(unit),hints:true,revision:3}
        assert.notEqual(render(Grammar,task,false),render(Grammar,task,true),unit+'/'+id)
      }
      for(const {id} of get('grammaire/contextes').contextsFor(unit)) {
        const saved=fleMenu(activity,{topic:activity.topic,exerciseType:activity.id,fleDossier:{part:'grammaire',context:id}})
        assert.equal(saved.current.options.context,id)
      }
      continue
    }
    if(archived) {
      assert.ok(!menu.items.some(t=>t.options?.context),unit)
      const saved=fleMenu(activity,{topic:activity.topic,exerciseType:activity.id,fleDossier:{part:'grammaire',context:archived}})
      assert.equal(saved.current.options?.context,archived)
    } else assert.ok(menu.items.some(t=>t.options?.context),unit)
    const choices = (activity.lesson.level==='A2'?menu.complements:menu.items).filter(t => t.options?.part === 'grammaire' && !t.options.context)
    const target = grammarTarget(unit,bank.revision)
    assert.ok(target?.focus && target.criterion,unit)
    if (unit==='identite') {
      assert.deepEqual(choices.map(t=>t.options.training?.ids[0] ?? 0),[0,2,4,1,3,7])
      continue
    }
    // Les formats spécialisés ont leurs propres tests de tirage et de corrigé.
    if(['a1-l02','etatCivil','parente'].includes(unit)){
      assert.equal(choices.length,{'a1-l02':15,etatCivil:14,parente:10}[unit])
      assert.ok(choices.every(t=>t.options.grammarNotion),unit)
      const {familyModes,relationModes,stages}=get('grammaire/relations')
      const sections={etatCivil:['situation','temps'],parente:['prepositions']}[unit]??[]
      const relations=choices.filter(t=>t.options.familyMode)
      assert.deepEqual(relations.map(t=>t.options.familyMode),relationModes.filter(m=>sections.includes(familyModes[m][0])))
      for(const t of relations){
        const [notion,title,,,level]=familyModes[t.options.familyMode]
        assert.equal(t.options.grammarNotion,notion)
        assert.equal(t.label,title)
        assert.equal(t.stage,stages[level-1])
      }
      for(const t of choices.filter(t=>t.options.training)){
        const id=t.options.training.ids[0]
        const active=get('grammaire/famille').familyTrainingBank(t.options.grammarNotion,id)
        assert.equal(active.cases.length,50)
        assert.equal(t.label,get('entrainement/titles').exerciseTitle('grammaire',id))
      }
      continue
    }
    if(['nationalites','metiers'].includes(unit)){
      assert.deepEqual(choices.filter(t=>t.options.accordA1).map(t=>t.options.accordA1),
        get('grammaire/accords-a1').accordMenu(unit).map(t=>t.mode))
      assert.ok(choices.every(t=>t.options.accordA1||t.options.etre||t.options.origin))
      continue
    }
    assert.equal(choices.filter(t=>!t.options.step?.verb && !t.options.etre && !t.options.origin).length,17,unit)
    assert.ok(choices.every(t => t.options.etre || t.options.origin || t.options.grammarRevision === bank.revision))
    const compact = choices.find(t => !t.options.training && !t.options.step?.verb && !t.options.etre && !t.options.origin)
    const page = { exerciseType:compact.type.id, fleDossier:compact.options }
    const face = generateFle(page, 42).items[0].flePage.dossier
    const changed = redrawDossier(face.options,57,0,undefined,unit)
    const props = {lesson:activity.lesson, face}
    const student = render(Dossier, props, false)
    const key = render(Dossier, props, true)
    assert.notEqual(student, render(Dossier, {...props,face:{...face, options:changed}}, false))
    assert.equal(student,render(Dossier, JSON.parse(JSON.stringify(props)),false))
    const picked = ordered(bank.cases,42).slice(0,5)
    for (const c of picked) {
      assert.ok(student.includes(c.id) && key.includes(c.full), c.id)
      assert.ok(!student.includes(c.full), c.id)
    }
    assert.ok(key.includes(target.criterion),unit)
    assert.ok(!student.includes(target.criterion),unit)
    assert.ok(choices.some(c=>c.label==='Repérer '+target.focus),unit)
    assert.ok(choices.some(c=>c.label==='Dictée · '+target.focus),unit)
    const used = new Set(picked.map(c => c.id))
    for (let id = 1; id <= 16; id++) {
      const task = { id, draw:42, unit, chapter:chapter(unit), hints:true, revision:bank.revision }
      const cases = trainingCases(bank,42,id)
      assert.ok(cases.length)
      const sheet = render(Grammar,task,false)
      const answers = render(Grammar,task,true)
      if ([2,9,15].includes(id)) assert.ok(sheet.includes(target.focus),unit)
      if (id===11 || id===12) assert.equal(sheet.includes('<b>Exemple</b>'),id===11,unit)
      if (id===13 || id===14) {
        assert.ok(answers.includes(target.criterion) && answers.includes('Exemple de réponse'),unit)
        assert.ok(!sheet.includes(target.criterion),unit)
      }
      for (const c of cases) {
        if (id===2) assert.ok(answers.includes('<u>'+c.answer+'</u>'),c.id)
        if ([3,5,8,9,11,12,15].includes(id)) assert.ok(answers.includes(renderToStaticMarkup(c.reason)),c.id)
        if ([4,7,16].includes(id)) assert.ok(answers.includes('<b class="fd-key">'+c.answer+'</b>'),c.id)
        assert.ok(!used.has(c.id), c.id)
        used.add(c.id)
        if ([6,8,9,11,12,13,14,15,17].includes(id)) assert.ok(answers.includes(c.full),c.id)
        if ([6,8,9,11,12,13,14,16].includes(id)) assert.ok(!sheet.includes(c.full),c.id)
      }
    }
    const previous = render(Dossier,{...props,face:{...face,options:{part:'grammaire'}}},false)
    assert.ok(!previous.includes('data-case='))
  }
})

test('B1 · les 22 notions, une réponse guidée, une transformation et une production avec modèle', () => {
  const points = fleTypes.filter(t => t.topic.startsWith('fle-b1-') && t.part === 'point')
  assert.equal(points.length,22)
  const justifications=new Set()
  for (const activity of points) {
    const page = { topic:activity.topic, exerciseType:activity.id }
    const options = fleMenu(activity,page).current.options
    const { dossier, variant } = generateFle({...page, fleDossier:options},11).items[0].flePage
    const bank = situationBanks.get(dossier.unit)
    assert.equal(bank.cases.length,50)
    const extra=generateFle({...page,fleDossier:{...options,practiceQuantity:8}},11).items
    const ids=extra.flatMap(({flePage})=>{
      const batch=flePage.dossier.grammarBatch
      const output=render(LessonPage,{activity,draw:variant,batch},false)
      return [...output.matchAll(/data-case="([^"]+)"/g)].map(m=>m[1])
    })
    assert.equal(ids.length,10)
    assert.equal(new Set(ids).size,10)
    const props = {activity, draw:variant}
    const student = render(LessonPage,props,false)
    const key = render(LessonPage,props,true)
    for (const i of [0,3,4]) {
      const c = ordered(bank.cases,variant)[i]
      assert.ok(student.includes(c.id) && !student.includes(c.full) && key.includes(c.full), c.id)
    }
    const brief=get('grammaire/b1/reemploi').reuse(ordered(bank.cases,variant)[4])
    assert.ok(student.includes(brief.support) && key.includes(brief.criterion))
    const transform=ordered(bank.cases,variant)[3]
    assert.ok(brief.question.endsWith('?') && !justifications.has(brief.question),bank.unit)
    justifications.add(brief.question)
    assert.ok(student.includes(brief.question) && key.includes(brief.question),bank.unit)
    assert.ok(key.includes(renderToStaticMarkup(transform.reason)),transform.id)
    assert.equal((student.match(/<b>Justifiez\.<\/b>/g)??[]).length,1,bank.unit)
    const second=render(LessonPage,{activity,draw:variant+1},false)
    assert.notEqual(second,student)
    assert.doesNotMatch(render(LessonPage,{activity},false),/data-case=/)
  }
})

test('Les fiches courtes gardent leurs anciennes sélections et renouvellent les nouvelles', () => {
  const series = fleTypes.filter(t=>t.page === 'text' && t.topic.startsWith('fle-a1-')).map(t=>t.id.slice(4,-5))
  assert.equal(series.length,33)
  const a2 = fleTypes.filter(t=>t.page === 'text' && t.topic.startsWith('fle-a2-')).map(t=>t.id.slice(4,-5))
  assert.equal(a2.length,24)
  for (const id of [...series,...a2]) {
    const taken = new Set()
    for (const exercise of ['text','write']) {
      const page = { exerciseType:'fle-'+id+'-'+exercise }
      const draw = generateFle(page,35).items[0].flePage.encounter
      const prior=['a1-l01-nationalites','a1-l01-metiers','a1-l02-1'].includes(id)
      const revision=['fle-a1-l21','fle-a1-l22'].includes(draw.topic)?3:prior?1:2
      assert.equal(draw.selection.grammarRevision,revision,id)
      for (const row of draw.selection.rows) {
        assert.ok(!taken.has(row))
        taken.add(row)
      }
      const saved = generateFle({...page,fleSelection:draw.selection},99).items[0].flePage.encounter
      assert.deepEqual(saved.selection,draw.selection)
      assert.ok(render(EncounterPage,{draw},true).includes('Corrigé'))
      if (/^a1-l2[1-4]-/.test(id)) continue // ces pages n'avaient aucun tirage
      const old = {rows:exercise === 'write' ? (/nationalites|metiers/.test(id)?[0,1,2,3]:[0,1]) : [0,1,2]}
      const oldDraw = generateFle({...page,fleSelection:old},99).items[0].flePage.encounter
      assert.deepEqual(oldDraw.selection,old)
      assert.notEqual(render(EncounterPage,{draw},false),render(EncounterPage,{draw:oldDraw},false))
    }
  }
})

for(const [level,count,linked,extra] of [['A1',63,13,6],['A2',47,8,7]]) {
test('Catalogue '+level+' · '+count+' banques, avec leurs corrections et leurs anciennes révisions', () => {
  const key = level.toLowerCase()
  const {grammarBankFor,selectedPracticeBank} = load(root + '/src/grammaire/curriculum/registry')
  const lesson = get('grammaire/'+key)[key+'Lesson']
  const links = require('../src/grammaire/theory/fle/entrainements.json')
  const extras = require('../src/fle/grammar-paths.json')
  const ids = new Set([
    ...Object.entries(links).filter(([sheet])=>sheet.startsWith(key+'-')).flatMap(([,ids])=>ids),
    ...Object.entries(extras).filter(([topic])=>topic.startsWith('fle-'+key+'-')).flatMap(([,paths])=>Object.values(paths.Grammaire ?? {}).flat()),
  ])
  const banks = [...ids].map(id=>grammarBankFor(id,level)).filter(Boolean)
  assert.equal(banks.length,count)
  let lessons = 0, contextual = 0
  for(const {activityId,revision,units} of banks) {
    const stimuli = units.map(u => {
      assert.ok(u.answers.length && u.explanation, u.id)
      const text = u.kind==='match' ? u.pairs.map(p=>p.left).sort().join(' ')
        : u.kind==='order' ? u.answers[0] : [u.cue,u.prompt].join(' ')
      return text.toLowerCase().replace(/\d+/g,'#').replace(/[^\p{L}#]/gu,'')
    })
    assert.ok(new Set(stimuli).size >= 50,activityId)
    const sheet = activityId.split('-curriculum-fle-')[1]
    if (sheet) {
      lessons++
      const {cases} = lesson(sheet)
      assert.equal(units.length,cases.length)
      assert.equal(grammarBankFor(activityId,level,'fle-'+sheet+'-1')?.revision,'fle-'+sheet+'-1')
      for(const [i,u] of units.entries()) {
        assert.equal(u.prompt.replace('___','…'),cases[i].prompt)
        assert.deepEqual(u.answers,[cases[i].answer])
        assert.equal(u.options.filter(o=>o.text===cases[i].answer).length,1)
      }
    }
    if (revision.endsWith('-situations-1')) {
      contextual++
      const old = revision.replace(/-situations-1$/,'')
      const previous = grammarBankFor(activityId,level,old)
      assert.equal(previous?.revision,old)
      if (level==='A2') {
        const active=grammarBankFor(activityId,level)
        assert.equal(new Set(units.map(u=>u.cue)).size,units.length,activityId)
        assert.equal(selectedPracticeBank(active,[previous.units[2].id]),previous)
        assert.equal(selectedPracticeBank(active,[units[2].id]),active)
      }
    }
  }
  assert.equal(lessons,linked)
  assert.equal(contextual,extra)
})
}

test('Les questions du catalogue choisies avant la refonte gardent leur texte et leur corrigé', () => {
  const {archivedFlePracticeBanks, flePracticeBanks} = load(root + '/src/grammaire/curriculum/fle-practice')
  for (const bank of archivedFlePracticeBanks.filter(b=>['A1','A2'].includes(b.level))) {
    const sheet = bank.activityId.split('-curriculum-fle-')[1]
    const page = {exerciseType:'fle-'+sheet+'-drill',fleResourceKey:bank.activityId,count:2}
    const ids = [bank.units[5].id,bank.units[0].id]
    const frozen = generateFle({...page,fleSelection:{drill:ids}},54).items
    assert.deepEqual(frozen.map(item=>item.grammar.id),ids,sheet)
    assert.equal(frozen[0].grammar.unit.prompt,bank.units[5].prompt,sheet)
    assert.deepEqual(frozen[1].grammar.unit.answers,bank.units[0].answers,sheet)
    const current = generateFle(page,54).items
    const revision=flePracticeBanks.find(b=>b.activityId===bank.activityId).revision
    assert.ok(current.every(item=>item.grammar.id.startsWith(revision+'-')),sheet)
  }
})

// Les sauvegardes v2 et v3 conservent leur propre vocabulaire, même si
// les quinze cartes proposées pour les nouveaux exercices ont évolué.
const caractereArchive=new Set(['gentil','méchant','timide','patient','impatient','extraverti',
  'poli','impoli','calme','doux','nerveux','paresseux','travailleur','joyeux','souriant'])
test('Le caractère · préserver les cinquante situations de la deuxième révision et les anciennes leçons',()=>{
  const {situationBank,grammarVersion}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const {dossierSteps}=get('dossier/worksheet')
  const {practicePool}=get('comprehension/practice-pool')
  const unit='caractere'
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  const block={topic:activity.topic,exerciseType:activity.id}
  const fresh=fleMenu(activity,block)
  assert.deepEqual(fresh.items.filter(i=>i.options?.notion).map(i=>i.options.notion),['accord-caractere'])
  assert.deepEqual(grammarVersion(unit),{grammarRevision:3})
  const bank=situationBank(unit,2)
  assert.equal(bank.cases.length,50)
  assert.deepEqual(new Set(bank.cases.map(c=>c.hint)),caractereArchive)
  for(const c of bank.cases) {
    assert.match(c.id,/^caractere\/2\//)
    assert.match(c.full,/\b(est|sont)\b/)
    assert.doesNotMatch(JSON.stringify(c),/patience|du courage|du talent|de la mémoire/)
    const tokens=grammarTokens(c.full,c.id)
    assert.equal(patterns[c.id].length,tokens.length,c.id)
    assert.ok(tokens.some(t=>t.category==='adjectif') && tokens.some(t=>t.category==='verbe'),c.id)
  }
  const legacy=situationBank(unit,1)
  assert.match(legacy.cases[3].full,/de la patience/)
  const old={part:'theorie',notion:'avoir-qualite'}
  assert.equal(fleMenu(activity,{...block,fleDossier:old}).current.options.notion,'avoir-qualite')
  const [step]=dossierSteps(activity.lesson,unit,old)
  assert.equal(step.notion,'avoir-qualite')
  assert.match(render(Dossier,{lesson:activity.lesson,face:{...step,unit,options:old}},false),/de la patience/)
  for(const revision of [1,2]) {
    const options={part:'grammaire',grammarRevision:revision,draw:11}
    const face=generateFle({...block,fleDossier:options},11).items[0].flePage.dossier
    const first=ordered(situationBank(unit,revision).cases,11)[0]
    const props={lesson:activity.lesson,face}
    assert.ok(render(Dossier,props,false).includes(first.id))
    assert.ok(render(Dossier,props,true).includes(first.full))
    assert.ok(JSON.stringify(practicePool(activity.lesson,face)).includes(first.prompt))
    assert.equal(redrawDossier(options,15,0,undefined,unit).grammarRevision,3)
  }
})

test('L’accord de nationalité reste dans « Les nationalités » et celui du matériel dans « Les outils du bureau »',()=>{
  const id='gram-ex-a3-nat-pluriel'
  const open=(unit,saved)=>{
    const anchor=fleTypes.find(t=>unitFor(t)===unit)
    return fleMenu(anchor,{topic:anchor.topic,exerciseType:saved ?? anchor.id})
  }
  const desk=open('outilsBureau')
  assert.ok(!desk.items.some(i=>i.id===id))
  assert.ok(!desk.items.some(i=>i.options?.context==='G053'))
  assert.deepEqual(desk.items.filter(i=>i.options?.part==='grammaire').map(i=>i.id),
    [411,412,413,414].map(n=>'grammaire-'+n))
  const bureau=fleTypes.find(t=>unitFor(t)==='outilsBureau')
  const archive={part:'grammaire',context:'G053'}
  const saved=fleMenu(bureau,{topic:bureau.topic,exerciseType:bureau.id,fleDossier:archive})
  assert.deepEqual(saved.current.options,archive)
  const national=open('nationalites').items
  assert.ok(!national.some(i=>i.id===id))
  assert.ok(national.some(i=>i.options?.accordA1==='tableau'))
  assert.equal(open('outilsBureau',id).current.id,id)
})

test('Le travail · les cinquante portraits du catalogue ciblent les qualités professionnelles',()=>{
  const {fleResources}=get('generate')
  const topic='fle-a1-l09'
  const drill=fleTypes.find(t=>t.topic===topic && t.kind==='drill')
  const [current]=fleResources(drill)
  assert.equal(current.key,'gram-ex-f7-curriculum-collegues')
  const {units}=current.bank
  assert.equal(units.length,50)
  for(const field of ['cue','prompt','answers']) assert.equal(new Set(units.map(u=>String(u[field]))).size,50)
  for(const {cue,answers,targetSubject,explanation} of units){
    const verb=/^(Les|Mes|Nos) /.test(targetSubject)?'sont':'est'
    assert.ok(cue && explanation)
    assert.ok(answers[0].startsWith(targetSubject+' '+verb+' '),answers[0])
    assert.doesNotMatch(answers[0],/\s,|, (est|sont) /)
  }
  const previous='gram-ex-a3-nat-feminin'
  const [legacy]=fleResources(drill,previous)
  assert.equal(legacy.key,previous)
  const picked=legacy.bank.units.slice(2,4)
  const saved=generateFle({topic,exerciseType:drill.id,fleResourceKey:previous,count:2,
    fleSelection:{drill:picked.map(u=>u.id)}},17)
  assert.deepEqual(saved.items.map(item=>item.grammar.unit.answers),picked.map(u=>u.answers))
  const national=fleTypes.find(t=>unitFor(t)==='nationalites')
  const accords=fleMenu(national,{topic:national.topic,exerciseType:national.id}).items
  assert.ok(!accords.some(x=>x.id===previous))
  assert.ok(accords.some(x=>x.options?.accordA1==='genre'))
})

test('Une série de transformations ne peut pas fournir son propre exemple',()=>{
  const unit='caractere'
  const bank=get('grammaire/banks').situationBank(unit,2)
  const props={id:11,draw:42,unit,chapter:chapter(unit),hints:true,revision:2,quantity:50}
  const first=render(Grammar,{...props,batch:{total:50,length:3,offset:0}},false)
  assert.doesNotMatch(first,/<b>Exemple<\/b>/)
  assert.ok(!bank.cases.some(c=>first.includes(c.full)))
  const last=render(Grammar,{...props,quantity:6,batch:{total:6,length:3,offset:3}},false)
  assert.doesNotMatch(last,/<b>Exemple<\/b>/)
  assert.ok(!bank.cases.some(c=>last.includes(c.full)))
})

test('A1 · la consigne fournit le sujet, le proche ou le repère de temps du corrigé',()=>{
  const cases=unit=>situationBanks.get(unit).cases
  for (const unit of ['a1-l02','parente']) for (const c of cases(unit)) {
    const relative=c.full.split(' ')[1]
    assert.ok(c.cue.includes(relative),c.id)
  }
  for (const c of cases('outilsBureau')) assert.ok(c.cue.includes('« '+c.full.split(' besoin ')[0]+' »'),c.id)
  for (const c of get('grammaire/banks').situationBank('tenue',1).cases) assert.ok(c.cue.includes('« '+c.full.split(' ')[0]+' »'),c.id)
  for (const c of cases('tenue')) assert.ok(c.cue.includes('« '+c.gap.split('…')[0].trim()+' »'),c.id)
  for (const revision of [1,2]) for (const c of get('grammaire/banks').situationBank('heureInvitation',revision).cases) assert.ok(c.cue.includes(c.source.split(' à ').at(-1)),c.id)
  for (const c of get('grammaire/banks').situationBank('saisons',1).cases) assert.ok(c.cue.includes(c.full.split(' ').at(-1)),c.id)
  for (const c of get('grammaire/banks').situationBank('saisons',2).cases) assert.ok(c.hint && c.cue.includes(c.hint) && c.cue.includes(c.full.slice(0,-c.answer.length-2)),c.id)
  for (const c of cases('boissons')) {
    assert.doesNotMatch(c.wrong+c.other,/sans de (de |du |des |une? )/,c.id)
  }
})

test('A1 · les calendriers et plans justifient plusieurs réponses distinctes et préservent les anciennes séries',()=>{
  const {situationBank,grammarVersion}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  for (const unit of ['mois','lieuxCulturels']) {
    const legacy=situationBank(unit,1)
    const current=situationBank(unit,2)
    const latest=unit==='mois'?3:2
    assert.equal(situationBank(unit,latest),situationBanks.get(unit))
    assert.deepEqual(grammarVersion(unit),{grammarRevision:latest})
    assert.equal(new Set(legacy.cases.map(c=>c.answer)).size,1)
    assert.ok(new Set(current.cases.map(c=>c.answer.toLowerCase())).size>=4)
    for (const c of current.cases) {
      const tokens=grammarTokens(c.full,c.id)
      assert.equal(patterns[c.id].length,tokens.length,c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      assert.doesNotMatch(c.source,/(?:^| )(à le |de le |de les |à les )/,c.id)
      if (unit==='mois') {
        assert.match(c.full,/(?: en | le [0-9]+ )[a-zéû]+\.$/,c.id)
        assert.doesNotMatch(c.full,/Noël ouvre en janvier/)
      } else {
        assert.match(c.answer,/^ce(t|tte|s)?$/i)
        assert.ok(c.reason.includes(c.answer.toLowerCase()),c.id)
      }
    }
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const block={topic:activity.topic,exerciseType:activity.id}
    for(const revision of [1,2]) {
      const options={part:'grammaire',grammarRevision:revision,draw:21}
      const face=generateFle({...block,fleDossier:options},21).items[0].flePage.dossier
      const first=ordered(situationBank(unit,revision).cases,21)[0]
      const props={lesson:activity.lesson,face}
      assert.ok(render(Dossier,props,false).includes(first.id))
      assert.ok(render(Dossier,props,true).includes(first.full))
      assert.equal(redrawDossier(options,7,0,undefined,unit).grammarRevision,latest)
    }
  }
})

test('Les consignes et les explications vouvoient la classe, indépendamment du dialogue',()=>{
  for(const {rule,action,cases} of situationBanks.values()) {
    const problems=/(?:^|[.,] )(?:[gG]arde|[cC]hoisis|[pP]lace|[cC]herche|[pP]rends|[pP]ose|[aA]ccorde|[vV]érifie|[eE]mploie|[nN]e répète) |le votre demandé/
    for(const text of [rule,action,...cases.flatMap(c=>[c.change,c.reason])]) assert.doesNotMatch(text,problems)
  }
})
test('Grammaire · les groupes de quatre ou six formes ont deux rangées égales',()=>{
  const {Choices}=get('grammaire/Choices')
  for (const n of [4,6]) {
    const words=Array.from({length:n},(_,i)=>String(i+1))
    assert.ok(render(Choices,{words,balanced:true},false).includes('repeat('+n/2+','))
    assert.ok(render(Choices,{words},false).includes('repeat(4,'))
  }
})

test('Sorties et patrimoine · vérifier tout le groupe avec dont et rouvrir la première série', () => {
  const { situationBank,grammarVersion } = get('grammaire/banks')
  const { practicePool } = get('comprehension/practice-pool')
  const activity=fleTypes.find(t=>t.topic==='fle-b1-l04' && t.part==='point' && t.index===0)
  const unit='b1-l04-1'
  assert.deepEqual(grammarVersion(unit),{grammarRevision:3})
  assert.equal(fleMenu(activity,{topic:activity.topic,exerciseType:activity.id}).current.options.grammarRevision,3)
  const bank=situationBank(unit,3)
  assert.equal(new Set(bank.cases.map(c=>c.answer)).size,50)
  for(const c of bank.cases) {
    assert.match(c.answer,/^dont .+/)
    assert.match(c.reason,/« Dont » remplace « (?:de |du |des )/)
    assert.ok(c.source.includes(c.reason.split('« ')[2].split(' »')[0]),c.id)
    assert.match(c.other+' '+c.wrong,/dont|de |à qui/)
    assert.doesNotMatch(c.full,/dont (?:son|sa|ses|leur|leurs|en) /)
  }
  for(const revision of [1,2,3]) {
    const options={part:'grammaire',grammarRevision:revision,draw:15}
    const saved=JSON.stringify({topic:activity.topic,exerciseType:activity.id,fleDossier:options})
    const face=generateFle(JSON.parse(saved),15).items[0].flePage.dossier
    const exercise=practicePool('B1',face)
    const page=render(LessonPage,{activity,revision:face.options.grammarRevision,draw:15},true)
    const first=ordered(situationBank(unit,revision).cases,15)[0]
    assert.equal(exercise.values[0][1],first.answer)
    assert.ok(page.includes(first.id) && page.includes(first.full))
    assert.equal(first.answer==='dont',revision===1)
    assert.equal(redrawDossier(options,88,0,undefined,unit).grammarRevision,3)
  }
})

test('Famille · les anciens ateliers hors menu gardent leurs corrigés et les modifications du professeur',()=>{
  const {situationPractice}=get('grammaire/practice-bank')
  const {familyWorkshop}=get('grammaire/a1/famille')
  for (const unit of ['a1-l02','parente']) {
    const bank=situationBanks.get(unit)
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const page={topic:activity.topic,exerciseType:activity.id}
    const menu=fleMenu(activity,page)
    const task={unit,revision:bank.revision,draw:45,chapter:chapter(unit),quantity:50,hints:true}
    const album=unit==='a1-l02'
    for (const id of [4,7,8,13,14]) {
      const item=menu.items.find(t=>t.id==='grammaire-'+id)
      assert.equal(item,undefined)
      assert.ok(familyWorkshop(unit,id)[0])
      const sheet=render(Grammar,{...task,id},false)
      const key=render(Grammar,{...task,id},true)
      if (id===4) {
        if (album) assert.match(sheet,/<th>mon<\/th><th>ma<\/th><th>mes<\/th>/)
        else assert.match(sheet,/Ton amie dort chez moi\./)
      }
      if (id===7) {
        assert.match(sheet,/<th>Présentation<\/th>/)
        assert.equal((sheet.match(/class="fle-line"/g)??[]).length,100)
        assert.ok(key.includes(album?'Voici mes parents.':'Voici mon amie.'))
      }
      if (id===8) {
        assert.ok(sheet.includes(album?'Ce sont ma parents.':'Voici ma amie.'))
        assert.ok(key.includes(album?'Ce sont mes parents. Mes parents':'Voici mon amie. Mon amie'))
      }
      if (id===14) {
        const {pool}=situationPractice(bank,id,task.draw)
        for (const [situation,answer] of pool.values) {
          assert.ok(sheet.includes(situation))
          assert.ok(key.includes(answer))
          const first=answer.split(' ')[0].toLowerCase()
          const second=answer.split('. ')[1].split(' ').find(t=>['ma','mon','mes'].includes(t))
          assert.ok(second && second!==first,answer)
          if(!album)assert.notEqual(first==='mes',second==='mes',answer)
        }
      }
    }
    const {pool}=situationPractice(bank,7,task.draw)
    const practice={key:pool.key,ids:[2],edits:{2:{values:['… tante arrive à midi.','Ma','Mon','Mes','Tante est féminin.']}}}
    const options={...task,id:7,practice,quantity:1,batch:{offset:0,total:1,length:1}}
    const student=render(Grammar,options,false)
    assert.ok(student.includes('tante arrive à midi.') && !student.includes('ft-album'))
    assert.match(render(Grammar,options,true),/class="fd-key">Ma<\/b>/)
  }
})

test('Situation familiale · six statuts déclarés, six pronoms et accord du verbe dans les cinquante fiches',()=>{
  const {situationBank,grammarVersion}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const unit='etatCivil'
  assert.deepEqual(grammarVersion(unit),{grammarRevision:2})
  const cases=situationBank(unit,2).cases
  assert.equal(new Set(cases.map(c=>c.hint.split(' • ')[1])).size,6)
  assert.equal(new Set(cases.map(c=>c.full.split(' ')[0])).size,6)
  for (const c of cases) {
    const [sujet,mot]=c.hint.split(' • ')
    const pronom=c.full.split(' ')[0]
    const verbe={Je:'suis',Elle:'est',Il:'est',Nous:'sommes',Ils:'sont',Elles:'sont'}[pronom]
    const pluriel=sujet.includes('deux') || sujet.includes(' et ')
    const femme=sujet.includes('femme') && !sujet.includes('homme')
    const forme=mot==='en couple' ? mot : mot+(femme && mot!=='célibataire'?'e':'')+(pluriel?'s':'')
    assert.equal(c.answer,verbe+' '+forme,c.id)
    assert.ok(c.cue.includes(sujet) && c.cue.includes('« '+mot+' »'),c.id)
    assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
  }
  const activity=fleTypes.find(t=>unitFor(t)===unit)
  for(const revision of [1,2]) {
    const options={part:'grammaire',grammarRevision:revision,draw:32}
    const face=generateFle({exerciseType:activity.id,topic:activity.topic,fleDossier:options},32).items[0].flePage.dossier
    const row=ordered(situationBank(unit,revision).cases,32)[0]
    const props={lesson:activity.lesson,face}
    assert.ok(render(Dossier,props,false).includes(row.id))
    assert.ok(render(Dossier,props,true).includes(row.full))
  }
})

test('A2 · y et en avec le verbe, le temps et la quantité. Les anciennes fiches restent lisibles',()=>{
  const {situationBank, grammarVersion}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const {bankOf}=get('enchante/bank')
  for (const unit of ['salsaA2','a2-l07','orientationA2','a2-l20']) {
    const current=situationBank(unit,2)
    const lieu=['salsaA2','a2-l07'].includes(unit)
    const pronoun=lieu ? 'y' : 'en'
    assert.deepEqual(grammarVersion(unit),{grammarRevision:2})
    assert.equal(current.cases.length,50)
    assert.ok(new Set(current.cases.map(c=>c.answer)).size>42,unit)
    assert.ok(current.cases.some(c=>c.answer.includes(pronoun+' ai ')),unit)
    assert.ok(current.cases.some(c=>c.answer.includes(' '+pronoun+' ')),unit)
    if(lieu) assert.ok(current.cases.some(c=>c.answer.includes('n’y ')),unit)
    else for(const ending of [' un',' une',' deux',' plusieurs']) assert.ok(current.cases.some(c=>c.answer.endsWith(ending)),unit)
    for (const c of current.cases) {
      assert.equal(c.hint,c.source)
      assert.ok(!c.cue.includes(c.source) && !c.cue.includes(c.full) && c.cue.includes('Sujet · '),c.id)
      assert.ok(c.answer.includes(pronoun+' '),c.id)
      assert.doesNotMatch(c.full,/^Je (?:y|en) /,c.id)
      assert.doesNotMatch(c.source,/^Je [aeiouâé]/i,c.id)
      const noun=c.change.split('« ')[1].split(' »')[0]
      assert.ok(c.source.includes(noun),c.id)
      assert.ok(!c.full.includes(noun),c.id)
      if(!lieu) assert.ok(c.source.includes(c.answer.split(' ').at(-1)+' '+noun),c.id)
      const tokens=grammarTokens(c.full,c.id)
      assert.equal(patterns[c.id].length,tokens.length,c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'))
      assert.ok(tokens.some(t=>t.text===pronoun && t.category==='pronom'))
    }
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const block={topic:activity.topic,exerciseType:activity.id}
    for (const revision of [1,2]) {
      const cases=situationBank(unit,revision).cases
      const options={part:'grammaire',grammarRevision:revision,draw:21}
      const face=generateFle({...block,fleDossier:options},21).items[0].flePage.dossier
      const first=ordered(cases,21)[0]
      const props={lesson:activity.lesson,face}
      assert.ok(render(Dossier,props,false).includes(first.id))
      assert.ok(render(Dossier,props,true).includes(first.full))
      assert.equal(redrawDossier(options,7,0,undefined,unit).grammarRevision,2)
      if (!unit.startsWith('a2-')) continue
      for(const exercise of ['text','write']) {
        const page=fleTypes.find(t=>t.topic==='fle-'+unit && t.page===exercise)
        const fleSelection={grammarRevision:revision,rows:exercise==='text'?[2,4,7]:[2,4]}
        const draw=generateFle({exerciseType:page.id,fleSelection},71).items[0].flePage.encounter
        assert.deepEqual(draw.selection,fleSelection)
        assert.deepEqual(bankOf(draw).questionRow(draw,2).slice(0,2),[cases[2].prompt,cases[2].answer])
        assert.ok(render(EncounterPage,{draw},true).includes(cases[2].answer))
      }
    }
  }
})

test('Les séances longues se séparent uniquement en cas de débordement. Les numéros, le tirage et les réponses restent associés',()=>{
  const {buildWorksheets}=load(root+'/src/math/generate')
  const {defaultPage}=load(root+'/src/math/catalog')
  const {fitFleSheet}=get('pagination')
  const {dossierPages}=get('dossier/worksheet')
  for (const unit of ['meteo','banqueA2']) {
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const domain=unit==='meteo'?'fle-a1':'fle-a2'
    const base={...defaultPage(domain),domain,topic:activity.topic,exerciseType:activity.id}
    if (unit==='meteo') {
      const fiches=dossierPages(base,activity.lesson,unit,{training:{subject:'grammaire'}})
      const exercices=fiches.flatMap(c=>c.fleDossier.step.session?.tasks.map(t=>t.id)??[])
      assert.deepEqual(exercices,[861,862,863,864])
    }
    // L’ancien dossier de météo associe les exercices 3 et 4 sur une seule fiche.
    const training=unit==='meteo'?{subject:'grammaire',ids:[3,4]}:{subject:'grammaire'}
    const configs=dossierPages(base,activity.lesson,unit,{training})
    const session=configs.find(config=>config.fleDossier.step.session?.tasks.map(t=>t.id).join(',')==='3,4')
    assert.ok(session,unit)
    const [sheet]=buildWorksheets([session],35)
    const stored=JSON.stringify(sheet)
    const source=sheet.items[0].flePage.dossier
    assert.equal(fitFleSheet(sheet,()=>true)[0],sheet)
    const split=fitFleSheet(sheet,page=>page.items[0].flePage.dossier.grammarBatch?.length<=2)
    assert.equal(split.length,4)
    assert.deepEqual(split.map(page=>page.fleNumbering.exercises),[[1],[1],[2],[2]])
    for(const [i,page] of split.entries()) {
      const face=page.items[0].flePage.dossier
      const id=i<2 ? 3 : 4
      assert.equal(page.blocks[0].items[0],page.items[0])
      assert.equal(page.blocks[0].sourceBlockIndex,sheet.blocks[0].sourceBlockIndex)
      assert.equal(page.configIndex,sheet.configIndex)
      assert.equal(face.session.tasks.length,1)
      assert.equal(face.session.tasks[0].id,id)
      assert.equal(face.options.draw,source.options.draw)
      assert.deepEqual(face.grammarBatch,{offset:i%2?2:0,length:i%2?1:2,total:3})
      const cases=trainingCases(situationBanks.get(unit),source.options.draw,id)
      const html=render(Dossier,{lesson:activity.lesson,face},true)
      if (id===3) for (const [j,c] of cases.entries()) assert.equal(html.includes(c.full),i%2?j===2:j<2)
      else for (const j of i%2 ? [2] : [0,1]) assert.ok(html.includes(cases[j].answer))
    }
    assert.equal(JSON.stringify(sheet),stored)
  }
})

test('Les jours · une invitation, une habitude ou une date précise sans mélanger les années',()=>{
  const bank=get('grammaire/banks').situationBank('dateInvitation',2)
  const days=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche']
  assert.equal(bank.revision,2)
  assert.equal(bank.cases.length,50)
  const answers=new Set(bank.cases.map(c=>c.answer))
  for (const day of days) assert.ok(answers.has(day) && answers.has('le '+day),day)
  for (const c of bank.cases) {
    const day=c.answer.replace(/^le /,'').split(' ')[0]
    const index=days.indexOf(day)
    assert.notEqual(index,-1)
    assert.doesNotMatch(c.cue+c.full,/\d{4}|janvier|février|mars|avril|mai\b|juin|juillet|août|septembre|octobre|novembre|décembre/i)
    if(c.hint.startsWith('La veille')) assert.ok(c.hint.endsWith(days[(index+1)%7]))
    if(c.hint.startsWith('Le lendemain')) assert.ok(c.hint.endsWith(days[(index+6)%7]))
    assert.equal(c.answer.startsWith('le '),c.hint.startsWith('Chaque semaine') || /\d/.test(c.hint))
  }
})

test('Les cadrans · lire les deux aiguilles, conserver la réponse sur les trois formats et respecter les modifications',()=>{
  const {situationPractice}=get('grammaire/practice-bank')
  const bank=get('grammaire/banks').situationBank('heureInvitation',2)
  const unit=bank.unit
  const hours=['minuit','une heure','deux heures','trois heures','quatre heures','cinq heures','six heures',
    'sept heures','huit heures','neuf heures','dix heures','onze heures','midi']
  assert.equal(bank.revision,2)
  for(const c of bank.cases) {
    const [h,m]=c.hint.split(' h').map(Number)
    const answer='à '+hours[m===45?h+1:h]
    assert.ok(c.answer.startsWith(answer),c.id)
    if(m===45)assert.equal(c.answer,answer+' moins le quart')
    if(m===15)assert.equal(c.answer,answer+' et quart')
    if(m===30)assert.equal(c.answer,answer+(h%12?' et demie':' et demi'))
  }
  const task={unit,revision:2,draw:53,chapter:chapter(unit),quantity:50,hints:false}
  for(const id of [4,7,16]) {
    const rows=trainingCases(bank,task.draw,id,50)
    const html=render(Grammar,{...task,id},false)
    const key=render(Grammar,{...task,id},true)
    assert.equal((html.match(/<svg /g)??[]).length,50)
    for(const c of rows) {
      const [h,m]=c.hint.split(' h').map(Number)
      const panel=html.split('data-case="'+c.id+'"')[1].split('</svg>')[0]
      assert.ok(panel.includes('rotate('+(h%12*30+m/2)+' 60 60)'),c.id)
      assert.ok(panel.includes('rotate('+(m*6)+' 60 60)'),c.id)
      assert.ok(key.includes(c.answer),c.id)
      if(id===16)assert.ok(!html.includes(c.answer))
    }
    const {pool}=situationPractice(bank,id,task.draw)
    const practice={key:pool.key,ids:[0],edits:{0:{values:['Léa appelle ….','à midi','il est midi','à minuit','Le téléphone sonne à midi.']}}}
    const props={...task,id,practice,quantity:1,batch:{offset:0,total:1,length:1}}
    const edited=render(Grammar,props,false)
    assert.ok(edited.includes('Léa appelle') && !edited.includes('ft-cadran'))
    assert.ok(render(Grammar,props,true).includes('à midi'))
  }
})

test('Sport, vols, restaurant, boutique, portrait, jours, cadrans et météo · conserver les tirages de la première révision et les couleurs des phrases',()=>{
  const {bankOf}=get('enchante/bank')
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  for(const [unit,sheet] of [['a1-l20','a1-l20-1'],['paysages','a1-l18-1'],['a1-l16','a1-l16-1'],['a1-l15','a1-l15-1'],['a1-l14','a1-l14-1'],['a1-l13','a1-l13-1'],['monCorps','a1-l23-1'],['buffet','a1-l03-1'],['a1-l03','a1-l03-2'],['rituels','a1-l08-1'],['inscription','a1-l07-1'],['a1-l09','a1-l09-1'],['logements','a1-l04-1'],['reparateurs','a1-l05-1'],['a1-l05','a1-l05-2'],['pannes','a1-l05-3'],['a1-l06','a1-l06-1'],['a1-l19','a1-l19-2'],['a1-l17','a1-l17-1'],['a1-l11','a1-l11-2'],['a1-l10','a1-l10-1'],['meteo','a1-l24-1'],['portrait','a1-l21-1'],['dateInvitation','a1-l22-1'],['heureInvitation','a1-l22-2']]) {
    for(const revision of [1,2]) {
      const {cases}=situationBank(unit,revision)
      const fleSelection={grammarRevision:revision,rows:[4,1,6]}
      const page={exerciseType:'fle-'+sheet+'-text',fleSelection}
      const draw=generateFle(page,53).items[0].flePage.encounter
      assert.deepEqual(draw.selection,fleSelection)
      assert.deepEqual(bankOf(draw).questionRow(draw,4).slice(0,2),[cases[4].prompt,cases[4].answer])
      for(const c of cases) {
        assert.equal(grammarTokens(c.full,c.id).length,patterns[c.id].length,c.id)
      }
    }
  }
})

test('Classes grammaticales · le nom composé rendez-vous reste un seul mot, les inversions restent distinctes',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const tokens=grammarTokens('Mon rendez-vous tombe le lundi 3.','dateInvitation/2/22')
  assert.deepEqual(tokens[1],{text:'rendez-vous',category:'nom'})
  assert.equal(tokens.length,6)
  assert.deepEqual(grammarTokens('Venez-vous ?').map(t=>t.text),['Venez','-vous'])
})

test('Le portrait physique · garder les légendes de la deuxième révision',()=>{
  const {situationPractice}=get('grammaire/practice-bank')
  const unit='portrait'
  const bank=get('grammaire/banks').situationBank(unit,2)
  assert.equal(bank.revision,2)
  const forms=['suis','es','est','sommes','êtes','sont','ai','as','a','avons','avez','ont']
  assert.deepEqual(new Set(bank.cases.map(c=>c.answer)),new Set(forms))
  for(const c of bank.cases) {
    assert.match(c.full,/grand|petit|jeune|âgé|mince|gros|cheveux|barbe|moustache|blond|rouss/i,c.id)
    assert.notEqual(c.source,c.full)
    assert.ok(c.reason.includes(c.answer))
    assert.equal(forms.indexOf(c.answer)>=6, /cheveux|barbe|moustache/i.test(c.full),c.id)
  }
  const task={unit,revision:2,draw:13,chapter:{exercises:[]},quantity:50,hints:false}
  for(const id of [4,7,16]) {
    const html=render(Grammar,{...task,id},false)
    const key=render(Grammar,{...task,id},true)
    assert.equal((html.match(/data-case=/g)??[]).length,50)
    assert.ok(!html.includes('fd-key'))
    for(const c of bank.cases) {
      const panel=key.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      if(id===4) {
        const cells=panel.split('<td>')
        const right=forms.indexOf(c.answer)<6 ? 2 : 3
        assert.ok(cells[right].includes('>'+c.answer+'</b>'),c.id)
        assert.ok(!cells[5-right].includes('fd-key'),c.id)
      } else assert.ok(panel.replace(/<[^>]+>/g,'').includes(c.full),c.id)
      assert.ok(!html.includes(c.full),c.id)
    }
    const {pool}=situationPractice(bank,id,task.draw)
    const practice={key:pool.key,ids:[0],edits:{0:{values:['Les voisines … petites.','sont','ont','est','Avec petites, utilisez être.']}}}
    const props={...task,id,practice,quantity:1,batch:{offset:0,total:1,length:1}}
    assert.ok(render(Grammar,props,false).includes('Les voisines'))
    assert.ok(render(Grammar,props,true).includes('sont'))
  }
})

test('Le bulletin météo · lire les indices et produire les douze expressions avec ou sans aide',()=>{
  const {existsSync}=require('node:fs')
  const {imagesBulletin}=get('grammaire/a1/meteo')
  const {situationPractice}=get('grammaire/practice-bank')
  const unit='meteo'
  const bank=situationBanks.get(unit)
  assert.equal(bank.revision,2)
  const answers=new Set(bank.cases.map(c=>c.answer))
  assert.equal(answers.size,12)
  for(const item of bank.cases) {
    assert.ok(existsSync(root+'/public'+imagesBulletin.get(item.hint)),item.hint)
    assert.ok(!item.prompt.includes(item.answer),item.id)
    assert.ok(item.source!==item.full && item.change.includes(item.hint))
    assert.match(item.answer,/^(il (fait |y a |pleut$|neige$)|le ciel est couvert$)/)
    assert.ok(!answers.has(item.wrong) && !answers.has(item.other))
  }
  const task={unit,revision:2,draw:13,chapter:{exercises:[]},quantity:50,hints:false}
  for(const id of [4,7,16]) {
    const html=render(Grammar,{...task,id},false)
    const key=render(Grammar,{...task,id},true)
    assert.equal((html.match(/<img /g)??[]).length,50)
    assert.equal(html.includes('fd-word-choices'),id===4)
    assert.ok(!html.includes('fd-key'))
    for(const c of bank.cases) {
      const panel=key.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.replace(/<[^>]+>/g,'').includes(c.full),c.id)
      assert.ok(panel.includes(imagesBulletin.get(c.hint)),c.id)
      assert.ok(!html.includes(c.full),c.id)
      if(id===16) assert.ok(!html.includes(c.answer))
    }
    const {pool}=situationPractice(bank,id,task.draw)
    const practice={key:pool.key,ids:[0],edits:{0:{values:['Au chalet, ….','il neige','il pluie','il neiges','Les flocons tombent.']}}}
    const props={...task,id,practice,quantity:1,batch:{offset:0,total:1,length:1}}
    const edited=render(Grammar,props,false)
    assert.ok(edited.includes('Au chalet') && !edited.includes('ft-meteo'))
    assert.ok(render(Grammar,props,true).includes('il neige'))
  }
})

test('Les ateliers spécialisés · même titre dans le menu et sur papier, consigne compatible avec les anciennes fiches',()=>{
  const {atelierGrammaire}=get('grammaire/ateliers')
  const {stepTitle}=get('dossier/parcours')
  const {exerciseTitle}=get('entrainement/titles')
  let count=0
  for (const unit of ['a1-l02','parente','etatCivil','dateInvitation','mois','saisons','heureInvitation','portrait','caractere','meteo','cadeaux','matieres','couleurs','accessoires','a1-l10','tenue','a1-l11','boissons','marche','recette','a1-l12','viennoiseries','patisseries','soignants','centres','a1-l17','bagages','formalites','a1-l19','loyersA2','a2-l18','banqueA2','sejourA2','forfaitA2','a2-l04','achatA2','paiementA2','livraisonA2','a2-l01','savA2','autoA2','a2-l02','locationAutoA2','a2-l03','visiteA2','demenagementA2','reportageA2','a2-l05','piqueNiqueA2','a2-l06','preparatifsA2','a2-l08','venteLivresA2','a2-l09','collecteA2','a2-l10','menuVegetarienA2','a2-l11','poterieA2','a2-l12','saladeA2','a2-l13','sentierA2','a2-l14','gardeA2','a2-l15','parcoursSanteA2','a2-l16','coursesA2','a2-l17','pauseA2','a2-l19','boulangerieA2','a2-l21','candidatureA2','a2-l22','creationA2','a2-l23','depotA2','a2-l24','salsaA2','a2-l07','orientationA2','a2-l20','animaux','voisinage','a1-l06','vieClasse','itineraire','a1-l05','reparateurs','pannes','logements','a1-l04','adresse','outilsBureau','entreprise','a1-l09','qualites','a1-l07','campus','inscription','materiel','devoirs','tempsJournee','troisRepas','rituels','a1-l08','quotidien','a1-l03','buffet','descriptionLieu','monCorps','a1-l13','symptomes','consultation','a1-l14','medicaments','soins','blessures','garde','a1-l15','lieuxVille','a1-l16','billets','voiture','autocar','a1-l18','pension','chambre','paysages','a1-l20','musees','lieuxCulturels','artistes']) {
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const menu=fleMenu(activity,{topic:activity.topic,exerciseType:activity.id})
    for (const item of (activity.lesson.level==='A2'?menu.complements:menu.items).filter(t=>t.options?.training?.subject==='grammaire')) {
      const id=item.options.training.ids[0]
      const revision=item.options.grammarRevision
      if(item.options.grammarNotion) continue
      const active=atelierGrammaire(unit,id,revision)
      if(!active)continue
      count++
      const page={exerciseType:item.type.id,fleDossier:item.options}
      const face=generateFle(page,21).items[0].flePage.dossier
      assert.equal(item.label,active[0],unit)
      assert.equal(stepTitle(face),item.label,unit)
      for (const correction of [false,true]) {
        const html=render(Dossier,{lesson:activity.lesson,face},correction)
        assert.ok(html.replace(/<[^>]+>/g,'').includes(active[1]),unit+'/'+id)
      }
      if (revision!==2 || unit==='etatCivil' || id>=100) continue
      const old={...face,options:{...face.options,grammarRevision:1}}
      const custom={...face,options:{...face.options,practice:{edits:{0:{}}}}}
      assert.equal(stepTitle(old),exerciseTitle('grammaire',id),unit)
      assert.equal(stepTitle(custom),exerciseTitle('grammaire',id),unit)
      const archived=render(Dossier,{lesson:activity.lesson,face:old},false)
      assert.ok(!archived.replace(/<[^>]+>/g,'').includes(active[1]),unit)
    }
  }
  assert.equal(count,583)
})

test('Boutique · distinguer le prix des cadeaux et la composition des vêtements',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const prix=situationBanks.get('cadeaux').cases
  const tissus=situationBanks.get('matieres').cases
  const present=new Set()
  for(const unit of ['cadeaux','matieres']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.notEqual(situationBank(unit,1).cases[0].full,bank.cases[0].full)
    for (const c of bank.cases) {
      assert.ok(!present.has(c.cue))
      present.add(c.cue)
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
    }
    const task={unit,revision:2,draw:17,chapter:{exercises:[]},quantity:50,hints:false}
    for(const id of unit==='cadeaux'?[4,7]:[4,7,16]) {
      const html=render(Grammar,{...task,id},false)
      const key=render(Grammar,{...task,id},true)
      assert.equal((html.match(/data-case=/g)??[]).length,50)
      assert.ok(!html.includes('fd-key'))
      if(unit==='matieres') assert.equal((html.match(/<img /g)??[]).length,50)
      for(const c of bank.cases) {
        assert.ok(!html.includes(c.full),c.id)
        const panel=key.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes('>'+c.answer+'</b>'),c.id)
      }
    }
  }
  assert.equal(prix.filter(c=>c.full.startsWith('Combien')).length,25)
  for(const c of prix) {
    assert.match(c.answer,/^coûte(nt)?$/)
    assert.equal(c.full.endsWith('?'),!c.full.includes('francs.'))
    if(c.full.includes(' et la carte'))assert.equal(c.answer,'coûtent')
    if(c.full.includes('paire de'))assert.equal(c.answer,'coûte')
  }
  for(const c of tissus) {
    assert.ok(require('node:fs').existsSync(root+'/public/lib/images/grammaire/fle/lexique/'+c.hint+'.webp'))
    assert.equal(c.answer,(/^(Les|Ces|Nos) /.test(c.gap)?'sont':'est')+' en '+c.hint)
    assert.match(c.other,/ en (le|la) /)
  }
  assert.equal(new Set(tissus.map(c=>c.answer)).size,12)
})

test('Objets trouvés et commandes de couleurs · banques distinctes et indices lisibles en noir et blanc',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const cues=new Set()
  for(const unit of ['accessoires','couleurs']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.notEqual(situationBank(unit,1).cases[0].full,bank.cases[0].full)
    for(const c of bank.cases) {
      assert.ok(!cues.has(c.cue))
      cues.add(c.cue)
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
    }
  }
  const objets=situationBanks.get('accessoires').cases
  assert.deepEqual(new Set(objets.map(c=>c.answer.toLowerCase())),new Set(['ce','cet','cette','ces']))
  for(const c of objets) {
    if(c.answer.toLowerCase()==='cet') assert.match(c.marked,/\] [aéèeiouh]/i)
    assert.doesNotMatch(c.source,/ de (un|des|une) /)
  }
  const bank=situationBanks.get('couleurs')
  assert.deepEqual(new Set(bank.cases.map(c=>c.hint)),new Set(['noir','bleu','rouge','blanc','vert','jaune']))
  assert.equal(new Set(bank.cases.map(c=>c.answer)).size,20)
  const task={unit:'couleurs',revision:2,draw:15,chapter:{exercises:[]},quantity:50,hints:false}
  for (const id of [4,7,16]) {
    const html=render(Grammar,{...task,id},false)
    const key=render(Grammar,{...task,id},true)
    assert.equal((html.match(/<img /g)??[]).length,50)
    assert.equal(html.includes('fd-word-choices'),id===4)
    for(const c of bank.cases) {
      const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.includes(c.hint),c.id)
      assert.ok(!panel.includes('fd-key'),c.id)
      assert.ok(key.includes('>'+c.answer+'</b>'),c.id)
      if(c.hint==='bleu')assert.ok(panel.includes('/couleur-bleue.webp'))
    }
  }
})

test('En cabine et au vestiaire · distinguer les demandes et accorder la tenue avec le sujet et la couleur',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const phrases=new Set()
  const indices=new Set()
  for(const unit of ['a1-l10','tenue','accessoires','couleurs','matieres','cadeaux']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    assert.notEqual(situationBank(unit,1).cases[0].full,bank.cases[0].full)
    for(const c of bank.cases) {
      assert.ok(!phrases.has(c.full),c.id)
      phrases.add(c.full)
      assert.ok(!indices.has(c.cue),c.id)
      indices.add(c.cue)
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
    }
  }
  const demandes=situationBanks.get('a1-l10').cases
  assert.deepEqual(new Set(demandes.map(c=>c.answer)),new Set(['voudrais','pourrais','voudrions','pourrions']))
  for(const c of demandes) {
    assert.equal(c.answer.startsWith('pour'),c.full.endsWith('?'))
    assert.equal(c.answer.endsWith('ions'),c.full.startsWith('Nous '))
  }
  const tenues=situationBanks.get('tenue').cases
  assert.deepEqual(new Set(tenues.map(c=>c.answer.split(' ')[0])),new Set(['porte','portes','portez','portons','portent']))
  assert.equal(new Set(tenues.map(c=>c.answer)).size,50)
  const task={unit:'tenue',revision:2,draw:15,chapter:{exercises:[]},quantity:50,hints:false}
  for(const id of [4,7,16]) {
    const html=render(Grammar,{...task,id},false)
    const key=render(Grammar,{...task,id},true)
    assert.equal(html.includes('fd-word-choices'),id===4)
    for(const c of tenues) {
      const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.includes(c.hint),c.id)
      assert.ok(!panel.includes('fd-key'),c.id)
      assert.ok(key.includes('>'+c.answer+'</b>'),c.id)
    }
  }
})

test('Restaurant · nier toute la commande, ajouter ou retirer un supplément au comptoir',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  for (const unit of ['a1-l11','boissons']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    assert.notEqual(situationBank(unit,1).cases[0].full,bank.cases[0].full)
    for(const c of bank.cases) {
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
      assert.ok(c.cue.includes(c.source))
      if(unit==='a1-l11') {
        assert.match(c.answer,/^n(e |’)[^ ]+ pas d(e |’)/)
        assert.equal(c.answer.includes(' pas d’'),/pas d.[aàeéhiouœ]/u.test(c.answer))
        assert.equal(c.answer.startsWith('n’'),/n.[aeiou]/.test(c.answer.slice(0,3)))
        assert.ok(c.source.includes(c.hint.split(' • ').join(' ')))
      } else {
        assert.equal(c.hint.startsWith('Ajouter'),c.answer.startsWith('avec '))
        assert.ok(c.answer.endsWith(c.hint.split(' • ')[1]))
        assert.equal(c.source.includes(' sans '),c.answer.startsWith('avec '))
      }
    }
    const task={unit,revision:2,draw:15,chapter:{exercises:[]},quantity:50,hints:false}
    for(const id of [4,7,16]) {
      const html=render(Grammar,{...task,id},false)
      const key=render(Grammar,{...task,id},true)
      for(const c of bank.cases) {
        const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes(unit==='boissons'?c.hint:c.source),c.id)
        assert.ok(!panel.includes('fd-key'),c.id)
        assert.ok(key.includes('>'+c.answer),c.id)
      }
    }
  }
  assert.equal(situationBanks.get('boissons').cases.filter(c=>c.answer.startsWith('avec ')).length,25)
})

test('Les quantités · dissocier le marché, la recette et le comptoir de boulangerie sans perdre les anciens tirages',()=>{
  const {bankOf}=get('enchante/bank')
  const {lessonSituations,situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const pain=lessonSituations('fle-a1-l12-1')
  const etals=situationBanks.get('marche')
  const cuisine=situationBanks.get('recette')
  const ancienne=lessonSituations('fle-a1-l12-1',1)
  assert.equal(ancienne,situationBank('marche',1))
  assert.equal(pain.unit,'quantitesPain')
  assert.ok(etals.cases.some(c=>c.full.includes('un kilo de haricots verts')))
  assert.ok(cuisine.cases.some(c=>c.full.includes('un filet d’huile')))
  assert.ok(cuisine.cases.some(c=>c.full.includes('deux litres d’eau')))
  assert.ok(pain.cases.some(c=>c.full.includes('une boîte d’éclairs')))
  const indices=new Set()
  for(const bank of [pain,etals,cuisine]) {
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    for(const c of bank.cases) {
      assert.ok(!indices.has(c.cue),c.id)
      indices.add(c.cue)
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
      const produit=c.hint.split(' • ')[1]
      const lien=/^[aeiouœé]|^herbes|^huile/i.test(produit)?'d’':'de '
      assert.ok(c.answer.endsWith(lien+produit),c.id)
    }
  }
  for(const revision of [1,2]) {
    const fleSelection={grammarRevision:revision,rows:[4,1,6]}
    const draw=generateFle({exerciseType:'fle-a1-l12-1-text',fleSelection},27).items[0].flePage.encounter
    assert.deepEqual(draw.selection,fleSelection)
    const expected=(revision===1?ancienne:pain).cases
    for (const row of fleSelection.rows) {
      assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[expected[row].prompt,expected[row].answer])
    }
  }
  for(const bank of [etals,cuisine]) for(const id of [4,7,16]) {
    const task={unit:bank.unit,revision:2,draw:13,chapter:{exercises:[]},quantity:50,hints:false,id}
    const html=render(Grammar,task,false)
    const key=render(Grammar,task,true)
    for(const c of bank.cases) {
      const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.includes(c.hint),c.id)
      assert.ok(!panel.includes('fd-key'),c.id)
      assert.ok(key.includes('>'+c.answer+'</b>'),c.id)
    }
  }
})

test('Du pain au dessert · vérifier la garniture, les quantités reprises et les accents de préférer',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const sujets={Je:'préfère',Tu:'préfères',Il:'préfère',Elle:'préfère',Nous:'préférons',Vous:'préférez',Ils:'préfèrent',Elles:'préfèrent'}
  const produits=new Set()
  for(const unit of ['a1-l12','viennoiseries','patisseries']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    assert.notEqual(situationBank(unit,1).cases[0].full,bank.cases[0].full)
    for(const c of bank.cases) {
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
      if(unit==='a1-l12') {
        assert.equal(c.answer,({le:'au',la:'à la',les:'aux'})[c.hint.split(' ')[0]])
        assert.match(c.full,/pain|toast|tartine|sandwich|flûte|baguette|miche|croûton|panini|bretzel|fougasse|galette|croque|canapé|biscotte|focaccia/i)
      } else if(unit==='viennoiseries') {
        const [verbe,nombre]=c.hint.split(' • ')
        assert.equal(c.answer,'en '+verbe+' '+nombre)
        assert.ok(c.source.includes(verbe+' '+nombre))
        assert.equal(c.full.startsWith('J’en '),c.source.startsWith('Je '))
      } else {
        assert.equal(c.answer,sujets[c.full.split(' ')[0]])
        assert.ok(c.cue.includes(c.hint))
        produits.add(c.full.split(c.answer)[1])
      }
    }
    if(unit==='a1-l12')continue
    for(const id of [4,7,16]) {
      const task={unit,revision:2,draw:19,chapter:{exercises:[]},quantity:50,hints:false,id}
      const html=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      for(const c of bank.cases) {
        const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes(unit==='patisseries'?c.hint:c.source),c.id)
        assert.ok(!panel.includes('fd-key'),c.id)
        assert.ok(key.includes('>'+c.answer+'</b>'),c.id)
      }
    }
  }
  assert.equal(produits.size,50)
})

test('Rendez-vous médicaux · distinguer les professionnels des lieux de soins sans reprendre la même demande',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const reperes=new Set()
  for(const unit of ['soignants','centres']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    assert.notEqual(situationBank(unit,1).cases[0].source,bank.cases[0].source)
    assert.equal(bank.cases.filter(c=>c.answer.startsWith('chez ')).length,unit==='centres'?0:25)
    for(const c of bank.cases) {
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
      assert.ok(!reperes.has(c.source),c.id)
      reperes.add(c.source)
      if(c.answer.startsWith('chez '))assert.equal(c.answer,'chez '+c.hint)
      else assert.equal(c.answer,('à '+c.hint).replace(/^à le /,'au ').replace(/^à les /,'aux '))
      assert.ok(c.cue.includes(c.hint))
    }
    for(const id of [4,7,16]) {
      const task={unit,revision:2,draw:19,chapter:{exercises:[]},quantity:50,hints:false,id}
      const html=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      for(const c of bank.cases) {
        const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes(c.hint),c.id)
        assert.ok(!panel.includes('fd-key'),c.id)
        assert.ok(key.includes('>'+c.answer+'</b>'),c.id)
      }
    }
  }
})

test('Vols, bagages et formalités · faire lire le bon sens du trajet sans partager les situations',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const patterns=get('entrainement/classes-grammaire.json')
  const cues=new Set()
  const depart={'le ':'du ','la ':'de ','l’':'d’','les ':'des '}
  const arrivee={'le ':'au ','la ':'en ','l’':'en ','les ':'aux '}
  for(const unit of ['a1-l17','bagages','formalites']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    assert.notEqual(situationBank(unit,1).cases[0].full,bank.cases[0].full)
    assert.equal(bank.cases.filter(c=>c.hint.startsWith('Provenance')).length,unit==='bagages'?50:unit==='formalites'?25:0)
    for(const c of bank.cases) {
      assert.ok(!cues.has(c.cue))
      cues.add(c.cue)
      assert.equal(patterns[c.id].length,grammarTokens(c.full,c.id).length,c.id)
      const [sens,pays]=c.hint.split(' • ')
      const article=pays.match(/^(le |la |les |l’)/)[0]
      const prep=sens==='Provenance'?depart:arrivee
      assert.equal(c.answer,prep[article]+pays.slice(article.length))
    }
    for(const id of [4,7,16]) {
      const task={unit,revision:2,draw:19,chapter:{exercises:[]},quantity:50,hints:false,id}
      const html=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      for(const c of bank.cases) {
        const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        const [sens,pays]=c.hint.split(' • ')
        assert.ok(panel.includes(pays),c.id)
        if(unit==='formalites')assert.ok(panel.includes(sens),c.id)
        assert.ok(!panel.includes('fd-key'),c.id)
        assert.ok(key.includes('>'+c.answer+'</b>'),c.id)
      }
    }
  }
})

test('Banques de grammaire · séparer les formulations communes entre plusieurs sous-thèmes',()=>{
  const series=[...situationBanks.values(),...get('grammaire/a1/lecons').shortSeries]
  // Ce contrôle de proximité lexical complète les doublons exacts sans
  // interdire deux activités sur le même sujet ou un mot de vocabulaire.
  for(const champ of ['full','source','cue','prompt']) {
    const dejaVu=new Map(),liens=new Map()
    for(const {unit,cases} of series)for(const c of cases) {
      const mots=c[champ].toLowerCase().match(/\p{L}+/gu).filter(m=>m.length>3)
      if(mots.length<2)continue
      const signature=mots.join(' ')
      if(!dejaVu.has(signature))dejaVu.set(signature,new Set())
      const autres=dejaVu.get(signature)
      if(autres.has(unit))continue
      for(const precedent of autres) {
        const cle=precedent+' et '+unit
        if (!liens.has(cle))liens.set(cle,[])
        liens.get(cle).push(signature)
      }
      autres.add(unit)
    }
    for (const [cle,formes] of liens) assert.ok(formes.length<3,champ+' · '+cle+' · '+formes.join(' / '))
  }
})

test('Sport · garder deux fiches indépendantes pour la conjugaison et le choix du partitif',()=>{
  const {lessonSituations}=get('grammaire/banks')
  const verbe=lessonSituations('fle-a1-l19-1')
  const sport=lessonSituations('fle-a1-l19-2')
  assert.equal(verbe.unit,'faireA1')
  assert.equal(verbe.revision,2)
  assert.equal(sport.revision,2)
  assert.equal(sport,situationBanks.get('a1-l19'))
  assert.equal(sport.cases.length,50)
  assert.ok(new Set(sport.cases.map(c=>c.answer)).size>=45)
  for(const c of sport.cases) {
    assert.equal(c.answer,c.hint.replace(/^le /,'du ').replace(/^la /,'de la ').replace(/^l’/,'de l’'))
    assert.ok(c.cue.includes(c.hint))
    assert.ok(!verbe.cases.some(v=>v.full===c.full))
  }
  for(const id of [4,7,16]) {
    const task={unit:sport.unit,revision:2,draw:13,chapter:{exercises:[]},quantity:50,hints:false,id}
    const html=render(Grammar,task,false)
    const key=render(Grammar,task,true)
    for(const c of sport.cases) {
      const panel=html.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.includes(c.hint),c.id)
      assert.ok(!panel.includes('fd-key'),c.id)
      assert.ok(key.includes('>'+c.answer+'</b>'),c.id)
    }
  }
})

test('Comparaisons A2 · associer les deux mesures, respecter le sens et conserver les tirages précédents',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {a2Lesson}=get('grammaire/a2')
  const {bankOf}=get('enchante/bank')
  for (const unit of ['loyersA2','a2-l18']) {
    const bank=situationBanks.get(unit)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    assert.deepEqual(new Set(bank.cases.map(c=>c.answer)),new Set(['plus','moins','aussi']))
    for (const c of bank.cases) {
      const [a,b]=c.hint.split(' puis ')
      const [left,right]=c.source.slice(0,-1).split('. ')
      assert.ok(left.endsWith(' • '+a) && right.endsWith(' • '+b),c.id)
      const inverse=/« (rapide|courte?|calme|petite?|bas|basse|économique|froide|fraîche|récent|étroite?) »/.test(c.change)
      const diff=(parseFloat(a)-parseFloat(b))*(inverse?-1:1)
      assert.equal(c.answer,diff>0?'plus':diff<0?'moins':'aussi',c.id)
      const tokens=grammarTokens(c.full,c.id)
      assert.ok(tokens.some(t=>t.text===c.answer && t.category==='adverbe'),c.id)
      assert.ok(tokens.some(t=>t.text==='que' && t.category==='conjonction'),c.id)
    }
    for(const id of [4,7,8,16]) {
      const task={id,unit,revision:2,draw:27,chapter:{exercises:[]},quantity:50,hints:false}
      const page=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      assert.equal(page.includes('fd-word-choices'),id===4)
      for(const c of bank.cases) {
        const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        for(const label of c.source.slice(0,-1).split('. ')) assert.ok(panel.includes(label),c.id)
        assert.ok(!panel.includes(c.full),c.id)
        if (id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
        assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
        assert.ok(key.includes(c.reason.replaceAll('<','&lt;').replaceAll('>','&gt;')),c.id)
      }
      const original=render(Grammar,{...task,revision:1},false)
      assert.ok(!original.includes('ft-album'))
      assert.ok(original.includes(situationBank(unit,1).cases[0].hint))
    }
    if(unit==='a2-l18') for (const revision of [1,2]) {
      const cases=situationBank(unit,revision).cases
      assert.equal(a2Lesson('a2-l18-1',revision).cases,cases)
      const page=fleTypes.find(t=>t.topic==='fle-a2-l18' && t.page==='text')
      const fleSelection={grammarRevision:revision,rows:[2,4,7]}
      const draw=generateFle({exerciseType:page.id,fleSelection},71).items[0].flePage.encounter
      for (const row of fleSelection.rows) {
        assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
      }
    }
  }
})

test('À la banque · justifier le refus et encadrer l’auxiliaire, de la reconnaissance à la réponse sans aide',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const unit='banqueA2'
  const actuel=situationBank(unit,2)
  assert.equal(actuel.revision,2)
  assert.equal(actuel.cases.length,50)
  assert.deepEqual(new Set(actuel.cases.map(c=>c.answer)),new Set(['ai','as','a','avons','avez','ont'].map(v=>'n’'+v+' pas')))
  assert.equal(situationBank(unit,1).cases[0].full,'Je n’ai pas signé le contrat.')
  for(const c of actuel.cases) {
    const aux=c.answer.slice(2,-4)
    assert.ok(c.cue.startsWith(c.hint+' '),c.id)
    assert.ok(c.cue.endsWith('?'),c.id)
    assert.equal(c.wrong,'n’'+aux,c.id)
    assert.equal(c.source,c.full.replace(c.answer,aux).replace('Je ai ','J’ai '),c.id)
    assert.ok(!c.cue.includes(c.full))
    const tokens=grammarTokens(c.full,c.id)
    const i=tokens.findIndex(t=>t.text==='n’')
    assert.deepEqual(tokens.slice(i,i+4).map(t=>t.category),['negation','verbe','negation','verbe'])
  }
  for(const id of [4,7,8,16]) {
    const task={unit,id,revision:2,draw:27,chapter:{exercises:[]},quantity:50,hints:false}
    const page=render(Grammar,task,false)
    const key=render(Grammar,task,true)
    assert.equal(page.includes('fd-word-choices'),id===4)
    assert.ok(!render(Grammar,{...task,revision:1},false).includes('ft-guichet'))
    for(const c of actuel.cases) {
      const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.includes(c.hint) && panel.includes(c.cue.slice(c.hint.length).trim()),c.id)
      assert.ok(!panel.includes(c.full),c.id)
      if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
      assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
      assert.ok(key.includes(c.reason),c.id)
    }
  }
})

test('Permis de séjour · conjuguer recevoir, faire et envoyer à partir de 50 démarches distinctes',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const unit='sejourA2'
  const bank=situationBank(unit,2)
  assert.equal(bank.revision,2)
  assert.equal(bank.cases.length,50)
  assert.ok(situationBank(unit,1).cases.some(c=>c.answer==='avons compris'))
  const participes={recevoir:'reçu',faire:'fait',envoyer:'envoyé'}
  for(const [v,p] of Object.entries(participes)) {
    const phrases=bank.cases.filter(c=>c.hint===v)
    assert.ok(phrases.length>=15,v)
    assert.deepEqual(new Set(phrases.map(c=>c.answer.split(' ')[0])),new Set(['ai','as','a','avons','avez','ont']))
    for(const c of phrases) {
      assert.equal(c.answer.split(' ')[1],p,c.id)
      assert.equal(c.wrong.split(' ')[1],v,c.id)
      assert.ok(c.cue.includes(' Sujet · ') && c.cue.includes('« '+v+' »'),c.id)
      const tokens=grammarTokens(c.full,c.id)
      assert.ok(tokens.some(t=>t.text===p && t.category==='verbe'),c.id)
    }
  }
  for(const id of [4,7,8,16]) {
    const task={unit,id,revision:2,draw:83,chapter:{exercises:[]},quantity:50,hints:false}
    const page=render(Grammar,task,false)
    const key=render(Grammar,task,true)
    assert.equal(page.includes('fd-word-choices'),id===4)
    assert.ok(!render(Grammar,{...task,revision:1},false).includes('ft-album'))
    for(const c of bank.cases) {
      const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.includes(c.cue.split(' Sujet · ')[0]),c.id)
      assert.equal(panel.includes('Verbe · '+c.hint),id!==16,c.id)
      assert.ok(!panel.includes(c.full),c.id)
      if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
      assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
      assert.ok(key.includes(c.reason),c.id)
    }
  }
})

test('Abonnement de téléphone · garder deux étapes liées et le mot de liaison dans toute la série',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const unit='forfaitA2'
  const bank=situationBank(unit,2)
  assert.equal(bank.revision,2)
  assert.equal(bank.cases.length,50)
  const premieres=new Set()
  const reperes=new Set()
  assert.ok(situationBank(unit,1).cases.some(c=>c.full==='Nous avons vu une publicité dans le bus.'))
  for(const c of bank.cases) {
    const [depart,present]=c.hint.split(' Verbe au présent · ')
    const mot=c.source.split(' ')[0]
    assert.ok(c.cue.startsWith(depart) && c.cue.includes(c.source),c.id)
    assert.ok(c.source.includes(present) && c.full.startsWith(mot+' '),c.id)
    assert.ok(c.full.includes(c.answer) && !c.cue.includes(c.answer),c.id)
    const tokens=grammarTokens(c.full,c.id)
    assert.equal(tokens.filter(t=>t.category==='verbe').length,2,c.id)
    premieres.add(depart)
    reperes.add(mot)
  }
  assert.equal(premieres.size,50)
  assert.deepEqual(reperes,new Set(['D’abord,','Ensuite,','Puis','Enfin,']))
  for(const id of [4,7,8,16]) {
    const task={unit,id,revision:2,draw:22,chapter:{exercises:[]},quantity:50,hints:false}
    const page=render(Grammar,task,false)
    const key=render(Grammar,task,true)
    assert.equal(page.includes('fd-word-choices'),id===4)
    assert.ok(!render(Grammar,{...task,revision:1},false).includes('ft-pair'))
    for(const c of bank.cases) {
      const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      const [depart,present]=c.hint.split(' Verbe au présent · ')
      assert.ok(panel.includes(depart) && !panel.includes(c.full),c.id)
      if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
      else assert.ok(panel.includes('Au présent · '+present),c.id)
      assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
      assert.ok(key.includes(c.reason),c.id)
    }
  }
})

test('Commune · raconter 50 démarches à partir de notes, y compris dans les fiches courtes enregistrées',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {bankOf}=get('enchante/bank')
  const unit='a2-l04'
  const bank=situationBank(unit,2)
  assert.equal(bank.revision,2)
  assert.equal(bank.cases.length,50)
  const temps=new Set()
  for(const c of bank.cases) {
    const [date,present]=c.hint.split(' • ')
    assert.ok(c.cue.startsWith(date+'. Sujet · ') && c.cue.includes(present),c.id)
    assert.ok(c.source.includes(present) && c.full.includes(c.answer),c.id)
    assert.ok(!c.cue.includes(c.answer),c.id)
    const tokens=grammarTokens(c.full,c.id)
    assert.ok(tokens.filter(t=>t.category==='verbe').length>=2,c.id)
    temps.add(date)
  }
  assert.equal(temps.size,50)
  for(const id of [4,7,8,16]) {
    const task={unit,id,revision:2,draw:22,chapter:{exercises:[]},quantity:50,hints:false}
    const page=render(Grammar,task,false)
    const key=render(Grammar,task,true)
    assert.equal(page.includes('fd-word-choices'),id===4)
    assert.ok(!render(Grammar,{...task,revision:1},false).includes('ft-album'))
    for(const c of bank.cases) {
      const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(panel.includes(c.hint.split(' • ')[0]) && panel.includes(c.source),c.id)
      assert.ok(!panel.includes(c.full),c.id)
      if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
      assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
      assert.ok(key.includes(c.reason),c.id)
    }
  }
  for(const revision of [1,2]) {
    const rows=[0,7,14]
    const cases=situationBank(unit,revision).cases
    assert.equal(cases[0].full,revision===1?'J’ai annoncé mon arrivée à la mairie.':'J’ai déclaré mon arrivée à la commune.')
    const page=fleTypes.find(t=>t.topic==='fle-a2-l04' && t.page==='text')
    const draw=generateFle({exerciseType:page.id,fleSelection:{grammarRevision:revision,rows}},71).items[0].flePage.encounter
    for (const row of rows) {
      assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
    }
  }
})

test('Achats, paiements et livraisons · proposer uniquement des flexions attestées, distinguer le nom et le complément',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const temoins={
    achatA2:['des ampoules blanches','un ticket de caisse froissé','des chemises neuves','des produits régionaux','des serviettes sèches'],
    paiementA2:['des pièces de monnaie étrangères','des taxes locales','des conditions particulières','des frais administratifs'],
    livraisonA2:['des codes postaux incomplets','des images nettes','des déclarations fausses','des envois internationaux'],
  }
  for(const [unit,groupes] of Object.entries(temoins)) {
    const bank=situationBank(unit,2)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    for(const groupe of groupes) assert.ok(bank.cases.some(c=>c.full.endsWith(groupe+'.')),groupe)
    const accords=new Set()
    for(const c of bank.cases) {
      const [genre,nombre]=c.reason.split(' » est ')[1].split('.')[0].split(' ')
      accords.add(genre+' '+nombre)
      assert.ok(c.hint!==c.answer && c.hint!==c.wrong,c.id)
      for(const mot of [c.answer,c.wrong,c.other,c.hint]) {
        assert.doesNotMatch(mot,/ee(?:s)?$|aleaux$|ese$|auxs$|\s/)
      }
      assert.equal(grammarTokens(c.full,c.id).at(-1).category,'adjectif',c.id)
      assert.ok(c.cue.includes(c.hint) && !c.cue.includes(c.full),c.id)
    }
    assert.equal(accords.size,4)
    for(const id of [4,7,8,16]) {
      const task={unit,id,revision:2,draw:83,chapter:{exercises:[]},quantity:50,hints:false}
      const page=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      assert.equal(page.includes('fd-word-choices'),id===4)
      assert.ok(!render(Grammar,{...task,revision:1},false).includes('data-case='))
      for(const c of bank.cases) {
        const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        if(id===4) for(const mot of [c.answer,c.wrong,c.other]) assert.ok(panel.includes('>'+mot+'</span>'),c.id)
        else assert.ok(panel.includes(id===8?'<b>'+c.wrong+'</b>':'Mot à adapter · '+c.hint),c.id)
        assert.ok(!panel.includes(c.full),c.id)
        assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
        assert.ok(key.includes(c.reason),c.id)
      }
    }
  }
})

test('Offres et service après-vente · vérifier le prix de l’appareil, les deux adjectifs et la première syllabe',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {bankOf}=get('enchante/bank')
  for (const unit of ['a2-l01','savA2']) {
    const bank=situationBank(unit,2)
    const offre=unit==='a2-l01'
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    for(const c of bank.cases) {
      const tokens=grammarTokens(c.full,c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      if(offre) {
        const [a,b,choix]=c.cue.split('. ')
        const prix=choix.match(/\d+ CHF$/)[0]
        const [objet,taille,couleur]=c.hint.split(' • ')
        const nom=objet.split(' ').slice(1).join(' ')
        const f=objet.startsWith('une ')
        const adj=(!f||couleur.endsWith('e'))?couleur:couleur==='blanc'?'blanche':couleur+'e'
        assert.equal(c.answer,[taille+(f?'e':''),nom,adj].join(' '),c.id)
        assert.equal([a,b].filter(v=>v===prix+' • '+taille+' • '+couleur).length,1,c.id)
      } else {
        assert.deepEqual(new Set([c.answer,c.wrong,c.other]),new Set(['nouveau','nouvel','nouvelle']))
        assert.ok(c.cue.startsWith(c.hint),c.id)
        const nom=c.gap.split('… ')[1].split(' ')[0].replace(/\.$/,'')
        assert.equal(c.answer,/une …/i.test(c.gap)?'nouvelle':/^[aeioué]|^horaire/.test(nom)?'nouvel':'nouveau',c.id)
      }
    }
    for(const id of [4,7,8,16]) {
      const task={unit,id,revision:2,draw:42,chapter:{exercises:[]},quantity:50,hints:false}
      const page=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      assert.ok(!render(Grammar,{...task,revision:1},false).includes('data-case='))
      for(const c of bank.cases) {
        const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(!panel.includes(c.full),c.id)
        if(offre) {
          const [a,b,choix]=c.cue.split('. ')
          assert.ok(panel.includes(a) && panel.includes(b) && panel.includes('>'+choix.match(/\d+ CHF$/)[0]+'</b>'),c.id)
        } else assert.ok(panel.includes(c.hint),c.id)
        if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
        assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
        assert.ok(key.includes(c.reason),c.id)
      }
    }
    if(offre) for(const revision of [1,2]) {
      const rows=[0,8,19]
      const cases=situationBank(unit,revision).cases
      const page=fleTypes.find(t=>t.topic==='fle-a2-l01' && t.page==='text')
      const draw=generateFle({exerciseType:page.id,fleSelection:{grammarRevision:revision,rows}},71).items[0].flePage.encounter
      for (const row of rows) {
        assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
      }
    }
  }
})

test('Mobilité · distinguer une action prévue du passé récent et vérifier l’élision devant le verbe',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {bankOf}=get('enchante/bank')
  for(const unit of ['autoA2','a2-l02','locationAutoA2']) {
    const bank=situationBank(unit,2)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    const futur=bank.cases.filter(c=>c.hint.endsWith('Action prévue'))
    assert.equal(futur.length,unit==='locationAutoA2'?25:0)
    for(const c of bank.cases) {
      const [sujet,infinitif]=c.source.split(' • ')
      const recent=c.hint.endsWith('À l’instant')
      assert.ok(c.cue.includes(c.source) && c.cue.includes(c.hint),c.id)
      assert.ok(c.full.endsWith(infinitif+'.') && c.full.startsWith(sujet+' '),c.id)
      if(recent) {
        assert.match(c.answer,/^(viens|vient|venons|venez|viennent) (de|d’)$/)
        assert.equal(c.answer.endsWith('d’'),/^[aeioué]/.test(infinitif),c.id)
      } else assert.match(c.answer,/^(vais|vas|va|allons|allez|vont)$/)
      if(unit==='locationAutoA2') assert.equal(c.other.includes(' '),!recent,c.id)
      assert.ok(grammarTokens(c.full,c.id).filter(t=>t.category==='verbe').length>=2,c.id)
    }
    for (const id of [4,7,8,16]) {
      const task={unit,id,revision:2,draw:83,chapter:{exercises:[]},quantity:50,hints:false}
      const page=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      assert.ok(!render(Grammar,{...task,revision:1},false).includes('data-case='))
      for (const c of bank.cases) {
        const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes(c.hint.replace(/ (À l’instant|Action prévue)$/,'')),c.id)
        assert.ok(!panel.includes(c.full),c.id)
        assert.equal(panel.includes('fd-word-choices'),id===4)
        if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
        assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
        assert.ok(key.includes(c.reason),c.id)
      }
    }
    if(unit==='a2-l02') for(const revision of [1,2]) {
      const rows=[0,12,38]
      const cases=situationBank(unit,revision).cases
      const page=fleTypes.find(t=>t.topic==='fle-a2-l02' && t.page==='text')
      const draw=generateFle({exerciseType:page.id,fleSelection:{grammarRevision:revision,rows}},71).items[0].flePage.encounter
      for (const row of rows) {
        assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
      }
    }
  }
})

test('Logement · annoncer les démarches, interroger sur place et distinguer les décisions positives ou négatives',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {bankOf}=get('enchante/bank')
  for(const unit of ['a2-l03','visiteA2','demenagementA2']) {
    const bank=situationBank(unit,2)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    const negations=bank.cases.filter(c=>c.hint==='À éviter')
    assert.equal(negations.length,unit==='demenagementA2'?25:0)
    for(const c of bank.cases) {
      const [debut,infinitif]=c.source.split(' • ')
      assert.ok(c.cue.includes(c.source) && c.cue.includes(c.hint),c.id)
      assert.equal(c.full,debut+' '+c.answer+' '+infinitif+(unit==='visiteA2'?' ?':'.'))
      if(unit==='visiteA2') assert.match(debut,/^(Qui$|.*est-ce qu)/i)
      if(c.hint!=='À éviter') assert.match(c.answer,/^(vais|vas|va|allons|allez|vont)$/)
      if(unit==='demenagementA2') assert.equal(c.other.endsWith(' pas'),c.hint==='À faire')
      assert.ok(grammarTokens(c.full,c.id).filter(t=>t.category==='verbe').length>=2,c.id)
    }
    for (const id of [4,7,8,16]) {
      const task={unit,id,revision:2,draw:83,chapter:{exercises:[]},quantity:50,hints:false}
      const page=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      assert.ok(!render(Grammar,{...task,revision:1},false).includes('data-case='))
      for (const c of bank.cases) {
        const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes(c.hint),c.id)
        assert.ok(!panel.includes(c.full),c.id)
        assert.equal(panel.includes('fd-word-choices'),id===4)
        if(id===8) assert.ok(panel.includes('<b>'+(unit==='demenagementA2'?c.other:c.wrong)+'</b>'),c.id)
        if(id===16) assert.ok(!panel.includes(c.source),c.id)
        assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
        assert.ok(key.includes(c.reason),c.id)
      }
    }
    if(unit==='a2-l03') for(const revision of [1,2]) {
      const rows=[1,16,47]
      const cases=situationBank(unit,revision).cases
      const page=fleTypes.find(t=>t.topic==='fle-a2-l03' && t.page==='text')
      const draw=generateFle({exerciseType:page.id,fleSelection:{grammarRevision:revision,rows}},71).items[0].flePage.encounter
      for (const row of rows) {
        assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
      }
    }
  }
})

test('Reportages · partir de l’infinitif, vérifier les quatre accords avec être et garder les notes de terrain',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {bankOf}=get('enchante/bank')
  for(const unit of ['reportageA2','a2-l05']) {
    const bank=situationBank(unit,2)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    const genres=new Set()
    const irreguliers={venir:'venu',sortir:'sorti',devenir:'devenu',descendre:'descendu',revenir:'revenu',partir:'parti',
      naître:'né',intervenir:'intervenu',repartir:'reparti',apparaître:'apparu',parvenir:'parvenu'}
    for(const c of bank.cases) {
      const [sujet,infinitif,fin]=c.source.split(' • ')
      assert.ok(c.cue.includes(c.source) && c.hint===infinitif,c.id)
      const accord=c.reason.match(/est (masculin|féminin) (singulier|pluriel)/)
      genres.add(accord[0])
      const pluriel=accord[2]==='pluriel'
      const participe=(irreguliers[infinitif] || infinitif.replace(/er$/,'é'))+
        (accord[1]==='féminin'?'e':'')+(pluriel?'s':'')
      assert.equal(c.answer,participe,c.id)
      assert.equal(c.full,sujet+(pluriel?' sont ':' est ')+participe+' '+fin+'.',c.id)
      assert.ok(grammarTokens(c.full,c.id).filter(t=>t.category==='verbe').length>=2,c.id)
    }
    assert.equal(genres.size,4)
    for (const id of [4,7,8,16]) {
      const task={unit,id,revision:2,draw:83,chapter:{exercises:[]},quantity:50,hints:false}
      const page=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      assert.ok(!render(Grammar,{...task,revision:1},false).includes('data-case='))
      for (const c of bank.cases) {
        const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
        assert.ok(!panel.includes(c.full),c.id)
        assert.equal(panel.includes('fd-word-choices'),id===4)
        if(id===8) assert.ok([c.other,c.wrong].some(v=>panel.includes('<b>'+v+'</b>')),c.id)
        else assert.ok(panel.includes('('+c.hint+')'),c.id)
        assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
        assert.ok(key.includes(c.reason),c.id)
      }
    }
    if(unit==='a2-l05') for(const revision of [1,2]) {
      const rows=[3,15,48]
      const cases=situationBank(unit,revision).cases
      const page=fleTypes.find(t=>t.topic==='fle-a2-l05' && t.page==='text')
      const draw=generateFle({exerciseType:page.id,fleSelection:{grammarRevision:revision,rows}},71).items[0].flePage.encounter
      for (const row of rows) {
        assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
      }
    }
  }
})

test('Invitations · registre, inversion et possessifs correspondent à la personne interrogée',()=>{
  const {situationBank}=get('grammaire/banks')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {bankOf}=get('enchante/bank')
  for(const unit of ['piqueNiqueA2','a2-l06']) {
    const bank=situationBank(unit,2)
    assert.equal(bank.revision,2)
    assert.equal(bank.cases.length,50)
    const formes=new Set()
    for(const c of bank.cases) {
      const formel=c.hint.startsWith('vous')
      formes.add(c.answer)
      assert.ok(c.cue.includes(c.hint),c.id)
      assert.match(c.answer,formel?/^(Allez|Avez|Pouvez|Voulez|Pourriez|Préférez)-vous$/:/^Tu (vas|as|peux|veux|pourrais|préfères)$/)
      assert.match(c.source,formel?/^Tu /:/^[A-Z][a-zé]+-vous /)
      assert.doesNotMatch(formel?c.full:c.source,/ (?:ta |tes |ton |t’|te )/)
      assert.doesNotMatch(formel?c.source:c.full,/ (?:vous |votre |vos )/)
      assert.match(c.full,/ \?$/)
      const mots=grammarTokens(c.full,c.id)
      assert.equal(mots[formel?1:0].category,'pronom',c.id)
      assert.equal(mots[formel?0:1].category,'verbe',c.id)
    }
    assert.ok(formes.size>=10)
    for (const id of [4,7,8,16]) {
      const task={unit,id,revision:2,draw:83,chapter:{exercises:[]},quantity:50,hints:false}
      const page=render(Grammar,task,false)
      const key=render(Grammar,task,true)
      assert.ok(!render(Grammar,{...task,revision:1},false).includes('data-case='))
      for (const c of bank.cases) {
        const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(panel.includes(c.cue.split(' '+c.hint)[0]),c.id)
        assert.ok(!panel.includes(c.full),c.id)
        assert.equal(panel.includes('fd-word-choices'),id===4)
        if(id===8) assert.ok(panel.includes('<b>'+c.other+'</b>'),c.id)
        assert.ok(panel.includes(c.hint),c.id)
        assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
        assert.ok(key.includes(c.reason),c.id)
      }
    }
    if(unit==='a2-l06') for(const revision of [1,2]) {
      const rows=[0,12,34]
      const cases=situationBank(unit,revision).cases
      const page=fleTypes.find(t=>t.topic==='fle-a2-l06' && t.page==='text')
      const draw=generateFle({exerciseType:page.id,fleSelection:{grammarRevision:revision,rows}},71).items[0].flePage.encounter
      for (const row of rows) {
        assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
      }
    }
  }
})

function verifierAteliers(unit,checkpoint,panelCheck,bankCheck) {
  const {situationBank}=get('grammaire/banks')
  const bank=situationBank(unit,2)
  assert.equal(bank.revision,2)
  assert.equal(bank.cases.length,50)
  bankCheck(bank.cases)
  for(const id of [4,7,8,16]) {
    const task={unit,id,revision:2,draw:83,chapter:{exercises:[]},quantity:50,hints:false}
    const page=render(Grammar,task,false)
    const key=render(Grammar,task,true)
    assert.ok(!render(Grammar,{...task,revision:1},false).includes('data-case='))
    for (const c of bank.cases) {
      const panel=page.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
      assert.ok(!panel.includes(c.full),c.id)
      assert.equal(panel.includes('fd-word-choices'),id===4)
      assert.ok(key.includes('>'+(id===8?c.full:c.answer)+'</b>'),c.id)
      assert.ok(key.includes(c.reason),c.id)
      panelCheck(c,panel,id)
    }
  }
  if(unit.startsWith('a2-l')) for(const revision of [1,2]) {
    const {bankOf}=get('enchante/bank')
    const cases=situationBank(unit,revision).cases
    const page=fleTypes.find(t=>t.topic==='fle-'+unit && t.page==='text')
    const draw=generateFle({exerciseType:page.id,fleSelection:{grammarRevision:revision,rows:checkpoint}},71).items[0].flePage.encounter
    for(const row of checkpoint) assert.deepEqual(bankOf(draw).questionRow(draw,row).slice(0,2),[cases[row].prompt,cases[row].answer])
  }
}

test('Organisation · répartir la préparation de la fête et la réservation de la salle au futur simple',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['preparatifsA2','a2-l08']) verifierAteliers(unit,[5,27,41],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    assert.ok(panel.includes('<b>'+(id===8?c.wrong:c.hint)+'</b>'),c.id)
  },cases=>{
    const accords=new Set()
    for(const c of cases) {
      const [sujet,action]=c.source.split(' • ')
      const p=/^(Les |Mes |Tous )/.test(sujet)?'ont':({Je:'ai',Tu:'as',Nous:'ons',Vous:'ez'})[sujet] || 'a'
      accords.add(p)
      assert.ok(c.answer.endsWith('r'+p),c.id)
      assert.ok(c.reason.includes('« '+p+' »') && action.startsWith(c.hint+' '),c.id)
      assert.ok(c.full.endsWith(c.answer+action.slice(c.hint.length)+'.'),c.id)
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe' && t.text===c.answer),c.id)
    }
    assert.equal(accords.size,6)
  })
})

test('Relatives · deux faits reliés, fonction du nom et élision dans le corrigé',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['venteLivresA2','a2-l09']) verifierAteliers(unit,[4,22,46],(c,panel,id)=>{
    assert.ok(panel.includes(c.source),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span> '+c.gap.split('…')[1].trimStart()),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      const nom=c.change.match(/« (.+) »/)[1]
      const [premiere,seconde]=c.source.split('. ')
      assert.ok(premiere.endsWith(nom),c.id)
      assert.ok(seconde.toLowerCase().includes(nom),c.id)
      const acteur=seconde.toLowerCase().startsWith(nom+' ')
      assert.equal(c.answer,acteur?'qui':/^[aeiou]/i.test(seconde)?'qu’':'que',c.id)
      assert.equal(c.full.includes('qu’ '),false,c.id)
      formes.add(c.answer)
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='pronom' && t.text===c.answer),c.id)
    }
    assert.equal(formes.size,3)
  })
})

test('Collecte · mettre se renseigner au passé composé, y compris avec vous au singulier et au pluriel',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['collecteA2','a2-l10']) verifierAteliers(unit,[0,21,49],(c,panel,id)=>{
    assert.ok(panel.includes(c.gap.split('. ')[0]),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      assert.equal(c.full.endsWith(' ?'),unit==='a2-l10',c.id)
      assert.ok(/Est-ce qu(?:e |’)/.test(c.full)=== (unit==='a2-l10'),c.id)
      assert.ok(c.source.includes(c.other),c.id)
      assert.equal(c.source.replace(c.other+' sur ',c.answer+' sur '),c.full,c.id)
      assert.match(c.answer,/^(me suis|t’es|s’est|se sont|nous sommes|vous êtes) renseignée?s?$/u,c.id)
      assert.notEqual(c.answer,c.wrong)
      if(c.answer.startsWith('vous êtes ')) formes.add(c.answer)
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe' && t.text.startsWith('renseign')),c.id)
    }
    assert.equal(formes.size,4)
  })
})

test('Restaurant · les quatre repères de temps correspondent aux heures affichées à midi',()=>{
  for(const unit of ['menuVegetarienA2','a2-l11']) verifierAteliers(unit,[2,12,34],(c,panel,id)=>{
    const [,note,heures]=c.cue.split('. ')
    assert.ok(panel.includes(note) && panel.includes(heures),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      const [,note,heures]=c.cue.split('. ')
      assert.ok(note && heures && c.cue.startsWith('Il est midi.'),c.id)
      const [debut,fin]=[...heures.matchAll(/(\d+):(\d+)/g)].map(([,h,m])=>Number(h)*60+Number(m))
      const duree=fin ? fin-debut : Math.abs(720-debut)
      assert.equal(c.answer,fin?'pendant':heures.startsWith('Début')?'depuis':debut>720?'dans':'il y a',c.id)
      const intervalle=duree===60?'une heure':duree===1?'une minute':duree+' minutes'
      assert.ok(c.full.endsWith(c.answer+' '+intervalle+'.'),c.id)
      formes.add(c.answer)
    }
    assert.equal(formes.size,4)
  })
})

test('Arts · répondre avec un pronom devant le verbe ou son infinitif et illustrer chaque outil',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const lexique=get('dossier/banques.json')
  const fs=require('node:fs')
  for(const unit of ['poterieA2','a2-l12']) {
    const images=new Set()
    verifierAteliers(unit,[6,20,43],(c,panel,id)=>{
      assert.ok(panel.includes(c.cue),c.id)
      const src=panel.match(/<img src="([^"]+)"/)?.[1]
      assert.ok(src && lexique[unit].some(m=>m.image===src),c.id)
      assert.ok(fs.existsSync(root+'/public'+src),c.id)
      images.add(src)
      if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    },cases=>{
      const formes=new Set()
      for(const c of cases) {
        assert.ok(c.source.includes(c.hint) && c.cue.endsWith('?'),c.id)
        assert.equal(c.gap.split('…')[1].startsWith(' '),c.answer!=='l’',c.id)
        const tokens=grammarTokens(c.full,c.id)
        assert.ok(tokens.some((t,i)=>t.category==='pronom' && t.text===c.answer && tokens[i+1]?.category==='verbe'),c.id)
        formes.add(c.answer)
      }
      assert.equal(formes.size,4)
    })
    assert.equal(images.size,15,unit)
  }
})

test('Destinataires · le pronom dépend de la personne et non du nombre d’objets',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['saladeA2','a2-l13']) verifierAteliers(unit,[2,14,46],(c,panel,id)=>{
    assert.ok(panel.includes(c.source),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      assert.equal(c.answer,/^(aux |à (mes|ses|leurs|vos|nos) )/.test(c.hint)?'leur':'lui',c.id)
      assert.ok(c.source.endsWith(c.hint+'.') && !c.full.includes(c.hint),c.id)
      assert.ok(c.change.includes(c.hint),c.id)
      formes.add(c.answer)
      const mots=grammarTokens(c.full,c.id)
      assert.ok(mots.some((m,i)=>m.category==='pronom' && m.text===c.answer && mots[i+1]?.category==='verbe'),c.id)
    }
    assert.equal(formes.size,2)
    assert.ok(cases.some(c=>c.answer==='lui' && / (mes|les|deux|trois) /.test(c.full)),unit)
    assert.ok(cases.some(c=>c.answer==='leur' && / (le|la|une|un) /.test(c.full)),unit)
  })
})

test('Vacances · au présent après si, au futur dans la conséquence, y compris après élision',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['sentierA2','a2-l14']) verifierAteliers(unit,[1,27,48],(c,panel,id)=>{
    assert.ok(panel.includes(c.gap.split(', ')[0]),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.other+'</b>'),c.id)
    else assert.ok(panel.includes('('+c.hint+')'),c.id)
  },cases=>{
    for(const c of cases) {
      assert.match(c.full,/^(S’il |Si )/,c.id)
      assert.doesNotMatch(c.full,/^Si il|, je [aéiou]/,c.id)
      const suite=c.gap.split(', ')[1]
      const sujet=suite.split('…')[0].trim()
      const fin=/^(ils |elles |les |mes )/.test(suite)?'ont':({je:'ai','j’':'ai',tu:'as',nous:'ons',vous:'ez'})[sujet] || 'a'
      assert.ok(c.answer.endsWith('r'+fin),c.id)
      assert.equal(c.wrong,c.hint)
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe' && t.text===c.answer),c.id)
    }
    assert.ok(cases.some(c=>c.full.startsWith('S’il ')))
    assert.ok(cases.some(c=>c.full.includes(', j’')))
  })
})

test('Consultations · après il faut que, chaque patient et membre du personnel garde sa personne',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['gardeA2','a2-l15']) verifierAteliers(unit,[3,25,47],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    assert.ok(panel.includes('<b>'+(id===8?c.other:c.hint)+'</b>'),c.id)
  },cases=>{
    const sujets=new Set()
    for(const c of cases) {
      const [sujet,action]=c.source.split(' • ')
      sujets.add(sujet)
      assert.equal(c.full.startsWith('Il faut qu’'),/^(il|elle)/.test(sujet),c.id)
      assert.ok(action.startsWith(c.hint+' '),c.id)
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe' && t.text===c.answer),c.id)
      if(sujet==='nous') assert.ok(c.answer.endsWith('ions'),c.id)
      if(sujet==='vous') assert.ok(c.answer.endsWith('iez'),c.id)
      if(sujet==='ils'||sujet==='elles') assert.ok(c.answer.endsWith('ent'),c.id)
    }
    assert.equal(sujets.size,8)
  })
})

test('Sport · distinguer le présent à gauche et les anciennes habitudes à droite',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['parcoursSanteA2','a2-l16']) verifierAteliers(unit,[2,27,45],(c,panel,id)=>{
    const note=c.cue.split(' '+c.source)[0]
    assert.ok(panel.includes(note+'</td>'),c.id)
    assert.ok(panel.includes('<b>'+(id===8?c.other:c.hint)+'</b>'),c.id)
  },cases=>{
    const reponses=new Set()
    for(const c of cases) {
      const [avant,sujet,action]=c.source.split(' • ')
      assert.equal(avant,'Avant')
      const fin=({je:'ais',tu:'ais',nous:'ions',vous:'iez'})[sujet] || (/^(les |ils$|elles$)/.test(sujet)?'aient':'ait')
      assert.ok(c.answer.endsWith(fin),c.id)
      assert.ok(c.full.startsWith('Avant, ') && action.startsWith(c.hint+' '),c.id)
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe' && t.text===c.answer),c.id)
      reponses.add(fin)
    }
    assert.equal(reponses.size,5)
  })
})

test('Repas · la ponctuation du corrigé ne révèle pas le choix entre but et conséquence',()=>{
  for(const unit of ['coursesA2','a2-l17']) verifierAteliers(unit,[6,26,44],(c,panel,id)=>{
    const [gauche,droite]=c.gap.split('…')
    const debut=gauche.replace(/,? $/,'')
    assert.ok(panel.includes(debut+' · '+droite.trim()),c.id)
    assert.ok(!panel.includes(debut+','),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    for(const c of cases) {
      const but=c.hint==='But'
      assert.equal(c.answer,but?'pour':'donc',c.id)
      assert.equal(c.full.includes(', donc '),!but,c.id)
      assert.ok(c.source.includes(c.hint+' • '),c.id)
    }
    assert.equal(cases.filter(c=>c.answer==='donc').length,25)
  })
})

test('Calme · relier les verbes selon la construction et vérifier l’élision',()=>{
  for(const unit of ['pauseA2','a2-l19']) verifierAteliers(unit,[1,14,22],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span> '+c.gap.split('…')[1].trimStart()),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      const [debut,fin]=c.source.split(' • ')
      assert.ok(c.full.startsWith(debut+' '+c.answer),c.id)
      if(c.answer!=='à') assert.equal(c.answer==='d’',/^[aeiouhé]/.test(fin),c.id)
      assert.ok(!c.full.includes('d’ '),c.id)
      formes.add(c.answer)
    }
    assert.equal(formes.size,3)
  })
})

test('Stages · rectifier les affirmations au fournil et à l’entretien avec pas, plus ou jamais',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['boulangerieA2','a2-l21']) verifierAteliers(unit,[1,3,26],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    assert.ok(panel.includes(id===4 || id===7?c.source:c.hint),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      assert.equal(c.answer,c.source.includes(' encore ')?'plus':c.source.includes(' parfois ')?'jamais':'pas',c.id)
      assert.match(c.full,/ (ne [^aeioué]|n’[aeioué])\p{L}* (pas|plus|jamais) /u)
      assert.ok(!/^Je [aeioué]/.test(c.source) && !c.full.includes('J’n’'),c.id)
      assert.equal(grammarTokens(c.full,c.id).filter(t=>t.category==='negation').length,2)
      formes.add(c.answer)
    }
    assert.equal(formes.size,3)
  })
})

test('Recherche d’emploi · introduire une cause nominale ou verbale, avec contraction et élision',()=>{
  for(const unit of ['candidatureA2','a2-l22']) verifierAteliers(unit,[5,12,25],(c,panel,id)=>{
    assert.ok(panel.includes('Motif · '+c.source.split(' • ')[1]),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span> '+c.gap.split('…')[1].trimStart()),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      const [fait,motif]=c.source.split(' • ')
      const nom=c.hint==='Avec un groupe nominal'
      const debut=nom?'à cause de ':'parce que '
      const explication=(debut+motif).replace(/^à cause de le /,'à cause du ').replace(/^à cause de les /,'à cause des ')
        .replace(/^(à cause d|parce qu)e (?=[aeioué])/,'$1’')
      assert.equal(c.full,fait+' '+explication+'.',c.id)
      formes.add(c.answer)
    }
    assert.equal(formes.size,6)
  })
})

test('Atelier et paie · identifier le repère temporel à partir du déroulement réel des opérations',()=>{
  for(const unit of ['creationA2','a2-l23']) verifierAteliers(unit,[7,12,35],(c,panel,id)=>{
    assert.ok(panel.includes(c.source),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>, '+c.full.split(', ')[1]),c.id)
  },cases=>{
    const distribution=[0,0,0]
    for(const c of cases) {
      const ordre=c.source.toLowerCase().split(' → ')
      assert.equal(new Set(ordre).size,3,c.id)
      const [repere,action]=c.full.slice(0,-1).split(', ')
      const position=ordre.indexOf(action)
      assert.equal(repere,['D’abord','Ensuite','Enfin'][position],c.id)
      distribution[position]++
    }
    assert.ok(distribution.every(n=>n>=14),unit)
  })
})

test('Dépôt et horaires · respecter la ponctuation d’une opposition en une ou deux phrases',()=>{
  for(const unit of ['depotA2','a2-l24']) verifierAteliers(unit,[6,17,40],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>'+c.gap.split('…')[1]),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases) {
      const [debut,suite]=c.source.split(' • ')
      const deux=c.hint==='Deux phrases'
      assert.equal(c.answer,deux?'En revanche':'mais',c.id)
      assert.equal(c.full,debut+(deux?'. En revanche, ':', mais ')+suite+'.',c.id)
      assert.equal((c.full.match(/\./g)||[]).length,deux?2:1,c.id)
      formes.add(c.answer)
    }
    assert.equal(formes.size,2)
  })
})

test('Y et en · identifier le groupe à remplacer et garder le reste de la phrase dans les quatre ateliers',()=>{
  for(const unit of ['salsaA2','a2-l07','orientationA2','a2-l20']) verifierAteliers(unit,[0,19,45],(c,panel,id)=>{
    const groupe=c.change.split('« ')[1].split(' »')[0]
    assert.ok(panel.includes('<u>'+groupe+'</u>'),c.id)
    assert.ok(panel.replace(/<\/?u>/g,'').includes(c.source),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>'+c.gap.split('…')[1]),c.id)
  },cases=>{
    for(const c of cases){
      const groupe=c.change.split('« ')[1].split(' »')[0]
      assert.equal(c.source.split(groupe).length,2,c.id)
      assert.ok(!c.full.includes(groupe),c.id)
    }
  })
})

test('Immeuble · adapter les consignes aux personnes et préserver le sens des interdictions',()=>{
  for(const unit of ['animaux','voisinage']) verifierAteliers(unit,[0,19,45],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split('. ')[0]+'.'),c.id)
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>'+c.gap.slice(1)),c.id)
  },cases=>{
    const phrases=cases.map(c=>c.full)
    if(unit==='animaux'){
      for(const phrase of ['Pèse le chaton !','Achète des graines !','Enlève la boue des sabots !','Protégez les pattes du chien !']) {
        assert.ok(phrases.includes(phrase),phrase)
      }
      assert.equal(cases.filter(c=>c.hint.startsWith('Tu • ')).length,25)
      return
    }
    for(const phrase of ['Ne jetez pas de verre ici !','Ne collez pas d’affiches sur la vitre !','N’ouvrez pas la porte du local !']) {
      assert.ok(phrases.includes(phrase),phrase)
    }
    for(const c of cases){
      assert.match(c.answer,/^(Ne [^aeioué]|N’[aeioué])\p{L}* pas$/u,c.id)
      assert.doesNotMatch(c.full,/pas (du|des|un|une) /,c.id)
    }
  })
})

test('Immeuble, classe et trajet à pied · identifier le public et former l’impératif sans le pronom',()=>{
  for(const unit of ['a1-l06','vieClasse','itineraire']) verifierAteliers(unit,[3,17,38],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split('. ')[0]+'.'),c.id)
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>'+c.gap.slice(1)),c.id)
  },cases=>{
    const personnes=new Set()
    for(const c of cases){
      const [qui,infinitif]=c.hint.split(' • ')
      personnes.add(qui)
      assert.ok(c.full.startsWith(c.answer+' '),c.id)
      assert.equal(c.full.replace(c.answer,c.wrong),c.source,c.id)
      assert.equal(c.other.toLowerCase(),infinitif,c.id)
      if(qui==='Vous') assert.match(c.answer,/(ez|tes)$/,c.id)
      else assert.equal(qui,'Tu')
    }
    assert.equal(personnes.size,unit==='itineraire'?2:1)
  })
})

test('Dépannage · accorder pouvoir, venir et prendre avec les sujets des trois parcours',()=>{
  const verbes={
    'a1-l05':['peux','peux','peut','pouvons','pouvez','peuvent'],
    reparateurs:['viens','viens','vient','venons','venez','viennent'],
    pannes:['prends','prends','prend','prenons','prenez','prennent'],
  }
  for(const [unit,formes] of Object.entries(verbes)) verifierAteliers(unit,[0,1,37],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>'+c.gap.split('…')[1]),c.id)
  },cases=>{
    for(const c of cases){
      const [sujet,geste]=c.source.split(' • ')
      const i=({Je:0,Tu:1,Nous:3,Vous:4})[sujet] ?? (/^(Les |Mes |Ils|Elles)/.test(sujet)?5:2)
      assert.equal(c.answer,formes[i],c.id)
      assert.equal(c.full,sujet+' '+c.answer+geste.slice(c.hint.length)+'.',c.id)
      if(unit==='a1-l05') assert.match(geste,/^pouvoir (l[ae] )?\p{L}+(er|re|ir)( |$)/u,c.id)
    }
    assert.equal(new Set(cases.map(c=>c.answer)).size,5)
  })
})

test('Logement · introduire et reprendre un nom avec une illustration liée à la visite ou au courrier',()=>{
  for(const unit of ['logements','a1-l04','adresse']) verifierAteliers(unit,[0,13,30],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    const image=panel.match(/<img src="([^"]+)"/)?.[1]
    assert.ok(image && require('node:fs').existsSync(root+'/public'+image),c.id+' '+c.full)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span> '+c.gap.split('…')[1].trimStart()),c.id)
  },cases=>{
    const articles=new Set()
    for(const c of cases) {
      const [debut,nom]=c.source.split(' • ')
      assert.equal(c.full,debut+' '+c.answer+(c.answer==='l’'?'':' ')+nom+'.',c.id)
      if(unit!=='logements'){
        assert.ok(c.cue.split(' '+c.source)[0].toLowerCase().includes(nom.split(' ')[0]),c.id)
        if(c.answer!=='les')assert.equal(c.answer==='l’',/^[eéaiou]/.test(nom),c.id)
      }
      articles.add(c.answer)
    }
    assert.equal(articles.size,unit==='logements'?3:4)
  })
})

test('Bureau · faire une demande de matériel et annoncer un projet dans l’entreprise',()=>{
  for(const unit of ['outilsBureau','entreprise']) verifierAteliers(unit,[3,19,26],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>'+c.gap.split('…')[1]),c.id)
  },cases=>{
    const formes=new Set()
    for(const c of cases){
      const [debut,fin]=c.source.replace('« ','').replace(' » • besoin',' besoin').split(' • ')
      assert.equal(c.full,debut+' '+c.answer+' '+fin+'.',c.id)
      if(unit==='entreprise'){
        const aller=({Je:'vais',Tu:'vas',Nous:'allons',Vous:'allez'})[debut] ?? (/^(Les |Mes |Ils|Elles)/.test(debut)?'vont':'va')
        assert.equal(c.answer,aller,c.id)
        assert.match(fin,/^\p{L}+(er|re|ir) /u,c.id)
      }else{
        assert.match(debut,/ besoin$/,c.id)
        if(c.answer==='de') assert.match(fin,/^\p{L}+s |^\p{L}+s$|^papier /u,c.id)
      }
      formes.add(c.answer)
    }
    assert.equal(formes.size,unit==='entreprise'?6:3)
  })
})

test('Portrait au travail et conseil dans l’immeuble · accorder la qualité avec la personne',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['a1-l09','qualites']) verifierAteliers(unit,[12,19,25],(c,panel,id)=>{
    assert.ok(panel.includes(c.cue.split(' '+c.source)[0]),c.id)
    assert.ok(panel.includes('<b>'+c.hint+'</b>'),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    else assert.ok(panel.includes('</span>'+c.gap.split('…')[1]),c.id)
  },cases=>{
    const mots=new Set()
    for(const c of cases){
      const [sujet,qualite]=c.source.split(' • ')
      const [verbe,accord]=c.answer.split(' ')
      const t=grammarTokens(c.full,c.id)
      const pos=t.findIndex(word=>word.category==='verbe' && word.text===verbe)
      assert.ok(pos>=0,c.id)
      assert.deepEqual(t[pos+1],{text:accord,category:'adjectif'},c.id)
      mots.add(accord)
      if(unit==='qualites') {
        assert.equal(verbe,'Sois')
        assert.ok(c.hint.startsWith('Conseil '+sujet+' • '))
        assert.equal(c.reason.startsWith('Féminin'),/ (voisine|fille|amie|sœur)$/.test(sujet),c.id)
      } else {
        assert.equal(verbe,/^(Les |Mes |Léa et |Sara et )/.test(sujet)?'sont':'est',c.id)
        assert.ok(qualite.startsWith(c.hint+' ') && c.full.startsWith(sujet+' '),c.id)
        if(verbe==='sont')assert.match(accord,/[sx]$/)
      }
    }
    assert.ok(mots.size>=12,unit)
  })
})

test('École · retrouver une question à partir du renseignement donné',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const concepts={
    'a1-l07':['Quand','Quel jour','À quelle heure','Combien de temps'],
    campus:['Où','Comment','À quel étage','Dans quelle salle'],
    inscription:['Où','Quand','Comment','Combien','À quelle heure','Qui'],
  }
  for(const [unit,attendus] of Object.entries(concepts)) verifierAteliers(unit,[1,17,39],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint.split(' • ')[1]),c.id)
    assert.ok(panel.includes(c.gap.slice(1)),c.id)
    if(id===8) assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    assert.deepEqual(new Set(cases.map(c=>c.answer)),new Set(attendus))
    for(const c of cases){
      const reponse=c.hint.split(' • ')[1]
      assert.equal(c.source,c.gap+' → '+reponse)
      assert.ok(c.cue.includes(reponse))
      assert.ok(c.full.endsWith(' ?'))
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
      if(c.answer==='Combien')assert.match(reponse,/francs?\./)
      if(c.answer==='À quelle heure')assert.match(reponse,/heures?|midi/)
      if(c.answer==='Quel jour')assert.match(reponse,/lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche/i)
      if(c.answer==='Dans quelle salle')assert.match(reponse,/salle/)
      if(c.answer==='À quel étage')assert.match(reponse,/premier|ième|dernier/)
    }
  })
})

test('Matériel et devoirs · la carte et la réplique déterminent le mot interrogatif',()=>{
  const {existsSync}=require('node:fs')
  const lexique=get('dossier/banques.json')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['materiel','devoirs']) verifierAteliers(unit,[0,12,42],(c,panel,id)=>{
    const [mot,reponse]=c.hint.split(' • ')
    const image=lexique[unit].find(v=>v.word===mot).image
    assert.ok(existsSync(root+'/public'+image),image)
    assert.ok(panel.includes(image) && panel.includes(reponse),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    assert.deepEqual(new Set(cases.map(c=>c.hint.split(' • ')[0])),new Set(lexique[unit].map(v=>v.word)))
    assert.ok(new Set(cases.map(c=>c.answer)).size>=6)
    for(const c of cases){
      const reponse=c.hint.split(' • ')[1]
      assert.equal(c.source,c.gap+' → '+reponse)
      assert.ok(c.cue.includes(reponse))
      assert.ok(c.full.endsWith(' ?'))
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
      if(c.answer==='Pour quand')assert.match(reponse,/^Pour /)
      if(c.answer==='Avec quoi')assert.match(reponse,/^Avec /)
      if(c.answer==='Combien d’')assert.match(c.full,/^Combien d’[aeiou]/u)
      if(c.answer==='Combien de temps')assert.match(reponse,/heure|minutes/)
    }
  })
})

test('Programme et repas · ranger les trois heures, puis retrouver la bonne personne à table',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['tempsJournee','troisRepas']) verifierAteliers(unit,[4,14,44],(c,panel,id)=>{
    for(const indication of c.hint.split(/ → | • /))assert.ok(panel.includes(indication),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    const agenda=unit==='tempsJournee'
    assert.equal(new Set(cases.map(c=>c.answer)).size,agenda?4:12)
    for(const c of cases){
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
      if(agenda){
        const [programme,heure]=c.hint.split(' → ')
        const heures=programme.split(' · ').map(h=>parseInt(h)).sort((a,b)=>a-b)
        assert.equal(new Set(heures).size,3)
        const rang=heures.indexOf(parseInt(heure))
        assert.ok([['D’abord'],['Puis','Ensuite'],['Enfin']][rang].includes(c.answer))
        assert.equal([c.answer,c.wrong,c.other].filter(m=>['Puis','Ensuite'].includes(m)).length,1)
        assert.equal(c.full.slice(c.answer.length+1),c.source[0].toLowerCase()+c.source.slice(1))
      }else{
        const [repas,heure,infinitif]=c.hint.split(' • ')
        const h=parseInt(heure)
        assert.ok((h<10?['petit déjeuner','déjeuner']:h<16?['dîner']:['souper']).includes(repas),c.id)
        const sujet=c.gap.split(' …')[0]
        const pronoms={Je:'me',Tu:'te',Nous:'nous',Vous:'vous'}
        const pronom=pronoms[sujet] ?? (sujet.endsWith('et moi')?'nous':sujet.endsWith('et toi')?'vous':'se')
        assert.ok(c.answer.startsWith(pronom+' '),c.id)
        assert.equal(c.full,c.source.replace('('+infinitif+')',c.answer))
        assert.equal(c.answer.endsWith('ent'),/^(Les |Nos |Tes |Elles$)/.test(sujet))
      }
    }
  })
})

test('Rituels, toilette et semaine · garder la personne, l’apostrophe et la fréquence demandées',()=>{
  const {existsSync}=require('node:fs')
  const lexique=get('dossier/banques.json')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['rituels','a1-l08','quotidien']) verifierAteliers(unit,[0,12,42],(c,panel,id)=>{
    const [mot,indice]=c.hint.split(' • ')
    const image=lexique[unit].find(v=>v.word===mot).image
    assert.ok(existsSync(root+'/public'+image),image)
    assert.ok(panel.includes(image) && (!indice || panel.includes(indice)),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    assert.deepEqual(new Set(cases.map(c=>c.hint.split(' • ')[0])),new Set(lexique[unit].map(v=>v.word)))
    for(const c of cases){
      const [sujet,fin]=c.gap.split('…')
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
      if(unit==='quotidien'){
        const indice=c.hint.split(' • ')[1]
        const frequence=c.answer.split(' ').at(-1)
        assert.equal(frequence==='jamais',indice.startsWith('aucun'),c.id)
        assert.equal(frequence==='souvent',indice.startsWith('presque'),c.id)
        assert.equal(frequence==='parfois',/^(quelques|une fois|de temps)/.test(indice),c.id)
        if(frequence==='jamais')assert.match(c.answer,/^n(e |’)[^ ]+ jamais$/)
      }else{
        const pronom=({je:'me',tu:'te',nous:'nous',vous:'vous'})[sujet.split(', ').at(-1).trim().toLowerCase()] ?? 'se'
        if(unit==='rituels'){
          assert.ok(c.answer.startsWith(pronom+' '),c.id)
          assert.equal(c.full,c.source.replace('('+c.hint.split(' • ')[1]+')',c.answer))
        }else{
          const court=/^[aeiouéh]/.test(fin)
          assert.equal(c.answer,court?pronom[0]+'’':pronom,c.id)
          assert.equal(c.wrong,court?pronom:pronom[0]+'’',c.id)
          assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='pronom' && t.text===c.answer),c.id)
        }
      }
    }
  })
})

test('Invitations et buffet · refuser en expliquant sa réponse, conjuguer le verbe des préparatifs',()=>{
  const {existsSync}=require('node:fs')
  const lexique=get('dossier/banques.json')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['buffet','a1-l03']) verifierAteliers(unit,[0,12,42],(c,panel,id)=>{
    const [mot,indice]=c.hint.split(' • ')
    const image=lexique[unit].find(v=>v.word===mot).image
    assert.ok(existsSync(root+'/public'+image),image)
    assert.ok(panel.includes(image) && panel.includes(indice),c.id)
    if(unit==='a1-l03')assert.ok(panel.includes(c.cue.slice(indice.length+1)),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    assert.deepEqual(new Set(cases.map(c=>c.hint.split(' • ')[0])),new Set(lexique[unit].map(v=>v.word)))
    if(unit==='buffet')assert.equal(new Set(cases.map(c=>c.answer)).size,10)
    for(const c of cases){
      const tokens=grammarTokens(c.full,c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      if(unit==='buffet'){
        const [sujet,fin]=c.gap.split('…')
        const racine=c.hint.endsWith('apporter')?'apport':'partag'
        const personne=sujet.trim()
        const finVerbe=personne==='Tu'?'es':personne==='Nous'||personne.endsWith(' et moi')?
          racine==='partag'?'eons':'ons':personne==='Vous'||personne.endsWith(' et toi')?'ez':
            /^(Les |Mes |Elles|.* et )/.test(personne)?'ent':'e'
        assert.equal(c.answer,racine+finVerbe,c.id)
        assert.equal(sujet.startsWith('J’'),c.source.startsWith('Je (apporter)'))
        assert.equal(c.full,sujet+c.answer+fin)
      }else{
        const verbe=c.answer.replace(/^n(e |’)/,'').slice(0,-4)
        assert.equal(c.answer.startsWith('n’'),/^[aeioué]/.test(verbe))
        assert.equal(c.full.replace(c.answer,verbe).replace(/^Je ([aeioué])/,'J’$1'),c.source,c.id)
        assert.equal(tokens.filter(t=>t.category==='negation').length,2,c.id)
      }
    }
  })
})

test('Description du lieu · conserver les anciennes fiches avec les pronoms de lieu',()=>{
  const {positions}=get('vocabulaire/description')
  const {existsSync}=require('node:fs')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  verifierAteliers('descriptionLieu',[2,23,47],(c,panel,id)=>{
    const [repere,question]=c.hint.split(' • ')
    const image=positions.find(v=>v.word===repere).image
    assert.ok(existsSync(root+'/public'+image),image)
    assert.ok(panel.includes(image) && panel.includes(question),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    assert.deepEqual(new Set(cases.map(c=>c.hint.split(' • ')[0])),new Set(positions.map(v=>v.word)))
    assert.deepEqual(new Set(cases.map(c=>c.answer)),new Set(['C’est','Ce sont','Il y a','Il est','Elle est','Ils sont','Elles sont']))
    for(const c of cases){
      const [repere,question]=c.hint.split(' • ')
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
      assert.ok((question+' '+c.full).includes(repere.replace(/ de$/,'')),c.id)
      if(question.startsWith('Où ')){
        assert.ok(c.answer.endsWith(/^Où (sont|se trouvent)/.test(question)?' sont':' est'),c.id)
        assert.match(c.answer,/^(Il|Elle)s? /)
      }else if(/^Que |^Qu’est-ce que/.test(question))assert.equal(c.answer,'Il y a')
      else assert.ok(['C’est','Ce sont'].includes(c.answer))
    }
  })
})

test('Parties du corps · indiquer le nombre de parties et garder bras ou index au pluriel',()=>{
  const {existsSync}=require('node:fs')
  const lexique=get('dossier/banques.json').monCorps
  const {grammarTokens}=get('entrainement/grammar-tokens')
  verifierAteliers('monCorps',[3,21,43],(c,panel,id)=>{
    const [nom,nombre]=c.hint.split(' • ')
    const image=lexique.find(v=>v.word.replace(/^(le |la |l’)/,'')===nom).image
    assert.ok(existsSync(root+'/public'+image),image)
    assert.ok(panel.includes(image) && panel.includes('<b>'+nombre+'</b>'),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,22)
    for(const c of cases){
      const [nom,nombre]=c.hint.split(' • ')
      const carte=lexique.find(v=>v.word.replace(/^(le |la |l’)/,'')===nom).word
      const plusieurs=!['un','une'].includes(nombre)
      assert.equal(c.answer,plusieurs?'les '+nom+(['index','bras'].includes(nom)?'':'s'):carte,c.id)
      assert.equal(c.wrong.startsWith('les '),!plusieurs,c.id)
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
    }
  })
})

test('Cabinet · situer une douleur, décrire un état et demander un autre rendez-vous',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['a1-l13','symptomes','consultation']) verifierAteliers(unit,[1,14,49],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,({'a1-l13':4,symptomes:12,consultation:7})[unit])
    for(const c of cases){
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
      if(unit==='a1-l13'){
        const article=c.hint.match(/^(les? |la |l’)/)[0]
        assert.equal(c.answer,({'le ':'au','la ':'à la','l’':'à l’','les ':'aux'})[article],c.id)
        assert.ok(c.full.includes('mal '+c.answer+(article==='l’'?'':' ')+c.hint.slice(article.length)),c.id)
      }else if(unit==='symptomes'){
        const avoir=['ai','as','a','avons','avez','ont']
        const etre=['suis','es','est','sommes','êtes','sont']
        assert.equal(avoir.includes(c.answer),c.hint==='Symptôme ou sensation',c.id)
        assert.equal(avoir.indexOf(c.answer),etre.indexOf(c.wrong),c.id)
        assert.equal(etre.indexOf(c.answer),avoir.indexOf(c.wrong),c.id)
        assert.equal(c.full.startsWith('J’'),c.answer==='ai',c.id)
      }else{
        assert.ok(c.full.endsWith(' ?') && c.cue.startsWith(c.hint))
        if(c.answer==='Avec qui')assert.ok(c.hint.startsWith('Avec '))
        if(c.answer==='À quelle heure')assert.ok(c.hint.startsWith('À '))
        if(c.answer==='Pouvez-vous')assert.match(c.full,/^Pouvez-vous (me |m’)?\p{L}+er /u)
        if(c.answer==='Est-ce que')assert.match(c.hint,/^(Oui|Non),/)
      }
    }
  })
})

test('Pharmacie · distinguer une affiche et une demande, identifier la boîte et comparer les quantités',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const produits=require('../src/fle/dossier/banques.json').medicaments
  for(const unit of ['a1-l14','medicaments','soins']) verifierAteliers(unit,[3,17,42],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    if(unit==='a1-l14')assert.ok(panel.includes(c.source),c.id)
    if(unit==='medicaments')assert.ok(panel.includes(produits.find(v=>v.word===c.hint).image),c.id)
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,({'a1-l14':6,medicaments:4,soins:2})[unit])
    if(unit==='medicaments') assert.deepEqual(new Set(cases.map(c=>c.hint)),new Set(produits.map(v=>v.word)))
    for(const c of cases){
      assert.ok(grammarTokens(c.full,c.id).some(t=>t.category==='verbe'),c.id)
      if(unit==='a1-l14'){
        const affiche=c.answer==='Il faut'
        assert.equal(affiche,c.hint.startsWith('Affiche'),c.id)
        const personnel=affiche?c.source:c.full
        const general=affiche?c.full:c.source
        const verbe=({Nous:'devons',Vous:'devez',Je:'dois',Tu:'dois',Les:'doivent',Mes:'doivent'})[personnel.split(' ')[0]]||'doit'
        assert.ok(general.startsWith('Il faut ') && personnel.endsWith(' '+verbe+general.slice(7)),c.id)
      }else if(unit==='medicaments'){
        const feminin=/^(la |les )/.test(c.hint)
        const pluriel=c.gap.split(' ')[1].endsWith('s')
        assert.equal(c.answer,(feminin?'Quelle':'Quel')+(pluriel?'s':''),c.id)
        assert.ok(c.full.endsWith(' ?'),c.id)
      }else{
        const [attendu,vu]=c.hint.match(/\d+/g).map(Number)
        assert.notEqual(attendu-vu,vu,c.id)
        const quantite=({un:1,une:1,deux:2,trois:3,quatre:4,cinq:5})[c.gap.split(' ')[1]]
        assert.equal(quantite,c.answer==='Il y a'?vu:attendu-vu,c.id)
      }
    }
  })
})

test('Pharmacie · les accords de tomber et les demandes pour trouver la pharmacie de garde',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['blessures','garde']) verifierAteliers(unit,[0,15,39],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
  },cases=>{
    if(unit==='blessures'){
      const accords=cases.filter(c=>c.full.startsWith('Vous')).map(c=>c.answer)
      assert.deepEqual(new Set(accords),new Set(['êtes tombé','êtes tombée','êtes tombés','êtes tombées']))
    }else assert.equal(cases.filter(c=>c.full.endsWith(' ?')).length,25)
    for(const c of cases){
      const [debut,fin]=c.gap.split('…')
      const sujet=debut.trim().split(' ').at(-1)
      const verbes=grammarTokens(c.full,c.id).filter(t=>t.category==='verbe').map(t=>t.text)
      if(unit==='blessures'){
        const aux=({Je:'suis',Tu:'es',Il:'est',Elle:'est',Nous:'sommes',Vous:'êtes',Elles:'sont',Ils:'sont'})[sujet]
        assert.equal(c.answer,verbes.slice(0,2).join(' '),c.id)
        assert.equal(verbes[0],aux,c.id)
        if(sujet==='Elle')assert.equal(verbes[1],'tombée',c.id)
        if(sujet==='Ils')assert.equal(verbes[1],'tombés',c.id)
        if(sujet==='Elles')assert.equal(verbes[1],'tombées',c.id)
        assert.match(c.answer,/ tombé(e|s|es)?$/,c.id)
        assert.ok(c.source.includes('(tomber)') && c.reason.includes(verbes[1]),c.id)
      }else{
        assert.equal(c.answer,({je:'dois',nous:'devons',Tu:'dois',Vous:'devez'})[sujet],c.id)
        const action=fin.trim().split(' ')[0]
        assert.match(action,/(er|re|ir)$/,c.id)
        assert.ok(verbes.includes(action) && c.reason.includes(action),c.id)
        assert.equal(c.hint.startsWith('Visiteur'),c.full.endsWith(' ?'),c.id)
      }
    }
  })
})

test('A1.3 · trois notions, 150 situations, accord, choix, correction et production guidée',()=>{
  const {situationBank}=get('grammaire/banks')
  const {situationPractice}=get('grammaire/practice-bank')
  const {grammarTokens}=get('entrainement/grammar-tokens')
  const {positions}=get('vocabulaire/description')
  const patterns=get('entrainement/classes-grammaire.json')
  for(const unit of ['descriptionLieu','portrait','caractere']){
    const bank=situationBank(unit,3)
    assert.equal(bank.revision,3,unit)
    assert.equal(bank.cases.length,50)
    assert.notEqual(bank,situationBank(unit,2))
    if(unit==='descriptionLieu'){
      assert.deepEqual(new Set(bank.cases.map(c=>c.answer)),new Set(['C’est','Il y a']))
      assert.deepEqual(new Set(bank.cases.map(c=>c.hint.split(' • ')[0])),new Set(positions.map(v=>v.word)))
      assert.equal(bank.cases[0].full,'Il y a une banane à gauche de la pomme.')
      const {pool}=situationPractice(bank,4,35,3)
      assert.deepEqual(pool.fields[1].choices,['C’est','Il y a'])
    }
    if(unit==='caractere')assert.deepEqual(new Set(bank.cases.map(c=>c.hint)),caractereArchive)
    for(const c of bank.cases){
      const tokens=grammarTokens(c.full,c.id)
      assert.equal(patterns[c.id].length,tokens.length,c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      if(unit==='descriptionLieu'){
        assert.doesNotMatch(c.full+' '+c.hint,/il est|elle est|ils sont|elles sont|ce sont/i)
        assert.equal(c.answer==='Il y a',/vois-tu|tu vois/.test(c.hint))
      }else{
        assert.ok(tokens.some(t=>t.category==='adjectif'),c.id)
        assert.doesNotMatch(JSON.stringify(c),/barbe|moustache|patience|de la gentillesse/i)
        if(unit==='portrait')assert.equal(/^(a |ont )/.test(c.answer),/cheveux|yeux/.test(c.answer),c.id)
        else assert.match(c.answer,/^(est|sont) \S+$/,c.id)
      }
    }
    for(const id of [4,7,8,11,16]){
      const props={unit,id,revision:3,draw:71,chapter:{exercises:[]},quantity:50,hints:false}
      const student=render(Grammar,props,false)
      const key=render(Grammar,props,true)
      assert.equal((student.match(/data-case=/g)??[]).length,50)
      for(const c of bank.cases){
        const question=student.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        const response=key.split('data-case="'+c.id+'"')[1].split('data-case=')[0]
        assert.ok(!question.includes(c.full),c.id)
        assert.ok(response.includes(c.reason),c.id)
        if(id===7) assert.ok(response.includes('>'+ (unit==='descriptionLieu'?c.answer:c.answer.split(' ').at(-1))+'</b>'),c.id)
        else assert.ok(response.includes(c.full),c.id)
        if(id===4){
          assert.ok(question.includes(c.answer) && question.includes(c.wrong),c.id)
          if(unit==='descriptionLieu') assert.equal((question.match(/ \/ /g)??[]).length,1,c.id)
          else assert.ok(question.includes(c.other),c.id)
        }
        if(id===8)assert.ok([c.wrong,c.other].some(x=>question.includes('<b>'+x+'</b>')),c.id)
      }
    }
  }
})

test('Ville · aller selon le sujet dans le bus et contracter à pour les démarches illustrées',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['a1-l15','lieuxVille']) verifierAteliers(unit,[0,25,46],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    if(unit==='lieuxVille'){
      assert.ok(panel.includes('<img ') && panel.includes('alt="'+c.hint+'"'),c.id)
      if(c.answer==='à l’') assert.ok(panel.includes('</span> '+c.gap.split('…')[1]) || id===8,c.id)
    }
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,unit==='a1-l15'?6:4)
    for(const c of cases){
      const [debut,fin]=c.gap.split('…')
      const verbe=grammarTokens(c.full,c.id).find(t=>t.category==='verbe')
      if(unit==='a1-l15'){
        const sujet=debut.split(' ')[0]
        assert.equal(c.answer,({Je:'vais',Tu:'vas',Nous:'allons',Vous:'allez',Ils:'vont',Elles:'vont',Mes:'vont',Les:'vont'})[sujet]||'va',c.id)
        assert.equal(verbe.text,c.answer,c.id)
        assert.ok(c.source.includes('(aller)'),c.id)
      }else{
        const article=c.hint.match(/^(le |la |l’|les )/)[0]
        assert.equal(c.answer,({'le ':'au','la ':'à la','l’':'à l’','les ':'aux'})[article],c.id)
        assert.equal(fin.startsWith(' '),article!=='l’',c.id)
        assert.ok(c.full.includes(c.answer+(article==='l’'?'':' ')+c.hint.slice(article.length)+' pour '),c.id)
        assert.ok(debut.includes(verbe.text),c.id)
      }
    }
  })
})

test('Gare · demander le départ au guichet et identifier les options de l’automate',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['a1-l16','billets']) verifierAteliers(unit,[0,16,34],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    assert.ok(panel.includes(unit==='billets'?'Automate ·':'Au guichet'),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    if(id===4) for(const forme of ['Quel','Quelle','Quels','Quelles']) assert.ok(panel.includes('>'+forme+'</span>'),c.id)
    if(unit==='a1-l16')assert.ok(panel.indexOf(c.hint)>panel.indexOf(c.gap.slice(1)),c.id)
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,4)
    for(const c of cases){
      const [nom,genre,nombre]=c.reason.match(/« (.+) » est (masculin|féminin) (singulier|pluriel)/).slice(1)
      assert.ok(c.full.includes(nom),c.id)
      assert.equal(c.answer,'Quel'+(genre==='féminin'?'le':'')+(nombre==='pluriel'?'s':''),c.id)
      const tokens=grammarTokens(c.full,c.id)
      assert.equal(tokens[0].category,'determinant',c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      assert.equal(c.source,c.hint+' •'+c.gap.slice(1),c.id)
    }
  })
})

test('Sur la route · poser une question au singulier en covoiturage, au pluriel dans le car',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['voiture','autocar']) verifierAteliers(unit,[0,16,34],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    assert.ok(panel.includes(unit==='voiture'?'Message reçu ·':'Au guide ·'),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    if(id===4) for(const forme of unit==='voiture'?['Quel','Quelle']:['Quels','Quelles']) assert.ok(panel.includes('>'+forme+'</span>'),c.id)
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,2)
    for(const c of cases){
      const [nom,genre,nombre]=c.reason.match(/« (.+) » est (masculin|féminin) (singulier|pluriel)/).slice(1)
      assert.equal(nombre,unit==='voiture'?'singulier':'pluriel',c.id)
      assert.ok(c.full.startsWith(c.answer+' '+nom+' '),c.id)
      assert.equal(c.answer,'Quel'+(genre==='féminin'?'le':'')+(nombre==='pluriel'?'s':''),c.id)
      assert.equal(c.answer.endsWith('s'),c.wrong.endsWith('s'),c.id)
      const tokens=grammarTokens(c.full,c.id)
      assert.equal(tokens[0].category,'determinant',c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      assert.equal(c.source,c.hint+' •'+c.gap.slice(1,-2),c.id)
    }
  })
})

test('Hébergement · demander où sont ses affaires et retrouver le lieu ou le moment à partir de la réponse',()=>{
  for(const unit of ['a1-l18','pension']) verifierAteliers(unit,[0,16,34],(c,panel,id)=>{
    assert.ok(panel.toLowerCase().includes(c.hint.toLowerCase()),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    if(id===4) for(const forme of unit==='a1-l18'?['Où est','Où sont']:['Où','Quand']) assert.ok(panel.includes('>'+forme+'</span>'),c.id)
    assert.ok(panel.toLowerCase().indexOf(c.hint.toLowerCase())>panel.indexOf(c.gap.slice(1)),c.id)
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,2)
    for(const c of cases){
      assert.ok(c.hint.endsWith('.') && c.full.endsWith(' ?'),c.id)
      if(unit==='a1-l18'){
        const pluriel=/^… (les|mes|nos) /.test(c.gap)
        assert.equal(c.answer,pluriel?'Où sont':'Où est',c.id)
        assert.ok(c.source.endsWith((pluriel?' sont ':' est ')+c.hint),c.id)
        assert.doesNotMatch(c.hint,/\b(est|sont)\b/)
      }else{
        assert.ok(c.reason.includes(c.answer==='Où'?'indique un lieu':'indique un moment'),c.id)
      }
    }
  })
})

test('Chambre et paysages · lire un plan de face, puis rétablir du, de la, de l’ ou des',()=>{
  for(const unit of ['chambre','paysages']) verifierAteliers(unit,[0,16,34],(c,panel,id)=>{
    assert.ok(panel.includes(c.hint),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    if(unit==='chambre'){
      const [objet,repere]=c.hint.split(' • ')
      assert.ok(panel.includes('>'+objet+'</strong>'),c.id)
      const places=panel.split('aria-label="')[1].split('">').slice(1).join('">')
      const inverse=['sous','dans','à droite'].includes(c.answer)
      assert.equal(places.indexOf(objet)>places.indexOf(repere),inverse,c.id)
      assert.ok(panel.includes('flex-direction:'+(c.answer.startsWith('à ')?'row':'column')),c.id)
    }
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer)).size,unit==='chambre'?5:4)
    for(const c of cases){
      if(unit==='chambre'){
        const [,,repere]=c.hint.split(' • ')
        assert.equal(c.answer,({'côté gauche':'à gauche','côté droit':'à droite','posé dessus':'sur','plus bas, dessous':'sous','à l’intérieur':'dans'})[repere],c.id)
      }else{
        const article=c.hint.match(/^(le |la |l’|les )/)[0]
        assert.equal(c.answer,({'le ':'du','la ':'de la','l’':'de l’','les ':'des'})[article],c.id)
        assert.equal(c.gap.split('…')[1].startsWith(' '),article!=='l’',c.id)
        assert.match(c.full,/ (près|au bord) (du |de la |de l’|des )/)
      }
    }
  })
})

test('Sorties culturelles · montrer l’affiche, l’œuvre, le lieu et l’artiste',()=>{
  const {grammarTokens}=get('entrainement/grammar-tokens')
  for(const unit of ['a1-l20','musees','lieuxCulturels','artistes']) verifierAteliers(unit,[0,16,34],(c,panel,id)=>{
    if(unit==='lieuxCulturels') assert.ok(panel.includes(c.cue),c.id)
    else for (const mot of c.hint.split(' • ')) assert.ok(panel.includes(mot),c.id)
    if(id===8)assert.ok(panel.includes('<b>'+c.wrong+'</b>'),c.id)
    if(id===4) for(const forme of ['ce','cet','cette','ces']) assert.ok(panel.toLowerCase().includes('>'+forme+'</span>'),c.id)
  },cases=>{
    assert.equal(new Set(cases.map(c=>c.answer.toLowerCase())).size,4)
    if(unit==='artistes')for(const [personne,forme] of [['une artiste','Cette'],['un artiste','Cet'],['des artistes','Ces']]) {
      const exemples=cases.filter(c=>c.hint.endsWith(' • '+personne))
      assert.ok(exemples.length>=3,personne)
      for(const c of exemples)assert.equal(c.answer,forme,c.id)
    }
    if(unit==='a1-l20') for(const mot of ['Ce haut-parleur','Cet horaire','Cette entrée','Ces concerts']) assert.ok(cases.some(c=>c.full.startsWith(mot+' ')),mot)
    for(const c of cases){
      const tokens=grammarTokens(c.full,c.id)
      assert.ok(tokens.some(t=>t.category==='determinant' && t.text===c.answer),c.id)
      assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      if(c.hint){
        const article=c.hint.split(' • ')[1].split(' ')[0]
        const forme=article==='les'||article==='des'?'ces':article==='la'||article==='une'?'cette':/^[aeéhio]/.test(c.gap.split('… ')[1])&&!c.full.includes('haut-parleur')?'cet':'ce'
        assert.equal(c.answer.toLowerCase(),forme,c.id)
      }
    }
  })
})

test('Les quatre séries courtes de présentation, métier, repas et sport gardent les deux tirages',()=>{
  const {bankOf}=get('enchante/bank')
  const {shortSeries,olderShortSeries}=get('grammaire/a1/lecons')
  const {lessonSituations}=get('grammaire/banks')
  const series={
    'a1-l01-1':['etreA1',['suis','es','est','sommes','êtes','sont']],
    'a1-l01-2':['avoirA1',['ai','as','a','avons','avez','ont']],
    'a1-l11-1':['partitifsA1',['du','de la','de l’','des']],
    'a1-l19-1':['faireA1',['fais','fait','faisons','faites','font']],
  }
  for(const [id,[unit,formes]] of Object.entries(series)) {
    const fiche='fle-'+id
    const actuelle=lessonSituations(fiche)
    assert.equal(actuelle.revision,2)
    assert.equal(actuelle,shortSeries.find(b=>b.unit===unit))
    assert.equal(lessonSituations(fiche,1),olderShortSeries.find(b=>b.unit===unit))
    assert.deepEqual(new Set(actuelle.cases.map(c=>c.answer)),new Set(formes))
    for (const c of actuelle.cases){
      assert.ok(c.hint,c.id)
      if(unit==='partitifsA1'){
        const mot=c.hint.split(' • ')[1]
        const groupe=mot.replace(/^le /,'du ').replace(/^la /,'de la ').replace(/^l’/,'de l’').replace(/^les /,'des ')
        assert.ok(c.full.includes(groupe+' '),c.id)
      }else{
        const sujet=c.source.split(' (')[0]
        const index=sujet==='Je'?0:sujet==='Tu'?1:sujet==='Nous'?3:sujet==='Vous'?4:/^(Les |Mes |Ils|Elles)/.test(sujet)?5:2
        const choix=unit==='faireA1'?['fais','fais','fait','faisons','faites','font']:formes
        assert.equal(c.answer,choix[index],c.id)
        assert.ok(c.full.startsWith(sujet==='Je'&&unit==='avoirA1'?'J’ai ':sujet+' '+c.answer+' '),c.id)
      }
    }
    for(const grammarRevision of [1,2]) for(const mode of ['text','write']){
      const rows=mode==='text'?[3,15,48]:[12,38]
      const fleSelection={grammarRevision,rows}
      const draw=generateFle({exerciseType:fiche+'-'+mode,fleSelection},53).items[0].flePage.encounter
      assert.deepEqual(draw.selection,fleSelection)
      for(const row of rows){
        const c=lessonSituations(fiche,grammarRevision).cases[row]
        assert.deepEqual(bankOf(draw).questionRow(draw,row),[c.prompt,c.answer,c.wrong,c.other])
      }
    }
  }
})

test('Souvenirs · revenir sur un fait antérieur et situer le complément dans la phrase de l’album',()=>{
  const {situationBank}=get('grammaire/banks')
  const [events, album] = ['b1-l01-1','b1-l01-2'].map(unit=>{
    const live=situationBanks.get(unit)
    assert.equal(live.revision,3)
    assert.equal(situationBank(unit,2).cases[0].id,unit+'/2/1')
    assert.equal(situationBank(unit,1).cases[0].id,unit+'/1/1')
    return live.cases
  })
  const auxiliaries={ai:'avais',as:'avais',a:'avait',avons:'avions',avez:'aviez',ont:'avaient',est:'était',sont:'étaient'}
  for(const c of events){
    const [aux,part]=c.wrong.split(' ')
    assert.equal(c.answer,auxiliaries[aux]+' '+part,c.id)
    assert.equal(c.gap.replace('…',c.wrong),c.source,c.id)
    assert.match(c.reason,/plus-que-parfait/)
  }
  const before=album.filter(c=>c.reason.includes('avant le verbe'))
  assert.equal(before.length,25)
  for(const c of before) {
    const object=c.reason.split('« ')[1].split(' »')[0]
    assert.ok(c.gap.split('…')[0].toLowerCase().includes(object),c.id)
  }
  for(const c of album)assert.equal(c.gap.replace('…','('+c.hint+')'),c.source,c.id)
})

test('B1 · le nouveau support de départ reste solidaire de sa correction et absent des anciennes fiches',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  for (const topic of ['fle-b1-l01','fle-b1-l02']) for (const activity of fleTypes.filter(a=>a.topic===topic && a.part==='point')) {
    const unit=topic.slice(4)+'-'+(activity.index+1)
    const revision=situationBanks.get(unit).revision
    const entry=workshopFor(unit,revision)
    const props={activity,revision,draw:18}
    const base=render(LessonPage,{...props,support:'only'},false)
    const key=render(LessonPage,{...props,support:'only'},true)
    assert.ok(base.includes(entry.task.split('…')[0]) && base.includes(entry.write))
    assert.ok(key.includes(entry.solution) && key.includes(entry.possible))
    assert.ok(!base.includes(entry.solution) && !base.includes(entry.possible))
    assert.ok(!render(LessonPage,{...props,support:'after'},false).includes(entry.task))
    assert.ok(!render(LessonPage,{...props,revision:revision-1},false).includes(entry.task))
  }
  const preps=situationBanks.get('b1-l02-1').cases
  assert.deepEqual(new Set(preps.map(c=>c.answer)),new Set(['à','au','aux','de','d’','du','des']))
  for (const c of preps) {
    if(c.answer==='d’')assert.match(c.full,/d’[aeioué]/)
    assert.doesNotMatch(c.full,/\b(?:de|à) (?:les|le) /)
  }
  const movements=situationBanks.get('b1-l02-2').cases
  for(let i=0;i<50;i+=2) {
    const [move,object]=movements.slice(i,i+2)
    assert.match(move.answer,/^est /)
    assert.match(object.answer,/^a /)
    assert.equal(move.answer.slice(4).replace(/e$/,''),object.answer.slice(2))
  }
})

test('Voyage · inverser les deux étapes et choisir une solution compatible avec le départ de Brigue',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const {reuse}=get('grammaire/b1/reemploi')
  const {situationBank}=get('grammaire/banks')
  const events=situationBanks.get('b1-l03-1').cases
  assert.equal(events.filter(c=>c.full.startsWith('Quand ')).length,25)
  for (const c of events) assert.match(c.answer,/^(?:aur(?:ai|as|a|ons|ez|ont)|ser(?:a|ont)) /)
  const condition='b1-l03-2'
  const cases=situationBanks.get(condition).cases
  assert.equal(cases.filter(c=>c.full.startsWith('Si ')).length,25)
  assert.match(reuse(situationBank(condition,1).cases[0]).criterion,/imparfait/)
  for(const c of cases){
    assert.match(reuse(c).criterion,/présent/)
    assert.doesNotMatch(c.answer,/rai[st]?$/)
    assert.ok(c.hint && c.source.includes(c.answer))
  }
  for(const seed of [12,13]){
    const entry=workshopFor(condition,2,seed)
    assert.match(entry.solution,/8 h 15/)
    assert.ok(entry.possible.includes(seed%2?'téléphone':'8 h 40'))
    const activity=fleTypes.find(t=>t.topic==='fle-b1-l03' && t.part==='point' && t.index===1)
    const props={activity,revision:2,draw:seed}
    const student=render(LessonPage,props,false)
    assert.ok(student.includes(entry.support) && !student.includes(entry.possible))
    assert.ok(render(LessonPage,props,true).includes(entry.possible))
  }
})

test('Patrimoine · situer le rendez-vous, accorder le pronom et distinguer les deux supports',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const {situationBank}=get('grammaire/banks')
  assert.equal(workshopFor('b1-l04-1',2),undefined)
  assert.match(workshopFor('b1-l04-1',3).solution,/parlé ouvre à 9 h/)
  assert.equal(workshopFor('b1-l04-2',1),undefined)
  const places=situationBank('b1-l04-2',2).cases
  assert.equal(new Set(places.map(c=>c.answer)).size,12)
  for (const [i,c] of places.entries()) {
    assert.ok(c.full.includes(c.answer))
    assert.equal(c.hint==='près de',i>=40)
    assert.ok(c.change.includes(c.hint))
    assert.match(c.reason,/(masculin|féminin) (singulier|pluriel)/)
    assert.ok(c.reason.includes(c.answer))
  }
  const activity=fleTypes.find(t=>t.topic==='fle-b1-l04' && t.part==='point' && t.index===1)
  const props={activity,revision:2,draw:15}
  const html=render(LessonPage,props,false)
  assert.match(html,/Jardin · Statue/)
  assert.doesNotMatch(html,/× Rendez-vous/)
  assert.match(render(LessonPage,props,true),/× Rendez-vous/)
  assert.doesNotMatch(render(LessonPage,{...props,revision:1},true),/Jardin · Statue/)
})

test('Réparations · distinguer le devis et le reçu, puis identifier chaque destinataire',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const first='b1-l05-1',second='b1-l05-2'
  const requests=situationBanks.get(first).cases
  assert.equal(requests.filter(c=>c.answer==='Pourriez-vous').length,25)
  assert.equal(requests.filter(c=>c.answer==='On pourrait').length,25)
  const pronouns=situationBanks.get(second).cases
  assert.equal(new Set(pronouns.map(c=>c.answer)).size,6)
  for(const c of pronouns) {
    const [object,person]=c.answer.split(' ')
    assert.equal(c.wrong,person+' '+object)
    assert.match(c.answer,/^(le|la|les) (lui|leur)$/)
    assert.ok(c.reason.includes('« '+object+' »') && c.reason.includes('« '+person+' »'))
  }
  assert.equal(workshopFor(first,1),undefined)
  assert.match(workshopFor(first,2).possible,/55 fr\./)
  for(const [index,unit] of [first,second].entries()) {
    const activity=fleTypes.find(t=>t.topic==='fle-b1-l05' && t.part==='point' && t.index===index)
    const props={activity,revision:2,draw:9}
    const html=render(LessonPage,props,false)
    for(const [label,text] of workshopFor(unit,2).cards) {
      assert.ok(html.includes(label) && html.includes(text))
    }
    if(unit===first) {
      assert.match(html,/b1-l05-oral.webp/)
      assert.match(render(LessonPage,{...props,revision:1},false),/b1-l05-grammaire-1.webp/)
    }
    assert.doesNotMatch(html,/55 fr\./)
    assert.ok(render(LessonPage,props,true).includes(workshopFor(unit,2).possible))
  }
})

test('Travail · relier les deux actions du candidat ou faire intervenir les lecteurs',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const unit='b1-l06-1'
  const {cases}=situationBanks.get(unit)
  assert.equal(cases.filter(c=>c.answer.startsWith('pour que ')).length,25)
  assert.equal(cases.filter(c=>c.reason.includes('même sujet') || c.reason.includes('sujet ne change pas')).length,25)
  assert.ok(cases.every(c=>c.production.includes(c.source)))
  const entry=workshopFor(unit,2)
  assert.match(entry.solution,/pour aider les lecteurs/)
  assert.match(entry.solution,/pour qu’ils puissent/)
  const activity=fleTypes.find(t=>t.topic==='fle-b1-l06' && t.part==='point')
  const props={activity,revision:2,draw:6}
  assert.ok(render(LessonPage,props,true).includes(entry.possible))
  assert.ok(!render(LessonPage,props,false).includes(entry.possible))
})

test('Logement · comparer les charges sur une même base et inverser le point de vue',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const unit='b1-l07-1'
  const {cases}=situationBanks.get(unit)
  for (const link of ['alors que','tandis que']) {
    assert.equal(cases.filter(c=>c.answer===link && c.hint===link.split(' ')[0]).length,25)
  }
  const entry=workshopFor(unit,2)
  assert.match(entry.solution,/780 fr. contre 760 fr./)
  assert.match(entry.solution,/La chambre.+alors que le studio/)
  assert.match(entry.possible,/Le studio.+alors que la chambre/)
  const activity=fleTypes.find(t=>t.topic==='fle-b1-l07' && t.part==='point')
  const props={activity,revision:2,draw:23}
  assert.ok(render(LessonPage,props,true).includes(entry.possible))
  assert.ok(!render(LessonPage,props,false).includes(entry.possible))
})

test('Projets · la capacité, le prix et le délai de la salle conviennent aux quinze bénévoles',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const unit='b1-l08-1'
  const {cases}=situationBanks.get(unit)
  for (const stem of ['Il faut que','Je souhaite que']) {
    assert.equal(cases.filter(c=>c.full.startsWith(stem) && c.change.includes(stem)).length,25)
  }
  const entry=workshopFor(unit,2)
  assert.match(entry.solution,/réservions la grande salle avant mardi/)
  assert.match(entry.possible,/prenne une chaise/)
  const activity=fleTypes.find(t=>t.topic==='fle-b1-l08' && t.part==='point')
  const props={activity,revision:2,draw:23}
  assert.ok(render(LessonPage,props,true).includes(entry.possible))
  assert.ok(!render(LessonPage,props,false).includes(entry.possible))
})

test('Cabinet · distinguer question, consigne et annonce, puis rectifier la note de Dany',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const unit='b1-l09-1'
  const {cases}=situationBanks.get(unit)
  for(const [pattern,count] of [[/^qu(e |’)/,17],[/^s(i |’)/,17],[/^d(e |’)/,16]]){
    assert.equal(cases.filter(c=>pattern.test(c.answer)).length,count)
  }
  for(const c of cases.filter(c=>c.source.includes('?'))) {
    assert.match(c.answer,/^s(i |’)/)
    assert.doesNotMatch(c.answer,/-vous |votre |vos /)
  }
  const entry=workshopFor(unit,2)
  assert.match(entry.solution,/14 h.+si j’ai ma carte/)
  assert.match(entry.possible,/14 h.+ma carte.+ma liste/)
})

test('Pauses · même personne pour les gestes simultanés, regret et possibilité au passé',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const {reuse}=get('grammaire/b1/reemploi')
  const first='b1-l10-1',second='b1-l10-2'
  assert.match(workshopFor(first,2).solution,/Sofia marche en écoutant la radio/)
  for(const c of situationBanks.get(first).cases){
    assert.match(c.answer,/^en .+ant$/)
    assert.equal(c.wrong,'en '+c.hint)
    assert.ok(c.source.includes(' et '+c.other.slice(3)+' '))
  }
  const regrets=situationBanks.get(second).cases
  assert.equal(regrets.filter(c=>c.answer==='aurais dû').length,25)
  assert.equal(regrets.filter(c=>c.answer==='aurais pu').length,25)
  assert.match(reuse(regrets[26]).criterion,/non réalisée/)
  assert.match(workshopFor(second,2).possible,/J’aurais dû.+Demain, je ferai/)
})

test('Menus · cause puis conséquence, deux prix boisson comprise',()=>{
  const unit='b1-l11-1'
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const f=workshopFor(unit,2)
  assert.match(f.cards[0][1],/19 fr.+Boisson 4 fr/)
  assert.match(f.cards[1][1],/18 fr.+Boisson comprise/)
  assert.match(f.solution,/23 francs.+parce que.+18 francs/)
  assert.match(f.possible,/donc.+notre budget.+végétarien/)
  const meals=situationBanks.get(unit).cases
  assert.equal(meals.filter(c=>c.answer==='parce que').length,25)
  assert.equal(meals.filter(c=>c.answer==='donc').length,25)
  for(const c of meals){
    assert.equal(c.hint,c.answer==='donc'?'conséquence':'cause')
    assert.match(c.full,/ parce que |, donc /)
    assert.ok(c.change.includes(c.hint))
  }
})

test('Notice · le capteur, les mouvements et les accords au passif',()=>{
  const unit='b1-l12-1'
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const f=workshopFor(unit,2)
  assert.ok(f.lamp)
  assert.match(f.solution,/B détecte A. Les mouvements sont détectés par un capteur/)
  assert.match(f.possible,/essais sont filmés.+images sont affichées/)
  const cases=situationBanks.get(unit).cases
  assert.equal(new Set(cases.map(c=>c.reason.match(/(masculin|féminin) (singulier|pluriel)/)[0])).size,4)
  for(const c of cases){
    const [subject,object]=c.source.slice(0,-1).split(' '+c.hint+' ')
    const lower=s=>s[0].toLowerCase()+s.slice(1)
    assert.equal(lower(c.full),object+' '+c.answer+' par '+lower(subject)+'.')
    assert.ok(c.answer.startsWith(object.startsWith('les ')?'sont ':'est '))
    assert.doesNotMatch(c.source,/s’allume/)
  }
})

test('Bibliothèque · comparer les deux sources, conserver le prêt et distinguer les modes',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const unit='b1-l13-1',sheet=workshopFor(unit,2)
  assert.match(sheet.cards[0][0],/sans date/)
  assert.match(sheet.cards[1][0],/6 juin/)
  assert.match(sheet.solution,/le prêt reste possible.+doute que la bibliothèque soit/)
  const cases=situationBanks.get(unit).cases
  assert.equal(cases.filter(c=>c.full.startsWith('Je doute')).length,25)
  for(const c of cases){
    const certain=c.full.startsWith('Il est certain')
    assert.equal(c.other,c.hint)
    assert.ok(c.source.includes(' '+(certain?c.answer:c.wrong)+' '))
    assert.ok(c.reason.includes(certain?'indicatif':'subjonctif'))
  }
})

test('Chronique · séparer la réaction du fait, avec élision devant la voyelle',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const unit='b1-l13-2',sheet=workshopFor(unit,2)
  assert.match(sheet.possible,/Ce qui me surprend.+Ce qu’elle confirme/)
  const cases=situationBanks.get(unit).cases
  assert.equal(cases.filter(c=>c.full.startsWith('Ce qui ')).length,25)
  assert.equal(cases.filter(c=>c.full.startsWith('Ce que ')).length,16)
  assert.equal(cases.filter(c=>c.full.startsWith('Ce qu’')).length,9)
  for(const c of cases){
    assert.doesNotMatch(c.full,/Ce dont|Ce que [aeioué]|Ce qu’ /)
    assert.ok(c.full.includes(', c’est '))
  }
})

test('Rivière · distinguer les arbres plantés des six restants et les quatre formes auxiliaires',()=>{
  const unit='b1-l14-1'
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const f=workshopFor(unit,2)
  assert.match(f.solution,/aient planté douze arbres.+reste six/)
  assert.match(f.possible,/soyez venus.+mercredi.+deux personnes/)
  const cases=situationBanks.get(unit).cases
  const aux={a:'ait',ont:'aient',est:'soit',sont:'soient'}
  assert.equal(new Set(cases.map(c=>c.answer.split(' ')[0])).size,4)
  for(const c of cases){
    const [verb,participle]=c.wrong.split(' ')
    assert.ok(c.source.includes(' '+c.wrong+' '))
    assert.equal(c.answer,aux[verb]+' '+participle)
    assert.match(c.change,/fait terminé/)
  }
})

test('Quartier · maintenir la position malgré l’obstacle et laisser le vote ouvert',()=>{
  const unit='b1-l15-1',cases=situationBanks.get(unit).cases
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const f=workshopFor(unit,2)
  assert.ok(f.parking)
  assert.match(f.solution,/Même si nous voulons.+deux places/)
  assert.match(f.possible,/Même si nous avons.+quatre places.+Qui est pour/)
  for(const c of cases){
    const [decision,obstacle]=c.source.slice(0,-1).split('. ')
    const lower=text=>text[0].toLowerCase()+text.slice(1)
    assert.ok(obstacle.includes(' '+c.answer+' '))
    assert.equal(c.full,'Même si '+lower(obstacle)+', '+lower(decision)+'.')
    assert.equal(c.other,c.hint)
  }
})

test('B1 · les 22 fiches disposent chacune d’un atelier et d’une révision archivée distincte',()=>{
  const {workshopFor}=get('grammaire/b1/WorkshopPage')
  const banks=[...situationBanks.values()].filter(b=>b.unit.startsWith('b1-l'))
  assert.equal(banks.length,22)
  const titles=new Set()
  for(const bank of banks){
    const f=workshopFor(bank.unit,bank.revision)
    assert.ok(f && f.task && f.solution && f.write && f.possible && f.criterion,bank.unit)
    titles.add(f.title)
    assert.equal(workshopFor(bank.unit,bank.revision-1),undefined)
  }
  assert.equal(titles.size,22)
})
