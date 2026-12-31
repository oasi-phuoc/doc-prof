import { makeBank } from '../model'
import { cap,lines,task } from '../a1/support'

// L’affiche et la consigne de classe s’adressent à plusieurs personnes.
// Dans la rue, l’indication précise qui écoute chaque étape de l’itinéraire.
const immeuble=lines(`
Le livreur est devant l’immeuble./ouvrir/ouvre/ouvrez/le portail au livreur
L’ascenseur est en panne./prendre/prends/prenez/l’escalier
Une poussette arrive dans le hall./laisser/laisse/laissez/le passage libre
La cave à vélos est ouverte./ranger/range/rangez/les vélos en bas
Le vent souffle fort./fermer/ferme/fermez/la fenêtre du couloir
Des travaux commencent demain./lire/lis/lisez/l’affiche du hall
Le sol du garage est sale./nettoyer/nettoie/nettoyez/le sol du garage
Vous partez en vacances./vider/vide/videz/la boîte aux lettres
La famille vient de déménager./mettre/mets/mettez/le nom sur la porte
L’ascenseur fait du bruit./appeler/appelle/appelez/la régie
Les voisins dorment tôt./respecter/respecte/respectez/les heures de silence
Vous louez une place de garage./garder/garde/gardez/le reçu du garage
La collecte a lieu ce soir./sortir/sors/sortez/les poubelles après le repas
Le nom du locataire est faux./changer/change/changez/la petite étiquette
Vous cherchez la bonne entrée./vérifier/vérifie/vérifiez/le numéro sur la façade
Le concierge vous attend en bas./descendre/descends/descendez/au garage
Le voisin se plaint du bruit./couper/coupe/coupez/la musique à vingt-deux heures
Les marches sont hautes./tenir/tiens/tenez/la rampe de l’escalier
Le papier va dans le bac bleu./trier/trie/triez/les déchets de la cave
Vous quittez l’immeuble samedi./rendre/rends/rendez/la clé du portail
L’entrée est fermée à clé./utiliser/utilise/utilisez/le digicode
Une vitre est cassée./prévenir/préviens/prévenez/le concierge
Vous quittez le garage./éteindre/éteins/éteignez/la lumière
Une place est libre près du mur./déposer/dépose/déposez/les cartons contre le mur
L’ascenseur descend./attendre/attends/attendez/la cabine dans le hall
La location de la cave commence lundi./signer/signe/signez/le contrat de location
C’est le tour du deuxième étage./faire/fais/faites/le ménage du palier
La plante du hall est sèche./arroser/arrose/arrosez/la plante près de l’entrée
Des feuilles couvrent les marches./balayer/balaie/balayez/l’escalier extérieur
Le code vient de changer./noter/note/notez/le nouveau code
Des voisins arrivent avec un bébé./aider/aide/aidez/la famille avec la poussette
Le fourgon bloque l’accès./déplacer/déplace/déplacez/le fourgon devant le garage
Les habitants organisent une fête./installer/installe/installez/les tables dans la cour
Vous voulez laver le linge./réserver/réserve/réservez/la machine du sous-sol
La porte risque de toucher le mur./poser/pose/posez/une protection sur le mur
Une odeur reste dans le hall./aérer/aère/aérez/le hall quelques minutes
Il y a de la neige dehors./enlever/enlève/enlevez/les chaussures mouillées
Le tapis est devant la porte./essuyer/essuie/essuyez/vos pieds à l’entrée
De l’eau coule sous la fenêtre./signaler/signale/signalez/la fuite à la régie
La fête est finie./laver/lave/lavez/le sol de la cour
Le chantier commence bientôt./protéger/protège/protégez/les fenêtres de la façade
La visite commence en haut./monter/monte/montez/au dernier étage
Le garage est réservé demain./libérer/libère/libérez/la place avant midi
Le volet du salon est cassé./demander/demande/demandez/la réparation du volet
La cave doit rester propre./plier/plie/pliez/les cartons vides
Le soleil chauffe la chambre./baisser/baisse/baissez/les volets
Un colis attend un voisin./porter/porte/portez/le colis au troisième étage
Le gardien prépare les caves./coller/colle/collez/une étiquette sur le casier
La clôture du jardin penche./montrer/montre/montrez/la clôture au concierge
Des vélos bloquent le passage./descendre/descends/descendez/les vélos à la cave
`)

const classe=lines(`
Le cours commence./ouvrir/ouvre/ouvrez/le livre à la page dix
Nous cherchons le thème./lire/lis/lisez/le titre du texte
Vous voulez répondre./lever/lève/levez/la main
Nous sommes mardi./écrire/écris/écrivez/la date du jour
Un élève cherche la réponse./montrer/montre/montrez/le mot au tableau
Le professeur va parler./écouter/écoute/écoutez/la question
La leçon continue./attendre/attends/attendez/la pause pour téléphoner
La première ligne est vide./remplir/remplis/remplissez/la ligne avec votre nom
La phrase contient une action./souligner/souligne/soulignez/le verbe de la phrase
Le jeu est terminé./compter/compte/comptez/les points du groupe
Une photo illustre le dialogue./observer/observe/observez/la photo du manuel
Le mot est difficile./donner/donne/donnez/un exemple à la classe
Nous allons dessiner./prendre/prends/prenez/un crayon dans la boîte
Deux élèves ont fini./comparer/compare/comparez/les réponses en binôme
Vous connaissez le résultat./répondre/réponds/répondez/à la question du professeur
La trousse reste ouverte./fermer/ferme/fermez/la trousse
Il manque une fiche à votre voisin./partager/partage/partagez/la feuille avec lui
Plusieurs photos sont au tableau./choisir/choisis/choisissez/une image pour le récit
Votre calcul est trop long./faire/fais/faites/le calcul au tableau blanc
Nous passons à la suite./tourner/tourne/tournez/la page du cahier
La prononciation est nouvelle./dire/dis/dites/le mot lentement
Une élève apprend le français./expliquer/explique/expliquez/l’exercice à votre voisine
Les cartes sont mélangées./classer/classe/classez/les cartes par couleur
Deux mots vont ensemble./tracer/trace/tracez/une flèche entre les mots
La classe a un travail pour jeudi./noter/note/notez/le devoir dans l’agenda
Vous avez choisi la réponse./mettre/mets/mettez/une croix dans la case
La vidéo est prête./lancer/lance/lancez/la vidéo du cours
Le texte est très court./ajouter/ajoute/ajoutez/une phrase à la fin
Le professeur ramasse les travaux./rendre/rends/rendez/le cahier de français
La salle change demain./dessiner/dessine/dessinez/le plan de la nouvelle classe
Le corrigé est au tableau./corriger/corrige/corrigez/le texte au crayon
La liste des élèves circule./signer/signe/signez/la feuille de présence
Nous apprenons le nom des objets./nommer/nomme/nommez/les objets du casier
Le professeur indique la Suisse./regarder/regarde/regardez/la carte sur le mur
La consigne est difficile./poser/pose/posez/une question au professeur
Les deux dessins se ressemblent./chercher/cherche/cherchez/la différence
Une élève a perdu son stylo./prêter/prête/prêtez/un stylo à cette élève
Le tableau est plein./effacer/efface/effacez/la ligne du haut
Le devoir est prêt./envoyer/envoie/envoyez/le document au professeur
Vous travaillez avec un autre groupe./changer/change/changez/de place
La fiche va dans le cahier./coller/colle/collez/la fiche de lecture
La récréation commence./ranger/range/rangez/les livres dans le casier
Le contrôle commence./éteindre/éteins/éteignez/le téléphone portable
Un groupe passe un examen./chuchoter/chuchote/chuchotez/dans le couloir
Il y a un livre pour deux./travailler/travaille/travaillez/avec votre voisin
Votre camarade arrive en retard./indiquer/indique/indiquez/la page à votre camarade
Il reste deux minutes./finir/finis/finissez/le dessin
La classe prépare une dictée./distribuer/distribue/distribuez/les feuilles blanches
Un élève a besoin de vous./aider/aide/aidez/votre camarade à lire
Le dialogue passe une seconde fois./relire/relis/relisez/les répliques en silence
`)

const rue=lines(`
Le feu piéton est vert./traverser/traverse/traversez/au passage piéton/Vous
La première rue est fermée./prendre/prends/prenez/la deuxième rue/Tu
La banque est sur le côté gauche./tourner/tourne/tournez/à gauche au carrefour/Vous
Le sentier est marqué en jaune./suivre/suis/suivez/la ligne jaune/Tu
Le chemin longe les rails./passer/passe/passez/derrière la gare/Tu
Le pont est au bas de la rue./descendre/descends/descendez/jusqu’au pont/Vous
La maison se trouve près du rond-point./aller/va/allez/au rond-point/Tu
La sortie est au bout du mur./longer/longe/longez/le mur de la mairie/Vous
La place est en hauteur./monter/monte/montez/les marches à droite/Tu
Le feu est rouge./attendre/attends/attendez/le feu vert sur le trottoir/Vous
La poste est au bout de la rue./continuer/continue/continuez/tout droit/Vous
L’eau est un bon repère./suivre/suis/suivez/la rivière vers le lac/Tu
Le marché est de l’autre côté./traverser/traverse/traversez/la place du village/Vous
Les autres attendent près du banc./rejoindre/rejoins/rejoignez/le groupe au banc/Tu
La porte de devant est fermée./entrer/entre/entrez/par le jardin/Vous
La place porte le nom d’une fleur./chercher/cherche/cherchez/la place des Roses/Tu
Une route coupe le chemin./prendre/prends/prenez/le passage sous la route/Tu
La tour se voit de loin./marcher/marche/marchez/vers la tour blanche/Vous
Les deux rues se ressemblent./regarder/regarde/regardez/le panneau bleu/Tu
La rue est à droite de la banque./tourner/tourne/tournez/à droite après la banque/Vous
Le bateau attend sur le lac./sortir/sors/sortez/côté lac/Tu
Le parc est ouvert./couper/coupe/coupez/par le parc/Vous
Le passage est devant la fontaine./aller/va/allez/jusqu’à la fontaine/Vous
Le plan du quartier manque./demander/demande/demandez/le chemin au kiosque/Tu
Le chemin commence au centre./partir/pars/partez/de la place centrale/Vous
Le bâtiment se trouve en haut./monter/monte/montez/l’avenue du Lac/Tu
Le trottoir est fermé devant l’école./changer/change/changez/de côté au passage piéton/Vous
La rue est très fréquentée./traverser/traverse/traversez/sur les bandes jaunes/Tu
Des flèches indiquent la sortie./suivre/suis/suivez/les flèches rouges/Vous
Le chemin est sans issue./faire/fais/faites/demi-tour/Tu
La mairie se trouve près des arbres./prendre/prends/prenez/l’avenue des Tilleuls/Tu
Des vélos passent à gauche./rester/reste/restez/sur le trottoir/Vous
La carte est à l’entrée./lire/lis/lisez/le plan du quartier/Tu
La bonne porte est verte./choisir/choisis/choisissez/la porte verte/Vous
Le musée doit rester sur votre droite./laisser/laisse/laissez/le musée à droite/Vous
Le tunnel est fermé./éviter/évite/évitez/le tunnel sous la gare/Tu
La sortie donne sur les quais./rejoindre/rejoins/rejoignez/le quai trois/Vous
Le passage se trouve sous la route./passer/passe/passez/sous le pont/Tu
Le rendez-vous est dans la cour./entrer/entre/entrez/dans la cour de l’école/Tu
La poste est le point de rencontre./attendre/attends/attendez/devant la poste/Vous
Le chemin est réservé aux piétons./marcher/marche/marchez/sur le chemin piéton/Tu
Cet espace est réservé aux vélos./quitter/quitte/quittez/la piste cyclable/Vous
La route va vers le lac./descendre/descends/descendez/la rue du Port/Tu
La sortie nord donne sur le parc./choisir/choisis/choisissez/la sortie nord/Vous
La promenade commence près du lac./suivre/suis/suivez/le chemin du lac/Tu
La fontaine marque le départ./repérer/repère/repérez/la fontaine sur la place/Vous
La route est en travaux./contourner/contourne/contournez/le chantier/Tu
Le grand escalier est fermé./prendre/prends/prenez/le petit escalier à gauche/Vous
Le panneau stop se trouve derrière le banc./retourner/retourne/retournez/au panneau stop/Tu
Il faut traverser la place à pied./laisser/laisse/laissez/les vélos près du banc/Vous
`)

function donner(unit:string,liste:string[],publicVise:string){
  return makeBank(unit,'Commencez la consigne par le verbe à l’impératif. Repérez le destinataire. Ouvre la fenêtre ! Ouvrez la fenêtre !',
    'Dites ce qu’il faut faire.',liste.map(row=>{
      const [situation,infinitif,tu,vous,fin,qui='Vous']=row.split('/')
      const seul=qui==='Tu'
      const cible=seul?'à votre ami':publicVise
      const verbe=cap(seul?tu:vous)
      const autre=cap(seul?vous:tu)
      return task('['+verbe+'] '+fin+' !',[autre,cap(infinitif)],autre+' '+fin+' !','Donnez la consigne '+cible+'.',
        situation+' '+cap(infinitif)+' '+fin+'. Que dites-vous '+cible+' ?',qui+' • '+infinitif,
        'Pour vous adresser '+cible+', écrivez « '+verbe+' » sans '+qui.toLowerCase()+'.')
    }),2)
}

export const batiment=donner('a1-l06',immeuble,'aux habitants')
export const cours=donner('vieClasse',classe,'à la classe')
export const chemin=donner('itineraire',rue,'aux visiteurs')
export const ordres=[batiment,cours,chemin]
