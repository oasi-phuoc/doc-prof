import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'net-et-versement', titre: 'Lire le net et le montant effectivement versé', genre: 'panneau',
      texte: 'Exemple fictif pour juin.\nSalaire brut : 4 320 CHF.\nTotal des cotisations déduites : 410 CHF.\nSalaire net : 3 910 CHF.\nRemboursement d’un billet de train professionnel : 24 CHF.\nTotal versé : 3 934 CHF.\nLe remboursement figure sur une ligne séparée après le salaire net.',
      questions: [['Quel montant est indiqué comme salaire net ?', '3 910 CHF', '3 934 CHF', '4 320 CHF'],
        ['Pourquoi le total versé dépasse-t-il le net ?', 'Un remboursement de 24 CHF a été ajouté', 'Les cotisations ont été ajoutées', 'Le salaire brut a été versé'],
        ['Quel était le montant du salaire brut ?', '4 320 CHF.']],
    },
    ecriture: {
      titre: 'Expliquer un écart entre le net et le virement', a: 'Collègue', objet: 'Les deux montants du décompte de juin',
      consigne: 'Votre collègue ne comprend pas l’écart entre le net et le virement dans l’exemple. Expliquez les trois lignes utiles, puis indiquez comment vérifier si son propre remboursement apparaît aussi après le net.',
      modele: 'Dans l’exemple, le net est de 3 910 francs. Le virement atteint 3 934 francs parce que le billet de train de 24 francs est remboursé sur une ligne séparée. Sur ta fiche, cherche une ligne de remboursement et vérifie si elle est comprise dans le total versé.',
    },
  },
  {
    document: {
      id: 'heures-validees', titre: 'Retrouver les heures prises en compte à la clôture', genre: 'email', de: 'Suivi du temps', a: 'Iris Laurent',
      texte: 'Le relevé d’avril a été arrêté le 25. Les heures validées avant cette date figurent dans le calcul de ce mois. La permanence du 27 apparaît dans le suivi de mai avec le statut « à vérifier ». Si la durée saisie ne correspond pas à votre relevé, transmettez la date et les heures exactes à la personne responsable.',
      questions: [['Quel jour le relevé d’avril a-t-il été arrêté ?', 'Le 25', 'Le 27', 'Le dernier jour de mai'],
        ['Dans quel suivi apparaît la permanence du 27 ?', 'Dans le suivi de mai', 'Dans le suivi d’avril', 'Dans le certificat annuel'],
        ['Quelles données transmettre si la durée est incorrecte ?', 'La date et les heures exactes.']],
    },
    ecriture: {
      titre: 'Faire corriger les heures d’une permanence', a: 'Suivi du temps', objet: 'Permanence du 27 avril', repondre: true,
      consigne: 'Vous avez travaillé de 14 h à 18 h le 27, mais le relevé retient trois heures. Décrivez la différence, précisez le suivi concerné et demandez quand vous pourrez relire sa version validée.',
      modele: 'Bonjour, dans le suivi de mai, la permanence du 27 avril compte trois heures. J’ai travaillé de 14 h à 18 h, soit quatre heures. Pourriez-vous vérifier la durée enregistrée et m’indiquer quand je pourrai consulter la version validée avant la clôture ?',
    },
  },
  {
    document: {
      id: 'taux-horaire-calcul', titre: 'Relire un décompte au taux horaire', genre: 'panneau',
      texte: 'Exemple d’exercice.\nHeures ordinaires validées : 72 h.\nTarif brut de l’exemple : 25 CHF par heure.\nSalaire brut lié à ces heures : 1 800 CHF.\nTotal des déductions : 160 CHF.\nSalaire net de l’exemple : 1 640 CHF.\nLe relevé d’heures sert de support si une durée doit être vérifiée.',
      questions: [['Quel nombre d’heures est pris en compte ?', '72 h', '25 h', '160 h'],
        ['Comment obtient-on le brut de l’exemple ?', 'On multiplie 72 heures par 25 CHF', 'On ajoute les déductions au tarif', 'On divise les heures par le tarif'],
        ['Quel document consulter pour vérifier la durée ?', 'Le relevé d’heures.']],
    },
    ecriture: {
      titre: 'Documenter un calcul de salaire horaire fictif',
      consigne: 'Dans une autre simulation au même tarif de 25 CHF, Lina Meier a 80 heures validées et 180 CHF de déductions. Indiquez le tarif, le brut calculé et le net restant.',
      champs: [['Nom', 'Meier'], ['Heures validées', '80 h'], ['Tarif horaire brut', '25 CHF'], ['Brut calculé', '2 000 CHF'],
        ['Déductions', '180 CHF'], ['Net calculé', '1 820 CHF']],
    },
  },
  {
    document: {
      id: 'mois-entree', titre: 'Vérifier la période du premier mois de travail', genre: 'email', de: 'Service des salaires', a: 'Sacha Mendes',
      texte: 'Votre premier salaire concerne la période du 12 au 30 septembre, car votre contrat a commencé le 12. Le montant inscrit tient compte de cette période. Le décompte d’octobre couvrira le mois entier si les données restent les mêmes. Vérifiez d’abord les dates en haut du document avant de comparer les deux montants.',
      questions: [['Quelle période le premier décompte couvre-t-il ?', 'Du 12 au 30 septembre', 'Tout le mois de septembre', 'Du 12 septembre au 12 octobre'],
        ['Quel mois de l’exemple couvrira une période entière ?', 'Octobre', 'Septembre', 'Août'],
        ['Quel élément vérifier avant toute comparaison ?', 'Les dates de la période en haut du décompte.']],
    },
    ecriture: {
      titre: 'Faire confirmer les dates prises en compte au début du contrat', a: 'Service des salaires', objet: 'Période portée sur mon premier salaire', repondre: true,
      consigne: 'Votre contrat indique un début le 12 septembre et votre premier décompte indique le 14. Citez les deux dates et demandez une vérification des jours pris en compte.',
      modele: 'Bonjour, mon contrat indique que j’ai commencé le 12 septembre, alors que mon premier décompte affiche une période à partir du 14. Pourriez-vous vérifier la date utilisée pour le calcul et me confirmer quels jours ont été pris en compte avant que je compare ce montant avec celui d’octobre ?',
    },
  },
  {
    document: {
      id: 'taux-changement', titre: 'Repérer la date d’un changement de taux', genre: 'annonce',
      texte: 'Cas fictif. Le taux d’activité de Maël passe de 60 % à 80 % le 16 mai. Le décompte de mai présente deux périodes. Le document de juin mentionne un seul taux de 80 %. Pour relire la transition, comparez le contrat modifié et les dates des deux périodes visibles sur la fiche de mai.',
      questions: [['Quand le taux passe-t-il à 80 % ?', 'Le 16 mai', 'Le 1er juin', 'Le 1er mai'],
        ['Quel mois présente deux périodes distinctes ?', 'Mai', 'Juin', 'Avril'],
        ['Avec quel document comparer la fiche de mai ?', 'Le contrat modifié.']],
    },
    ecriture: {
      titre: 'Demander une ventilation du mois où le taux change', a: 'Service des salaires', objet: 'Taux d’activité et périodes de mai',
      consigne: 'Votre contrat prévoit un nouveau taux à partir du 16 mai. Sur le décompte, vous ne voyez qu’un taux pour le mois entier. Demandez quelles dates ont été prises en compte et comment lire la transition.',
      modele: 'Bonjour, le contrat modifié indique un changement de taux le 16 mai. Sur le décompte de mai, je ne vois qu’un seul pourcentage. Pouvez-vous préciser la période à laquelle il correspond et me dire où vérifier la part calculée avant et après le changement ?',
    },
  },
  {
    document: {
      id: 'rappel-deux-versions', titre: 'Lire un décompte corrigé sans perdre son historique', genre: 'whatsapp', de: 'Ana',
      texte: 'La seconde version de juin vient d’arriver. Elle est datée du 6 juillet et porte la mention « version corrigée ». La première reste dans mes archives. La correction concerne la ligne « rappel d’heures ». Le service des salaires propose d’expliquer l’écart en citant la date des deux versions.',
      questions: [['Comment reconnaître la seconde version ?', 'Elle est datée du 6 juillet et marquée « version corrigée »', 'Elle est rangée dans le dossier de mai', 'Elle porte un autre nom d’employeur'],
        ['Quelle ligne a été corrigée ?', 'Rappel d’heures', 'Frais de train', 'Adresse'],
        ['Quelles informations comparer avant de poser une question ?', 'Les dates des deux versions.']],
    },
    ecriture: {
      titre: 'Demander comment lire une fiche corrigée et son virement', a: 'Service des salaires', objet: 'Version corrigée de juin',
      consigne: 'Vous avez reçu la version corrigée du 6 juillet. Demandez si le rappel d’heures a été inclus dans le virement déjà visible ou si une autre opération est prévue.',
      modele: 'Bonjour, j’ai bien reçu la version corrigée de juin datée du 6 juillet. Je vois que la ligne « rappel d’heures » a changé. Pourriez-vous m’indiquer si cette différence est comprise dans le virement déjà effectué ou si je dois attendre un versement séparé ?',
    },
  },
  {
    document: {
      id: 'billet-justificatif', titre: 'Anticiper le circuit d’un remboursement de déplacement', genre: 'panneau',
      texte: 'Pour les déplacements demandés par l’équipe, ajoutez le billet à la demande de remboursement. Indiquez la date, le trajet et le motif professionnel. La responsable vérifie la demande avant transmission. Le statut « reçu » indique que la pièce est arrivée. Le statut « validé » confirme que le contrôle a été effectué.',
      questions: [['Quel justificatif ajouter ?', 'Le billet', 'Le certificat annuel de salaire', 'La carte d’assurance'],
        ['Qu’est-ce que le statut « reçu » signifie ?', 'Que la pièce est arrivée', 'Que le montant a été remboursé', 'Que la vérification est terminée'],
        ['Qui vérifie la demande avant transmission ?', 'La responsable.']],
    },
    ecriture: {
      titre: 'Remplir un dossier de remboursement de train',
      consigne: 'Alma Ruiz a pris le train de Sion à Vevey le 9 novembre pour une réunion d’équipe demandée par sa responsable. Le billet coûte 32 CHF. Complétez le formulaire de remboursement.',
      champs: [['Nom', 'Ruiz'], ['Date', '9 novembre'], ['Trajet', 'Sion à Vevey'], ['Motif professionnel', 'Réunion d’équipe'],
        ['Montant du billet', '32 CHF']],
    },
  },
  {
    document: {
      id: 'indemnite-eligibilite', titre: 'Comprendre le mois de rattachement d’une indemnité', genre: 'email', de: 'Administration du personnel', a: 'Rania Diallo',
      texte: 'L’indemnité d’intervention de cet exercice se rapporte au travail effectué en mai. Elle a été calculée après la clôture et apparaît sur le décompte de juin, avec la mention « intervention mai ». La période du travail et le mois du versement sont donc présentés séparément. Utilisez ces deux repères si vous avez une question.',
      questions: [['Quand le travail donnant droit à l’indemnité a-t-il eu lieu ?', 'En mai', 'En juin', 'En juillet'],
        ['Sur quel décompte la ligne apparaît-elle ?', 'Sur celui de juin', 'Sur celui de mai', 'Sur le relevé annuel précédent'],
        ['Quels mois indiquer pour une question sur cette ligne ?', 'Le mois du travail et le mois du versement.']],
    },
    ecriture: {
      titre: 'Rapprocher une intervention et le mois où elle a été payée', a: 'Administration du personnel', objet: 'Indemnité intervention mai', repondre: true,
      consigne: 'La fiche de juin indique une indemnité « intervention mai ». Vous avez effectué deux interventions en mai. Demandez à quelle intervention correspond cette ligne et si une autre figure dans le suivi.',
      modele: 'Bonjour, mon décompte de juin indique « intervention mai ». J’ai assuré deux interventions, les 5 et 19 mai. Pourriez-vous confirmer laquelle est comprise dans cette ligne et m’indiquer où voir le statut de la seconde ? Je pourrai ainsi comparer le suivi des deux dates.',
    },
  },
  {
    document: {
      id: 'treizieme-exemple', titre: 'Repérer un versement annuel défini dans un exemple', genre: 'annonce',
      texte: 'Exemple de contrat fictif. La clause prévoit un treizième salaire versé en deux parties, en juin et en décembre. Le décompte de juin présente une ligne séparée pour la première partie. Pour savoir ce qui s’applique dans un autre emploi, lisez la clause de rémunération et demandez une précision au service du personnel.',
      questions: [['Quand la première partie est-elle versée dans cet exemple ?', 'En juin', 'En janvier', 'En décembre'],
        ['Comment apparaît cette première partie sur la fiche ?', 'Sur une ligne séparée', 'Dans les frais de déplacement', 'Sur un document bancaire uniquement'],
        ['Quel passage examiner pour vérifier un autre cas ?', 'La clause de rémunération du contrat.']],
    },
    ecriture: {
      titre: 'Faire préciser une clause de versement dans son propre contrat', a: 'Service du personnel', objet: 'Périodes de versement dans la clause de rémunération',
      consigne: 'Votre contrat mentionne un treizième salaire sans vous permettre d’identifier les mois de versement. Demandez sur quelle page vérifier le calendrier et comment retrouver la ligne sur la fiche de salaire.',
      modele: 'Bonjour, la clause de rémunération de mon contrat mentionne un treizième salaire. Je n’arrive pas à savoir à quel moment il est versé. Pourriez-vous m’indiquer où trouver le calendrier applicable à mon contrat et comment reconnaître la ligne correspondante sur la fiche du mois concerné ?',
    },
  },
  {
    document: {
      id: 'absence-et-calendrier', titre: 'Rapprocher une absence et la rubrique du relevé', genre: 'panneau',
      texte: 'Dans le relevé d’exercice, la journée du 14 a la mention « congé validé ». La matinée du 19 est provisoirement classée « à vérifier ». Le responsable doit préciser son statut avant la clôture. Comparez le calendrier de l’équipe et la confirmation du congé pour signaler un éventuel écart.',
      questions: [['Quelle date porte la mention « congé validé » ?', 'Le 14', 'Le 19', 'Le jour de clôture'],
        ['Quel est le statut de la matinée du 19 ?', 'À vérifier', 'Congé validé', 'Déjà corrigé'],
        ['Quels documents permettent de signaler un écart ?', 'Le calendrier et la confirmation du congé.']],
    },
    ecriture: {
      titre: 'Faire compléter le statut d’une absence enregistrée', a: 'Responsable du suivi', objet: 'Matinée du 19 sur le relevé',
      consigne: 'La matinée du 19 est marquée « à vérifier ». Vous aviez reçu la confirmation du congé. Indiquez sa date, rappelez ce que montre le relevé et demandez quand le statut pourra être confirmé.',
      modele: 'Bonjour, la matinée du 19 figure encore avec le statut « à vérifier » sur mon relevé. J’ai reçu la confirmation du congé le 8. Pourriez-vous comparer cette confirmation au calendrier de l’équipe et m’indiquer quand le statut définitif sera disponible avant la clôture ?',
    },
  },
  {
    document: {
      id: 'virement-identifiant', titre: 'Rapprocher un versement avec deux montants du même mois', genre: 'whatsapp', de: 'Jérémy',
      texte: 'J’ai reçu deux versements en octobre. Le premier porte la référence du salaire mensuel. Le second reprend le numéro de ma note de déplacement. Je vais comparer le montant et le libellé avant de demander à l’administration où chacun apparaît sur la fiche. La date bancaire seule ne suffit pas à les distinguer.',
      questions: [['Qu’est-ce que le premier versement indique ?', 'La référence du salaire mensuel', 'Le numéro de note de déplacement', 'Un rappel du mois de novembre'],
        ['Quelle donnée est insuffisante à elle seule ?', 'La date bancaire', 'Le motif accompagné du montant', 'La référence de la note'],
        ['Que va comparer Jérémy avant de contacter l’administration ?', 'Le montant et le libellé de chaque versement.']],
    },
    ecriture: {
      titre: 'Identifier deux virements et poser une question sur la fiche', a: 'Administration du personnel', objet: 'Correspondance entre la fiche et deux virements',
      consigne: 'Vous voyez 3 850 CHF avec le libellé « salaire octobre » et 46 CHF avec la référence F61. Demandez à quelles lignes correspondent les deux versements et si F61 est repris sur votre fiche ou sur un justificatif séparé.',
      modele: 'Bonjour, j’ai reçu deux virements en octobre. Le premier indique « salaire octobre », pour 3 850 francs. Le second est de 46 francs avec la référence F61. Pouvez-vous m’indiquer à quelles lignes ces montants correspondent et sur quel document je retrouverai le versement F61 ?',
    },
  },
  {
    document: {
      id: 'coordonnees-paie', titre: 'Changer ses coordonnées de paiement par le bon canal', genre: 'panneau',
      texte: 'Pour modifier les coordonnées de versement, utilisez la rubrique Données de paiement de l’espace du personnel. La demande reste en attente jusqu’à sa vérification. Le service vous indique le premier mois visé par la nouvelle instruction. Pour une question d’accès, écrivez au support sans transmettre vos coordonnées bancaires dans le courriel.',
      questions: [['Dans quelle rubrique faire le changement ?', 'Données de paiement', 'Archives des horaires', 'Annuaire du personnel'],
        ['Que signifie le statut « en attente » ?', 'La demande doit encore être vérifiée', 'Le virement a déjà changé', 'L’ancien salaire a été annulé'],
        ['Quel repère le service confirmera-t-il ?', 'Le premier mois concerné par le changement.']],
    },
    ecriture: {
      titre: 'Vérifier à partir de quel mois le compte a été changé', a: 'Service des salaires', objet: 'Mois d’effet de la modification',
      consigne: 'Vous avez déposé une demande de changement lundi. Elle est encore en attente. Demandez quel mois sera concerné et comment voir la confirmation sans écrire vos coordonnées bancaires dans le message.',
      modele: 'Bonjour, j’ai déposé lundi une demande de modification des coordonnées de versement dans l’espace du personnel. Le statut indique encore « en attente ». Pouvez-vous me dire à partir de quel mois le changement pourrait s’appliquer et où lire la confirmation après la vérification ?',
    },
  },
  {
    document: {
      id: 'portail-aide', titre: 'Ouvrir le bon mois quand un décompte est archivé', genre: 'email', de: 'Assistance du portail', a: 'Noé Berset',
      texte: 'Le portail affiche les six derniers décomptes dans la rubrique Récents. Pour un mois plus ancien, choisissez Archives puis l’année souhaitée. Utilisez le filtre des mois avant de lancer une demande de copie. En cas de difficulté de connexion, le support peut expliquer les étapes sans vous demander votre mot de passe.',
      questions: [['Où trouver un décompte plus ancien ?', 'Dans Archives', 'Dans Récents', 'Dans Messagerie de groupe'],
        ['Quel filtre utiliser après avoir choisi l’année ?', 'Le filtre des mois', 'Le filtre des bureaux', 'Le filtre des cotisations'],
        ['Quelle information n’est pas demandée par le support ?', 'Le mot de passe.']],
    },
    ecriture: {
      titre: 'Décrire un blocage dans les archives du portail', a: 'Assistance du portail', objet: 'Filtre des mois dans Archives', repondre: true,
      consigne: 'Vous voyez l’année recherchée mais le filtre des mois est vide. Décrivez les deux étapes déjà effectuées, indiquez que vous cherchez la fiche de mars et demandez comment poursuivre.',
      modele: 'Bonjour, j’ai ouvert Archives et sélectionné l’année du décompte. La liste des mois reste vide, alors que je cherche la fiche de mars. Pourriez-vous me dire si je dois modifier un autre filtre ou si le service peut déposer une copie dans mon espace sécurisé ?',
    },
  },
  {
    document: {
      id: 'certificat-annuel', titre: 'Choisir entre une fiche mensuelle et le certificat annuel', genre: 'affiche',
      texte: 'Le service des salaires met à disposition un décompte pour chaque mois et un certificat pour l’année. Le décompte mensuel permet de retrouver les éléments d’un mois précis. Le certificat annuel résume les informations déclarées pour l’année. Vérifiez lequel est demandé avant de télécharger une pièce pour votre dossier.',
      questions: [['Quel document utiliser pour vérifier une retenue de juillet ?', 'Le décompte mensuel de juillet', 'Le certificat annuel seul', 'Le tableau des horaires'],
        ['Que présente le certificat annuel ?', 'Les informations déclarées pour l’année', 'La liste des rendez-vous du mois', 'Les clés du portail'],
        ['Que vérifier avant de transmettre une pièce ?', 'Quel document est demandé.']],
    },
    ecriture: {
      titre: 'Confirmer la pièce attendue avant d’envoyer un dossier', a: 'Service chargé du dossier', objet: 'Certificat annuel ou fiche mensuelle',
      consigne: 'Votre dossier exige une preuve de salaire, sans indiquer le type de pièce ni la période. Expliquez quels documents vous avez et demandez lesquels sont acceptés, pour quelle année ou quel mois.',
      modele: 'Bonjour, votre demande mentionne une preuve de salaire sans préciser la période. Je dispose du certificat annuel et de mes fiches mensuelles. Pourriez-vous me dire quel document vous attendez ? Si un décompte mensuel suffit, merci de préciser le ou les mois à joindre au dossier.',
    },
  },
  {
    document: {
      id: 'verification-cotisations', titre: 'Retrouver le contact d’une question sur deux retenues', genre: 'panneau',
      texte: 'Sur le document d’exercice, la rubrique « Déductions » comprend une ligne AVS/AI/APG et une ligne de prévoyance professionnelle. Pour une question sur un montant affiché, commencez par le service des salaires. Pour obtenir le certificat de prévoyance professionnelle, utilisez le contact de la caisse de pension.',
      questions: [['Quelles lignes sont dans « Déductions » ?', 'AVS/AI/APG et prévoyance professionnelle', 'Brut et net', 'Salaire de base et frais de repas'],
        ['Qui interroger sur un montant affiché ?', 'Le service des salaires', 'Le guichet communal', 'Le centre médical'],
        ['Quelle institution fournit le certificat de prévoyance ?', 'La caisse de pension.']],
    },
    ecriture: {
      titre: 'Préparer deux questions pour les interlocuteurs concernés', a: 'Votre collègue', objet: 'Vérification de retenue et certificat',
      consigne: 'Expliquez à votre collègue qui peut vérifier le montant d’une retenue de mai et qui peut fournir le certificat de prévoyance. Indiquez l’information à préparer pour chaque demande.',
      modele: 'Pour vérifier le montant de la retenue, contacte le service des salaires avec le mois de mai et le libellé exact. Pour obtenir le certificat de prévoyance, adresse-toi à la caisse de pension. Indique l’année du certificat et vérifie le canal proposé pour recevoir ce document.',
    },
  },
  {
    document: {
      id: 'avance-rappel', titre: 'Lire une avance déjà versée dans le décompte du mois', genre: 'annonce',
      texte: 'Exemple fictif. Le net calculé pour novembre est de 3 470 CHF. Une avance de 500 CHF a déjà été versée le 12 novembre. Il reste donc 2 970 CHF à verser à la fin du mois. La fiche distingue l’avance du total des cotisations. Les deux virements de l’exemple atteignent ensemble le net calculé.',
      questions: [['Quel montant a déjà été versé ?', '500 CHF', '2 970 CHF', '3 470 CHF'],
        ['Combien reste-t-il à verser ?', '2 970 CHF', '3 470 CHF', '500 CHF'],
        ['Quel total donnent les deux virements ensemble ?', '3 470 CHF.']],
    },
    ecriture: {
      titre: 'Résumer le lien entre une avance et le solde du salaire', a: 'Collègue', objet: 'Lecture du solde de novembre',
      consigne: 'Résumez l’exercice pour un collègue. Citez le net, l’avance et le solde. Expliquez où relire l’avance sur la fiche et comment vérifier que les deux virements correspondent au calcul.',
      modele: 'Le net de novembre est de 3 470 francs. Comme une avance de 500 francs a été versée le 12 novembre, le solde est de 2 970 francs. Sur la fiche, vérifie la ligne séparée de l’avance. En additionnant les deux versements, tu retrouves le net.',
    },
  },
  {
    document: {
      id: 'montant-entreprise', titre: 'Distinguer salaire brut et coût pour l’employeur', genre: 'affiche',
      texte: 'Dans l’exemple de formation, le brut est de 3 800 CHF. Le décompte retire 360 CHF de cotisations à la charge de la personne. Les contributions indiquées dans la partie Employeur figurent à titre d’information et sont supportées par l’entreprise. Pour retrouver le net de cet exercice, déduisez du brut les 360 CHF qui concernent la personne.',
      questions: [['Quel chiffre faut-il retirer du brut dans cet exemple ?', '360 CHF', '3 800 CHF', '3 440 CHF'],
        ['Qui supporte les montants de la partie Employeur ?', 'L’entreprise', 'La personne salariée', 'Le service du canton'],
        ['Quel net obtient-on dans cet exercice ?', '3 440 CHF.']],
    },
    ecriture: {
      titre: 'Expliquer pourquoi deux rubriques de cotisations figurent sur l’exemple', a: 'Votre binôme', objet: 'Cotisations de la personne et de l’entreprise',
      consigne: 'Votre binôme a retranché les montants des deux rubriques pour calculer le net. Expliquez quel total déduire dans cet exemple et justifiez le résultat avec les chiffres donnés.',
      modele: 'Dans cet exemple, je déduis seulement les 360 francs indiqués à la charge de la personne. Les contributions de la rubrique Employeur sont présentées pour information et payées par l’entreprise. Le net calculé s’obtient donc en retirant 360 francs du brut de 3 800 francs, soit 3 440 francs.',
    },
  },
  {
    document: {
      id: 'copies-demandees', titre: 'Préparer seulement les décomptes demandés', genre: 'email', de: 'Accueil du dossier', a: 'Amadou Koné',
      texte: 'Merci de déposer les deux décomptes les plus récents dans l’espace du dossier. Le certificat de l’année passée n’est pas nécessaire pour cette demande. Gardez les en-têtes et la période visibles. Si vous avez plusieurs versions d’un mois, utilisez celle que votre employeur indique comme corrigée.',
      questions: [['Combien de décomptes sont demandés ?', 'Deux', 'Trois', 'Tous les décomptes de l’année'],
        ['Quelle information doit rester visible ?', 'La période du décompte', 'Le mot de passe du portail', 'Les autres virements du compte'],
        ['Quelle version utiliser s’il existe deux fiches du même mois ?', 'La version que l’employeur indique comme corrigée.']],
    },
    ecriture: {
      titre: 'Signaler quelle version d’un décompte a été déposée', a: 'Accueil du dossier', objet: 'Dépôt des deux décomptes', repondre: true,
      consigne: 'Confirmez que vous avez déposé avril et mai. La fiche de mai est corrigée. Indiquez comment la reconnaître et demandez si les dates sont lisibles.',
      modele: 'Bonjour, je viens de déposer les décomptes d’avril et de mai dans mon dossier. Pour mai, j’ai choisi la version portant la mention « corrigée » dans l’en-tête. Pourriez-vous me confirmer que vous voyez les deux périodes et que les documents peuvent être utilisés pour la demande ?',
    },
  },
  {
    document: {
      id: 'atelier-decompte-accessible', titre: 'Préparer une lecture guidée du décompte', genre: 'publicite',
      texte: 'L’atelier de la bibliothèque utilise des décomptes fictifs en petits groupes. La séance de 17 h propose des fiches en grands caractères et une table accessible. Apportez une question sur une rubrique, sans présenter votre fiche réelle. La personne qui anime montre ensuite où lire la période et les montants de l’exemple.',
      questions: [['Quels supports sont utilisés en groupe ?', 'Des décomptes fictifs', 'Les fiches réelles de tous les participants', 'Les relevés de comptes bancaires'],
        ['Quelle séance propose des fiches en grands caractères ?', 'Celle de 17 h', 'Celle du matin', 'Celle de 16 h'],
        ['Que peut-on apporter à la place de son document ?', 'Une question sur une rubrique.']],
    },
    ecriture: {
      titre: 'S’inscrire à une séance de lecture guidée',
      consigne: 'Célia Martin souhaite venir à 17 h avec son accompagnant. Elle demande une copie en grands caractères. Sa question porte sur la différence entre salaire net et total versé. Renseignez sa fiche.',
      champs: [['Nom', 'Martin'], ['Séance', '17 h'], ['Nombre de personnes', '2'],
        ['Support demandé', 'Copie en grands caractères'], ['Rubrique à travailler', 'Salaire net et total versé']],
    },
  },
  {
    document: {
      id: 'conserver-entete', titre: 'Choisir les informations à conserver dans un exemple de classe', genre: 'annonce',
      texte: 'Pour l’activité de groupe, l’enseignante distribue un décompte fictif. Il conserve la période, le nom des rubriques et des montants d’exemple. Les champs qui identifieraient une personne sont laissés vides. Si vous voulez poser une question sur votre fiche, recopiez le nom de la rubrique sans les données personnelles.',
      questions: [['Quelles informations restent dans le modèle fictif ?', 'La période, les rubriques et des montants d’exemple', 'Le nom et les coordonnées de la personne', 'Les codes d’accès du portail'],
        ['Quels champs restent vides ?', 'Ceux qui identifieraient une personne', 'Les intitulés de déduction', 'Tous les montants fictifs'],
        ['Que peut-on recopier pour poser sa question ?', 'Le nom de la rubrique.']],
    },
    ecriture: {
      titre: 'Préparer une question anonyme sur une déduction', a: 'Animatrice de l’atelier', objet: 'Exemple de question sur une retenue',
      consigne: 'Vous voulez comprendre la rubrique « frais de repas ». Donnez un mois fictif et un libellé utile, demandez ce que la ligne peut désigner et comment vérifier sa place parmi les déductions.',
      modele: 'Bonjour, sur une fiche fictive de novembre, je voudrais mieux comprendre la ligne « frais de repas ». À quel type de retenue pourrait-elle correspondre dans l’exemple ? Pourriez-vous montrer comment vérifier si son montant est bien inclus dans le total des déductions affiché plus bas ?',
    },
  },
  {
    document: {
      id: 'paie-date-bancaire', titre: 'Vérifier le jour annoncé et le jour visible à la banque', genre: 'whatsapp', de: 'Dina',
      texte: 'La paie de janvier a été préparée jeudi. L’avis du service indique que l’ordre de versement part vendredi. Dans mon relevé bancaire, je le vois seulement lundi, avec le bon libellé. Je vais noter les trois dates séparément pour expliquer la différence si quelqu’un doit rechercher cette opération.',
      questions: [['Quel jour le service indique-t-il pour l’envoi de l’ordre ?', 'Vendredi', 'Jeudi', 'Lundi'],
        ['Quand le versement devient-il visible pour Dina ?', 'Lundi', 'Jeudi', 'Vendredi'],
        ['Que Dina veut-elle faire des trois dates ?', 'Les noter séparément.']],
    },
    ecriture: {
      titre: 'Décrire trois dates pour faire rechercher un paiement', a: 'Service des salaires', objet: 'Suivi du versement de janvier',
      consigne: 'Votre avis annonce une paie préparée jeudi et un ordre envoyé vendredi. Le relevé affiche lundi avec le bon libellé. Demandez si ce virement correspond au décompte et quelles dates utiliser dans votre suivi.',
      modele: 'Bonjour, je compare le décompte de janvier et mon relevé. L’avis indique une préparation jeudi et un envoi de l’ordre vendredi. Le versement apparaît lundi avec le bon libellé. Pourriez-vous confirmer qu’il s’agit du décompte de janvier et préciser quelle date noter pour mon suivi ?',
    },
  },
  {
    document: {
      id: 'sortie-contrat', titre: 'Relire les pièces reçues en fin de contrat', genre: 'email', de: 'Service du personnel', a: 'Marco Steiner',
      texte: 'Après votre dernier jour de travail, le dernier décompte sera disponible dans la rubrique Salaires. Le certificat de travail décrit votre emploi et sera transmis séparément. Le certificat annuel de salaire reste un autre document. Avant la fermeture de votre accès, demandez comment obtenir une copie si vous en avez besoin plus tard.',
      questions: [['Quel document décrit l’emploi occupé ?', 'Le certificat de travail', 'Le décompte de salaire', 'Le certificat annuel de salaire'],
        ['Où sera placé le dernier décompte ?', 'Dans la rubrique Salaires', 'Dans le registre communal', 'Sur le calendrier des absences'],
        ['Quelle information demander avant la fermeture de l’accès ?', 'Comment obtenir ultérieurement une copie.']],
    },
    ecriture: {
      titre: 'Demander une façon de retrouver le dernier décompte après son départ', a: 'Service du personnel', objet: 'Accès aux documents après le départ', repondre: true,
      consigne: 'Vous allez perdre l’accès au portail avant de recevoir votre dernier décompte. Demandez par quel canal obtenir le décompte et précisez que vous avez déjà reçu le certificat de travail.',
      modele: 'Bonjour, mon accès au portail sera fermé après mon départ et je n’ai pas encore reçu le dernier décompte de salaire. J’ai déjà mon certificat de travail. Pourriez-vous m’indiquer comment retrouver le décompte et quel canal utiliser si je dois demander une copie après la clôture de mon accès ?',
    },
  },
]

export function salaireDocuments(theme: string) {
  return societeBankDocuments('salaire', theme, situations, 'A2-B1')
}
