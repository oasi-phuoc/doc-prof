import { lecon, liste, modele, distincts } from './modele'
import lexique from '../../../dossier/banques.json'

export const de=(n:string)=>n.replace(/^le /,'du ').replace(/^les /,'des ').replace(/^(la |l’)/,'de $1')
export const inverseDe=(s:string)=>s==='à gauche'?'à droite':'à gauche'
const meubles=['le lit','le fauteuil','l’armoire','la commode','la table','la chaise','le canapé']
const petits=['la lampe','le coussin','l’oreiller','la couverture']
const sens=['à gauche','à droite']
const position=['sur','sous']
const dansLaChambre=[
  ['le tapis','le lit','le fauteuil'],['la lampe','la chaise','la commode'],['le coussin','le canapé','la table'],['le tapis','la table','la chaise'],
  ['l’oreiller','l’armoire','le lit'],['la couverture','la commode','le canapé'],['le tapis','le canapé','la table'],
  ['la lampe','le fauteuil','le lit'],['le tapis','l’armoire','la commode'],['le coussin','la chaise','le fauteuil'],
  ['le tapis','le lit','la chaise'],['la couverture','le fauteuil','le canapé'],
]
const doubleVue=petits.flatMap(n=>position.map(v=>[n,v]))
const emplacement=meubles.flatMap((n,i)=>[1,4,5].map(k=>[n,meubles[(i+k)%meubles.length],sens[(i+k)%2]]))
const triptyque=['le lit','le fauteuil','la chaise','le canapé'].flatMap(n=>position.flatMap(v=>sens.map(c=>[n,v,c])))
const distinctsTrois=(v:string[])=>new Set(v).size===3?undefined:'Choisissez trois éléments différents.'
const images:Record<string,string>=Object.fromEntries([...lexique.chambre,...lexique.paysages].map(v=>[v.word,v.image]))
images['les vignes']='/lib/images/tcf/catalogue/vegetaux/vigne.webp'
images['l’eau']=images['la rivière']
export const imageSejour=(s:string)=>images[s]
const nature=['le lac','les vignes','la forêt','la cascade','le glacier','la grotte','la montagne','le rocher','le champ','la prairie','la rivière','le ruisseau','le fleuve','la colline','l’eau']
const eau=['le lac','la rivière','le ruisseau','le fleuve','l’eau']
const promenade=[
  [2,0,1,3],[1,10,2,6],[3,11,2,4],[4,0,5,6],[5,10,4,1],[6,12,8,9],[7,11,3,2],[8,0,3,6],[9,10,6,3],[13,11,5,2],[1,0,5,7],[5,11,1,4],
].map(v=>v.map(n=>nature[n]))
const sentier=nature.slice(0,10).flatMap((n,i)=>[1,3].map(k=>[n,eau[(i+k)%5]]))
const remplacer=[
  [0,10],[10,14],[14,0],[0,11],[11,12],[12,14],[12,0],[0,14],[14,11],[11,10],[10,0],[10,12],
].map(v=>v.map(n=>nature[n]))
const pauses=nature.slice(0,10).flatMap((n,i)=>[2,4].map(k=>[n,eau[(i+k)%5]]))
const lieux=[liste('Près de',nature),liste('Au bord de',eau)]
const listeMeubles=[liste('Meuble 1',meubles),liste('Meuble 2',meubles)]
export const sejour={
  chambre:lecon('chambre',0,{
    id:'position-chambre',title:'Situer les meubles et les objets',
    scene:['Où est la lampe ?','Elle est [sur la table].','Et la table ?','Elle est [à droite du lit].'],
    rule:'Je situe un objet par rapport à un autre. Pour dire « entre », je nomme deux repères.',
    head:['Question','Réponse'],rows:[['Où est le coussin ?','[Sur] le lit.'],['Où est le sac ?','[Sous] la table.'],['Où est le tapis ?','[Entre] le lit [et] le fauteuil.']],
    change:'Changer de point de repère',why:'Je reste au même endroit. Si je commence par l’autre meuble, la gauche et la droite s’inversent.',
    pairs:[['Le lit est [à gauche] de la table.','La table est [à droite] du lit.'],['L’armoire est [à droite] du canapé.','Le canapé est [à gauche] de l’armoire.']],
    remember:'Je dis « à gauche du lit », « à droite de la table » ou « près de l’armoire ».',
  },{
    841:modele('Le point de repère','Soulignez les deux meubles qui servent de repères dans la légende.',3,'Les deux repères sont après « entre » et sont reliés par « et ».',
      [liste('Objet à situer',[...petits,'le tapis']),...listeMeubles],dansLaChambre,distinctsTrois),
    842:modele('La lampe a bougé','Comparez les deux vues. Complétez la légende de B avec « sur » ou « sous ».',2,'Observez la vue B. « Sur » indique le dessus du meuble. « Sous » indique le sol sous la table.',
      [liste('Objet',petits),liste('Vue B',position)],doubleVue),
    843:modele('Le même emplacement','Décrivez le même emplacement en commençant par le meuble indiqué après la flèche.',4,'Inversez la gauche et la droite, puis adaptez la forme de « de » au nouveau repère.',
      [...listeMeubles,liste('Position',sens)],emplacement,distincts),
    844:modele('La chambre à retrouver','Décrivez la chambre B avec deux indices. Situez la lampe et le meuble par rapport à la table.',2,'Réponse possible. Indiquez la position de la lampe et le côté où se trouve le meuble. Il faut les deux indices.',
      [liste('Meuble',['le lit','le fauteuil','la chaise','le canapé']),liste('Lampe',position),liste('Côté du meuble',sens)],triptyque),
  }),
  paysages:lecon('paysages',1,{
    id:'promenade-suisse',title:'Près de et au bord de',
    scene:['Le chemin passe [près du lac] ?','Oui. On marche aussi [près des vignes].','On fait une pause [au bord de l’eau] ?'],
    rule:'Pour indiquer un lieu avec « près de » ou « au bord de », je vérifie l’article du nom qui suit.',
    head:['Paysage','Sur le sentier'],rows:[['le lac','près [du] lac'],['la forêt','près [de la] forêt'],['l’eau','au bord [de l’]eau'],['les vignes','près [des] vignes']],
    change:'La forme dépend du nom',why:'Quand je change le paysage, j’adapte le petit groupe devant le nom.',
    pairs:[['Au bord [du lac]','Au bord [de la rivière]'],['Près [de la grotte]','Près [des vignes]']],
    remember:'De et le deviennent « du ». De et les deviennent « des ». Je garde « de la » et « de l’ ».',
  },{
    851:modele('La promenade','Reliez chaque légende à sa vue numérotée.',2,'Lisez la légende entière. Deux des quatre vues ne correspondent à aucune légende.',
      [...lieux,liste('Autre vue 1',nature.slice(0,10)),liste('Autre vue 2',nature.slice(0,10))],promenade,v=>new Set(v).size<4?'Choisissez quatre vues distinctes.':undefined),
    852:modele('La légende du sentier','Complétez avec « du », « de la », « de l’ » ou « des ».',4,'Le premier nom suit « près », le second suit « au bord ». Regardez leur genre et leur nombre.',
      lieux,sentier,distincts),
    853:modele('Le parcours modifié','Remplacez le lieu de départ par le nouveau paysage. Gardez « au bord ».',3,'Après « au bord », remplacez « du » par « de la » ou « de l’ » si le nouveau nom le demande.',
      [liste('Premier trajet',eau),liste('Nouveau trajet',eau)],remplacer,distincts),
    854:modele('La carte de randonnée','Écrivez une légende pour chaque pause. Utilisez « près de » puis « au bord de ».',2,'Réponse possible. Acceptez une autre activité si la légende garde le lieu et la préposition attendue.',
      lieux,pauses,distincts),
  }),
}
