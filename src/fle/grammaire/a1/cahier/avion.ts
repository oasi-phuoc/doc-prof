import { lecon, liste, modele, distincts } from './modele'
import { nom } from './cabinet'

const trajets=[
  ['Rome','l’Italie'],['Bruxelles','la Belgique'],['Paris','la France'],['Montréal','le Canada'],['Téhéran','l’Iran'],
  ['New York','les États-Unis'],['Lisbonne','le Portugal'],['Genève','la Suisse'],['Amsterdam','les Pays-Bas'],
  ['Berlin','l’Allemagne'],['Madrid','l’Espagne'],['Rabat','le Maroc'],['Vienne','l’Autriche'],['Athènes','la Grèce'],
  ['Tokyo','le Japon'],['Dublin','l’Irlande'],['Londres','le Royaume-Uni'],['Dakar','le Sénégal'],['Oslo','la Norvège'],
  ['Stockholm','la Suède'],['Sion','la Suisse'],['Bâle','la Suisse'],['Milan','l’Italie'],['Zurich','la Suisse'],
]
export const villes=[...new Set(trajets.map(([v])=>v))]
const pays=[...new Set(trajets.map(([,p])=>p))]
export const paysDe=(ville:string)=>trajets.find(([v])=>v===ville)![1]
export const arrivee=(n:string)=>(n.startsWith('le ')?'au ':n.startsWith('les ')?'aux ':'en ')+nom(n)
export const provenance=(n:string)=>(n.startsWith('le ')?'du ':n.startsWith('les ')?'des ':n.startsWith('l’')?'d’':'de ')+nom(n)
const vols=[
  ['V12','Rome','15 h'],['V15','Bruxelles','17 h'],['L28','Paris','9 h 30'],['P11','Genève','8 h 10'],['S03','Madrid','18 h 20'],
  ['Z46','Vienne','10 h 15'],['T54','Téhéran','21 h'],['A27','Berlin','13 h 40'],['R21','Dublin','6 h 05'],['E63','Oslo','17 h 30'],
  ['F03','Athènes','12 h'],['V37','Stockholm','16 h 15'],['G38','Milan','14 h 45'],['L66','Zurich','19 h 50'],
]
const choix=vols.map(([ref,ville,h])=>ref+' · '+ville+' · '+h)
export const vol=(v:string)=>vols[choix.indexOf(v)]
const escales=[
  [7,2,0],[11,6,3],[9,1,5],[7,8,14],[15,16,2],[6,10,12],[4,9,1],[13,0,7],[8,2,17],[2,23,4],
  [10,7,9],[3,16,8],[18,19,15],[12,1,11],[19,13,22],[22,0,6],[17,11,10],[5,3,16],[1,6,17],[14,12,18],
].map(v=>v.map(i=>trajets[i][0]))
const voyages=[
  [6,7],[0,2],[20,0],[2,3],[3,5],[5,8],[7,9],[16,4],[9,11],[17,2],[8,6],[12,13],[13,18],[10,19],[11,15],[15,14],[14,10],[18,12],[4,16],[1,17],
]
const billets=voyages.map(v=>v.map(i=>trajets[i][0]))
const paysBillets=billets.map(v=>v.map(paysDe))
const etiquettes=[
  [0,6,42,24],[5,7,15,51],[8,1,23,32],[3,9,14,41],[4,11,62,26],[2,8,83,38],[6,5,35,53],[14,0,71,17],
  [15,17,60,16],[2,3,97,79],[13,12,58,85],[7,18,46,64],[1,10,73,37],[19,13,90,19],[11,2,52,25],[9,5,12,21],
].map(([a,b,x,y])=>[pays[a],pays[b],String(x),String(y)])
const types=['sac à dos','valise','sac de voyage','bagage à main','sac de sport','petite valise']
const bagages=pays.map((p,i)=>[types[i%types.length],String(39+7*i%59),p])
const departs=pays.map((p,i)=>[p,String(31+2*i),String(32+2*i)])
const points=[liste('Départ',villes),liste('Arrivée',villes)]
const paysChoix=[liste('Pays de départ',pays),liste('Pays d’arrivée',pays)]
const verifEtapes=(v:string[])=>new Set(v).size===3?undefined:'Utilisez trois villes différentes.'
const verifEtiquettes=(v:string[])=>distincts(v)||distincts(v.slice(2))
const verifBagages=(v:string[])=>distincts(v.slice(1))
export const avion={
  'a1-l17':lecon('a1-l17',0,{
    id:'arriver-pays',title:'La destination avec à, en, au ou aux',
    scene:['Vous prenez le vol pour Bruxelles ?','Non, je vais [à Montréal], [au Canada].'],
    rule:'Pour les villes proposées, je dis « à ». Pour le pays, je regarde son nom et son article.',
    head:['Ville','Pays'],rows:[['[À] Bruxelles','[En] Belgique'],['[À] Téhéran','[En] Iran'],['[À] Montréal','[Au] Canada'],['[À] New York','[Aux] États-Unis']],
    change:'Lire une destination',why:'Sur le billet, « pour » annonce la destination du vol. Avec « arriver », je donne la ville et le pays.',
    pairs:[['Le vol [pour] Rome','Il arrive [à] Rome, [en] Italie.'],['Le vol [pour] Lisbonne','Il arrive [à] Lisbonne, [au] Portugal.']],
    remember:'Pour ces pays, je dis « en » au féminin ou devant une voyelle, « au » au masculin devant une consonne et « aux » au pluriel.',
  },{
    791:modele('Le panneau des arrivées','Retrouvez le numéro du vol. Complétez les deux autres traits avec « à » ou « en ».',3,'L’heure et la ville permettent de retrouver le vol. Pour ces destinations, la ville prend « à » et le pays « en ».',
      [liste('Vol demandé',choix),liste('Autre vol',choix)],choix.map((v,i)=>[v,choix[(i+3)%choix.length]]),distincts),
    792:modele('Ville et pays','Annoncez la ville et le pays avec « arriver ». Commencez par « Nous ».',4,'Écrivez « Nous arrivons à » puis la ville. Pour le pays, choisissez « en », « au » ou « aux ».',
      [liste('Arrivée',villes)],villes.map(v=>[v])),
    793:modele('Destination modifiée','Corrigez les deux lieux de l’annonce. Réécrivez toute la phrase.',3,'L’annonce corrigée doit indiquer la nouvelle ville et son pays avec les deux prépositions.',
      [liste('Ancienne destination',villes),liste('Nouvelle destination',villes)],billets,distincts),
    794:modele('Un message à la famille','Lisez le billet. Dites à votre famille où vous allez avec « aller ». Indiquez la ville et le pays de la destination finale.',3,'Réponse possible. Ne confondez pas l’escale avec l’arrivée. Indiquez le dernier lieu du billet.',
      [points[0],liste('Escale',villes),points[1]],escales,verifEtapes),
  }),
  bagages:lecon('bagages',0,{
    id:'provenance-valises',title:'La provenance des bagages',
    scene:['Cette valise [vient] d’où ?','Elle [vient du] Portugal.','Et ces sacs ?','Ils [viennent des] Pays-Bas.'],
    rule:'J’utilise « venir » pour dire d’où arrivent les bagages. Je choisis la préposition selon le pays.',
    head:['Étiquette','Annonce'],rows:[['La France','Le sac vient [de] France.'],['L’Italie','Il vient [d’]Italie.'],['Le Portugal','Il vient [du] Portugal.'],['Les Pays-Bas','Il vient [des] Pays-Bas.']],
    change:'Une ou plusieurs valises',why:'Le nombre de valises commande le verbe. Il ne dépend pas du nom du pays.',
    pairs:[['La valise [vient] des États-Unis.','Les valises [viennent] des États-Unis.'],['Le sac [vient] d’Italie.','Les sacs [viennent] d’Italie.']],
    remember:'Devant une voyelle, « de » devient « d’ ». Avec le nom de ces pays, je dis « du Portugal » et « des Pays-Bas ».',
  },{
    801:modele('Le tapis roulant','Reliez chaque étiquette à l’annonce exacte du tapis.',3,'Vérifiez le numéro de la valise et son pays de départ.',
      [liste('Pays A',pays),liste('Pays B',pays),'Numéro A','Numéro B'],etiquettes,verifEtiquettes),
    802:modele('Le pays de départ','Ajoutez « de », « d’ », « du » ou « des ».',4,'Pour les pays proposés, utilisez « d’ » devant une voyelle, « du » au masculin, « de » au féminin et « des » au pluriel.',
      [liste('Sac',pays),liste('Valise',pays)],paysBillets,distincts),
    803:modele('Deux valises ensemble','Écrivez une seule légende avec « venir ». Commencez par « Ces valises ».',3,'Accordez le verbe avec les valises au pluriel. Choisissez la préposition d’après le pays indiqué.',
      [liste('Pays',pays),'Numéro A','Numéro B'],departs,verifBagages),
    804:modele('L’objet perdu','Signalez le type, le numéro et la provenance du bagage. Faites deux phrases et utilisez « venir ».',3,'Réponse possible. Donnez le type et le numéro du bagage, puis précisez d’où il vient.',
      [liste('Bagage',types),'Numéro',liste('Pays',pays)],bagages),
  }),
  formalites:lecon('formalites',3,{
    id:'controle-trajet',title:'D’où venez-vous et où allez-vous ?',
    scene:['[D’où] venez-vous ?','Je viens [du Portugal].','[Où] allez-vous ?','Je vais [en Suisse].'],
    rule:'« D’où » avec « venir » demande le point de départ. « Où » avec « aller » demande la destination.',
    head:['Départ','Arrivée'],rows:[['Je viens [de Lisbonne].','Je vais [à Genève].'],['Je viens [du Portugal].','Je vais [en Suisse].'],['Je viens [d’Italie].','Je vais [en France].']],
    change:'Changer de sens',why:'Au retour, le départ devient l’arrivée. Je change les lieux et leurs prépositions.',
    pairs:[['Je viens [du Canada].','Je vais [au Canada].'],['Je viens [des Pays-Bas].','Je vais [aux Pays-Bas].']],
    remember:'Je regarde la flèche du billet avant de répondre. Je viens du lieu de départ et je vais vers l’arrivée.',
  },{
    811:modele('Les deux rubriques','Lisez le billet et reliez chaque question à la bonne réponse.',3,'« D’où » correspond au départ. « Où allez-vous » correspond à l’arrivée.',
      points,billets,distincts),
    812:modele('L’échange au contrôle','Complétez les réponses du voyageur en respectant le sens du trajet.',3,'Avec « venir », choisissez la provenance. Avec « aller », choisissez la destination.',
      paysChoix,paysBillets,distincts),
    813:modele('Le billet du retour','Le voyageur répète les phrases de l’aller. Corrigez-les pour son retour.',3,'Inversez les pays. Adaptez aussi chaque préposition au verbe et au pays.',
      paysChoix,paysBillets,distincts),
    814:modele('Le voyage de Lina','Demandez à Lina son départ et sa destination. Vouvoyez-la. Annoncez ensuite son trajet.',2,'Réponse possible. Posez les deux questions puis reprenez le trajet avec « Lina vient » et « va ».',
      points,billets,distincts),
  }),
}
