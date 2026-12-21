const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {load,root}=require('./gattegno-loader.cjs')
const {illustratedCard,flePicture}=load(root+'/src/fle/vocabulaire/dessins')
const {unitTitles,wordBank}=load(root+'/src/fle/dossier/parcours')
const {courses}=load(root+'/src/grammaire/theory/fle/course')
const drawings=require('../src/fle/vocabulaire/dessins.json')

test('FLE · les cartes anciennes et les nouvelles utilisent les mêmes dessins sans modifier les réponses ni les sons',()=>{
  for(const [file,drawing] of Object.entries(drawings)){
    const card={word:'mot',image:'/lib/images/'+file+'.webp',audio:'/exemple.mp3',note:'Exemple'}
    const expected='/lib/images/grammaire/fle/'+drawing+'.webp'
    assert.equal(fs.readFileSync(root+'/public'+expected).toString('ascii',8,12),'WEBP',file)
    const current=illustratedCard(card)
    assert.deepEqual(current,{...card,image:expected})
    assert.equal(illustratedCard(current),current)
    assert.notEqual(current.image,card.image)
  }
  const custom={image:'/mes-images/peintre.webp'}
  assert.equal(illustratedCard(custom),custom)
  for(const lesson of courses.filter(l=>['A1','A2'].includes(l.level))){
    for(const [unit] of unitTitles('fle-'+lesson.id)??[]){
      for(const card of wordBank(lesson,unit))assert.equal(flePicture(card.image),card.image,unit+' · '+card.word)
    }
  }
})

test('FLE · les mots qui ont plusieurs sens gardent le dessin de leur situation',()=>{
  for(const [before,wrong] of [
    ['animaux-aquatiques/poisson','parcours/a2-mot-poisson'],
    ['voyage/terminal','lexique/terminal'],
    ['voyage/enregistrement','lexique/enregistrement'],
  ])assert.notEqual(flePicture('/lib/images/vocabulaire/'+before+'.webp'),'/lib/images/grammaire/fle/'+wrong+'.webp')
})
