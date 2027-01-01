const {test}=require('node:test')
const assert=require('node:assert/strict')
const {renderToStaticMarkup}=require('react-dom/server')
const {createElement}=require('react')
const {root,load}=require('./gattegno-loader.cjs')
const get=file=>load(root+'/src/fle/'+file)
const {situationBank,grammarVersion}=get('grammaire/banks')
const {grammarTokens}=get('entrainement/grammar-tokens')
const classes=get('entrainement/classes-grammaire.json')

test('Les saisons · retrouver celle du mois, celle qui précède et celle qui suit',()=>{
  const rows=situationBank('saisons',2).cases
  const keys=['au printemps','en été','en automne','en hiver']
  const cycle=['le printemps','l’été','l’automne','l’hiver']
  assert.deepEqual(new Set(rows.map(c=>c.answer)),new Set(keys))
  for(const c of rows) {
    const index=keys.indexOf(c.answer)
    assert.ok(index>=0 && c.full.endsWith(c.answer+'.'))
    if(c.hint.startsWith('Juste avant')) assert.ok(c.hint.endsWith(cycle[(index+1)%4]),c.id)
    if(c.hint.startsWith('Juste après')) assert.ok(c.hint.endsWith(cycle[(index+3)%4]),c.id)
    if(c.hint.startsWith('En Suisse')) {
      const month=c.hint.split(' · ')[1]
      assert.ok([['avril','mai'],['juillet','août'],['octobre','novembre'],['janvier','février']][index].includes(month))
    }
    assert.ok(c.reason.includes(c.answer))
  }
  for(const key of ['désalpe','Noël','carnaval','Pâques','Nouvel An','fête nationale suisse','Saint-Nicolas'])
    assert.ok(rows.some(c=>c.full.includes(key)),key)
})

test('Le portrait · le nez, la bouche, l’oreille, les yeux et les autres parties du visage',()=>{
  const rows=situationBank('monVisage',2).cases
  const correct=new Set(['l’œil','l’oreille','le nez','la bouche','le menton','les yeux','les oreilles','la joue',
    'les joues','les cheveux','la moustache','la barbe','le chignon'])
  assert.deepEqual(new Set(rows.map(c=>c.answer)),correct)
  assert.ok(situationBank('monVisage',1).cases.filter(c=>c.answer==='les yeux').length===47)
  for (const c of rows) {
    assert.ok(!correct.has(c.wrong) && !correct.has(c.other),c.id)
    assert.equal(c.hint.endsWith('pluriel'),c.answer.startsWith('les '))
    assert.ok(c.source.includes('('+c.hint.split(' · ')[0]+')'))
    assert.ok(c.cue.includes(c.hint))
    assert.doesNotMatch(c.full,/\b(?:la oreille|le œil|les œils|l’ |les cheveus)/u)
  }
})

test('Portrait et saisons · les cent groupes gardent leurs couleurs, leur fiche et leur corrigé',()=>{
  const {unitFor}=get('dossier/parcours')
  const {fleTypes}=get('catalog')
  const {generateFle}=get('generate')
  const {Dossier}=get('dossier/Dossier')
  const {ordered,redrawDossier}=get('dossier/worksheet')
  for (const unit of ['monVisage','saisons']) {
    const latest=unit==='saisons'?3:2
    assert.deepEqual(grammarVersion(unit),{grammarRevision:latest})
    const activity=fleTypes.find(t=>unitFor(t)===unit)
    for (const revision of [1,2]) {
      const {cases}=situationBank(unit,revision)
      assert.equal(cases.length,50)
      for(const c of cases) {
        const tokens=grammarTokens(c.full,c.id)
        assert.equal(tokens.length,classes[c.id].length,c.id)
        if (revision===2) assert.ok(tokens.some(t=>t.category==='verbe'),c.id)
      }
      const options={part:'grammaire',grammarRevision:revision,draw:23}
      const page={topic:activity.topic,exerciseType:activity.id,fleDossier:options}
      const face=generateFle(page,23).items[0].flePage.dossier
      const [first]=ordered(cases,23)
      for(const correction of [true,false]) {
        const html=renderToStaticMarkup(createElement(Dossier,{lesson:activity.lesson,face,correction}))
        assert.ok(html.includes(first.id))
        assert.equal(html.includes(first.full),correction)
      }
      assert.equal(redrawDossier(options,32,0,undefined,unit).grammarRevision,latest)
    }
  }
})
