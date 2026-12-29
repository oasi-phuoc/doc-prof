const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root + '/src/fle/catalog')
const { fleMenu } = load(root + '/src/fle/activity-menu')
const { vocabulary, wordBank } = load(root + '/src/fle/dossier/parcours')
const { documentsFor } = load(root + '/src/fle/co/media')
const { documentPool } = load(root + '/src/fle/co/document')
const { audioGroup } = load(root + '/src/fle/vocabulaire/groupe')
const { listeningSet } = load(root + '/src/fle/listening-set')
const { selectedFlePages, comprehensionPicks, selectionFor } = load(root + '/src/components/generator/fle-selection')
const { defaultPage } = load(root + '/src/math/catalog')
const { buildWorksheets } = load(root + '/src/math/generate')
const { limits } = load(root + '/src/fle/entrainement/progression')
const { describe } = load(root + '/src/fle/entrainement/lexique')
const checked = new Set(), documents = new Set()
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
  for(const [i,{code,src}] of documentsFor(unit).entries()){
    if(documents.has(code))continue
    documents.add(code)
    const pool=documentPool(unit,i)
    assert.ok(pool.questions.length>=4,unit)
    assert.equal(pool.defaults.length,pool.questions.length)
    assert.ok(pool.questions.every(q=>q.answer && q.choices.filter(c=>c.correct).length===1),src)
    const tracks=audioGroup(pool.key).tracks
    assert.equal(tracks.filter(t=>t===src).length,2)
    for(const t of tracks)assert.ok(existsSync(root+'/public'+t),t)
  }
  for (let seed=0;seed<12;seed++){
    const {clips,pictures,selection}=listeningSet(seed,unit)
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
  const counts={portrait:12,caractere:15,dateInvitation:11,mois:12,saisons:12,heureInvitation:12}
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
console.log(checked.size,'sous-thèmes et',documents.size,'documents vérifiés')
