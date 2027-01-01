import { lecon, liste, modele, distincts } from './modele'

export const obligations=[
  ['présenter','la carte d’assurance'],['garder','le reçu'],['signer','le formulaire'],['montrer','l’ordonnance'],
  ['vérifier','la facture'],['payer','en espèces'],['conserver','le ticket de caisse'],['ranger','la carte bancaire'],
  ['demander','un reçu'],['compter','la monnaie'],['remplir','la demande de remboursement'],['préparer','la carte de fidélité'],
  ['apporter','une pièce d’identité'],['donner','son adresse'],['vérifier','la confirmation du paiement'],['retirer','la carte du lecteur'],
  ['taper','son code'],['envoyer','la facture à l’assurance'],['déposer','l’original au guichet'],['prendre','un numéro'],
]
export const actions=obligations.map(r=>r.join(' '))
const paires=[[0,1],[2,3],[3,6],[4,7],[6,0],[9,1],[10,12],[11,4],[12,18],[15,6],[19,0],[18,8],[17,1],[14,7],[16,9],[11,2]]
const caisses=[[3,5],[0,4],[19,14],[16,15],[6,17],[11,8],[12,3],[2,10],[18,13],[13,2],[4,9],[10,17],[0,7],[3,12],[15,1],[14,6],[5,8],[7,1],[0,2],[18,19]]
const associer=(ids:number[][])=>ids.map(v=>v.map(i=>actions[i]))
const duo=[liste('Première action',actions),liste('Deuxième action',actions)]
const avis=[liste('Action',actions)]
export const personnel=(s:string,p:string)=>s.replace('son ',p==='nous'?'notre ':p==='vous'?'votre ':'mon ')
const masculins=['flacon','tube','sachet','comprimé','sirop','médicament','antibiotique','spray','pilulier','emballage']
const feminins=['étiquette','boîte','pommade','gélule','vitamine','pastille','ordonnance','dose','crème','goutte']
const pluriels=(noms:string[])=>noms.map(n=>n+'s')
const articles=[masculins,feminins,pluriels(masculins),pluriels(feminins)]
const produits=articles.flat()
export const quel=(n:string)=>['Quel','Quelle','Quels','Quelles'][articles.findIndex(v=>v.includes(n))]
export const emballages=[
  ['boîte','comprimés'],['flacon','gouttes'],['tube','pommade'],['sachet','pastilles'],['pilulier','gélules'],['boîte','sachets'],
  ['flacon','sirop'],['boîte','tubes'],['tube','crème'],['flacon','vitamines'],['boîte','gélules'],['sachet','comprimés'],
]
const croquis=emballages.map(v=>v.join(' et '))
const inventaires=[
  'flacon/étiquette/tubes/gouttes','pommade/gélules/sachet/antibiotiques','médicaments/boîte/ordonnances/spray',
  'pastilles/pilulier/sachets/crème','étiquettes/comprimés/emballage/dose','vitamine/sachet/boîtes/tubes',
  'gélule/flacons/antibiotique/pommades','tubes/gouttes/étiquette/médicament','pastille/gélules/sirop/sachets',
  'pilulier/crème/tubes/doses','boîtes/comprimés/spray/ordonnance','emballage/gélules/pommade/flacons',
  'doses/vitamine/sachets/tube','médicament/crèmes/flacons/pastille','sachets/ordonnances/dose/antibiotique',
].map(s=>s.split('/'))
const transformations=[
  ['comprimés','boîte','cherchez-vous'],['gélules','pilulier','voulez-vous'],['boîte','sachets','préférez-vous'],
  ['flacon','gouttes','demandez-vous'],['pommade','tube','voulez-vous'],['sachets','pastilles','cherchez-vous'],
  ['pastilles','sachet','cherchez-vous'],['crème','tubes','voulez-vous'],['vitamines','flacon','préférez-vous'],
  ['sirop','boîtes','demandez-vous'],['spray','gouttes','achetez-vous'],['antibiotiques','gélules','prenez-vous'],
  ['gouttes','flacon','achetez-vous'],['sachet','boîte','cherchez-vous'],['boîtes','médicament','voulez-vous'],
  ['tubes','crème','préférez-vous'],['pilulier','pastilles','demandez-vous'],['flacons','pommade','cherchez-vous'],
]
const demandes=['pommade','tube','sirop','flacon','sachet','boîte','comprimé','gélule','pastille','crème','vitamine','pilulier']
export const pharmacie={
  'a1-l14':lecon('a1-l14',0,{
    id:'obligation-pharmacie',title:'Il faut ou devoir à la pharmacie',
    scene:['Que [faut]-il présenter ?','Il [faut] présenter la carte d’assurance.','Je [dois] aussi présenter une ordonnance ?'],
    rule:'« Il faut » indique une règle. Avec « devoir », je précise qui fait l’action.',
    head:['Avis de la pharmacie','Le client'],rows:[['[Il faut] garder le reçu.','Je [dois] garder le reçu.'],['[Il faut] payer à la caisse.','Nous [devons] payer à la caisse.']],
    change:'Une règle pour tous',why:'Quand je m’adresse aux clients, je dis « vous devez ». Sur une affiche, je peux donner la même règle avec « il faut ».',
    pairs:[['Vous [devez] montrer la carte.','[Il faut] montrer la carte.'],['Vous [devez] vérifier la facture.','[Il faut] vérifier la facture.']],
    remember:'Le verbe de l’action reste à l’infinitif après « il faut », « je dois », « nous devons » et « vous devez ».',
  },{
    671:modele('L’avis de la caisse','Lisez l’avis de la caisse. Reliez chaque action au bon complément.',3,'Suivez les indications de l’avis. Après « il faut », le verbe est à l’infinitif.',
      duo,associer(paires),distincts),
    672:modele('Une règle pour tous','Réécrivez l’avis avec « Il faut ».',4,'Remplacez « Vous devez » par « Il faut ». Gardez le verbe de l’action à l’infinitif.',
      avis,actions.map(s=>[s])),
    673:modele('Au comptoir','Reprenez la règle avec « devoir ». Parlez avec « je », puis avec « nous ».',3,'On dit « je dois » et « nous devons ». L’action reste à l’infinitif.',
      avis,actions.map(s=>[s])),
    674:modele('La note du client','Notez les deux obligations de cette caisse. Commencez chaque phrase par « Je dois ».',3,'Réponse possible. Faites deux phrases avec les deux actions de l’avis.',
      duo,associer(caisses),distincts),
  }),
  medicaments:lecon('medicaments',5,{
    id:'quel-medicament',title:'Quel, quelle, quels ou quelles',
    scene:['Je cherche des comprimés.','[Quels comprimés] cherchez-vous ?','Ceux de cette boîte.','[Quelle boîte] voulez-vous ?'],
    rule:'Le mot interrogatif s’accorde avec le nom qui suit. Je vérifie son genre et son nombre.',
    head:['Singulier','Pluriel'],rows:[['[Quel] tube ?','[Quels] tubes ?'],['[Quelle] boîte ?','[Quelles] boîtes ?']],
    change:'L’emballage ou le contenu',why:'La question change selon ce que je montre, même si je parle du même produit.',
    pairs:[['[Quel] flacon ?','[Quelles] gouttes ?'],['[Quelle] boîte ?','[Quels] comprimés ?']],
    remember:'Au féminin, j’écris « quelle ». Au pluriel, j’ajoute un s à « quel » ou « quelle ».',
  },{
    681:modele('La boîte ou son contenu','Lisez la question. Entourez le nom demandé sous le dessin.',2,'Repérez le nom qui suit le mot interrogatif. Il peut désigner l’emballage ou son contenu.',
      [liste('Dessin',croquis),liste('Nom demandé',['emballage','contenu'])],croquis.flatMap(x=>[[x,'contenu'],[x,'emballage']])),
    682:modele('L’inventaire','Ajoutez « quel », « quelle », « quels » ou « quelles » sur chaque étiquette.',3,'Vérifiez le genre et le nombre de chaque produit avant d’écrire le mot interrogatif.',
      [1,2,3,4].map(i=>liste('Étiquette '+i,produits)),inventaires,t=>new Set(t).size===4?undefined:'Choisissez quatre produits différents.'),
    683:modele('Un autre emballage','Remplacez le nom en gras par le nom indiqué. Réécrivez la question.',4,'Accordez le mot interrogatif avec le nouveau nom en conservant le reste de la question.',
      [liste('Premier nom',produits),liste('Nouveau nom',produits),'Fin de la question'],transformations,distincts),
    684:modele('Une commande imprécise','Demandez au client de préciser son choix. Utilisez le nom indiqué au singulier.',2,'Réponse possible. Posez une question au singulier avec « quel » ou « quelle » et le nom du produit.',
      [liste('Produit',demandes)],demandes.map(n=>[n])),
  }),
}
