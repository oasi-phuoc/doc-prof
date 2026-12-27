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
const { titles, ready } = load(root + '/src/fle/fide/catalogue')
const { identity } = load(root + '/src/fle/fide/identite')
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
  const unit = menu.unit || menu.topic
  const ids = ready[unit] ?? []
  assert.deepEqual(menu.situations.available,ids.map(id=>titles[id]),key)
  assert.ok(menu.situations.planned.length + ids.length >= 4,key)
  const choices = fleExerciseChoices(menu).items.filter(item=>item.category==='Mise en situation')
  assert.deepEqual(choices.map(i=>i.label),ids.map(id=>titles[id]),key)
  if (unit==='salutations' || unit==='identite') {
    assert.equal(choices.length,5)
    assert.equal(menu.situations.planned.length,0)
    const domain = type.topic.slice(0,6)
    const pages = selectedFlePages(domain,{...defaultPage(domain),...block},choices.map(({id})=>({id})),()=>({}))
    assert.deepEqual(pages.map(page=>page.fleDossier.fide),ids)
    const sheets = buildWorksheets(JSON.parse(JSON.stringify(pages)),42)
    assert.equal(sheets.length,65)
    for (const [i,sheet] of sheets.entries()) {
      const dossier = sheet.items[0].flePage.dossier
      assert.equal(dossier.options.fide,ids[Math.floor(i/13)])
      assert.equal(dossier.index,i%13)
      assert.equal(isFleGuide(sheet),i%13>=10)
    }
  }
  if (!ids.length) assert.ok(menu.pending,key)
  for (const [position,id] of ids.entries()) {
    checked.add(unit)
    const domain = type.topic.slice(0,6)
    const pages = selectedFlePages(domain,{...defaultPage(domain),...block},[{id:choices[position].id}],()=>({}))
    assert.equal(pages.length,1)
    const sheets = buildWorksheets(JSON.parse(JSON.stringify(pages)),42)
    const student = 10
    const total = id==='retour' ? 15 : 13
    assert.equal(sheets.length,total)
    for (const withCorrections of [false,true]) {
      const revision = { worksheets:sheets, pairs:null, withCorrections, seed:42, imageSources:{}, fontScale:1,
        chromeProps:{ institutional:DEFAULT_INSTITUTIONAL, evalMode:false, documentTotalPoints:0, pointsPerQuestion:1 } }
      const html = renderToStaticMarkup(createElement(WorksheetPrintDocument,{revision,exporting:true}))
      const printed = html.split('class="worksheet-sheet').slice(1)
      assert.equal(printed.length,withCorrections ? student+total : student)
      assert.equal(html.includes('Plan de cours'),withCorrections)
      for (const suffix of ['a','b','c']) {
        const url='/lib/images/fle/fide/'+id+'-'+suffix+'.webp'
        assert.ok(printed[8].includes(url) && existsSync(root+'/public'+url),url)
      }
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
        const listeningPage = id==='retour' ? 6 : identity[id]?.readFirst ? 4 : 3
        assert.ok(printed.at(-1).includes('Support d’écoute · feuille '+listeningPage))
      }
      if (unit==='identite') {
        const lesson=identity[id]
        const readPage=lesson.readFirst ? 3 : 4
        assert.ok(printed[readPage-1].includes(lesson.document.title))
        assert.ok(printed[6-readPage].includes('Les mots à l’oreille'))
        assert.ok(printed[4].includes('Notion de grammaire · '+lesson.language.title))
        assert.ok(printed[5].includes('document de la feuille '+readPage))
        assert.ok(printed[6].includes('Numérotez les quatre répliques'))
        assert.ok(printed[9].includes('/lib/images/fle/fide/'+id+'-transfert.webp'))
        if (withCorrections) {
          assert.ok(printed[15].includes(lesson.writing.draft[1]))
          assert.ok(printed[18].includes(lesson.outcome))
          assert.ok(printed[22].includes(lesson.follow))
        }
      }
      if (unit==='salutations') {
        const url='/lib/images/fle/fide/'+id+'-transfert.webp'
        assert.ok(printed[9].includes(url) && existsSync(root+'/public'+url),url)
        assert.ok(printed[2].includes('Les mots à l’oreille'))
        assert.ok(printed[4].includes('Notion de grammaire · Tu ou vous ?'))
        assert.ok(printed[8].includes('Imprévu à donner à '+(id==='fermeture'||id==='amis'?'B':'A')))
        if (id==='ecole') assert.ok(printed[8].includes('ecole-sam.webp'))
        if (withCorrections) assert.ok(printed[22].includes('Indicateurs'))
      }
      for (let n=1;n<=4;n++) {
        const path = '/lib/images/fle/fide/'+id+'-'+n+'.webp'
        assert.ok(printed[0].includes(path) && existsSync(root+'/public'+path),path)
      }
    }
    assert.deepEqual(sheets.map(isFleGuide),Array.from({length:total},(_,i)=>i>=student))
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
  const count = planned.length + available.length
  assert.ok(count >= 4 && count <= 5,unit)
  available.forEach((title,index)=>expected.push([index ? '' : grammar,title,'Disponible']))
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
const { situationsA1 } = require('../docs/grammaire/illustrations-fle.json')
const { ateliers } = load(root + '/src/fle/fide/atelier')
const { greetingWords } = load(root + '/src/fle/salutations')
const originals = new Set()
for (const id of ['vue','retour']) for (const role of 'abc') {
  const name = id+'-'+role
  assert.ok(existsSync(root+'/public/lib/images/fle/fide/'+name+'.webp'))
  assert.match(situationsA1[name],/^[0-9a-f]{64}$/)
  originals.add(situationsA1[name])
}
assert.equal(originals.size,6)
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
for (const [id,lesson] of Object.entries(identity)) {
  for (const order of [lesson.order, lesson.dialogue.order]) {
    assert.deepEqual([...order].sort(),[1,2,3,4])
  }
  for (const [options,answer] of lesson.listen.sounds) assert.ok(options.split(' / ').includes(answer))
  for (const n of [1,2,3,4,'a','b','c','transfert']) {
    const hash=situationsA1[id+'-'+n]
    assert.match(hash,/^[0-9a-f]{64}$/)
    assert.ok(!originals.has(hash),id+'-'+n)
    originals.add(hash)
  }
}
