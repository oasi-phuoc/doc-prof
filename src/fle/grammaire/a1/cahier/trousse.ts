import { lecon, liste, modele, distincts } from './modele'
import lexique from '../../../dossier/banques.json'
import { album } from '../album'

export const objets=['un savon','un masque','une brosse','un pansement','un thermomètre','une bouillotte','une trousse de secours','une crème solaire','du dentifrice','un peigne']
const images=[2,4,8,0,11,10,1,3].map(i=>lexique.soins[i].image).concat(['dentifrice','peigne'].map(n=>'/lib/images/grammaire/fle/lexique/'+n+'.webp'))
export const imageDe=(n:string)=>images[objets.indexOf(n)]
const simples=objets.slice(0,6)
const comptables=simples.slice(0,5)
const nom=(s:string)=>s.slice(s.indexOf(' ')+1)
export const compte=(s:string,n:number)=>n===1?s:['','','deux','trois','quatre','cinq'][n]+' '+nom(s)+'s'
const paires=(id:number[][])=>id.map(v=>v.map(i=>objets[i]))
const contenus=paires([[0,1],[3,0],[2,3],[4,1],[5,0],[1,2],[4,3],[5,1],[3,1],[2,0],[4,2],[5,3],[1,0],[3,2],[0,4],[1,3]])
const trouve=paires([[9,2],[3,6],[0,8],[1,7],[4,0],[2,9],[7,5],[8,2],[3,5],[1,6],[6,7],[5,4],[0,3],[9,1],[8,9]])
const verifier=paires([[2,8],[1,3],[2,0],[9,2],[6,8],[5,1],[0,7],[0,4],[6,9],[4,7],[0,1],[4,3]])
const achats=[
  [0,1,2,1],[1,2,3,1],[2,3,2,1],[3,4,4,3],[4,1,2,1],[1,0,4,2],[3,1,3,1],[0,2,3,2],[2,4,3,1],[0,4,4,2],
  [1,3,3,2],[3,0,5,2],[4,3,3,2],[2,0,4,3],[1,4,5,3],[3,2,5,4],
].map(([a,b,n,m])=>[objets[a],objets[b],String(n),String(m)])
const quantites=comptables.flatMap(a=>[[3,1],[4,2],[4,3],[5,2]].map(([n,m])=>[a,String(n),String(m)]))
const duo=(noms:string[])=>[liste('Premier produit',noms),liste('Deuxième produit',noms)]
const nombres=[liste('Quantité demandée',['2','3','4','5']),liste('Quantité rangée',['1','2','3','4'])]
const comparer=(n:string,m:string)=>Number(n)<=Number(m)?'La quantité rangée doit être inférieure à la quantité demandée.':undefined
export const trajet=['à vélo','à pied','en courant','à trottinette']
export const activite=['roule','marche','court','avance']
export const chute=(p:string)=>p.endsWith('s')?'sont tombé'+(p==='Elles'?'es':'s'):'est tombé'+(p==='Elle'?'e':'')
const personnes=['Il','Elle','Ils','Elles']
const indices=['au parc','à la patinoire','sur le chemin','en forêt','devant le club','dans les escaliers','ce matin','à la sortie','près du pont','sur le terrain']
const rapports=indices.flatMap(s=>[['Elle',s],['Il',s]])
const binomes=[[0,1],[7,9],[2,5],[6,11],[9,10],[1,4],[4,3],[11,7],[8,6],[5,1],[2,3],[10,8]].map(v=>v.map(i=>album[i][0]))
export const duoPhoto=(n:string)=>album.find(r=>r[0]===n)!
const temoignages=[
  ['Samedi','au parc','Adam et Jules','Ils'],['Ce matin','sur la piste cyclable','Nora','Elle'],['Hier','devant le club','Léo','Il'],
  ['Lundi','dans les escaliers','Inès et Alba','Elles'],['Dimanche','à la patinoire','les deux amis','Ils'],
  ['Hier soir','au bord du lac','ma cousine','Elle'],['Mardi','près du pont','le cycliste','Il'],['Vendredi','sur la piste','les deux skieuses','Elles'],
  ['Ce matin','à la piscine','la nageuse','Elle'],['Mercredi','à l’entraînement','les joueurs','Ils'],['Hier','à la gare','les voyageuses','Elles'],
  ['Jeudi','sur le trottoir','le livreur','Il'],['Ce soir','devant la salle','Éric et Marc','Ils'],['Samedi matin','à l’arrêt de bus','mes voisines','Elles'],
  ['Dimanche soir','sur le sentier','le randonneur','Il'],['Hier','dans la cour','ma voisine','Elle'],
]
export const trousse={
  soins:lecon('soins',12,{
    id:'inventaire-trousse',title:'Il y a ou il manque',
    scene:['La trousse est prête ?','[Il y a] du savon et une brosse.','Et le dentifrice ?','[Il manque] du dentifrice.'],
    rule:'Je compare la liste avec le contenu de la trousse. « Il y a » annonce ce que je vois. « Il manque » indique ce que je dois ajouter.',
    head:['Dans la trousse','À ajouter'],rows:[['[Il y a] un masque.','[Il manque] un savon.'],['[Il y a] deux savons.','[Il manque] deux pansements.']],
    change:'Compter ce qui manque',why:'Je dois emporter trois pansements. Je compte ceux de la trousse.',
    pairs:[['Il y en a un.','[Il manque] deux pansements.'],['Il y en a trois.','Il [ne manque rien].']],
    remember:'Même si plusieurs choses manquent, je dis « il manque » au singulier.',
  },{
    691:modele('Dans la trousse','Observez la trousse. Nommez tout son contenu avec « il y a ».',3,'Comptez les produits avant de les nommer. « Il y a » ne change pas avec la quantité.',
      [liste('Premier produit',simples),liste('Deuxième produit',comptables)],contenus,distincts),
    692:modele('Avant de partir','Comparez la liste avec le contenu du sac. Complétez avec « Il y a » ou « Il manque ».',3,'Le produit rangé est dans le sac. Il faut ajouter l’autre produit.',
      duo(objets),trouve,distincts),
    693:modele('L’erreur de quantité','Comptez les places vides. Corrigez la deuxième phrase du message.',3,'Le nombre de places vides donne la quantité à ajouter.',
      [liste('Produit',comptables),...nombres],quantites,([,n,m])=>comparer(n,m)),
    694:modele('La liste des achats','Lisez la carte. Dictez uniquement ce qui manque avec « il manque ». Votre partenaire écrit le produit et la quantité.',3,'Réponse possible. Dictez la phrase complète. Sur la liste, écrivez seulement la quantité et le nom du produit.',
      [...duo(comptables),...nombres],achats,v=>distincts(v)||comparer(v[2],v[3])),
    695:modele('La trousse complète','Comparez les deux images avec la liste. Dites si tout est prêt en utilisant « manquer ».',3,'Si les deux produits sont dans la trousse, on peut écrire « Il ne manque rien ». Sinon, nommez le produit absent.',
      [...duo(objets),liste('État',['complète','incomplète'])],verifier.map((r,i)=>[...r,i%3===1?'incomplète':'complète']),distincts),
  }),
  blessures:lecon('blessures',11,{
    id:'tomber-passe-compose',title:'Tomber au passé composé',
    scene:['Pourquoi Léa marche avec des béquilles ?','Elle [est tombée] hier.','Les deux autres cyclistes aussi ?','Oui, ils [sont tombés].'],
    rule:'Pour raconter une chute, je conjugue « être » au présent et j’ajoute « tombé ». La fin du participe passé change avec le sujet.',
    head:['Une personne','Plusieurs personnes'],rows:[['Il [est tombé].','Ils [sont tombés].'],['Elle [est tombée].','Elles [sont tombées].']],
    change:'Quand on ajoute un deuxième sujet',why:'Je regarde le groupe entier. Le verbe passe de « est » à « sont ».',
    pairs:[['Léa est [tombée].','Léa et Inès sont [tombées].'],['Marc est [tombé].','Marc et Jin sont [tombés].']],
    remember:'J’ajoute e au féminin et s au pluriel. Au féminin pluriel, j’écris « tombées ».',
  },{
    701:modele('Avant et après','Reliez chaque dessin à sa légende. Le pronom est indiqué.',2,'L’action en cours se dit au présent. Pour raconter la chute, utilisez le passé composé.',
      [liste('Sujet',['Il','Elle']),liste('Activité',trajet)],['Il','Elle'].flatMap(p=>trajet.map(v=>[p,v]))),
    702:modele('Le rapport du club','Comparez les deux phrases. Soulignez les trois marques du pluriel dans la deuxième.',4,'Le pronom prend un s, « est » devient « sont » et le participe passé prend un s.',
      [liste('Sujet',['Il','Elle']),'Circonstance'],rapports),
    703:modele('À deux','La deuxième personne a fait la même chute. Ajoutez son prénom et accordez les mots.',3,'Deux personnes donnent « sont ». Écrivez « tombées » pour deux femmes ou « tombés » pour deux hommes.',
      [1,2].map(i=>liste('Prénom '+i,album.map(v=>v[0]))),binomes,([a,b])=>distincts([a,b])||(duoPhoto(a)[1]!==duoPhoto(b)[1]?'Choisissez deux personnes de même genre pour ce modèle.':undefined)),
    704:modele('Le message du témoin','Racontez la chute au club avec « tomber » au passé composé. Utilisez les trois indices.',4,'Réponse possible. Donnez le moment, la personne ou le groupe et le lieu. Vérifiez la terminaison de « tombé ».',
      ['Moment','Lieu','Sujet',liste('Pronom',personnes)],temoignages),
  }),
}
