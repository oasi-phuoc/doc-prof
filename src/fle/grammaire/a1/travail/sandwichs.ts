import {distincts,lecon,liste,modele} from '../cahier/modele'
import {join} from '../support'

const libelles:Record<string,string[]>={
  'le':['fromage','thon','jambon','chorizo','poulet'],
  'la':['tomate','moutarde','mayonnaise'],
  'l’':['œuf','oignon'],
  'les':['olives','cornichons','oignons'],
}
const liens:Record<string,string>={le:'au',la:'à la','l’':'à l’',les:'aux'}
const garnitures=Object.values(libelles).flat()
export const defini=(nom:string)=>Object.keys(libelles).find(d=>libelles[d].includes(nom))!
export const garniture=(nom:string)=>join(defini(nom),nom)
export const produit=(nom:string)=>join(liens[defini(nom)],nom)
export function imageGarniture(nom:string){
  const image=nom==='olives'?'fruits/olive':nom==='oignons'||nom==='oignon'?'legumes/oignon':
    nom==='cornichons'?'legumes/cornichon':nom==='tomate'?'legumes/tomate':'aliments/'+nom
  return '/lib/images/vocabulaire/'+image+'.webp'
}
const duos=garnitures.flatMap((a,i)=>garnitures.slice(i+1).filter(b=>defini(a)!==defini(b)&&!(a==='oignon'&&b==='oignons')).map(b=>[a,b]))
const paires=duos.filter(([a,b])=>!['moutarde','mayonnaise'].includes(a)||!['oignon','oignons','cornichons'].includes(b))
const auChoix=(label:string)=>liste(label,garnitures)
const bases=['pain','sandwich','wrap','baguette']
const recettes:Record<string,string[]>={
  pain:['fromage','chorizo','olives','oignons','tomate'],
  sandwich:garnitures,
  wrap:garnitures.filter(m=>m!=='oignons'),
  baguette:['fromage','thon','jambon','poulet','olives','tomate'],
}
const premier=libelles.le,pluriels=libelles.les
const fautes=Object.entries(recettes).flatMap(([base,liste])=>liste.filter(n=>premier.includes(n)).flatMap(n=>
  pluriels.map(m=>[base,n,m])))
const pain=recettes.pain.filter(m=>m!=='tomate')
const mesures=['une tranche','deux tranches','un morceau','deux morceaux','une moitié']
const tranches=mesures.flatMap(m=>pain.map(p=>[m,p]))
const commandes=garnitures.flatMap((a,i)=>pain.filter(b=>a!==b).map((b,j)=>[a,b,i%2===j%2?'trois':'deux',(i+j)%3===0?'deux':'une']))
export const auComptoir=(a:string,b:string,n:string,m:string)=>
  n+' sandwichs '+produit(a)+' et '+m+' tranche'+(m==='une'?'':'s')+' de pain '+produit(b)+', s’il vous plaît.'
export const pains={
  'a1-l12':lecon('a1-l12',3,{
    id:'pain-garniture',title:'Nommer la garniture et préciser la quantité',
    scene:['Un sandwich [au] thon, merci.','Et une tranche [de] pain [aux] olives.'],
    rule:'Je regarde le nom de la garniture pour choisir le petit mot qui la présente. « À » et « le » deviennent « au ». « À » et « les » deviennent « aux ».',
    head:['La garniture','Ma commande'],
    rows:[['Le thon','Un sandwich [au] thon'],['La tomate','Un sandwich [à la] tomate'],['L’œuf','Un sandwich [à l’]œuf'],['Les olives','Un pain [aux] olives']],
    change:'Quelle quantité ?',why:'Après une mesure comme « une tranche », j’emploie « de ». La garniture garde sa forme, même quand le nombre de tranches change.',
    pairs:[['Une tranche [de] pain [aux] olives','Deux tranches [de] pain [aux] olives'],['Un sandwich [au] thon','Trois sandwichs [au] thon']],
    remember:'Je compte les sandwichs directement. Pour une tranche de pain, « de » relie la mesure au produit. « Aux » présente les olives.',
  },{
    531:modele('Lire l’ardoise','Reliez chaque garniture à son étiquette.',2,
      'Retrouvez la garniture dans le nom du produit. « Le » devient « au » et « les » devient « aux » après un nom de sandwich.',
      [auChoix('Garniture A'),auChoix('Garniture B')],duos,distincts),
    532:modele('Composer un sandwich','Écrivez le nom complet de chacun des deux sandwichs.',2,
      'Commencez par « un sandwich ». Vérifiez la forme qui introduit chaque garniture.',
      [auChoix('Première garniture'),auChoix('Seconde garniture')],paires.map(([a,b])=>[b,a]),distincts),
    533:modele('Corriger une contraction','Corrigez les deux noms du menu sans changer les garnitures.',2,
      'Remplacez « à le » par « au » et « à les » par « aux ».',
      [liste('Produit',bases),liste('Garniture au singulier',premier),liste('Garniture au pluriel',pluriels)],fautes,
      ([a,b])=>recettes[a].includes(b)?undefined:'Garniture absente de la carte.'),
    534:modele('Préciser la quantité','Ajoutez « de », « au » ou « aux » sur chaque ligne.',3,
      'La mesure appelle « de ». Le nom de la garniture commande le choix de « au » ou « aux ».',
      [liste('Mesure',mesures),liste('Pain',pain)],tranches),
    535:modele('Commander à deux','Lisez les deux cartes, puis écrivez une seule commande avec les quantités et les produits.',2,
      'Réponse possible. Les sandwichs se comptent directement. Pour le pain, gardez « tranche de » ou « tranches de ».',
      [auChoix('Sandwich'),liste('Pain',pain),liste('Sandwichs',['deux','trois']),liste('Tranches',['une','deux'])],commandes,distincts),
  }),
}
