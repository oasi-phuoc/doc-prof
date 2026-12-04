import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'decompte-detail', titre: 'Lire le reste à charge sur un décompte', genre: 'panneau',
      texte: 'Exemple de décompte D42\nSoins pris en compte : 300 CHF\nFranchise imputée : 100 CHF\nQuote-part imputée : 20 CHF\nÀ votre charge : 120 CHF\nPart prise en charge par la caisse : 180 CHF\nLa prime de juin figure sur une facture distincte. Pour poser une question sur le calcul, indiquez D42 et le nom de la ligne concernée.',
      questions: [['Quelle somme reste à la charge de la personne ?', '120 CHF', '180 CHF', '300 CHF'],
        ['Quel montant correspond à la quote-part ?', '20 CHF', '100 CHF', '120 CHF'],
        ['Quelles informations donner pour signaler un doute sur le calcul ?', 'La référence D42 et le nom de la ligne concernée.']],
    },
    ecriture: {
      titre: 'Aider une personne à relire le décompte D42', a: 'Votre voisin', objet: 'Lecture du décompte D42',
      consigne: 'Votre voisin croit devoir payer 300 CHF. Expliquez comment retrouver le montant à sa charge, nommez les deux lignes qui le composent et indiquez où il trouvera la prime.',
      modele: 'Bonjour, les 300 francs correspondent aux soins pris en compte. Le montant à ta charge est de 120 francs : 100 francs de franchise et 20 francs de quote-part. Pour connaître la prime de juin, regarde la facture mensuelle séparée.',
    },
  },
  {
    document: {
      id: 'doublon-facture', titre: 'Deux envois de la même facture', genre: 'email', de: 'Suivi des documents', a: 'Noor El Khoury',
      texte: 'Bonjour,\nNous avons reçu deux fichiers qui portent la référence F184 et indiquent le même montant. L’un a été envoyé par le cabinet, l’autre depuis votre espace assuré. Les deux fichiers restent visibles dans votre dossier, mais l’équipe vérifie s’ils concernent le même soin. Pour l’instant, gardez votre exemplaire et n’envoyez pas un troisième fichier.',
      questions: [['Pourquoi l’équipe examine-t-elle les deux fichiers ?', 'Pour vérifier s’ils concernent le même soin', 'Pour modifier le montant de la prime', 'Pour remplacer la carte d’assurance'],
        ['Qui a envoyé le premier fichier ?', 'Le cabinet', 'Le service du canton', 'La pharmacie'],
        ['Que faut-il faire pendant la vérification ?', 'Garder son exemplaire et ne rien renvoyer.']],
    },
    ecriture: {
      titre: 'Clarifier l’origine d’un envoi en double', a: 'Suivi des documents', objet: 'Deux exemplaires F184', repondre: true,
      consigne: 'Expliquez pourquoi vous avez aussi envoyé le fichier. Confirmez que les deux documents portent la même date et demandez comment savoir quand la vérification sera terminée.',
      modele: 'Bonjour, j’ai chargé le fichier F184 car je pensais que le cabinet ne l’avait pas encore envoyé. Les deux copies portent la date du 6 mai. Je conserve mon exemplaire. Pourriez-vous m’indiquer comment je saurai que votre vérification est terminée ?',
    },
  },
  {
    document: {
      id: 'fichier-illisible', titre: 'Un justificatif à transmettre de nouveau', genre: 'email', de: 'Traitement des justificatifs', a: 'Tiago Ramos',
      texte: 'Le document envoyé lundi est arrivé, mais la seconde page est coupée en bas. Pour pouvoir traiter le dossier, nous devons lire la date et le total sur la même page. Déposez un fichier qui contient les deux pages entières dans votre espace assuré, sous la référence P39. Le document incomplet peut être conservé pour vos archives.',
      questions: [['Quelle partie du document manque ?', 'Le bas de la seconde page', 'La première page entière', 'Le titre sur la couverture'],
        ['Quelles informations faut-il rendre lisibles ?', 'La date et le total', 'Le téléphone et l’adresse', 'Le nom et le numéro de la carte'],
        ['Sous quelle référence déposer le fichier ?', 'P39']],
    },
    ecriture: {
      titre: 'Confirmer l’envoi d’un justificatif complet', a: 'Traitement des justificatifs', objet: 'Nouveau fichier P39', repondre: true,
      consigne: 'Confirmez que vous venez de remplacer le fichier tronqué. Indiquez le nombre de pages, la référence et demandez une confirmation de lisibilité.',
      modele: 'Bonjour, je viens de déposer le fichier complet lié au dossier P39. Il comporte deux pages. La date et le total de la facture sont maintenant visibles sur la seconde. Pourriez-vous confirmer que le document est lisible et que vous pouvez reprendre le traitement ?',
    },
  },
  {
    document: {
      id: 'subside-etapes', titre: 'Contacter le canton pour une aide aux primes', genre: 'affiche',
      texte: 'Une réduction de primes peut être accordée selon les règles de votre canton. La permanence du quartier vous aide à trouver le service compétent et à lire la liste des pièces demandées. Elle se tient le mardi soir à la maison de quartier. Vous pouvez apporter uniquement une liste de questions si vous préférez garder vos documents chez vous.',
      questions: [['À quel niveau les règles de réduction de primes sont-elles fixées ?', 'Au niveau cantonal', 'Par la permanence du quartier', 'Par le cabinet médical'],
        ['À quoi sert la permanence ?', 'À orienter les personnes et à expliquer la liste des pièces', 'À décider qui reçoit l’aide', 'À régler les primes sur place'],
        ['Que peut-on apporter à la place de ses documents ?', 'Une liste de questions.']],
    },
    ecriture: {
      titre: 'Demander les pièces nécessaires pour une réduction de primes', a: 'Service cantonal des réductions de primes', objet: 'Documents pour une première demande',
      consigne: 'Vous venez d’arriver dans le canton. Demandez où trouver la liste officielle des pièces, comment déposer le dossier et qui joindre si un document manque.',
      modele: 'Bonjour, je viens d’emménager dans le canton et souhaite préparer une première demande de réduction de primes. Où puis-je trouver la liste officielle des pièces et comment déposer le dossier ? Pourriez-vous aussi m’indiquer à qui écrire s’il me manque un document au moment du dépôt ?',
    },
  },
  {
    document: {
      id: 'date-subside', titre: 'Une décision pour une période déterminée', genre: 'email', de: 'Service cantonal des aides', a: 'Mei Lin',
      texte: 'Votre décision de réduction de primes indique la période de juillet à décembre. L’ajustement s’affiche une fois que la caisse a traité l’information transmise par notre service. Conservez la décision et consultez la première facture où l’ajustement apparaît. Si la période indiquée sur cette facture diffère de la décision, signalez la différence avec la référence R64.',
      questions: [['Quelle période la décision indique-t-elle ?', 'De juillet à décembre', 'De janvier à juin', 'Toute l’année'],
        ['Quand l’ajustement apparaît-il ?', 'Après le traitement par la caisse', 'Dès la signature de la demande', 'Avant la décision du canton'],
        ['Quelle référence utiliser pour signaler une différence ?', 'R64']],
    },
    ecriture: {
      titre: 'Signaler deux périodes différentes sur ses documents', a: 'Service de facturation', objet: 'Période de réduction R64',
      consigne: 'La décision indique juillet à décembre, mais la facture indique août à décembre. Décrivez la différence et demandez comment vérifier le mois de juillet.',
      modele: 'Bonjour, ma décision R64 indique une réduction de primes de juillet à décembre. Sur votre dernière facture, la période commence seulement en août. Pourriez-vous vérifier la différence et m’indiquer où retrouver le montant correspondant à juillet ? Je peux transmettre une copie de la décision par votre canal sécurisé.',
    },
  },
  {
    document: {
      id: 'correction-carte', titre: 'Une lettre en trop sur la carte', genre: 'email', de: 'Service cartes', a: 'Lina Aydın',
      texte: 'Vous nous avez signalé un écart entre le nom sur votre carte et celui de votre dossier. Pour demander la correction, ouvrez la rubrique Cartes et sélectionnez Modifier les données. Le formulaire affiche les justificatifs acceptés. Une confirmation sera déposée dans votre espace assuré après vérification de la demande.',
      questions: [['Dans quelle rubrique lancer la correction ?', 'Cartes', 'Décomptes', 'Factures'],
        ['Où trouver la liste des justificatifs acceptés ?', 'Dans le formulaire', 'Au dos de la carte', 'Sur le dernier décompte'],
        ['Où arrive la confirmation ?', 'Dans l’espace assuré.']],
    },
    ecriture: {
      titre: 'Compléter une demande de correction du nom',
      consigne: 'Sur la carte qui se termine par 4802, le nom de Lina Aydın apparaît comme « Aydıın ». La date de naissance est correcte. Elle veut être avisée dans son espace assuré. Complétez la demande.',
      champs: [['Numéro partiel de la carte', '4802'], ['Nom indiqué', 'Aydıın'], ['Nom correct', 'Aydın'],
        ['Donnée inchangée', 'Date de naissance'], ['Canal souhaité pour l’avis', 'Espace assuré']],
    },
  },
  {
    document: {
      id: 'carte-perdue', titre: 'Retrouver une preuve d’assurance après une perte', genre: 'whatsapp', de: 'Inès',
      texte: 'J’ai perdu ma carte et j’ai rendez-vous vendredi. Le cabinet m’a demandé de vérifier avec la caisse si une attestation provisoire est disponible. Je vais demander le remplacement de la carte d’abord. Si la caisse me donne un document, je le présenterai sur place au lieu de l’envoyer dans notre groupe.',
      questions: [['Pourquoi Inès cherche-t-elle une preuve provisoire ?', 'Elle a perdu sa carte et a bientôt rendez-vous', 'Sa prime a augmenté', 'Elle a changé de cabinet'],
        ['Que va-t-elle demander d’abord ?', 'Le remplacement de sa carte', 'Un changement de rendez-vous', 'Un nouveau décompte'],
        ['Où présentera-t-elle l’attestation si elle l’obtient ?', 'Au cabinet, sur place.']],
    },
    ecriture: {
      titre: 'Demander un justificatif de remplacement pour un rendez-vous', a: 'Service cartes', objet: 'Carte perdue et rendez-vous vendredi',
      consigne: 'Vous avez perdu votre carte. Demandez son remplacement, précisez le jour du rendez-vous et demandez quel document provisoire présenter au cabinet.',
      modele: 'Bonjour, j’ai perdu ma carte et je souhaite en demander le remplacement. J’ai un rendez-vous vendredi matin. Quel justificatif provisoire puis-je présenter au cabinet d’ici là ? Pourriez-vous me dire comment le récupérer depuis mon espace assuré et quand attendre la nouvelle carte ?',
    },
  },
  {
    document: {
      id: 'securiser-envoi', titre: 'Choisir le bon canal pour transmettre un document', genre: 'panneau',
      texte: 'Dans notre agence, les questions générales sur les horaires peuvent être envoyées par courriel. Pour un document contenant des données de santé, utilisez la rubrique Messages de l’espace sécurisé ou apportez une copie au guichet. La permanence informatique peut vous aider à trouver la rubrique sans consulter votre dossier.',
      questions: [['Quel canal en ligne utiliser pour un document de santé ?', 'Les messages dans l’espace sécurisé', 'Le courriel destiné aux horaires', 'Un groupe de discussion'],
        ['Quelle solution est proposée sans accès en ligne ?', 'Apporter une copie au guichet', 'Publier la photo du document', 'Demander à un voisin de l’envoyer'],
        ['Quel type d’aide la permanence informatique apporte-t-elle ?', 'Elle aide à trouver la rubrique sans consulter le dossier.']],
    },
    ecriture: {
      titre: 'Proposer une façon confidentielle d’envoyer une pièce', a: 'Votre sœur', objet: 'Transmission de la pièce demandée',
      consigne: 'Votre sœur veut vous envoyer une photo de son dossier pour que vous le transfériez. Expliquez pourquoi vous proposez le canal sécurisé et indiquez deux moyens d’obtenir de l’aide.',
      modele: 'Bonjour, je préfère que tu gardes la photo dans ton espace privé, car elle contient des informations de santé. Tu peux utiliser la rubrique Messages de ton espace sécurisé. Si tu ne la retrouves pas, la permanence informatique peut t’orienter, ou tu peux apporter une copie au guichet.',
    },
  },
  {
    document: {
      id: 'relevement-franchise', titre: 'Situer une dépense dans le relevé annuel', genre: 'annonce',
      texte: 'Exemple : au début du mois, 230 CHF ont été imputés à la franchise annuelle de 300 CHF. Un nouveau décompte impute les 70 CHF qui restaient. Le relevé affiche alors 300 CHF de franchise imputée pour l’année. Sur un autre décompte, vérifiez séparément les lignes de quote-part.',
      questions: [['Quel montant restait avant le nouveau décompte ?', '70 CHF', '230 CHF', '300 CHF'],
        ['Quel total de franchise est affiché ensuite ?', '300 CHF', '230 CHF', '370 CHF'],
        ['Quelle ligne doit être lue séparément ?', 'La ligne de quote-part.']],
    },
    ecriture: {
      titre: 'Expliquer l’évolution du relevé de franchise', a: 'Votre partenaire', objet: 'Lecture du relevé annuel',
      consigne: 'Décrivez comment le relevé est passé de 230 CHF à 300 CHF. Expliquez la différence entre le montant annuel affiché et la quote-part d’un autre décompte.',
      modele: 'Nous avions déjà 230 francs imputés à la franchise. Le nouveau décompte y ajoute les 70 francs restants : le relevé arrive donc à 300 francs. Pour connaître la quote-part sur un autre soin, il faut lire sa ligne sur le décompte correspondant.',
    },
  },
  {
    document: {
      id: 'annee-soins', titre: 'Une facture reçue après le changement d’année', genre: 'email', de: 'Service des décomptes', a: 'Catarina Silva',
      texte: 'Le décompte M71 a été publié en janvier. Il concerne une consultation qui a eu lieu le 18 décembre. Pour lire la rubrique annuelle, prenez la date du soin sur le document. Le mois de publication du décompte correspond à une autre information. Si la date des soins vous semble incorrecte, donnez-nous la référence et la date que vous aviez notée.',
      questions: [['Quand le soin indiqué a-t-il eu lieu ?', 'Le 18 décembre', 'Le 18 janvier', 'Le mois suivant la publication'],
        ['Quelle date sert à lire la rubrique annuelle ?', 'La date du soin', 'La date de publication', 'La date du prochain rendez-vous'],
        ['Que donner si la date vous semble incorrecte ?', 'La référence et la date du soin que vous aviez notée.']],
    },
    ecriture: {
      titre: 'Faire vérifier la date d’un soin sur un décompte', a: 'Service des décomptes', objet: 'Date du soin M71', repondre: true,
      consigne: 'Votre quittance indique le 19 décembre tandis que le décompte M71 indique le 18. Expliquez la différence, précisez où vous avez trouvé la seconde date et demandez comment transmettre la quittance.',
      modele: 'Bonjour, le décompte M71 mentionne une consultation le 18 décembre. Sur la quittance remise par le cabinet, je lis le 19 décembre. Pourriez-vous vérifier la date enregistrée ? Je peux vous transmettre la quittance. Merci de m’indiquer par quel canal sécurisé l’envoyer.',
    },
  },
  {
    document: {
      id: 'contrats-separes', titre: 'Comparer deux documents avant de poser une question', genre: 'panneau',
      texte: 'Pour préparer votre entretien, repérez le titre en haut de chaque document. L’assurance obligatoire des soins figure dans la partie Assurance de base. Une assurance complémentaire éventuelle fait l’objet d’un document distinct. Notez à quel document se rapporte chaque question et demandez une réponse écrite si vous comparez plusieurs offres.',
      questions: [['Quel titre chercher pour l’assurance obligatoire ?', 'Assurance de base', 'Assurance complémentaire', 'Options facultatives'],
        ['Pourquoi noter le document lié à chaque question ?', 'Pour distinguer les contrats concernés', 'Pour mélanger leurs conditions', 'Pour choisir un autre rendez-vous'],
        ['Que demander pour garder une trace des explications ?', 'Une réponse écrite.']],
    },
    ecriture: {
      titre: 'Demander deux confirmations écrites sur ses contrats', a: 'Service clientèle', objet: 'Base et complémentaire',
      consigne: 'Vous avez reçu deux documents ensemble. Identifiez celui qui porte les conditions du modèle de base et demandez où lire séparément les conditions de votre éventuelle complémentaire.',
      modele: 'Bonjour, j’ai reçu deux documents avec mon courrier. Je voudrais vérifier si le document intitulé Assurance de base contient toutes les conditions de mon modèle. Pourriez-vous aussi m’indiquer sur quel document distinct je peux vérifier les prestations de ma complémentaire, si j’en ai une ?',
    },
  },
  {
    document: {
      id: 'comparer-modeles', titre: 'Atelier de comparaison des modèles d’assurance', genre: 'publicite',
      texte: 'Mardi à 18 h à la bibliothèque, apprenez à comparer deux modèles de l’assurance de base. La médiatrice utilise des exemples fictifs de primes et de parcours de soins. Elle vous aide à préparer des questions sur le premier interlocuteur à joindre. Venez avec du papier. Aucun document personnel ne sera collecté.',
      questions: [['Quel est le sujet des exemples ?', 'Les primes et les parcours de soins', 'La recherche d’un emploi', 'Les réductions d’impôt'],
        ['Quelle question peut-on préparer ?', 'Qui joindre en premier dans un modèle donné', 'Quel médicament acheter', 'Quel cabinet doit fermer'],
        ['Quel objet les participants doivent-ils apporter ?', 'Du papier.']],
    },
    ecriture: {
      titre: 'Préparer une comparaison entre deux modèles de base', a: 'Service conseil', objet: 'Informations avant de choisir un modèle',
      consigne: 'Demandez par écrit qui contacter en premier pour chacun de deux modèles que vous comparez, où vérifier les exceptions et si le cabinet qui vous suit figure dans le modèle concerné.',
      modele: 'Bonjour, j’hésite entre deux modèles de l’assurance de base. Pourriez-vous préciser qui je dois contacter d’abord dans chacun et où lire les exceptions prévues ? J’aimerais aussi vérifier si mon cabinet habituel fait partie du réseau du second modèle avant de choisir.',
    },
  },
  {
    document: {
      id: 'emploi-couverture-accident', titre: 'Vérifier les dates de couverture après un changement d’emploi', genre: 'email', de: 'Service du personnel', a: 'Gaspard Traoré',
      texte: 'Vous commencez dans notre équipe le 1er septembre. Les informations utiles sur la couverture accidents par le nouvel employeur figurent dans le document daté et signé en pièce jointe. Avant de demander une modification à votre caisse maladie, vérifiez la période avec nous et, si besoin, demandez aussi la confirmation de la fin de couverture à votre ancien employeur.',
      questions: [['Où se trouvent les informations sur la nouvelle couverture ?', 'Dans la pièce jointe', 'Sur le dernier décompte de soins', 'Dans la lettre du canton'],
        ['Que vérifier avant de demander une modification ?', 'La période de couverture', 'Le nom du cabinet', 'Le montant de la quote-part'],
        ['Qui peut confirmer la fin de l’ancienne couverture ?', 'L’ancien employeur.']],
    },
    ecriture: {
      titre: 'Faire confirmer la période de couverture accidents', a: 'Votre ancien service du personnel', objet: 'Date de fin de couverture accidents',
      consigne: 'Vous changez d’employeur en septembre. Demandez la date exacte de fin de la couverture liée à l’ancien emploi et une confirmation écrite avant de contacter la caisse.',
      modele: 'Bonjour, mon nouvel emploi commence le 1er septembre. Avant de demander une modification à ma caisse, je souhaite vérifier la fin de la couverture accidents liée à mon ancien emploi. Pouvez-vous me donner la date exacte et m’envoyer une confirmation écrite pour que je puisse comparer les deux périodes ?',
    },
  },
  {
    document: {
      id: 'nouvelle-adresse', titre: 'Un déménagement à annoncer avec sa date d’effet', genre: 'annonce',
      texte: 'Vous avez déménagé ? Dans notre formulaire, indiquez la nouvelle adresse en entier et le jour où elle devient effective. Si vous gardez temporairement une autre adresse pour le courrier, ajoutez la date de fin. Le formulaire vous invite à vérifier l’adresse de facturation après la confirmation.',
      questions: [['Quelle date accompagne la nouvelle adresse ?', 'Le jour où elle devient effective', 'Le jour de l’ancien emménagement', 'La date d’émission de la carte'],
        ['Quand saisir une date de fin ?', 'Si une autre adresse postale est utilisée temporairement', 'À chaque envoi d’un décompte', 'Avant chaque consultation'],
        ['Qu’est-ce qu’il faut vérifier après la confirmation ?', 'L’adresse de facturation.']],
    },
    ecriture: {
      titre: 'Renseigner un changement d’adresse et de courrier',
      consigne: 'Rania Haddad habite dès le 3 mars au 16, chemin des Acacias, 1227 Carouge. Jusqu’au 10 mars, elle veut recevoir son courrier au 8, rue des Jardins, 1205 Genève. Complétez le formulaire.',
      champs: [['Nom du contact', 'Haddad'], ['Nouvelle adresse', '16, chemin des Acacias, 1227 Carouge'],
        ['Date d’effet', '3 mars'], ['Adresse temporaire de courrier', '8, rue des Jardins, 1205 Genève'], ['Dernier jour de courrier à cette adresse', '10 mars']],
    },
  },
  {
    document: {
      id: 'prime-deux-options', titre: 'Modifier le mode de règlement des primes', genre: 'panneau',
      texte: 'Dans notre espace assuré, la rubrique Factures affiche l’état de chaque facture. Pour activer un nouveau mode de règlement, choisissez Paiements et lisez la date de début indiquée. Une facture déjà émise reste visible avec ses propres instructions. Vérifiez s’il faut régler cette facture séparément avant le premier paiement automatique.',
      questions: [['Où activer un nouveau mode de règlement ?', 'Dans Paiements', 'Dans Cartes', 'Dans Documents de soins'],
        ['Que garde une facture déjà émise ?', 'Ses propres instructions', 'Les instructions du mois suivant', 'Le nom de tous les contrats'],
        ['Que vérifier avant le premier paiement automatique ?', 'Si une facture doit être réglée séparément.']],
    },
    ecriture: {
      titre: 'Vérifier un paiement pendant un changement de mode', a: 'Service des primes', objet: 'Facture de mars et nouveau mode de règlement',
      consigne: 'Votre nouveau mode est indiqué à partir d’avril. La facture de mars est encore ouverte. Demandez comment la régler et comment vérifier que le même mois ne sera pas payé deux fois.',
      modele: 'Bonjour, j’ai activé un nouveau mode de règlement qui débute en avril. La facture de mars apparaît encore ouverte. Pourriez-vous me confirmer comment je dois la régler et où je pourrai vérifier les paiements déjà reçus ? Je voudrais éviter un double règlement.',
    },
  },
  {
    document: {
      id: 'changer-rdv-langue', titre: 'Un rendez-vous avec aide linguistique', genre: 'email', de: 'Accueil social', a: 'Sofia Latif',
      texte: 'Nous vous proposons jeudi à 16 h pour préparer vos questions à la caisse. Nous pouvons prévoir un appui en français facile ou vérifier la disponibilité d’un interprète. Pour modifier le rendez-vous et demander une langue précise, répondez avant mardi soir. Pour ce premier échange, une liste de questions suffit.',
      questions: [['Que vérifie l’accueil si nécessaire ?', 'La disponibilité d’un interprète', 'Le calcul de la franchise', 'L’envoi de la nouvelle carte'],
        ['Quand répondre en cas de modification ?', 'Avant mardi soir', 'Jeudi après le rendez-vous', 'Vendredi matin'],
        ['Que suffit-il d’apporter au premier échange ?', 'Une liste de questions.']],
    },
    ecriture: {
      titre: 'Demander un autre horaire avec un appui linguistique', a: 'Accueil social', objet: 'Rendez-vous pour préparer mes questions', repondre: true,
      consigne: 'Jeudi à 16 h ne vous convient pas. Proposez deux créneaux, demandez un appui linguistique et précisez les deux sujets que vous voulez aborder.',
      modele: 'Bonjour, jeudi à 16 h je travaille. Je suis disponible vendredi dès 14 h ou lundi matin. Si possible, je souhaiterais un appui en français facile. Je préparerai deux questions : l’une sur ma facture de prime et l’autre sur la ligne de franchise d’un décompte.',
    },
  },
  {
    document: {
      id: 'avancement-demande', titre: 'Distinguer réception et traitement d’une demande', genre: 'whatsapp', de: 'Kamila',
      texte: 'J’ai reçu un accusé de réception pour la demande de copie : elle porte le numéro H54. Dans l’espace assuré, le statut indique toujours « en cours ». Le message précise qu’un avis distinct sera envoyé quand la copie sera prête. Je vais garder le numéro H54 pour une relance, si je n’ai rien reçu avant mon déplacement.',
      questions: [['Que confirme le premier message ?', 'La réception de la demande', 'L’expédition de la copie', 'La fermeture du dossier'],
        ['Quel statut est encore affiché ?', 'En cours', 'Terminé', 'Rejeté'],
        ['Quelle référence Kamila gardera-t-elle ?', 'H54']],
    },
    ecriture: {
      titre: 'Relancer une demande de copie sans rouvrir un dossier', a: 'Service des documents', objet: 'Suivi de la demande H54',
      consigne: 'Vous partez lundi et la copie n’est pas encore prête. Utilisez la référence existante. Demandez si la copie sera disponible à temps et comment y accéder à distance.',
      modele: 'Bonjour, je vous écris au sujet de la demande de copie H54, toujours indiquée en cours. Je me déplace dès lundi. Pourriez-vous me dire si la copie sera disponible avant mon départ et si je pourrai la télécharger à distance depuis mon espace assuré ?',
    },
  },
  {
    document: {
      id: 'attestation-bonnes-dates', titre: 'Demander une attestation portant sur la bonne période', genre: 'annonce',
      texte: 'Pour obtenir une attestation, sélectionnez son usage et la période voulue. Une attestation de couverture indique si vous êtes assuré pour la période mentionnée. Un relevé de primes payées indique les versements enregistrés. Si vous préparez un dossier administratif, demandez à l’organisme qui reçoit le document lequel des deux il attend.',
      questions: [['Quel document sert à confirmer qu’une personne est assurée ?', 'Une attestation de couverture', 'Un relevé de primes payées', 'Un formulaire de changement d’adresse'],
        ['Que présente le relevé de primes ?', 'Les versements enregistrés', 'Le nom des soignants', 'Les rendez-vous à venir'],
        ['À qui vérifier quel document est attendu ?', 'À l’organisme qui reçoit le dossier.']],
    },
    ecriture: {
      titre: 'Saisir une demande d’attestation pour une période passée',
      consigne: 'Hana Ndiaye a besoin d’une attestation de couverture du 1er janvier au 30 juin, à remettre à un service communal. Elle veut la télécharger plutôt que la recevoir par la poste. Complétez la fiche.',
      champs: [['Nom', 'Ndiaye'], ['Document demandé', 'Attestation de couverture'], ['Début de la période', '1er janvier'],
        ['Fin de la période', '30 juin'], ['Mode de remise', 'Téléchargement']],
    },
  },
  {
    document: {
      id: 'demande-information-voyage', titre: 'Les questions à poser avant un séjour à l’étranger', genre: 'affiche',
      texte: 'Avant un séjour à l’étranger, préparez la destination et les dates. Vérifiez auprès de votre assureur le justificatif à présenter et les conditions de prise en charge qui s’appliquent au voyage. Un atelier de la maison de quartier aide à formuler ces questions. Chaque personne vérifie ensuite les réponses pour sa propre situation.',
      questions: [['Quelles données préparer sur le voyage ?', 'La destination et les dates', 'La profession et l’âge', 'Le moyen de transport et le prix du billet'],
        ['Qui peut confirmer les conditions de prise en charge ?', 'L’assureur', 'La maison de quartier', 'La compagnie de transport'],
        ['Quel est le rôle de l’atelier ?', 'Aider à formuler les questions.']],
    },
    ecriture: {
      titre: 'Demander les documents à emporter pour un séjour', a: 'Service clientèle', objet: 'Justificatif pour un séjour au Portugal',
      consigne: 'Vous allez au Portugal du 4 au 14 août. Demandez quel document emporter, qui contacter sur place si une question se pose et où lire les conditions qui s’appliquent.',
      modele: 'Bonjour, je séjournerai au Portugal du 4 au 14 août. Quel justificatif d’assurance dois-je emporter ? Pourriez-vous aussi m’indiquer qui contacter si une question se pose pendant le séjour et où lire les conditions de prise en charge applicables à mon voyage ?',
    },
  },
  {
    document: {
      id: 'service-accessible', titre: 'Choisir un accueil accessible pour relire un dossier', genre: 'affiche',
      texte: 'L’accueil sur rendez-vous se trouve au rez-de-chaussée. Les visiteurs peuvent demander une table accessible et un rendez-vous plus long au moment de réserver. Une boucle d’écoute est aussi disponible dans la petite salle. L’entrée de la rue des Tilleuls est de plain-pied. L’autre entrée a trois marches.',
      questions: [['Par quelle entrée peut-on arriver sans marche ?', 'Par la rue des Tilleuls', 'Par la porte arrière', 'Par le quai'],
        ['Quand demander une table accessible ?', 'Au moment de réserver', 'Seulement après l’entretien', 'À la réception du décompte'],
        ['Dans quelle salle trouve-t-on une boucle d’écoute ?', 'Dans la petite salle.']],
    },
    ecriture: {
      titre: 'Demander les adaptations d’un rendez-vous à la caisse', a: 'Accueil de la caisse', objet: 'Conditions d’accueil pour mon rendez-vous',
      consigne: 'Vous avez besoin d’une salle calme avec une boucle d’écoute. Demandez de la réserver, expliquez que vous souhaitez relire deux documents et demandez une confirmation écrite.',
      modele: 'Bonjour, pour mon rendez-vous du jeudi, j’aimerais disposer de la petite salle avec boucle d’écoute. Je souhaite relire avec vous une facture de prime et un décompte de soins. Pourriez-vous me confirmer par écrit que la salle est disponible, ainsi que l’heure exacte de l’entretien ?',
    },
  },
  {
    document: {
      id: 'releve-banque', titre: 'Rapprocher un reçu et une facture ouverte', genre: 'whatsapp', de: 'Mathis',
      texte: 'La facture de mai apparaît encore ouverte, mais je vois bien un paiement dans mon relevé bancaire. Je dois vérifier la date, le montant et la référence utilisée. Je garderai une copie du justificatif avant de contacter le service. Je masquerai les autres opérations si on me demande de transmettre la preuve.',
      questions: [['Quelle indication ne correspond pas au relevé bancaire ?', 'La facture apparaît encore ouverte', 'Le montant est indiqué deux fois sur la facture', 'La caisse a renvoyé le paiement'],
        ['Quels éléments Mathis veut-il comparer ?', 'La date, le montant et la référence', 'Le solde et le code secret', 'La période et le prix des soins'],
        ['Que fera-t-il des autres opérations s’il envoie une preuve ?', 'Il les masquera.']],
    },
    ecriture: {
      titre: 'Faire retrouver un règlement sans exposer son relevé complet', a: 'Service de facturation', objet: 'Paiement de mai, référence P05',
      consigne: 'Vous avez réglé 295 CHF le 5 mai avec la référence P05. La facture apparaît toujours ouverte. Demandez si le paiement peut être retrouvé et proposez un justificatif limité à cette opération.',
      modele: 'Bonjour, la facture de mai apparaît comme ouverte. Mon relevé indique pourtant un paiement de 295 francs le 5 mai, avec la référence P05. Pouvez-vous vérifier l’enregistrement de cette opération ? Si nécessaire, je peux transmettre un justificatif qui ne montre que ce paiement.',
    },
  },
  {
    document: {
      id: 'questions-atelier-budget', titre: 'Anonymiser un support pour un atelier budget', genre: 'publicite',
      texte: 'Apprenez à distinguer ce que vous payez tous les mois des frais qui dépendent des soins. L’atelier utilise des cas fictifs en petits groupes. Vous pouvez apporter une question personnelle sans joindre le document, ou copier la ligne utile après avoir retiré les noms, les références et les coordonnées.',
      questions: [['Sur quoi les groupes s’exercent-ils ?', 'Sur des cas fictifs', 'Sur les contrats de tous les participants', 'Sur les dossiers conservés par les médecins'],
        ['Que retirer avant de montrer une ligne ?', 'Les noms, les références et les coordonnées', 'Les mots utiles à la question', 'Le titre de l’atelier'],
        ['Quel thème compare l’atelier ?', 'Les dépenses régulières et les frais liés aux soins.']],
    },
    ecriture: {
      titre: 'Préparer une question anonymisée pour l’atelier', a: 'Animatrice de l’atelier', objet: 'Une ligne à expliquer pendant l’atelier',
      consigne: 'Vous voulez comprendre pourquoi une dépense de soins apparaît en plus de la prime. Décrivez le doute en gardant les montants 310 CHF et 45 CHF, sans nom, adresse ni référence.',
      modele: 'Bonjour, pour l’atelier, j’aimerais comprendre un exemple avec deux documents. Le premier indique une prime de 310 francs pour le mois. Le second indique 45 francs à charge après une consultation. Pourrions-nous voir comment distinguer ces deux dépenses dans le budget ?',
    },
  },
]

export function caisseDocuments(theme: string) {
  return societeBankDocuments('assurance-maladie', theme, situations, 'A2-B1')
}
