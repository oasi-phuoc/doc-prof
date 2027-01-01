const {test}=require('node:test')
const assert=require('node:assert/strict')
const {root,load}=require('./gattegno-loader.cjs')
const {verifierParcours}=require('./fle-cahier-achats.cjs')
const data=file=>load(root+'/src/fle/grammaire/a1/travail/'+file)

verifierParcours(13,[
  ['a1-l11','menu-partitifs',501,[50,50,50,50]],
  ['boissons','service-avec',511,[30,52,52,52]],
  ['marche','marche-mesure',521,[50,50,29,50]],
],{503:2,504:2,512:3,513:1,514:1,523:1,524:2},{502:4,524:3})

test('A1.13 · partitifs et refus à la cantine',()=>{
  const {quantite,sansViande}=data('assiette')
  assert.deepEqual(['purée','fromage','huile','frites'].map(quantite),['de la purée','du fromage','de l’huile','des frites'])
  assert.equal(sansViande('huile'),'Je ne mange pas d’huile.')
  assert.equal(sansViande('saucisses'),'Je ne mange pas de saucisses.')
})
test('A1.13 · suppléments et composition de la carte',()=>{
  const {ajoute,commande,boissonsA1}=data('service')
  assert.deepEqual(['lait','crème','eau chaude','glaçons'].map(ajoute),['du lait','de la crème','de l’eau chaude','des glaçons'])
  assert.equal(commande('un café','lait','sucre'),'un café avec du lait et sans sucre')
  const {verifier}=boissonsA1.boissons.exercices[513]
  assert.ok(verifier(['un café','lait','lait']))
  assert.ok(verifier(['une limonade','crème','sucre']))
})
test('A1.13 · quantités et étiquettes du marché',()=>{
  const {commandeMarche,double,marcheA1}=data('etal')
  assert.equal(double('une barquette'),'deux barquettes')
  assert.deepEqual(commandeMarche('oranges','pommes','cerises'),['Je voudrais un panier de pommes,','deux kilos d’oranges et une barquette de cerises.'])
  assert.ok(marcheA1.marche.exercices[521].verifier(['un kilo','pommes','un kilo','oranges']))
})
