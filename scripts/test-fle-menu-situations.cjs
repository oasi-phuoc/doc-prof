const assert = require('node:assert/strict')
const { root, load } = require('./gattegno-loader.cjs')
const { fleTypes } = load(root + '/src/fle/catalog')
const { unitFor } = load(root + '/src/fle/dossier/parcours')
const { categories, fleMenu } = load(root + '/src/fle/activity-menu')

assert.deepEqual(categories, ['Vocabulaire', 'Grammaire', 'Communication', 'Mise en situation'])
const seen = new Set()
const levels = new Set()
const { selectedFlePages, fleExerciseChoices } = load(root + '/src/components/generator/fle-selection')
const { defaultPage } = load(root + '/src/math/catalog')
const { buildWorksheets } = load(root + '/src/math/generate')
const { isFleGuide } = load(root + '/src/fle/folio')
const { titles } = load(root + '/src/fle/fide/catalogue')
const ready = { 'a1-l10':'retour', tenue:'retour', voiture:'vue', savA2:'retour', autoA2:'vue' }
const checked = new Set()
const { WorksheetPrintDocument } = load(root + '/src/components/generator/WorksheetPrintDocument')
const { DEFAULT_INSTITUTIONAL } = load(root + '/src/components/math/PrintDocumentChrome')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { existsSync } = require('node:fs')
for (const type of fleTypes) {
  const key = type.topic + ':' + unitFor(type)
  if (seen.has(key)) continue
  seen.add(key)
  const block = { topic: type.topic, exerciseType: type.id }
  const menu = fleMenu(type, block)
  levels.add(type.topic.slice(4, 6))
  assert.ok(menu.situations.grammar,key)
  assert.equal(menu.situations.available, titles[ready[menu.unit]], key)
  assert.ok(menu.situations.planned.length + Number(!!menu.situations.available) >= 4,key)
  const choices = fleExerciseChoices(menu).items.filter(item=>item.category==='Mise en situation')
  const id = ready[menu.unit]
  if (!id) {
    assert.ok(menu.pending,key)
    assert.deepEqual(choices,[],key)
  } else {
    checked.add(menu.unit)
    assert.deepEqual(choices.map(i=>i.label),[titles[id]])
    const domain = type.topic.slice(0,6)
    const pages = selectedFlePages(domain,{...defaultPage(domain),...block},[{id:choices[0].id}],()=>({}))
    assert.equal(pages.length,1)
    const sheets = buildWorksheets(JSON.parse(JSON.stringify(pages)),42)
    assert.equal(sheets.length,8)
    for (const withCorrections of [false,true]) {
      const revision = { worksheets:sheets, pairs:null, withCorrections, seed:42, imageSources:{}, fontScale:1,
        chromeProps:{ institutional:DEFAULT_INSTITUTIONAL, evalMode:false, documentTotalPoints:0, pointsPerQuestion:1 } }
      const html = renderToStaticMarkup(createElement(WorksheetPrintDocument,{revision,exporting:true}))
      const printed = html.split('class="worksheet-sheet').slice(1)
      assert.equal(printed.length,withCorrections ? 14 : 6)
      assert.equal(html.includes('Plan de cours'),withCorrections)
      if (withCorrections) assert.ok(printed.at(-1).includes('Observation individuelle'))
      for (let n=1;n<=4;n++) {
        const path = '/lib/images/fle/fide/'+id+'-'+n+'.webp'
        assert.ok(printed[0].includes(path) && existsSync(root+'/public'+path),path)
      }
    }
    assert.deepEqual(sheets.map(isFleGuide),[false,false,false,false,false,false,true,true])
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
assert.equal(Object.keys(additions).length,153)
for (const unit of Object.keys(additions)) {
  const { grammar, planned, available } = situationsFor(unit,'')
  assert.ok(grammar,unit)
  const count = planned.length + Number(!!available)
  assert.ok(count >= 4 && count <= 5,unit)
  if (available) expected.push([grammar,available,'Disponible'])
  planned.forEach((task,index)=>{
    assert.ok(task && !unique.has(task) && !Object.values(titles).includes(task),task)
    unique.add(task)
    expected.push([available || index ? '' : grammar,task,'À concevoir'])
  })
}
assert.equal(catalogueRows.length,expected.length)
catalogueRows.forEach((row,index)=>assert.deepEqual(row.split('|').slice(2,5).map(s=>s.trim()),expected[index]))
console.log(expected.length,'situations vérifiées, dont',unique.size,'à concevoir')
