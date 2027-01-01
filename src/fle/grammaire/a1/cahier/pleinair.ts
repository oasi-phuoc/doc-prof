import { lecon, liste, modele, distincts } from './modele'
import lexique from '../../../dossier/banques.json'

const expressions=['chaud','froid','beau','mauvais','frais','doux','très chaud','très froid']
const observations=['du vent','du brouillard','du soleil','des nuages','de la neige','un orage','des éclairs','du givre']
const bulletins=[
  [0,1,0,1],[2,4,2,3],[5,3,0,4],[6,1,5,6],[4,0,3,0],[7,2,4,7],[5,1,1,2],[2,3,5,0],
  [6,5,2,6],[7,4,3,1],[2,1,7,4],[5,0,1,3],[3,4,6,7],[2,6,0,5],[1,3,4,3],[5,7,2,0],
].map(([a,b,c,d])=>[expressions[a],expressions[b],observations[c],observations[d]])
const symboles=['du soleil','du vent','du brouillard','des nuages','un orage','des éclairs']
const chutes=['pluie','neige']
const symbolesCarte=[...symboles,...chutes]
const pictogrammes:Record<string,string>={
  'du soleil':lexique.meteo[1].image,'du vent':lexique.meteo[2].image,'du brouillard':lexique.meteo[4].image,
  'des nuages':lexique.meteo[6].image,'un orage':lexique.meteo[5].image,'des éclairs':lexique.meteo[14].image,
  pluie:lexique.meteo[0].image,
  // Les flocons tombent. Un sapin déjà enneigé illustrerait « il y a de la neige ».
  neige:'/lib/images/vocabulaire/meteo/neige.webp',
}
export const picto=(symbole:string)=>pictogrammes[symbole]
export const temps=(s:string)=>s==='pluie'?'pleut':s==='neige'?'neige':'y a '+s
const horaires=[
  ['8 h','14 h'],['7 h','midi'],['10 h','18 h'],['6 h','9 h'],['15 h','20 h'],['11 h','16 h'],['9 h','17 h'],['13 h','19 h'],
]
const changements=symboles.flatMap((s,i)=>chutes.map((c,j)=>[...horaires[(i+2*j)%horaires.length],s,c]))
const villes=['Martigny','Sion','Sierre','Lausanne','Genève','Neuchâtel','Bulle','Brigue','Aigle','Vevey','Fribourg','Nyon']
const fautes=['il fait neige','il a neige','il est neige','il y a neiger']
const cartes=[
  [1,2,0,1,2,6],[0,1,1,2,6,7],[3,4,0,6,3,1],[5,6,3,4,7,2],[7,8,2,3,1,0],[9,10,1,5,4,7],
  [4,11,7,2,6,0],[2,7,3,0,1,4],[3,9,4,7,0,6],[8,0,5,6,2,7],[1,5,4,1,7,3],[11,6,0,3,7,1],
  [10,3,2,0,5,4],[6,0,6,7,3,2],[9,1,7,6,2,1],[5,4,0,2,1,3],
].map(([a,b,...donnees])=>[villes[a],villes[b],...donnees.map(n=>symbolesCarte[n])])
const sports=['le vélo','la natation','le tennis','l’escalade','le yoga','la randonnée','le football','le judo','le patinage','la danse','le ski','le kayak','l’équitation','la gymnastique','l’athlétisme','le cyclisme']
const solos=['Inès','Le capitaine','Ma sœur','L’entraîneur','Un voisin','Le groupe','La classe','Mon ami','La nouvelle élève','Le club','Léa','Notre prof']
const groupes=['Les deux équipes','Les élèves','Mes amis','Tom et Lina','Nos voisins','Les adultes','Les enfants','Les débutants','Les joueuses','Les moniteurs','Les membres du club','Les familles']
const cours=[
  [0,4,0,0],[1,2,2,10],[2,1,5,6],[3,9,4,7],[4,3,9,15],[5,7,6,5],[6,14,8,4],[7,11,1,3],[8,12,10,8],[9,8,3,1],[10,13,7,2],[11,15,11,9],
].map(([a,s,b,t])=>[solos[a],sports[s],groupes[b],sports[t]])
const troisSports=[
  [7,9,3],[1,12,10],[14,8,5],[13,3,0],[2,1,12],[3,13,4],[5,11,14],[12,0,9],[1,3,8],
  [4,14,5],[14,9,6],[3,10,1],[9,2,12],[13,7,14],[11,12,1],[15,5,3],
].map(ids=>ids.map(i=>sports[i]))
const jours=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche']
const heures=['8 h','10 h','13 h','15 h 30','17 h','18 h','19 h 15','20 h']
const activites=sports.map((s,i)=>[s,jours[(i+5)%7]])
const programmes=[
  [10,0,1,1,5],[3,2,0,6,0],[8,3,4,2,7],[2,6,3,5,2],[1,1,6,4,5],[4,0,7,3,6],[7,3,5,6,0],
  [6,4,8,2,3],[9,5,13,1,4],[12,6,9,0,5],[0,2,14,4,6],[5,5,11,6,1],[11,6,10,5,0],[14,1,2,3,3],[15,4,12,2,2],[13,0,15,5,1],
].map(([a,b,c,d,e])=>[sports[a],jours[b],sports[c],jours[d],heures[e]])
const uniques=(t:string[])=>new Set(t).size<t.length?'Choisissez des éléments distincts.':undefined
export const pleinair={
  meteo:lecon('meteo',0,{
    id:'tournures-meteo',title:'Les tournures de la météo',
    scene:['Quel temps fait-il ?','[Il fait] froid et [il y a] du vent.','Et à Sion ?','[Il pleut].'],
    rule:'Pour décrire le temps, je peux employer « il fait », « il y a » ou un verbe comme « pleuvoir ».',
    head:['Ce que je décris','Mon bulletin'],rows:[['La température','[Il fait] chaud.'],['Le vent','[Il y a] du vent.'],['La pluie qui tombe','Il [pleut].']],
    change:'Au sol ou dans le ciel',why:'La neige peut rester sur le sol. Quand je vois les flocons tomber, j’utilise directement le verbe « neiger ».',
    pairs:[['Le sol est blanc.','Il [y a] de la neige.'],['Les flocons tombent.','Il [neige].']],
    remember:'Je dis « il fait froid », « il y a du brouillard » ou « il neige ».',
  },{
    861:modele('Le bulletin à classer','Rangez les mots après « Il fait » ou « Il y a ».',3,'« Il fait » est suivi d’un adjectif. « Il y a » est suivi d’un nom avec son déterminant.',
      [liste('Il fait 1',expressions),liste('Il fait 2',expressions),liste('Il y a 1',observations),liste('Il y a 2',observations)],bulletins,uniques),
    862:modele('Le temps change','Observez les deux heures du bulletin de Sion. Complétez les phrases.',3,'Avec un groupe de mots comme « du vent », utilisez « il y a ». Pour la pluie ou la neige qui tombe, dites « il pleut » ou « il neige ».',
      ['Heure 1','Heure 2',liste('Premier temps',symboles),liste('Précipitations',chutes)],changements,distincts),
    863:modele('La phrase du présentateur','Des flocons tombent. Corrigez le bulletin avec le verbe « neiger ».',3,'Gardez le lieu et le pronom « il ». Employez le verbe « neiger » au présent.',
      [liste('Ville',villes),liste('Annonce à corriger',fautes)],villes.map((v,i)=>[v,fautes[i%4]])),
    864:modele('La carte mystère','Présentez la carte B à votre partenaire sans dire sa lettre. Votre partenaire retrouve A ou B.',2,'Réponse possible. Donnez la météo des deux villes de la deuxième carte. Votre partenaire choisit B.',
      [liste('Ville 1',villes),liste('Ville 2',villes),...['A1','A2','B1','B2'].map(n=>liste(n,symbolesCarte))],cartes,v=>distincts(v)||uniques(v.slice(2))),
  }),
  'a1-l19':lecon('a1-l19',0,{
    id:'faire-sport',title:'Faire au présent et nommer un sport',
    scene:['Vous [faites] du sport ?','Oui, nous [faisons de la] natation.','Et Inès ?','Elle [fait de l’]escalade.'],
    rule:'Le sujet commande le verbe « faire ». Le nom du sport commande la suite.',
    head:['Sujet et verbe','Activité'],rows:[['Je [fais], tu [fais]','[du] ski'],['Il [fait], elle [fait]','[de la] natation'],['Nous [faisons], vous [faites]','[de l’]escalade'],['Ils [font], elles [font]','[du] vélo']],
    change:'Du joueur au groupe',why:'Quand le sujet change, je garde la même forme devant le sport.',
    pairs:[['Tom [fait du] vélo.','Tom et Lina [font du] vélo.'],['Tu [fais de la] danse.','Nous [faisons de la] danse.']],
    remember:'Je dis « du » avec le, « de la » avec la et « de l’ » devant une voyelle.',
  },{
    871:modele('Les inscriptions','Lisez la liste du club. Entourez « fait » ou « font » sur chaque ligne.',4,'Cherchez le sujet. Un seul nom au singulier, même « le groupe », demande « fait ». Plusieurs personnes demandent « font ».',
      [liste('Sujet singulier',solos),liste('Premier sport',sports),liste('Sujet pluriel',groupes),liste('Deuxième sport',sports)],cours),
    872:modele('Les cartes de sport','Lisez les trois cartes. Ajoutez « du », « de la » ou « de l’ ».',3,'Regardez l’article de chaque carte. La préposition dépend du sport.',
      [1,2,3].map(i=>liste('Sport '+i,sports)),troisSports,uniques),
    873:modele('La réponse du groupe','Répondez oui au nom du groupe. Commencez par « Oui, nous ».',3,'On répond à « vous faites » par « nous faisons ». Reprenez le sport et le jour.',
      [liste('Sport',sports),liste('Jour',jours)],activites),
    874:modele('Le nouveau programme','Annoncez le nouvel entraînement avec « faire ». Indiquez les personnes, le sport, le jour et l’heure.',3,'Tom et Lina sont deux. Utilisez « font » puis la préposition du nouveau sport et le nouvel horaire.',
      [liste('Ancien sport',sports),liste('Ancien jour',jours),liste('Nouveau sport',sports),liste('Nouveau jour',jours),liste('Heure',heures)],programmes,v=>distincts([v[0],v[2]])),
  }),
}
