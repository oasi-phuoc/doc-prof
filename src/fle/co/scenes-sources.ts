import { localDocuments } from '../voix-provisoires'
import grammaire from './scenes-grammaire.json'

// Le numéro est permanent sur les QR. Les voix locales restent remplaçables
// sans réimprimer la feuille, en conservant l'identifiant du dialogue.
const illustres:[code:number,id:string,image:string,group:string][]=[
  [1200,'fle-co-cadeaux-02','/lib/images/grammaire/fle/lexique/bague.webp','bijouterie'],
  [1201,'fle-co-accessoires-04','/lib/images/grammaire/fle/lexique/lunettes-de-soleil.webp','lunettes'],
  [1202,'fle-co-matieres-01','/lib/images/grammaire/fle/lexique/laine.webp','laine'],
  [1203,'fle-co-matieres-08','/lib/images/grammaire/fle/lexique/velours.webp','rideau'],
  [1204,'fle-co-a1-l12-06','/lib/images/grammaire/fle/lexique/sandwich.webp','sandwich'],
  [1205,'fle-co-viennoiseries-07','/lib/images/grammaire/fle/lexique/pain-au-chocolat.webp','viennoiserie'],
  [1206,'fle-co-boissons-09','/lib/images/vocabulaire/boissons/carafe.webp','carafe'],
  [1207,'fle-co-boissons-02','/lib/images/vocabulaire/boissons/limonade.webp','limonade'],
  [1208,'fle-co-patisseries-01','/lib/images/grammaire/fle/lexique/gateau-danniversaire.webp','gateau'],
  [1209,'fle-co-recette-05','/lib/images/vocabulaire/electromenager/balance-de-cuisine.webp','balance'],
  [1210,'fle-co-monCorps-05','/lib/images/vocabulaire/corps/main.webp','main'],
  [1211,'fle-co-monVisage-08','/lib/images/vocabulaire/corps/bouche.webp','bouche'],
  [1212,'fle-co-symptomes-02','/lib/images/grammaire/fle/lexique/toux.webp','toux'],
  [1213,'fle-co-symptomes-07','/lib/images/grammaire/fle/lexique/fievre.webp','fievre'],
  [1214,'fle-co-soignants-03','/lib/images/grammaire/fle/lexique/dentiste.webp','dentiste'],
  [1215,'fle-co-centres-09','/lib/images/grammaire/fle/parcours/a2-mot-radiographie.webp','main'],
  [1216,'fle-co-a1-l14-09','/lib/images/grammaire/fle/lexique/ordonnance.webp','ordonnance'],
  [1217,'fle-co-a1-l14-05','/lib/images/grammaire/fle/parcours/a2-mot-recu.webp','quittance'],
  [1218,'fle-co-medicaments-06','/lib/images/grammaire/fle/lexique/medicament.webp','medicament'],
  [1219,'fle-co-medicaments-05','/lib/images/grammaire/fle/lexique/thermometre.webp','thermometre'],
  [1220,'fle-co-soins-10','/lib/images/vocabulaire/hygiene/shampoing.webp','produits-hygiene'],
  [1221,'fle-co-blessures-06','/lib/images/grammaire/fle/lexique/pansement.webp','pansement'],
  [1222,'fle-co-garde-04','/lib/images/fle/dossier/pharmacie-ouverte-la-nuit.webp','nuit'],
  [1223,'fle-co-garde-02','/lib/images/vocabulaire/actions/porte-fermee.webp','fermeture'],
  [1224,'fle-co-a1-l16-06','/lib/images/grammaire/fle/parcours/a2-mot-quai.webp','quai'],
  [1225,'fle-co-billets-05','/lib/images/grammaire/fle/parcours/a2-mot-automate-a-billets.webp','automate'],
  [1226,'fle-co-voiture-08','/lib/images/vocabulaire/ville/parking.webp','parking'],
  [1227,'fle-co-autocar-04','/lib/images/grammaire/fle/lexique/station-service.webp','aire'],
  [1228,'fle-co-autocar-07','/lib/images/grammaire/fle/lexique/autocar.webp','autocar'],
  [1229,'fle-co-a1-l17-04','/lib/images/vocabulaire/voyage/embarquement.webp','embarquement'],
  [1230,'fle-co-a1-l17-08','/lib/images/vocabulaire/voyage/aeroport.webp','aeroport'],
  [1231,'fle-co-bagages-01','/lib/images/grammaire/fle/roles/bagages.webp','tapis-bagages'],
  [1232,'fle-co-formalites-07','/lib/images/vocabulaire/voyage/visa.webp','visa'],
  [1233,'fle-co-a1-l18-03','/lib/images/grammaire/fle/parcours/a2-mot-cle.webp','cle'],
  [1234,'fle-co-pension-03','/lib/images/tcf/co/bg/auberge.webp','auberge'],
  [1235,'fle-co-chambre-05','/lib/images/vocabulaire/maison/lit.webp','lit'],
  [1236,'fle-co-chambre-09','/lib/images/vocabulaire/maison/oreiller.webp','lit'],
  [1237,'fle-co-paysages-08','/lib/images/grammaire/fle/lexique/montagne.webp','montagne'],
  [1238,'fle-co-paysages-03','/lib/images/grammaire/fle/lexique/lac.webp','lac'],
  [1239,'fle-co-meteo-07','/lib/images/grammaire/fle/parcours/a2-mot-orage.webp','orage'],
  [1240,'fle-co-meteo-09','/lib/images/grammaire/fle/parcours/a2-mot-vent.webp','vent'],
  [1241,'fle-co-artistes-07','/lib/images/vocabulaire/metiers/chanteuse.webp','chanteuse'],
  [1242,'fle-co-artistes-04','/lib/images/grammaire/fle/lexique/pianiste.webp','piano'],
  [1243,'fle-co-artistes-10','/lib/images/vocabulaire/metiers/danseuse.webp','danse'],
  [1244,'fle-co-a1-l20-10','/lib/images/fle/parcours/billets-spectacle.webp','theatre'],
]
const voix=new Map(localDocuments.map(clip=>[clip.id,clip]))
export const catalogueScenes=[...grammaire,...illustres.flatMap(([code,id,image,group])=>{
  const clip=voix.get(id)
  return clip?.genre==='Dialogue' ? [{code,src:clip.src,label:clip.label,image,group}] : []
})]
