import type { SocietySituations } from './situations'

export const situationsA1: Readonly<Record<string, SocietySituations>> = {
  voisins: {
    message: {
      id: 'week-end-come', titre: 'Un samedi à Côme', format: 'sms', de: 'Noura', a: 'Lin',
      texte: 'Salut Lin ! Samedi, je vais de Lugano à Côme, en Italie. On se retrouve à 9 h devant la gare de Lugano. Prends un pique-nique. Tu viens ?',
      questions: [
        ['Dans quel pays va Noura ?', 'En Italie', 'En France', 'En Allemagne'],
        ['Où se retrouvent les deux personnes ?', 'Devant la gare de Lugano', 'Devant la gare de Côme', 'Au restaurant'],
        ['Qu’est-ce que Lin doit prendre ?', 'Un pique-nique'],
      ],
      reponse: { consigne: 'Réponds à Noura. Dis que tu viens, rappelle l’heure et le lieu du rendez-vous.',
        modele: 'Salut Noura ! Je viens avec toi. Rendez-vous à 9 h devant la gare de Lugano. À samedi !' },
    },
    avis: {
      id: 'direction-bale', titre: 'Deux directions depuis Bâle',
      texte: 'BÂLE — Point d’information\n\nDirection Saint-Louis : France.\nDirection Weil am Rhein : Allemagne.\nPour les plans, demandez à l’accueil de la gare.',
      questions: [['Dans quel pays se trouve Saint-Louis ?', 'En France', 'En Allemagne', 'En Suisse'],
        ['Quelle direction mène en Allemagne ?', 'Weil am Rhein', 'Saint-Louis', 'Bâle'], ['Où peut-on demander un plan ?', 'À l’accueil de la gare']],
    },
    ecrit: {
      titre: 'Fiche de sortie transfrontalière', contexte: 'Ilias Costa part de Bâle pour Saint-Louis, en France, samedi à 10 h. Remplis sa fiche de sortie.',
      champs: [['Prénom', 'Ilias'], ['Nom', 'Costa'], ['Ville de départ', 'Bâle'], ['Pays d’arrivée', 'France', 'Allemagne', 'Suisse'], ['Heure de départ', '10 h']],
    },
  },
  cantons: {
    message: {
      id: 'envoi-fribourg', titre: 'Une étiquette pour Fribourg', format: 'sms', de: 'Mateo', a: 'Aïcha',
      texte: 'Salut Aïcha, le paquet va dans le canton de Fribourg. Écris FR sur l’étiquette. La ville est Bulle. Dépose le paquet à 14 h.',
      questions: [['Quelle est la ville de destination ?', 'Bulle', 'Fribourg', 'Sion'],
        ['Quel sigle faut-il écrire ?', 'FR', 'VS', 'VD'], ['À quelle heure faut-il déposer le paquet ?', 'À 14 h']],
      reponse: { consigne: 'Confirme à Mateo le nom de la ville, le sigle du canton et l’heure du dépôt.',
        modele: 'Salut Mateo ! J’écris Bulle et FR sur le paquet. Je le dépose à 14 h.' },
    },
    avis: {
      id: 'trois-cantons', titre: 'Un atelier sur les cantons',
      texte: 'ATELIER CARTE — samedi à 10 h\n\nTrois cartes à l’entrée : Berne (BE), Vaud (VD) et Valais (VS). Pour commencer, prends la carte VD. La salle de l’atelier est au premier étage.',
      questions: [['Quelle carte faut-il prendre pour commencer ?', 'Vaud', 'Valais', 'Berne'],
        ['Quel est le sigle du Valais ?', 'VS', 'VD', 'BE'], ['Où est la salle ?', 'Au premier étage']],
    },
    ecrit: {
      titre: 'Demande de carte cantonale', contexte: 'Mina Nguyen demande à l’accueil une carte du canton de Vaud (VD). Elle visite Nyon samedi matin. Remplis sa demande.',
      champs: [['Nom de famille', 'Nguyen'], ['Canton', 'Vaud'], ['Sigle', 'VD', 'VS', 'BE'], ['Ville visitée', 'Nyon'], ['Jour', 'Samedi']],
    },
  },
  paysages: {
    message: {
      id: 'choisir-balade', titre: 'Une promenade en forêt', format: 'sms', de: 'Bao', a: 'Adèle',
      texte: 'Salut Adèle ! Dimanche, je vais au Sentier, dans le Jura. On marche en forêt. Ce n’est pas une sortie dans les Alpes. Prends une veste : il fait frais le matin.',
      questions: [['Dans quelle région va Bao ?', 'Dans le Jura', 'Dans les Alpes', 'Sur le Plateau'],
        ['Que fait le groupe ?', 'Il marche en forêt', 'Il skie', 'Il visite un musée'], ['Que faut-il prendre ?', 'Une veste']],
      reponse: { consigne: 'Réponds à Bao. Confirme le jour et la sortie. Dis ce que tu apportes.',
        modele: 'Salut Bao, je viens dimanche. J’ai envie de marcher en forêt. Je prends une veste.' },
    },
    avis: {
      id: 'trois-sorties', titre: 'Trois idées de sortie',
      texte: 'BERNE, Plateau : visite du centre-ville à 10 h.\n\nLE SENTIER, Jura : balade en forêt à 14 h.\n\nZERMATT, Alpes : promenade avec vue sur les montagnes à 11 h.',
      questions: [['Quelle sortie a lieu sur le Plateau ?', 'La visite de Berne', 'La balade au Sentier', 'La promenade à Zermatt'],
        ['Où peut-on voir de hautes montagnes ?', 'À Zermatt', 'À Berne', 'Au Sentier'], ['Quand commence la balade en forêt ?', 'À 14 h']],
    },
    ecrit: {
      titre: 'Inscription à une sortie', contexte: 'Fatou Diallo veut aller au Sentier, dans le Jura, pour marcher en forêt à 14 h. Remplis le formulaire pour elle.',
      champs: [['Nom', 'Diallo'], ['Lieu', 'Le Sentier'], ['Région', 'Jura', 'Plateau', 'Alpes'], ['Heure', '14 h']],
    },
  },
  eaux: {
    message: {
      id: 'bateau-morges', titre: 'Rendez-vous au bord du Léman', format: 'sms', de: 'Leïla', a: 'Diego',
      texte: 'Samedi, rendez-vous au port de Morges à 10 h 45. Le bateau part sur le Léman à 11 h. Si tu arrives tôt, attends-moi au bord de l’eau, près du panneau bleu.',
      questions: [['Sur quel lac se fait la sortie ?', 'Le Léman', 'Le lac de Neuchâtel', 'Le lac de Bienne'],
        ['Quand le bateau part-il ?', 'À 11 h', 'À 10 h 45', 'À midi'], ['Où attendre Leïla ?', 'Près du panneau bleu']],
      reponse: { consigne: 'Confirme le lieu et l’heure du rendez-vous à Leïla. Dis où tu l’attends.',
        modele: 'Salut Leïla ! Je viens au port de Morges à 10 h 45. Je t’attends près du panneau bleu.' },
    },
    avis: {
      id: 'carte-rhone', titre: 'Le Rhône et le Léman sur la carte',
      texte: 'Sur cette carte, le bleu clair indique le Léman. La ligne bleue avec une flèche indique le Rhône. Le Rhône entre dans le lac depuis le Valais et en sort à Genève.',
      questions: [['Que représente la ligne bleue ?', 'Le Rhône', 'Le Léman', 'La ville de Genève'],
        ['Où le Rhône sort-il du Léman ?', 'À Genève', 'À Sion', 'À Neuchâtel'], ['De quel canton vient le Rhône avant le lac ?', 'Du Valais']],
    },
    ecrit: {
      titre: 'Réservation pour le bateau', contexte: 'Diego Silva réserve deux places pour le bateau de 11 h sur le Léman au départ de Morges. Remplis sa réservation.',
      champs: [['Nom', 'Silva'], ['Nombre de places', '2'], ['Port de départ', 'Morges'], ['Lac', 'Léman', 'Neuchâtel', 'Bienne']],
    },
  },
  langues: {
    message: {
      id: 'nouvelle-adresse-bienne', titre: 'Une nouvelle adresse à Bienne', format: 'sms', de: 'Hana', a: 'João',
      texte: 'Salut João ! J’habite au 8, rue des Ateliers, 2502 Bienne. Pour le rendez-vous, le secrétariat parle français ou allemand. Appelle le matin.',
      questions: [['Quel est le code postal ?', '2502', '2052', '2520'],
        ['Quelle langue est proposée avec le français ?', 'L’allemand', 'L’italien', 'Le romanche'], ['Quand faut-il appeler ?', 'Le matin']],
      reponse: { consigne: 'Remercie Hana. Écris le code postal et la ville. Dis dans quelle langue tu vas parler.',
        modele: 'Merci Hana ! Je note 2502 Bienne. Je vais appeler le matin et parler en français.' },
    },
    avis: {
      id: 'permanence-bilingue', titre: 'Un accueil en deux langues',
      texte: 'POINT D’ACCUEIL DU QUARTIER\n\nFrançais : mardi de 9 h à 12 h.\nDeutsch : jeudi de 14 h à 17 h.\nLieu : salle 2, rue du Parc 4.',
      questions: [['Quand peut-on être accueilli en français ?', 'Mardi matin', 'Mardi après-midi', 'Jeudi matin'],
        ['Quelle langue est indiquée pour jeudi ?', 'L’allemand', 'L’italien', 'Le français'], ['Quel est le numéro de la rue ?', '4']],
    },
    ecrit: {
      titre: 'Fiche de contact', contexte: 'Hana Sato habite au 8, rue des Ateliers, 2502 Bienne. Elle préfère être contactée en français. Complète la fiche.',
      champs: [['Nom', 'Sato'], ['Rue et numéro', 'Rue des Ateliers 8'], ['Code postal et ville', '2502 Bienne'],
        ['Langue de contact', 'Français', 'Italien', 'Allemand']],
    },
  },
}
