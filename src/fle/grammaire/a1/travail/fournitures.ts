import lexique from '../../../dossier/banques.json'
import {lecon,liste,modele} from '../cahier/modele'
import {lines} from '../support'

const objets=lexique.outilsBureau
const articles=[
  ['ordinateur portable','m','ordinateurs portables'],['écran','m','écrans'],['souris','f','souris'],
  ['clé USB','f','clés USB'],['clavier','m','claviers'],['imprimante','f','imprimantes'],
  ['casque audio','m','casques audio'],['calculatrice','f','calculatrices'],['agrafeuse','f','agrafeuses'],
  ['trombone','m','trombones'],['tablette','f','tablettes'],['câble','m','câbles'],
  ['perforatrice','f','perforatrices'],['papier','',''],['chargeur','m','chargeurs'],
]
export const materiel=articles.map(([mot])=>mot)
export const outils=materiel.filter(mot=>mot!=='papier')
export function fourniture(mot:string){
  const i=materiel.indexOf(mot)
  const [,genre,pluriel]=articles[i]
  const image=mot==='papier'?'/lib/images/vocabulaire/ecole-bureau/papier.webp':objets[i].image
  const demande=genre==='m'?'d’un':genre==='f'?'d’une':'de'
  const neuf=genre==='m'?'neuf':'neuve'
  const defini=/^[aéio]/.test(mot)?'L’':genre==='m'?'Le ':'La '
  return {image,demande,neuf,pluriel,defini,genre}
}
export function etiquette(mot:string,n:number){
  const {genre,neuf,pluriel}=fourniture(mot)
  return n===1?[genre==='f'?'Une '+mot:'Un '+mot,neuf]:[(n===2?'Deux ':'Trois ')+pluriel,neuf+'s']
}
// Le premier objet manque. Chaque fiche de comparaison présente une seule
// différence. Dans la livraison, le dernier appareil est déjà arrivé.
const postes=[
  [2,1,4],[1,4,2],[4,2,1],[0,6,3],[3,0,14],[5,13,11],[6,1,0],[7,2,4],[8,13,9],[9,8,12],[10,11,14],[11,5,1],[12,8,9],[13,5,8],[14,10,6],
].map(indices=>indices.map(i=>materiel[i]))
const livraisons=lines(`
2 4 1
13 11 5
0 14 3
3 13 0
8 12 9
11 2 4
6 1 0
10 14 6
5 13 8
7 9 12
0 6 14
1 4 2
3 5 11
9 13 8
8 7 4
5 11 3
14 6 10
12 13 5
1 0 6
2 7 10
4 11 1
7 3 0
5 8 12
6 11 2
14 2 0
13 0 7
13 4 9
10 3 5
9 12 8
5 14 11
1 7 4
2 0 14
6 13 5
11 12 5
5 4 10
12 3 7
10 7 14
4 9 8
6 2 0
0 11 6
1 13 12
8 3 9
14 4 2
5 2 11
6 7 1
7 12 9
0 4 2
1 14 10
3 4 5
8 11 5`).map(row=>row.split(' ').map(i=>materiel[+i]))
// Remplacer le papier non comptable par un objet qui se compte.
const etiquettes=livraisons.map(([a,b,c],i)=>{
  const choix=outils.filter(o=>![a,b,c].includes(o))
  return [c,a==='papier'?choix[i%choix.length]:a,b==='papier'?choix[i%choix.length]:b]
})
const objetsDistincts=(f:string[])=>new Set(f).size!==f.length?'Choisissez des objets différents.':undefined
const objet=(nom:string)=>liste(nom,materiel)
export const fournitures={
  outilsBureau:lecon('outilsBureau',5,{
    id:'poste-besoin',title:'Demander et décrire du matériel',
    scene:['Il manque une souris.','J’ai besoin [d’une] souris.','L’imprimante est [neuve].'],
    rule:'« Avoir besoin de » indique ce qui manque. Je choisis la forme qui va avec le nom. Je dis « d’un » ou « d’une » pour un objet précis.',
    head:['Le matériel','La demande'],
    rows:[['Un câble','J’ai besoin [d’un] câble.'],['Une imprimante','J’ai besoin [d’une] imprimante.'],['Du papier','J’ai besoin [de] papier.']],
    change:'Un article ou plusieurs ?',why:'Pour décrire un objet, j’accorde « neuf » avec son nom. Au pluriel, j’ajoute un s.',
    pairs:[['Un écran [neuf]','Des écrans [neufs]'],['Une clé [neuve]','Des clés [neuves]']],
    remember:'Sans quantité précise, je dis « de papier » ou « d’écrans ». Le mot « écrans » commence par une voyelle.',
  },{
    411:modele('Comparer deux bureaux','Comparez les deux bureaux. Nommez l’objet absent avec « J’ai besoin ».',2,
      'Le bureau complet contient un objet de plus. Nommez seulement cet objet. Acceptez aussi « une souris d’ordinateur » pour une souris.',
      [objet('Objet absent'),objet('Outil présent'),objet('Autre outil présent')],postes,objetsDistincts),
    412:modele('Préparer la commande','Complétez avec « d’un », « d’une » ou « de ». Chaque objet se commande en un exemplaire.',3,
      'Pour un objet, choisissez « d’un » au masculin et « d’une » au féminin. Avec le papier sans quantité précise, utilisez « de ».',
      [objet('Premier article'),objet('Second article')],livraisons.map(t=>t.slice(0,2)),objetsDistincts),
    413:modele('Contrôler les fournitures','Accordez « neuf » sur chaque étiquette.',2,
      'Regardez le genre et le nombre. Une imprimante est neuve. Plusieurs imprimantes sont neuves. Plusieurs écrans sont neufs.',
      ['Un objet','Deux objets','Trois objets'].map(t=>liste(t,outils)),etiquettes,objetsDistincts),
    414:modele('Écrire au service','Demandez les deux articles absents avec « avoir besoin de ». Décrivez ensuite l’objet livré avec « neuf ».',2,
      'Réponse possible. Acceptez aussi « Nous avons besoin ». Vérifiez les deux demandes et l’accord de « neuf » au singulier.',
      [objet('Il manque'),objet('Il manque aussi'),liste('Livraison',outils)],livraisons,objetsDistincts),
  }),
}
