const assert = require('node:assert/strict')
const { existsSync } = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root+'/src/fle/catalog')
const { unitFor } = load(root+'/src/fle/dossier/parcours')
const { redrawDossier } = load(root+'/src/fle/dossier/worksheet')
const { fleMenu } = load(root+'/src/fle/activity-menu')
const { speakingStories } = load(root+'/src/fle/scenarios/speakingStories')
const { ScenarioPage } = load(root+'/src/fle/scenarios/ScenarioPage')
const { productionAssessment } = load(root+'/src/fle/ProductionAssessment')
const { selectedFlePages, comprehensionPicks, selectionFor } = load(root+'/src/components/generator/fle-selection')
const { defaultPage } = load(root+'/src/math/catalog')
const { buildWorksheets } = load(root+'/src/math/generate')
const units=new Set(), models=new Set(), titles=new Set(), media=new Set()

for (const type of fleTypes) {
  if (!type.topic.startsWith('fle-a1-')) continue
  const unit=unitFor(type)
  if (units.has(unit)) continue
  units.add(unit)
  const block={...defaultPage('fle-a1'),topic:type.topic,exerciseType:type.id}
  const menu=fleMenu(type,block)
  const cards=comprehensionPicks(menu,block,'PO')
  const picks=comprehensionPicks(menu,block,'PO2')
  assert.ok(cards.length && cards.every(p=>p.id!=='PO2'),unit)
  const total=10+({'a1-l02':5,etatCivil:4,parente:5}[unit] ?? 0)
  assert.deepEqual(picks, Array.from({length:total},(_,scenario)=>({id:'PO2',scenario})),unit)
  const stories=speakingStories(unit)
  assert.equal(stories.length,total,unit)
  if(total>10) {
    const oldTitles=require('../src/fle/scenarios/reperes-po-a1.json')[unit].map(row=>row[0])
    assert.deepEqual(stories.slice(10-oldTitles.length,10).map(s=>s.title),oldTitles)
  }
  const pages=selectedFlePages('fle-a1',block,picks,()=>({}))
  const saved=JSON.parse(JSON.stringify(pages))
  assert.equal(selectionFor('fle-a1',saved[0]).current.id,'PO2',unit)
  const sheets=buildWorksheets(saved,42)
  assert.equal(sheets.length,total,unit)
  for (const [i,story] of stories.entries()) {
    const label=unit+' · '+story.title
    const face=sheets[i].items[0].flePage.dossier
    assert.equal(face.options.poMode,'scenes',label)
    assert.equal(face.options.scenario,i,label)
    assert.equal(face.cardSide,undefined,label)
    assert.ok(productionAssessment(sheets[i]).title.endsWith(story.title),label)
    const next=redrawDossier(face.options,1024,0,undefined,unit)
    assert.ok(next.scenario!==i && stories[next.scenario],label)
    assert.ok(story.model && !models.has(story.model),label)
    models.add(story.model)
    assert.ok(story.title && !titles.has(story.title),label)
    titles.add(story.title)
    const frames=story.images ?? story.cues
    assert.equal(frames.length,4,label)
    assert.equal(new Set(frames).size,4,label)
    assert.ok(frames.every(frame=>frame?.trim()),label)
    for (const image of story.images ?? []) {
      assert.ok(!media.has(image) && existsSync(root+'/public'+image),image)
      media.add(image)
    }
    for (const correction of [false,true]) {
      const html=renderToStaticMarkup(createElement(ScenarioPage,{face,level:'A1',correction}))
      assert.ok(html.includes('tcf-timeline is-csc'),label)
      assert.equal(html.match(/class="tcf-timeline-step"/g)?.length,4,label)
      assert.equal((html.match(/<img /g) ?? []).length,story.images?4:0,label)
      assert.equal(html.includes('Exemple de réponse'),correction,label)
    }
  }
}
assert.equal(units.size,85)
assert.equal([...media].filter(image=>image.startsWith('/lib/images/tcf/po/a1/')).length,304)
console.log(units.size+' sous-thèmes · '+models.size+' scénarios · '+media.size/4+' séries illustrées.')
