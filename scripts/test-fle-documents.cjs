const assert=require('node:assert/strict')
const fs=require('node:fs')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=path=>load(root+'/src/fle/'+path)
const {extraWriting,extraReading,writtenChoices}=get('documents')
const {scenarioCount}=get('scenarios/count')
const {ScenarioPage}=get('scenarios/ScenarioPage')
const {scenePool}=get('comprehension/scenarios')
const {writingVersion}=get('ecriture/bank')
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
        assert.equal(pool.defaults.length,4,key)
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
        assert.doesNotMatch(student,/Exemple de réponse/,key)
        assert.match(teacher,/Exemple de réponse/,key)
        assert.ok(render(unit,part,i,true,true).includes('Exemple de réponse'),key)
      }
    })
  }
}
for (const unit of ['salutations','identite','nationalites','metiers','descriptionLieu','portrait','caractere']) {
  const items=writtenChoices(unit,'PE')
  for(const genre of ['situation','mail','sms'])assert.ok(items.filter(item=>item.genre===genre).length>=10,unit+'/'+genre)
}
for(const type of ['advert','news','notice','mail','sms','announcement'])assert.ok(formats.has(type),type)
assert.match(render('salutations','CE',10,false),/Messages envoyés/)
assert.match(render('salutations','CE',0,false),/gs-speakers/)
console.log(units.length,'sous-thèmes contrôlés,',readings.size,'lectures et',writings.size,'productions supplémentaires distinctes')
