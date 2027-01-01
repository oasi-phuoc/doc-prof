const {test}=require('node:test')
const assert=require('node:assert/strict')
const {root,load}=require('./gattegno-loader.cjs')
const {verifierParcours}=require('./fle-cahier-achats.cjs')
const data=file=>load(root+'/src/fle/grammaire/a1/travail/'+file)

verifierParcours(14,[
  ['a1-l12','pain-garniture',531,[60,54,48,20,48]],
  ['viennoiseries','sachet-en',541,[9,18,18,18]],
  ['patisseries','patisseries-preferer',551,[52,52,13,52]],
  ['recette','recette-mesure',561,[60,55,64,24]],
],{532:2,533:2,535:1,542:1,543:1,544:2,553:1,554:2,561:2,563:1,564:1},{531:2})

test('A1.14 · la garniture et la mesure restent distinctes',()=>{
  const {produit,auComptoir}=data('sandwichs')
  assert.deepEqual(['fromage','tomate','œuf','olives'].map(produit),['au fromage','à la tomate','à l’œuf','aux olives'])
  assert.equal(auComptoir('thon','olives','trois','une'),'trois sandwichs au thon et une tranche de pain aux olives, s’il vous plaît.')
})
test('A1.14 · quantité après le verbe et nombre du sachet',()=>{
  const {compter,sansRepetition,viennoiserieA1}=data('viennoiseries')
  assert.equal(sansRepetition('Je prends','trois'),'J’en prends trois.')
  assert.equal(compter('quatre'),4)
  assert.ok(viennoiserieA1.viennoiseries.exercices[543].verifier(['brioches','deux','deux']))
})
test('A1.14 · les accents et les ingrédients de la recette',()=>{
  const {preferer}=data('votes')
  assert.deepEqual(['Je','Tu','Elle','Nous','Vous','Elles'].map(preferer),['préfère','préfères','préfère','préférons','préférez','préfèrent'])
  const {recette,adaptation}=data('portions')
  assert.equal(recette('huile'),'une cuillère d’huile')
  assert.equal(recette('farine'),'200 g de farine')
  assert.equal(adaptation('sucre'),'150 g')
})
