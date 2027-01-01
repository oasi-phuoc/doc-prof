import {lecon,liste,modele} from '../cahier/modele'
import {de} from './assiette'

const grammes:Record<string,string>={
  farine:'200 g',beurre:'50 g',sucre:'100 g',chocolat:'80 g',crème:'150 g',miel:'30 g',
}
const peser=Object.keys(grammes)
export const mesures:Record<string,string>={
  ...grammes,sel:'une pincée',lait:'un litre',huile:'une cuillère',eau:'un bol',vanille:'une demi-cuillère',
}
const unites:Record<string,string>={
  œufs:'trois',pommes:'trois',bananes:'deux',poires:'trois',
}
const liquides=['huile','eau','lait','crème']
const compter=Object.keys(unites)
const fiches=peser.flatMap((a,i)=>peser.slice(i+1).flatMap(b=>compter.map(c=>[a,b,c])))
const liens=Object.keys(mesures).flatMap((a,i)=>Object.keys(mesures).slice(i+1).map(b=>[a,b]))
const fautes=peser.slice(0,4).flatMap(a=>compter.flatMap(b=>liquides.map(c=>[a,b,c])))
const nouvelles:Record<string,string>={farine:'180 g',beurre:'90 g',sucre:'150 g',chocolat:'120 g',crème:'80 g',miel:'60 g'}
export const adaptation=(n:string)=>nouvelles[n]
export const nombre=(n:string)=>unites[n]
export const recette=(m:string)=>mesures[m]+' '+de(m)
const parts=peser.flatMap(a=>compter.map(b=>[a,b]))
const pese=(label:string)=>liste(label,peser)
const unite=liste('À compter',compter)
const distinct=([a,b]:string[])=>a===b?'Choisissez deux ingrédients différents.':undefined
export const recetteA1={
  recette:lecon('recette',3,{
    id:'recette-mesure',title:'Mesurer ou compter les ingrédients',
    scene:['Il faut 200 g [de] farine.','Ajoutez deux [œufs] et une cuillère [d’]huile.'],
    rule:'Après un poids, un volume ou un contenant, j’écris « de » ou « d’ » devant l’ingrédient.',
    head:['Une mesure','Un ingrédient compté'],
    rows:[['100 g [de] beurre','Deux [œufs]'],['Un litre [de] lait','Trois [pommes]'],['Un bol [d’]eau','Deux [bananes]']],
    change:'Comment lire la recette ?',why:'Je lis « g » comme « grammes ». Quand je compte des œufs ou des fruits, le nombre vient juste avant le nom.',
    pairs:[['150 g [de] sucre','Trois [œufs]'],['Une cuillère [d’]huile','Deux [poires]']],
    remember:'Je regarde le mot juste après la quantité. Une pincée de sel. Deux pommes. Deux cuillères de sucre.',
  },{
    561:modele('Distinguer mesure et nombre','Classez les ingrédients. Distinguez ce qu’on pèse de ce qu’on compte.',2,
      'Le symbole « g » indique un poids en grammes. Les autres ingrédients sont comptés directement.',
      [pese('Poids 1'),pese('Poids 2'),unite],fiches,distinct),
    562:modele('Retrouver les ingrédients','Lisez la fiche. Reliez les mesures à leurs ingrédients.',2,
      'Respectez les mesures inscrites sur la fiche, puis vérifiez la liaison « de » ou « d’ ».',
      ['Premier ingrédient','Deuxième ingrédient'].map(t=>liste(t,Object.keys(mesures))),liens,distinct),
    563:modele('Corriger les étapes','Rectifiez les quantités mal écrites. Réécrivez toute la phrase.',2,
      'Écrivez « de » ou « d’ » après une mesure. N’ajoutez rien entre le nombre et le nom de l’ingrédient compté.',
      [liste('À peser',peser.slice(0,4)),unite,liste('À la cuillère',liquides)],fautes),
    564:modele('Adapter la portion','Écrivez l’étape avec les nouvelles quantités. Commencez par « Mélangez ».',3,
      'Les quantités sont fournies. Vérifiez les grammes, la présence de « de » après le poids et le nombre devant les œufs ou les fruits.',
      [pese('Nouvelle mesure'),unite],parts),
  }),
}
