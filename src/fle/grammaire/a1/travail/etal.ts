import lexique from '../../../dossier/banques.json'
import {lecon,liste,modele} from '../cahier/modele'
import {de} from './assiette'
const produits=['carottes','tomates','poires','pommes','fraises','bananes','concombres','pommes de terre','courgettes','oranges','aubergines','cerises']
const petits=['fraises','tomates','cerises','poires','pommes']
const auPoids=produits.filter(m=>m!=='fraises')
const contenants=['un panier','un kilo','une barquette']
export const illustrationFruit=(nom:string)=>lexique.marche[produits.indexOf(nom)].image
export const double=(mesure:string)=>'deux '+mesure.split(' ')[1]+'s'
export const lieu=(mesure:string)=>mesure==='un kilo'?'au kilo':mesure==='un panier'?'en panier':'en barquette'
const article=(nom:string)=>liste(nom,produits)
const possible=(mesure:string,mot:string)=>mesure!=='une barquette'||petits.includes(mot)
const verifier=([a,b,c,d]:string[])=>!possible(a,b)||c&&!possible(c,d)?'La barquette est réservée aux petits fruits ou aux tomates.':a===c||b===d?'Choisissez deux ventes différentes.':undefined
const quantites=contenants.flatMap(a=>produits.filter(b=>possible(a,b)).map(b=>[a,b]))
const pancartes=quantites.flatMap(([a,b],i)=>{
  const options=quantites.filter(([c,d])=>a!==c&&b!==d)
  return [options[i%options.length],...(i<21?[options[(i+4)%options.length]]:[])].map(([c,d])=>[a,b,c,d])
})
const paniers=petits.flatMap((petit,i)=>{
  return auPoids.filter(n=>n!==petit).slice(0,10).map((kilo,j)=>{
    const panier=produits.filter(n=>n!==petit&&n!==kilo)
    const priorite=panier.filter(n=>/^[ao]/.test(n))
    return [kilo,j%3===0?priorite[i%priorite.length]??panier[j]:panier[(i*3+j)%panier.length],petit]
  })
})
const trio=[article('Au kilo'),article('Au panier'),liste('En barquette',petits)]
const panierValide=(v:string[])=>new Set(v).size===3?undefined:'Prenez trois produits différents.'
export const marcheA1={
  marche:lecon('marche',4,{
    id:'marche-mesure',title:'Préciser les quantités au marché',
    scene:['Je voudrais un panier [de] pommes.','Et un kilo [d’]oranges, merci.'],
    rule:'Je dis la quantité ou le contenant, puis « de » et le produit. Quand le nom du produit commence par une voyelle, j’écris « d’ ».',
    head:['La vente','Ma demande'],
    rows:[['Les tomates au kilo','Un kilo [de] tomates'],['Les fraises en barquette','Une barquette [de] fraises'],['Les aubergines en panier','Un panier [d’]aubergines']],
    change:'Un contenant ou plusieurs ?',why:'Quand je demande deux contenants, je mets le contenant au pluriel. Le complément reste le même.',
    pairs:[['[Une barquette] de fraises','[Deux barquettes] de fraises'],['[Un kilo] d’oranges','[Deux kilos] d’oranges']],
    remember:'Le prix affiché peut changer selon le contenant. Regardez la pancarte pour savoir si les fruits se vendent en panier, en barquette ou au kilo.',
  },{
    521:modele('Lire les étals','Lisez les pancartes. Reliez chaque quantité au produit indiqué.',2,
      'Respectez la vente annoncée. Les mêmes fruits peuvent se vendre de plusieurs façons.',
      [liste('Première quantité',contenants),article('Premier produit'),liste('Deuxième quantité',contenants),article('Deuxième produit')],pancartes,verifier),
    522:modele('Remplir le panier','Écrivez « de » ou « d’ » entre chaque quantité et son produit.',2,
      'Écrivez « d’ » devant « oranges » et « aubergines ». L’apostrophe reste attachée au nom.',
      trio,paniers,panierValide),
    523:modele('Doubler les contenants','Remplacez « un » ou « une » par « deux ». Réécrivez le groupe entier.',3,
      'Mettez le contenant au pluriel et gardez le reste du groupe.',
      [liste('Contenant',contenants),article('Produit')],quantites,verifier),
    524:modele('Dicter la liste','Demandez les trois quantités au vendeur. Commencez par « Je voudrais ».',2,
      'Réponse possible. Vérifiez les trois quantités, les produits et la forme « de » ou « d’ ».',
      trio,paniers.map(([a,b,c])=>[b,a,c]),panierValide),
  }),
}
export const commandeMarche=(a:string,b:string,c:string)=>['Je voudrais un panier '+de(b)+',','deux kilos '+de(a)+' et une barquette '+de(c)+'.']
