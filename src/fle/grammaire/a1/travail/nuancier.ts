import {distincts,lecon,liste,modele} from '../cahier/modele'
import {article,paires} from './rayon'

const teintes:Record<string,[string,string]>={
  rouge:['rouge','#c92938'],bleu:['bleue','#2279c9'],jaune:['jaune','#ffd748'],vert:['verte','#388751'],
  noir:['noire','#272b35'],blanc:['blanche','#fff'],gris:['grise','#a2aab1'],rose:['rose','#f795ba'],
  violet:['violette','#7e49aa'],beige:['beige','#e6d2ae'],marron:['marron','#895838'],orange:['orange','#ed7915'],
}
export const teinte=(mot:string)=>teintes[mot][1]
const couleurs=Object.keys(teintes)
const invariables=['marron','orange']
const accordees=couleurs.slice(0,10)
const femininChange=['blanc','bleu','vert','noir','gris','violet']
export function accord(couleur:string,feminin:boolean,pluriel:boolean){
  const base=feminin?teintes[couleur][0]:couleur
  return base+(pluriel&&!base.endsWith('s')&&!invariables.includes(base)?'s':'')
}
export function habille(mot:string,ton:string){
  const {un,p,f}=article(mot)
  return un+' '+accord(ton,f||p&&mot!=='gants',p)
}
const code=paires(couleurs,`
15 a0 23 84 69 1b 25 37 9b 90
26 3b 47 58 8b 12 34 56 78 9a
4b 06 17 28 39 41 8a 63 7a 79
6a ab 03 68 27 38 49 5a 6b 08
19 2a 3a 4a 57 67 7b 89 0b 13`)
const tons=(label:string)=>liste(label,couleurs)
const formes=[
  ['pantalon','chemise','chaussures'],['pull','veste','chaussettes'],['manteau','robe','baskets'],
  ['jean','jupe','chaussures'],['gilet','chemise','baskets'],
]
export const ligneTenue=(mot:string)=>formes.find(f=>f[0]===mot)!
const variations=formes.flatMap(([mot],i)=>couleurs.filter((_,k)=>k!==i&&k!==9-i).map(c=>[mot,c]))
const feminin=['vestes','chemises','robes','jupes','chaussures']
const duos=paires(accordees,'56 40 81 23 97 05 14 27 38 69')
const classement=feminin.flatMap(mot=>duos.map(([a,b])=>[mot,a,b]))
const mauvais=paires(femininChange,'05 12 34 40 51 23 02 13 24 35')
const rectifier=feminin.slice(0,5).flatMap((mot,i)=>mauvais.map(([a,b],k)=>[mot,a,invariables[(k+i)%2],b]))
const nomPluriel=liste('Vêtements au pluriel',feminin)
const erreurs=(nom:string)=>liste(nom,femininChange)
export const nuancier={
  couleurs:lecon('couleurs',5,{
    id:'nuancier-accord',title:'Placer et accorder la couleur',
    scene:['Je cherche un pull [blanc].','Et deux chemises [blanches] ?'],
    rule:'La couleur se place après le nom. J’observe si le nom est masculin ou féminin, singulier ou pluriel.',
    head:['Au singulier','Au pluriel'],
    rows:[['Un pull [vert]','Des pulls [verts]'],['Une jupe [verte]','Des jupes [vertes]'],['Un chapeau [gris]','Des chapeaux [gris]']],
    change:'Quelle terminaison ?',why:'Je dis « blanc, blanche », « violet, violette » et « gris, grise ». Au pluriel, j’ajoute un s si nécessaire.',
    pairs:[['Un jean [violet]','Des robes [violettes]'],['Un gilet [orange]','Des vestes [orange]']],
    remember:'Pour indiquer une couleur, « orange » et « marron » restent identiques. Une veste marron, des vestes marron.',
  },{
    461:modele('Lire les codes','Reliez chaque code à la bonne commande.',2,
      'Le nom de la couleur est écrit à côté du code. Reconnaissez la même couleur malgré le changement de terminaison.',
      [tons('Échantillon A'),tons('Échantillon B')],code,distincts),
    462:modele('Changer de vêtement','Gardez la couleur indiquée et accordez-la si nécessaire.',2,
      'Le premier nom est masculin. Les deux suivants sont féminins, au singulier puis au pluriel.',
      [liste('Premier vêtement',formes.map(f=>f[0])),tons('Teinte')],variations),
    463:modele('Classer les couleurs','Classez les quatre couleurs. Écrivez-les comme elles apparaîtront sur la commande.',2,
      '« Marron » et « orange » sont invariables. Au féminin pluriel, les deux autres couleurs changent de forme.',
      [nomPluriel,...['Première couleur','Autre couleur'].map(label=>liste(label,accordees))],classement,([,a,b])=>distincts([a,b])),
    464:modele('Rectifier la commande','Corrigez seulement les deux groupes incorrects sur chaque bon.',2,
      'Vérifiez les terminaisons. La couleur des manteaux est déjà correcte.',
      [nomPluriel,erreurs('Couleur du lot'),liste('Manteaux',invariables),erreurs('Couleur de la casquette')],rectifier,([,a,,b])=>distincts([a,b])),
  }),
}
