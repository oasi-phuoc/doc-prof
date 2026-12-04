import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'observer-trajet-ecole', titre: 'Repérer une difficulté sur le trajet de l’école', genre: 'affiche',
      texte: 'Mercredi à 16 h, les parents, les élèves et les habitants peuvent parcourir le chemin de l’école avec une personne du service des rues. Choisissez un seul point à signaler. Notez son emplacement, l’heure où la difficulté apparaît et ce qui gêne le passage. Rendez-vous au portail vert, côté rue des Lilas.',
      questions: [['À qui s’adresse la marche ?', 'Aux parents, aux élèves et aux habitants', 'Aux seuls élèves', 'Aux personnes qui travaillent à la mairie'],
        ['Combien de points chaque personne doit-elle préparer ?', 'Un', 'Deux', 'Tous les points du parcours'],
        ['Où commence le parcours ?', 'Au portail vert du côté de la rue des Lilas.']],
    },
    ecriture: {
      titre: 'Signaler un point difficile avec des observations précises', a: 'Service des rues', objet: 'Observation près du passage piéton',
      consigne: 'Une haie gêne la visibilité près du passage de la rue des Lilas. Vous l’avez remarqué à l’heure de sortie de l’école. Décrivez l’endroit et le problème, puis proposez une manière de vérifier la situation.',
      modele: 'Bonjour, près du passage piéton de la rue des Lilas, la haie cache une partie du trottoir. Je l’ai remarqué mercredi vers 16 h, quand les élèves sortaient. Pourriez-vous observer ce passage à la même heure ? On pourrait alors vérifier où une taille de la haie serait utile.',
    },
  },
  {
    document: {
      id: 'entrer-reunion', titre: 'Un accès de plain-pied pour la réunion', genre: 'panneau',
      texte: 'La réunion se tient au rez-de-chaussée de la maison de quartier. La porte côté jardin permet d’entrer sans marche. La porte principale a trois marches. Un espace reste libre au premier rang pour les personnes qui en ont besoin. Signalez une autre demande d’accès à l’équipe avant la séance.',
      questions: [['Par quelle entrée peut-on arriver sans marche ?', 'La porte côté jardin', 'La porte principale', 'La porte de l’étage'],
        ['Où se trouve l’espace réservé ?', 'Au premier rang', 'Derrière l’estrade', 'Dans le jardin'],
        ['Quand faut-il signaler une autre demande d’accès ?', 'Avant la séance.']],
    },
    ecriture: {
      titre: 'Demander à préparer un accès avant la réunion', a: 'Équipe de la séance', objet: 'Accès à la maison de quartier',
      consigne: 'Vous vous déplacez en fauteuil et vous arrivez accompagné. Demandez comment reconnaître la porte côté jardin, puis vérifiez que vous pourrez vous installer à côté de votre accompagnante.',
      modele: 'Bonjour, j’assisterai à la réunion avec une accompagnante et je me déplace en fauteuil. Pourriez-vous m’expliquer comment repérer la porte côté jardin depuis la rue ? J’aimerais aussi savoir si une chaise pourra être installée à côté de mon emplacement au premier rang.',
    },
  },
  {
    document: {
      id: 'candidats-comite', titre: 'Choisir deux représentants au comité', genre: 'email', de: 'Secrétariat de l’association', a: 'Membres de l’association',
      texte: 'À l’assemblée du 8 mai, deux sièges du comité seront renouvelés. Les membres choisiront deux personnes parmi les candidatures annoncées. Les personnes candidates présenteront brièvement leurs motivations avant le vote. La question du budget sera traitée après l’élection, sous un point séparé de l’ordre du jour.',
      questions: [['Que choisissent les membres lors de l’élection ?', 'Deux personnes pour le comité', 'Deux dépenses du budget', 'Deux dates d’assemblée'],
        ['Que font les personnes candidates avant le vote ?', 'Elles présentent leurs motivations', 'Elles annoncent les résultats', 'Elles distribuent le budget'],
        ['Quand la question du budget est-elle traitée ?', 'Après l’élection.']],
    },
    ecriture: {
      titre: 'Expliquer l’ordre du jour à un nouveau membre', a: 'Youssef', objet: 'Élection du comité et budget',
      consigne: 'Un membre pense que voter sur le budget sert à élire le comité. Expliquez les deux décisions, dites où entendre les candidatures et proposez une heure de rendez-vous avant l’assemblée.',
      modele: 'Bonjour Youssef, lors de l’élection nous choisirons deux personnes pour le comité. Les candidatures seront présentées avant ce vote. Le budget sera discuté ensuite, dans un autre point. On peut se retrouver dix minutes avant l’assemblée si tu veux regarder l’ordre du jour ensemble.',
    },
  },
  {
    document: {
      id: 'lire-objet-votation', titre: 'Repérer la question d’une votation fictive', genre: 'panneau',
      texte: 'Exercice de classe. La question mise au vote concerne le crédit pour transformer le préau en espace couvert. Le dossier comporte une description des travaux, des arguments en faveur du crédit et des arguments qui s’y opposent. La liste des candidates à l’élection du comité se trouve sur une autre feuille.',
      questions: [['Sur quoi porte la votation fictive ?', 'Sur un crédit pour transformer le préau', 'Sur le choix des membres du comité', 'Sur la date de la prochaine réunion'],
        ['Quels arguments figurent dans le dossier ?', 'Des arguments pour et contre le crédit', 'Seulement des arguments favorables', 'Les motivations des candidates'],
        ['Où trouve-t-on les noms des candidates ?', 'Sur une autre feuille.']],
    },
    ecriture: {
      titre: 'Résumer la question d’une votation de classe', a: 'Journal de la classe', objet: 'L’objet soumis au vote',
      consigne: 'Formulez la question du vote sur le préau en une phrase. Présentez deux arguments possibles, l’un sur l’usage par temps de pluie et l’autre sur le coût, sans prendre position.',
      modele: 'La question est de savoir s’il faut accepter un crédit pour couvrir le préau. Une partie de la classe souhaite pouvoir jouer dehors même quand il pleut. D’autres élèves demandent de comparer le coût des travaux avec celui d’aménagements plus simples. Le dossier présente ces deux arguments.',
    },
  },
  {
    document: {
      id: 'materiel-manquant', titre: 'Demander à qui signaler un matériel incomplet', genre: 'email', de: 'Bureau communal', a: 'Nour Laurent',
      texte: 'Si une pièce manque dans le matériel reçu pour le scrutin, indiquez au bureau communal de quel scrutin il s’agit et quelle pièce vous ne trouvez pas. Précisez aussi si l’enveloppe est arrivée ouverte. Le bureau vérifiera la procédure applicable et vous dira comment poursuivre. Gardez les éléments reçus jusqu’à sa réponse.',
      questions: [['Quel service contacter si une pièce manque ?', 'Le bureau communal', 'La bibliothèque', 'Le bureau de l’association'],
        ['Quelle information donner sur l’enveloppe ?', 'Si elle était ouverte à l’arrivée', 'Le nom du fabricant', 'La couleur exacte du papier'],
        ['Que faut-il faire des autres éléments reçus ?', 'Les garder jusqu’à la réponse du bureau.']],
    },
    ecriture: {
      titre: 'Remplir un avis de matériel de vote incomplet',
      consigne: 'Nour Laurent a reçu mardi une enveloppe fermée pour le scrutin communal du 12 juin. Elle ne trouve pas le bulletin de vote. Elle préfère recevoir une réponse par téléphone. Renseignez son avis.',
      champs: [['Nom', 'Laurent'], ['Scrutin concerné', 'Scrutin communal du 12 juin'], ['Pièce manquante', 'Bulletin de vote'],
        ['État de l’enveloppe', 'Fermée'], ['Canal de réponse souhaité', 'Téléphone']],
    },
  },
  {
    document: {
      id: 'resultats-deux-chiffres', titre: 'Distinguer résultat et participation', genre: 'annonce',
      texte: 'Exemple pédagogique. Pour le projet X, 600 personnes étaient inscrites. Le bureau a compté 300 bulletins valables, dont 170 oui et 130 non. Dans cet exemple, aucun bulletin n’est blanc ni nul. Le taux de participation indique la proportion des inscrits qui ont voté. Le résultat de la question se lit dans les voix pour et contre.',
      questions: [['Combien de voix se prononcent pour le projet ?', '170', '130', '300'],
        ['Quelle part des personnes inscrites a voté dans l’exemple ?', 'La moitié', 'Un tiers', 'Toutes'],
        ['Quels chiffres permettent de lire le résultat de la question ?', 'Les 170 oui et les 130 non.']],
    },
    ecriture: {
      titre: 'Rédiger un bref compte rendu de scrutin', a: 'Journal de la classe', objet: 'Résultat et participation au projet X',
      consigne: 'Rédigez trois phrases sur le scrutin fictif. Donnez le nombre de oui et de non, expliquez quel choix arrive en tête et indiquez la part des personnes inscrites ayant voté.',
      modele: 'Le projet X a reçu 170 oui et 130 non. Les voix favorables sont donc les plus nombreuses parmi les bulletins valables. Au total, 300 personnes sur 600 inscrites ont voté. La participation est de 50 %, soit la moitié des personnes inscrites.',
    },
  },
  {
    document: {
      id: 'deux-demarches-federales', titre: 'Lire les repères sur deux droits politiques', genre: 'panneau',
      texte: 'Au niveau fédéral, une initiative populaire peut proposer de modifier la Constitution. Un référendum facultatif peut permettre de soumettre une loi adoptée au vote. Pour identifier la démarche, repérez d’abord le texte concerné et ce que les personnes demandent. Cet aide-mémoire donne seulement les deux repères de départ.',
      questions: [['Quel texte une initiative populaire fédérale peut-elle proposer de modifier ?', 'La Constitution', 'Un contrat de travail', 'Le règlement d’une association'],
        ['Quelle démarche peut soumettre une loi adoptée au vote ?', 'Un référendum facultatif', 'Une enquête de quartier', 'Une élection'],
        ['Que repérer pour reconnaître la démarche ?', 'Le texte concerné et ce que les personnes demandent.']],
    },
    ecriture: {
      titre: 'Rédiger deux exemples fictifs de droits politiques', a: 'Votre groupe de français', objet: 'Initiative et référendum',
      consigne: 'Inventez deux exemples sans nom de campagne. Dans le premier, un groupe propose une modification de la Constitution fédérale. Dans le second, un groupe veut soumettre une loi au vote. Nommez les démarches.',
      modele: 'Dans le premier exemple, un groupe souhaite ajouter un nouvel article à la Constitution fédérale. Il prépare donc une initiative populaire fédérale. Dans le deuxième, des personnes souhaitent que la population puisse voter sur une loi adoptée. Leur démarche est un référendum facultatif.',
    },
  },
  {
    document: {
      id: 'garder-passage', titre: 'Comparer deux usages d’une petite cour', genre: 'affiche',
      texte: 'Le projet A prévoit des tables pour des ateliers en plein air. Le projet B garde la cour libre pour offrir un passage direct entre la rue et le jardin. Une table et une zone de passage sont dessinées sur chaque plan à la même échelle. Après la visite, vous pouvez indiquer le projet que vous préférez et suggérer une modification.',
      questions: [['Quel projet garde un passage direct au jardin ?', 'Le projet B', 'Le projet A', 'Aucun des deux'],
        ['Quel aménagement distingue le projet A ?', 'Des tables pour des ateliers', 'Un arrêt de bus', 'Une porte automatique'],
        ['Que peut-on ajouter à son choix ?', 'Une suggestion de modification.']],
    },
    ecriture: {
      titre: 'Proposer un compromis entre atelier et passage', a: 'Équipe de consultation', objet: 'Proposition pour la cour',
      consigne: 'Vous soutenez les ateliers mais le passage doit rester praticable. Nommez votre préférence, expliquez votre besoin et proposez où placer les tables pour maintenir l’accès au jardin.',
      modele: 'Bonjour, je préfère le projet A parce que les ateliers rapprochent les habitants. Le passage vers le jardin doit toutefois rester direct. Je suggère de disposer les tables uniquement le long du mur, près de la prise, en gardant une bande centrale libre entre les deux portes.',
    },
  },
  {
    document: {
      id: 'suivre-contributions', titre: 'Relire le relevé des propositions après la séance', genre: 'email', de: 'Équipe du projet', a: 'Participants à la séance',
      texte: 'Le relevé reprend les idées exprimées, classées en trois parties : déplacements, végétation et usages. Plusieurs propositions proches ont été regroupées. Jusqu’à lundi, vous pouvez signaler une erreur de résumé. Le relevé sera ensuite présenté au groupe de projet. Une décision sur les travaux fera l’objet d’un autre document.',
      questions: [['Comment les idées sont-elles classées ?', 'En trois thèmes', 'Par nom de participant', 'Par ordre d’arrivée seulement'],
        ['Que peut-on signaler jusqu’à lundi ?', 'Une erreur de résumé', 'Le résultat définitif', 'L’ouverture du chantier'],
        ['Où sera présentée la décision sur les travaux ?', 'Dans un autre document.']],
    },
    ecriture: {
      titre: 'Demander une correction factuelle dans un compte rendu', a: 'Équipe du projet', objet: 'Précision sur la proposition de circulation', repondre: true,
      consigne: 'Vous aviez proposé un passage à pied dégagé à toute heure. Le résumé dit « passage dégagé le matin ». Citez la formulation actuelle, corrigez-la et remerciez la personne chargée du relevé.',
      modele: 'Bonjour, merci pour le relevé. Dans la partie déplacements, je lis « passage dégagé le matin ». Ma proposition concernait un passage piéton accessible à toute heure. Pourriez-vous corriger cette précision pour que le groupe de projet puisse comparer les horaires d’accès proposés ? Merci pour votre travail.',
    },
  },
  {
    document: {
      id: 'remettre-petition', titre: 'Adresser une demande collective au bon service', genre: 'annonce',
      texte: 'Une pétition présente une demande à une autorité. Dans cet exemple, le collectif souhaite une réponse sur l’entretien d’un chemin. Il prépare un texte bref avec le lieu, les difficultés observées et la demande. Avant de déposer le document, vérifiez quel service le reçoit et comment il communiquera sur la suite.',
      questions: [['Quel est le sujet de la demande collective ?', 'L’entretien d’un chemin', 'L’élection du comité', 'Les heures d’ouverture de la bibliothèque'],
        ['Quels éléments le texte doit-il contenir ?', 'Le lieu, les difficultés et la demande', 'Une liste de travaux imposés et un devis', 'Une réponse et une décision définitive'],
        ['Que vérifier avant de déposer le texte ?', 'Le service destinataire et la manière de recevoir des nouvelles.']],
    },
    ecriture: {
      titre: 'Présenter une demande collective courte', a: 'Service communal des chemins', objet: 'Entretien du chemin des Noyers',
      consigne: 'Après la pluie, deux flaques bloquent le passage entre la rue et le parc. Au nom du collectif, décrivez le problème. Demandez une inspection du chemin et indiquez comment vous souhaitez recevoir une réponse.',
      modele: 'Bonjour, au nom du collectif des Noyers, je vous signale que deux grandes flaques bloquent régulièrement le chemin entre la rue et le parc après la pluie. Pourriez-vous inspecter cette partie et nous dire quelles solutions sont possibles ? Le collectif souhaite recevoir votre réponse par courriel.',
    },
  },
  {
    document: {
      id: 'choisir-creneau-benevole', titre: 'Préparer sa première permanence de bénévolat', genre: 'publicite',
      texte: 'L’équipe accueille les nouveaux bénévoles samedi à la salle des Forges. À 9 h, le groupe d’installation reçoit les tables et range les caisses. À 11 h, le groupe d’accueil explique le programme aux familles. Si vous choisissez l’accueil, prévoyez quinze minutes de préparation avec la responsable.',
      questions: [['Quel groupe explique le programme aux familles ?', 'Le groupe d’accueil', 'Le groupe d’installation', 'Le groupe de rangement du soir'],
        ['Quand commence la préparation pour l’accueil ?', 'À 10 h 45', 'À 11 h', 'À 11 h 15'],
        ['Où se déroule la permanence ?', 'À la salle des Forges.']],
    },
    ecriture: {
      titre: 'Choisir un rôle et proposer un aménagement de créneau', a: 'Équipe des bénévoles', objet: 'Première permanence samedi',
      consigne: 'Vous voulez accueillir les familles, mais vous pouvez arriver à 10 h 50 seulement. Indiquez votre choix et votre expérience, puis demandez si vous pouvez préparer une partie du programme à l’avance.',
      modele: 'Bonjour, je souhaite rejoindre le groupe d’accueil. J’ai déjà orienté des familles lors d’une fête scolaire. Samedi, je peux être là à 10 h 50, cinq minutes après le début de la préparation. Est-il possible de lire et de préparer une partie du programme à la maison ?',
    },
  },
  {
    document: {
      id: 'collecte-equipement', titre: 'Une collecte avec une liste de dons utiles', genre: 'affiche',
      texte: 'Le groupe prépare des kits de randonnée pour les sorties du quartier. Cette semaine, il cherche des gourdes propres et des sacs à dos en bon état. Il a déjà assez de vestes. Apportez vos dons à l’entrée du centre samedi entre 10 h et 12 h. L’équipe vérifie le matériel à la réception.',
      questions: [['De quel objet le groupe a-t-il encore besoin ?', 'De gourdes propres', 'De vestes', 'De billets de train'],
        ['Quand peut-on apporter un don ?', 'Samedi matin entre 10 h et 12 h', 'Samedi après-midi', 'Vendredi soir'],
        ['Que fait l’équipe à la réception ?', 'Elle vérifie l’état du matériel.']],
    },
    ecriture: {
      titre: 'Annoncer des dons compatibles avec la collecte', a: 'Groupe de randonnée', objet: 'Matériel disponible samedi',
      consigne: 'Vous avez deux petites gourdes et un sac de vingt litres. Décrivez leur état, donnez votre heure de passage et demandez si la taille du sac répond aux besoins.',
      modele: 'Bonjour, j’ai deux petites gourdes propres et un sac à dos de vingt litres en bon état. Je peux les apporter samedi vers 11 h. Avant de passer, j’aimerais savoir si cette taille de sac correspond aux besoins du groupe ou s’il vaut mieux apporter seulement les gourdes.',
    },
  },
  {
    document: {
      id: 'transmettre-materiel', titre: 'Relayer des informations après une permanence', genre: 'whatsapp', de: 'Fatou',
      texte: 'La caisse de gants est de retour dans l’armoire numéro 3. Il manque deux paires de petite taille. Le trousseau du local est chez Noé, qui ouvre à 8 h samedi. Merci de noter les manques sur la feuille d’inventaire avant d’aller chercher du matériel. Le groupe suivant lira cette feuille.',
      questions: [['Où se trouvent les gants ?', 'Dans l’armoire numéro 3', 'Chez Noé', 'Dans la cour'],
        ['Qu’est-ce qui manque ?', 'Deux paires de gants de petite taille', 'Deux clés du local', 'La feuille d’inventaire'],
        ['Qui ouvre le local samedi ?', 'Noé.']],
    },
    ecriture: {
      titre: 'Préparer la note de relais pour l’équipe suivante',
      consigne: 'Vous reprenez le service samedi et pouvez apporter deux petites paires de gants à 8 h 30. Le local ouvre à 8 h et le trousseau se trouve chez Noé. Complétez la note sans oublier le numéro d’armoire.',
      champs: [['Matériel à apporter', 'Deux paires de gants de petite taille'], ['Numéro d’armoire', '3'],
        ['Heure d’ouverture', '8 h'], ['Responsable des clés', 'Noé'], ['Heure de livraison', '8 h 30']],
    },
  },
  {
    document: {
      id: 'navette-solidaire', titre: 'Proposer une place dans la navette de quartier', genre: 'annonce',
      texte: 'Pour la fête, un minibus part de l’arrêt des Acacias à 14 h et à 15 h. Les places se réservent auprès de l’association. Si vous avez besoin de voyager avec un déambulateur ou un fauteuil, indiquez-le à la réservation pour faire vérifier l’espace et l’équipement disponibles. Le retour se décide avec l’équipe à l’aller.',
      questions: [['D’où part le minibus ?', 'De l’arrêt des Acacias', 'De la maison de quartier', 'Du parking du marché'],
        ['Pourquoi signaler un équipement de mobilité ?', 'Pour vérifier l’espace et l’équipement du minibus', 'Pour obtenir une carte de membre', 'Pour changer le trajet'],
        ['Quand peut-on convenir du retour ?', 'Avec l’équipe pendant l’aller.']],
    },
    ecriture: {
      titre: 'Réserver une place avec un déambulateur', a: 'Équipe de la navette', objet: 'Place pour la fête et retour',
      consigne: 'Demandez une place au départ de 15 h. Précisez que votre déambulateur se plie, demandez si vous pouvez le prendre et expliquez à quelle heure vous devez être de retour.',
      modele: 'Bonjour, je voudrais réserver une place dans la navette de 15 h au départ des Acacias. Je me déplace avec un déambulateur pliant. Pourriez-vous vérifier s’il pourra être transporté avec moi ? Je dois être de retour avant 18 h et j’aimerais savoir si un trajet est prévu.',
    },
  },
  {
    document: {
      id: 'budget-participatif', titre: 'Déposer une idée pour un budget de quartier', genre: 'affiche',
      texte: 'Pour le budget participatif fictif, les propositions doivent être réalisables sur un espace ouvert au public et respecter une enveloppe de 2 000 CHF. Indiquez à qui l’idée serait utile et donnez une estimation du coût. L’équipe vérifie d’abord la faisabilité. Les propositions retenues seront ensuite présentées à une rencontre.',
      questions: [['Quel espace le projet doit-il concerner ?', 'Un espace ouvert au public', 'Un logement privé', 'Un local réservé au comité'],
        ['Que fait l’équipe avant la rencontre ?', 'Elle vérifie la faisabilité', 'Elle commence les travaux', 'Elle verse la totalité du budget'],
        ['Quelle estimation faut-il donner ?', 'Le coût de la proposition, dans la limite de 2 000 CHF.']],
    },
    ecriture: {
      titre: 'Soumettre un projet en précisant le public et le coût', a: 'Groupe du budget participatif', objet: 'Table de jeux au parc',
      consigne: 'Proposez une table de jeux dans le parc, estimez son coût à 1 600 CHF, nommez les personnes qui pourraient l’utiliser et expliquez pourquoi l’emplacement est adapté.',
      modele: 'Bonjour, je propose une table de jeux près de l’allée du parc. Le coût estimé est de 1 600 francs. Les ados, les familles et les aînés pourraient s’y retrouver pour jouer. L’emplacement laisse l’allée dégagée et profite de l’ombre en fin de journée.',
    },
  },
  {
    document: {
      id: 'cotisation-ou-don', titre: 'Distinguer cotisation et don dans une association', genre: 'panneau',
      texte: 'La cotisation annuelle sert à renouveler l’adhésion à l’association des ateliers. Le don est facultatif et peut aider à renouveler le matériel. Vous pouvez verser uniquement la cotisation. Pour toute question sur un montant inscrit dans votre suivi, indiquez s’il s’agit d’une cotisation ou d’un don.',
      questions: [['À quoi sert la cotisation dans cette association ?', 'À renouveler l’adhésion', 'À réserver un banc public', 'À payer une amende'],
        ['Quel versement est facultatif ?', 'Le don', 'La cotisation pour renouveler son adhésion', 'Le prix d’entrée à la piscine'],
        ['Que préciser si un montant vous pose question ?', 'S’il s’agit d’une cotisation ou d’un don.']],
    },
    ecriture: {
      titre: 'Vérifier à quoi correspond un versement', a: 'Trésorière de l’association', objet: 'Vérification du versement du 4 mai',
      consigne: 'Vous avez envoyé votre cotisation le 4 mai, mais le suivi la classe comme don. Expliquez votre intention, donnez les informations utiles et demandez une confirmation lorsque le suivi sera corrigé.',
      modele: 'Bonjour, mon versement du 4 mai correspond à ma cotisation pour cette année. Dans le suivi, je le vois dans la colonne des dons. Pourriez-vous vérifier l’affectation du paiement et me confirmer que mon adhésion est bien renouvelée ? Je peux vous transmettre la référence du versement.',
    },
  },
  {
    document: {
      id: 'accueil-enfants', titre: 'Faciliter la présence des parents à une séance', genre: 'email', de: 'Maison des habitants', a: 'Public inscrit',
      texte: 'Pendant la discussion, une activité pour les enfants est proposée dans la salle d’à côté. Elle est accessible aux enfants de cinq à dix ans dans la limite des places annoncées. Pour réserver une place, envoyez l’âge et le prénom de l’enfant avant mercredi midi. Un parent doit rester dans le bâtiment.',
      questions: [['Où a lieu l’activité pour les enfants ?', 'Dans la salle d’à côté', 'Dans un autre quartier', 'Sur la place du marché'],
        ['Jusqu’à quand peut-on réserver ?', 'Mercredi midi', 'Jeudi soir', 'Vendredi matin'],
        ['Où doit rester un parent pendant l’activité ?', 'Dans le bâtiment.']],
    },
    ecriture: {
      titre: 'Réserver un accueil pour assister à la séance', a: 'Maison des habitants', objet: 'Place pour l’activité des enfants', repondre: true,
      consigne: 'Vous voulez venir à la séance avec Mila, sept ans. Réservez une place, confirmez que vous resterez dans le bâtiment et demandez où retrouver Mila si la discussion finit plus tôt.',
      modele: 'Bonjour, je souhaite participer à la discussion et réserver une place à l’activité pour Mila, qui a sept ans. Je resterai dans le bâtiment pendant toute sa présence. Si la séance des adultes se termine plus tôt, pourriez-vous m’indiquer à quelle porte je dois venir chercher Mila ?',
    },
  },
  {
    document: {
      id: 'participer-autre-langue', titre: 'Participer avec un document en français facile', genre: 'annonce',
      texte: 'Le résumé du projet est disponible dans une version en français facile. Une personne peut aussi vous aider à préparer une question avant la séance. Le groupe de préparation se retrouve trente minutes avant la réunion. Vous pourrez lire votre question ou demander à cette personne de la lire avec votre accord.',
      questions: [['Quelle version du résumé est proposée ?', 'Une version en français facile', 'Une version réservée aux enfants', 'Un texte en latin'],
        ['Quand se réunit le groupe de préparation ?', 'Trente minutes avant la réunion', 'Après la réunion', 'Le lendemain matin'],
        ['À quelle condition une autre personne peut-elle lire votre question ?', 'Avec votre accord.']],
    },
    ecriture: {
      titre: 'Demander de l’aide pour formuler un avis', a: 'Équipe de préparation', objet: 'Résumé et préparation d’une question',
      consigne: 'Écrivez pour demander le résumé en français facile. Dites à quelle heure vous pouvez venir et expliquez que vous voulez poser vous-même la question préparée.',
      modele: 'Bonjour, je voudrais recevoir le résumé en français facile avant la séance. Je peux venir trente minutes plus tôt pour préparer une question sur le passage vers le parc. J’aimerais vérifier avec vous sa formulation, puis la lire moi-même pendant la réunion. Merci pour cette possibilité.',
    },
  },
  {
    document: {
      id: 'photos-activite', titre: 'Choisir ce qui peut être photographié', genre: 'panneau',
      texte: 'L’équipe souhaite montrer le résultat de l’atelier sur le site de l’association. Elle prendra des photos des objets fabriqués. Avant de photographier une personne reconnaissable, un membre de l’équipe lui demandera son accord. Vous pouvez participer et demander à rester hors des photos.',
      questions: [['Qu’est-ce que l’équipe veut montrer d’abord ?', 'Les objets fabriqués', 'Les cartes des participants', 'Les formulaires remplis'],
        ['Quand demander un accord ?', 'Avant de photographier une personne reconnaissable', 'Après avoir publié la photo', 'Uniquement si la photo est floue'],
        ['Que peut-on demander tout en participant ?', 'De rester hors des photos.']],
    },
    ecriture: {
      titre: 'Indiquer ses préférences sur les photos de l’atelier', a: 'Équipe de l’atelier', objet: 'Photos des objets et des participants',
      consigne: 'Vous acceptez les photos de l’objet que vous avez fabriqué. Vous ne voulez pas être reconnaissable sur le site. Dites-le clairement et proposez une façon de photographier l’objet.',
      modele: 'Bonjour, vous pouvez prendre en photo l’objet que j’ai fabriqué. Je préfère que mon visage n’apparaisse pas sur le site de l’association. Vous pouvez poser l’objet seul sur la table après l’atelier. Si une photo d’ensemble est prévue, merci de me prévenir pour que je puisse me placer hors du cadre.',
    },
  },
  {
    document: {
      id: 'ordre-de-parole', titre: 'Partager le temps de parole en discussion', genre: 'affiche',
      texte: 'Chaque personne peut demander la parole. Dans le premier tour, chacun dispose d’une minute pour présenter son idée. Dans le second, les questions portent sur les propositions entendues. Les personnes qui n’ont pas encore parlé passent en premier. Une personne de l’équipe note les propositions sans ajouter de jugement.',
      questions: [['Combien de temps dure une première prise de parole ?', 'Une minute', 'Deux minutes', 'Cinq minutes'],
        ['À quoi sert le second tour ?', 'À poser des questions sur les propositions', 'À lire les résultats d’une élection', 'À choisir les personnes admises'],
        ['Qui parle en priorité au second tour ?', 'Les personnes qui n’ont pas encore parlé.']],
    },
    ecriture: {
      titre: 'Rédiger une règle d’animation à l’intention du groupe', a: 'Participants au groupe de travail', objet: 'Proposition de déroulement',
      consigne: 'Proposez deux tours de parole avec un usage différent pour chacun. Expliquez comment donner de la place aux personnes encore silencieuses et comment conserver la trace des idées.',
      modele: 'Je propose un premier tour rapide pour que chacun présente une idée. Le second tour sert à poser des questions sur ce que nous avons entendu. Donnons la priorité aux personnes qui n’ont pas encore parlé. Une personne du groupe notera chaque idée en une phrase avant la fin.',
    },
  },
]

export function participerDocuments(theme: string) {
  return societeBankDocuments('participer', theme, situations, 'A2-B1')
}
