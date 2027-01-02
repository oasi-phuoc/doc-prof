import { de, imagePlat, part, quantite } from '../travail/assiette'
import { join, vowel } from '../support'
import { parcours } from './modele'

const menu=['fromage','gratin','brocoli','fromage de chèvre','riz','purée','salade','quiche','soupe de légumes',
  'salade composée','huile','eau','frites','champignons','carottes','tomates','olives']
const viande=['jambon','viande','saucisses']
const mots=menu.map(nom=>({
  nom,forme:part(nom),pluriel:part(nom)==='des',image:imagePlat(nom),
  feminin:!['fromage','gratin','brocoli','fromage de chèvre','riz','champignons'].includes(nom),
}))
function defini(nom:string){
  if(part(nom)==='des')return 'les'
  if(vowel(nom))return 'l’'
  return part(nom)==='du'?'le':'la'
}
const commandes=[
  ['Je prends','Je ne prends pas'],['Tu veux','Tu ne veux pas'],
  ['Elle commande','Elle ne commande pas'],['Nous demandons','Nous ne demandons pas'],
]
const debuts=['Je voudrais','Tu prends','Il demande','Elle veut','Nous prenons','Vous voulez']
export const plats=parcours(1121,{
  formes:['du','de la','de l’','des'],mots,debuts,
  // Conserver les illustrations qui montrent la quantité indiquée.
  illustres:menu.filter(n=>part(n)!=='des'||n==='frites'),
  consignes:{
    relier:'Reliez chaque forme à un aliment du menu.',
    indice:['Commander un plat','Lisez l’indice. Complétez avec du, de la, de l’ ou des.'],
    genre:'Cochez le genre et le nombre. Ajoutez du, de la, de l’ ou des.',
    classer:'Classez les aliments sous du, de la, de l’ ou des.',
    aller:['Refuser un aliment','Écrivez les phrases à la forme négative avec « ne… pas ».'],
    retour:['Accepter un aliment','Écrivez les phrases à la forme affirmative.'],
    changer:['Changer la commande','Réécrivez la commande avec le nouvel aliment.','Je voudrais du riz. → la purée → Je voudrais de la purée.'],
    remplacer:['Passez du menu à la commande. Complétez avec du, de la, de l’ ou des.','Voici la salade. → Je voudrais de la salade.'],
    images:['Composer une assiette','Observez les images. Complétez avec du, de la, de l’ ou des.'],
    tableau:['Complétez le refus avec « pas de » ou « pas d’ » et le nom.','Je prends…','Je ne prends…'],
    repondre:'Refusez la viande, le jambon et les saucisses. Acceptez le reste. Écrivez une phrase.',
    demander:'Retrouvez la question du serveur avec « vous ». Utilisez du, de la, de l’ ou des.',
  },
  indice:m=>join(defini(m.nom),m.nom),
  transformations:menu.flatMap(n=>commandes.map(([oui,non])=>[oui+' '+quantite(n)+'.',non+' '+de(n)+'.'])),
  changer:(m,n)=>['Je voudrais '+quantite(m.nom)+'.','Je voudrais '+quantite(n.nom)+'.',join(defini(n.nom),n.nom)],
  remplacer:m=>['Je voudrais','Je prends','Nous voulons','Nous prenons'].map((d,i)=>
    [['Voici','Je vois','Voici','Nous voyons'][i]+' …'+m.nom+'.',defini(m.nom),d+' …'+m.nom+'.',m.forme]),
  tableau:m=>[quantite(m.nom),'pas '+de(m.nom)],
  dialogues:m=>echanges(m.nom),
  refus:viande.flatMap(echanges),
})
function echanges(n:string){
  const refus=viande.includes(n)
  return [['prenez','prends'],['voulez','veux'],['souhaitez','souhaite'],['commandez','commande']].map(([vous,je])=>[
    'Vous '+vous+' '+quantite(n)+' ?',
    refus?'Non, je ne '+je+' pas '+de(n)+'.':'Oui, je '+je+' '+quantite(n)+'.',
  ])
}
