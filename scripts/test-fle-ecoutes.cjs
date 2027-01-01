const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root + '/src/fle/catalog')
const { fleMenu } = load(root + '/src/fle/activity-menu')
const { vocabulary, wordBank } = load(root + '/src/fle/dossier/parcours')
const { documentsFor, listeningOrder, recordings } = load(root + '/src/fle/co/media')
const { documentPool } = load(root + '/src/fle/co/document')
const { scripts, supports } = load(root + '/src/fle/co/banque')
const { readingLevel } = load(root + '/src/fle/documents/lectures/support')
const byLevel = Object.fromEntries(['a1','a2','b1'].map(level=>[
  'fle-'+level, load(root + '/src/fle/co/banque-'+level).default,
]))
const bySource=new Map(Object.values(scripts).flat().filter(s=>s.src).map(s=>[s.src,s]))
const { audioGroup } = load(root + '/src/fle/vocabulaire/groupe')
const { listeningSet, priorityScenes, listeningScenes } = load(root + '/src/fle/listening-set')
const { sceneRevisionFor, revisedSceneUnits } = load(root + '/src/fle/co/scene-revision')
const { sceneTopics } = load(root + '/src/fle/co/scenes-missions')
const { listeningCode, Listening } = load(root + '/src/fle/co/Listening')
const { redrawDossier } = load(root + '/src/fle/dossier/worksheet')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { selectedFlePages, comprehensionPicks, selectionFor } = load(root + '/src/components/generator/fle-selection')
const { defaultPage } = load(root + '/src/math/catalog')
const { buildWorksheets } = load(root + '/src/math/generate')
const { limits } = load(root + '/src/fle/entrainement/progression')
const { describe } = load(root + '/src/fle/entrainement/lexique')
const checked = new Set(), documents = new Set()
const formats = ['Dialogue','Annonce','Présentation et récit','Émission de radio','Publicité','Message vocal','Consignes']
const coverage = []
let questions=0
// Conserver l’ordre des pistes historiques et les restaurer même si leur
// contenu figure dans une autre source sonore.
const original=documentsFor('salutations').slice(0,7).map(d=>d.code)
assert.deepEqual(original,[106,278,274,219,36,276,277])
for (const start of [0,1,2,5]) {
  const indices=listeningOrder('salutations',start)
  assert.equal(indices[0],start)
  assert.equal(indices.filter(i=>i===1 || i===5).length,1)
  assert.equal(indices.filter(i=>i===0 || i===2).length,1)
}

for (const activity of fleTypes) {
  const domain=activity.topic.slice(0,6)
  const block={...defaultPage(domain),topic:activity.topic,exerciseType:activity.id}
  const menu=fleMenu(activity,block)
  const unit=menu.unit || menu.topic
  if (checked.has(unit)) continue
  checked.add(unit)
  const picks=['CO','CO2'].map(skill=>comprehensionPicks(menu,block,skill)[0])
  assert.deepEqual(picks.map(p=>p?.id),['CO','CO2'],unit)
  const pages=selectedFlePages(domain,block,picks,()=>({}))
  assert.deepEqual(pages.map(p=>selectionFor(domain,p).current.id),['CO','CO2'],unit)
  const sheets=buildWorksheets(pages,42)
  assert.deepEqual(sheets.map(p=>p.items[0].flePage.dossier.options.coMode),['document','scenes'],unit)
  assert.equal(sheets[1].items[0].flePage.dossier.options.sceneRevision,sceneRevisionFor(unit),unit)
  const bank=documentsFor(unit)
  const levelBank=byLevel[readingLevel(unit)]
  // Les pages chargées isolément conservent l’ordre et les QR des fiches mixtes.
  assert.deepEqual(levelBank.supportsFor(unit)?.map(s=>s.id),supports[unit]?.map(s=>s.id),unit)
  for (const doc of bank) {
    assert.deepEqual(levelBank.recordedScript(doc.src),bySource.get(doc.src),unit+' · '+doc.title)
  }
  assert.ok(bank.every(d=>d && formats.includes(d.genre)),unit)
  assert.equal(new Set(bank.map(d=>d.src)).size,bank.length,unit)
  const indices=listeningOrder(unit)
  const genres=indices.map(i=>bank[i].genre)
  assert.ok(indices.length>=10,unit)
  if (['a2-l01','achatA2','paiementA2','livraisonA2','savA2','a2-l02','autoA2','locationAutoA2',
    'a2-l03','visiteA2','demenagementA2','a2-l04','sejourA2','banqueA2','forfaitA2',
    'reportageA2','a2-l05'].includes(unit)) {
    for (const format of formats) assert.equal(genres.filter(g=>g===format).length,10,unit+' · '+format)
    assert.equal(picks[0].track,indices[0],unit)
    assert.equal(sheets[0].items[0].flePage.dossier.options.track,indices[0],unit)
    const legacy=bank.findIndex((_,i)=>!indices.includes(i))
    assert.ok(legacy>=0,unit)
    assert.equal(listeningOrder(unit,legacy)[0],legacy,unit)
    assert.equal(listeningCode(unit,{part:'CO',coMode:'document',track:legacy}),'document.'+bank[legacy].code)
    assert.ok(indices.includes(redrawDossier({part:'CO',coMode:'document',track:legacy},80,1,undefined,unit).track))
  }
  const count=new Set(genres).size
  assert.ok(count>=3,unit)
  assert.equal(new Set(genres.slice(0,count)).size,count,unit)
  coverage.push({unit,total:indices.length,...Object.fromEntries(formats.map(f=>[f,genres.filter(g=>g===f).length]))})
  for(const [i,{code,src}] of bank.entries()){
    if(documents.has(code))continue
    documents.add(code)
    const pool=documentPool(unit,i)
    assert.equal(pool.key,'document.'+code)
    assert.ok(pool.questions.length>=4,unit)
    questions+=pool.questions.length
    const manuscript=bySource.get(src)
    if(manuscript)assert.equal(pool.questions.length,manuscript.questions.length,src)
    assert.equal(pool.defaults.length,pool.questions.length)
    for(const [index,q] of pool.questions.entries()){
      assert.ok(q.prompt.trim() && q.answer.trim(),src)
      const row=manuscript?.questions[index]
      if(manuscript?.openQuestions && row?.length===2){
        assert.equal(q.initial,'lignes',src)
        assert.deepEqual([q.prompt,q.answer],row,src)
        assert.deepEqual(q.choices,[],src)
      }else{
        assert.ok(q.choices.length>=3 && q.choices.every(c=>c.text.trim()),src)
        assert.equal(q.choices.filter(c=>c.correct).length,1,src)
      }
    }
    const tracks=audioGroup(pool.key).tracks
    assert.equal(tracks.filter(t=>t===src).length,2)
    for(const t of tracks)assert.ok(existsSync(root+'/public'+t),t)
  }
  for (let seed=0;seed<12;seed++){
    const {clips,pictures,selection}=listeningSet(seed,unit,sceneRevisionFor(unit))
    const {tracks}=audioGroup(selection)
    assert.equal(new Set(pictures).size,6)
    assert.equal(new Set(clips.map(c=>c.src)).size,4)
    assert.match(tracks[0],/ex4-intro/)
    for(const c of clips){
      assert.ok(pictures.includes(c.image))
      assert.equal(tracks.filter(t=>t===c.src).length,2)
    }
    for(const path of [...pictures,...tracks])assert.ok(existsSync(root+'/public'+path),path)
  }
  const counts={portrait:15,caractere:15,dateInvitation:13,mois:12,saisons:12,heureInvitation:12}
  if(counts[unit]){
    const words=vocabulary(activity.lesson,unit)
    assert.equal(words.length,counts[unit],unit)
    for (const w of wordBank(activity.lesson,unit))assert.ok(existsSync(root+'/public'+w.image),w.image)
    const range=limits(words.map(describe),48,{ids:[48],subject:'vocabulaire',sequence:'a1'})
    assert.equal(range.value,10,unit)
    assert.equal(range.max,Math.min(words.length,12),unit)
  }
}
assert.ok(audioGroup('dialogues.0134'))
assert.equal(recordings.size,documents.size)
assert.equal(new Set([...recordings.values()].map(d=>d.src)).size,recordings.size)
assert.ok(coverage.every(c=>c.Dialogue>0))
if (process.argv.includes('--coverage')) console.table(coverage)
console.log(checked.size,'sous-thèmes,',documents.size,'documents et',questions,'questions vérifiés')
console.log('Documents distincts par sous-thème',Math.min(...coverage.map(row=>row.total)),'à',Math.max(...coverage.map(row=>row.total)))
for (const format of formats) {
  console.log(format,coverage.filter(row=>row[format]>0).length,'sous-thèmes couverts, dont',
    coverage.filter(row=>row[format]>=10).length,'avec au moins 10 documents')
}


// Les mêmes graines doivent rouvrir les mêmes pistes sur les fiches existantes.
for(const [unit,qr] of Object.entries({
  salutations:'35-112-110-49',metiers:'110-43-202-138','a1-l03':'125-43-202-134',
  'a1-l05':'61-105-138-110','a1-l09':'110-43-202-138','fle-b1-l09':'42-108-0-133',
  'a2-l01':'105-11-133-110','a2-l02':'124-105-135-110','a2-l03':'138-105-140-110','a2-l04':'110-11-133-105',
})){
  const old={part:'CO',coMode:'scenes',draw:111}
  assert.equal(listeningCode(unit,old),'scenes.'+qr,unit)
  const next=redrawDossier(old,80,1,undefined,unit)
  assert.equal(next.sceneRevision,sceneRevisionFor(unit))
  assert.equal(listeningCode(unit,next),listeningSet(112,unit,sceneRevisionFor(unit)).selection)
  if(!sceneTopics[unit])assert.deepEqual(listeningSet(111,unit,1),listeningSet(111,unit))
}
assert.equal(listeningCode('a1-l09',{part:'CO',coMode:'scenes',draw:111,sceneRevision:1}),'scenes.110-43-202-138')
assert.deepEqual(sceneTopics['a1-l09'].focus,[605,606,607,608,609])
assert.equal(new Set(listeningScenes.map(s=>s.code)).size,listeningScenes.length)
const grammaireSources = new Map(['ecoutes-a1-scenes','mobile-a2-scenes'].flatMap(name=>
  require('../docs/grammaire/implementation/'+name+'.json').sources.map(source=>[source.audio,source])))
for (const {src,image,label} of require('../src/fle/co/scenes-grammaire.json')) {
  const source=grammaireSources.get(src)
  assert.equal(source?.image,image,src)
  assert.equal(source?.label,label,src)
}
// Un QR peut mélanger des codes à un, deux, trois et quatre chiffres.
const composite=[0,16,327,1200].map(id=>listeningScenes.find(s=>s.code===id).src)
assert.deepEqual(audioGroup('scenes.0-16-327-1200').tracks.filter(t=>composite.includes(t)),composite.flatMap(t=>[t,t]))
for(const clip of listeningScenes)for(const file of [clip.src,clip.image])assert.ok(existsSync(root+'/public'+file),file)
for(const [unit,{focus}] of Object.entries(sceneTopics)){
  const ids=priorityScenes(unit), available=new Set(ids), heard=new Set()
  assert.ok(available.size>=10,unit)
  assert.equal(ids.length,available.size,unit)
  for(let draw=0;draw<200;draw++){
    const {clips,pictures,selection}=listeningSet(draw,unit,sceneRevisionFor(unit))
    assert.equal(new Set(pictures).size,6,unit)
    assert.equal(new Set(clips.map(c=>c.group)).size,4,unit)
    assert.ok(clips.filter(c=>focus.includes(c.code)).length>=2,unit)
    const options={part:'CO',coMode:'scenes',draw,sceneRevision:sceneRevisionFor(unit)}
    assert.equal(listeningCode(unit,options),selection)
    const {tracks}=audioGroup(selection)
    for(const clip of clips){
      heard.add(clip.code)
      assert.equal(tracks.filter(s=>s===clip.src).length,2,unit)
    }
    if(draw===0){
      for(const correction of [true,false]){
        const html=renderToStaticMarkup(createElement(Listening,{face:{unit,options},correction}))
        const figures=html.match(/<figure>.*?<\/figure>/g)
        assert.equal(figures.length,6,unit)
        for(const [i,image] of pictures.entries()){
          const n=clips.findIndex(c=>c.image===image)
          assert.ok(figures[i].includes(image))
          assert.ok(figures[i].includes(correction ? n<0 ? 'Sans numéro' : 'Dialogue '+(n+1) : 'class="gs-number">N° <span></span>'))
        }
      }
    }
  }
  assert.deepEqual(heard,available,unit)
}
console.log('Tirages thématiques, images, anciens QR et corrigés vérifiés sur',Object.keys(sceneTopics).length,'sous-thèmes.')

// Les nouveaux dialogues thématiques ne doivent pas remplacer le tirage figé en version 1.
assert.equal(revisedSceneUnits.size,139)
for (const unit of revisedSceneUnits) {
  assert.equal(sceneRevisionFor(unit),2)
  for (const draw of [0,1,17,111,375]) {
    assert.deepEqual(listeningSet(draw,unit,1),listeningSet(draw,unit,0),unit)
    const options = redrawDossier({part:'CO',coMode:'scenes',draw,sceneRevision:1},80,1,undefined,unit)
    assert.equal(options.sceneRevision,2,unit)
    const pool = priorityScenes(unit)
    const {clips,pictures} = listeningSet(draw+1,unit,2)
    assert.ok(clips.every(clip=>pool.includes(clip.code)),unit)
    assert.ok(pictures.every(image=>listeningScenes.some(s=>pool.includes(s.code)&&s.image===image)),unit)
  }
}

const {editScene,moveScene,sceneChoices}=load(root+'/src/fle/co/scene-choices')
const {ListeningFields}=load(root+'/src/fle/co/Listening')
const {sources}=require('../src/tcf/association-image-themes.json')
const {localMissions}=load(root+'/src/fle/voix-provisoires')
const catalogue=sceneChoices('a1-l02').catalogue
for (const source of sources) assert.ok(catalogue.some(c=>c.src===source.audio),source.audio)
for (const {src,units} of localMissions.values()){
  for(const unit of units)assert.ok(sceneChoices(unit).theme.some(c=>c.src===src),unit+' · '+src)
}
for(const unit of ['nationalites','a1-l02','a2-l01','fle-b1-l01']){
  const options={part:'CO',coMode:'scenes',draw:29,sceneRevision:sceneRevisionFor(unit)}
  const original=listeningSet(options.draw,unit,options.sceneRevision)
  const moved=moveScene(original.rows,0,5)
  const custom=rows=>listeningSet(options.draw,unit,options.sceneRevision,JSON.parse(JSON.stringify(rows)))
  assert.deepEqual(custom(moved).pictures,[...original.pictures.slice(1),original.pictures[0]])
  assert.equal(custom(moved).selection,original.selection)
  const second=moved.findIndex(row=>row.slot===2),decoy=moved.findIndex(row=>row.slot===5)
  const replacement=sceneChoices(unit).theme.find(c=>!original.pictures.includes(c.image))
  assert.ok(replacement,unit)
  const swapped=editScene(moved,decoy,replacement.code,2)
  const saved={...options,sceneRows:swapped}
  assert.equal(swapped[second].slot,5)
  assert.equal(custom(swapped).clips[1].src,replacement.src)
  const qr=listeningCode(unit,saved)
  assert.notEqual(qr,original.selection)
  const {tracks}=audioGroup(qr)
  assert.deepEqual(tracks.filter(src=>listeningScenes.some(c=>c.src===src)),custom(swapped).clips.flatMap(c=>[c.src,c.src]))
  assert.ok(!tracks.includes(original.clips[1].src))
  const face={unit,options:saved}
  const answer=renderToStaticMarkup(createElement(Listening,{face,correction:true}))
  const cards=answer.match(/<figure>.*?<\/figure>/g)
  assert.equal(cards.length,6)
  assert.ok(cards[decoy].includes(replacement.image)&&cards[decoy].includes('Dialogue 2'))
  assert.ok(cards[second].includes('Sans numéro'))
  const fields=renderToStaticMarkup(createElement(ListeningFields,{unit,options:saved,update:()=>{}}))
  assert.equal((fields.match(/aria-label="Modifier la scène/g)||[]).length,6)
  assert.equal((fields.match(/aria-label="Écouter · Dialogue/g)||[]).length,4)
  assert.ok(fields.includes('Leurre 1') && fields.includes('Leurre 2'))
  assert.deepEqual(custom([...moved.slice(0,5),moved[0]]),original)
  assert.deepEqual(custom(editScene(moved,0,moved[1].code,1)),original)
  assert.equal(redrawDossier(saved,4,0,undefined,unit).sceneRows,undefined)
}
console.log('CO type 2 ·',catalogue.length,'scènes, positions, leurres, MP3, QR et corrigés contrôlés.')
