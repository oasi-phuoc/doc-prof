const {test}=require('node:test')
const assert=require('node:assert/strict')
const {existsSync}=require('node:fs')
const {root,load}=require('./gattegno-loader.cjs')
const {wordBank,vocabulary}=load(root+'/src/fle/dossier/parcours')
const {audioGroup,audioSelection}=load(root+'/src/fle/vocabulaire/groupe')
const {describe}=load(root+'/src/fle/entrainement/lexique')
const {phrases,clozeTitles,cloze,frames}=load(root+'/src/fle/entrainement/textes')
const {libelleMot}=load(root+'/src/fle/vocabulaire/articles')

test('Les anciens QR du portrait gardent leurs mots',()=>{
  assert.deepEqual(audioGroup('portrait.ACD').labels,['des cheveux','une barbe','une moustache'])
  assert.deepEqual(audioGroup('portrait.AKJ').labels,['des cheveux','petit','grand'])
})
const extra={
  descriptionLieu:[],
  portrait:['frisés', 'raides', 'ondulés', 'châtains', 'blancs', 'gris', 'clairs', 'foncés', 'chauve', 'fort', 'sportif'],
  caractere:['généreux', 'curieux', 'réservé', 'sociable', 'discret', 'sérieux', 'drôle', 'courageux', 'honnête', 'organisé', 'aimable', 'extraverti'],
}
for(const [unit,options] of Object.entries(extra)) {
  test(unit+' · quinze mots, variantes, phrases illustrées et vingt récits',()=>{
    const lesson={id:'a1-l21'}
    const bank=wordBank(lesson,unit).map(describe)
    const defaults=vocabulary(lesson,unit).map(describe)
    assert.equal(defaults.length,15)
    if(unit==='caractere') assert.deepEqual(defaults.map(w=>w.word),['gentil', 'calme', 'timide', 'patient', 'impatient', 'poli', 'impoli', 'doux', 'nerveux', 'joyeux', 'souriant', 'travailleur', 'serviable', 'bavard', 'attentif'])
    if(unit==='portrait') assert.deepEqual(defaults.map(w=>w.word),['grand', 'jeune', 'courts', 'blonds', 'bleus', 'petit', 'âgé', 'longs', 'bruns', 'verts', 'mince', 'musclé', 'bouclés', 'roux', 'noirs'])
    assert.equal(bank.length,15+options.length)
    assert.deepEqual(bank.filter(w=>w.optional).map(w=>w.word),options)
    for (const c of bank) {
      assert.ok(!/cheveux|barbe|moustache|patience/.test(c.word))
      assert.ok(c.image&&existsSync(root+'/public'+c.image),c.word)
      assert.equal(new Set(phrases(c)).size,6,c.word)
      for(const phrase of phrases(c)) assert.equal(phrase.split('~').length,2,c.word)
    }
    const titles=clozeTitles(unit,defaults)
    assert.equal(new Set(titles).size,20)
    assert.ok(titles.every(t=>!frames.some(([name])=>name===t)))
    const seen=new Set()
    for (const [index,title] of titles.entries()) for(const n of [3,8]){
      const story=cloze(unit,defaults,77,index,n)
      assert.equal(story.title,title)
      assert.equal(story.answers.length,n)
      assert.equal(new Set(story.bank).size,n)
      assert.deepEqual([...story.bank].sort(),[...story.answers].sort())
      story.paragraphs.flat().forEach(g=>{
        const answer=story.answers[g.index]
        seen.add(answer)
        assert.equal(g.image,defaults.find(c=>c.word===answer).image)
      })
    }
    assert.equal(seen.size,15)
    const selected=bank.slice(-8)
    const personal=cloze(unit,selected,56,0)
    assert.equal(personal.title,clozeTitles(unit,selected)[0])
    assert.deepEqual([...personal.answers].sort(),selected.map(c=>c.word).sort())
  })
  test(unit+' · QR complet ou aucun, sans modifier l’ordre des mots',()=>{
    const cards=wordBank({id:'a1-l21'},unit)
    const available=cards.filter(w=>w.audio)
    assert.equal(available.length,cards.length)
    for(const w of cards.filter(c=>!c.audio)) {
      assert.equal(audioSelection(unit,[available[0],w]),undefined)
    }
    const words=available.reverse()
    const group=audioGroup(audioSelection(unit,words))
    assert.deepEqual(group.labels,words.map(w=>libelleMot(w.word)))
    assert.deepEqual(group.tracks.slice(-words.length),words.map(w=>w.audio))
    assert.ok(group.tracks.every(t=>existsSync(root+'/public'+t)))
    console.log(unit,available.length,'/',cards.length)
  })
}

test('Positions · la mise à jour des anciennes fiches conserve les choix personnels',()=>{
  const {refreshPosition,positions}=load(root+'/src/fle/vocabulaire/description')
  for(const [word,slug] of [['à côté de','à-côté-de'],['en haut','en-haut'],['en bas','en-bas'],['ici','ici'],['là-bas','la-bas']]){
    const card={word,image:'/lib/images/vocabulaire/orientation/'+slug+'.webp',note:'Ma phrase'}
    const updated=refreshPosition(card)
    assert.equal(updated.image,positions.find(c=>c.word===word).image)
    assert.equal(updated.note,card.note)
    const custom={...card,image:'/ma-photo.webp'}
    assert.equal(refreshPosition(custom),custom)
  }
  assert.equal(refreshPosition({word:'ici',image:'/lib/images/vocabulaire/orientation/ici.webp',example:'Le rendez-vous est ~.'}).example,'Le canari est ~.')
})
