import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'pont-rheinfelden', titre: 'Un pont entre la Suisse et l’Allemagne', genre: 'panneau',
      texte: 'Vous êtes à Rheinfelden, en Suisse. Le pont passe sur le Rhin. De l’autre côté se trouve Rheinfelden, en Allemagne. Le passage à pied est indiqué par une flèche bleue.',
      questions: [['Quel fleuve passe sous le pont ?', 'Le Rhin', 'Le Rhône', 'L’Aar'],
        ['Dans quel pays arrive-t-on après le pont ?', 'En Allemagne', 'En France', 'En Italie'], ['Quelle couleur indique le passage à pied ?', 'Bleue.']],
    },
    ecriture: {
      titre: 'Expliquer de quel côté du pont vous attendez', a: 'Malik', objet: 'Rendez-vous à Rheinfelden',
      consigne: 'Écrivez à Malik. Vous êtes du côté suisse, près de la flèche bleue. Indiquez que vous traversez ensemble à 10 h.',
      modele: 'Salut Malik ! Je suis du côté suisse, près de la flèche bleue. On traverse le pont ensemble à 10 h.',
    },
  },
  {
    document: {
      id: 'bus-buchs-vaduz', titre: 'Changer de bus à Schaan', genre: 'annonce',
      texte: 'Trajet d’exercice. Départ de Buchs, en Suisse. Premier bus jusqu’à Schaan. À Schaan, changez de bus pour Vaduz. Schaan et Vaduz sont au Liechtenstein. Le rendez-vous est devant le musée.',
      questions: [['Dans quel pays se trouve Buchs ?', 'En Suisse', 'En Autriche', 'Au Liechtenstein'],
        ['Où faut-il changer de bus ?', 'À Schaan', 'À Vaduz', 'À Genève'], ['Où a lieu le rendez-vous ?', 'Devant le musée.']],
    },
    ecriture: {
      titre: 'Compléter une fiche de trajet avec un changement',
      consigne: 'Eva Ndiaye part de Buchs. Elle change à Schaan et retrouve son groupe devant le musée à Vaduz. Complétez la fiche.',
      champs: [['Nom', 'Ndiaye'], ['Ville de départ', 'Buchs'], ['Changement', 'Schaan'], ['Pays d’arrivée', 'Liechtenstein'],
        ['Rendez-vous', 'Devant le musée']],
    },
  },
  {
    document: {
      id: 'accueil-bregenz', titre: 'Un rendez-vous au bord du lac à Bregenz', genre: 'whatsapp', de: 'Lea',
      texte: 'Bonjour ! Je t’attends à Bregenz, en Autriche, au bord du lac de Constance. Depuis la gare, prends la sortie vers le lac. Je suis près du grand banc. Écris-moi après ton arrivée.',
      questions: [['Dans quel pays Lea attend-elle ?', 'En Autriche', 'En Suisse', 'En Allemagne'],
        ['Quelle sortie faut-il prendre ?', 'La sortie vers le lac', 'La sortie vers la gare routière', 'La sortie vers le marché'], ['Près de quoi se trouve Lea ?', 'Du grand banc.']],
    },
    ecriture: {
      titre: 'Confirmer le repère à l’arrivée à Bregenz', a: 'Lea', objet: 'À la sortie vers le lac', repondre: true,
      consigne: 'Répondez à Lea. Dites que vous êtes à la gare et dites où vous la retrouvez.',
      modele: 'Bonjour Lea ! Je suis à la gare de Bregenz. Je prends la sortie vers le lac. À tout de suite près du grand banc !',
    },
  },
  {
    document: {
      id: 'chiasso-frontiere', titre: 'Aller à Côme depuis Chiasso', genre: 'panneau',
      texte: 'Chiasso est en Suisse. Côme est en Italie. Depuis la gare, suivez « Como » pour aller vers l’Italie. Pour la promenade du groupe, la personne qui accompagne vous attend à la sortie de la gare.',
      questions: [['Dans quel pays se trouve Chiasso ?', 'En Suisse', 'En Italie', 'En Autriche'],
        ['Quel nom chercher sur la direction ?', 'Como', 'Vaduz', 'Bregenz'], ['Où le groupe retrouve-t-il la personne qui accompagne ?', 'À la sortie de la gare.']],
    },
    ecriture: {
      titre: 'Donner les deux noms d’une ville à un ami', a: 'Mina', objet: 'Côme sur le panneau',
      consigne: 'Votre amie cherche « Côme » sur le panneau. Écrivez le nom qu’elle doit lire, puis indiquez le pays et le rendez-vous.',
      modele: 'Salut Mina ! Cherche « Como » sur le panneau. C’est Côme, en Italie. On retrouve le groupe à la sortie de la gare.',
    },
  },
  {
    document: {
      id: 'ferney-marche', titre: 'Un marché du côté français', genre: 'publicite',
      texte: 'Samedi, marché à Ferney-Voltaire, en France. On y trouve du pain, des fruits et des fleurs. Pour notre sortie, rendez-vous à 8 h 45 à Genève, devant l’entrée de la gare.',
      questions: [['Dans quelle ville a lieu le marché ?', 'Ferney-Voltaire', 'Genève', 'Bâle'],
        ['Quel jour a lieu la sortie ?', 'Samedi', 'Dimanche', 'Jeudi'], ['À quelle heure se retrouve le groupe ?', 'À 8 h 45.']],
    },
    ecriture: {
      titre: 'Proposer deux achats pour le marché', a: 'Hugo', objet: 'Sortie au marché de Ferney',
      consigne: 'Invitez Hugo au marché français. Donnez l’heure à Genève et dites ce que vous voulez acheter.',
      modele: 'Salut Hugo ! Tu viens samedi au marché à Ferney, en France ? Rendez-vous à Genève à 8 h 45. Je voudrais du pain et des fleurs.',
    },
  },
  {
    document: {
      id: 'nord-sud-carte', titre: 'S’orienter sur une carte des pays voisins', genre: 'affiche',
      texte: 'Point cartes. Le nord est en haut. L’Allemagne est au nord de la Suisse. L’Italie est au sud. La France est à l’ouest. Les cartes gratuites sont près de la porte.',
      questions: [['Où est l’Italie par rapport à la Suisse ?', 'Au sud', 'Au nord', 'À l’ouest'],
        ['Quel pays est au nord ?', 'L’Allemagne', 'L’Italie', 'La France'], ['Où prendre une carte ?', 'Près de la porte.']],
    },
    ecriture: {
      titre: 'Écrire une légende pour trois côtés de la carte',
      consigne: 'Écrivez le pays au nord, au sud et à l’ouest de la Suisse. Ajoutez un titre court pour la carte.',
      champs: [['Titre de la carte', 'Les pays voisins'], ['Au nord', 'Allemagne'], ['Au sud', 'Italie'], ['À l’ouest', 'France']],
    },
  },
  {
    document: {
      id: 'echange-saint-louis', titre: 'Une matinée avec un groupe de Saint-Louis', genre: 'email', de: 'Rachid, accueil', a: 'Groupe de Bâle',
      texte: 'Bonjour, le groupe de Saint-Louis vient de France. Il arrive à Bâle à 10 h. Nous commençons avec une visite du quartier. Apportez une carte postale de votre ville pour les visiteurs.',
      questions: [['De quel pays vient l’autre groupe ?', 'De France', 'D’Italie', 'Du Liechtenstein'],
        ['À quelle heure arrive-t-il ?', 'À 10 h', 'À 9 h', 'À 11 h'], ['Quel objet les personnes de Bâle préparent-elles ?', 'Une carte postale de leur ville.']],
    },
    ecriture: {
      titre: 'Écrire un message de bienvenue au groupe français', a: 'Groupe de Saint-Louis', objet: 'Bienvenue à Bâle',
      consigne: 'Dites bonjour, indiquez que vous attendez le groupe à 10 h et expliquez l’activité du début.',
      modele: 'Bonjour et bienvenue à Bâle ! Nous vous attendons à 10 h. Après votre arrivée, nous visitons le quartier ensemble.',
    },
  },
  {
    document: {
      id: 'lake-trois-pays', titre: 'Trois pays au bord du lac de Constance', genre: 'panneau',
      texte: 'Autour du lac de Constance, on trouve la Suisse, l’Allemagne et l’Autriche. Sur notre carte, Romanshorn est en Suisse, Constance en Allemagne et Bregenz en Autriche. Choisissez une ville pour commencer.',
      questions: [['Dans quel pays se trouve Constance ?', 'En Allemagne', 'En Autriche', 'En Suisse'],
        ['Quelle ville se trouve en Suisse ?', 'Romanshorn', 'Bregenz', 'Constance'], ['Quel pays est indiqué pour Bregenz ?', 'L’Autriche.']],
    },
    ecriture: {
      titre: 'Associer trois étapes à leurs pays',
      consigne: 'Mila commence à Romanshorn, puis va à Constance et à Bregenz. Indiquez les trois pays dans l’ordre.',
      champs: [['Départ à Romanshorn', 'Suisse'], ['Deuxième étape à Constance', 'Allemagne'], ['Arrivée à Bregenz', 'Autriche']],
    },
  },
  {
    document: {
      id: 'horaires-sortie-aoste', titre: 'Une sortie de Martigny à Aoste', genre: 'affiche',
      texte: 'Sortie de groupe dimanche. Départ de Martigny, en Suisse, à 8 h. Arrivée à Aoste, en Italie, pour le repas de midi. Apportez une gourde et un vêtement chaud. Le groupe se retrouve devant le car.',
      questions: [['Quel est le jour de la sortie ?', 'Dimanche', 'Samedi', 'Lundi'],
        ['Dans quel pays se trouve Aoste ?', 'En Italie', 'En France', 'En Allemagne'], ['Où retrouve-t-on le groupe ?', 'Devant le car.']],
    },
    ecriture: {
      titre: 'Dire quoi apporter pour la sortie à Aoste', a: 'Yanis', objet: 'Départ de Martigny',
      consigne: 'Rappelez à Yanis le jour, l’heure à Martigny et les deux objets à apporter.',
      modele: 'Salut Yanis ! Dimanche, on part de Martigny à 8 h. Prends une gourde et un vêtement chaud. À bientôt !',
    },
  },
  {
    document: {
      id: 'carte-postale-vaduz', titre: 'Une carte postale de Vaduz', genre: 'email', de: 'Ariane', a: 'Nour',
      texte: 'Bonjour Nour, je suis à Vaduz, au Liechtenstein. Ce matin, je vois le château sur la colline. Cet après-midi, je vais au musée. Je t’envoie une carte postale demain.',
      questions: [['D’où écrit Ariane ?', 'De Vaduz', 'De Lugano', 'De Bregenz'],
        ['Où se trouve le château ?', 'Sur une colline', 'Près de la gare', 'Sous le musée'], ['Quand Ariane envoie-t-elle la carte ?', 'Demain.']],
    },
    ecriture: {
      titre: 'Répondre à une personne en visite à Vaduz', a: 'Ariane', objet: 'Ta visite au Liechtenstein', repondre: true,
      consigne: 'Remerciez Ariane et posez une question simple sur le musée ou le château.',
      modele: 'Merci Ariane ! Je suis contente de recevoir ta carte. Est-ce que le château est loin du musée ? Bonne visite !',
    },
  },
  {
    document: {
      id: 'expo-cartes-cinq', titre: 'Une expo sur les cinq pays voisins', genre: 'publicite',
      texte: 'Cinq pays touchent la Suisse. Venez les chercher sur notre grande carte : Allemagne, Autriche, France, Italie et Liechtenstein. L’exposition est ouverte à 14 h, salle du Parc. Entrée gratuite.',
      questions: [['Combien de pays touche la Suisse ?', 'Cinq', 'Quatre', 'Six'],
        ['À quelle heure ouvre l’exposition ?', 'À 14 h', 'À 10 h', 'À 16 h'], ['Quel est le prix de l’entrée ?', 'L’entrée est gratuite.']],
    },
    ecriture: {
      titre: 'Proposer une visite de l’exposition des cinq voisins', a: 'Laura', objet: 'Expo dans la salle du Parc',
      consigne: 'Invitez Laura à l’exposition. Écrivez le sujet, la salle et l’heure.',
      modele: 'Salut Laura ! Viens voir la carte des cinq voisins de la Suisse avec moi. Rendez-vous à 14 h, salle du Parc.',
    },
  },
  {
    document: {
      id: 'ouest-geneve', titre: 'Lire un parcours à l’ouest de la Suisse', genre: 'annonce',
      texte: 'Promenade du groupe. On part de Genève, en Suisse. On traverse la frontière vers la France. Le goûter est à Saint-Julien-en-Genevois, au parc. Pour le retour, on se retrouve à 16 h devant la grille.',
      questions: [['D’où part la promenade ?', 'De Genève', 'De Saint-Julien-en-Genevois', 'De Bâle'],
        ['Dans quel pays passe le groupe après la frontière ?', 'En France', 'En Italie', 'En Autriche'], ['Où attend-on pour rentrer ?', 'Devant la grille du parc.']],
    },
    ecriture: {
      titre: 'Prévenir d’un retour depuis le parc', a: 'Équipe de la promenade', objet: 'Rendez-vous du retour',
      consigne: 'Écrivez à l’équipe. Confirmez que vous êtes au parc et que vous attendez devant la grille à 16 h.',
      modele: 'Bonjour, je suis au parc à Saint-Julien. Je vous attends devant la grille à 16 h pour le retour.',
    },
  },
  {
    document: {
      id: 'marche-lindau', titre: 'Prévoir un repas à Lindau', genre: 'whatsapp', de: 'Sofia',
      texte: 'Nous sommes à Lindau, en Allemagne. Le marché est près du port. Je prends le pain et les pommes. Tu peux apporter de l’eau ? Rendez-vous devant le kiosque.',
      questions: [['Où se trouve Lindau ?', 'En Allemagne', 'En France', 'En Suisse'],
        ['Qui achète les pommes ?', 'Sofia', 'Le vendeur', 'Son ami'], ['Qu’est-ce que son ami doit apporter ?', 'De l’eau.']],
    },
    ecriture: {
      titre: 'Répondre au sujet du pique-nique à Lindau', a: 'Sofia', objet: 'De l’eau pour le repas', repondre: true,
      consigne: 'Confirmez que vous prenez de l’eau. Rappelez le lieu du rendez-vous et dites quand vous arrivez.',
      modele: 'Oui, j’apporte de l’eau. J’arrive dans dix minutes. On se retrouve devant le kiosque près du port.',
    },
  },
  {
    document: {
      id: 'retour-italie-gare', titre: 'Attendre le retour en Suisse après une visite en Italie', genre: 'email', de: 'Marta, accueil', a: 'Groupe de Domodossola',
      texte: 'Bonjour, le groupe revient de Domodossola, en Italie. Le rendez-vous pour le train est à 16 h 20, devant l’entrée de la gare. Nous allons vers Brigue, en Suisse. Gardez votre billet.',
      questions: [['Dans quel pays se trouve Domodossola ?', 'En Italie', 'En Suisse', 'En France'],
        ['Vers quelle ville repart le groupe ?', 'Brigue', 'Chiasso', 'Bregenz'], ['Que faut-il garder ?', 'Son billet.']],
    },
    ecriture: {
      titre: 'Noter le point de retour d’un groupe en Italie',
      consigne: 'Complétez le carnet du groupe. Le rendez-vous est à 16 h 20 devant l’entrée de la gare de Domodossola. Le train va vers Brigue.',
      champs: [['Ville de départ', 'Domodossola'], ['Pays de départ', 'Italie'], ['Heure de rendez-vous', '16 h 20'],
        ['Repère à la gare', 'Devant l’entrée'], ['Ville d’arrivée', 'Brigue']],
    },
  },
  {
    document: {
      id: 'rentree-auberge', titre: 'Arriver à une auberge à Feldkirch', genre: 'publicite',
      texte: 'Notre auberge se trouve à Feldkirch, en Autriche. Pour une arrivée après 18 h, appelez l’accueil. Le petit-déjeuner commence à 7 h. La salle du petit-déjeuner est au rez-de-chaussée.',
      questions: [['Dans quel pays se trouve l’auberge ?', 'En Autriche', 'En Allemagne', 'En Italie'],
        ['Qui faut-il appeler après 18 h ?', 'L’accueil', 'La gare', 'Le musée'], ['Où prendre le petit-déjeuner ?', 'Au rez-de-chaussée.']],
    },
    ecriture: {
      titre: 'Annoncer son arrivée à l’auberge', a: 'Accueil de l’auberge', objet: 'Arrivée à 19 h',
      consigne: 'Vous arrivez à Feldkirch à 19 h. Prévenez l’auberge et demandez si vous pouvez prendre le petit-déjeuner.',
      modele: 'Bonjour, j’arrive à Feldkirch à 19 h. Je téléphone à l’accueil en arrivant. Puis-je prendre le petit-déjeuner demain matin ?',
    },
  },
  {
    document: {
      id: 'schaan-reperes', titre: 'Se repérer sur un panneau à Schaan', genre: 'panneau',
      texte: 'SCHAAN, Liechtenstein.\nÀ gauche : les bus pour Vaduz.\nÀ droite : la sortie de la gare.\nTout droit : l’accueil et les plans.\nPour rejoindre votre groupe, attendez devant l’accueil.',
      questions: [['De quel côté sont les bus pour Vaduz ?', 'À gauche', 'À droite', 'Tout droit'],
        ['Que trouve-t-on tout droit ?', 'L’accueil et les plans', 'La sortie', 'Les bus pour Vaduz'], ['Dans quel pays est Schaan ?', 'Au Liechtenstein.']],
    },
    ecriture: {
      titre: 'Écrire trois repères simples à partir du panneau',
      consigne: 'Votre ami arrive à Schaan. Dites où sont les bus, où prendre un plan et où vous attendez.',
      modele: 'Les bus sont à gauche. Pour le plan, va tout droit. Je t’attends devant l’accueil.',
      a: 'Votre ami', objet: 'Directions à Schaan',
    },
  },
  {
    document: {
      id: 'francs-et-euros', titre: 'Lire les prix d’un exercice de voyage', genre: 'panneau',
      texte: 'Prix fictifs. Au départ à Bâle : une carte à 3 CHF. Après l’arrivée à Weil am Rhein, en Allemagne : une carte à 2 EUR. « CHF » indique des francs suisses. « EUR » indique des euros.',
      questions: [['Quelle monnaie est indiquée par CHF ?', 'Les francs suisses', 'Les euros', 'Les livres'],
        ['Quel prix est indiqué après l’arrivée ?', '2 EUR', '3 CHF', '2 CHF'], ['Dans quel pays se trouve Weil am Rhein ?', 'En Allemagne.']],
    },
    ecriture: {
      titre: 'Noter le prix et la monnaie sur deux étiquettes',
      consigne: 'Recopiez le prix de la carte à Bâle et celui de la carte à Weil am Rhein. Indiquez le pays d’arrivée.',
      champs: [['Prix au départ', '3 CHF'], ['Prix à l’arrivée', '2 EUR'], ['Pays d’arrivée', 'Allemagne']],
    },
  },
  {
    document: {
      id: 'colis-pontarlier', titre: 'Vérifier le pays sur un colis pour Pontarlier', genre: 'email', de: 'Sami', a: 'Rita',
      texte: 'Bonjour Rita, le colis part de Neuchâtel, en Suisse. Il va à Pontarlier, en France. Écris « France » sous le nom de la ville. Garde le reçu après le dépôt au guichet.',
      questions: [['De quelle ville part le colis ?', 'Neuchâtel', 'Pontarlier', 'Vaduz'],
        ['Quel mot faut-il écrire sous la ville ?', 'France', 'Suisse', 'Allemagne'], ['Quel document doit garder Rita ?', 'Le reçu.']],
    },
    ecriture: {
      titre: 'Confirmer la destination d’un colis envoyé en France', a: 'Sami', objet: 'Colis pour Pontarlier', repondre: true,
      consigne: 'Confirmez la ville et le pays écrits sur le colis. Dites ce que vous gardez.',
      modele: 'Bonjour Sami, j’écris « Pontarlier » et « France » sur le colis. Je garde le reçu après le dépôt.',
    },
  },
  {
    document: {
      id: 'rencontre-buchs-amis', titre: 'Accueillir des amis qui arrivent du Liechtenstein', genre: 'whatsapp', de: 'Selma',
      texte: 'Salut ! Nous partons de Vaduz, au Liechtenstein. Nous arrivons à Buchs, en Suisse, à 11 h. J’ai un sac jaune. Attends-nous à droite de l’entrée de la gare.',
      questions: [['D’où part le groupe ?', 'De Vaduz', 'De Buchs', 'De Genève'],
        ['De quelle couleur est le sac ?', 'Jaune', 'Vert', 'Bleu'], ['Où faut-il attendre ?', 'À droite de l’entrée de la gare.']],
    },
    ecriture: {
      titre: 'Confirmer un rendez-vous à Buchs', a: 'Selma', objet: 'Devant la gare de Buchs', repondre: true,
      consigne: 'Confirmez l’heure et le côté de la gare. Donnez un détail pour que Selma vous reconnaisse.',
      modele: 'Salut Selma ! Je suis à droite de l’entrée à 11 h. J’ai une veste bleue. À tout à l’heure !',
    },
  },
  {
    document: {
      id: 'direction-italie-sud', titre: 'Choisir le parcours du sud sur un plan', genre: 'affiche',
      texte: 'Deux parcours sur la carte de la sortie. Vers le nord : Bâle puis Lörrach, en Allemagne. Vers le sud : Lugano puis Côme, en Italie. Pour le parcours du sud, prenez la fiche verte.',
      questions: [['Quelle ville est en Italie ?', 'Côme', 'Lörrach', 'Lugano'],
        ['Quel parcours passe par Lörrach ?', 'Le parcours du nord', 'Le parcours du sud', 'Les deux'], ['Quelle fiche prendre pour le sud ?', 'La fiche verte.']],
    },
    ecriture: {
      titre: 'Inscrire son choix pour le parcours du sud',
      consigne: 'Nassim choisit le parcours du sud. Écrivez son prénom, la couleur de la fiche, la première ville et le pays d’arrivée.',
      champs: [['Prénom', 'Nassim'], ['Direction choisie', 'Sud'], ['Couleur de la fiche', 'Verte'], ['Première ville', 'Lugano'], ['Pays d’arrivée', 'Italie']],
    },
  },
  {
    document: {
      id: 'autriche-lieu-atelier', titre: 'Repérer un atelier de musique à Bregenz', genre: 'affiche',
      texte: 'Atelier de musique à Bregenz, en Autriche. Le groupe venu de Suisse se retrouve à 15 h dans le hall de la salle. L’entrée du hall est près du lac. Apportez le programme de la journée.',
      questions: [['Quel atelier est annoncé ?', 'Un atelier de musique', 'Un atelier de dessin', 'Un atelier de cuisine'],
        ['Où le groupe se retrouve-t-il ?', 'Dans le hall de la salle', 'À la gare de Bregenz', 'Sur le pont'], ['Qu’est-ce que le groupe doit apporter ?', 'Le programme de la journée.']],
    },
    ecriture: {
      titre: 'Indiquer le lieu et l’heure d’un atelier en Autriche', a: 'Maya', objet: 'Atelier de Bregenz',
      consigne: 'Dites à Maya à quelle heure commence le rendez-vous, où se trouve le hall et quoi apporter.',
      modele: 'Salut Maya ! Rendez-vous à 15 h dans le hall près du lac. N’oublie pas le programme de la journée.',
    },
  },
  {
    document: {
      id: 'sortie-allemagne-pluie', titre: 'Changer le programme d’une visite en Allemagne', genre: 'whatsapp', de: 'Clara',
      texte: 'Il pleut à Constance, en Allemagne. Nous ne pique-niquons pas au bord du lac. Le groupe va au musée à 11 h. Retrouve-nous sous le toit à l’entrée.',
      questions: [['Dans quel pays est le groupe ?', 'En Allemagne', 'En Autriche', 'En Suisse'],
        ['Qu’est-ce qui change à cause de la pluie ?', 'Le groupe va au musée', 'Le groupe pique-nique dehors', 'Le train part plus tôt'], ['Où faut-il attendre le groupe ?', 'Sous le toit à l’entrée du musée.']],
    },
    ecriture: {
      titre: 'Prévenir un ami du changement de lieu à Constance', a: 'Votre ami', objet: 'Changement pour la visite',
      consigne: 'Votre ami va encore au lac. Dites-lui pourquoi le plan change et donnez le nouveau lieu et l’heure.',
      modele: 'Salut ! Il pleut à Constance. On va au musée à 11 h. Retrouve-nous sous le toit à l’entrée.',
    },
  },
]

export function voisinsDocuments(theme: string) {
  return societeBankDocuments('voisins', theme, situations, 'A0-A1')
}
