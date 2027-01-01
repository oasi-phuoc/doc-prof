const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root + '/src/fle/catalog')
const { unitFor } = load(root + '/src/fle/dossier/parcours')
const { categories, fleMenu } = load(root + '/src/fle/activity-menu')

assert.deepEqual(categories, ['Vocabulaire', 'Grammaire', 'Communication', 'Mise en situation'])
const seen = new Set()
const levels = new Set()
const { selectedFlePages, fleExerciseChoices, selectionFor } = load(root + '/src/components/generator/fle-selection')
const { defaultPage } = load(root + '/src/math/catalog')
const { buildWorksheets } = load(root + '/src/math/generate')
const { isFleGuide } = load(root + '/src/fle/folio')
const { titles, ready, withoutArt, missions } = load(root + '/src/fle/fide/catalogue')
const { identity } = load(root + '/src/fle/fide/identite')
const { activities, scenarios, sheetCounts, workshops } = load(root + '/src/fle/fide/parcours')
const { twistsFor, selectedTwist } = load(root + '/src/fle/fide/variants')
const checked = new Set()
const { ateliersPersonnalises } = load(root + '/src/fle/fide/ateliersPersonnalises')
const { localMissions } = load(root + '/src/fle/voix-provisoires')
const reviewed = [...ready.buffet,...ready.adresse,...ready.logements,...ready['a1-l04'],...ready['a1-l05'],...ready.reparateurs,...ready.pannes,...ready['a1-l06'], ...ready.qualites, ...ready.voisinage, ...ready.animaux, ...ready.vieClasse, ...ready['a1-l07'], ...ready.campus, ...ready.materiel, ...ready.devoirs, ...ready.inscription, ...ready.tempsJournee, ...ready.rituels, ...ready['a1-l08'], ...ready.troisRepas, ...ready.quotidien, ...ready.outilsBureau,...ready['a1-l09'],...ready.entreprise,...ready['a1-l10'].slice(1),'atelier-cadeaux-1','atelier-cadeaux-2','atelier-cadeaux-3','atelier-cadeaux-4']
assert.deepEqual(Object.keys(ateliersPersonnalises),reviewed)
for(const id of reviewed){
  const workshop=ateliersPersonnalises[id]
  const {item}=missions.get(id)
  assert.ok(localMissions.has(id),id)
  assert.equal(new Set(workshop.lexicon.map(([word])=>word)).size,4,id)
  for(const [,path] of workshop.lexicon)assert.ok(require('node:fs').existsSync(root+'/public/lib/images/'+path+'.webp'),path)
  assert.deepEqual(scenarios[id].goals,workshop.goals,id)
  assert.equal(new Set(workshop.goals).size,4,id)
  assert.equal(new Set(workshop.language.practice.map(([question])=>question)).size,4,id)
  assert.equal(new Set(workshop.listen.questions.map(([question])=>question)).size,5,id)
  assert.equal(new Set(workshop.document.questions.map(([question])=>question)).size,4,id)
  assert.equal(item.exchange.length,8,id)
  assert.deepEqual(scenarios[id].cards,[...item.speakers,'Observation'],id)
  assert.deepEqual(scenarios[id].scenes,item.scenes,id)
  assert.equal(scenarios[id].listening.scene,workshop.listen.scene ?? 2,id)
  assert.equal(scenarios[id].transfer.alt,item.transferAlt,id)
  assert.equal(scenarios[id].listening.script,item.exchange.map((line,i)=>item.speakers[i%2]+' — '+line).join('\n'),id)
  assert.deepEqual(twistsFor(id).map(v=>v.label),[workshop.events[0],...workshop.events.slice(1).map(v=>v.label)],id)
}
const { WorksheetPrintDocument } = load(root + '/src/components/generator/WorksheetPrintDocument')
const { DEFAULT_INSTITUTIONAL } = load(root + '/src/components/math/PrintDocumentChrome')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { existsSync } = require('node:fs')

// Un parcours publié doit avoir un titre, une trame et un accès dans un sous-thème.
const published = new Set(Object.values(ready).flat())
// Les fiches enregistrées et les anciens QR conservent les 14 ateliers remplacés.
const archives = [...missions].filter(([,m])=>['a1-l02','etatCivil','parente'].includes(m.unit)).map(([id])=>id)
assert.equal(archives.length,14)
for (const id of archives) {
  assert.ok(!published.has(id) && localMissions.has(id),id)
  assert.ok(existsSync(root+'/public'+localMissions.get(id).src),id)
}
const known = new Set([...published,...archives])
for (const table of [titles,scenarios,activities]) assert.deepEqual(new Set(Object.keys(table)),known)
for (const id of published) {
  const sequence = activities[id]
  const { sessions, listening } = scenarios[id]
  const variants = twistsFor(id)
  assert.equal(variants.length,3,id)
  assert.equal(new Set(variants.map(v=>v.twist)).size,variants.length,id)
  assert.equal(selectedTwist(id,999).twist,scenarios[id].twist,id)
  assert.equal(scenarios[id].goals.length,4,id)
  assert.equal(scenarios[id].criteria.length,4,id)
  assert.equal(sequence.length,10,id)
  assert.deepEqual(sequence.slice(0,2),['story','words'],id)
  assert.deepEqual(sequence.slice(-3),['rehearsal','roles','review'],id)
  assert.equal(sequence.filter(step=>step==='listening').length,1,id)
  assert.equal(listening.questions.length,5,id)
  assert.ok(scenarios[id].scenes[listening.scene-1]?.trim(),id)
  assert.ok(listening.script.trim(),id)
  if (id.startsWith('atelier-heureInvitation-') || id.startsWith('atelier-a1-l03-') || reviewed.includes(id)) {
    assert.ok(!withoutArt.has(id),id)
    const text=listening.script.toLowerCase()
    listening.choices.forEach((pair,i)=>{
      const heard=pair.split(' / ').filter(word=>text.includes(word))
      assert.deepEqual(heard,[listening.dictation[i]],id+' · '+pair)
    })
  }
  assert.ok(sessions.length>=2 && sessions.length<=4,id)
  assert.deepEqual(sheetCounts(id),{student:10,guides:sessions.length+1,total:11+sessions.length},id)
  for (const session of sessions) {
    assert.equal(session.steps.reduce((sum,[minutes])=>sum+minutes,0),90,id+' · '+session.title)
    for (const [,,,,group] of session.steps) {
      for (const [,refs] of group.matchAll(/\bF(\d+(?:\s*(?:et|à|–|,|-)\s*F?\d+)*)/g)) {
        for (const n of refs.match(/\d+/g)) assert.ok(sequence[Number(n)-1],id+' · '+group)
      }
    }
  }
}
assert.deepEqual(ready.nationalites,['portraits','cafe','binomes','interprete','carte'])
const familyUnits = {
  'a1-l02':['voisin','sortie','album','affaires','accueilfrere'],
  etatCivil:['commune','assurance','profils','foyer'],
  parente:['grandsparents','arbre','mariage','urgence','souvenir'],
}
for (const [unit,ids] of Object.entries(familyUnits)) {
  assert.deepEqual(ready[unit],ids)
  for (const id of ids) {
    assert.ok(localMissions.has(id),id)
    assert.ok(existsSync(root+'/public'+localMissions.get(id).src),id)
    assert.deepEqual(localMissions.get(id).units,[unit])
  }
}
assert.deepEqual(ready.metiers,['boulangerie','horlogere','affichepro','menuisier','jardinage'])
assert.equal(activities.menuisier[2],'read')
assert.equal(activities.menuisier[5],'dialogue')
assert.equal(activities.interprete[2],'read')
assert.equal(activities.interprete[6],'writing')
assert.deepEqual(workshops.carte.writing.map.markers.map(([label])=>label),['A','B'])
assert.equal(activities.portraits[2],'listening')
assert.equal(scenarios.portraits.sessions.length,2)

function checkVisual(page,id,suffix) {
  const key=id+'-'+suffix
  const url='/lib/images/fle/fide/'+key+'.webp'
  if(withoutArt.has(id)){
    assert.ok(page.includes('data-visual="'+key+'"'),key)
    assert.ok(!page.includes(url),url)
  } else assert.ok(page.includes(url) && existsSync(root+'/public'+url),url)
}

function checkContent(page,id,index) {
  // Le titre et l’en-tête seuls sont rendus même quand une activité n’est pas branchée.
  const article = page.match(/<article [^>]*data-fide="([^"]+)"[^>]*>[\s\S]*?<\/h2>([\s\S]*?)<\/article>/)
  const label = id+' · F'+(index+1)
  assert.equal(article?.[1],activities[id][index],label)
  assert.ok(article[2].replace(/<[^>]+>/g,'').trim(),label+' vide')
}

for (const type of fleTypes) {
  const key = type.topic + ':' + unitFor(type)
  if (seen.has(key)) continue
  seen.add(key)
  const block = { topic: type.topic, exerciseType: type.id }
  const menu = fleMenu(type, block)
  levels.add(type.topic.slice(4, 6))
  assert.ok(menu.situations.grammar,key)
  const unit = menu.unit || menu.topic
  const ids = ready[unit] ?? []
  assert.deepEqual(menu.situations.available,ids.map(id=>titles[id]),key)
  assert.ok(menu.situations.planned.length + ids.length >= 4,key)
  const choices = fleExerciseChoices(menu).items.filter(item=>item.category==='Mise en situation')
  assert.deepEqual(choices.map(i=>i.label),ids.map(id=>titles[id]),key)
  if (['salutations','identite','nationalites','metiers'].includes(unit)) {
    assert.equal(choices.length,5)
    assert.equal(menu.situations.planned.length,0)
  }
  if (['a1-l02','etatCivil','parente'].includes(unit)) {
    assert.equal(ids.length,unit==='etatCivil'?4:5)
    assert.deepEqual(menu.situations.planned,[])
    for (const id of require('../src/fle/fide/missions.json')[unit].map(entry=>entry.id)) {
      const {item}=missions.get(id)
      assert.equal(item.exchange.length,7,id)
      assert.equal(new Set(item.scenes).size,4,id)
      for(const [i,key] of ['question','answer','alternative','detail'].entries())
        assert.ok(item.exchange[i].includes(item[key]),id+' · '+key)
    }
  }
  if (ids.length>1) {
    const domain = type.topic.slice(0,6)
    const pages = selectedFlePages(domain,{...defaultPage(domain),...block},choices.map(({id})=>({id})),()=>({}))
    assert.deepEqual(pages.map(page=>page.fleDossier.fide),ids)
    const sheets = buildWorksheets(JSON.parse(JSON.stringify(pages)),42)
    let offset = 0
    for (const id of ids) {
      const { student,total } = sheetCounts(id)
      for (let index=0;index<total;index++) {
        const sheet = sheets[offset++]
        const dossier = sheet.items[0].flePage.dossier
        assert.equal(dossier.options.fide,id)
        assert.equal(dossier.index,index)
        assert.equal(isFleGuide(sheet),index>=student)
      }
    }
    assert.equal(sheets.length,offset)
  }
  if (!ids.length) assert.ok(menu.pending,key)
  for (const [position,id] of ids.entries()) {
    checked.add(unit)
    const domain = type.topic.slice(0,6)
    const pages = selectedFlePages(domain,{...defaultPage(domain),...block},[{id:choices[position].id}],()=>({}))
    assert.equal(pages.length,1)
    const saved = JSON.parse(JSON.stringify(pages))
    const reopened = selectionFor(domain,saved[0])
    assert.equal(reopened.unit,menu.unit,id)
    assert.equal(reopened.current.id,choices[position].id,id)
    const sheets = buildWorksheets(saved,42)
    const {student,total} = sheetCounts(id)
    const sequence = activities[id]
    const listeningPage = sequence.indexOf('listening')+1
    assert.equal(sheets.length,total)
    for (const withCorrections of [false,true]) {
      const revision = { worksheets:sheets, pairs:null, withCorrections, seed:42, imageSources:{}, fontScale:1,
        chromeProps:{ institutional:DEFAULT_INSTITUTIONAL, evalMode:false, documentTotalPoints:0, pointsPerQuestion:1 } }
      const html = renderToStaticMarkup(createElement(WorksheetPrintDocument,{revision,exporting:true}))
      const printed = html.split('class="worksheet-sheet').slice(1)
      assert.equal(printed.length,withCorrections ? student+total : student)
      assert.equal(html.includes('Plan de cours'),withCorrections)
      for (let i=0;i<student;i++) {
        checkContent(printed[i],id,i)
        if (withCorrections) checkContent(printed[i+student],id,i)
      }
      checkVisual(printed[listeningPage-1],id,scenarios[id].listening.scene)
      for (const suffix of ['a','b','c']) checkVisual(printed[8],id,suffix)
      const learner=printed.slice(0,student).join('')
      assert.ok(!learner.includes('fd-key'))
      assert.ok(!learner.includes('Corrigé'))
      assert.ok(printed.slice(0,10).every((s,i)=>s.includes('Exercice '+(i+1)+' / 10')))
      assert.ok(!learner.includes('Observation individuelle'))
      assert.ok(printed[8].includes('Carte C · Observation'))
      assert.ok(learner.includes('Mes progrès'))
      for (const [,path] of learner.matchAll(/src="(\/lib\/images\/[^"]+)"/g)) {
        assert.ok(existsSync(root+'/public'+path),path)
      }
      if (withCorrections) {
        assert.ok(printed.slice(10,20).every(s=>s.includes('Corrigé') && s.includes('fd-key')))
        assert.ok(printed.slice(20,-1).every(s=>s.includes('90 min') && s.includes('Différenciation') && s.includes('fide-steps')))
        assert.ok(printed.at(-1).includes('Observation individuelle'))
        assert.ok(printed.at(-1).includes('Support d’écoute · feuille '+listeningPage))
        assert.ok(printed.at(-1).includes(renderToStaticMarkup(scenarios[id].listening.script)),id)
      }
      if (workshops[id]) {
        const lesson=workshops[id]
        for (const [activity,title] of Object.entries(lesson.titles??{})) {
          const page=sequence.indexOf(activity)
          assert.ok(page>=0 && printed[page].includes('<h2>'+renderToStaticMarkup(title)+'</h2>'),id+' '+activity)
        }
        const readPage=sequence.indexOf('read')+1
        if (id==='atelier-heureInvitation-4') {
          for (const time of ['10h00','11h00']) {
            const src='/lib/images/grammaire/fle/lectures/horloge-'+time+'.webp'
            assert.ok(printed[readPage-1].includes(src) && existsSync(root+'/public'+src),src)
          }
        }
        const writing=sequence.indexOf('writing')
        const plan=lesson.writing.plan
        if (id==='atelier-a1-l04-2') {
          assert.deepEqual(plan.rooms,['La cuisine','Le salon','La chambre','La salle de bains','Le balcon'])
          assert.ok(printed[writing].includes('class="fide-floor-plan"'))
          for (const [index,room] of plan.rooms.entries()) {
            assert.ok(printed[writing].includes('<span>'+(index+1)+'</span>'))
            if(withCorrections)assert.ok(printed[student+writing].includes('class="fd-key">'+room+'</div>'))
          }
        }
        const map=lesson.writing.map
        if (map) {
          assert.ok(printed[writing].includes('/lib/images/'+map.image+'.webp'),id)
          assert.ok(printed[writing].includes(renderToStaticMarkup(map.alt)),id)
          assert.equal(new Set(map.markers.map(([label])=>label)).size,map.markers.length,id)
          for (const [label,x,y] of map.markers) {
            assert.ok(x>0 && x<100 && y>0 && y<100,id)
            assert.ok(printed[writing].includes('>'+renderToStaticMarkup(label)+'</b>'),id)
            assert.ok(lesson.writing.fields.some(([name])=>name.startsWith(label+' · ')),id)
          }
        }
        const language=printed[sequence.indexOf('language')]
        if (Object.hasOwn(familyUnits,unit)) {
          assert.equal(sequence[4],'language',id)
          assert.ok(language.includes('fide-rule'),id)
          assert.ok(language.includes('/lib/images/fle/fide/'+id+'-'+scenarios[id].listening.scene+'.webp'),id)
          assert.equal(scenarios[id].sessions.length,2,id)
        }
        assert.ok(printed[readPage-1].includes(renderToStaticMarkup(lesson.document.title)),id)
        assert.ok(printed[listeningPage-1].includes('Les mots à l’oreille'),id)
        assert.ok(language.includes(renderToStaticMarkup(lesson.languageTitle)),id)
        assert.ok(language.includes(renderToStaticMarkup('Notion de grammaire · '+lesson.language.title)),id)
        assert.ok(printed[writing].includes('document de la feuille '+readPage),id)
        assert.ok(printed[sequence.indexOf('dialogue')].includes('Numérotez les quatre répliques'),id)
        checkVisual(printed[9],id,'transfert')
        if (withCorrections) {
          assert.ok(printed[student+writing].includes(renderToStaticMarkup(lesson.writing.draft[1])),id)
          assert.ok(printed[student+8].includes(renderToStaticMarkup(lesson.outcome)),id)
          assert.ok(printed.at(-1).includes(renderToStaticMarkup(lesson.follow)),id)
        }
      }
      if (unit==='salutations') {
        const url='/lib/images/fle/fide/'+id+'-transfert.webp'
        assert.ok(printed[9].includes(url) && existsSync(root+'/public'+url),url)
        assert.ok(printed[2].includes('Les mots à l’oreille'))
        assert.ok(printed[4].includes('Notion de grammaire · Tu ou vous ?'))
        assert.ok(printed[8].includes('Imprévu à donner à '+(id==='fermeture'||id==='amis'?'B':'A')))
        if (id==='ecole') assert.ok(printed[8].includes('ecole-sam.webp'))
        if (withCorrections) assert.ok(printed.at(-1).includes('Indicateurs'))
      }
      for (let n=1;n<=4;n++) {
        checkVisual(printed[0],id,n)
      }
    }
    assert.deepEqual(sheets.map(isFleGuide),Array.from({length:total},(_,i)=>i>=student))
    // Le choix de l’enseignant doit survivre à l’enregistrement et au changement de graine.
    for (const [twistIndex,event] of twistsFor(id).entries()) {
      const copy=JSON.parse(JSON.stringify(saved))
      copy[0].fleDossier.fideTwist=twistIndex
      const support=['standard','guided','independent'][twistIndex]
      copy[0].fleDossier.fideSupport=support
      const revision = { worksheets:buildWorksheets(copy,71), pairs:null, withCorrections:true, seed:71, imageSources:{}, fontScale:1,
        chromeProps:{ institutional:DEFAULT_INSTITUTIONAL, evalMode:false, documentTotalPoints:0, pointsPerQuestion:1 } }
      const print=renderToStaticMarkup(createElement(WorksheetPrintDocument,{revision,exporting:true}))
      const parts=print.split('class="worksheet-sheet').slice(1)
      const expected=renderToStaticMarkup(event.twist)
      const answer=renderToStaticMarkup(event.outcome)
      assert.ok(parts[8].includes(expected) && parts[8].includes('Imprévu à donner à '+event.twistFor),id)
      assert.ok(!parts[8].includes(answer) && parts[18].includes(answer),id)
      assert.ok(!print.includes('Exemple · Exemple · '),id)
      const wordBank=scenarios[id].words[3][0]+'　·　'+scenarios[id].words[2][0]
      assert.equal(parts[1].includes(renderToStaticMarkup(wordBank)),support!=='independent',id)
      assert.equal(parts[7].includes('Pour commencer</b>'),support==='guided',id)
      assert.equal(parts[8].includes('Jouez de mémoire'),support==='independent',id)
      assert.ok(parts[9].includes('Jouez sans modèle.'),id)
      for (const goal of scenarios[id].goals) {
        for (const page of [1,9]) assert.ok(parts[page].includes(renderToStaticMarkup(goal)),id)
      }
      if (support!=='standard') {
        const label=support==='guided'?'Guidé':'Autonome'
        assert.ok(parts[20].includes('Différenciation · '+label),id)
      }
      if (twistIndex) {
        assert.ok(!parts[8].includes(renderToStaticMarkup(scenarios[id].twist)),id)
        assert.ok(parts.slice(20).join('').includes(renderToStaticMarkup(event.label)),id)
      }
    }
    sheets.forEach((sheet,index)=>{
      assert.equal(sheet.configIndex,0)
      assert.equal(sheet.isContinuation,index>0)
      assert.equal(sheet.items[0].flePage.dossier.index,index)
    })
  }
  for (const item of menu.items) {
    if (item.skill || item.section === 'Autres supports de la leçon') {
      assert.equal(item.category, 'Communication', item.id)
    }
    if (item.supplement?.notion === 'Mise en situation' || item.id === 'bilan' ||
        item.id === 'application' || item.id.endsWith('-task')) {
      assert.equal(item.category, 'Mise en situation', item.id)
    }
    if (item.category !== 'Mise en situation') continue

    assert.equal(menu.groups.at(-1), item.category)
    if (item.options) {
      const reopened = fleMenu(type, { ...block, exerciseType: item.type.id, fleDossier: item.options })
      assert.equal(reopened.current.id, item.id, key)
      assert.equal(reopened.current.category, item.category, key)
    }
  }
}
assert.deepEqual(checked,new Set(Object.keys(ready)))
assert.deepEqual(levels, new Set(['a1', 'a2', 'b1']))
console.log(seen.size, 'menus FLE vérifiés')

// Les projets sont consultables sans devenir des exercices sélectionnables.
const additions = require('../src/fle/fide/propositions.json')
const { situationsFor } = load(root + '/src/fle/fide/catalogue')
const catalogueRows = require('node:fs').readFileSync(root + '/docs/mises-en-situation.md','utf8')
  .split('\n').filter(line=>line.startsWith('| ') && !line.startsWith('| Sous-thème'))
const expected = []
const unique = new Set()
assert.equal(Object.keys(additions).length,156)
for (const unit of Object.keys(additions)) {
  const { grammar, planned, available } = situationsFor(unit,'')
  assert.ok(grammar,unit)
  const count = planned.length + available.length
  assert.ok(count >= 4 && count <= 5,unit)
  available.forEach((title,index)=>expected.push([index ? '' : grammar,title,withoutArt.has(ready[unit][index])?'Texte prêt':'Disponible']))
  planned.forEach((task,index)=>{
    assert.ok(task && !unique.has(task) && !Object.values(titles).includes(task),task)
    unique.add(task)
    expected.push([available.length || index ? '' : grammar,task,'À concevoir'])
  })
}
assert.equal(catalogueRows.length,expected.length)
catalogueRows.forEach((row,index)=>assert.deepEqual(row.split('|').slice(2,5).map(s=>s.trim()),expected[index]))
console.log(expected.length,'situations vérifiées, dont',unique.size,'à concevoir')

const { lessons } = load(root + '/src/fle/fide/salutations')
const registry = require('../docs/grammaire/illustrations-fle.json')
const { situationsA1 } = registry
const illustrated = require('../src/fle/fide/illustrated.json')
assert.equal(new Set(illustrated).size,illustrated.length)
for (const id of illustrated) assert.ok(id === 'canari' || missions.has(id),id)
const { ateliers } = load(root + '/src/fle/fide/atelier')
const { greetingWords } = load(root + '/src/fle/salutations')
const originals = new Set()
for (const id of ['vue','retour']) for (const role of ['a','b','c','transfert']) {
  const name = id+'-'+role
  assert.ok(existsSync(root+'/public/lib/images/fle/fide/'+name+'.webp'))
  assert.match(situationsA1[name],/^[0-9a-f]{64}$/)
  originals.add(situationsA1[name])
}
assert.equal(originals.size,8)
for (const [id,lesson] of Object.entries(lessons)) {
  assert.ok(ready.salutations.includes(id))
  const atelier = ateliers[id]
  assert.deepEqual([...atelier.order].sort(),[1,2,3])
  for (const [options,word] of atelier.sounds) assert.ok(options.split(' / ').includes(word))
  for (const word of atelier.lexicon) {
    const entry = greetingWords.find(item=>item.word===word)
    assert.ok(entry && existsSync(root+'/public'+entry.image),word)
  }
  assert.deepEqual([...lesson.order].sort(),[1,2,3,4])
  assert.ok(lesson.order.includes(lesson.listenImage))
  for (const n of [...lesson.order,'a','b','c','transfert',...(id==='ecole'?['sam']:[])]) {
    assert.ok(existsSync(root+'/public/lib/images/fle/fide/'+id+'-'+n+'.webp'))
    const hash = situationsA1[id+'-'+n]
    assert.match(hash,/^[0-9a-f]{64}$/)
    assert.ok(!originals.has(hash),id)
    originals.add(hash)
  }
}

assert.deepEqual(ready.identite,Object.keys(identity))
assert.ok(workshops.portraits)
for (const [id,lesson] of Object.entries(workshops)) {
  for (const order of [lesson.order ?? [3,1,4,2], lesson.dialogue.order]) {
    assert.deepEqual([...order].sort(),[1,2,3,4])
  }
  for (const [options,answer] of lesson.listen.sounds) assert.ok(options.split(' / ').includes(answer))
  if (missions.has(id) || id==='canari') {
    assert.equal(new Set(lesson.scenes).size,4)
    const m=missions.get(id)?.item
    if (m) {
      assert.notEqual(m.answer,m.alternative,id)
      for(const field of [m.question,m.answer,m.alternative,m.detail]) assert.ok(field && lesson.listen.script.includes(field),id)
    }
  }
  if (withoutArt.has(id)) continue
  for (const n of [1,2,3,4,'a','b','c','transfert']) {
    const hash=registry['situations'+scenarios[id].level][id+'-'+n]
    assert.match(hash,/^[0-9a-f]{64}$/)
    assert.ok(!originals.has(hash),id+'-'+n)
    originals.add(hash)
  }
}
