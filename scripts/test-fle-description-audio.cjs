const {test}=require('node:test')
const assert=require('node:assert/strict')
const {existsSync}=require('node:fs')
const {root,load}=require('./gattegno-loader.cjs')
const {wordBank}=load(root+'/src/fle/dossier/parcours')
const {audioGroup,audioSelection}=load(root+'/src/fle/vocabulaire/groupe')
const {libelleMot}=load(root+'/src/fle/vocabulaire/articles')

test('Les anciens QR du portrait gardent leurs mots',()=>{
  assert.deepEqual(audioGroup('portrait.AKJ').labels,['des cheveux','petit','grand'])
})
for(const [unit,minimum] of [['descriptionLieu',11],['portrait',11],['caractere',13]]) {
  test(unit+' · QR complet ou aucun, sans modifier l’ordre des mots',()=>{
    const cards=wordBank({id:'a1-l21'},unit)
    const available=cards.filter(w=>w.audio)
    assert.ok(available.length>=minimum)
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
