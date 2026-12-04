import { societeB1Oral, type SocieteB1Dialogue, type SocieteB1Entretien } from './bank-oral-b1'

const dialogues: readonly SocieteB1Dialogue[] = [
  {
    id: 'situer-troncon-ferme', titre: 'Vérifier quel service peut confirmer le passage piéton',
    image: '/lib/images/societe/po/b1/pouvoirs-plan-travaux.webp',
    situation: 'Vous êtes devant un chantier près d’un pont. Montrez sur le plan la portion qui vous intéresse, demandez si elle relève de la commune ou du canton et vérifiez où passer avec une canne pendant les travaux.',
    echanges: [
      ['Pour quel endroit cherchez-vous un passage ?', 'Je viens de la place et je dois traverser le pont. Sur le plan, mon trajet commence devant le numéro 14. Est-ce que ce bout relève de votre service ?'],
      ['La commune traite le côté de la place. Après le pont, demandez au service des routes du canton.', 'Pour aller jusqu’au pont avec ma canne, le passage provisoire que vous indiquez est-il continu ?'],
      ['Oui, mais le canton doit confirmer la suite du trajet.', 'Merci. Je vais indiquer que je parle du tronçon après le pont et demander en quoi consiste l’accès provisoire.'],
    ],
  },
  {
    id: 'clarifier-deux-chambres', titre: 'Se repérer entre les deux chambres en visitant le Parlement',
    image: '/lib/images/societe/po/b1/pouvoirs-visite-parlement.webp',
    situation: 'Dans la tribune des visiteurs, demandez comment reconnaître la chambre que vous voyez sur le plan. Reformulez la différence entre les deux chambres et demandez quand la visite passe de l’une à l’autre.',
    echanges: [
      ['Notre groupe commence dans cette tribune. Quel nom voyez-vous sur le plan ?', 'Je vois Conseil national. C’est la chambre qui représente le peuple, c’est bien ça ?'],
      ['Oui. Le Conseil des États représente les cantons.', 'Je comprends : les deux chambres forment l’Assemblée fédérale et elles ne représentent pas la même chose. Quand allons-nous voir la seconde salle ?'],
      ['Après la présentation du fonctionnement des débats.', 'Très bien. Je peux suivre le parcours jusqu’à la seconde tribune sur le plan ?'],
    ],
  },
  {
    id: 'demander-acces-greffe', titre: 'Faire préciser le trajet jusqu’à sa salle au tribunal',
    image: '/lib/images/societe/po/b1/pouvoirs-accueil-greffe.webp',
    situation: 'À l’accueil du tribunal, indiquez le service et la salle qui figurent sur la convocation. Demandez un trajet sans marches et vérifiez à qui poser une question sur l’heure de passage.',
    echanges: [
      ['Bonjour, quelle salle est indiquée sur votre convocation ?', 'La salle quatre, avec la mention Greffe Nord. Je voudrais éviter les marches : est-ce que le couloir de droite y mène ?'],
      ['Oui. Vous pourrez demander la salle au greffe au bout du couloir.', 'Merci. À qui puis-je demander si l’heure de passage a changé ? La convocation indique onze heures.'],
      ['Le greffe peut vérifier l’horaire si vous donnez la référence.', 'D’accord. Je garderai la convocation à portée de main pour lire le numéro au guichet.'],
    ],
  },
  {
    id: 'comparer-deux-services-canton', titre: 'Faire confirmer l’autorité qui publie la règle scolaire',
    image: '/lib/images/societe/po/b1/pouvoirs-demande-canton.webp',
    situation: 'Au guichet d’information cantonal, montrez une note de l’école et une page qui présente une règle applicable dans tout le canton. Demandez quelle institution publie la règle et comment vérifier sa version.',
    echanges: [
      ['Qu’est-ce qui vous pose question dans ces deux feuilles ?', 'La première indique l’horaire propre à mon école. La seconde parle des règles de passage entre deux degrés. Quel service a publié ces règles ?'],
      ['Les règles sont publiées par le service cantonal de l’enseignement.', 'Pouvez-vous me montrer où lire la date de la version en vigueur ? Ma copie ne porte pas de date visible.'],
      ['Elle apparaît dans la rubrique officielle du service.', 'Merci. Je garderai le lien de la règle du canton et je demanderai séparément les horaires à l’école.'],
    ],
  },
  {
    id: 'comparer-deux-dates', titre: 'Comparer la date d’un avis et celle d’une règle',
    image: '/lib/images/societe/po/b1/pouvoirs-lire-avis.webp',
    situation: 'À la bibliothèque, vous comparez un avis de la commune et le texte de la règle qu’il cite. Demandez quel repère temporel vérifier avant de conclure que la règle s’applique déjà.',
    echanges: [
      ['Quelles dates voyez-vous sur votre avis ?', 'L’avis a été publié lundi. Il parle d’un règlement que j’ai retrouvé, mais la date notée dans le texte est le mois prochain.'],
      ['Quel rôle la notice donne-t-elle à cette date ?', 'Elle indique l’entrée en vigueur. Je pense donc que l’annonce parle d’une règle qui s’appliquera plus tard.'],
      ['Quel document faut-il lire pour connaître la règle actuelle ?', 'Je chercherai la version qui est en vigueur aujourd’hui et je vérifierai le territoire couvert.'],
    ],
  },
  {
    id: 'repartir-demarches-garde', titre: 'Répartir deux demandes quand les bureaux ferment à des heures différentes',
    image: '/lib/images/grammaire/communication/f3-08-deux-collegues-parlent-dun-agenda-au-bureau.webp',
    situation: 'Vous préparez avec une collègue deux appels, l’un sur les horaires de garde communale, l’autre sur une règle scolaire cantonale. Répartissez les démarches, confirmez les bons contacts et convenez d’une façon de mettre les réponses en commun.',
    echanges: [
      ['Je peux appeler un service le matin. Lequel est prioritaire ?', 'Le bureau communal ferme à midi. Pourrais-tu lui demander les heures de la garde locale ? Je peux appeler le service cantonal pour la question scolaire.'],
      ['Comment être sûre de poser la bonne question ?', 'Indique que tu cherches l’heure d’ouverture de la garde. Je préciserai de mon côté qu’il s’agit d’une règle de tout le canton.'],
      ['Je t’enverrai mon résumé à midi.', 'Très bien. Ajoutons le nom du service et la date à chaque réponse pour les distinguer.'],
    ],
  },
  {
    id: 'transmettre-au-bon-guichet', titre: 'Faire orienter un dossier dont le service a changé',
    image: '/lib/images/grammaire/communication/i4-01-une-femme-remet-un-dossier-au-secretariat.webp',
    situation: 'Vous venez déposer une demande à l’accueil communal. Le formulaire mentionne un service cantonal. Demandez au guichet s’il peut la recevoir, vérifiez le contact indiqué et évitez d’envoyer deux versions sans nécessité.',
    echanges: [
      ['Bonjour, pour quel service est ce formulaire ?', 'Il concerne une règle de rentrée scolaire. La première page mentionne le service cantonal. Est-ce que votre accueil peut enregistrer la demande ?'],
      ['Pour ce dossier, il faut le transmettre au service du canton.', 'Merci. Pouvez-vous me donner le lien correspondant et me dire si le formulaire actuel est encore valable ?'],
      ['Il y a une version datée sur la page du service.', 'D’accord, je vérifierai la date de version avant de l’envoyer et je garderai une seule copie pour le suivi.'],
    ],
  },
  {
    id: 'reperer-batiments-officiels', titre: 'Expliquer la fonction de deux bâtiments pendant une visite',
    image: '/lib/images/tcf/co/scenes/delf-actif/scenario-a2-remercier-guide-ville.png',
    situation: 'Pendant une visite de la vieille ville, vous voulez distinguer l’hôtel de ville du bâtiment cantonal présenté par la guide. Demandez quel service se trouve dans chaque lieu et proposez une façon de noter ce repère sur le plan.',
    echanges: [
      ['Quelle partie du parcours voulez-vous revoir ?', 'Je confonds les deux bâtiments. L’hôtel de ville accueille bien un service communal, tandis que le second abrite un service du canton ?'],
      ['Oui, ce sont deux institutions de niveaux différents.', 'Je vais noter « commune » pour l’hôtel de ville. Quel nom écrire pour le service cantonal afin de le retrouver plus tard ?'],
      ['Je peux vous l’indiquer sur la page suivante du livret.', 'Merci. Je noterai aussi l’adresse, car les deux entrées se ressemblent sur le plan.'],
    ],
  },
  {
    id: 'distinguer-garde-et-classe', titre: 'Trouver le contact pour annuler une place de garde',
    situation: 'Votre enfant ne viendra pas à l’accueil du matin mais suivra la classe. Expliquez la différence entre la garde communale et la classe à une personne de l’accueil. Vérifiez à qui signaler le changement pour cet exemple.',
    echanges: [
      ['Votre enfant sera absent de l’école demain ?', 'Non. Il arrivera à l’école à l’heure habituelle. Je dois seulement prévenir que je n’utiliserai pas l’accueil communal avant la classe.'],
      ['Pour la garde du matin, vous pouvez appeler le bureau communal.', 'Merci. Puis-je lui signaler ce changement sans modifier l’inscription scolaire ?'],
      ['Oui, le changement concerne le service de garde dans ce dossier.', 'D’accord. J’indiquerai l’heure et le site de garde pour éviter la confusion.'],
    ],
  },
  {
    id: 'service-partage-carte', titre: 'Comprendre qui gère un service partagé et qui remet sa carte',
    situation: 'Vous venez d’une commune qui partage une déchèterie avec une commune voisine. Demandez où retirer la carte et auprès de qui vérifier un changement d’horaires annoncé.',
    echanges: [
      ['Quel renseignement vous manque pour votre première visite ?', 'J’ai trouvé l’adresse de la déchèterie au Coteau, mais j’habite aux Rives. Dois-je retirer la carte au lieu où je dépose mes déchets ?'],
      ['Dans cet exemple, c’est votre commune de domicile qui délivre la carte.', 'D’accord. Pour une fermeture exceptionnelle du site, est-ce que je regarde le site du service commun ?'],
      ['Oui, il publie les horaires des deux communes.', 'Je sépare donc la carte, demandée aux Rives, des heures d’ouverture, vérifiées auprès du service commun.'],
    ],
  },
  {
    id: 'suivre-ouverture-jardin', titre: 'Demander à qui s’adresser pour les horaires d’un futur jardin',
    situation: 'Une annonce confirme le principe d’un jardin mais omet les dates. Demandez quel service prépare l’aménagement et à quel moment une date d’ouverture sera annoncée.',
    echanges: [
      ['Quelle information cherchez-vous dans cet avis ?', 'Je vois que le principe du jardin a été approuvé. Est-ce que le service des espaces verts prépare déjà le plan détaillé ?'],
      ['Oui. L’ouverture sera annoncée séparément après cette étape.', 'Je comprends. Pourra-t-on lire les horaires et la date d’ouverture dans le même nouvel avis ?'],
      ['C’est ce qui est prévu pour le projet.', 'Merci. Je transmettrai au groupe ce qui est confirmé et le lien où consulter les prochaines informations.'],
    ],
  },
  {
    id: 'retrouver-suite-seance', titre: 'Passer de l’ordre du jour à la décision publiée',
    situation: 'Vous avez assisté à la première partie d’une séance. Vous voulez savoir si un point inscrit a été discuté et quelle décision a été prise. Demandez à quel moment rechercher ces informations et dans quels documents.',
    echanges: [
      ['Vous avez déjà l’ordre du jour de la séance ?', 'Oui, le projet figure au point six. Je suis parti avant ce point. Est-ce que le compte rendu indiquera s’il a été traité ?'],
      ['Oui, le compte rendu sera publié après la séance.', 'Si je veux retrouver le texte de la décision, quelle référence dois-je noter ?'],
      ['La référence de l’objet est indiquée avec la décision.', 'Merci. Je vérifierai que la référence et la date appartiennent bien à cette séance.'],
    ],
  },
  {
    id: 'classer-sources-civiques', titre: 'Aider une classe à étiqueter ses sources officielles',
    situation: 'Votre groupe a mélangé un communiqué du gouvernement, un document parlementaire et un jugement. À partir des titres, proposez des étiquettes qui indiquent l’autorité et la tâche correspondante.',
    echanges: [
      ['Comment ranger ce communiqué sur les étapes de mise en œuvre ?', 'Je le classe sous Conseil fédéral, car il parle du travail du gouvernement. Le document parlementaire correspond au débat sur le texte.'],
      ['Et cette décision qui porte le nom d’un tribunal ?', 'Cette pièce concerne une affaire jugée. Je note aussi le nom du tribunal pour ne pas confondre une décision judiciaire et un texte de loi.'],
      ['Le niveau est-il forcément le même pour toutes les pièces ?', 'Il faut le vérifier sur chaque document. Je noterai séparément le niveau indiqué et la fonction dont il est question.'],
    ],
  },
  {
    id: 'confirmer-version-linguistique', titre: 'Trouver la version française d’un document fédéral',
    situation: 'Vous lisez un document fédéral en allemand et souhaitez retrouver la version française correspondant à la même édition. Donnez la référence, indiquez la date et demandez comment retrouver le texte intégral.',
    echanges: [
      ['Quel document cherchez-vous dans l’autre langue ?', 'J’ai trouvé la version allemande, datée du 3 juin. J’aimerais vérifier si le texte français que j’ai trouvé porte bien la même référence.'],
      ['Regardons le numéro avant de comparer le contenu.', 'Les numéros sont identiques, mais ma page en français est un résumé. Où est le texte intégral ?'],
      ['Le lien se trouve en bas de la fiche.', 'Je vais ouvrir le texte, vérifier la date et comparer les deux titres pour être sûr.'],
    ],
  },
  {
    id: 'separer-parvis-et-quai', titre: 'Préciser deux interlocuteurs dans un projet de gare',
    situation: 'Votre association a deux questions, l’une sur le parvis en chantier et l’autre sur le dernier train. Identifiez l’organisme utile pour chaque demande et précisez les informations à communiquer.',
    echanges: [
      ['Pourquoi ne pas envoyer les deux questions avec un seul formulaire ?', 'L’avis du chantier renvoie à la commune pour le parvis. Pour le train, nous devons vérifier l’horaire auprès de l’exploitant.'],
      ['Qu’allons-nous préciser à la commune ?', 'Le côté du parvis et l’accès devant la rampe. Pour le train, nous noterons la direction et la date du trajet.'],
      ['Comment garder un suivi clair ?', 'Écrivons deux messages avec des objets différents et classons les réponses sous les deux noms de service.'],
    ],
  },
]

const entretiens: readonly SocieteB1Entretien[] = [
  {
    id: 'illustrer-trois-niveaux', titre: 'Donner un exemple pour chacun des trois niveaux',
    consigne: 'Présentez les trois niveaux politiques en Suisse. Donnez un exemple au niveau local, un exemple à l’échelle du canton et un exemple qui concerne l’ensemble du pays.',
    questions: [
      ['Quels exemples donneriez-vous pour la commune et le canton ?', 'Dans cette fiche, la commune renseigne sur un chantier local et le canton publie une règle qui concerne ses écoles.'],
      ['Quel exemple peut situer le niveau fédéral ?', 'L’adoption d’une loi fédérale par le Parlement relève de la Confédération. Elle concerne donc le niveau fédéral.'],
    ],
  },
  {
    id: 'expliquer-fonction-legislative', titre: 'Décrire la fonction législative avec un exemple',
    consigne: 'Expliquez ce que signifie légiférer à partir d’un projet fédéral fictif. Distinguez l’examen du texte, son adoption et les étapes qui suivent.',
    questions: [
      ['Quel rôle jouent les chambres dans l’exemple ?', 'Le Conseil national et le Conseil des États examinent le projet dans le cadre du travail législatif. Le Parlement fédéral adopte les lois fédérales.'],
      ['Quelle est la différence avec l’exécution ?', 'Mettre en œuvre une loi, c’est organiser son application. Le gouvernement et l’administration ont un rôle dans cette mise en œuvre.'],
    ],
  },
  {
    id: 'lire-un-jugement', titre: 'Expliquer ce que l’on trouve dans un jugement',
    consigne: 'Donnez une explication simple de la fonction de juger. À partir d’une affaire fictive, distinguez le cas examiné par le tribunal et le texte qui présente la règle générale.',
    questions: [
      ['Que trouve-t-on dans le jugement ?', 'La décision rendue pour l’affaire et ses motifs. Cela aide à comprendre comment le tribunal a appliqué le droit dans ce cas.'],
      ['Si vous cherchez le texte général, où regardez-vous ?', 'Je cherche la loi ou le règlement dans sa publication officielle, en vérifiant le niveau et la date de la version.'],
    ],
  },
  {
    id: 'lire-plan-de-travaux', titre: 'Expliquer pourquoi deux autorités interviennent dans une même rue',
    consigne: 'Dans un avis d’exercice, la commune s’occupe d’un trottoir et le canton d’un tronçon de chaussée. Expliquez à un habitant comment choisir le bon interlocuteur, sans partir du seul nom de la rue.',
    questions: [
      ['Quel détail recherchez-vous sur le plan ?', 'Je cherche le numéro, le tronçon concerné et la partie à laquelle se rapporte la difficulté, par exemple le trottoir ou la chaussée.'],
      ['Que faites-vous si le tracé du plan est ambigu ?', 'Je demande à l’accueil quel service gère le point exact et je donne le repère le plus précis pour qu’il puisse m’orienter.'],
    ],
  },
  {
    id: 'distinguer-texte-et-resume', titre: 'Expliquer comment vérifier une information officielle',
    consigne: 'Vous avez un résumé dans un article et un document officiel. Expliquez ce que chaque document permet de lire et proposez deux vérifications avant de répéter une information sur une règle.',
    questions: [
      ['À quoi sert le résumé dans votre démarche ?', 'Il permet de repérer le sujet et le contexte. Pour vérifier le libellé ou la date d’application, je consulte ensuite la publication officielle.'],
      ['Quelles informations vérifiez-vous en priorité ?', 'Je vérifie l’institution qui publie le texte, le territoire auquel il s’applique et la date de la version que je lis.'],
    ],
  },
  {
    id: 'repere-commune-canton-financement', titre: 'Expliquer le rôle de deux institutions dans un projet cofinancé',
    consigne: 'Sur le panneau d’un projet, la commune gère les travaux et le canton participe au financement. Faites comprendre les deux rôles à un voisin et dites qui joindre pour l’accès à son immeuble.',
    questions: [
      ['Les deux institutions ont-elles la même tâche dans ce dossier ?', 'La commune conduit les travaux tandis que le canton participe au coût du projet. Le panneau indique les deux noms pour cette raison.'],
      ['À qui demander un passage pour une livraison ?', 'Je contacterais le service communal chargé du chantier, avec le numéro de l’immeuble, l’heure et la difficulté prévue.'],
    ],
  },
  {
    id: 'expliquer-exemples-de-noms', titre: 'Éviter de confondre trois institutions dont les noms se ressemblent',
    consigne: 'Expliquez comment différencier Conseil fédéral, Conseil national et Conseil des États. Appuyez-vous sur le nom de leur institution et sur une fonction.',
    questions: [
      ['Quels conseils font partie de l’Assemblée fédérale ?', 'Le Conseil national et le Conseil des États. Ils constituent les deux chambres du Parlement fédéral.'],
      ['Quel conseil dirige le gouvernement ?', 'Le Conseil fédéral. Je l’associe à la fonction exécutive, alors que je rattache les deux chambres au travail parlementaire.'],
    ],
  },
]

export function pouvoirsOral(theme: string) {
  return societeB1Oral('pouvoirs', theme, dialogues, entretiens)
}
