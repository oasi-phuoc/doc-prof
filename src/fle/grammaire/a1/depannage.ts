import { makeBank } from '../model'
import { lines,task } from '../a1/support'

// Le sujet est indiqué par la situation, et non déduit de la position de la carte.
// Le chiffre est la personne de conjugaison de 1 (je) à 6 (ils ou elles).
const appareils=lines(`
Le linge est sale./Je/1/utiliser le lave-linge
La porte du réfrigérateur ferme mal./Tu/2/vérifier le joint
Les assiettes sont sales./Ma sœur/3/remplir le lave-vaisselle
Le tapis est plein de poussière./Nous/4/passer l’aspirateur
Les invités veulent du thé./Vous/5/allumer la bouilloire
La cafetière est en panne./Les voisins/6/prêter leur cafetière
Cette chemise est mouillée./Je/1/essayer le sèche-linge
Le pantalon est froissé./Tu/2/chercher le fer à repasser
Le congélateur est vide./Il/3/le nettoyer aujourd’hui
Il fait chaud dans le salon./Nous/4/mettre le ventilateur en marche
La soupe est froide./Vous/5/la réchauffer au micro-ondes
Le pain est sur la table./Les enfants/6/demander le grille-pain
L’eau reste froide./Je/1/signaler la panne du chauffe-eau
Le gâteau est prêt à cuire./Tu/2/préchauffer le four à bonne température
Le bébé préfère la purée./Elle/3/utiliser le mixeur
Le tambour du lave-linge est plein./Nous/4/lancer le programme
Le réfrigérateur est trop froid./Vous/5/régler sa température
Les verres sont propres./Mes amis/6/vider le lave-vaisselle
Le sac de l’aspirateur est plein./Je/1/acheter un sac neuf
La bouilloire est vide./Tu/2/ajouter de l’eau
Le filtre de la cafetière est sale./Mon père/3/rincer le filtre
Il pleut sur le balcon./Nous/4/sécher les serviettes dans la machine
Le fer à repasser est froid./Vous/5/ranger le fer dans le placard
La glace commence à fondre./Elles/6/vérifier la porte du congélateur
Le ventilateur fait trop de bruit./Je/1/choisir la vitesse lente
Le plat est en métal./Tu/2/choisir un bol pour le micro-ondes
Le grille-pain est trop petit./La vendeuse/3/proposer un autre modèle
Le chauffe-eau a une fuite./Nous/4/appeler la régie
Le four est froid./Vous/5/nettoyer la vitre du four
Le mixeur est très vieux./Mes parents/6/commander une pièce
Les serviettes déteignent./Je/1/séparer les couleurs avant le lavage
Le frigo est plein./Tu/2/déplacer les boissons
Le lave-vaisselle manque de sel./L’apprenti/3/ajouter du sel spécial
Le câble est abîmé./Nous/4/confier l’aspirateur au technicien
Le thé est servi./Vous/5/laisser refroidir la bouilloire sur le plan de travail
Il faut préparer dix cafés./Les serveuses/6/remplir la grande cafetière
Le sèche-linge est arrêté./Je/1/retirer les draps
Le fer à repasser est trop chaud./Tu/2/baisser la température
Le congélateur sonne./La concierge/3/contrôler l’écran
Le bureau est petit./Nous/4/choisir un ventilateur de table
Le minuteur a sonné./Vous/5/sortir le bol du micro-ondes
Les tartines sont trop brunes./Les clients/6/régler le grille-pain
Le chauffe-eau ne démarre pas./Je/1/prendre un rendez-vous
La tarte doit cuire trente minutes./Tu/2/programmer la minuterie du four
La pâte est trop épaisse./Il/3/verser du lait dans le mixeur
Le lave-linge vient de finir./Nous/4/étendre les chemises
Le nouveau frigo arrive lundi./Vous/5/mesurer la place dans la cuisine
La vaisselle sort sale./Les techniciens/6/tester le lave-vaisselle
Le bruit me dérange./Je/1/arrêter l’aspirateur
Il y a assez de café./Tu/2/éteindre la cafetière
`)

const professionnels=lines(`
Le lavabo est bouché./La plombière/3/déboucher le lavabo
La lumière ne fonctionne plus./Les électriciennes/6/tester la lampe
La clé tourne mal./Le serrurier/3/changer la serrure
Une étagère est cassée./Nous/4/avec les outils de menuiserie
Le chauffage ne démarre pas./Vous/5/vérifier la chaudière
La cuisine change de couleur./Je/1/peindre les murs demain
Le moteur fait du bruit./Tu/2/avec le garagiste
La montre est arrêtée./L’horloger/3/remplacer la pile
Un mur est abîmé./Les ouvriers/6/réparer le mur du salon
L’ordinateur est bloqué./L’informaticienne/3/voir l’écran
Nous devons planter deux clous./Je/1/avec un marteau
La vis de la poignée bouge./Tu/2/avec un tournevis
Le client veut suspendre un cadre./Nous/4/apporter la perceuse
La planche est trop longue./Vous/5/avec une scie
Le volet du haut est coincé./Ils/6/avec une grande échelle
Le tuyau de la douche fuit./Le plombier/3/changer le tuyau
Le courant saute souvent./Nous/4/contrôler le tableau électrique
La porte reste fermée./Je/1/ouvrir la porte avec le serrurier
La fenêtre laisse passer le vent./Le menuisier/3/poser un joint
Le four n’est plus sous garantie./Les techniciens/6/faire un devis
La peinture du plafond tombe./La peintre/3/préparer le plafond
Le pneu est à plat./Vous/5/chercher la voiture au garage
L’horloge du hall avance./Tu/2/régler l’horloge avec l’horloger
La façade est en travaux./Les ouvriers/6/installer une barrière
La connexion est lente./Nous/4/installer le nouveau câble
Le clou dépasse du mur./Je/1/retirer ce clou
La chaise bouge./Vous/5/resserrer les vis
La perceuse est en panne./Le technicien/3/remplacer le moteur
Les pièces de bois sont trop larges./Les menuisiers/6/scier les planches
Le toit doit être contrôlé./Tu/2/avec une autre échelle
Le robinet coule./Les plombières/6/changer le joint du robinet
Le couloir est sombre./L’électricien/3/ajouter une lampe
Il manque une clé./Je/1/chercher le double chez le serrurier
La table est trop haute./Nous/4/mesurer les pieds
Le lave-linge ne tourne plus./Vous/5/examiner le tambour
La chambre est vide./Les peintres/6/poser une première couche
Les freins font du bruit./Le garagiste/3/essayer la voiture
Le bracelet de la montre est cassé./Tu/2/récupérer la montre réparée
Les portes sont trop lourdes./Les ouvrières/6/à deux pour les porter
Les fichiers ont disparu./L’informaticien/3/chercher une copie
Il faut monter le petit meuble./Je/1/avec ma boîte à outils
Les chevilles sont trop petites./Vous/5/rapporter les bonnes pièces
La nouvelle prise est prête./Nous/4/avec la perceuse du chantier
Le placard a besoin de portes./La menuisière/3/prendre les mesures
Une tuile manque sur le toit./Les ouvriers/6/inspecter la toiture
La facture est prête./Tu/2/payer la réparation
Le client a perdu son devis./Je/1/donner une nouvelle copie
La réparation est finie./Nous/4/nettoyer le chantier
Un travail urgent commence./Vous/5/aider les apprentis
La panne est revenue./Elles/6/chercher la cause du problème
`)

const incidents=lines(`
Le radiateur reste froid./Je/1/la température de la pièce
Une flaque apparaît sous le robinet./Tu/2/une éponge sèche
La porte est bloquée./Ma voisine/3/son téléphone pour appeler le serrurier
La serrure est cassée./Nous/4/une photo des dégâts
Le courant est coupé./Vous/5/une lampe de poche
La poignée bouge./Les ouvriers/6/un tournevis
La clé est perdue./Je/1/le double dans le tiroir
Le tuyau fuit./Tu/2/un seau pour l’eau
Le thermostat est en panne./Le technicien/3/la référence du modèle
Une prise sort du mur./Nous/4/rendez-vous avec une électricienne
L’interrupteur ne marche plus./Vous/5/note de la panne
L’ampoule est cassée./Les voisins/6/un balai pour le verre
La charnière grince./Je/1/un peu d’huile
Le verrou résiste./Tu/2/une photo du verrou
Le plombier attend en bas./Elle/3/la clé de la cave
Le chauffage s’arrête chaque nuit./Nous/4/des notes sur les horaires
La douche coule toute la journée./Vous/5/le numéro de la régie
La porte est trop large./Les menuisiers/6/les mesures du cadre
Le réparateur est libre demain./Je/1/le premier rendez-vous
Le voisin sait changer une ampoule./Tu/2/conseil auprès de lui
Le tuyau fait un bruit étrange./Il/3/une vidéo du bruit
Le robinet doit être remplacé./Nous/4/le catalogue des pièces
Le serrurier vient en voiture./Vous/5/la place près de l’entrée
La porte ne ferme plus./Les locataires/6/contact avec le propriétaire
Le radiateur fait du bruit./Je/1/le manuel du chauffage
Une odeur vient de la prise./Tu/2/tes distances
Le voyant du thermostat clignote./La concierge/3/le message en photo
Le verrou est trop petit./Nous/4/un modèle plus long
La fuite vient de la cuisine./Vous/5/des chiffons pour le sol
L’interrupteur est mal placé./Les électriciens/6/du temps pour expliquer le problème
Mon ampoule est trop forte./Je/1/une ampoule moins puissante
La serrure a un numéro./Tu/2/un crayon pour le copier
La charnière est rouillée./La menuisière/3/une charnière neuve
La poignée manque sur le tiroir./Nous/4/celle du tiroir vide
Le chauffage est coupé ce soir./Vous/5/une couverture pour la nuit
Le sol du couloir est mouillé./Les enfants/6/un autre passage
La fuite touche aussi le garage./Je/1/des nouvelles du voisin
Le concierge ferme le local./Tu/2/ta clé avant de sortir
La réparation coûte cher./Il/3/le temps de lire le devis
La panne bloque l’ascenseur./Nous/4/les escaliers
La nouvelle prise arrive demain./Vous/5/la commande au magasin
La porte est en réparation./Les élèves/6/l’entrée de la cour
Le robinet est sous garantie./Je/1/la facture avec moi
Il manque une vis sur la poignée./Tu/2/la boîte de vis
Le thermostat est ancien./La technicienne/3/les dimensions du boîtier
La serrure gèle en hiver./Nous/4/rendez-vous avant les premiers froids
Le chauffagiste propose deux dates./Vous/5/la date de vendredi
Le plombier vient de partir./Elles/6/le relais pour le ménage
Le verrou est encore bloqué./Je/1/le bus pour aller chez le serrurier
Le devis est prêt./Tu/2/une décision pour les travaux
`)

function intervention(unit:string,infinitif:string,formes:string[],rows:string[]){
  return makeBank(unit,'Au présent, le verbe '+infinitif+' change avec le sujet. '+formes.map((f,i)=>['je','tu','il','nous','vous','ils'][i]+' '+f).join(' • ')+'.',
    'Expliquez la suite avec le verbe '+infinitif+' au présent.',rows.map(row=>{
      const [contexte,sujet,personne,fin]=row.split('/')
      const i=Number(personne)-1
      const forme=formes[i]
      const mots=[...new Set(formes)].filter(f=>f!==forme)
      const mauvais=formes[(i+3)%6]
      const autre=mots.find(m=>m!==mauvais)!
      const source=sujet+' • '+infinitif+' '+fin
      return task(sujet+' ['+forme+'] '+fin+'.',[mauvais,autre],source,
        'Mettez le verbe '+infinitif+' au présent.',contexte+' '+source+'. Comment former la phrase ?',
        infinitif,'Avec « '+sujet+' », écrivez « '+forme+' ».'+(infinitif==='pouvoir'?' Gardez le deuxième verbe à l’infinitif.':''))
    }),2)
}

export const depannage=[
  intervention('a1-l05','pouvoir',['peux','peux','peut','pouvons','pouvez','peuvent'],appareils),
  intervention('reparateurs','venir',['viens','viens','vient','venons','venez','viennent'],professionnels),
  intervention('pannes','prendre',['prends','prends','prend','prenons','prenez','prennent'],incidents),
]
