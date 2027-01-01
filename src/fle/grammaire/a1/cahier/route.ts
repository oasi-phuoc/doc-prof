import { lecon, liste, modele, distincts } from './modele'
import { vowel } from '../support'
const villes=['Sion','Martigny','Aigle','Montreux','Genève','Lausanne','Morges','Nyon','Neuchâtel','Fribourg','Berne','Olten','Zurich','Bâle','Yverdon','Vevey','Orbe','Avenches','Estavayer','Bulle','Delémont']
export const depart=(ville:string)=>(vowel(ville)||ville==='Yverdon'?'d’':'de ')+ville
const trajets=[
  [0,1,2],[1,2,3],[2,3,15],[3,15,5],[15,5,6],[5,6,7],[6,7,4],[4,5,14],[14,16,5],[9,17,8],
  [9,10,11],[10,11,12],[13,11,10],[11,10,9],[8,14,5],[17,18,14],[14,18,17],[9,19,15],[20,13,11],[2,1,0],
].map(v=>v.map(i=>villes[i]))
const villesAChoisir=['Départ','Étape','Destination'].map(n=>liste(n,villes))
const paires=trajets.map(([d,,a])=>[d,a])
const verifier=(v:string[])=>new Set(v).size!==v.length?'Choisissez trois villes différentes.':undefined
const echanges=[
  ['Je peux vous prendre à la gare.','Vous pouvez me prendre au parking ?'],
  ['Je peux passer chez vous à 8 h.','Qui peut venir me chercher au bureau ?'],
  ['Je peux vous déposer devant le club.','Tu peux me prendre à la sortie du village ?'],
  ['Nous pouvons prendre deux personnes.','Vous pouvez nous prendre à trois ?'],
  ['Je peux te conduire à la piscine.','Tu peux venir me chercher à la mairie ?'],
  ['Il reste une place. Je peux te prendre.','Je cherche une place. Qui peut m’aider ?'],
  ['Je peux vous emmener à l’aéroport.','On peut venir avec vous jusqu’au centre ?'],
  ['On peut vous ramener après le concert.','Vous pouvez nous prendre pour le retour ?'],
  ['Je peux vous attendre au carrefour.','Pouvez-vous passer me chercher au parc ?'],
  ['Je peux te prendre après le travail.','Tu peux me ramener ce soir ?'],
  ['J’ai deux sièges libres. Je peux vous prendre.','Nous sommes deux, vous pouvez nous conduire ?'],
  ['Nous pouvons faire un détour pour vous.','Vous pouvez venir me chercher à la clinique ?'],
]
const lieux=['au parking Sud','devant la gare','à la piscine','près du cinéma','à la poste','au parking du marché','à la sortie du travail','à l’école','au stade','à la mairie','devant le supermarché','au camping','sous le pont','au parc','près du kiosque','à la station-service']
const disponibilites=lieux.map((l,i)=>[l,String([1,2,3,1][i%4]),String([2,1,1,3][i%4])])
const ami=[
  'venir au parking','me prendre à 8 h','attendre devant la poste','passer par la gare','me déposer à l’école','prendre mon sac',
  'nous conduire au centre','partir plus tôt','venir avec nous','réserver une place','ouvrir le coffre','avancer la voiture',
  'prévenir le conducteur','prendre deux passagers','me téléphoner demain','faire un détour par le parc','passer au retour','attendre cinq minutes',
]
const accords=lieux.map((l,i)=>[l,['deux','trois','deux','une'][i%4]])
const places=['1','2','3']
export const route={
  voiture:lecon('voiture',0,{
    id:'pouvoir-voiture',title:'Pouvoir pour proposer ou demander une place',
    scene:['[Vous pouvez] me prendre au parking ?','Oui, [je peux] vous prendre à 8 h.','Mon ami peut venir ?','Oui, vous [pouvez] venir à deux.'],
    rule:'Je propose une place avec « je peux ». Pour demander une place à quelqu’un, je lui pose une question.',
    head:['Offre','Demande'],rows:[['Je [peux] te prendre.','Tu [peux] me prendre ?'],['Je [peux] vous prendre.','Vous [pouvez] me prendre ?'],['Nous [pouvons] vous prendre.','Nous [pouvons] venir à deux ?']],
    change:'Parler à un ami',why:'Pour parler à un ami, je remplace « vous pouvez » par « tu peux ».',
    pairs:[['Vous [pouvez] venir ?','Tu [peux] venir ?'],['Vous [pouvez] me prendre ?','Tu [peux] me prendre ?']],
    remember:'Le verbe « pouvoir » change. Après « pouvoir », je garde « prendre » ou « venir » à l’infinitif.',
  },{
    771:modele('Qui cherche une place ?','Classez les messages. Écrivez A ou B dans chaque colonne.',3,'Une offre propose un trajet. Une demande cherche une place dans la voiture de quelqu’un.',
      ['Offre','Demande'],echanges,distincts),
    772:modele('À deux','Vous voyagez à deux. Complétez avec « pouvoir », puis cochez la seule voiture qui convient.',3,'Avec « nous », on dit « pouvons ». Choisissez la voiture qui a au moins deux places libres.',
      ['Lieu de départ',liste('Places de A',places),liste('Places de B',places)],disponibilites,([,a,b])=>(a==='1')===(b==='1')?'Une seule voiture doit avoir au moins deux places.':undefined),
    773:modele('À un ami','Posez la question à un ami avec « tu ». Gardez le reste du message.',4,'Remplacez « vous pouvez » par « tu peux ». Ne changez pas l’infinitif.',
      ['Question à partir de l’infinitif'],ami.map(s=>[s])),
    774:modele('La confirmation','Confirmez que vous pouvez prendre les passagers. Précisez le lieu de départ.',3,'Réponse possible. Répondez avec « je peux vous prendre » et le lieu indiqué.',
      ['Point de départ',liste('Places libres',['une','deux','trois'])],accords),
  }),
  autocar:lecon('autocar',0,{
    id:'partir-arriver',title:'Partir de et arriver à',
    scene:['Le car [part d’]où ?','Il [part de] Sion.','Il [arrive à] Martigny ?','Oui, puis il va à Aigle.'],
    rule:'Pour annoncer le départ, je dis « partir de ». Pour l’arrivée, je dis « arriver à ».',
    head:['Départ','Arrivée'],rows:[['Le car part [de] Sion.','Il arrive [à] Martigny.'],['Le car part [d’]Aigle.','Il arrive [à] Sion.']],
    change:'Au retour',why:'Les villes changent de rôle. Devant une voyelle, « de » devient « d’ ».',
    pairs:[['Je pars [de Genève].','J’arrive [à Genève].'],['Je pars [d’Olten].','J’arrive [à Olten].']],
    remember:'Je lis le trajet dans le sens de la flèche. Une ville au milieu peut être une simple étape.',
  },{
    781:modele('Le sens de la flèche','Entourez la ville de départ et la ville d’arrivée dans la phrase.',3,'La première ville est le départ. La dernière ville est l’arrivée. La ville du milieu est une étape.',
      villesAChoisir,trajets,verifier),
    782:modele('L’annonce du chauffeur','Annoncez le trajet avec « partir » et « arriver ». Commencez par « Le car ».',4,'Écrivez « le car part de » ou « le car part d’ » puis « arrive à ».',
      [villesAChoisir[0],villesAChoisir[2]],paires,distincts),
    783:modele('Le retour','Inversez le trajet. Écrivez l’annonce pour le retour.',4,'La dernière ville de l’aller devient la ville de départ du retour. Vérifiez si « de » devient « d’ ».',
      [villesAChoisir[0],villesAChoisir[2]],paires,distincts),
    784:modele('Le carnet incomplet','Dictez la deuxième étape à votre partenaire. Votre partenaire coche la bonne lettre.',3,'Le deuxième trajet commence dans la ville du milieu et finit dans la dernière ville.',
      villesAChoisir,trajets,verifier),
  }),
}
