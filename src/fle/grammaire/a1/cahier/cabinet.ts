import { lecon, liste, modele, distincts } from './modele'

export const nom=(n:string)=>n.replace(/^(le |la |l’|les )/,'')
export const destination=(n:string)=>n.replace(/^le /,'au ').replace(/^les /,'aux ').replace(/^(la |l’)/,'à $1')
export const pluriel=(n:string)=>'les '+nom(n)+(n==='le genou'?'x':n==='le bras'?'':'s')
export const zones=['le genou','la cheville','le pied','le bras','la main','le poignet','la hanche','la jambe','l’épaule','le coude']
const douleurs=zones.flatMap(n=>[n,pluriel(n)])
const localisations=zones.concat(['la gorge','la tête','le ventre','la poitrine'])
const zonesNom=['le ventre','la tête','l’estomac','les pieds','la gorge','les jambes','le dos','l’oreille','l’épaule','le genou','les mains','la cheville','les yeux','la nuque','l’index','le bras','la poitrine','les poignets','le cœur','l’œil']
const groupes=[
  [0,1,2,3],[9,4,8,10],[11,14,6,5],[7,13,17,15],[12,18,16,8],[19,3,4,6],[5,1,9,7],[13,18,10,14],
  [6,11,8,17],[16,15,2,12],[14,10,1,15],[17,0,7,11],[12,7,4,9],[2,16,5,18],[3,6,13,8],
].map(ids=>ids.map(i=>zonesNom[i]))
const doubles=[
  [6,1],[0,2],[11,3],[18,16],[4,7],[12,1],[13,8],[8,15],[6,5],[2,16],[10,17],[3,5],[9,11],[13,6],[0,18],[14,15],[19,7],[6,9],[1,4],[10,3],
  [5,8],[9,0],[13,12],[15,16],[7,8],[19,13],[1,2],[6,17],[9,5],[16,4],
].map(ids=>ids.map(i=>zonesNom[i]))

// De vraies répliques du cabinet et du patient. L’ordre est celui du dialogue.
const appels=[
  ['Vous pouvez venir lundi à 9 h ?', 'Oui, je peux venir.'],
  ['Je peux vous recevoir après le repas.', 'Merci, cela me convient.'],
  ['Est-ce que je peux venir ce soir ?', 'Oui, le docteur est là jusqu’à 18 h.'],
  ['Pouvez-vous passer plus tôt pour la prise de sang ?', 'Je travaille le matin.'],
  ['Je peux déplacer ma consultation à mardi ?', 'Un instant, je regarde l’agenda du cabinet.'],
  ['Je vous propose le premier rendez-vous demain.', 'D’accord, je prends le premier bus.'],
  ['Puis-je venir à la place de ma sœur ?', 'Oui, je change le nom sur notre agenda.'],
  ['Le médecin a une place à midi. Vous êtes libre ?', 'Non, je suis en cours à midi.'],
  ['Je peux passer pour mon vaccin ce matin ?', 'Nous avons une place à 11 h.'],
  ['Est-ce que je peux venir après mon travail ?', 'À quelle heure finissez-vous ? Je consulte le planning.'],
  ['Nous pouvons vous recevoir vendredi. Ça va ?', 'Parfait, merci de me rappeler l’adresse.'],
  ['Je peux venir sans rendez-vous cet après-midi ?', 'Le cabinet ferme à midi aujourd’hui.'],
]
const ordreAppels=['le cabinet','la patiente']
const agenda=['4/6','12/8','18/19','23/22','3/9','11/5','15/18','30/29','9/10','26/25','5/12','24/17','1/4','16/11','19/23','8/2','25/30','22/15','10/18','29/24'].map(x=>x.split('/'))
export const jours=Array.from({length:30},(_,i)=>['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'][(i+4)%7]+' '+(i?i+1:'1er'))
const horaires=[
  ['mardi','9 h','11 h','Je travaille jusqu’à 10 h.','11 h'],
  ['jeudi','14 h','15 h 30','Mon cours commence à 15 h.','14 h'],
  ['vendredi','10 h','12 h','Je prends le train à 11 h 30.','10 h'],
  ['lundi','8 h','9 h 30','Je dépose les enfants à 8 h.','9 h 30'],
  ['mercredi','11 h 15','16 h','Je suis libre le matin.','11 h 15'],
  ['samedi','8 h 30','10 h','Mon bus arrive à 9 h 10.','10 h'],
  ['vendredi','13 h','17 h','J’ai cours de 14 h à 18 h.','13 h'],
  ['jeudi','10 h 30','14 h','Je travaille toute la matinée.','14 h'],
  ['mercredi','8 h 15','11 h','J’ai une réunion de 10 h à 12 h.','8 h 15'],
  ['mardi','14 h 45','16 h 30','Je sors de l’école à 16 h.','16 h 30'],
  ['lundi','10 h','15 h','Je garde ma nièce tout l’après-midi.','10 h'],
  ['jeudi','8 h','13 h 15','Je suis libre pendant la pause de midi, de 12 h à 14 h.','13 h 15'],
  ['mardi','15 h','17 h','Je dois être à la gare à 16 h 30.','15 h'],
  ['vendredi','11 h','14 h 30','Je suis en formation jusqu’à midi.','14 h 30'],
]
const confirmations=[
  ['jeudi','14 h','le docteur Martin'],['lundi','8 h 15','la docteure Bühler'],['samedi','10 h','le pédiatre Rossi'],['mardi','17 h 45','la dentiste Roux'],
  ['mercredi','11 h','le docteur Amini'],['vendredi','13 h 30','la docteure Blanc'],['demain','9 h','le dentiste Lopez'],['ce matin','10 h 45','le docteur Meyer'],
  ['cet après-midi','16 h 30','la docteure André'],['lundi prochain','15 h','le docteur Bernard'],['jeudi prochain','11 h 30','la docteure Simon'],['demain matin','7 h 45','la pédiatre Dubois'],
]
const uniques=(v:string[])=>new Set(v).size<v.length?'Évitez les répétitions.':undefined
export const cabinet={
  'a1-l13':lecon('a1-l13',0,{
    id:'localiser-douleur',title:'Avoir mal au, à la, à l’ ou aux',
    scene:['Où avez-vous mal ?','J’ai mal [au genou].','À un seul genou ?','Non, [aux deux genoux].'],
    rule:'Pour dire où j’ai mal, je regarde l’article de la partie du corps.',
    head:['La partie du corps','J’ai mal…'],rows:[['le ventre','[au] ventre'],['la tête','[à la] tête'],['l’épaule','[à l’]épaule'],['les pieds','[aux] pieds']],
    change:'Une ou plusieurs douleurs',why:'Pour ajouter une deuxième douleur, je répète le petit groupe qui indique où j’ai mal.',
    pairs:[['J’ai mal [au dos].','J’ai mal [au dos] et [à la tête].'],['Il a mal [à l’oreille].','Il a mal [aux oreilles].']],
    remember:'À et le deviennent « au ». À et les deviennent « aux ». Je garde « à la » et « à l’ ».',
  },{
    621:modele('Localiser la douleur','Cochez la silhouette qui correspond au message.',2,'Une marque indique une douleur d’un seul côté. « Aux » indique plusieurs parties du corps.',
      [liste('Zone douloureuse',douleurs)],douleurs.map(x=>[x])),
    622:modele('Compléter les messages','Ajoutez « au », « à la », « à l’ » ou « aux ».',4,'Choisissez selon l’article de chaque nom. On dit « au ventre » mais « à l’estomac ».',
      [1,2,3,4].map(i=>liste('Zone '+i,zonesNom)),groupes,uniques),
    623:modele('Vérifier la note','Observez la flèche. Corrigez seulement le groupe de mots incorrect.',2,'La flèche confirme la partie du corps. Vérifiez son article avant de corriger le groupe.',
      [liste('Partie montrée',localisations)],localisations.map(x=>[x])),
    624:modele('Transmettre deux douleurs','Parlez de Lina avec « elle ». Gardez les deux douleurs dans la même phrase.',4,'Le verbe change. « J’ai mal » devient « Elle a mal ». Gardez les deux groupes avec leur préposition.',
      [liste('Première douleur',zonesNom),liste('Deuxième douleur',zonesNom)],doubles,distincts),
  }),
  consultation:lecon('consultation',1,{
    id:'proposer-rendez-vous',title:'Proposer un autre rendez-vous',
    scene:['Je ne peux pas venir mardi. [Est-ce que je peux] venir jeudi ?','[Vous pouvez] venir jeudi à 10 h ?','Oui, je confirme.'],
    rule:'Pour demander une autre date, je précise le jour et l’heure qui me conviennent.',
    head:['Qui parle ?','Exemple'],rows:[['Le patient','Est-ce que [je peux] venir lundi ?'],['Le cabinet','[Vous pouvez] venir lundi à 9 h ?'],['Le patient','Oui, [je peux] venir.']],
    change:'Plus tôt ou plus tard',why:'Mon rendez-vous est prévu mercredi. Je demande à changer le jour.',
    pairs:[['Je veux venir lundi, avant mercredi.','Je souhaite [avancer] le rendez-vous.'],['Je veux venir vendredi, après mercredi.','Je souhaite [reporter] le rendez-vous.']],
    remember:'Après « je peux » ou « vous pouvez », je laisse le verbe à l’infinitif. Je peux venir, avancer ou reporter.',
  },{
    631:modele('Reconnaître le rôle','Lina téléphone au cabinet. Qui propose un changement en A ? Qui répond en B ?',3,'Le cabinet consulte son planning. La patiente, Lina, parle de ses disponibilités.',
      ['Proposition','Réponse',liste('Qui propose ?',ordreAppels)],appels.map(([x,y],i)=>[x,y,ordreAppels[[2,4,6,8,9,11].includes(i)?1:0]]),distincts),
    632:modele('Changer de date','Lisez l’agenda. Complétez avec « avancer » ou « reporter ».',4,'Plus tôt, on avance le rendez-vous. Plus tard, on le reporte.',
      [liste('Date initiale',jours),liste('Nouvelle date',jours)],agenda.map(v=>v.map(n=>jours[Number(n)-1])),distincts),
    633:modele('Trouver l’heure commune','Comparez les deux agendas. Posez la question au cabinet avec « Est-ce que je peux ».',3,'Réponse possible. Précisez le jour et le seul horaire qui convient aux deux agendas.',
      ['Jour','Première heure','Deuxième heure','Mon agenda','Heure possible'],horaires,([,a,b,,h])=>a===b||![a,b].includes(h)?'Précisez deux heures différentes et retenez une des deux.':undefined),
    634:modele('Confirmer le changement','Écrivez un court message au cabinet. Confirmez le jour, l’heure et le médecin.',3,'Réponse possible. Le cabinet doit pouvoir retrouver le rendez-vous grâce à ces trois informations.',
      ['Jour','Heure','Médecin avec son article'],confirmations),
  }),
}

const etre=['malade','enrhumée','fatiguée','pâle','essoufflée','épuisée','allergique au pollen','grippée']
const avoir=['de la fièvre','des frissons','chaud','froid','la nausée','mal au ventre','un rhume','mal à la tête','une allergie','mal au cœur']
const symptomes=[
  [0,1,0,1],[2,3,2,4],[4,0,3,5],[6,5,4,7],[1,3,2,9],[7,4,1,3],[5,2,0,5],[6,7,6,8],[3,4,5,7],[1,2,1,8],
  [0,7,2,6],[5,1,3,7],[2,4,4,8],[3,0,6,9],[6,2,1,9],[5,4,3,6],
].map(([a,b,c,d])=>[etre[a],etre[b],avoir[c],avoir[d]])
const sensations=[
  ['Nous','froid dans la salle.','J’','chaud au soleil.'],
  ['Tu','chaud avec ton pull ?','Les enfants','froid dehors.'],
  ['Mon frère','froid ce matin.','Vous','chaud, vous aussi ?'],
  ['Les voisins','chaud au dernier étage.','Nous','froid au rez-de-chaussée.'],
  ['J’','froid en sortant de la piscine.','Tu','chaud dans l’eau ?'],
  ['Vous','froid aux mains ?','La petite','chaud avec ses gants.'],
  ['Elle','chaud sous la couverture.','J’','froid sans mon pyjama.'],
  ['Vous','chaud après la course.','Ils','froid sur le banc.'],
  ['Mes amis','froid à la patinoire.','Tu','chaud sur la glace ?'],
  ['Nous','chaud en cuisine.','On','froid sur la terrasse.'],
  ['Ton fils','froid aux pieds ?','Nous','chaud près du feu.'],
  ['J’','chaud en montant les escaliers.','Vous','froid dans le couloir ?'],
]
export const present:Record<string,string>={'J’':'ai',Tu:'as',Nous:'avons',Vous:'avez',Elle:'a',On:'a',Ils:'ont','La petite':'a','Ton fils':'a','Mon frère':'a','Les enfants':'ont','Les voisins':'ont','Mes amis':'ont'}
export const accords:Record<string,[string,string]>={
  Lina:['est','e'],Yanis:['est',''],Je:['suis','e'],Tu:['es',''],Nous:['sommes','es'],Vous:['êtes','s'],Elles:['sont','es'],Ils:['sont','s'],
  'Le patient':['est',''],'Ta sœur':['est','e'],'Mes garçons':['sont','s'],'Les filles':['sont','es'],'Ma collègue':['est','e'],'Mon petit frère':['est',''],
}
const rhumes=Object.keys(accords).map((p,i)=>[p,[
  '','ce matin','depuis hier','aujourd’hui','en hiver','en ce moment','après le voyage','depuis dimanche',
  'depuis trois jours','encore','tous les deux','aussi','depuis la rentrée','souvent',
][i]||'maintenant'])
const notes=[
  ['Nora','elle','fatigue','froid'],['Julien','il','rhume','fièvre'],['Le bébé','il','maladie','chaud'],
  ['Ma sœur','elle','pâleur','nausée'],['Le patient','il','fatigue','frissons'],['Ma fille','elle','rhume','mal à la gorge'],
  ['Le voisin','il','grippe','mal à la tête'],['La patiente','elle','grippe','froid'],['Ma mère','elle','fatigue','mal au dos'],
  ['Le petit','il','pâleur','mal au ventre'],['Notre amie','elle','maladie','fièvre'],['Karim','il','rhume','froid'],
  ['Mon oncle','il','fatigue','chaud'],['La cliente','elle','rhume','frissons'],['Anne','elle','pâleur','mal au cœur'],
  ['Le garçon','il','grippe','mal à la gorge'],
]
export const adjectifs:Record<string,string>={fatigue:'fatigué',rhume:'enrhumé',maladie:'malade',pâleur:'pâle',grippe:'grippé'}
const membres=(i:number)=>Array.from(new Set(notes.map(v=>v[i])))
export const sante={
  symptomes:lecon('symptomes',0,{
    id:'sensations',title:'Être ou avoir pour décrire un symptôme',
    scene:['Vous [êtes] malade ?','Oui, je [suis] enrhumée.','Vous [avez] de la fièvre ?','Non. Mais j’[ai] froid.'],
    rule:'Je décris mon état avec « être » et un adjectif. Pour dire ce que je ressens, je peux utiliser « avoir ».',
    head:['Être','Avoir'],rows:[['Je [suis] malade.','J’[ai] de la fièvre.'],['Tu [es] enrhumé.','Tu [as] un rhume.'],['Elle [est] fatiguée.','Elle [a] des frissons.']],
    change:'La température',why:'Pour dire que je ressens le chaud ou le froid, j’emploie « avoir ». Pour parler du thé, j’emploie « être ».',
    pairs:[['Le thé [est chaud].','J’[ai chaud].'],['La salle [est froide].','Nous [avons froid].']],
    remember:'Avec « être », j’accorde l’adjectif. Avec « avoir », « chaud » et « froid » ne changent pas.',
  },{
    641:modele('Reconstruire les messages','Lina décrit ses symptômes. Classez les fins de phrase dans les deux colonnes.',3,'« Je suis » permet de décrire l’état de Lina. Elle dit « J’ai » devant « chaud », « froid » ou le nom du symptôme.',
      [liste('Je suis · 1',etre),liste('Je suis · 2',etre),liste('J’ai · 1',avoir),liste('J’ai · 2',avoir)],symptomes,uniques),
    642:modele('Dire une sensation','Complétez avec « avoir » au présent.',4,'Repérez le sujet de chaque phrase. Par exemple, « j’ai froid » et « nous avons froid ».',
      [liste('Premier sujet',Object.keys(present)), 'Première sensation',liste('Deuxième sujet',Object.keys(present)), 'Deuxième sensation'],sensations),
    643:modele('Changer la formulation','Réécrivez la phrase avec « être » et « enrhumé ». Faites l’accord.',4,'La forme d’« être » dépend du sujet. L’adjectif s’accorde avec la personne ou le groupe qui a un rhume.',
      [liste('Sujet',Object.keys(accords)),'Quand ?'],rhumes),
    644:modele('Rédiger une note','Décrivez la personne en deux phrases. Utilisez « être » puis « avoir ».',3,'Réponse possible. Dites d’abord dans quel état est la personne. Précisez ensuite ce qu’elle ressent.',
      ['Personne',liste('Pronom de reprise',['elle','il']),liste('État',membres(2)),liste('Symptôme',membres(3))],notes),
  }),
}
