const assert=require('node:assert/strict')
const fs=require('node:fs')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=path=>load(root+'/src/fle/'+path)
const {extraWriting,extraReading,readingIndices,writtenChoices,writtenOrder}=get('documents')
const {readingLevel}=get('documents/lectures/support')
const {scenarioCount}=get('scenarios/count')
const {ScenarioPage}=get('scenarios/ScenarioPage')
const {scenePool}=get('comprehension/scenarios')
const {writingVersion}=get('ecriture/bank')
const {mois,monthImages}=get('ecriture/a1/mois')
const units=Object.keys(get('fide/propositions.json'))
const readings=new Set(), writings=new Set(), formats=new Set()
const render=(unit,part,scenario,correction,advanced=false)=>{
  const options={part,scenario,advanced,...(part==='PE'&&writingVersion(unit))}
  const face={unit,part,options,index:0,count:1}
  return renderToStaticMarkup(createElement(ScenarioPage,{face,correction}))
}
for (const unit of units) {
  for (const part of ['CE','PE']) {
    const rows=writtenChoices(unit,part)
    assert.equal(scenarioCount(unit,part),rows.length)
    const ids=part==='CE' ? [...readingIndices(unit)] : rows.map((_,i)=>i)
    for(const start of [ids[0],ids.at(-1)]) {
      const order=writtenOrder(unit,part,start)
      assert.equal(order[0],start,unit)
      assert.deepEqual([...order].sort((a,b)=>a-b),[...ids].sort((a,b)=>a-b),unit)
      const types=new Set(ids.map(i=>rows[i].genre))
      assert.equal(new Set(order.slice(0,types.size).map(i=>rows[i].genre)).size,types.size,unit)
    }
    const distinct=new Set()
    rows.forEach(({title,genre},i)=>{
      const key=unit+'/'+part+'/'+i
      assert.ok(title,key)
      const reading=part==='CE' && extraReading(unit,i)
      const task=part==='PE' && extraWriting(unit,i)
      if (!reading && !task) return
      if (reading) {
        if(genre==='advert')assert.ok(reading.image && fs.existsSync(root+'/public'+reading.image[0]),key)
        const source=reading.source
        assert.ok(!distinct.has(source.support.texte),key+' doublon')
        distinct.add(source.support.texte)
        if(readings.has(source.id))return
        readings.add(source.id)
        assert.equal(typeof source.support.texte,'string',key)
        assert.ok(source.support.texte.trim(),key)
        const pool=scenePool(unit,i,false)
        assert.equal(pool.defaults.length,readingLevel(unit)==='fle-a1'?5:4,key)
        for(const q of pool.questions){
          assert.equal(q.choices.filter(c=>c.correct).length,1,key)
          assert.ok(q.prompt && q.answer,key)
        }
      }
      if (task) {
        assert.ok(!distinct.has(task.row[1]),key+' doublon')
        distinct.add(task.row[1])
        if(writings.has(task.row[1])) return
        writings.add(task.row[1])
        assert.ok(task.row.slice(0,7).every(s=>typeof s==='string' && s.trim()),key)
        if(task.image)assert.ok(fs.existsSync(root+'/public'+task.image[0]),key)
      }
      formats.add(genre)
      const student=render(unit,part,i,false)
      const teacher=render(unit,part,i,true)
      assert.doesNotMatch(student,/undefined|\[object Object\]/,key)
      if (genre!=='situation') assert.ok(student.includes('data-format="'+genre+'"'),key)
      if (task) {
        if(task.row[7]) assert.ok(student.includes('horloge-'+task.row[7]+'.webp'),key)
        assert.doesNotMatch(student,/Exemple de réponse/,key)
        assert.match(teacher,/Exemple de réponse/,key)
        assert.ok(render(unit,part,i,true,true).includes('Exemple de réponse'),key)
      }
    })
  }
}
const illustratedUnits=['vieClasse','a1-l07','campus','materiel','devoirs','inscription','tempsJournee','rituels','a1-l08','troisRepas','quotidien','outilsBureau','a1-l09','entreprise','a1-l10','cadeaux','couleurs','accessoires','matieres','tenue','a1-l02','etatCivil','parente']
for (const unit of ['salutations','identite','nationalites','metiers','descriptionLieu','portrait','caractere','dateInvitation','mois','saisons','heureInvitation','a1-l03','buffet','adresse','logements','a1-l04','a1-l05','reparateurs','pannes','a1-l06','qualites','voisinage','animaux',...illustratedUnits]) {
  const items=writtenChoices(unit,'PE')
  for(const genre of ['situation','mail','sms'])assert.ok(items.filter(item=>item.genre===genre).length>=10,unit+'/'+genre)
}
const {writingImage}=get('ecriture/a1/illustrations')
const {readingScene}=get('lectures/a1/readingScene')
for (const unit of illustratedUnits) {
  const images=new Set()
  writtenChoices(unit,'PE').forEach(({title,genre},i)=>{
    if(genre!=='situation') {
      const {row}=extraWriting(unit,i)
      // Les supports de la banque TCF n’ont qu’un niveau.
      if(row[3]===row[5]) return
      assert.notEqual(row[1],row[2],title)
      assert.notEqual(row[4],row[6],title)
      for(const advanced of [false,true]){
        const student=render(unit,'PE',i,false,advanced)
        const model=row[advanced?6:4]
        assert.ok(student.includes(row[advanced?2:1]),title)
        assert.ok(!student.includes(model),title)
        assert.ok(render(unit,'PE',i,true,advanced).includes(model),title)
      }
      return
    }
    const image=unit==='a1-l02' ? readingScene(title) : writingImage(unit,title)
    if(!image) return
    const [src,alt]=image
    assert.ok(alt.trim() && fs.existsSync(root+'/public'+src),title)
    images.add(src)
    for(const advanced of [false,true]) for(const correction of [false,true]){
      assert.ok(render(unit,'PE',i,correction,advanced).includes(src),title)
    }
  })
  assert.ok(images.size>=10,unit+' · situations illustrées')
}
assert.equal(mois.length,20)
assert.equal(new Set(Object.values(monthImages).map(([src])=>src)).size,20)
mois.forEach(([title,,context,,model],i)=>{
  const [src]=monthImages[title]
  assert.ok(fs.existsSync(root+'/public'+src),title)
  const student=render('mois','PE',i,false,true)
  assert.ok(student.includes(src) && student.includes(context),title)
  assert.ok(render('mois','PE',i,true).includes(model),title)
})
for(const type of ['advert','news','notice','mail','sms','announcement'])assert.ok(formats.has(type),type)
assert.match(render('salutations','CE',10,false),/Messages envoyés/)
assert.match(render('salutations','CE',0,false),/gs-speakers/)
console.log(units.length,'sous-thèmes contrôlés,',readings.size,'lectures et',writings.size,'productions supplémentaires distinctes')
