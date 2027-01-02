const assert=require('node:assert/strict')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=p=>load(root+'/src/fle/'+p)
const {writingType,writingIndices,firstWriting,writtenChoices,extraWriting,writtenOrder}=get('documents')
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
for (const topic of Object.keys(get('fide/propositions.json')).filter(u=>u.startsWith('fle-b1-'))) topics.push([topic,topic])
for (const [topic,unit] of topics) {
  const domain=topic.slice(0,6)
  const activity=fleTypes.find(t=>t.topic===topic && (unitFor(t) || topic)===unit)
  const block={...defaultPage(domain),topic,exerciseType:activity.id}
  const menu=selectionFor(domain,block)
  const picks=comprehensionPicks(menu,block,'PE').slice(0,2)
  const first=firstWriting(unit)
  const {PE,PE2,PE3}=writingPicks(menu,block)
  if (domain!=='fle-b1') {
    assert.deepEqual(picks.map(p=>p.scenario),[first,first+1],unit)
    assert.equal(PE[0].scenario,first,unit)
    assert.equal(PE3[0].scenario,first+1,unit)
  }
  const all=[...PE,...PE2,...PE3].map(p=>p.scenario)
  assert.equal(new Set(all).size,all.length,unit)
  assert.deepEqual(all.sort((a,b)=>a-b),writingIndices(unit).sort((a,b)=>a-b),unit)
  for(const group of [PE,PE2,PE3]) assert.ok(group.length>=2,unit+' '+group[0]?.id)
  const selected=[PE[0],PE2[0],PE3[0]]
  const pages=selectedFlePages(domain,block,selected,()=>({}))
  const faces=buildWorksheets(pages,37).map(s=>s.items[0].flePage.dossier)
  assert.deepEqual(faces.map(f=>f.unit),[unit,unit,unit],unit)
  assert.deepEqual(faces.map(f=>f.options.scenario),selected.map(p=>p.scenario),unit)
  for (const [index,face] of faces.entries()) {
    const mode=['prompt','sms','email'][index]
    const item=menu.items.find(i=>i.id===selected[index].id)
    for(const sameUnit of [true,false]) {
      const direct=selectFleOption(domain,block,item,sameUnit).fleDossier
      assert.equal(direct.scenario,selected[index].scenario,unit)
    }
    assert.equal(face.options.writingMode,mode,unit)
    assert.equal(selectionFor(domain,pages[index]).current.id,item.id,unit)
    const next=redrawDossier(face.options,1,0,undefined,unit)
    assert.notEqual(next.scenario,face.options.scenario,unit)
    assert.equal(writingType(unit,next.scenario),mode,unit)
    const html=renderToStaticMarkup(createElement(ScenarioFields,{options:face.options,unit,level:domain.slice(-2),update:()=>{}}))
    assert.ok(html.includes(['Type 1 · Consigne seule','Type 2 · WhatsApp','Type 3 · E-mail'][index]),unit+' '+mode)
    const student=render(face)
    assert.equal(student.includes('data-prompt="true"'),index===0,unit)
    assert.equal(student.includes('fd-bubble'),index===1,unit)
    assert.equal(html.includes('Image du message WhatsApp'),index===1,unit)
    if (mode==='sms') {
      const custom={...face,options:{...face.options,writingPhoto:'/lib/images/vocabulaire/maison/table.webp'}}
      const removed={...face,options:{...face.options,writingPhoto:''}}
      for (const correction of [false,true]) {
        assert.match(render(custom,correction),/class="fd-attached-photo" src="[^"]+table.webp"/,unit)
        assert.doesNotMatch(render(removed,correction),/fd-attached-photo/,unit)
      }
      assert.equal(redrawDossier(custom.options,1,0,undefined,unit).writingPhoto,undefined,unit)
    }
    assert.equal(student.includes('fd-mail-fields'),index===2,unit)
    assert.ok(render(face,true).includes('Exemple de réponse'))
  }
}
console.log(topics.length,'menus avec énoncé encadré, WhatsApp et e-mail vérifiés')
