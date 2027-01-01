import lexique from '../../../dossier/banques.json'
import {lecon,liste,modele,distincts} from '../cahier/modele'
import {join,vowel} from '../support'
const base=lexique['a1-l11']
const plats=['omelette','galette','brioche','pomme','poire','tranche de pain','crêpe','part de tarte','banane','tartine']
const groupes:Record<string,string[]>={
  'du':['fromage','gratin','brocoli','fromage de chèvre','riz'],
  'de la':['purée','salade','quiche','soupe de légumes','salade composée'],
  'de l’':['huile','eau'],
  'des':['frites','champignons','carottes','tomates','olives'],
}
const ingredients=Object.entries(groupes).flatMap(([mot,noms])=>noms.map(n=>[mot,n]))
const cas=ingredients.map(([,n])=>n)
const refus=[...cas,'saucisses','jambon','viande'].filter(n=>n!=='eau')
export function part(nom:string){
  if(nom==='saucisses')return 'des'
  if(nom==='jambon')return 'du'
  if(nom==='viande')return 'de la'
  return ingredients.find(([,n])=>n===nom)![0]
}
export const quantite=(n:string)=>join(part(n),n)
export const de=(nom:string)=>join(vowel(nom)?'d’':'de',nom)
export const sansViande=(nom:string)=>'Je ne mange pas '+de(nom)+'.'
export function imagePlat(nom:string){
  const cartes=[...base,...lexique.marche,...lexique.recette]
  const mot=nom==='champignons'?'champignon':nom==='tomates'?'tomate':nom==='carottes'?'carotte':nom
  const legume=cartes.find(c=>c.word.replace(/^(le |la |l’|les )/,'')===mot)
  if(legume)return legume.image
  const supplements:Record<string,string>={fromage:'vocabulaire/aliments/fromage',riz:'vocabulaire/aliments/riz',
    eau:'vocabulaire/boissons/eau',olives:'vocabulaire/fruits/olive'}
  return '/lib/images/'+supplements[mot]+'.webp'
}
// Dix menus et cinq assiettes par menu. Les ingrédients d’une même
// famille ne sont jamais proposés ensemble dans un menu.
const assortiments=[
  '31 00 23 42 14','03 44 21 10 32','34 11 20 43 02','32 01 44 13 20','30 14 23 42 01',
  '44 02 30 21 12','33 12 00 40 23','41 34 23 11 00','01 22 44 13 30','43 31 12 24 00',
]
const menus=assortiments.flatMap((ligne,i)=>ligne.split(' ').map(code=>[plats[i],groupes.du[+code[0]],groupes['de la'][+code[1]]]))
const plateaux=groupes.du.flatMap((a,i)=>groupes['de la'].flatMap((b,j)=>[0,1].map(k=>
  [a,b,groupes['de l’'][k],groupes.des[(i+2*j+k)%groupes.des.length]])))
const refusGroupes=['jambon','saucisses','huile','viande','fromage de chèvre']
const garnitures=['champignons','gratin','frites','tomates','salade','brocoli','riz','fromage','carottes','olives']
const questions=garnitures.flatMap(mot=>refusGroupes.map(ajout=>[ajout,mot]))
const tickets=cas.flatMap((mot,i)=>['jambon','saucisses','viande'].slice(0,i===0?2:3).map(ajout=>[mot,ajout]))
const non=(label:string)=>liste(label,refus)
export const assiettes={
  'a1-l11':lecon('a1-l11',4,{
    id:'menu-partitifs',title:'Commander un plat et refuser un ajout',
    scene:['Je prends [du] fromage et [des] frites.','Je ne mange pas [de] jambon.'],
    rule:'Pour commander sans donner une quantité précise, je choisis le petit mot qui précède l’aliment.',
    head:['L’aliment','Ma commande'],
    rows:[['Le brocoli','Je prends [du] brocoli.'],['La salade','Je prends [de la] salade.'],['L’huile','Je prends [de l’]huile.'],['Les frites','Je prends [des] frites.']],
    change:'Comment refuser ?',why:'Avec « je ne mange pas », je mets « de » devant le nom. Devant une voyelle, j’écris « d’ ».',
    pairs:[['Je mange [des] saucisses.','Je ne mange pas [de] saucisses.'],['Je mange [de l’]huile.','Je ne mange pas [d’]huile.']],
    remember:'Je parle ici de ce que je mange. Pour parler de mes goûts, je dis « Je n’aime pas le jambon. »',
  },{
    501:modele('Lire la composition','Soulignez les groupes avec « du » ou « de la ».',3,
      'Soulignez le petit mot et le nom de l’aliment. Ne soulignez pas le groupe avec « une ».',
      [liste('Une portion',plats),liste('Aliment masculin',groupes.du),liste('Aliment féminin',groupes['de la'])],menus,
      ([a,,b])=>a.includes(b)||b.includes(a)?'Choisissez deux plats différents.':undefined),
    502:modele('Composer une assiette','Ajoutez « du », « de la », « de l’ » ou « des » sur chaque bon.',2,
      'Repérez le genre, la voyelle initiale ou le pluriel de chaque aliment.',
      Object.values(groupes).map((noms,i)=>liste('Aliment '+(i+1),noms)),plateaux),
    503:modele('Refuser l’ajout','Répondez aux deux propositions avec « Je ne mange pas ».',2,
      'Après « je ne mange pas », écrivez « de » ou « d’ » avant le nom. Gardez la marque du pluriel.',
      [non('Premier ajout'),non('Deuxième ajout')],questions,distincts),
    504:modele('Rectifier le ticket','Confirmez votre choix avec « Je prends ». Refusez l’ajout avec « Je ne mange pas ».',2,
      'Reprenez uniquement ce qui a été commandé dans la première phrase. Refusez l’ajout dans la seconde.',
      [liste('Commande',cas),liste('À retirer',['jambon','saucisses','viande'])],tickets),
  }),
}
