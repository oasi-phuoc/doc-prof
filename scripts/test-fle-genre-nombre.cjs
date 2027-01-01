const {test}=require('node:test')
const assert=require('node:assert/strict')
const {createElement:h}=require('react')
const {renderToStaticMarkup:render}=require('react-dom/server')
const {root,load}=require('./gattegno-loader.cjs')
const get=p=>load(root+'/src/'+p)
const {fleTypes,fleTopics}=get('fle/catalog')
const {unitTitles,unitFor,vocabulary}=get('fle/dossier/parcours')
const {describe}=get('fle/entrainement/lexique')
const {nounValues}=get('fle/entrainement/genre-nombre')
const {GenreNombre}=get('fle/entrainement/GenreNombre')
const {vocabularyPractice}=get('fle/entrainement/practice')
const {additionalPractice}=get('fle/entrainement/additional-practice')
const {VocabulaireA1}=get('fle/entrainement/VocabulaireA1')
const {practicePool}=get('fle/comprehension/practice-pool')
const {selectionFor,fleExerciseChoices,selectedFlePages}=get('components/generator/fle-selection')
const {defaultPage}=get('math/catalog')
const {generateFle}=get('fle/generate')
const {programme}=get('fle/b1/programme')
const {LessonPage}=get('fle/b1/LessonPage')

function checkTable(html,rows,correct,label){
  assert.match(html,/>Masculin<.*>Féminin<.*>Singulier<.*>Pluriel</)
  const body=html.split('<tbody>')[1].split('</tbody>')[0]
  const lines=body.match(/<tr>.*?<\/tr>/g)
  assert.equal(lines.length,rows,label)
  for(const line of lines){
    const boxes=line.match(/class="tcf-case fle-answer-box[^"]*"/g)
    assert.equal(boxes.length,4,label)
    for(const group of [boxes.slice(0,2),boxes.slice(2)])
      assert.equal(group.filter(x=>x.includes('is-filled')).length,Number(correct),line)
  }
}

test('Le genre et le nombre · une seule entrée et deux cases corrigées par ligne dans chaque sous-thème A1 et A2',()=>{
  const counts={}
  for(const {id:topic,domain} of fleTopics.filter(t=>['fle-a1','fle-a2'].includes(t.domain))){
    for(const [unit] of unitTitles(topic)){
      const activity=fleTypes.find(t=>t.topic===topic && unitFor(t)===unit)
      const base={...defaultPage(domain),topic,exerciseType:activity.id}
      const menu=selectionFor(domain,base)
      const choices=fleExerciseChoices(menu).items.filter(i=>i.category==='Vocabulaire' && i.label==='Le genre et le nombre')
      assert.equal(choices.length,1,unit)
      const [config]=selectedFlePages(domain,base,[{id:choices[0].id}],()=>({}))
      const face=generateFle(config,371).items[0].flePage.dossier
      const cards=vocabulary(activity.lesson,unit).map(describe)
      const pool=practicePool(activity.lesson,face)
      assert.deepEqual(pool.fields.slice(1).map(f=>f.label),['Genre','Nombre'])
      assert.ok(pool.defaults.length,unit)
      for(const correction of [false,true]){
        const html=render(h(VocabulaireA1,{cards,face,correction}))
        checkTable(html,pool.defaults.length,correction,unit)
        assert.ok(html.includes('deux cases par ligne'))
      }
      counts[domain]=(counts[domain]??0)+1
    }
  }
  assert.deepEqual(counts,{'fle-a1':85,'fle-a2':55})
})

test('Les quinze leçons B1 utilisent les quatre noms de leur leçon et la même grille',()=>{
  for(const topic of Object.keys(programme)){
    const activity=fleTypes.find(t=>t.topic===topic&&t.part==='genre-nombre')
    const config={...defaultPage('fle-b1'),topic,exerciseType:activity.id}
    const {items}=fleExerciseChoices(selectionFor('fle-b1',config))
    assert.equal(items.filter(i=>i.category==='Vocabulaire' && i.label==='Le genre et le nombre').length,1)
    const face=generateFle(config,211).items[0].flePage.dossier
    const pool=practicePool('B1',face)
    assert.equal(pool.values.length,4,topic)
    for(const correction of [false,true])
      checkTable(render(h(LessonPage,{activity,draw:211,correction})),4,correction,topic)
  }
})

test('Genre et nombre · invariants, pluriels, deux menus de correction et anciennes sélections',()=>{
  const words=['le fils','les parents','les chaussures','la mère','l’hygiène','l’avoine','les yeux','le mois']
  const cards=words.map(word=>describe({word}))
  assert.deepEqual(nounValues(cards[0]),['un fils','masculin','singulier'])
  assert.deepEqual(nounValues(cards[1]),['parents','masculin','pluriel'])
  assert.deepEqual(nounValues(cards[2]),['chaussures','féminin','pluriel'])
  for(const c of cards.slice(3,6))assert.deepEqual(nounValues(c).slice(1),['féminin','singulier'])
  assert.deepEqual(nounValues(cards[6]),['yeux','masculin','pluriel'])
  for(const build of [vocabularyPractice,additionalPractice]){
    const {pool,select}=build('famille',cards,29,{subject:'vocabulaire'},42)
    const pick=values=>select({key:pool.key,ids:[2,0],edits:{2:{values}}}).flat()
    const rows=pick(['fleurs','féminin','pluriel']).slice(0,2)
    const correction=render(h(GenreNombre,{rows,correction:true,offset:4}))
    assert.match(correction,/5\.<\/b> fleurs/)
    checkTable(correction,2,true,'édition')
    const boxes=correction.match(/class="tcf-case fle-answer-box[^"]*"/g)
    assert.deepEqual(boxes.slice(0,4).map(s=>s.includes('is-filled')),[false,true,false,true])
    assert.deepEqual(pick(['photo','féminin'])[0].custom,['photo','féminin',pool.values[2][2]])
  }
})
