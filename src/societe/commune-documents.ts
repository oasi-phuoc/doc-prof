import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'retirer-attestation', titre: 'Retirer une attestation de domicile', genre: 'email', de: 'Service des habitants', a: 'Elena Ruiz',
      texte: 'Bonjour,\nVotre attestation de domicile est prête. Le guichet 3 la remet mardi et jeudi de 13 h 30 à 17 h. Montrez la confirmation de votre demande et une pièce d’identité. Si vous ne pouvez pas venir cette semaine, répondez à ce message pour choisir une date.\nCordialement',
      questions: [
        ['À quel guichet l’attestation est-elle remise ?', 'Au guichet 3', 'Au guichet 1', 'Au guichet 2'],
        ['Quand peut-on la retirer ?', 'Mardi ou jeudi après-midi', 'Mercredi ou jeudi matin', 'Vendredi après-midi'],
        ['Quel document faut-il montrer avec la confirmation ?', 'Une pièce d’identité'],
      ],
    },
    ecriture: {
      titre: 'Demander un autre moment pour retirer une attestation', a: 'Service des habitants', objet: 'Retrait de mon attestation', repondre: true,
      consigne: 'Vous ne pouvez pas venir cette semaine. Remerciez le service, proposez deux créneaux la semaine prochaine et demandez si vous devez refaire la demande.',
      modele: 'Bonjour, merci pour votre message. Je ne peux pas venir cette semaine. Je suis disponible mardi prochain à 15 h ou jeudi à 14 h. L’attestation sera-t-elle gardée au guichet ou dois-je refaire une demande ?',
    },
  },
  {
    document: {
      id: 'verifier-prenom', titre: 'Vérifier son prénom sur un document', genre: 'email', de: 'Bureau de l’état civil', a: 'Ana Moreira',
      texte: 'Bonjour,\nAvant de préparer le document, merci de confirmer l’orthographe de votre prénom. Si elle n’est pas correcte dans le résumé joint, indiquez votre référence EC-18 dans la réponse. Notre équipe vous indiquera ensuite comment nous présenter le justificatif adapté. Merci de répondre avant jeudi soir.',
      questions: [
        ['Que doit vérifier Ana ?', 'L’orthographe de son prénom', 'Son adresse de travail', 'Le prix du document'],
        ['Quelle référence doit-elle donner en cas d’erreur ?', 'EC-18', 'EC-80', 'EC-10'],
        ['Quel est le dernier moment pour répondre ?', 'Jeudi soir'],
      ],
    },
    ecriture: {
      titre: 'Signaler une erreur sur un prénom', a: 'Bureau de l’état civil', objet: 'Vérification du document EC-18', repondre: true,
      consigne: 'Sur le résumé, votre prénom est écrit Anna avec deux n. Indiquez l’orthographe correcte, citez la référence et demandez où présenter le justificatif.',
      modele: 'Bonjour, pour la demande EC-18, mon prénom apparaît avec deux n. Sur mon document, il s’écrit Ana, avec un seul n. Pouvez-vous me dire où présenter le justificatif pour corriger le résumé ? Merci.',
    },
  },
  {
    document: {
      id: 'acces-rendez-vous', titre: 'Une entrée de plain-pied pour le guichet', genre: 'panneau',
      texte: 'L’entrée principale est en travaux. Pour rejoindre le guichet sans marche, suivez les flèches bleues jusqu’à l’entrée sur la rue du Parc. Une sonnette est accessible près de cette porte. À l’intérieur, présentez votre confirmation à l’accueil avant de prendre l’ascenseur.',
      questions: [
        ['Pourquoi l’entrée principale est-elle fermée ?', 'Elle est en travaux', 'L’accueil est complet', 'L’ascenseur est en panne'],
        ['Par quelle rue faut-il passer pour entrer sans marche ?', 'Par la rue du Parc', 'Par la rue de la Gare', 'Par la rue des Lilas'],
        ['Quel document faut-il présenter à l’accueil ?', 'La confirmation du rendez-vous'],
      ],
    },
    ecriture: {
      titre: 'Préparer son arrivée avec une canne blanche', a: 'Accueil communal', objet: 'Entrée pour le rendez-vous de jeudi',
      consigne: 'Vous utilisez une canne blanche et venez jeudi à 10 h. Demandez comment reconnaître la porte et si quelqu’un peut vous guider de l’entrée jusqu’au guichet.',
      modele: 'Bonjour, je viens jeudi à 10 h et j’utilise une canne blanche. Pouvez-vous m’indiquer comment reconnaître l’entrée de la rue du Parc ? Quelqu’un pourrait-il me guider de la porte jusqu’au guichet ? Merci.',
    },
  },
  {
    document: {
      id: 'decheterie', titre: 'Trier ses objets à la déchèterie', genre: 'panneau',
      texte: 'Déposez le bois à gauche, le carton au milieu et le métal à droite. Les petits appareils électriques vont dans l’espace couvert. Si vous apportez un objet avec plusieurs matériaux, montrez-le à l’agent. Le dernier accès se fait quinze minutes avant la fermeture.',
      questions: [
        ['Où dépose-t-on le carton ?', 'Au milieu', 'À droite', 'Dans l’espace couvert'],
        ['Où faut-il déposer un petit appareil électrique ?', 'Dans l’espace couvert', 'Dans le bac à bois', 'Au milieu avec le carton'],
        ['Qui peut aider pour un objet composé de plusieurs matériaux ?', 'L’agent de la déchèterie'],
      ],
    },
    ecriture: {
      titre: 'Demander où déposer une étagère démontée', a: 'Équipe de la déchèterie', objet: 'Bois et vis d’une étagère',
      consigne: 'Vous avez séparé les planches et les grandes pièces en métal, mais quelques vis restent sur le bois. Décrivez votre objet, demandez comment le trier et vérifiez le dernier accès du samedi.',
      modele: 'Bonjour, j’aimerais apporter une étagère démontée. J’ai séparé les grandes pièces en métal, mais quelques vis restent dans les planches. Dans quel bac puis-je les déposer ? À quelle heure puis-je entrer au plus tard samedi ?',
    },
  },
  {
    document: {
      id: 'salle-communale', titre: 'Conditions de prêt de la salle communale', genre: 'affiche',
      texte: 'La salle accueille jusqu’à 40 personnes. Les tables et les chaises sont comprises. Vous apportez la vaisselle et vous remettez les meubles en place à la fin. Les clés se retirent à la loge le jour de l’activité et se rapportent avant midi le lendemain.',
      questions: [
        ['Combien de personnes la salle peut-elle accueillir au maximum ?', '40', '20', '60'],
        ['Quel matériel faut-il apporter ?', 'La vaisselle', 'Les tables', 'Les chaises'],
        ['Avant quelle heure rapporte-t-on les clés le lendemain ?', 'Avant midi'],
      ],
    },
    ecriture: {
      titre: 'Remplir une demande pour une salle communale',
      consigne: 'Yasmin Diallo veut réserver la salle le 12 juin de 15 h à 20 h pour un goûter de 28 personnes. Elle souhaite utiliser les tables et les chaises. Complétez sa demande.',
      champs: [['Nom', 'Diallo'], ['Date', '12 juin'], ['Horaire', 'De 15 h à 20 h'], ['Nombre de personnes', '28'],
        ['Motif', 'Goûter', 'Cours de langue', 'Réunion de chantier']],
    },
  },
  {
    document: {
      id: 'eclairage-public', titre: 'Comment signaler une lampe de rue en panne', genre: 'annonce',
      texte: 'Pour signaler une panne d’éclairage, donnez le nom de la rue et un repère, par exemple un numéro ou un banc. Vous pouvez joindre la photo de la lampe, en évitant de photographier les passants. L’équipe envoie une confirmation après avoir reçu votre message.',
      questions: [
        ['Quelle information faut-il donner en plus du nom de la rue ?', 'Un repère proche de la lampe', 'Le nom des passants', 'L’heure de la prochaine réunion'],
        ['Que doit-on éviter de photographier ?', 'Les passants', 'La lampe', 'Le banc'],
        ['Que reçoit-on après l’envoi du message ?', 'Une confirmation'],
      ],
    },
    ecriture: {
      titre: 'Signaler une panne d’éclairage près d’un banc', a: 'Service communal des travaux', objet: 'Lampe éteinte rue des Érables',
      consigne: 'Depuis mardi, la lampe près du banc en face du numéro 6 est éteinte le soir. Situez le problème, dites depuis quand vous l’avez remarqué et demandez si vous devez fournir une photo.',
      modele: 'Bonjour, la lampe près du banc en face du numéro 6, rue des Érables, reste éteinte le soir depuis mardi. Le trottoir est sombre à cet endroit. Avez-vous besoin d’une photo pour identifier la lampe ? Merci.',
    },
  },
  {
    document: {
      id: 'visite-creche', titre: 'Une visite de la crèche communale', genre: 'email', de: 'Accueil petite enfance', a: 'Ilyes Nouri',
      texte: 'Bonjour,\nLa visite de la crèche commence mercredi à 16 h à l’entrée du jardin. Elle dure une demi-heure. Vous pouvez venir avec votre enfant, mais merci de nous indiquer combien de personnes seront présentes. Pour modifier votre réservation, répondez avant mardi à 17 h.',
      questions: [
        ['Où commence la visite ?', 'À l’entrée du jardin', 'Au service des habitants', 'Dans la salle de repas'],
        ['Combien de temps dure la visite ?', 'Une demi-heure', 'Une heure', 'Deux heures'],
        ['Quelle information la famille doit-elle donner avant la visite ?', 'Le nombre de personnes présentes'],
      ],
    },
    ecriture: {
      titre: 'Confirmer le nombre de personnes pour une visite de crèche', a: 'Accueil petite enfance', objet: 'Visite de mercredi', repondre: true,
      consigne: 'Confirmez que vous viendrez avec votre enfant et sa grand-mère. Demandez si le jardin reste le point de rendez-vous s’il pleut.',
      modele: 'Bonjour, je confirme la visite de mercredi à 16 h. Je viendrai avec mon enfant et sa grand-mère. Nous serons donc trois. S’il pleut, devons-nous toujours vous retrouver à l’entrée du jardin ? Merci.',
    },
  },
  {
    document: {
      id: 'aide-numerique', titre: 'Aide pour les démarches en ligne', genre: 'publicite',
      texte: 'Besoin d’aide pour joindre un document à un formulaire ? Passez à la permanence numérique du mardi, de 14 h à 16 h, à la bibliothèque. Apportez la liste des pièces demandées. Une personne vous guide et vous laisse saisir vos informations vous-même. Service gratuit, sans rendez-vous.',
      questions: [
        ['Où se tient cette permanence ?', 'À la bibliothèque', 'Au service des travaux', 'Dans la salle communale'],
        ['Que faut-il apporter ?', 'La liste des pièces demandées', 'Un billet d’entrée', 'Un badge temporaire'],
        ['Qui saisit les informations personnelles ?', 'La personne qui fait sa démarche'],
      ],
    },
    ecriture: {
      titre: 'Expliquer le problème rencontré sur un formulaire en ligne', a: 'Permanence numérique', objet: 'Aide pour joindre un document',
      consigne: 'Vous avez rempli un formulaire, mais le site refuse votre fichier. Décrivez à quelle étape vous êtes bloqué, indiquez quand vous pouvez venir et demandez si le fichier sur votre téléphone suffit.',
      modele: 'Bonjour, j’ai rempli le formulaire, mais le site refuse le fichier quand j’essaie de le joindre. Je peux venir mardi à 15 h. Le document est sur mon téléphone. Est-ce suffisant pour que vous puissiez m’aider ?',
    },
  },
  {
    document: {
      id: 'objet-trouve', titre: 'Un trousseau retrouvé sur la place', genre: 'whatsapp', de: 'Samira',
      texte: 'Salut ! Le gardien a trouvé un trousseau près de la fontaine vers midi et l’a déposé aux objets trouvés de la commune. Tu peux passer demain de 9 h à 11 h. On te demandera de décrire le nombre de clés et le porte-clés.',
      questions: [
        ['Où le gardien a-t-il trouvé le trousseau ?', 'Près de la fontaine', 'Dans le hall de la commune', 'Au marché couvert'],
        ['À quelle heure peut-on passer demain ?', 'De 9 h à 11 h', 'De 11 h à 13 h', 'De 14 h à 16 h'],
        ['Qu’est-ce que le propriétaire doit décrire ?', 'Le nombre de clés et le porte-clés'],
      ],
    },
    ecriture: {
      titre: 'Déclarer la perte de ses clés sur la place',
      consigne: 'Serge Mensah a perdu trois clés mardi vers midi près de la fontaine. Son porte-clés est rond et bleu. Il peut venir jeudi à 10 h. Complétez sa demande.',
      champs: [['Nom de famille', 'Mensah'], ['Nombre de clés', '3'], ['Description du porte-clés', 'Rond et bleu'],
        ['Lieu et moment', 'Mardi vers midi, près de la fontaine'], ['Disponibilité', 'Jeudi à 10 h', 'Vendredi à 14 h', 'Mardi à midi']],
    },
  },
  {
    document: {
      id: 'carte-bibliotheque', titre: 'Emprunter avec une carte provisoire', genre: 'panneau',
      texte: 'Après l’inscription, nous vous donnons une carte provisoire. Elle permet d’emprunter deux documents pendant deux semaines. Quand la carte définitive est prête, apportez la carte provisoire à l’accueil pour l’échanger. Vous gardez les livres déjà empruntés jusqu’à leur date de retour.',
      questions: [
        ['Combien de documents peut-on emprunter avec la carte provisoire ?', 'Deux', 'Un', 'Quatre'],
        ['Où échanger la carte provisoire ?', 'À l’accueil', 'À la loge', 'Dans la salle de lecture'],
        ['Jusqu’à quand peut-on garder les livres déjà empruntés ?', 'Jusqu’à leur date de retour'],
      ],
    },
    ecriture: {
      titre: 'Demander une nouvelle date de retour pour un livre', a: 'Bibliothèque communale', objet: 'Retour de mon roman',
      consigne: 'Vous devez rendre un roman jeudi, mais vous serez absent jusqu’à samedi. Nommez le livre de votre choix, demandez s’il est possible de le garder jusqu’à samedi et proposez une autre solution.',
      modele: 'Bonjour, je dois rendre Le Petit Prince jeudi, mais je suis absent jusqu’à samedi. Puis-je garder le livre deux jours de plus ? Si ce n’est pas possible, je peux demander à un ami de le déposer jeudi. Merci.',
    },
  },
  {
    document: {
      id: 'marche-stands', titre: 'Demander une place au marché du quartier', genre: 'affiche',
      texte: 'Le marché du quartier se tient samedi de 8 h à 13 h sur la place de l’Église. Les exposants arrivent par la rue du Four entre 6 h 45 et 7 h 30. Une place comprend une table. Pour demander un branchement électrique, mentionnez-le dans le formulaire avant mercredi.',
      questions: [
        ['Où a lieu le marché ?', 'Sur la place de l’Église', 'Dans la salle communale', 'Dans la rue du Four'],
        ['Quand les exposants arrivent-ils ?', 'Entre 6 h 45 et 7 h 30', 'Entre 8 h et 9 h', 'Après 13 h'],
        ['Quel besoin particulier faut-il mentionner dans le formulaire ?', 'Un branchement électrique'],
      ],
    },
    ecriture: {
      titre: 'Réserver un stand au marché communal',
      consigne: 'Claire Sato présentera ses céramiques samedi. Elle arrive à 7 h par la rue du Four et demande une table, sans branchement électrique. Remplissez sa fiche.',
      champs: [['Nom', 'Sato'], ['Produits présentés', 'Céramiques'], ['Heure d’arrivée', '7 h'], ['Accès', 'Rue du Four'],
        ['Branchement électrique', 'Non', 'Oui']],
    },
  },
  {
    document: {
      id: 'accueil-habitants', titre: 'Rencontre pour les nouveaux habitants', genre: 'publicite',
      texte: 'Vous venez d’arriver dans la commune ? Retrouvez l’équipe communale jeudi à 18 h dans la salle des fêtes. À 18 h 30, une courte visite présente les services et les associations du quartier. L’accueil est ouvert aux familles. Si vous venez avec des enfants, indiquez leur nombre dans votre réponse.',
      questions: [
        ['À qui s’adresse la rencontre ?', 'Aux nouveaux habitants', 'Aux agents de la poste', 'Aux seuls responsables des associations'],
        ['À quelle heure commence la visite ?', 'À 18 h 30', 'À 18 h', 'À 19 h 30'],
        ['Que faut-il préciser si on vient en famille ?', 'Le nombre d’enfants'],
      ],
    },
    ecriture: {
      titre: 'S’annoncer à la rencontre des nouveaux habitants', a: 'Équipe d’accueil communale', objet: 'Rencontre de jeudi',
      consigne: 'Vous venez avec deux enfants. Confirmez votre venue, demandez combien de temps dure la visite et indiquez le service municipal qui vous intéresse.',
      modele: 'Bonjour, je viens à la rencontre de jeudi avec mes deux enfants. Combien de temps dure la visite de 18 h 30 ? J’aimerais surtout rencontrer les personnes qui organisent les activités de la bibliothèque. Merci !',
    },
  },
  {
    document: {
      id: 'travaux-passages', titre: 'Accès piéton pendant les travaux', genre: 'panneau',
      texte: 'De lundi à mercredi, le trottoir côté école est fermé. Utilisez le passage piéton devant l’arrêt de bus et longez le mur du parc. L’accès aux commerces de l’autre côté reste ouvert. Le service des travaux recueille les remarques jeudi à 17 h à la salle de quartier.',
      questions: [
        ['Quel trottoir est fermé ?', 'Le trottoir côté école', 'Le trottoir côté commerces', 'Le trottoir du parc en entier'],
        ['Où faut-il traverser ?', 'Devant l’arrêt de bus', 'Devant l’école', 'Derrière les commerces'],
        ['Quand le service des travaux recueille-t-il les remarques ?', 'Jeudi à 17 h'],
      ],
    },
    ecriture: {
      titre: 'Demander de déplacer un panneau de déviation', a: 'Service communal des travaux', objet: 'Passage piéton devant l’arrêt',
      consigne: 'Le panneau est posé au milieu du trottoir et vous ne pouvez pas passer facilement avec une poussette. Expliquez où il se trouve et proposez un endroit où le poser sans cacher la flèche.',
      modele: 'Bonjour, le panneau de déviation est au milieu du trottoir devant l’arrêt de bus. Avec ma poussette, je passe difficilement. Serait-il possible de le déplacer contre le mur du parc, en gardant la flèche visible ? Merci.',
    },
  },
  {
    document: {
      id: 'jardins-communaux', titre: 'Jardins communaux et parcelles libres', genre: 'annonce',
      texte: 'Deux petites parcelles sont disponibles dès avril. Le jardin est ouvert de 8 h à 20 h. L’eau et un abri pour les outils sont partagés. Les personnes intéressées se retrouvent dimanche à 10 h devant le portail pour voir les deux parcelles. Les inscriptions se font ensuite à l’accueil de la commune.',
      questions: [
        ['À partir de quel mois les parcelles sont-elles disponibles ?', 'Avril', 'Mars', 'Mai'],
        ['Quel équipement est partagé ?', 'Un abri pour les outils', 'Un vélo', 'Une serre individuelle'],
        ['Où se retrouvent les personnes intéressées dimanche ?', 'Devant le portail du jardin'],
      ],
    },
    ecriture: {
      titre: 'Demander une parcelle au jardin communal', a: 'Accueil de la commune', objet: 'Jardin communal',
      consigne: 'Vous voulez cultiver quelques légumes et vous seriez disponible pour la visite dimanche. Expliquez votre projet et demandez si deux voisins peuvent partager la même parcelle.',
      modele: 'Bonjour, je souhaite cultiver des tomates et des salades au jardin communal. Je peux venir dimanche à 10 h devant le portail. Un voisin est aussi intéressé. Est-il possible de demander une petite parcelle à deux ? Merci.',
    },
  },
  {
    document: {
      id: 'permanence-langues', titre: 'Accueil en plusieurs langues', genre: 'affiche',
      texte: 'À la permanence des habitants, nous accueillons en français le lundi matin et en français ou en italien le jeudi après-midi. Pour une explication en portugais, envoyez votre demande à l’accueil au moins deux jours avant. Apportez la lettre ou le formulaire qui vous pose problème.',
      questions: [
        ['Quel jour est-il possible de parler italien ?', 'Jeudi', 'Lundi', 'Samedi'],
        ['Que faut-il faire pour demander une explication en portugais ?', 'Écrire au moins deux jours avant', 'Venir sans prévenir le lundi', 'Appeler après le rendez-vous'],
        ['Quel document faut-il apporter à la permanence ?', 'La lettre ou le formulaire qui pose problème'],
      ],
    },
    ecriture: {
      titre: 'Demander de l’aide dans une langue précise', a: 'Permanence des habitants', objet: 'Explication d’un courrier',
      consigne: 'Vous avez reçu une lettre avec une date que vous ne comprenez pas. Demandez une explication en français. Proposez lundi matin et dites que vous apporterez la lettre.',
      modele: 'Bonjour, j’aimerais faire vérifier la date indiquée dans une lettre de la commune. Je souhaite une explication en français. Est-ce que je peux passer lundi matin à la permanence ? J’apporterai la lettre. Merci.',
    },
  },
  {
    document: {
      id: 'stationnement-resident', titre: 'Vérifier son dossier de stationnement', genre: 'email', de: 'Accueil du stationnement communal', a: 'Jorge Pereira',
      texte: 'Bonjour,\nNous avons reçu votre demande de stationnement et la copie du document du véhicule. Dans la demande, la rue n’est pas indiquée. Merci de confirmer la rue et le numéro où vous habitez. Une réponse vous sera envoyée après vérification du dossier complet.',
      questions: [
        ['Quel document a été reçu ?', 'La copie du document du véhicule', 'Une copie du décompte de salaire', 'Le plan de l’immeuble'],
        ['Quelle information manque ?', 'La rue du domicile', 'La couleur du véhicule', 'Le jour de naissance'],
        ['Quand le service répondra-t-il ?', 'Après avoir vérifié le dossier complet'],
      ],
    },
    ecriture: {
      titre: 'Compléter une demande de stationnement', a: 'Accueil du stationnement communal', objet: 'Adresse de mon domicile', repondre: true,
      consigne: 'Donnez votre adresse fictive au 16, rue du Parc. Précisez que le véhicule indiqué dans le dossier est le bon et demandez si vous devez encore fournir un justificatif.',
      modele: 'Bonjour, mon adresse est rue du Parc 16. Le véhicule indiqué dans mon dossier est bien celui que j’utiliserai. Faut-il encore apporter un justificatif d’adresse ou cette réponse suffit-elle pour compléter la demande ? Merci.',
    },
  },
  {
    document: {
      id: 'deux-files', titre: 'Prendre un ticket au bon guichet', genre: 'panneau',
      texte: 'Sans rendez-vous, choisissez un ticket bleu pour un renseignement et un ticket blanc pour retirer un document déjà prêt. Si vous avez rendez-vous, présentez la confirmation directement à l’accueil. Attendez l’appel de votre numéro dans la rangée de sièges près de la fenêtre.',
      questions: [
        ['Quel ticket sert à un renseignement sans rendez-vous ?', 'Le ticket bleu', 'Le ticket blanc', 'Aucun ticket'],
        ['Quel signal permet de savoir quand avancer ?', 'L’appel de son numéro', 'La fermeture de la porte', 'L’arrivée d’une autre personne'],
        ['Où attend-on ?', 'Dans la rangée de sièges près de la fenêtre'],
      ],
    },
    ecriture: {
      titre: 'Expliquer à un proche comment s’orienter à l’accueil', a: 'Nour', objet: 'Ton rendez-vous à la commune',
      consigne: 'Votre proche vous demande s’il doit prendre un ticket pour un rendez-vous déjà fixé. Indiquez où présenter sa confirmation, où attendre et à qui poser une question si son heure est passée.',
      modele: 'Salut Nour, présente ta confirmation au bureau d’accueil quand tu arrives. Demande ensuite où tu peux attendre. Si ton heure de rendez-vous est passée et que personne ne vient, retourne à l’accueil pour vérifier.',
    },
  },
  {
    document: {
      id: 'photo-rendez-vous', titre: 'Vérifier une pièce avant le rendez-vous', genre: 'email', de: 'Guichet documentaire', a: 'Eva Almeida',
      texte: 'Bonjour,\nSur votre convocation, l’équipe a noté qu’une photo était demandée pour le dossier. Relisez la fiche jointe avant le rendez-vous. Si vous avez un doute sur la photo, vous pouvez montrer votre exemple à l’accueil mardi de 9 h à 11 h. Le dossier final est contrôlé au rendez-vous.',
      questions: [
        ['Quel document faut-il relire avant de venir ?', 'La fiche jointe', 'Le règlement de la salle', 'Le plan du quartier'],
        ['Quand peut-on passer pour montrer une photo avant le rendez-vous ?', 'Mardi de 9 h à 11 h', 'Lundi après 11 h', 'Mercredi de 9 h à 11 h'],
        ['Quand le dossier final est-il contrôlé ?', 'Au rendez-vous'],
      ],
    },
    ecriture: {
      titre: 'Vérifier quand présenter la photo de son dossier', a: 'Guichet documentaire', objet: 'Photo pour ma convocation',
      consigne: 'Vous avez lu la fiche, mais vous ne pouvez pas passer mardi matin. Demandez si une autre personne peut montrer l’exemple ou si vous pouvez venir un autre jour.',
      modele: 'Bonjour, j’ai lu la fiche jointe à la convocation. Je ne peux pas montrer la photo mardi matin. Est-ce qu’un proche peut vous montrer mon exemple à ma place ? Sinon, à quel autre moment l’accueil est-il ouvert ?',
    },
  },
  {
    document: {
      id: 'courrier-a-retirer', titre: 'Un courrier à retirer à l’accueil', genre: 'whatsapp', de: 'Lina',
      texte: 'Salut, ton avis indique que le courrier est à l’accueil jusqu’à vendredi à 16 h. Le numéro de retrait est R24. Comme tu rentres samedi, appelle-les avant vendredi pour savoir comment faire si quelqu’un vient à ta place. Garde l’avis sous la main.',
      questions: [
        ['Jusqu’à quelle heure le courrier reste-t-il à l’accueil le vendredi ?', '16 h', '17 h', '14 h'],
        ['Quel est le numéro de retrait ?', 'R24', 'R42', 'R14'],
        ['Que faut-il garder pour l’appel ?', 'L’avis de retrait'],
      ],
    },
    ecriture: {
      titre: 'Vérifier comment faire retirer un courrier par un proche', a: 'Accueil de la commune', objet: 'Courrier R24',
      consigne: 'Le courrier R24 doit être retiré vendredi et vous rentrez samedi. Expliquez la situation, demandez si un proche peut venir et quelles pièces il devra apporter.',
      modele: 'Bonjour, je vous contacte pour le courrier R24, à retirer vendredi à 16 h au plus tard. Je ne rentre que samedi. Est-ce qu’un proche peut venir à ma place ? Quels documents devrait-il présenter ? Merci.',
    },
  },
]

export function communeDocuments(theme: string) {
  return societeBankDocuments('commune', theme, situations)
}
