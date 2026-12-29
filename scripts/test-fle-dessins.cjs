const {test}=require('node:test')
const assert=require('node:assert/strict')
const fs=require('node:fs')
const {load,root}=require('./gattegno-loader.cjs')
const {illustratedCard,flePicture}=load(root+'/src/fle/vocabulaire/dessins')
const {unitTitles,wordBank}=load(root+'/src/fle/dossier/parcours')
const {courses}=load(root+'/src/grammaire/theory/fle/course')
const drawings=require('../src/fle/vocabulaire/dessins.json')
const wordDrawings=require('../src/fle/vocabulaire/dessins-mots.json')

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

test('FLE · un visuel partagé ne change que pour le mot prévu, y compris dans une ancienne fiche',()=>{
  const cards=courses.filter(l=>['A1','A2'].includes(l.level)).flatMap(lesson=>
    (unitTitles('fle-'+lesson.id)??[[lesson.id]]).flatMap(([unit])=>wordBank(lesson,unit)))
  cards.push(...Object.values(require('../src/fle/vocabulaire/archives-famille.json')).flat().map(illustratedCard))
  for(const {word,image} of cards)assert.doesNotMatch(image,/\/ce-documents\//,word)
  for(const [word,{source,dessin}] of Object.entries(wordDrawings)){
    const image='/lib/images/'+source+'.webp'
    const expected='/lib/images/grammaire/fle/'+dessin+'.webp'
    const card={word,image,audio:'/voix.mp3',code:'M'}
    assert.deepEqual(illustratedCard(card),{...card,image:expected})
    const current=illustratedCard(card)
    assert.equal(illustratedCard(current),current)
    assert.equal(fs.readFileSync(root+'/public'+expected).toString('ascii',8,12),'WEBP',word)
    assert.equal(illustratedCard({word:'autre terme',image}).image,flePicture(image))
    const custom={...card,image:'/mes-images/photo.webp'}
    assert.equal(illustratedCard(custom),custom)
    assert.ok(cards.some(c=>c.word===word&&c.image===expected),word)
  }
  assert.ok(cards.some(c=>c.word==='la trousse'&&c.image.endsWith('/a2-mot-trousse.webp')))
})

test('FLE A1.2 · les trois banques ont des dessins détourés et distincts',()=>{
  const lesson=courses.find(c=>c.id==='a1-l02')
  for(const unit of ['a1-l02','etatCivil','parente']){
    const cards=wordBank(lesson,unit)
    assert.equal(cards.length,unit==='a1-l02' ? 16 : 15,unit)
    assert.equal(new Set(cards.map(c=>c.image)).size,cards.length,unit)
    for(const {word,image} of cards){
      assert.match(image,/^\/lib\/images\/grammaire\/fle\//,word)
      assert.ok(fs.readFileSync(root+'/public'+image).includes(Buffer.from('ALPH')),word)
    }
  }
})

test('FLE · chaque dessin inédit du lexique a un canal alpha et son propre original',()=>{
  const {vocabulaireA1,vocabulaireA2}=require('../docs/grammaire/illustrations-fle.json')
  const originals=new Set()
  const paths=new Set(Object.values(drawings))
  for(const {dessin} of Object.values(wordDrawings))paths.add(dessin)
  for(const {image} of Object.values(require('../src/fle/dossier/banques.json')).flat()) {
    const path=image?.match(/^\/lib\/images\/grammaire\/fle\/(vocabulaire\/[^/]+)\.webp$/)
    if(path)paths.add(path[1])
  }
  const entries=[...Object.entries(vocabulaireA1),...Object.entries(vocabulaireA2)]
  assert.equal(new Set(entries.map(([name])=>name)).size,entries.length)
  for (const [name,sha] of entries){
    assert.match(sha,/^[a-f0-9]{64}$/)
    assert.ok(!originals.has(sha),name)
    originals.add(sha)
    assert.ok(paths.has('vocabulaire/'+name),name)
    const data=fs.readFileSync(root+'/public/lib/images/grammaire/fle/vocabulaire/'+name+'.webp')
    assert.ok(data.includes(Buffer.from('ALPH')),name)
  }
})

test('FLE · les métiers du lexique et des accords restent illustrés dans toute la banque',()=>{
  const {accordEntries}=load(root+'/src/fle/enchante/accords')
  const lesson=courses.find(c=>c.id==='a1-l01')
  for(const [cards,count] of [[accordEntries('metiers'),50],[wordBank(lesson,'metiers'),37]]){
    assert.equal(cards.length,count)
    assert.equal(new Set(cards.map(c=>c.image)).size,count)
    for(const {word,image} of cards)assert.match(image,/^\/lib\/images\/grammaire\/fle\//,word)
  }
  for(const lesson of courses.filter(l=>['A1','A2'].includes(l.level))){
    for(const [unit] of unitTitles('fle-'+lesson.id)??[]){
      for(const card of wordBank(lesson,unit))assert.doesNotMatch(card.image??'',/\/vocabulaire\/metiers\//,card.word)
    }
  }
})
