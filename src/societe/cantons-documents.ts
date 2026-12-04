import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'expo-tessin', titre: 'Une exposition sur deux villes du Tessin', genre: 'affiche',
      texte: 'Le Tessin (TI) sur la carte. À gauche, des photos de Lugano. À droite, des photos de Bellinzone, le chef-lieu du canton. Le groupe montre son affiche samedi à 14 h.',
      questions: [['Quel sigle désigne le Tessin ?', 'TI', 'TG', 'JU'],
        ['Quelle ville est le chef-lieu ?', 'Bellinzone', 'Lugano', 'Coire'], ['Où sont les photos de Lugano ?', 'À gauche.']],
    },
    ecriture: {
      titre: 'Écrire deux légendes pour les photos du Tessin',
      consigne: 'La photo de gauche montre Lugano. Celle de droite montre Bellinzone. Complétez les légendes et indiquez laquelle est le chef-lieu.',
      champs: [['Ville à gauche', 'Lugano'], ['Ville à droite', 'Bellinzone'], ['Canton', 'Tessin'], ['Sigle', 'TI'], ['Chef-lieu', 'Bellinzone']],
    },
  },
  {
    document: {
      id: 'ne-yverdon-trajet', titre: 'Changer de canton entre Neuchâtel et Yverdon', genre: 'annonce',
      texte: 'Trajet de la classe. Départ à Neuchâtel, canton NE. Arrivée à Yverdon-les-Bains, dans le canton de Vaud (VD). À l’arrivée, le groupe attend près de l’entrée de la gare.',
      questions: [['D’où part la classe ?', 'De Neuchâtel', 'De Lausanne', 'D’Yverdon-les-Bains'],
        ['Quel est le canton d’arrivée ?', 'Vaud', 'Berne', 'Neuchâtel'], ['Où se retrouve le groupe après le trajet ?', 'Près de l’entrée de la gare.']],
    },
    ecriture: {
      titre: 'Expliquer à quel moment vous changez de canton', a: 'Noé', objet: 'Le trajet de jeudi',
      consigne: 'Dites à Noé votre ville de départ, celle d’arrivée et le nom ou le sigle du canton d’arrivée.',
      modele: 'Salut Noé ! Je pars de Neuchâtel. À l’arrivée, je suis à Yverdon-les-Bains, dans le canton de Vaud. Je t’attends à la gare.',
    },
  },
  {
    document: {
      id: 'coire-alias', titre: 'Retrouver Coire sous le nom Chur', genre: 'whatsapp', de: 'Rita',
      texte: 'Sur le panneau, cherche Chur. En français, c’est Coire. La ville est dans le canton des Grisons, GR. Pour mon colis, prends l’enveloppe avec GR sur la table.',
      questions: [['Quel nom lire sur le panneau ?', 'Chur', 'Zoug', 'Uri'],
        ['Dans quel canton se trouve Coire ?', 'Les Grisons', 'Le Tessin', 'Le Jura'], ['Où se trouve l’enveloppe ?', 'Sur la table.']],
    },
    ecriture: {
      titre: 'Confirmer le nom de la ville sur l’enveloppe', a: 'Rita', objet: 'Enveloppe pour Coire', repondre: true,
      consigne: 'Confirmez que vous avez pris l’enveloppe. Donnez les deux noms de Coire et le sigle.',
      modele: 'Salut Rita ! J’ai l’enveloppe. Coire et Chur sont la même ville. Je vois le sigle GR sur l’enveloppe.',
    },
  },
  {
    document: {
      id: 'deux-appenzell', titre: 'Distinguer deux cantons sur un plan', genre: 'panneau',
      texte: 'Sur le plan, AR indique Appenzell Rhodes-Extérieures. Le point rouge montre Herisau. AI indique Appenzell Rhodes-Intérieures. Le point vert montre la localité d’Appenzell. Les deux sigles se ressemblent.',
      questions: [['Quel sigle correspond à Rhodes-Intérieures ?', 'AI', 'AR', 'AG'],
        ['Quel point montre Herisau ?', 'Le point rouge', 'Le point vert', 'Le point bleu'], ['Quel lieu montre le point vert ?', 'Appenzell.']],
    },
    ecriture: {
      titre: 'Préparer deux fiches pour les cantons d’Appenzell',
      consigne: 'Indiquez le sigle et le lieu pour les deux points de la carte.',
      champs: [['Sigle du point rouge', 'AR'], ['Lieu du point rouge', 'Herisau'], ['Sigle du point vert', 'AI'], ['Lieu du point vert', 'Appenzell']],
    },
  },
  {
    document: {
      id: 'jura-deux-reperes', titre: 'Trouver Delémont et Porrentruy au bon endroit', genre: 'email', de: 'Groupe du Jura', a: 'Les visiteurs',
      texte: 'Bonjour, la matinée commence à Delémont, le chef-lieu du Jura. Après midi, nous visitons Porrentruy. Les deux villes sont dans le canton JU. Rendez-vous le matin devant la gare de Delémont.',
      questions: [['Où commence la matinée ?', 'À Delémont', 'À Porrentruy', 'À Aarau'],
        ['Quel est le sigle du Jura ?', 'JU', 'UR', 'ZH'], ['Où retrouve-t-on le groupe le matin ?', 'Devant la gare de Delémont.']],
    },
    ecriture: {
      titre: 'Répondre au groupe avant la visite du Jura', a: 'Groupe du Jura', objet: 'Rendez-vous à Delémont', repondre: true,
      consigne: 'Confirmez le lieu du matin et dites quelle ville vous visitez après midi.',
      modele: 'Bonjour, je viens devant la gare de Delémont ce matin. Après midi, je visite Porrentruy avec vous.',
    },
  },
  {
    document: {
      id: 'club-glaris', titre: 'S’inscrire à une activité à Glaris', genre: 'publicite',
      texte: 'Dessin pour tous à Glaris, canton GL. Atelier samedi à 10 h, à la maison de quartier. L’inscription se fait à l’accueil. Prenez une feuille et un crayon.',
      questions: [['Quel canton porte le sigle GL ?', 'Glaris', 'Genève', 'Les Grisons'],
        ['Quel jour a lieu l’atelier ?', 'Samedi', 'Dimanche', 'Mercredi'], ['Où s’inscrit-on ?', 'À l’accueil de la maison de quartier.']],
    },
    ecriture: {
      titre: 'Demander une place pour l’atelier de Glaris', a: 'Accueil de l’atelier', objet: 'Atelier de dessin samedi',
      consigne: 'Demandez une place. Écrivez la ville, le jour et l’heure.',
      modele: 'Bonjour, je voudrais une place pour le dessin à Glaris, samedi à 10 h. Est-ce encore possible ?',
    },
  },
  {
    document: {
      id: 'rorschach-saint-gall', titre: 'Associer Rorschach au canton de Saint-Gall', genre: 'panneau',
      texte: 'Point d’information. Rorschach est une ville du canton de Saint-Gall (SG). Pour aller au port, prenez le chemin à droite. Les cartes du canton sont à l’accueil.',
      questions: [['Dans quel canton est Rorschach ?', 'Saint-Gall', 'Thurgovie', 'Zurich'],
        ['De quel côté va le chemin vers le port ?', 'À droite', 'À gauche', 'Derrière'], ['Où prendre une carte ?', 'À l’accueil.']],
    },
    ecriture: {
      titre: 'Guider une personne au port de Rorschach', a: 'Julia', objet: 'Le port de Rorschach',
      consigne: 'Dites à Julia dans quel canton vous êtes et où elle doit tourner pour aller au port.',
      modele: 'Salut Julia, je suis à Rorschach, dans le canton de Saint-Gall. Prends le chemin à droite pour aller au port.',
    },
  },
  {
    document: {
      id: 'cham-zoug', titre: 'Donner l’autre ville du canton de Zoug', genre: 'whatsapp', de: 'Mali',
      texte: 'Je suis à Cham, dans le canton de Zoug. Demain, je vais dans la ville de Zoug. On reste dans le même canton. Je t’attends à 11 h devant la bibliothèque de Zoug.',
      questions: [['Où est Mali aujourd’hui ?', 'À Cham', 'À Zoug', 'À Berne'],
        ['Est-ce que Mali change de canton demain ?', 'Non, Mali reste dans le canton de Zoug', 'Oui, Mali va à Zurich', 'Oui, Mali va à Lucerne'], ['Quel est le lieu du rendez-vous ?', 'Devant la bibliothèque de Zoug.']],
    },
    ecriture: {
      titre: 'Confirmer la ville du rendez-vous dans le canton de Zoug', a: 'Mali', objet: 'Demain dans la ville de Zoug', repondre: true,
      consigne: 'Confirmez la ville de demain et l’heure. Précisez que vous attendez devant la bibliothèque.',
      modele: 'Salut Mali ! Demain, je viens à Zoug à 11 h. On se retrouve devant la bibliothèque.',
    },
  },
  {
    document: {
      id: 'lucerne-toponyme', titre: 'Lire Lucerne et Luzern sur une carte de visite', genre: 'annonce',
      texte: 'Lucerne s’écrit Luzern en allemand. La ville est dans le canton de Lucerne (LU). Notre balade part du hall de la gare. Prenez un plan à l’accueil avant la sortie.',
      questions: [['Quel est le nom allemand de Lucerne ?', 'Luzern', 'Liestal', 'Lausanne'],
        ['Quel sigle désigne le canton ?', 'LU', 'UR', 'NE'], ['Où commence la balade ?', 'Dans le hall de la gare.']],
    },
    ecriture: {
      titre: 'Donner le nom allemand de la ville à un visiteur', a: 'Tarek', objet: 'Le nom sur le panneau',
      consigne: 'Écrivez le nom à chercher sur le panneau, le sigle du canton et le lieu de départ.',
      modele: 'Cherche Luzern sur le panneau. Le canton a le sigle LU. Notre balade commence dans le hall de la gare.',
    },
  },
  {
    document: {
      id: 'stans-sarnen', titre: 'Préparer deux dossiers pour Sarnen et Stans', genre: 'panneau',
      texte: 'Deux étapes à ranger dans le carnet. Sarnen, chef-lieu d’Obwald, a le sigle OW. Stans, chef-lieu de Nidwald, a le sigle NW. Pour Sarnen, utilisez le dossier jaune. Pour Stans, utilisez le dossier bleu.',
      questions: [['Quel est le chef-lieu de Nidwald ?', 'Stans', 'Sarnen', 'Schwyz'],
        ['Quel sigle est associé à Obwald ?', 'OW', 'NW', 'SZ'], ['De quelle couleur est le dossier de Stans ?', 'Bleue.']],
    },
    ecriture: {
      titre: 'Ranger les photos de Sarnen et de Stans',
      consigne: 'Complétez les deux dossiers avec le lieu, le sigle et la couleur.',
      champs: [['Lieu du dossier jaune', 'Sarnen'], ['Sigle du dossier jaune', 'OW'], ['Lieu du dossier bleu', 'Stans'], ['Sigle du dossier bleu', 'NW']],
    },
  },
  {
    document: {
      id: 'argovie-aarau-baden', titre: 'Accompagner un groupe de Baden à Aarau', genre: 'email', de: 'Accueil du groupe', a: 'Sacha',
      texte: 'Bonjour, le groupe commence à Baden et va à Aarau. Les deux villes sont en Argovie (AG). Aarau est le chef-lieu. À Aarau, nous regardons la carte du canton dans la salle du premier étage.',
      questions: [['Dans quel canton sont les deux villes ?', 'En Argovie', 'Dans le Jura', 'Dans les Grisons'],
        ['Quelle ville est le chef-lieu ?', 'Aarau', 'Baden', 'Bâle'], ['À quel étage est la salle ?', 'Au premier étage.']],
    },
    ecriture: {
      titre: 'Rappeler les deux villes et le canton à votre groupe', a: 'Votre groupe', objet: 'Baden puis Aarau',
      consigne: 'Dites quelle ville vient en premier, quelle ville vient ensuite et quel est le canton.',
      modele: 'Nous commençons à Baden, puis nous allons à Aarau. Les deux villes sont dans le canton d’Argovie.',
    },
  },
  {
    document: {
      id: 'atelier-schaffhouse', titre: 'Choisir la carte SH avant une visite', genre: 'affiche',
      texte: 'Atelier du vendredi. Vous travaillez sur Schaffhouse, canton SH. La ville de Schaffhouse est le chef-lieu du canton. Prenez une carte jaune au comptoir. Le groupe se retrouve à 9 h.',
      questions: [['Quel canton a pour sigle SH ?', 'Schaffhouse', 'Schwyz', 'Saint-Gall'],
        ['Quelle carte faut-il prendre ?', 'La jaune', 'La verte', 'La bleue'], ['Quand le groupe se retrouve-t-il ?', 'Vendredi à 9 h.']],
    },
    ecriture: {
      titre: 'Indiquer une carte et un horaire pour Schaffhouse', a: 'Aïcha', objet: 'Atelier du vendredi',
      consigne: 'Dites à Aïcha quelle carte prendre, pour quelle ville et à quelle heure vous vous retrouvez.',
      modele: 'Salut Aïcha ! Prends la carte jaune de Schaffhouse, SH. Notre groupe se retrouve vendredi à 9 h.',
    },
  },
  {
    document: {
      id: 'uri-schwyz-billets', titre: 'Choisir le bon dossier pour Uri et Schwyz', genre: 'panneau',
      texte: 'Pour Altdorf, prenez le dossier Uri, sigle UR. Pour la ville de Schwyz, prenez le dossier Schwyz, sigle SZ. Les dossiers ne vont pas au même groupe. Placez-les près du plan, sur deux tables.',
      questions: [['Pour quel lieu prend-on le dossier UR ?', 'Altdorf', 'Schwyz', 'Stans'],
        ['Quel est le sigle du canton de Schwyz ?', 'SZ', 'SH', 'SG'], ['Où faut-il poser les dossiers ?', 'Près du plan, sur deux tables.']],
    },
    ecriture: {
      titre: 'Préparer deux étiquettes différentes pour Uri et Schwyz',
      consigne: 'Écrivez les noms des deux cantons, leurs sigles et la ville indiquée sur chaque dossier.',
      champs: [['Nom du canton UR', 'Uri'], ['Ville du dossier UR', 'Altdorf'], ['Nom du canton SZ', 'Schwyz'], ['Ville du dossier SZ', 'Schwyz']],
    },
  },
  {
    document: {
      id: 'olten-soleure', titre: 'Retrouver le chef-lieu dans le canton de Soleure', genre: 'whatsapp', de: 'Silvia',
      texte: 'Je pars d’Olten. Je vais à Soleure, le chef-lieu. Les deux villes sont dans le canton de Soleure, SO. On se retrouve devant le musée après mon arrivée.',
      questions: [['De quelle ville part Silvia ?', 'D’Olten', 'De Soleure', 'De Lucerne'],
        ['Quel nom est celui du chef-lieu ?', 'Soleure', 'Olten', 'Aarau'], ['Où a lieu le rendez-vous ?', 'Devant le musée.']],
    },
    ecriture: {
      titre: 'Répondre au sujet de l’arrivée à Soleure', a: 'Silvia', objet: 'Ton arrivée à Soleure', repondre: true,
      consigne: 'Dites à Silvia où vous êtes et à quel endroit vous l’attendez.',
      modele: 'Salut Silvia ! Je suis déjà à Soleure, dans le canton SO. Je t’attends devant le musée.',
    },
  },
  {
    document: {
      id: 'thurgovie-photos', titre: 'Reconnaître deux villes de Thurgovie', genre: 'publicite',
      texte: 'Des photos de Thurgovie (TG). En haut de l’affiche : Frauenfeld, le chef-lieu. En bas : Kreuzlingen, au bord du lac de Constance. L’entrée est libre. L’exposition ferme à 17 h.',
      questions: [['Quel canton est présenté ?', 'La Thurgovie', 'Le Tessin', 'Saint-Gall'],
        ['Quelle ville est en haut de l’affiche ?', 'Frauenfeld', 'Kreuzlingen', 'Rorschach'], ['À quelle heure ferme l’exposition ?', 'À 17 h.']],
    },
    ecriture: {
      titre: 'Donner un rendez-vous pour voir les photos de Thurgovie', a: 'Marc', objet: 'Exposition de Thurgovie',
      consigne: 'Invitez Marc à voir les photos avant la fermeture. Indiquez le canton et une heure de visite.',
      modele: 'Salut Marc ! Viens voir les photos de Thurgovie avec moi à 16 h. L’exposition ferme à 17 h.',
    },
  },
  {
    document: {
      id: 'bale-ville-campagne', titre: 'Vérifier les sigles de deux cantons bâlois', genre: 'affiche',
      texte: 'Bâle-Ville a le sigle BS. Son chef-lieu est Bâle. Bâle-Campagne a le sigle BL. Son chef-lieu est Liestal. Rangez la photo de Liestal dans le dossier BL.',
      questions: [['Quel sigle désigne Bâle-Campagne ?', 'BL', 'BS', 'BE'],
        ['Quel chef-lieu correspond à BS ?', 'Bâle', 'Liestal', 'Berne'], ['Où ranger la photo de Liestal ?', 'Dans le dossier BL.']],
    },
    ecriture: {
      titre: 'Choisir le bon sigle dans un carnet de photos',
      consigne: 'Vous avez une photo de Bâle et une photo de Liestal. Complétez les deux lignes.',
      champs: [['Sigle pour la photo de Bâle', 'BS'], ['Canton de Bâle', 'Bâle-Ville'], ['Sigle pour la photo de Liestal', 'BL'], ['Canton de Liestal', 'Bâle-Campagne']],
    },
  },
  {
    document: {
      id: 'carouge-geneve', titre: 'Trouver Carouge sans sortir du canton de Genève', genre: 'annonce',
      texte: 'Balade de Genève à Carouge. Carouge est aussi dans le canton de Genève (GE). Le groupe se retrouve à Carouge devant la mairie à 15 h. Le départ de Genève est à 14 h 30.',
      questions: [['Vers quelle ville va le groupe ?', 'Carouge', 'Sion', 'Nyon'],
        ['Dans quel canton est Carouge ?', 'Genève', 'Vaud', 'Valais'], ['À quelle heure se retrouve-t-on à Carouge ?', 'À 15 h.']],
    },
    ecriture: {
      titre: 'Préciser le bon rendez-vous dans le canton de Genève', a: 'Yuna', objet: 'Carouge à 15 h',
      consigne: 'Yuna vient à Carouge directement. Dites où et à quelle heure elle doit attendre.',
      modele: 'Salut Yuna ! Viens à Carouge, dans le canton de Genève. On se retrouve à 15 h devant la mairie.',
    },
  },
  {
    document: {
      id: 'winterthour-zh', titre: 'Reconnaître le canton de Winterthour', genre: 'email', de: 'Nina', a: 'Ilyes',
      texte: 'Bonjour Ilyes, je vais à Winterthour jeudi. Sur le panneau, je lis Winterthur. Cette ville est dans le canton de Zurich (ZH). Je t’écris quand j’arrive.',
      questions: [['Quel nom est visible sur le panneau ?', 'Winterthur', 'Chur', 'Luzern'],
        ['Quel canton a pour sigle ZH ?', 'Zurich', 'Zoug', 'Tessin'], ['Quel jour Nina va-t-elle à Winterthour ?', 'Jeudi.']],
    },
    ecriture: {
      titre: 'Répondre à une personne qui visite Winterthour', a: 'Nina', objet: 'Message pour jeudi', repondre: true,
      consigne: 'Souhaitez une bonne visite à Nina et demandez-lui à quelle heure elle arrive à Winterthour.',
      modele: 'Bonjour Nina, bonne visite à Winterthour jeudi ! Tu arrives à quelle heure dans la ville ?',
    },
  },
  {
    document: {
      id: 'morat-fr', titre: 'Préparer une rencontre à Morat', genre: 'whatsapp', de: 'Lina',
      texte: 'Je suis à Morat, dans le canton de Fribourg. Sur le panneau en allemand, je lis Murten. Retrouve-moi au bord du lac à midi. Mon sac est rouge.',
      questions: [['Comment s’écrit Morat sur le panneau en allemand ?', 'Murten', 'Bern', 'Chur'],
        ['Quel est le canton de Morat ?', 'Fribourg', 'Vaud', 'Neuchâtel'], ['De quelle couleur est le sac ?', 'Rouge.']],
    },
    ecriture: {
      titre: 'Écrire que vous avez trouvé le lieu sous son autre nom', a: 'Lina', objet: 'Morat sur le panneau', repondre: true,
      consigne: 'Confirmez que vous avez lu Murten sur le panneau. Rappelez le lieu et l’heure.',
      modele: 'Salut Lina ! J’ai trouvé Murten sur le panneau. À midi, je suis au bord du lac, à Morat.',
    },
  },
  {
    document: {
      id: 'sierre-sion-vs', titre: 'Lire les deux arrêts de la sortie en Valais', genre: 'panneau',
      texte: 'Sortie en Valais (VS). Le premier arrêt est à Sierre. Le second arrêt est à Sion, le chef-lieu. Descendez à Sion pour visiter la vieille ville. Le groupe se retrouve devant la gare.',
      questions: [['Quelle ville est le premier arrêt ?', 'Sierre', 'Sion', 'Bulle'],
        ['Quel est le chef-lieu du Valais ?', 'Sion', 'Sierre', 'Lausanne'], ['Où attendre le groupe à Sion ?', 'Devant la gare.']],
    },
    ecriture: {
      titre: 'Compléter le plan de sortie en Valais',
      consigne: 'Écrivez le sigle du canton, le premier arrêt, le deuxième arrêt et le rendez-vous.',
      champs: [['Sigle du Valais', 'VS'], ['Premier arrêt', 'Sierre'], ['Deuxième arrêt', 'Sion'], ['Rendez-vous', 'Devant la gare']],
    },
  },
  {
    document: {
      id: 'bienne-berne', titre: 'Noter un trajet de Bienne à Berne', genre: 'affiche',
      texte: 'Bienne et Berne sont dans le canton de Berne (BE). La sortie part de Bienne. Le groupe visite Berne l’après-midi. À la fin, rendez-vous à 17 h sous l’horloge de la gare de Berne.',
      questions: [['De quelle ville part la sortie ?', 'De Bienne', 'De Berne', 'De Zoug'],
        ['Quel est le sigle du canton ?', 'BE', 'BL', 'BS'], ['Où est le rendez-vous de fin ?', 'Sous l’horloge de la gare de Berne.']],
    },
    ecriture: {
      titre: 'Prévenir un ami du lieu de retour à Berne', a: 'Mateo', objet: 'Retour après la visite',
      consigne: 'Dites à Mateo dans quelle ville il vous retrouve, à quelle heure et près de quel repère.',
      modele: 'Salut Mateo ! À Berne, viens sous l’horloge de la gare à 17 h. Je t’attends là.',
    },
  },
]

export function cantonsDocuments(theme: string) {
  return societeBankDocuments('cantons', theme, situations, 'A0-A1')
}
