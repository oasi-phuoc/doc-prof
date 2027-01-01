import {lecon,liste,modele} from '../cahier/modele'
import {article,paires} from './rayon'

const objets=['montre','bracelet','collier','bague','boucles d’oreilles','porte-monnaie','cravate','cadeau','bouquet','vase','portefeuille','jouet','peluche','poupée']
const achats=paires(objets,`
41 34 02 10 28 79 5b 6a 8c 9d
a3 bc c2 d7 01 1b 2c 30 45 56
63 74 82 91 a7 b6 ca db 08 19
23 3c 4d 50 6d 72 89 9b a4 b2
c0 d1 4a 51 67 8a 9c a1 bd c7`)
const cadeau=(nom:string)=>liste(nom,objets)
const offres=['en promotion','en vitrine','sur l’affiche','du catalogue']
const promotions=objets.flatMap((mot,i)=>offres.slice(0,i<8?4:3).map(detail=>[mot,detail]))
const formules=['À la pièce','Ensemble','Séparément','Par deux']
const sujets=objets.flatMap((mot,i)=>formules.slice(0,i<8?4:3).map(type=>[mot,type]))
const articleUnique=(nom:string)=>nom==='boucles d’oreilles'?'cette paire de boucles d’oreilles':article(nom).ce
export function achat(nom:string,type:string){
  const nomPluriel=article(nom).plusieurs
  if(type==='À la pièce')return {groupe:articleUnique(nom),noyau:nom==='boucles d’oreilles'?'paire':nom.split(' ')[0],verbe:'coûte'}
  if(type==='Ensemble')return {groupe:'ce lot de '+nomPluriel,noyau:'lot',verbe:'coûte'}
  if(type==='Par deux')return {groupe:'ces deux '+(nom==='boucles d’oreilles'?'paires de boucles d’oreilles':nomPluriel),
    noyau:nom==='boucles d’oreilles'?'paires':nomPluriel.split(' ')[0],verbe:'coûtent'}
  return {groupe:'ces '+nomPluriel,noyau:nomPluriel.split(' ')[0],verbe:'coûtent'}
}
export function offre(nom:string,description:string){
  const {p,le}=article(nom)
  const vente=le+' '+description
  return ['De quelle couleur '+(p?'sont ':'est ')+vente+' ?','Combien '+(p?'coûtent ':'coûte ')+vente+' ?']
}
const articlesDifferents=([a,b]:string[])=>a===b?'Choisissez deux ventes différentes.':undefined
export const prixCadeaux={
  cadeaux:lecon('cadeaux',4,{
    id:'cadeaux-prix',title:'Demander le prix du cadeau',
    scene:['Combien [coûte] cette paire de boucles d’oreilles ?','Combien [coûtent] ces boucles d’oreilles ?'],
    rule:'Dans la question, le sujet se trouve après le verbe. Je cherche son nom principal pour choisir entre « coûte » et « coûtent ».',
    head:['Ce que je vois','Ce que je demande'],
    rows:[['Un cadeau','Combien [coûte] cette montre ?'],['Deux objets','Combien [coûtent] ces bracelets ?'],['Un ensemble','Combien [coûte] ce lot de bracelets ?']],
    change:'Quel modèle ?',why:'Je peux demander la couleur pour reconnaître un modèle. Je garde le même sujet pour son prix.',
    pairs:[['De quelle couleur [est] la bague ?','Combien [coûte] la bague ?'],['De quelle couleur [sont] les montres ?','Combien [coûtent] les montres ?']],
    remember:'Une paire ou un lot forme un seul ensemble. Le nom principal est au singulier, même quand il y a plusieurs objets dans la boîte.',
  },{
    451:modele('Trouver le nom principal','Soulignez le nom qui commande l’accord de « coûte » ou « coûtent ».',3,
      'Repérez le mot qui désigne ce qu’on achète. Une paire et un lot sont au singulier.',
      [cadeau('Article'),liste('Vente',formules)],sujets),
    452:modele('Comparer deux ventes','Complétez les deux questions avec « coûte » ou « coûtent ».',2,
      'Pour une paire ou un article, choisissez « coûte ». Pour plusieurs objets vendus séparément, choisissez « coûtent ».',
      [cadeau('Un article ou une paire'),cadeau('Plusieurs articles')],achats,articlesDifferents),
    453:modele('Préciser le modèle','Demandez d’abord la couleur, puis le prix du modèle annoncé.',2,
      'Réponses possibles. Les deux questions désignent le même modèle. Acceptez aussi « Combien ça coûte ? » si le modèle a déjà été identifié.',
      [cadeau('Cadeau'),liste('Modèle',offres)],promotions),
    454:modele('Reconstituer un ticket','Les prix du ticket sont effacés. Posez une question avec « combien » pour chaque ligne.',2,
      'Le premier prix concerne un article ou une paire. Le second prix est le total pour tous les objets de la deuxième ligne.',
      [cadeau('Premier achat'),cadeau('Second achat')],achats.map(([a,b])=>[b,a]),articlesDifferents),
  }),
}
