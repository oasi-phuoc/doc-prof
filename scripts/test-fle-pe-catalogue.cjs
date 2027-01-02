// Vérifie les sélections du générateur et les deux niveaux des productions illustrées A2 et B1.
const {test} = require('node:test')
const assert = require('node:assert/strict')
const {existsSync} = require('node:fs')
const {createElement} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const {root,load} = require('./gattegno-loader.cjs')
const get = p => load(root + '/src/fle/' + p)
const {fleTypes} = get('catalog')
const {scenarioCount} = get('scenarios/count')
const {buildWorksheets} = load(root + '/src/math/generate')
const {fleMenu} = get('activity-menu')
const {defaultPage} = load(root + '/src/math/catalog')
const {comprehensionPicks,selectionFor,selectedFlePages} = load(root + '/src/components/generator/fle-selection')
const {writtenChoices,dedicatedReplies,extraWriting,writtenOrder} = get('documents')
const {initiatives} = get('documents/initiatives')
const {ScenarioPage} = get('scenarios/ScenarioPage')
const {writtenPractice} = get('scenarios/production-practice')
const {unitFor} = get('dossier/parcours')

// Les anciens scénarios, les emprunts et la correspondance gardent leur indice.
const premieresSituations = {
  'fle-b1-l13': 41, 'fle-b1-l14': 43, 'fle-b1-l15': 41,
  'fle-b1-l10': 43, 'fle-b1-l11': 43, 'fle-b1-l12': 41,
  'fle-b1-l07': 41, 'fle-b1-l08': 43, 'fle-b1-l09': 41,
  'fle-b1-l04': 43, 'fle-b1-l05': 41, 'fle-b1-l06': 41,
  'fle-b1-l01': 43, 'fle-b1-l02': 43, 'fle-b1-l03': 43,
  'creationA2': 48, 'a2-l23': 47, 'depotA2': 47, 'a2-l24': 47,
  'boulangerieA2': 47, 'a2-l21': 47, 'candidatureA2': 47, 'a2-l22': 47,
  'pauseA2': 46, 'a2-l19': 46, 'orientationA2': 47, 'a2-l20': 47,
  'coursesA2': 45, 'a2-l17': 45, 'loyersA2': 45, 'a2-l18': 45,
  'gardeA2': 46, 'a2-l15': 46, 'parcoursSanteA2': 46, 'a2-l16': 46,
  'saladeA2': 45, 'a2-l13': 50, 'sentierA2': 50, 'a2-l14': 50,
  'menuVegetarienA2': 45, 'a2-l11': 45, 'poterieA2': 48, 'a2-l12': 48,
  'venteLivresA2': 48, 'a2-l09': 48, 'collecteA2': 48, 'a2-l10': 48,
  'salsaA2': 60, 'a2-l07': 60, 'preparatifsA2': 60, 'a2-l08': 60,
  'reportageA2': 47, 'a2-l05': 47, 'piqueNiqueA2': 60, 'a2-l06': 60,
  'a2-l04': 45, 'sejourA2': 44, 'banqueA2': 44, 'forfaitA2': 44,
  'a2-l03': 45, 'visiteA2': 45, 'demenagementA2': 45,
  'autoA2': 45, 'a2-l02': 45, 'locationAutoA2': 45,
  'a2-l01': 44, 'achatA2': 44, 'paiementA2': 44, 'livraisonA2': 44, 'savA2': 44,
}
const textes = new Set()
for (const [unit,start] of Object.entries(premieresSituations)) {
  test('PE · situations illustrées, variantes et corrigés · '+unit,()=>{
    const type=fleTypes.find(t=>(unitFor(t)||t.topic)===unit)
    const block={...defaultPage(type.topic.slice(0,6)),topic:type.topic,exerciseType:type.id}
    const menu=fleMenu(type,block)
    const level=type.lesson==='B1'?'B1':type.lesson.level
    const selections=comprehensionPicks(menu,block,'PE')
    const choix=writtenChoices(unit,'PE')
    assert.deepEqual(selections.map(p=>p.scenario).sort((a,b)=>a-b),choix.map((_,i)=>i))
    const replies=dedicatedReplies(unit)
    for(const genre of ['mail','sms'])assert.ok(replies.filter(r=>r.genre===genre).length>=10)
    replies.forEach((r,i)=>assert.equal(extraWriting(unit,start-replies.length+i),r))
    const subjects=initiatives[unit]
    assert.ok(subjects.length>=10)
    assert.equal(choix.length,start+subjects.length+get('documents/communication').communicationTasks(unit).length)
    assert.equal(new Set(subjects.map(s=>s.image[0])).size,subjects.length)
    for(const [i,s] of subjects.entries()){
      const scenario=start+i
      const {row,image:[file,alt]}=s
      assert.ok(alt&&existsSync(root+'/public'+file),file)
      assert.deepEqual(choix[scenario],{title:row[0],genre:'situation'})
      assert.equal(extraWriting(unit,scenario),s)
      assert.equal(writtenOrder(unit,'PE',scenario)[0],scenario)
      for(const text of row){
        assert.ok(text.trim()&&!textes.has(text),text)
        textes.add(text)
      }
      for(const advanced of [false,true]){
        const face={unit,part:'PE',options:{part:'PE',scenario,advanced}}
        const render=correction=>renderToStaticMarkup(createElement(ScenarioPage,{face,level,correction}))
        assert.deepEqual(writtenPractice(face).select()[0],row)
        const sheet=render(false),answer=render(true)
        for(const html of [sheet,answer]){
          assert.equal((html.match(/<img /g)??[]).length,1)
          assert.ok(html.includes(file)&&html.includes(alt))
          assert.ok(html.includes(row[advanced?2:1]),row[0])
          assert.ok(html.replace(/<[^>]*>/g,'').includes(row[advanced?5:3]),row[0])
        }
        assert.match(sheet,/class="fle-line"/)
        assert.doesNotMatch(sheet,/Exemple de réponse/)
        assert.ok(!sheet.includes(row[advanced?6:4]))
        assert.ok(answer.includes(row[advanced?6:4]))
        assert.ok(!answer.includes(row[advanced?4:6]))
      }
    }
  })
}

// Rejouer les indices historiques et les deux versions des nouveaux sujets B1.
for (const [unit,start] of Object.entries(premieresSituations)) {
  if (!unit.startsWith('fle-b1-')) continue
  test('PE B1 · fiches enregistrées et réouverture · '+unit,()=>{
    const type=fleTypes.find(t=>t.topic===unit)
    const domain='fle-b1'
    const block={...defaultPage(domain),topic:unit,exerciseType:type.id}
    const picks=comprehensionPicks(selectionFor(domain,block),block,'PE')
    const all=writtenChoices(unit,'PE')
    const originals=start===43
      ? ['Un séjour au pair','Un atelier pendant les vacances','Que choisir pour ma dernière année de lycée ?']
      : ['Opinion sur le télétravail']
    assert.equal(all[0].title,'Une demande d’aide')
    assert.equal(all[19].title,'Un bilan de fin de semaine')
    assert.deepEqual(all.slice(20,start-20),originals.map(title=>({title,genre:'mail'})))
    assert.equal(scenarioCount(unit,'PE'),all.length)
    const rows=[0,19,20,start-20,start-1,...initiatives[unit].map((_,n)=>start+n)]
    for(const scenario of rows)for(const advanced of [false,true]) {
      const pick=picks.find(p=>p.scenario===scenario)
      const pages=selectedFlePages(domain,block,[{...pick,advanced}],()=>({}))
      assert.equal(pages.length,1)
      const config=JSON.parse(JSON.stringify(pages[0]))
      const reopened=selectionFor(domain,config)
      assert.equal(comprehensionPicks(reopened,config,'PE')[0].scenario,scenario)
      const produced=buildWorksheets([config],11)
      assert.equal(produced.length,1)
      const face=produced[0].items[0].flePage.dossier
      assert.equal(face.unit,unit)
      assert.equal(face.part,'PE')
      assert.equal(face.options.advanced,advanced)
      assert.equal(face.options.scenario,scenario)
    }
  })
}
