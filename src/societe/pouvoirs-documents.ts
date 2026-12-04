import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'route-deux-equipes', titre: 'Trouver qui intervient sur deux tronçons', genre: 'panneau',
      texte: 'Avis fictif de travaux. Entre la place et le pont, le service communal refait le trottoir. Du pont au rond-point, le service cantonal intervient sur la chaussée. Si vous demandez un accès à un immeuble, indiquez le numéro et le côté du pont. Utilisez le contact du tronçon concerné.',
      questions: [['Qui refait le trottoir entre la place et le pont ?', 'Le service communal', 'Le service cantonal', 'Le Parlement fédéral'],
        ['De quel tronçon le canton s’occupe-t-il ?', 'Du pont au rond-point', 'De la place au pont', 'De toute la rue'],
        ['Que faut-il indiquer pour une question sur un immeuble ?', 'Son numéro et le côté du pont.']],
    },
    ecriture: {
      titre: 'Donner une adresse précise au service du bon tronçon', a: 'Service cantonal des routes', objet: 'Accès au numéro 24 pendant les travaux',
      consigne: 'Votre immeuble est au 24, entre le pont et le rond-point. Une livraison est prévue mardi à 10 h. Expliquez pourquoi vous vous adressez au canton, précisez le lieu et demandez quel accès utiliser pendant les travaux.',
      modele: 'Bonjour, je vous écris car notre immeuble se trouve au 24, entre le pont et le rond-point, sur le tronçon où vous intervenez. Nous attendons une livraison mardi à 10 h. Pourriez-vous indiquer à la personne qui livre l’entrée qu’elle peut utiliser à cette heure ?',
    },
  },
  {
    document: {
      id: 'ecole-regles-horaires', titre: 'Séparer une règle scolaire et un horaire local', genre: 'email', de: 'Secrétariat scolaire', a: 'Ana Torres',
      texte: 'Le service communal organise le trajet du bus scolaire dans le village. Pour connaître l’arrêt et l’horaire, contactez le bureau communal des transports. Si votre question porte sur la règle de passage d’un degré scolaire à l’autre, l’office cantonal de l’enseignement pourra vous donner le document applicable.',
      questions: [['À qui demander l’horaire du bus scolaire du village ?', 'Au bureau communal des transports', 'À l’office fédéral de la statistique', 'À l’office cantonal de l’enseignement'],
        ['Qui peut renseigner sur le passage d’un degré à l’autre ?', 'L’office cantonal de l’enseignement', 'Le service communal des transports', 'Le greffe du tribunal'],
        ['Quelle information sur le bus peut-on demander en plus de l’horaire ?', 'L’arrêt.']],
    },
    ecriture: {
      titre: 'Préparer deux demandes après une orientation du secrétariat', a: 'Votre partenaire', objet: 'Les deux contacts pour la rentrée',
      consigne: 'Votre enfant doit changer de degré et prendra le bus scolaire. Expliquez quel service contacter pour chaque demande et précisez ce que vous poserez comme question à chacun.',
      modele: 'Pour la rentrée, je demanderai au bureau communal des transports quel arrêt utiliser et à quelle heure le bus passe. Je poserai séparément à l’office cantonal de l’enseignement la question sur le changement de degré, afin d’obtenir le document qui explique cette règle.',
    },
  },
  {
    document: {
      id: 'decheterie-collaboration', titre: 'Lire un avis d’un service partagé entre communes', genre: 'affiche',
      texte: 'Les communes des Rives et du Coteau utilisent ensemble la déchèterie du Coteau. Les horaires sont publiés sur le site du service commun. Pour obtenir une carte d’accès, adressez-vous au guichet de votre commune de domicile. Lors de la première visite, présentez la carte à l’entrée.',
      questions: [['Quelles communes utilisent ce site ?', 'Les Rives et le Coteau', 'Les Rives et la Plaine', 'Le Coteau seulement'],
        ['Qui remet une carte d’accès dans cet exemple ?', 'Le guichet de la commune de domicile', 'Le Parlement cantonal', 'Le service des routes'],
        ['Où consulter les horaires ?', 'Sur le site du service commun.']],
    },
    ecriture: {
      titre: 'Demander à sa commune la carte d’un service commun', a: 'Accueil des Rives', objet: 'Carte pour la déchèterie du Coteau',
      consigne: 'Vous habitez aux Rives et souhaitez aller samedi à la déchèterie du Coteau. Expliquez pourquoi vous vous adressez aux Rives, demandez quelles pièces présenter et vérifiez si la carte peut être retirée avant samedi.',
      modele: 'Bonjour, je suis domiciliée aux Rives et je souhaite utiliser samedi la déchèterie partagée du Coteau. L’avis indique que je dois demander la carte à ma commune de domicile. Quelles pièces dois-je préparer et puis-je retirer la carte à votre guichet avant samedi ?',
    },
  },
  {
    document: {
      id: 'hiver-troncon', titre: 'Identifier le gestionnaire d’un tronçon en hiver', genre: 'whatsapp', de: 'Mina',
      texte: 'J’ai retrouvé le plan de l’entretien hivernal. L’allée devant l’immeuble est à la charge de la régie. Le trottoir de la rue commerçante est sur le circuit de la commune. Le tronçon après le panneau cantonal est signalé au service cantonal des routes. On peut envoyer le point exact avec une photo du lieu sans personnes.',
      questions: [['Qui s’occupe de l’allée de l’immeuble selon le plan ?', 'La régie', 'Le canton', 'Le service communal'],
        ['À qui signaler le tronçon après le panneau cantonal ?', 'Au service cantonal des routes', 'À la régie', 'Au tribunal'],
        ['Que peut-on envoyer pour situer le problème ?', 'Le point exact avec une photo du lieu sans personnes.']],
    },
    ecriture: {
      titre: 'Orienter deux signalements après une chute de neige', a: 'Mina', objet: 'Allée et trottoir à signaler', repondre: true,
      consigne: 'Indiquez où la neige gêne le passage sur le trottoir communal et quelle partie de l’allée concerne la régie. Dites à qui envoyer chaque signalement et comment repérer les endroits.',
      modele: 'Merci Mina. Le trottoir communal est glissant devant le numéro 8, juste après l’arrêt. Je transmettrai ce repère au service de la commune. L’entrée de l’allée de notre immeuble est aussi bloquée. Pour cette partie, je contacterai la régie avec une photo cadrée sur le sol.',
    },
  },
  {
    document: {
      id: 'projet-jardin', titre: 'Distinguer projet, décision et ouverture d’un jardin', genre: 'annonce',
      texte: 'Le Conseil communal a approuvé le principe d’un jardin public dans ce dossier fictif. Le service des espaces verts prépare maintenant le plan d’exécution. Les horaires d’ouverture sont encore à l’étude. L’annonce de la décision permet de connaître le projet retenu. Un avis séparé donnera la date d’ouverture et les horaires.',
      questions: [['Qu’est-ce qui a déjà été approuvé ?', 'Le principe du jardin public', 'Les horaires détaillés', 'Le calendrier de toutes les activités'],
        ['Qui prépare le plan d’exécution ?', 'Le service des espaces verts', 'Le Tribunal fédéral', 'Le bureau des transports scolaires'],
        ['Dans quel document trouvera-t-on la date d’ouverture ?', 'Dans un avis séparé.']],
    },
    ecriture: {
      titre: 'Résumer ce qui est décidé et ce qui reste à préciser', a: 'Groupe du quartier', objet: 'Ce que dit l’annonce du jardin',
      consigne: 'Votre groupe croit que le jardin est déjà ouvert. Expliquez ce qui a été décidé, qui travaille maintenant sur le plan et où vous chercherez la date d’ouverture.',
      modele: 'Le jardin a été approuvé dans son principe. Le service des espaces verts prépare encore le plan d’exécution, et les horaires sont à l’étude. Je vais suivre les annonces de la commune pour trouver l’avis qui précisera la date et les heures d’ouverture.',
    },
  },
  {
    document: {
      id: 'deux-chambres-parlement', titre: 'Reconnaître les deux chambres de l’Assemblée fédérale', genre: 'panneau',
      texte: 'L’Assemblée fédérale comprend le Conseil national et le Conseil des États. Le Conseil national représente le peuple. Le Conseil des États représente les cantons. Les deux chambres examinent les projets de loi fédérale. Pour une visite, regardez le nom de la chambre indiqué sur le billet.',
      questions: [['Quelle institution réunit les deux chambres ?', 'L’Assemblée fédérale', 'Le Conseil fédéral', 'Le Tribunal fédéral'],
        ['Quelle chambre représente les cantons ?', 'Le Conseil des États', 'Le Conseil national', 'Le Conseil fédéral'],
        ['Quel repère indique la salle à visiter ?', 'Le nom de la chambre sur le billet.']],
    },
    ecriture: {
      titre: 'Expliquer à un visiteur quelle chambre il va voir', a: 'Nadia', objet: 'Visite au Conseil des États',
      consigne: 'Le billet de Nadia porte « Conseil des États ». Expliquez de quelle institution il fait partie, qui il représente et comment il se distingue du Conseil national.',
      modele: 'Bonjour Nadia, ton billet indique la chambre qui représente les cantons. Le Conseil des États fait partie de l’Assemblée fédérale avec le Conseil national, qui représente le peuple. Les deux chambres examinent les projets de loi. Sur place, suivons l’indication Conseil des États pour être dans la bonne salle.',
    },
  },
  {
    document: {
      id: 'dossier-parlementaire', titre: 'Suivre un objet pendant les débats parlementaires', genre: 'email', de: 'Service de visite', a: 'Groupe du jeudi',
      texte: 'Le dossier de visite contient un projet fictif et le calendrier de son traitement. La première page présente le sujet. La partie Débats permet de retrouver les prises de parole dans chaque chambre. La partie Résultat indique l’étape atteinte. Vérifiez la date de mise à jour si vous consultez un ancien exemplaire.',
      questions: [['Où retrouve-t-on les prises de parole ?', 'Dans Débats', 'Dans Résultat', 'Sur le billet de visite'],
        ['Que présente la première page ?', 'Le sujet du projet', 'Les dates de toutes les entrées en vigueur', 'L’itinéraire jusqu’au tribunal'],
        ['Quel repère vérifier sur un ancien exemplaire ?', 'La date de mise à jour.']],
    },
    ecriture: {
      titre: 'Demander où retrouver le débat d’une chambre', a: 'Service de visite', objet: 'Recherche d’un débat dans le dossier', repondre: true,
      consigne: 'Votre groupe cherche une prise de parole au Conseil national lors de la dernière séance. Expliquez ce que vous avez déjà lu, demandez où trouver la transcription et comment vérifier que le dossier est à jour.',
      modele: 'Bonjour, nous avons déjà lu la présentation et le résultat dans notre dossier. Nous cherchons maintenant une prise de parole lors de la dernière séance du Conseil national. Pouvez-vous nous indiquer où retrouver la transcription du débat et comment reconnaître la version la plus récente du dossier ?',
    },
  },
  {
    document: {
      id: 'conseil-federal-mesure', titre: 'Lire un communiqué sur la mise en œuvre d’une mesure', genre: 'annonce',
      texte: 'Exemple d’exercice. Une loi fédérale a été adoptée. Le Conseil fédéral présente maintenant les étapes prévues pour mettre en œuvre la mesure. Les précisions techniques seront publiées par l’administration fédérale. Le communiqué explique le calendrier. Le texte de la loi peut être consulté dans une rubrique distincte.',
      questions: [['Qui présente les étapes de mise en œuvre ?', 'Le Conseil fédéral', 'Le Tribunal fédéral', 'Le Conseil des États seul'],
        ['Où lire le calendrier annoncé ?', 'Dans le communiqué', 'Dans le jugement', 'Dans le registre communal'],
        ['Où retrouver le texte de la loi ?', 'Dans une rubrique distincte.']],
    },
    ecriture: {
      titre: 'Distinguer le texte adopté et sa mise en œuvre', a: 'Votre groupe', objet: 'Deux documents sur la même mesure',
      consigne: 'Expliquez à vos camarades quel document lire pour connaître la loi, lequel consulter pour le calendrier et quelle autorité présente les étapes de mise en œuvre.',
      modele: 'Nous pouvons lire la loi dans la rubrique qui publie le texte adopté. Le communiqué du Conseil fédéral présente les étapes et le calendrier de mise en œuvre. Si nous cherchons ensuite des précisions techniques, nous devrons regarder les informations publiées par l’administration fédérale au sujet de cette mesure.',
    },
  },
  {
    document: {
      id: 'statut-texte', titre: 'Observer le statut de trois textes', genre: 'panneau',
      texte: 'Fiche de classe. Texte A : projet envoyé aux personnes consultées. Texte B : loi adoptée, date d’entrée en vigueur annoncée pour plus tard. Texte C : version en vigueur aujourd’hui. Pour répondre à une question sur la règle qui s’applique actuellement, choisissez le texte C et relevez la date de sa version.',
      questions: [['Quel texte est au stade du projet ?', 'Le texte A', 'Le texte B', 'Le texte C'],
        ['Quel texte est adopté mais entre en vigueur plus tard ?', 'Le texte B', 'Le texte C', 'Le texte A'],
        ['Quel détail noter en consultant le texte en vigueur ?', 'La date de sa version.']],
    },
    ecriture: {
      titre: 'Expliquer pourquoi une règle annoncée ne s’applique pas encore', a: 'Camarades de classe', objet: 'Projet, loi adoptée et règle en vigueur',
      consigne: 'Votre groupe cite le texte B pour répondre à une question sur aujourd’hui. Rappelez le statut de B, proposez la bonne source et dites quelle date vous noterez.',
      modele: 'Le texte B a été adopté, mais sa date d’entrée en vigueur est annoncée pour plus tard. Pour répondre sur la règle applicable aujourd’hui, j’utiliserais le texte C. Je noterai la date de la version consultée afin que le groupe puisse retrouver exactement la même source.',
    },
  },
  {
    document: {
      id: 'lire-version-officielle', titre: 'Retrouver une version datée d’une règle', genre: 'affiche',
      texte: 'Atelier de lecture des textes publics. Commencez par vérifier si le document concerne la Confédération, un canton ou une commune. Relevez ensuite le titre et la date de la version publiée. Si vous comparez avec un ancien courrier, notez aussi la date des faits dont parle le courrier. L’équipe vous aidera à comparer les bonnes périodes.',
      questions: [['Quelle indication vérifier en premier ?', 'Le niveau concerné par le document', 'Le nom de la personne qui l’a imprimé', 'Le nombre de pages seulement'],
        ['Quels éléments noter pour identifier la version publiée ?', 'Le titre et la date', 'La police et la taille du texte', 'L’heure du prochain rendez-vous'],
        ['Que faut-il rechercher dans l’ancien courrier ?', 'La date des faits dont il parle.']],
    },
    ecriture: {
      titre: 'Compléter une fiche de comparaison de versions',
      consigne: 'La règle cantonale de l’exercice s’appelle « Accès à la médiathèque ». Une version est datée du 1er avril. Le courrier à comparer parle d’une situation du 15 mars. Renseignez les repères avant la discussion.',
      champs: [['Niveau du texte', 'Cantonal'], ['Titre exact', 'Accès à la médiathèque'], ['Date de la version', '1er avril'],
        ['Date de la situation', '15 mars'], ['But du relevé', 'Comparer la règle et la date des faits']],
    },
  },
  {
    document: {
      id: 'juger-et-legiferer', titre: 'Comparer le rôle d’un tribunal et celui du Parlement', genre: 'panneau',
      texte: 'Le Parlement fédéral élabore et adopte des lois fédérales. Dans une affaire qu’il est compétent pour juger, un tribunal applique le droit et rend un jugement. Le jugement explique sa décision dans cette affaire. Pour connaître le texte d’une loi, cherchez sa publication officielle dans le répertoire correspondant.',
      questions: [['Quelle institution adopte les lois fédérales ?', 'Le Parlement fédéral', 'Le greffe', 'Un tribunal cantonal'],
        ['Que fait un tribunal dans une affaire dont il est saisi ?', 'Il applique le droit et rend un jugement', 'Il distribue les sièges du Parlement', 'Il prépare les horaires de la commune'],
        ['Où chercher le texte d’une loi ?', 'Dans sa publication officielle.']],
    },
    ecriture: {
      titre: 'Répondre à une question sur la fonction d’un jugement', a: 'Votre camarade', objet: 'Le jugement et le texte de loi',
      consigne: 'Votre camarade a trouvé un jugement alors qu’il cherche le texte de loi. Expliquez ce qu’il peut apprendre dans le jugement, où chercher la loi et quelle est la différence de fonction.',
      modele: 'Le jugement explique la manière dont un tribunal a appliqué le droit et décidé une affaire précise. Pour lire le texte de la loi, je chercherais sa publication officielle. Le Parlement fédéral adopte les lois fédérales, tandis que les tribunaux jugent les affaires dont ils sont saisis.',
    },
  },
  {
    document: {
      id: 'greffe-accueil', titre: 'S’adresser au greffe pour une question pratique', genre: 'email', de: 'Greffe du tribunal', a: 'Milan Jovanović',
      texte: 'Votre courrier indique le numéro de dossier J28 et la salle B. Pour une question sur l’accès au bâtiment ou l’heure de passage, communiquez ce numéro au greffe. Les demandes portant sur le contenu de l’affaire suivent la procédure indiquée dans votre courrier. Le guichet d’accueil pourra également vous orienter vers la salle.',
      questions: [['Quel numéro faut-il donner pour une question pratique ?', 'J28', 'B28', 'A17'],
        ['Quelle salle est indiquée ?', 'La salle B', 'La salle C', 'La salle de la commune'],
        ['Où vérifier la marche à suivre pour une demande sur le contenu de l’affaire ?', 'Dans le courrier.']],
    },
    ecriture: {
      titre: 'Vérifier une salle et l’accès au tribunal', a: 'Greffe du tribunal', objet: 'Accès et salle pour le dossier J28', repondre: true,
      consigne: 'Vous avez rendez-vous en salle B pour J28 et avez besoin d’une entrée sans marche. Demandez quelle porte emprunter et à quel moment vous présenter. Gardez votre demande centrée sur l’accueil.',
      modele: 'Bonjour, mon courrier pour le dossier J28 indique la salle B. Je me déplace avec un déambulateur et j’aimerais emprunter l’entrée sans marche. Pourriez-vous me confirmer la porte à utiliser et l’heure à laquelle je dois me présenter au greffe pour rejoindre la salle ?',
    },
  },
  {
    document: {
      id: 'juridictions-cantonales', titre: 'Reconnaître le tribunal indiqué dans un courrier', genre: 'annonce',
      texte: 'Pour retrouver la bonne juridiction, commencez par copier le nom complet figurant sur votre convocation. Certains bâtiments accueillent plusieurs services. Vérifiez ensuite l’adresse et la salle. Pour une question sur le dossier, utilisez le contact officiel figurant sur le courrier plutôt que de vous fier uniquement au mot « tribunal ».',
      questions: [['Quelle information relever d’abord ?', 'Le nom complet du tribunal indiqué', 'Le nom du bâtiment voisin', 'Le prix du trajet'],
        ['Pourquoi vérifier aussi le service ?', 'Un bâtiment peut accueillir plusieurs services', 'La salle change tous les jours', 'Tous les tribunaux portent le même nom complet'],
        ['Où trouver le contact du dossier ?', 'Sur le courrier officiel.']],
    },
    ecriture: {
      titre: 'Compléter ses repères à partir d’une convocation fictive',
      consigne: 'Sara Bello est convoquée au Tribunal cantonal, accueil du Greffe Nord, salle 4. L’adresse est 15, rue du Pont. La référence du dossier est KC12. Complétez la fiche de déplacement.',
      champs: [['Nom', 'Bello'], ['Institution', 'Tribunal cantonal'], ['Service', 'Greffe Nord'], ['Salle', '4'],
        ['Adresse', '15, rue du Pont'], ['Référence', 'KC12']],
    },
  },
  {
    document: {
      id: 'agenda-deliberations', titre: 'Distinguer programme et compte rendu d’une séance publique', genre: 'email', de: 'Service d’information cantonale', a: 'Bénéficiaires de la visite',
      texte: 'L’ordre du jour présente les points que les membres prévoient de traiter vendredi. Le compte rendu sera mis en ligne après la séance. Il précisera les points effectivement discutés. Si vous cherchez l’issue d’un objet, consultez le compte rendu et, si nécessaire, la décision qui lui est liée.',
      questions: [['Quel document indique ce qui est prévu ?', 'L’ordre du jour', 'Le compte rendu', 'Le plan des salles'],
        ['Quand le compte rendu sera-t-il publié ?', 'Après la séance', 'La veille', 'Avant la publication de l’ordre du jour'],
        ['Que peut-on consulter en plus du compte rendu pour connaître l’issue ?', 'La décision liée à l’objet.']],
    },
    ecriture: {
      titre: 'Indiquer à un groupe comment suivre une séance', a: 'Votre groupe', objet: 'Avant et après la séance publique',
      consigne: 'Expliquez ce que les membres du groupe peuvent lire avant vendredi et ce qu’ils devront attendre pour vérifier si un point a été traité. Dites ce qu’il faut chercher pour connaître la décision liée.',
      modele: 'Avant vendredi, lisons l’ordre du jour pour repérer le point utile à notre exposé. Après la séance, nous vérifierons dans le compte rendu qu’il a bien été discuté. Pour connaître l’issue exacte, nous chercherons la décision liée au même objet et noterons sa référence.',
    },
  },
  {
    document: {
      id: 'statistique-trois-echelles', titre: 'Choisir une échelle pour comparer des chiffres', genre: 'affiche',
      texte: 'Le tableau A présente les habitants d’une seule commune. Le tableau B compare plusieurs communes du même canton. Le tableau C couvre l’ensemble de la Suisse. Avant de comparer deux valeurs, vérifiez qu’elles portent sur la même année et que l’intitulé du chiffre désigne la même chose.',
      questions: [['Quel tableau couvre toute la Suisse ?', 'Le tableau C', 'Le tableau A', 'Le tableau B'],
        ['Quel tableau comparerait deux communes du même canton ?', 'Le tableau B', 'Le tableau A', 'Le tableau C'],
        ['Quels détails vérifier avant la comparaison ?', 'L’année et la définition du chiffre.']],
    },
    ecriture: {
      titre: 'Présenter le tableau pertinent pour une courte comparaison', a: 'Groupe de présentation', objet: 'Échelle et année des données',
      consigne: 'Vous comparez les populations de deux communes d’un même canton. Indiquez le tableau pertinent, justifiez le choix et expliquez les deux vérifications à faire avant de citer les valeurs.',
      modele: 'J’utiliserais le tableau B, puisqu’il compare des communes du même canton. Le tableau A montre une seule commune et le tableau C donne un cadre national. Avant de citer les chiffres, je vérifierai que les deux valeurs datent de la même année et mesurent la même chose.',
    },
  },
  {
    document: {
      id: 'horaire-train-gare', titre: 'Orienter deux questions dans un projet de gare', genre: 'whatsapp', de: 'Sandro',
      texte: 'J’ai répondu au questionnaire du projet de gare. Pour les travaux du parvis, le document indique la commune. Pour l’heure du dernier train et les quais desservis, il faut consulter l’exploitant ferroviaire. On nous demande de préciser dans le formulaire la partie de la gare que concerne chaque remarque.',
      questions: [['Quel service suit les travaux du parvis dans ce projet ?', 'La commune', 'Le Tribunal fédéral', 'L’exploitant ferroviaire'],
        ['Qui renseigne sur l’horaire des trains ?', 'L’exploitant ferroviaire', 'Le tribunal', 'Le service communal des espaces verts'],
        ['Que préciser dans chaque remarque ?', 'La partie de la gare concernée.']],
    },
    ecriture: {
      titre: 'Diriger séparément un avis sur le parvis et une question d’horaire', a: 'Sandro', objet: 'Deux interlocuteurs pour la gare', repondre: true,
      consigne: 'Vous voulez signaler une rampe encombrée sur le parvis et vérifier le dernier train vers Lausanne. Dites où adresser chaque demande et quel renseignement ajouter pour identifier le train.',
      modele: 'Merci Sandro. Je signalerai auprès de la commune l’encombrement de la rampe sur le parvis, en précisant le côté de la gare. Pour le dernier train vers Lausanne, je consulterai l’exploitant ferroviaire en indiquant la date de mon déplacement. Les deux demandes concernent des parties différentes du projet.',
    },
  },
  {
    document: {
      id: 'projet-finance-canton', titre: 'Lire les rôles indiqués sur un panneau de chantier', genre: 'panneau',
      texte: 'Chantier pédagogique fictif. La commune conduit les travaux de la place. Le canton soutient le projet par une participation financière. L’entreprise indiquée sur le panneau exécute les travaux. Pour une question sur les accès des habitants pendant le chantier, utilisez le contact communal. Le nom d’un financeur ne suffit pas à identifier le service de suivi.',
      questions: [['Qui conduit les travaux ?', 'La commune', 'Le canton seul', 'Le Tribunal fédéral'],
        ['Quel rôle le panneau donne-t-il au canton ?', 'Une participation financière', 'La gestion de l’accueil des habitants', 'La réalisation des travaux'],
        ['À qui demander les conditions d’accès pendant le chantier ?', 'Au contact communal.']],
    },
    ecriture: {
      titre: 'Expliquer la différence entre financer et conduire un projet', a: 'Association de la place', objet: 'Qui contacter pendant les travaux ?',
      consigne: 'Un membre veut écrire au canton parce qu’il a lu son nom sur le panneau. Distinguez financement et conduite du projet, puis donnez le contact utile pour organiser un accès temporaire.',
      modele: 'Le panneau indique que le canton participe au financement. La commune conduit le projet et reçoit les questions sur les accès. Pour demander un passage temporaire, je propose d’écrire au contact communal. Nous préciserons le côté de la place, l’horaire concerné et la raison de notre demande.',
    },
  },
  {
    document: {
      id: 'mediation-information', titre: 'Demander une information avant de signaler une difficulté', genre: 'annonce',
      texte: 'La médiatrice d’un service public peut expliquer à qui transmettre un signalement. Elle ne modifie pas la décision à l’accueil. Apportez le nom du service concerné et le courrier qui indique la démarche applicable. Si votre question porte uniquement sur un horaire ou une pièce à fournir, le guichet du service peut souvent vous orienter.',
      questions: [['Quel est le rôle de la médiatrice dans l’annonce ?', 'Aider à orienter un signalement', 'Changer la décision à l’accueil', 'Voter une loi'],
        ['Quel élément indique la démarche applicable ?', 'Le courrier', 'Le programme de la visite', 'Le plan de la gare'],
        ['Qui peut renseigner sur un horaire ou une pièce à fournir ?', 'Le guichet du service.']],
    },
    ecriture: {
      titre: 'Décrire une difficulté administrative en demandant une orientation', a: 'Permanence de médiation', objet: 'Trouver le service à contacter',
      consigne: 'Vous n’arrivez pas à identifier le contact indiqué sur un courrier. Précisez le nom du service émetteur, dites ce qui vous manque et demandez où lire la marche à suivre.',
      modele: 'Bonjour, j’ai reçu un courrier du service cantonal de l’enseignement. Je souhaite vérifier à quel bureau transmettre ma question, mais le nom du contact n’est pas clair pour moi. Pourriez-vous m’aider à repérer le bon service et la partie du courrier qui décrit la marche à suivre ?',
    },
  },
  {
    document: {
      id: 'visite-assemblee', titre: 'Préparer une visite à l’Assemblée fédérale', genre: 'publicite',
      texte: 'Visite de classe fictive. Le groupe se retrouve à 13 h à l’accueil des visiteurs. La visite explique le rôle du Conseil national et celui du Conseil des États. Un document en français facile est disponible sur demande à la réservation. Si un accès de plain-pied est nécessaire, signalez-le à l’équipe avant la visite.',
      questions: [['De quelles chambres parle la visite ?', 'Du Conseil national et du Conseil des États', 'Du Conseil fédéral et du Tribunal fédéral', 'Du Conseil communal et du Conseil cantonal'],
        ['Où se réunit le groupe ?', 'À l’accueil des visiteurs', 'Directement dans la salle', 'Dans le bâtiment du canton'],
        ['Quand demander le document en français facile ?', 'À la réservation.']],
    },
    ecriture: {
      titre: 'Réserver une visite en précisant deux besoins',
      consigne: 'Lina Cohen inscrit neuf adultes à la visite fictive de 13 h. Trois personnes veulent un document en français facile. Le groupe a besoin d’un trajet sans marche depuis l’accueil. Complétez le formulaire.',
      champs: [['Nom du contact', 'Cohen'], ['Effectif', '9 adultes'], ['Heure', '13 h'], ['Documents demandés', 'Trois documents en français facile'],
        ['Demande d’accès', 'Trajet sans marche depuis l’accueil']],
    },
  },
  {
    document: {
      id: 'texte-deux-langues', titre: 'Retrouver la traduction d’un texte fédéral', genre: 'annonce',
      texte: 'Le dossier de classe utilise deux versions linguistiques du même document fédéral. Pour comparer les titres, ouvrez la version en français et la version en allemand à la même date. Vérifiez que le numéro du texte correspond. Si vous lisez un résumé, retrouvez aussi le lien vers le document intégral.',
      questions: [['Quelles versions compare le groupe ?', 'Le document en français et en allemand', 'Deux règlements locaux différents', 'Le résumé et une lettre privée'],
        ['Quel numéro doit correspondre ?', 'Le numéro du texte', 'Le numéro de la salle', 'Le nombre de personnes inscrites'],
        ['Quel lien retrouver si on travaille à partir d’un résumé ?', 'Le lien vers le document intégral.']],
    },
    ecriture: {
      titre: 'Indiquer comment confirmer que deux textes correspondent', a: 'Votre binôme', objet: 'Comparer les versions française et allemande',
      consigne: 'Votre binôme a trouvé une page en allemand dont le titre semble correspondre. Expliquez comment vérifier la référence et la date. Indiquez aussi quoi faire si la page est seulement un résumé.',
      modele: 'Le titre se ressemble, mais comparons d’abord le numéro de référence et la date de publication. Si les deux correspondent, nous pourrons lire les versions côte à côte. Si tu as seulement trouvé un résumé, ouvre le lien vers le document intégral et vérifie ses repères.',
    },
  },
  {
    document: {
      id: 'identifier-territoire', titre: 'Vérifier le territoire visé par une démarche', genre: 'panneau',
      texte: 'Ce formulaire fictif concerne les habitants domiciliés dans la commune des Saules. Pour une question sur une règle applicable dans tout le canton, suivez le lien vers le service cantonal. Les informations générales d’une page nationale peuvent donner un repère, mais vérifiez toujours à quel territoire la procédure présentée s’applique.',
      questions: [['À qui s’adresse le formulaire de l’exemple ?', 'Aux habitants de la commune des Saules', 'À toutes les personnes du canton', 'À toute la Suisse'],
        ['Quel lien suivre pour une règle de tout le canton ?', 'Le lien du service cantonal', 'Le plan de la commune', 'Le résultat du dernier scrutin'],
        ['Quel repère vérifier sur une page nationale ?', 'Le territoire auquel la procédure s’applique.']],
    },
    ecriture: {
      titre: 'Vérifier avant d’utiliser un formulaire d’une autre commune', a: 'Accueil de votre commune', objet: 'Formulaire pour ma commune de domicile',
      consigne: 'Vous habitez au Coteau et avez trouvé un formulaire réservé aux habitants des Saules. Expliquez le problème, demandez le lien qui correspond à votre commune et vérifiez le contact compétent.',
      modele: 'Bonjour, je suis domiciliée au Coteau. J’ai trouvé un formulaire qui concerne uniquement les habitants des Saules. Pourriez-vous m’indiquer le lien vers le document correspondant au Coteau et me confirmer quel service pourra répondre si certaines questions du formulaire me posent problème ?',
    },
  },
  {
    document: {
      id: 'deux-colonnes-civiques', titre: 'Classer des exemples par niveau et par fonction', genre: 'affiche',
      texte: 'Pour compléter la grille de classe, écrivez dans la première colonne le niveau : commune, canton ou Confédération. Dans la deuxième, notez la fonction ou l’action : gouverner, légiférer, juger, ou renseigner les habitants. Une institution doit être placée à partir de son nom et de la tâche décrite dans l’exemple.',
      questions: [['Que note-t-on dans la première colonne ?', 'Le niveau', 'Le nom de tous les membres', 'Le résultat final'],
        ['Où note-t-on l’action de juger ?', 'Dans la deuxième colonne', 'Dans la première colonne', 'Dans la marge uniquement'],
        ['Quels éléments aident à classer chaque institution ?', 'Son nom et la tâche décrite.']],
    },
    ecriture: {
      titre: 'Rédiger le mode d’emploi d’une grille des institutions', a: 'Nouveaux élèves', objet: 'Deux repères pour classer les exemples',
      consigne: 'Expliquez ce que l’on écrit dans chaque colonne de la grille. Donnez l’exemple du Tribunal fédéral et celui d’un service communal qui renseigne sur un chantier.',
      modele: 'Dans la première colonne, nous écrivons le niveau. Dans la seconde, nous décrivons la tâche. Le Tribunal fédéral relève du niveau fédéral et sa fonction est de juger. Pour le service des travaux de notre commune, j’écris niveau communal et information sur le chantier local.',
    },
  },
]

export function pouvoirsDocuments(theme: string) {
  return societeBankDocuments('pouvoirs', theme, situations, 'A2-B1')
}
