const {test}=require('node:test')
const assert=require('node:assert/strict')
const {existsSync}=require('node:fs')
const {createElement}=require('react')
const {renderToStaticMarkup}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=file=>load(root+'/src/'+file)
const {fleTypes}=get('fle/catalog')
const {unitFor}=get('fle/dossier/parcours')
const {Dossier}=get('fle/dossier/Dossier')
const {generateFle}=get('fle/generate')
const {practicePool}=get('fle/comprehension/practice-pool')
const {selectionFor,selectedFlePages}=get('components/generator/fle-selection')
const {defaultPage}=get('math/catalog')
const {grammarRange}=get('fle/grammaire/questions')
const {formats}=get('fle/grammaire/a1/prepositions/formats')
const {prepositionPractice}=get('fle/grammaire/a1/prepositions/practice')

module.exports=(unit,first)=>{
  test(unit+' · dix exercices de prépositions, réglages, illustrations et corrigés',()=>{
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    const page={...defaultPage('fle-a1'),topic:activity.topic,exerciseType:activity.id}
    const menu=selectionFor('fle-a1',page)
    const items=menu.items.filter(i=>i.category==='Grammaire')
    assert.deepEqual(items.map(i=>i.id),['theorie',...formats.map((_,i)=>'grammaire-'+(first+i))])
    const configs=selectedFlePages('fle-a1',page,items.slice(1),()=>({}))
    assert.equal(configs.length,10)
    const render=(face,correction=false)=>renderToStaticMarkup(createElement(Dossier,{face,lesson:activity.lesson,correction}))
    for(const [i,mode] of formats.entries()){
      const id=first+i
      const config=configs[i]
      const options=config.fleDossier
      const {value,min,max}=grammarRange(unit,id)
      assert.equal(value,[6,10,10,7,6,2,1,4,5,2][i])
      assert.equal(selectionFor('fle-a1',config).current.id,items[i+1].id)
      const generate=(quantity,practice)=>generateFle({...config,fleDossier:{...options,draw:9,practice,
        training:{...options.training,quantity}}},9).items[0].flePage.dossier
      for(const n of new Set([value,min,max])){
        const face=generate(n)
        const pool=practicePool(activity.lesson,face)
        assert.equal(pool.values.length,max,mode)
        assert.equal(pool.defaults.length,n)
        assert.equal(face.grammarBatch.length,n)
        const html=render(face)
        assert.notEqual(html,render(face,true),mode)
        assert.doesNotMatch(html,/undefined|NaN|fd-key|is-filled|<u>/)
        for(const [,src] of html.matchAll(/<img src="([^"]+)"/g))assert.ok(existsSync(root+'/public'+src),src)
        if(mode==='choix')assert.equal(html.match(/fd-verb-choices/g).length,n)
        if(mode==='aide')assert.match(html,/fd-word-choices/)
        if(mode==='seul')assert.doesNotMatch(html,/fd-word-choices/)
        if(mode==='ordre')assert.match(html,/phrase-bubble/)
        if(mode==='carte')assert.match(html,/Exemple[\s\S]+Complétez/)
        if(pool.fields.length){
          const values=pool.values[0].slice()
          values[0]='Test '+values[0]
          assert.equal(pool.check(values),undefined)
          assert.match(render(generate(n,{key:pool.key,ids:[0],edits:{0:{values}}})),/Test/i)
        }
      }
      for(let draw=0;draw<50;draw++){
        const bank=prepositionPractice(id,mode,draw)
        const rows=bank.select()
        for(const row of rows){
          if(row.choices){
            assert.equal(new Set(row.choices).size,3)
            assert.ok(row.choices.includes(row.answer))
          }
          if(row.card)assert.equal(row.card.details.length,3)
        }
        if(mode==='relier')assert.equal(new Set(rows.map(r=>r.answer)).size,max)
        if(mode==='observer'||mode==='presenter')assert.notEqual(rows[0].card.title,rows[1].card.title)
        if(['aide','seul'].includes(mode))assert.deepEqual(new Set(rows.slice(0,10).map(r=>r.answer)),new Set(bank.words))
      }
    }
  })
}
