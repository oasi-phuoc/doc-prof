const {test} = require('node:test')
const assert = require('node:assert/strict')
const {load,root} = require('./gattegno-loader.cjs')
const get = id => load(root+'/src/'+id)
const {a1Readings} = get('fle/lectures/a1/index')
const readings = Object.entries(a1Readings)
const {redrawDossier} = get('fle/dossier/worksheet')
const {selectionFor,comprehensionPicks,selectedFlePages}=get('components/generator/fle-selection')
const {fleTypes} = get('fle/catalog')
const {unitFor} = get('fle/dossier/parcours')
const {defaultPage} = get('math/catalog')
const {buildWorksheets} = get('math/generate')
const {subthemes} = get('fle/dossier/debut')
const domain = 'fle-a1'
test('CE A1 · 25 lectures indépendantes, sans modifier les supports des autres compétences',()=>{
  for(const [unit] of readings){
    const topic = Object.keys(subthemes).find(t=>subthemes[t].includes(unit))
    const exerciseType = fleTypes.find(t=>t.topic===topic && unitFor(t)===unit).id
    const block = {...defaultPage(domain),topic,exerciseType,fleDossier:{part:'CE',scenario:24,advanced:true}}
    const menu = selectionFor(domain,block)
    const picks=comprehensionPicks(menu,block,'CE')
    assert.equal(picks.length,25)
    const generate = list=>selectedFlePages(domain,block,list,()=>({}))
    const pages=generate(picks.map(p=>({...p,format:"qcm_texte"})))
    assert.equal(pages[0].fleDossier.scenario,24)
    assert.equal(pages[1].fleDossier.scenario,0)
    assert.equal(pages[0].tcfFormModes[0],'qcm_texte')
    assert.equal(pages[1].tcfFormModes.length,7)
    const sheets=buildWorksheets(JSON.parse(JSON.stringify(pages)),37)
    assert.equal(sheets.length,25)
    assert.equal(new Set(sheets.map(s=>s.items[0].flePage.dossier.options.scenario)).size,25)
    for(const id of ['PO','PE'])assert.ok(generate([{id}])[0].fleDossier.scenario<20)
    const seen = new Set()
    for(let seed=0;seed<60;seed++){
      const next=redrawDossier(pages[1].fleDossier,seed,2,undefined,unit)
      assert.ok(next.scenario>0 && next.scenario<=24)
      seen.add(next.scenario)
    }
    assert.equal(seen.size,24)
  }
})

test('CE A1 · déceler les reprises de scénario même si les noms et les nombres changent',()=>{
  const prompts=new Set(), titles=new Set()
  for(const [,bank] of readings) for(const [title,,, ...questions] of bank) {
    assert.ok(!titles.has(title),title)
    titles.add(title)
    for(const [prompt] of questions){
      assert.ok(!prompts.has(prompt),prompt)
      prompts.add(prompt)
    }
  }
  const seen=[]
  for(const [,bank] of readings) for(const r of bank) for(const version of [1,2]){
    const words=r[version].replace(/\p{Lu}\p{L}*|\d+/gu,'#').toLowerCase().match(/[\p{L}#]+/gu)
    const triples=new Set(words.slice(2).map((_,i)=>words.slice(i,i+3).join(' ')))
    for(const other of seen) {
      if(other.title===r[0])continue
      let common=0
      for(const t of triples)if(other.triples.has(t))common++
      const score=2*common/(triples.size+other.triples.size)
      assert.ok(score<.45,other.title+' / '+r[0]+' · '+score)
    }
    seen.push({title:r[0],triples})
  }
})
