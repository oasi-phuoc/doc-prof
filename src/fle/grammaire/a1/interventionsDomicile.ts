import {lines} from './support'
import lexique from '../../dossier/banques.json'

// Les cartes qui servent à compter les états restent distinctes des récits.
// Le mixeur ne sert pas de prérequis. L’action suit toujours pouvoir.
export const appareils=[
  'laver mes vêtements','garder le lait au frais','laver la vaisselle','aspirer la poussière',
  'chauffer de l’eau','préparer le café','sécher le linge','repasser ma chemise','congeler le pain',
  'rafraîchir la pièce','réchauffer le plat','griller le pain','avoir de l’eau chaude','cuire le gâteau',
].map((action,i)=>({...lexique['a1-l05'][i],action}))

// Appareil, action habituelle, situation qui empêche cette action, aide à demander.
export const usages=lines(`
0/laver les draps/Le lave-linge ne démarre plus./appeler le service de dépannage
1/garder le lait au frais/La porte du réfrigérateur ferme mal./vérifier le joint
2/nettoyer les verres/Le lave-vaisselle laisse des traces./lancer un second lavage
3/aspirer le tapis/Le sac de l’aspirateur est plein./apporter un sac neuf
4/faire du thé/La bouilloire est cassée./me prêter votre bouilloire
5/préparer un café/Le bouton de la cafetière est bloqué./regarder le bouton
6/sécher les serviettes/Le sèche-linge reste froid./me montrer le séchoir
7/repasser un pantalon/Le fer à repasser ne chauffe plus./me prêter un fer
8/congeler la soupe/Le congélateur est plein./faire un peu de place
9/rafraîchir la chambre/Le ventilateur ne tourne plus./ouvrir les fenêtres
10/réchauffer le repas/La porte du micro-ondes est bloquée./réserver la cuisine du bas
11/griller les tartines/Le grille-pain ne s’allume plus./me passer du pain frais
12/prendre une douche chaude/Le chauffe-eau est arrêté./prévenir la régie
13/cuire une tarte/Le four reste froid./me montrer un autre four
0/ouvrir la porte du lave-linge/La porte reste fermée après le lavage./envoyer une technicienne
1/ranger les légumes/Le bac du réfrigérateur est cassé./commander un nouveau bac
2/laver les assiettes/Le lave-vaisselle ne se remplit plus./contacter le réparateur
3/aspirer sous le lit/Le tuyau de l’aspirateur est trop court./m’apporter le grand tuyau
4/remplir la bouilloire/Le couvercle est bloqué./me donner une casserole
5/servir le café/Le pot de la cafetière est cassé./chercher le pot de réserve
6/sécher les chemises/Le filtre du sèche-linge manque./trouver un filtre
7/choisir la température/Le bouton du fer à repasser est cassé./sortir le fer de réserve
8/conserver les glaces/Le congélateur ne fait plus de froid./garder les glaces chez vous
9/régler la vitesse du ventilateur/La télécommande a disparu./chercher la télécommande
10/choisir le temps de cuisson/Le minuteur du micro-ondes est cassé./noter le modèle du micro-ondes
11/retirer le pain/Une tranche est coincée dans le grille-pain./signaler le problème au concierge
12/laver la vaisselle à l’eau chaude/Le chauffe-eau est en panne./appeler le plombier
13/voir le gâteau dans le four/La lampe du four ne marche plus./commander une lampe
0/faire une lessive/Le lave-linge fuit./fermer la buanderie
1/refroidir les boissons/Le réfrigérateur est en panne./porter les bouteilles à la cave
2/ranger les couverts dans la machine/Le panier du lave-vaisselle est cassé./chercher un autre panier
3/nettoyer l’escalier/L’aspirateur est en réparation./me prêter un balai
4/faire bouillir de l’eau/La bouilloire fuit./signaler la fuite
5/préparer deux cafés/Une seule sortie de la cafetière fonctionne./vérifier la machine
6/choisir le programme court/Le menu du sèche-linge a changé./m’expliquer le nouveau menu
7/repasser à la vapeur/Le fer ne produit plus de vapeur./demander une réparation
8/ouvrir le tiroir du congélateur/La glace bloque le tiroir./trouver la notice
9/déplacer le ventilateur/Le pied du ventilateur est cassé./prévenir le responsable
10/poser le bol sur le plateau/Le plateau du micro-ondes est cassé./commander un plateau
11/choisir la couleur des tartines/Le réglage du grille-pain ne marche plus./noter la panne
12/régler l’eau chaude/La commande du chauffe-eau est bloquée./fixer une date de visite
13/cuire le pain/La porte du four ne ferme plus./réserver le four du quartier
0/lancer la machine avec ma carte/Le lecteur du lave-linge refuse ma carte./contrôler ma carte de lavage
1/poser le plat sur la grande étagère/Une étagère du réfrigérateur est cassée./prendre les mesures de l’étagère
2/sortir le panier du haut/Le panier du lave-vaisselle est bloqué./montrer le problème au technicien
3/finir le ménage/La batterie de l’aspirateur est vide./apporter le chargeur
4/lire le niveau d’eau/La fenêtre de la bouilloire est sale./me donner un verre doseur
5/allumer la cafetière/L’interrupteur de la cafetière est cassé./prévenir le personnel de cuisine
6/ouvrir le sèche-linge/La poignée du sèche-linge est cassée./organiser le passage du réparateur
13/poser la pizza dans le four/La grille du four est cassée./trouver une autre grille
`).map((ligne,i)=>{
  const [appareil,action,panne,demande]=ligne.split('/')
  return {ref:i+1,appareil:appareils[Number(appareil)],action,panne,demande}
})

// Sur le planning, le nombre suit le sujet écrit. « L’équipe » est au singulier.
// Ordre de travail, intervenant, visite, intervention, action incompatible.
export const ordres=lines(`
Lavabo bouché/La plombière/8 h/déboucher le lavabo/peindre le plafond
Lampe cassée/Les électriciennes/8 h 15/remplacer la lampe/installer un évier
Clé perdue/Le serrurier/9 h/ouvrir la porte/poser une fenêtre
Étagère cassée/Deux menuisiers/10 h/réparer l’étagère/contrôler le chauffage
Radiateur froid/Le technicien/14 h/vérifier le chauffage/déboucher le lavabo
Murs à peindre/Les peintres/7 h 30/peindre la cuisine/installer une prise
Nouveau four à brancher/L’électricien/11 h/brancher le four/changer le robinet
Poignée qui bouge/Les ouvriers/13 h/resserrer la poignée/poser le carrelage
Panne de réseau/L’informaticienne/15 h/rétablir la connexion/réparer une serrure
Tuyau percé/Les plombiers/8 h 30/changer le tuyau/monter un placard
Cadre à accrocher/Le menuisier/9 h 30/fixer le cadre/vérifier le courant
Vis manquantes sur la porte/Deux ouvrières/16 h/remettre les vis/réparer le four
Volet coincé/La menuisière/14 h 15/débloquer le volet/installer une douche
Planche trop longue/Les menuisières/10 h 30/couper la planche/peindre la cage d’escalier
Fuite dans la douche/Le plombier/9 h 15/changer le joint de la douche/poser une antenne
Prises à contrôler/Les électriciens/8 h 45/tester les prises/remplacer le lavabo
Serrure à changer/La serrurière/11 h 15/poser une nouvelle serrure/installer une lampe
Fenêtre qui ferme mal/Deux menuisières/15 h 30/régler la fenêtre/poser une prise
Devis pour un four/La technicienne/13 h 30/faire un devis/changer une ampoule
Peinture abîmée sur le plafond/Les peintres/10 h/refaire le plafond/brancher le four
Portail bloqué/L’équipe de deux serruriers/14 h/ouvrir le portail/régler le radiateur
Tableau électrique à vérifier/Deux électriciens/9 h/contrôler le tableau/mesurer le balcon
Barrière à poser/L’équipe du chantier/8 h/installer la barrière/changer un joint
Connexion lente/Les informaticiens/11 h 30/tester la connexion/retirer une porte
Clou qui dépasse du mur/Un ouvrier/7 h 45/enlever le clou/déboucher les toilettes
Chaise qui bouge/Les menuisiers/16 h 30/réparer la chaise/installer un lavabo
Perceuse en panne/La technicienne/10 h 15/remplacer le moteur de la perceuse/peindre le mur
Porte de cave trop large/Deux ouvriers/13 h 15/couper la porte/brancher le lave-linge
Poignée du robinet cassée/La plombière/8 h 30/poser une poignée neuve/réparer le volet
Couloir sombre/Les électriciennes/15 h 15/ajouter un éclairage/installer un radiateur
Double de clé commandé/Le serrurier/14 h 30/apporter la nouvelle clé/déboucher la baignoire
Table trop haute/Deux menuisiers/11 h/raccourcir les pieds de la table/réparer la lampe
Tambour bloqué/Le technicien/8 h 45/examiner le lave-linge/ouvrir le garage
Chambre à repeindre/Deux peintres/7 h/mettre une première couche/remplacer la serrure
Escalier à protéger/L’équipe de peinture/9 h 45/couvrir les marches/ouvrir une porte fermée
Fichiers effacés/Deux informaticiennes/16 h/chercher une copie/remplacer une fenêtre
Meuble à monter/La menuisière/10 h/monter le meuble/changer le compteur
Interphone en panne/Les techniciens/12 h/vérifier l’interphone/peindre une chambre
Placard sans portes/Le menuisier/13 h/mesurer le placard/tester la sonnette
Tuile cassée/Les ouvrières/8 h/remplacer une tuile/déboucher le lavabo
Évacuation bouchée/L’équipe de plomberie/15 h/nettoyer le tuyau/peindre le balcon
Stores à installer/Deux ouvriers/9 h 30/poser les stores/vérifier le réseau
Visite de fin de chantier/Le responsable/17 h/contrôler les travaux/installer un radiateur
Démontage du lit/Les menuisiers/14 h 30/démonter le lit/poser une douche
Clé cassée dans la porte/La serrurière/10 h 45/retirer la clé/changer la lampe
Baignoire à enlever/Deux plombières/8 h 15/retirer la baignoire/monter une étagère
Nouvelle prise dans le salon/L’électricienne/11 h 45/installer la prise/ouvrir la serrure
Fuite au sous-sol/Les plombiers/7 h 30/chercher la fuite/régler le volet
Finitions autour des fenêtres/La peintre/16 h 15/terminer la peinture/réparer une lampe
Contrôle des portes/Deux serruriers/15 h 45/tester les serrures/peindre le garage
`).map((ligne,i)=>{
  const [motif,sujet,heure,action,autre]=ligne.split('/')
  return {ref:i+1,motif,sujet,heure,action,autre}
})

// Ce que demande l’accueil, puis le groupe à reprendre après prendre.
export const messages=lines(`
Le chauffage reste froid. Fixez une visite./rendez-vous avec le chauffagiste
La fuite vient du robinet. Envoyez une image./une photo de la fuite
La porte est bloquée depuis mardi. Écrivez le jour./note du jour de la panne
La serrure est cassée. Choisissez une heure de visite./rendez-vous avec la serrurière
Le courant est coupé à 8 h. Gardez une trace écrite./note de l’heure de la coupure
La poignée bouge. Montrez le problème en image./une photo de la poignée
La clé est perdue. Fixez un jour avec le serrurier./rendez-vous avec le serrurier
Un tuyau fuit. Montrez la fuite sur une image./une photo du tuyau
Le thermostat est en panne. Écrivez son numéro./note du numéro du thermostat
Une prise est cassée. Réservez un créneau./rendez-vous avec l’électricienne
L’interrupteur ne marche plus. Écrivez où il se trouve./note de la pièce concernée
L’ampoule est noire. Envoyez une image./une photo de l’ampoule
Le radiateur fait du bruit. Fixez un contrôle./rendez-vous pour le radiateur
Le mur est humide près de la porte. Montrez la tache./une photo du mur
Le plombier arrive à 10 h. Écrivez l’heure./note de son heure d’arrivée
La porte ferme mal. Organisez une visite./rendez-vous avec la menuisière
La douche coule toute la nuit. Écrivez quand cela arrive./note des horaires
La porte est trop large. Envoyez une image du cadre./une photo du cadre de la porte
La réparation est prévue lundi. Confirmez le créneau./rendez-vous pour lundi
Il manque une ampoule dans le hall. Montrez le plafonnier./une photo du plafonnier
Le tuyau fait du bruit le soir. Écrivez le moment./note du moment où le tuyau fait du bruit
Le robinet doit être remplacé. Convenez d’une visite./rendez-vous avec le plombier
Le serrurier change la serrure demain. Écrivez la date./note de la date du changement
Le bas de la porte est abîmé. Envoyez une image./une photo du bas de la porte
Le radiateur est à déplacer. Choisissez une date./rendez-vous pour déplacer le radiateur
La prise est sous garantie. Envoyez une image du ticket./une photo du ticket de caisse
Le thermostat affiche un code. Copiez le code./note du code
La clé tourne mal. Organisez un contrôle./rendez-vous pour contrôler la serrure
La fuite touche la cuisine. Écrivez le lieu./note du lieu de la fuite
L’interrupteur est mal placé. Montrez sa position./une photo de l’interrupteur
Le couloir est sombre. Réservez une visite technique./rendez-vous pour l’éclairage
La serrure a un numéro. Envoyez son image./une photo du numéro de la serrure
Le réparateur revient demain. Écrivez son nom./note du nom du réparateur
La poignée manque sur le tiroir. Faites venir un artisan./rendez-vous pour réparer le tiroir
Le chauffage est coupé ce soir. Notez les horaires./note des heures de coupure
Le sol du couloir est mouillé. Envoyez une image./une photo du sol
La fuite touche le garage. Prévoyez un contrôle./rendez-vous pour le garage
La clé est tordue. Montrez les dégâts./une photo de la clé
La réparation coûte cent francs. Écrivez le prix./note du prix
La panne bloque l’ascenseur. Demandez un passage./rendez-vous avec la société de dépannage
La prise arrive jeudi. Écrivez la date de livraison./note de la date de livraison
La porte est en réparation. Montrez l’affiche./une photo de l’affiche
Le robinet est sous garantie. Fixez une date avec le magasin./rendez-vous au magasin
Il manque une vis sur la poignée. Montrez le trou./une photo du trou
Le thermostat est ancien. Écrivez la marque./note de la marque du thermostat
La serrure gèle en hiver. Demandez un contrôle en automne./rendez-vous avant l’hiver
Le plombier propose deux dates. Notez les deux jours./note des deux dates
La réparation est finie. Montrez le travail en image./une photo de la réparation
Le devis est prêt. Convenez d’une rencontre à la régie./rendez-vous à la régie
Une vitre de la porte est cassée. Montrez la vitre./une photo de la vitre
`).map((ligne,i)=>{
  const [message,action]=ligne.split('/')
  return {ref:i+1,message,action}
})
