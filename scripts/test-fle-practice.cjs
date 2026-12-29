const {test} = require('node:test')
const assert = require('node:assert/strict')
const {root,load} = require('./gattegno-loader.cjs')
const get = path=>load(root+'/src/'+path)
const {fleTypes} = get('fle/catalog')
const {unitFor,wordBank} = get('fle/dossier/parcours')
const {selectionFor,selectedFlePages,comprehensionPicks,fleExerciseChoices} = get('components/generator/fle-selection')
const {defaultPage} = get('math/catalog')
const {buildWorksheets} = get('math/generate')
const {createElement} = require('react')
const {renderToStaticMarkup} = require('react-dom/server')
const {ScenarioPage} = get('fle/scenarios/ScenarioPage')
function setup(topic,unit) {
  const domain = topic.slice(0,6)
  const activity = fleTypes.find(t=>t.topic === topic && unitFor(t) === unit)
  const block = {...defaultPage(domain),topic,exerciseType:activity.id}
  const menu = selectionFor(domain,block)
  const generate = selected=>selectedFlePages(domain,block,selected,()=>({}))
  return {menu,block,generate,activity}
}
const {practicePool,withPractice}=get('fle/comprehension/practice-pool')
const {QuestionPicker}=get('fle/comprehension/QuestionList')
const {Dossier}=get('fle/dossier/Dossier')
const faceOf=page=>buildWorksheets([JSON.parse(JSON.stringify(page))],19)[0].items[0].flePage.dossier

test('FLE · les modifications suivent la question après sélection, déplacement et enregistrement',()=>{
  const {generate,activity}=setup('fle-a1-l01','identite')
  const {lesson}=activity
  for(const id of ['grammaire-1','grammaire-3','grammaire-4','vocabulaire-11','PE','PO']){
    const [page]=generate([{id,scenario:0}])
    const face=faceOf(page)
    const pool=practicePool(lesson,face)
    assert.ok(pool,id)
    const ids=pool.defaults.slice().reverse()
    const i=ids[0]
    const values=[...pool.values[i]]
    values[0]='Mon exemple …'
    values[1]='Ma correction'
    const edited=withPractice(page.fleDossier,face,{key:pool.key,ids,edits:{[i]:{values}}})
    const saved=faceOf({...page,fleDossier:edited})
    const render=correction=>renderToStaticMarkup(createElement(['PE','PO'].includes(id)?ScenarioPage:Dossier,{face:saved,lesson,correction}))
    assert.ok(render(false).includes('Mon exemple'),id)
    assert.ok(render(true).includes('Ma correction'),id)
    assert.ok(!JSON.stringify(pool.values).includes('Ma correction'))
  }
})
test('FLE · les banques utilisent des champs renseignés et affichent dix lignes au départ',()=>{
  let large=0
  for(const unit of ['identite','salutations','nationalites','metiers']){
    const {generate,activity,menu}=setup('fle-a1-l01',unit)
    for(const {id,options} of menu.items){
      if(!options?.training && !options?.etre && !options?.greeting)continue
      const [page]=generate([{id}])
      if(!page)continue
      const pool=practicePool(activity.lesson,faceOf(page))
      if(!pool)continue
      for(const row of pool.values){
        assert.equal(row.length,pool.fields.length,unit+id)
        assert.ok(row.every(s=>typeof s==='string'),unit+id+' '+JSON.stringify(row))
      }
      if(pool.questions.length>10){
        large++
        const html=renderToStaticMarkup(createElement(QuestionPicker,{practice:pool,pool,change:()=>{}}))
        assert.match(html,/Afficher plus/)
        assert.equal(html.match(/type="checkbox"/g)?.length,10,id)
      }
    }
  }
  assert.ok(large>10)
})
