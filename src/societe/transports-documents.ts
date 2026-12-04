import { ficheQuestion } from '@/francais/fiches-communication'
import type { TcfCeExercise, TcfChampFormulaire, TcfPeExercise } from '@/tcf/types'

type Question = readonly [question: string, reponse: string, ...distracteurs: string[]]
type Document = {
  id: string
  titre: string
  texte: string
  questions: readonly Question[]
} & (
  | { genre: 'email'; de: string; a: string }
  | { genre: 'whatsapp'; de: string }
  | { genre: 'annonce' | 'affiche' | 'panneau' | 'publicite' }
)
type Ecriture = {
  titre: string
  consigne: string
  modele: string
  a: string
  objet: string
  repondre?: boolean
} | {
  titre: string
  consigne: string
  champs: readonly (readonly [libelle: string, reponse: string, ...alternatives: string[]])[]
}
type Situation = { document: Document; ecriture: Ecriture }

const situations: readonly Situation[] = [
  {
    document: {
      id: 'ascenseur-gare', titre: 'Accès à la voie 4 pendant les travaux', genre: 'panneau',
      texte: 'L’ascenseur du hall nord est fermé cette semaine. Pour rejoindre la voie 4 sans escalier, traversez le hall et prenez la rampe de la sortie sud. Comptez huit minutes de plus. Une sonnette à côté de la rampe permet d’appeler le personnel.',
      questions: [
        ['Quel équipement est fermé ?', 'L’ascenseur du hall nord', 'La rampe côté sud', 'La sonnette d’appel'],
        ['Par quelle sortie passe l’itinéraire sans escalier ?', 'Par la sortie sud', 'Par la sortie nord', 'Par le parking'],
        ['Combien de temps supplémentaire faut-il prévoir ?', 'Huit minutes'],
      ],
    },
    ecriture: {
      titre: 'Demander une correspondance sans escalier', a: 'Accueil voyageurs', objet: 'Correspondance de samedi',
      consigne: 'Vous voyagez avec une personne en fauteuil roulant. Il y a six minutes entre vos deux trains. Demandez un itinéraire sans escalier et une solution si la correspondance est trop courte.',
      modele: 'Bonjour, samedi je voyage avec une personne en fauteuil roulant. Nous avons six minutes pour changer de train. Quel chemin sans escalier pouvons-nous prendre ? Si le temps est trop court, quel train nous conseillez-vous ? Merci.',
    },
  },
  {
    document: {
      id: 'velo-reservation', titre: 'Emporter un vélo sur la liaison du dimanche', genre: 'email', de: 'Accueil voyageurs', a: 'Mina Ferreira',
      texte: 'Bonjour,\nLe train de 9 h 12 dispose d’un espace pour les vélos, mais il est déjà complet. Il reste deux places pour des vélos dans le train de 10 h 12. Vous pouvez répondre à ce message jusqu’à samedi à 18 h pour les réserver. Présentez-vous au wagon portant le symbole du vélo.\nMeilleures salutations',
      questions: [
        ['Dans quel train reste-t-il des places pour des vélos ?', 'Dans celui de 10 h 12', 'Dans celui de 9 h 12', 'Dans les deux trains'],
        ['Jusqu’à quand peut-on répondre ?', 'Samedi à 18 h', 'Dimanche à 10 h 12', 'Vendredi à 18 h'],
        ['Quel dessin faut-il chercher sur le wagon ?', 'Le symbole du vélo'],
      ],
    },
    ecriture: {
      titre: 'Organiser le trajet d’un vélo pliant', a: 'Service des voyageurs', objet: 'Vélo pliant et changement de train',
      consigne: 'Vous prenez deux trains avec un vélo pliant. Le second est annoncé complet pour les vélos. Demandez si vous pouvez emporter le vôtre plié et ce que vous pouvez faire si ce train ne convient pas.',
      modele: 'Bonjour, le deuxième train de mon trajet est complet pour les vélos. Est-ce que je peux voyager avec mon vélo plié dans une housse ? Si ce train ne convient pas, pouvez-vous m’indiquer une autre liaison ? Merci.',
    },
  },
  {
    document: {
      id: 'parc-relais', titre: 'Essayer le parc relais de la Plaine', genre: 'publicite',
      texte: 'Laissez la voiture au parc relais de la Plaine et prenez le tram 2 vers le centre. Le tram quitte le parc toutes les douze minutes en journée. Le forfait à 8 CHF comprend une journée de stationnement et un aller-retour pour une personne. Achetez-le à la borne avant de rejoindre l’arrêt.',
      questions: [
        ['Quel tram va vers le centre ?', 'Le tram 2', 'Le tram 4', 'Le tram 8'],
        ['Que comprend le forfait à 8 CHF ?', 'Le stationnement et un aller-retour pour une personne', 'Seulement le stationnement', 'Deux allers-retours pour deux personnes'],
        ['Où achète-t-on le forfait ?', 'À la borne du parc relais'],
      ],
    },
    ecriture: {
      titre: 'Réserver un emplacement au parc relais',
      consigne: 'Samira Diallo réserve un emplacement au parc relais de la Plaine pour le 18 mai de 8 h à 18 h. Deux personnes continueront en tram. Remplissez la demande.',
      champs: [['Nom de famille', 'Diallo'], ['Jour', '18 mai'], ['Heure d’arrivée', '8 h'], ['Heure de départ', '18 h'],
        ['Nombre de personnes prenant le tram', '2', '1', '3']],
    },
  },
  {
    document: {
      id: 'vent-sur-lac', titre: 'Navigation suspendue sur le lac', genre: 'email', de: 'Accueil de l’embarcadère', a: 'Voyageurs du départ de 14 h',
      texte: 'Bonjour,\nEn raison du vent, le bateau de 14 h restera au port. Vous pouvez utiliser votre billet sur le bus de 14 h 20 qui part devant la gare. Pour la date d’une prochaine traversée, contactez l’embarquement après 17 h.\nMerci de votre compréhension.',
      questions: [
        ['Pourquoi le bateau reste-t-il au port ?', 'À cause du vent', 'À cause du brouillard', 'Parce que le bateau est complet'],
        ['Où part le bus ?', 'Devant la gare', 'Derrière l’embarcadère', 'Sur la place du marché'],
        ['À partir de quand peut-on demander la date d’une prochaine traversée ?', 'Après 17 h'],
      ],
    },
    ecriture: {
      titre: 'Modifier le trajet de deux amis', a: 'Ana et Souleymane', objet: 'Retrouvons-nous de l’autre côté du lac',
      consigne: 'Votre bateau est annulé. Vous avez trouvé un train à 15 h 10 et il vous faut ensuite marcher dix minutes. Écrivez à vos amis pour annoncer le changement, préciser où vous retrouver et demander s’ils peuvent attendre.',
      modele: 'Salut, mon bateau est annulé. Je prends le train à 15 h 10. Depuis la gare, je marche dix minutes jusqu’au port. Pouvons-nous nous retrouver devant l’embarcadère ? Vous pouvez m’attendre là-bas ?',
    },
  },
  {
    document: {
      id: 'bus-de-nuit', titre: 'Départ du dernier bus de nuit', genre: 'annonce',
      texte: 'Le bus N3 quitte la gare à 1 h 40 le samedi et le dimanche. Le départ se fait depuis l’arrêt devant l’hôtel. Si vous attendez après minuit entre lundi et jeudi, consultez le service de taxi. L’arrêt derrière la poste reste fermé pendant les travaux.',
      questions: [
        ['À quelle heure part le N3 ?', 'À 1 h 40', 'À 23 h 40', 'À minuit'],
        ['Où faut-il attendre ce bus ?', 'Devant l’hôtel', 'Derrière la poste', 'Sur le quai du train'],
        ['Pourquoi l’arrêt derrière la poste est-il fermé ?', 'À cause de travaux'],
      ],
    },
    ecriture: {
      titre: 'Chercher une autre façon de rentrer', a: 'Yara', objet: 'Comment rentrer après le concert ?',
      consigne: 'Le concert finit à minuit et votre dernier bus part à 23 h 45. Demandez à votre amie de partager un taxi. Indiquez un point de rendez-vous et proposez de partager le prix.',
      modele: 'Salut Yara, le concert finit à minuit et mon dernier bus part avant. Est-ce qu’on peut partager un taxi ? Je te propose de nous retrouver à la sortie principale. On partagera le prix.',
    },
  },
  {
    document: {
      id: 'scanner-illisible', titre: 'Un billet ouvert sur votre téléphone', genre: 'panneau',
      texte: 'Ouvrez le code de votre billet avant d’arriver au contrôle. Si l’écran est trop sombre, augmentez la luminosité. Si votre téléphone ne s’allume plus, demandez de l’aide au guichet d’information avant de monter. Gardez le courriel de confirmation à portée de main.',
      questions: [
        ['Que faut-il ouvrir avant le contrôle ?', 'Le code du billet', 'Le plan des voies', 'La page de réservation'],
        ['Que faire si le code est difficile à lire sur un écran sombre ?', 'Augmenter la luminosité', 'Fermer l’application', 'Changer de langue'],
        ['Où demander de l’aide si le téléphone est éteint ?', 'Au guichet d’information'],
      ],
    },
    ecriture: {
      titre: 'Demander une copie de son billet', a: 'Assistance voyageurs', objet: 'Copie du billet de mercredi',
      consigne: 'Votre billet a disparu de l’application. Le paiement de 27 CHF du mercredi figure sur votre relevé. Écrivez au service en donnant la date, la somme et le trajet Neuchâtel–Bienne. Demandez une copie de votre billet.',
      modele: 'Bonjour, mon billet Neuchâtel–Bienne de mercredi n’apparaît plus dans l’application. Le paiement de 27 CHF figure sur mon relevé. Pouvez-vous me renvoyer une copie du billet ou m’indiquer où le retrouver ?',
    },
  },
  {
    document: {
      id: 'consignes-gare', titre: 'Deux tailles de casiers à la gare', genre: 'affiche',
      texte: 'Petit casier : 5 CHF. Grand casier : 8 CHF. Le prix couvre six heures. Les petits casiers sont près de l’entrée et les grands derrière la billetterie. Gardez le ticket avec le numéro du casier. Le hall ferme à 23 h.',
      questions: [
        ['Quel est le prix d’un grand casier ?', '8 CHF', '5 CHF', '6 CHF'],
        ['Où se trouvent les grands casiers ?', 'Derrière la billetterie', 'Près de l’entrée', 'Devant la gare'],
        ['À quelle heure ferme le hall ?', 'À 23 h'],
      ],
    },
    ecriture: {
      titre: 'Signaler un casier qui ne s’ouvre plus',
      consigne: 'Li Wei a utilisé le casier 32 du hall de la gare. À 16 h 25, le casier reste fermé malgré son ticket. Il prend le train de 17 h 05. Remplissez la demande destinée au personnel.',
      champs: [['Nom et prénom', 'Li Wei'], ['Numéro du casier', '32'], ['Heure du problème', '16 h 25'], ['Heure du train', '17 h 05'],
        ['Motif', 'Le casier reste fermé', 'Le billet de train est perdu', 'Le train a été supprimé']],
    },
  },
  {
    document: {
      id: 'deux-debits', titre: 'Deux paiements pour le même trajet', genre: 'email', de: 'Assistance billetterie', a: 'Fatima Benali',
      texte: 'Bonjour,\nPour vérifier les deux paiements, envoyez les deux références affichées sur vos confirmations et l’heure de l’achat. Le déplacement du 7 juin reste réservé. Vous recevrez une réponse dans les trois jours ouvrables après réception des informations.\nMerci.',
      questions: [
        ['Combien de références faut-il transmettre ?', 'Deux', 'Une', 'Trois'],
        ['Quelle réservation reste valable ?', 'Celle du 7 juin', 'Celle du 3 juin', 'Aucune réservation'],
        ['De quel délai dispose le service après réception des informations ?', 'Trois jours ouvrables'],
      ],
    },
    ecriture: {
      titre: 'Répondre au service au sujet de deux paiements', a: 'Assistance billetterie', objet: 'Vérification des références 520 et 521', repondre: true,
      consigne: 'Donnez les références 520 et 521 et précisez que vous avez acheté le billet vers 9 h 20 le 7 juin. Demandez si un remboursement sera nécessaire et remerciez le service.',
      modele: 'Bonjour, les deux confirmations portent les références 520 et 521. J’ai acheté mon billet le 7 juin vers 9 h 20. Pouvez-vous me dire si l’un des paiements doit être remboursé ? Je vous remercie.',
    },
  },
  {
    document: {
      id: 'ramassage-ecole', titre: 'Le nouvel arrêt du car scolaire', genre: 'whatsapp', de: 'Sarah, accompagnatrice',
      texte: 'Bonjour aux familles ! Dès lundi, le car scolaire part à 7 h 35 devant la bibliothèque. Il ne passe plus devant la salle de sport, car le trottoir est en travaux. Merci d’arriver cinq minutes avant. Pour le retour, le lieu habituel reste le même.',
      questions: [
        ['D’où part le car dès lundi ?', 'De la bibliothèque', 'De la salle de sport', 'De l’école'],
        ['À quelle heure faut-il arriver ?', 'À 7 h 30', 'À 7 h 35', 'À 7 h 40'],
        ['Qu’est-ce qui ne change pas ?', 'Le lieu de retour'],
      ],
    },
    ecriture: {
      titre: 'Prévenir de l’absence d’un enfant au départ', a: 'Sarah, accompagnatrice', objet: 'Le car scolaire de lundi', repondre: true,
      consigne: 'Votre fille prend le car à la bibliothèque toute la semaine, sauf lundi matin. Prévenez Sarah de son absence et confirmez que vous l’attendrez le soir à l’arrêt habituel.',
      modele: 'Bonjour Sarah, ma fille ne prendra pas le car à la bibliothèque lundi matin. Elle viendra les autres jours de la semaine. Lundi soir, je l’attendrai à l’arrêt habituel comme prévu. Merci.',
    },
  },
  {
    document: {
      id: 'marche-deviation', titre: 'Accès à pied le jour du marché', genre: 'panneau',
      texte: 'La rue du Marché est fermée aux voitures et aux vélos de 6 h à 15 h. Pour rejoindre la gare à pied, traversez la place puis suivez les flèches bleues jusqu’à la rue du Collège. Les vélos doivent être poussés à la main sur la place. Les taxis s’arrêtent du côté de la fontaine.',
      questions: [
        ['Quel trajet mène à la gare à pied ?', 'La place puis la rue du Collège', 'Le long de la route des taxis', 'La rue du Marché en voiture'],
        ['Comment traverser la place avec un vélo ?', 'En poussant le vélo à la main', 'En roulant vite', 'En le laissant à la gare'],
        ['De quel côté s’arrêtent les taxis ?', 'Du côté de la fontaine'],
      ],
    },
    ecriture: {
      titre: 'Rédiger un message avec un itinéraire de repli', a: 'Mateo', objet: 'Comment rejoindre la gare samedi',
      consigne: 'Votre ami arrive à vélo le jour du marché. Décrivez un trajet court pour rejoindre la gare sans traverser la foule. Indiquez un endroit où vous l’attendez.',
      modele: 'Salut Mateo, évite la place du marché à vélo. Passe derrière la bibliothèque puis tourne dans la rue du Collège. Tu verras la gare au bout de cette rue. Je t’attends devant l’entrée principale.',
    },
  },
  {
    document: {
      id: 'navette-festival', titre: 'Navette du festival depuis la gare', genre: 'publicite',
      texte: 'Samedi, laissez la voiture à la maison. Avec votre billet du festival, la navette est gratuite. Du quai de la gare au site du festival, le trajet dure quinze minutes. L’aller se fait de 15 h à 20 h. Pour le retour après le dernier concert, prenez la navette devant l’entrée B.',
      questions: [
        ['Qui peut prendre la navette gratuitement ?', 'Les personnes qui ont un billet du festival', 'Toutes les personnes en voiture', 'Seulement les musiciens'],
        ['Combien de temps dure le trajet ?', 'Quinze minutes', 'Cinq minutes', 'Vingt-cinq minutes'],
        ['Où part la navette du retour après le concert ?', 'Devant l’entrée B'],
      ],
    },
    ecriture: {
      titre: 'Demander comment rentrer après une manifestation', a: 'Accueil du festival', objet: 'Retour vers la gare',
      consigne: 'Vous aidez au rangement après le dernier concert et partez vers 23 h 30. Demandez si la navette circule encore. Si elle ne roule plus, demandez comment rejoindre la gare à pied.',
      modele: 'Bonjour, je serai bénévole au rangement après le dernier concert et je partirai vers 23 h 30. La navette vers la gare circulera-t-elle encore ? Sinon, quel chemin puis-je prendre à pied depuis l’entrée B ? Merci.',
    },
  },
  {
    document: {
      id: 'bagage-retrouve', titre: 'Votre sac est disponible au guichet', genre: 'email', de: 'Service des objets trouvés', a: 'Marta Oliveira',
      texte: 'Bonjour,\nNous avons trouvé un sac vert dans le train qui est arrivé à 12 h 18. Vous pouvez venir au guichet des objets trouvés côté sud. Il est ouvert de 10 h à 17 h. À l’accueil, donnez la référence T48 et décrivez ce qui se trouve dans la poche extérieure.\nMeilleures salutations',
      questions: [
        ['De quelle couleur est le sac retrouvé ?', 'Vert', 'Bleu', 'Noir'],
        ['À quel guichet faut-il aller ?', 'Au guichet des objets trouvés côté sud', 'Au guichet des billets côté nord', 'Au guichet des taxis'],
        ['Quelle référence faut-il donner ?', 'T48'],
      ],
    },
    ecriture: {
      titre: 'Déclarer la perte d’un objet dans le tram',
      consigne: 'Après un trajet sur la ligne 12, Nour Abbas ne retrouve plus son étui à lunettes violet. Le tram est arrivé à la gare à 16 h 10 dimanche. Elle était assise à l’arrière. Complétez le formulaire.',
      champs: [['Nom de famille', 'Abbas'], ['Objet perdu', 'Étui à lunettes violet'], ['Ligne', '12'], ['Jour et heure d’arrivée', 'Dimanche à 16 h 10'],
        ['Place dans le tram', 'À l’arrière', 'À l’avant', 'Près du conducteur']],
    },
  },
  {
    document: {
      id: 'separation-quai', titre: 'Où attendre si vous voyagez en groupe ?', genre: 'panneau',
      texte: 'Les groupes se rassemblent dans la zone B, près du milieu de la voie 3. Laissez passer les personnes qui descendent avant de monter. Si votre groupe est séparé, retrouvez-vous près du panneau d’information à la gare d’arrivée.',
      questions: [
        ['Dans quelle zone le groupe doit-il rester ?', 'Dans la zone B', 'Dans la zone A', 'Dans la zone C'],
        ['Qui passe d’abord ?', 'Les personnes qui descendent', 'Le groupe qui monte', 'Les personnes devant le panneau'],
        ['Où se retrouver si le groupe se sépare ?', 'Près du panneau d’information à la gare d’arrivée'],
      ],
    },
    ecriture: {
      titre: 'Expliquer un rendez-vous pour le groupe', a: 'Le groupe de marche du jeudi', objet: 'Départ ensemble jeudi',
      consigne: 'Vous êtes responsable du départ d’un groupe. Fixez un lieu et une heure de rendez-vous. Donnez une consigne aux personnes qui sont déjà dans le train lorsque le reste du groupe arrive.',
      modele: 'Bonjour, retrouvons-nous jeudi à 8 h 05 devant le panneau de la voie 3. Si vous êtes déjà dans le train, restez à votre place et dites-moi le numéro du wagon par message. À jeudi !',
    },
  },
  {
    document: {
      id: 'piste-detour', titre: 'Déviation provisoire pour les cyclistes', genre: 'panneau',
      texte: 'Le passage sous le pont est fermé jusqu’à vendredi. À vélo, suivez les flèches vertes par la rue des Lilas. À pied, le passage sur le pont reste possible. Le détour à vélo ajoute environ dix minutes entre la gare et le centre.',
      questions: [
        ['Quel passage est fermé ?', 'Le passage sous le pont', 'Le passage sur le pont', 'La rue des Lilas'],
        ['Quelle couleur suivent les cyclistes ?', 'Le vert', 'Le bleu', 'Le rouge'],
        ['Combien de temps le détour ajoute-t-il ?', 'Environ dix minutes'],
      ],
    },
    ecriture: {
      titre: 'Signaler un panneau de déviation manquant', a: 'Service communal des travaux', objet: 'Flèche verte absente rue des Lilas',
      consigne: 'En rentrant à vélo mardi, vous avez vu qu’une flèche de la déviation manquait au croisement de la rue des Lilas et de la rue du Pont. Indiquez le lieu et demandez quelle direction prendre en attendant.',
      modele: 'Bonjour, mardi à vélo j’ai remarqué qu’il manquait une flèche au croisement de la rue des Lilas et de la rue du Pont. Pouvez-vous vérifier ce panneau et m’indiquer quelle direction suivre jusque-là ? Merci.',
    },
  },
  {
    document: {
      id: 'sortie-collective', titre: 'Conditions de la réservation collective', genre: 'annonce',
      texte: 'Ce tarif de groupe est disponible pour huit voyageurs ou plus sur nos départs du mardi. Une seule personne réserve pour le groupe avant vendredi. Le nombre de places peut encore être modifié jusqu’à lundi à midi. Le paiement se fait au guichet.',
      questions: [
        ['À partir de combien de personnes le prix de groupe s’applique-t-il ?', 'Huit', 'Cinq', 'Dix'],
        ['Jusqu’à quand peut-on encore changer le nombre de places ?', 'Jusqu’à lundi midi', 'Jusqu’à mardi midi', 'Jusqu’à vendredi soir'],
        ['Où doit-on payer ?', 'Au guichet'],
      ],
    },
    ecriture: {
      titre: 'Demander un billet collectif pour un trajet',
      consigne: 'Anwar Ribeiro prépare une sortie le 25 mai pour neuf personnes. Le groupe part de Sion à 9 h 40 et souhaite revenir après 16 h. Remplissez sa demande.',
      champs: [['Nom de famille', 'Ribeiro'], ['Jour du trajet', '25 mai'], ['Nombre de personnes', '9'], ['Gare et heure de départ', 'Sion à 9 h 40'],
        ['Retour souhaité', 'Après 16 h', 'Avant 15 h', 'À 9 h 40']],
    },
  },
  {
    document: {
      id: 'funiculaire-soir', titre: 'Dernière descente du funiculaire', genre: 'affiche',
      texte: 'Le dernier départ depuis la station haute est à 18 h 45. Présentez-vous cinq minutes avant. Après ce départ, le bus 7 descend au village à 19 h 10. Son arrêt est derrière la station, près du parking.',
      questions: [
        ['À quelle heure part le dernier funiculaire ?', 'À 18 h 45', 'À 18 h 40', 'À 19 h 10'],
        ['Quel autre transport descend au village après ce départ ?', 'Le bus 7', 'Le train 7', 'Le funiculaire suivant'],
        ['Où se trouve l’arrêt de ce bus ?', 'Derrière la station, près du parking'],
      ],
    },
    ecriture: {
      titre: 'Prévenir son hôte d’une arrivée plus tardive', a: 'Accueil de l’hébergement', objet: 'Arrivée par le bus de 19 h 10',
      consigne: 'Vous avez raté le dernier funiculaire. Informez votre hébergement que vous prenez le bus de 19 h 10. Demandez si vous pourrez recevoir votre clé à 19 h 45 et où descendre du bus.',
      modele: 'Bonsoir, j’ai raté le dernier funiculaire et je prends le bus de 19 h 10. Je pense arriver vers 19 h 45. Pourrai-je encore recevoir ma clé à cette heure ? À quel arrêt dois-je descendre ?',
    },
  },
  {
    document: {
      id: 'covoiturage-bagage', titre: 'Une place reste dans la voiture', genre: 'whatsapp', de: 'Aïcha',
      texte: 'Il reste une place dans ma voiture pour samedi. Je pars à 8 h du parking près de la gare. Je peux prendre un petit sac, mais pas une grande valise. On passe à Yverdon avant d’arriver au tournoi. Si tu viens, confirme avant jeudi soir.',
      questions: [
        ['Où la voiture part-elle ?', 'Du parking près de la gare', 'Du parking du tournoi', 'De la place du marché'],
        ['Quel bagage peut-on emporter ?', 'Un petit sac', 'Une grande valise', 'Deux sacs'],
        ['Jusqu’à quand peut-on confirmer ?', 'Jeudi soir'],
      ],
    },
    ecriture: {
      titre: 'Négocier un lieu de départ en covoiturage', a: 'Aïcha', objet: 'Une place et un autre rendez-vous', repondre: true,
      consigne: 'Vous voulez faire le trajet avec Aïcha, mais vous ne pouvez pas être à la gare à 8 h. Demandez si elle peut vous prendre à Yverdon. Proposez un point de rendez-vous précis et expliquez votre situation.',
      modele: 'Salut Aïcha, j’aimerais venir, mais mon bus arrive trop tard pour la gare. Est-ce que tu pourrais me prendre à Yverdon, devant l’office du tourisme ? Je serai là dès 8 h 30 avec mon petit sac. Merci !',
    },
  },
]

export function transportDocuments(theme: string): { ce: TcfCeExercise[]; pe: TcfPeExercise[] } {
  const base = (skill: 'ce' | 'pe', id: string, scene: string) => ({
    id: `societe-transports-${skill}-${id}`, niveau: 'A1-A2' as const, theme, scene,
  })
  const ce = situations.map<TcfCeExercise>(({ document }) => {
    const { id, titre, texte, genre } = document
    const common = {
      ...base('ce', id, titre), competence: 'CE' as const, tags: [`societe-ce-${genre}`],
      questions: document.questions.map(([prompt, answer, ...alternatives]) => ficheQuestion({
        prompt, answer, ...(alternatives.length ? { options: [answer, ...alternatives], shuffleChoices: true } : {}),
      })),
    }
    if (document.genre === 'email') return {
      ...common, type_exercice: 'email', support: { de: document.de, a: document.a, objet: titre, texte },
    }
    if (document.genre === 'whatsapp') return { ...common, type_exercice: 'sms', support: { expediteur: document.de, texte } }
    return { ...common, type_exercice: 'annonce', support: { titre, texte, image: null } }
  })
  const pe = situations.map<TcfPeExercise>(({ document, ecriture }) => {
    const common = { ...base('pe', document.id, ecriture.titre), competence: 'PE' as const, questions: [] }
    if ('champs' in ecriture) return {
      ...common, type_exercice: 'formulaire', points: ecriture.champs.length, consigne: ecriture.consigne,
      support: { titre: ecriture.titre, champs: ecriture.champs.map<TcfChampFormulaire>(([label, corrige, ...options]) => ({
        label, corrige, ...(options.length ? { type: 'choix', options: [...options, corrige] } : { type: 'texte' }),
      })) },
    }
    const writing = { consigne: ecriture.consigne, reponse_modele: ecriture.modele, nb_mots: { min: 25, max: 65 } }
    if (ecriture.repondre && document.genre === 'whatsapp') return {
      ...common, type_exercice: 'sms_reponse', support: { ...writing, expediteur: document.de, sms_recu: document.texte },
    }
    if (ecriture.repondre && document.genre === 'email') return {
      ...common, type_exercice: 'email_reponse',
      support: { ...writing, email_recu: { de: document.de, objet: document.titre, texte: document.texte } },
    }
    return { ...common, type_exercice: 'question_texte', support: { ...writing, email: { a: ecriture.a, objet: ecriture.objet } } }
  })
  return { ce, pe }
}
