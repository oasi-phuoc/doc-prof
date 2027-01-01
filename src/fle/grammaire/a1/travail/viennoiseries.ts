import lexique from '../../../dossier/banques.json'
import {lecon,liste,modele} from '../cahier/modele'

// Une seule référence est active dans chaque dialogue, même pour les noms composés.
const articles:Record<string,number>={
  croissants:0,brioches:1,'pains au chocolat':2,beignets:4,muffins:5,madeleines:6,
  'chaussons aux pommes':10,donuts:11,galettes:12,
}
const produits=Object.keys(articles)
export const dessinViennoiserie=(nom:string)=>lexique.viennoiseries[articles[nom]].image
export const chiffres=['deux','trois','quatre','cinq','six','sept','huit','neuf','dix']
export const compter=(quantite:string)=>chiffres.indexOf(quantite)+2
const references=produits.map((nom,i)=>[nom,chiffres[(i+2)%5]])
const ventes=produits.flatMap((nom,i)=>[
  [nom,chiffres[(i+3)%5],'pièces'],[nom,chiffres[(i+1)%5],'sachets'],
])
const reformulations=produits.flatMap((nom,i)=>[
  [nom,chiffres[i%6],'Je prends'],[nom,chiffres[(i+3)%7],'Je voudrais'],
])
const sachets=produits.flatMap((nom,i)=>[
  [nom,chiffres[i%4],chiffres[i%4+1]],[nom,chiffres[(i+1)%4+1],chiffres[(i+1)%4]],
])
const produit=liste('Produit',produits)
const quantite=liste('Quantité',chiffres)
export const sansRepetition=(verbe:string,nombre:string)=>(verbe==='Je prends'?'J’en prends ':'J’en voudrais ')+nombre+'.'
export const viennoiserieA1={
  viennoiseries:lecon('viennoiseries',0,{
    id:'sachet-en',title:'Reprendre un produit avec « en »',
    scene:['Vous voulez des croissants ?','Oui, j’[en] prends trois.'],
    rule:'Quand le vendeur et moi parlons du même produit, « en » permet de ne pas répéter son nom. Le nombre reste après le verbe.',
    head:['Le vendeur','Le client'],
    rows:[['Des brioches ?','J’[en] prends deux.'],['Des madeleines ?','J’[en] voudrais quatre.'],['Des beignets ?','Vous [en] avez combien ?']],
    change:'Comment corriger la quantité ?',why:'Je vérifie le nombre de pièces dans le sachet. Je redis le bon nombre après le verbe.',
    pairs:[['Vous [en] prenez cinq ?','Non, j’[en] prends trois.'],['Vous [en] voulez combien ?','J’[en] voudrais deux.']],
    remember:'« En » reprend le produit qui vient d’être nommé. Si je change de produit, je dis son nom avant de le reprendre avec « en ».',
  },{
    541:modele('Identifier le produit','Entourez le produit repris par « en » dans chaque échange.',3,
      'Retrouvez le nom complet du produit. « En » reprend aussi un nom composé comme « pains au chocolat ».',
      [produit,quantite],references),
    542:modele('Éviter la répétition','Répondez avec « en » en gardant le verbe et le nombre.',3,
      'Placez « en » avant le verbe. Le nombre reste après celui-ci.',
      [produit,quantite,liste('Verbe',['Je prends','Je voudrais'])],reformulations),
    543:modele('Contrôler le sachet','Comptez les pièces du sachet et rectifiez le nombre avec « en ».',2,
      'Réponse possible. Le nombre de la réponse est celui des pièces visibles.',
      [produit,quantite,liste('Nombre annoncé',chiffres)],sachets,([,a,b])=>a===b?'Le vendeur doit se tromper de quantité.':undefined),
    544:modele('Jouer la vente','Posez une question avec « en », puis répondez avec « en » et la quantité.',2,
      'Réponse possible. La quantité porte sur le produit ou sur les sachets, selon la carte.',
      [produit,quantite,liste('Unité',['pièces','sachets'])],ventes),
  }),
}
