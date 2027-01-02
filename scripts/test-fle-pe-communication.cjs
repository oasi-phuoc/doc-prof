const assert=require('node:assert/strict')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=p=>load(root+'/src/fle/'+p)
const {writingType,firstWriting,writtenChoices,extraWriting,writtenOrder}=get('documents')
const {ScenarioPage}=get('scenarios/ScenarioPage')
const {writtenPractice}=get('scenarios/production-practice')
const {communicationTasks}=get('documents/communication')
const units=Object.keys(get('fide/propositions.json')).filter(u=>communicationTasks(u).length)
const render=(face,correction=false)=>renderToStaticMarkup(createElement(ScenarioPage,{face,correction}))
const seen=new Set()
for(const unit of units) {
  const first=firstWriting(unit)
  const choices=writtenChoices(unit,'PE')
  assert.deepEqual(writtenOrder(unit,'PE',first).slice(0,2),[first,first+1],unit)
  const tasks=communicationTasks(unit)
  assert.equal(tasks.length%2,0)
  tasks.forEach(({format,row,from},offset)=>{
    const scenario=first+offset
    assert.equal(choices[scenario].format,format,unit)
    const face={unit,part:'PE',options:{part:'PE',scenario,writingRevision:1}}
    const sheet=render(face)
    const text=sheet.replace(/<[^>]+>/g,'')
    assert.ok(!seen.has(row[3]),row[3])
    seen.add(row[3])
    assert.ok(text.includes(row[3]),unit+' '+text)
    assert.ok(!text.includes(row[4]))
    assert.ok(render(face,true).includes(row[4]))
    assert.doesNotMatch(text,/Indice :|Autre information|\bundefined\b|À vous d’écrire|Situation \d/)
    if (format==='prompt') {
      assert.equal(text,'Production écrite'+row[3])
    } else {
      assert.ok(text.includes(from) && text.includes(row[0]) && text.includes(row[1]),unit)
      assert.ok(text.indexOf(row[1])<text.indexOf(row[3]))
    }
    const {pool}=writtenPractice(face)
    const values=pool.values[0].map(v=>v+' modifié')
    face.options.practice={key:pool.key,ids:[0],edits:{0:{values}}}
    face.options.advanced=true
    const edited=render(face,true).replace(/<[^>]+>/g,'')
    for(const value of values) assert.ok(edited.includes(value),value)
    assert.deepEqual(extraWriting(unit,scenario).row,row)
  })
}
const index=writtenChoices('descriptionLieu','PE').findIndex(r=>r.title==='Le coin de notre photo')
assert.match(render({unit:'descriptionLieu',part:'PE',options:{scenario:index}}),/class="fd-bubble"><img[^>]+chalet-au-bord-d-un-lac/)
const zoe=render({unit:'descriptionLieu',part:'PE',options:{scenario:7,writingRevision:1}})
assert.match(zoe,/Zoé/)
assert.doesNotMatch(zoe,/Indice :/)
console.log(units.length,'sous-thèmes et',seen.size,'productions de Communication vérifiés')

// Même parcours que le bouton « Composer la fiche », y compris les salutations.
const {subthemes}=get('dossier/debut')
const {fleTypes}=get('catalog')
const {unitFor}=get('dossier/parcours')
const {defaultPage}=load(root+'/src/math/catalog')
const {buildWorksheets}=load(root+'/src/math/generate')
const {writingPicks,selectionFor,selectedFlePages,comprehensionPicks,selectFleOption}=load(root+'/src/components/generator/fle-selection')
const {redrawDossier}=get('dossier/worksheet')
const {ScenarioFields}=get('scenarios/ScenarioFields')
const topics=Object.entries(subthemes).flatMap(([topic,ids])=>ids.map(unit=>[topic,unit]))
topics.push(['fle-a1-l01','salutations'])
assert.deepEqual(units.sort(),topics.map(([,u])=>u).sort())
for (const [topic,unit] of topics) {
  const domain=topic.slice(0,6)
  const activity=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
  const block={...defaultPage(domain),topic,exerciseType:activity.id}
  const menu=selectionFor(domain,block)
  const picks=comprehensionPicks(menu,block,'PE').slice(0,2)
  const first=firstWriting(unit)
  assert.deepEqual(picks.map(p=>p.scenario),[first,first+1],unit)
  assert.equal(selectFleOption(domain,block,menu.items.find(i=>i.id==='PE')).fleDossier.scenario,first,unit)
  const {PE,PE2}=writingPicks(menu,block)
  assert.equal(PE[0].scenario,first,unit)
  assert.equal(PE2[0].scenario,first+1,unit)
  assert.deepEqual([...PE,...PE2].map(p=>p.scenario).sort((a,b)=>a-b),writtenChoices(unit,'PE').map((_,i)=>i))
  const pages=selectedFlePages(domain,block,[PE[0],PE2[0]],()=>({}))
  const faces=buildWorksheets(pages,37).map(s=>s.items[0].flePage.dossier)
  assert.deepEqual(faces.map(f=>f.unit),[unit,unit],unit)
  assert.deepEqual(faces.map(f=>f.options.scenario),[first,first+1],unit)
  for (const [index,face] of faces.entries()) {
    const mode=index?'reply':'prompt'
    const item=menu.items.find(i=>i.id===(index?'PE2':'PE'))
    const direct=selectFleOption(domain,block,item).fleDossier
    assert.equal(direct.scenario,first+index,unit)
    assert.equal(selectFleOption(domain,block,item,false).fleDossier.scenario,first+index,unit)
    assert.equal(face.options.writingMode,mode,unit)
    assert.equal(selectionFor(domain,pages[index]).current.id,item.id,unit)
    const next=redrawDossier(face.options,1,0,undefined,unit)
    assert.notEqual(next.scenario,first+index,unit)
    assert.equal(writingType(unit,next.scenario),mode,unit)
    const html=renderToStaticMarkup(createElement(ScenarioFields,{options:face.options,unit,level:domain.slice(-2),update:()=>{}}))
    assert.ok(html.includes(index?'Type 2 · Message et consigne':'Type 1 · Consigne seule'),unit)
    assert.equal(render(face).includes('fd-mail-fields'),index===1,unit)
  }
}
