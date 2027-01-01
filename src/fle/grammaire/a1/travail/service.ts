import {lecon,liste,modele} from '../cahier/modele'
import {join} from '../support'

const extra:Record<string,string>={
  sucre:'du',glaçons:'des',lait:'du',crème:'de la','eau chaude':'de l’',citron:'du',miel:'du',
}
// Une boisson ne propose que les suppléments que l’on peut vraiment y ajouter.
const boissons:Record<string,string[]>={
  'une limonade':['glaçons','sucre','citron'],
  'un thé glacé':['glaçons','sucre','citron'],
  'un café':['lait','sucre','crème','eau chaude'],
  'un chocolat chaud':['crème','lait','sucre'],
  'un thé':['eau chaude','lait','miel','citron','sucre'],
  'une infusion':['miel','sucre','citron','eau chaude'],
  'un jus d’orange':['glaçons','sucre'],
  'une carafe d’eau':['glaçons','citron'],
  'de l’eau gazeuse':['citron','glaçons'],
  'un soda':['glaçons','citron'],
}
const noms=Object.keys(boissons)
const supplement=(label:string)=>liste(label,Object.keys(extra))
const boisson=(label:string)=>liste(label,noms)
const billet=[boisson('Boisson'),supplement('Ajout')]
const montages=noms.flatMap(nom=>boissons[nom].map(m=>[nom,m]))
const offres=montages.flatMap(([a,b],i)=>{
  const possible=boissons[a].filter(s=>s!==b)
  return [possible[i%possible.length],...(possible.length>1?[possible[(i+1)%possible.length]]:[])].map(c=>[a,b,c])
})
const commandes=offres.map(([a,b],i)=>{
  const debut=i*11%montages.length
  const autres=montages.slice(debut).concat(montages.slice(0,debut))
  const [c,d]=autres.find(([n,m])=>n!==a&&extra[m]!==extra[b])!
  const [e,f]=[...autres].reverse().find(([n,m])=>n!==a&&n!==c&&![extra[b],extra[d]].includes(extra[m]))!
  return [a,b,c,d,e,f]
})
commandes[0]=['un café','lait','un chocolat chaud','crème','un thé','eau chaude']
const valide=(a:string,b:string)=>boissons[a].includes(b)
const probleme='Ce supplément ne figure pas sur la carte de la boisson.'
const ajout=([a,b,c]:string[])=>!valide(a,b)||c&&!valide(a,c)?probleme:c===b?'Choisissez deux suppléments distincts.':undefined
export const ajoute=(e:string)=>join(extra[e],e)
export const commande=(a:string,b:string,c:string)=>a+' avec '+ajoute(b)+' et sans '+c
export const boissonsA1={
  boissons:lecon('boissons',1,{
    id:'service-avec',title:'Commander avec ou sans supplément',
    scene:['Je voudrais un café [avec du] lait.','Et [sans] sucre, merci.'],
    rule:'Après « avec », je précise ce que je souhaite ajouter. Pour enlever un supplément, je dis « sans » et son nom.',
    head:['Je demande','Je retire'],
    rows:[['Avec [du] lait','[Sans] lait'],['Avec [de la] crème','[Sans] crème'],['Avec [de l’]eau chaude','[Sans] eau chaude'],['Avec [des] glaçons','[Sans] glaçons']],
    change:'Comment changer ma commande ?',why:'Je garde le premier choix et je change le second. Je peux demander deux choses dans la même phrase.',
    pairs:[['Un thé avec du lait [et du] sucre.','Un thé avec du lait [et sans] sucre.']],
    remember:'Les tickets sont abrégés. À l’oral, je peux dire « Je voudrais un thé glacé avec des glaçons et sans sucre. »',
  },{
    511:modele('Comparer deux tickets','Reliez chaque ticket à la demande qui convient.',2,
      '« Oui » indique le supplément souhaité. « Non » correspond à « sans » et au nom du supplément.',
      billet,montages,ajout),
    512:modele('Ajouter un supplément','Complétez les trois commandes avec « avec » et le bon article.',2,
      'Adaptez l’article au nom qui suit « avec ». Gardez le pluriel de « glaçons ».',
      [...billet,boisson('Deuxième boisson'),supplement('Deuxième ajout'),boisson('Troisième boisson'),supplement('Troisième ajout')],commandes,
      ([a,b,c,d,e,f])=>!valide(a,b)||!valide(c,d)||!valide(e,f)?probleme:new Set([a,c,e]).size!==3?'Choisissez trois boissons différentes.':undefined),
    513:modele('Changer un seul choix','Réécrivez chaque commande en changeant uniquement le supplément indiqué.',2,
      'Vérifiez les deux choix. Après « sans », le supplément n’a pas d’article dans ces phrases.',
      [...billet,supplement('Second choix')],offres,ajout),
    514:modele('Vérifier le service','Confirmez les deux choix à la cliente. Commencez par « Vous avez demandé ».',2,
      'Réponse possible. Acceptez aussi la phrase avec « sans » avant « avec » si les deux choix sont respectés.',
      [...billet,supplement('Supplément refusé')],offres.map(([a,b,c])=>[a,c,b]),ajout),
  }),
}
