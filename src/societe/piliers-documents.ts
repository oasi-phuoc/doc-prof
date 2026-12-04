import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'extrait-compte', titre: 'Lire un extrait du compte individuel AVS', genre: 'panneau',
      texte: 'Extrait fictif du compte individuel AVS.\n2022 · Atelier du Parc · revenu inscrit.\n2023 · Atelier du Parc · revenu inscrit.\n2024 · aucune ligne sur le document reçu.\n2025 · Coopérative du Canal · revenu inscrit.\nL’extrait présente les revenus inscrits au compte. Pour faire examiner une année absente, indiquez-la et rassemblez les pièces de la période concernée.',
      questions: [['Quelle année ne figure pas sur l’extrait ?', '2024', '2022', '2025'],
        ['Quel employeur est cité pour 2025 ?', 'La Coopérative du Canal', 'L’Atelier du Parc', 'La caisse de pension'],
        ['Que faut-il préciser pour faire examiner une année absente ?', 'L’année à vérifier et les pièces disponibles pour cette période.']],
    },
    ecriture: {
      titre: 'Décrire une période manquante sur son extrait AVS', a: 'Caisse de compensation AVS', objet: 'Vérification de l’année 2024',
      consigne: 'Votre extrait ne comporte pas l’année 2024. Vous avez une attestation de travail et plusieurs fiches de salaire. Signalez ce que vous voyez, indiquez vos pièces et demandez le canal à utiliser pour les transmettre.',
      modele: 'Bonjour, je relis mon extrait du compte individuel et je ne vois aucune ligne pour 2024. J’ai une attestation de travail de cette année et plusieurs fiches de salaire. Pourriez-vous vérifier le dossier et m’indiquer comment transmettre ces pièces de manière sécurisée ?',
    },
  },
  {
    document: {
      id: 'trois-caisses', titre: 'Retrouver les inscriptions de différents emplois', genre: 'email', de: 'Accueil de la caisse de compensation', a: 'Ravi Morel',
      texte: 'Vous avez travaillé pour plusieurs employeurs. Notre portail vous propose de demander un extrait réunissant les inscriptions de vos comptes individuels. Comparez ensuite les périodes de l’extrait avec votre liste d’emplois. Une même année peut comporter plusieurs lignes. Si vous posez une question sur l’une d’elles, indiquez son année et l’employeur concerné.',
      questions: [['Que veut-on réunir dans un même extrait ?', 'Les inscriptions de plusieurs comptes individuels', 'Les attestations de tous les piliers', 'Les fiches de salaire complètes'],
        ['Avec quoi comparer les périodes de l’extrait ?', 'Avec la liste des emplois', 'Avec les factures de prime', 'Avec un budget mensuel'],
        ['Quelles informations citer à propos d’une ligne ?', 'L’année et le nom de l’employeur.']],
    },
    ecriture: {
      titre: 'Demander un extrait qui regroupe plusieurs employeurs', a: 'Caisse de compensation AVS', objet: 'Extrait complet du compte individuel',
      consigne: 'Vous avez eu trois employeurs et votre document actuel couvre un seul emploi. Demandez comment obtenir l’extrait complet et comment vérifier que les autres inscriptions ont été regroupées.',
      modele: 'Bonjour, j’ai travaillé pour trois employeurs, mais l’extrait que j’ai reçu ne mentionne que mon emploi actuel. Quelle démarche dois-je suivre pour obtenir l’ensemble de mes inscriptions ? Pourriez-vous aussi me dire comment reconnaître qu’un nouvel extrait regroupe bien les inscriptions des autres comptes ?',
    },
  },
  {
    document: {
      id: 'identite-ci', titre: 'Compléter une demande d’extrait sans envoyer de données au mauvais endroit', genre: 'email', de: 'Service des demandes AVS', a: 'Irina Petrova',
      texte: 'Votre demande d’extrait est bien arrivée. Votre pièce d’identité doit être ajoutée à la rubrique Vérification du portail, où vous retrouverez la référence CI48. Utilisez le courriel général pour signaler un problème technique. Quand la pièce est déposée, la rubrique affiche un accusé de dépôt à conserver.',
      questions: [['Dans quelle rubrique déposer la pièce ?', 'Vérification', 'Résultats', 'Courriel général'],
        ['À quoi sert le courriel général dans cet exemple ?', 'À signaler un problème technique', 'À envoyer la pièce d’identité', 'À demander la rente'],
        ['Quel document faut-il garder après le dépôt ?', 'L’accusé de dépôt.']],
    },
    ecriture: {
      titre: 'Signaler un problème d’accès sans joindre sa pièce d’identité', a: 'Support du portail', objet: 'Rubrique Vérification du dossier CI48', repondre: true,
      consigne: 'La rubrique ne s’ouvre pas. Donnez la référence, décrivez le message d’erreur et demandez une autre façon sécurisée de déposer la pièce sans l’inclure dans votre courriel.',
      modele: 'Bonjour, dans le dossier CI48, la rubrique Vérification ne s’ouvre pas. Le portail affiche « page indisponible » après la connexion. Je souhaite déposer ma pièce d’identité en toute confidentialité. Pouvez-vous m’indiquer comment rétablir l’accès ou quel autre canal sécurisé je peux utiliser ?',
    },
  },
  {
    document: {
      id: 'orienter-ai-avs', titre: 'Reconnaître deux interlocuteurs du premier pilier', genre: 'panneau',
      texte: 'La permanence distingue les démarches du premier pilier. Pour un extrait du compte individuel AVS, elle indique une caisse de compensation. Pour une question sur la procédure d’assurance-invalidité, elle oriente vers l’office AI compétent. La permanence peut aider à formuler une demande et à retrouver les coordonnées du service.',
      questions: [['Où demander un extrait de compte individuel AVS ?', 'À une caisse de compensation', 'À la caisse de pension', 'À une banque'],
        ['Quel service renseigne sur une démarche AI ?', 'L’office AI compétent', 'Le service des salaires', 'La permanence elle-même'],
        ['Comment la permanence peut-elle aider ?', 'En aidant à formuler la demande et à trouver les coordonnées.']],
    },
    ecriture: {
      titre: 'Faire confirmer le service AI compétent', a: 'Permanence sociale', objet: 'Orientation vers un office AI',
      consigne: 'Vous cherchez une information générale sur la procédure de l’AI après votre arrivée dans un autre canton. Demandez quel office joindre et où trouver la liste de pièces. Gardez les informations sur votre situation personnelle pour le service concerné.',
      modele: 'Bonjour, je viens d’arriver dans le canton et je souhaite me renseigner sur une démarche auprès de l’assurance-invalidité. Pouvez-vous m’indiquer quel office contacter et où trouver la liste officielle des documents à préparer ? Je transmettrai mes informations personnelles à cet office si elles sont nécessaires.',
    },
  },
  {
    document: {
      id: 'estimation-rente', titre: 'Lire une estimation AVS préparatoire', genre: 'annonce',
      texte: 'L’estimation fictive présente une projection à partir des informations connues en avril et d’une date de départ envisagée. Une nouvelle estimation peut être utile si les données changent. La décision officielle sera communiquée dans un autre document. Vérifiez la date retenue et signalez une donnée qui semble incomplète.',
      questions: [['Quel document annonce une projection ?', 'L’estimation', 'La décision officielle', 'Une fiche de salaire'],
        ['Sur quelles informations se base l’estimation de l’exemple ?', 'Celles connues en avril', 'Les seuls revenus de décembre', 'Le montant d’une prime'],
        ['Quel repère lié au départ faut-il vérifier ?', 'La date de départ envisagée qui a été retenue.']],
    },
    ecriture: {
      titre: 'Demander une estimation à partir d’une autre date', a: 'Caisse de compensation', objet: 'Date retenue pour l’estimation AVS',
      consigne: 'Votre estimation mentionne un départ en octobre. Vous pensez plutôt à janvier suivant. Expliquez la différence et demandez quelles hypothèses changeraient si une seconde estimation était établie.',
      modele: 'Bonjour, l’estimation que j’ai reçue présente un départ en octobre. J’envisage plutôt le mois de janvier suivant. Pourriez-vous me dire comment demander une seconde estimation pour cette date et quelles données il faudrait mettre à jour ? J’aimerais comparer les deux documents sur la même base.',
    },
  },
  {
    document: {
      id: 'date-certificat', titre: 'Comparer les dates de deux certificats du deuxième pilier', genre: 'panneau',
      texte: 'Dans cet exemple, le certificat A a été préparé avec les données du 31 décembre. Le certificat B tient compte d’un changement annoncé au 1er avril. Les deux documents restent consultables. Pour préparer un entretien, emportez le certificat lié à la période que vous voulez discuter et notez les changements intervenus depuis.',
      questions: [['Quel certificat utilise les données du 31 décembre ?', 'Le certificat A', 'Le certificat B', 'Les deux certificats'],
        ['Quel événement est pris en compte dans B ?', 'Un changement au 1er avril', 'Un départ en décembre', 'Le paiement de la prime'],
        ['Comment choisir le certificat à emporter ?', 'Selon la période dont on souhaite discuter.']],
    },
    ecriture: {
      titre: 'Expliquer pourquoi deux certificats portent des dates différentes', a: 'Votre collègue', objet: 'Versions du certificat de prévoyance',
      consigne: 'Votre collègue veut supprimer le certificat A parce que B existe. Expliquez les dates des deux documents, dites lequel vous prendriez pour parler d’avril et indiquez pourquoi conserver l’autre.',
      modele: 'Bonjour, le certificat A permet de vérifier les données au 31 décembre. Le certificat B tient compte du changement au 1er avril. J’utiliserais le second pour un entretien sur avril, tout en gardant le premier comme référence pour vérifier les informations de fin d’année.',
    },
  },
  {
    document: {
      id: 'taux-travail-certificat', titre: 'Un changement de taux transmis à la caisse de pension', genre: 'email', de: 'Service du personnel', a: 'Aïssatou Diop',
      texte: 'Le nouveau taux d’activité a été enregistré dans notre système au 1er juin. L’information est transmise à la caisse de pension avec le relevé du mois. Le certificat actuellement visible porte la date du 15 mai. Vérifiez le taux et la date d’effet lorsque le nouveau certificat sera disponible.',
      questions: [['À quelle date le nouveau taux a-t-il été enregistré ?', 'Au 1er juin', 'Au 15 mai', 'Au 31 décembre'],
        ['Quelle institution recevra l’information ?', 'La caisse de pension', 'La banque', 'La permanence de quartier'],
        ['Quels éléments vérifier sur le prochain document ?', 'Le taux et sa date d’effet.']],
    },
    ecriture: {
      titre: 'Faire contrôler un taux d’activité sur le nouveau certificat', a: 'Service du personnel', objet: 'Vérification du nouveau taux', repondre: true,
      consigne: 'Votre taux passe de 60 % à 80 % le 1er juin. Le nouveau certificat indique toujours 60 %. Signalez l’écart, précisez la date et demandez ce que vous devez vérifier ensuite.',
      modele: 'Bonjour, mon taux de travail est passé de 60 à 80 % le 1er juin. Le nouveau certificat de prévoyance indique encore 60 %. Pourriez-vous vérifier la donnée transmise à la caisse et me dire quand un document actualisé pourra servir de référence ? Merci.',
    },
  },
  {
    document: {
      id: 'transfert-pension', titre: 'Identifier le destinataire d’un transfert de prévoyance', genre: 'email', de: 'Suivi des transferts', a: 'Yanis Lopes',
      texte: 'Votre ancienne institution a préparé le transfert de votre avoir de prévoyance. Pour retrouver le destinataire prévu, ouvrez le récapitulatif et vérifiez son nom, son adresse et la référence. Si le destinataire ne correspond pas aux coordonnées reçues de votre nouvel employeur, signalez l’écart avant la date indiquée sur le courrier.',
      questions: [['Quel organisme prépare le transfert dans cet exemple ?', 'L’ancienne institution de prévoyance', 'La caisse de compensation AVS', 'Le nouvel employeur seul'],
        ['Quelles informations comparer ?', 'Le nom, l’adresse et la référence', 'Les heures de permanence et le lieu de travail', 'Le salaire brut et le salaire net'],
        ['Que faire si les coordonnées diffèrent ?', 'Signaler l’écart avant la date indiquée.']],
    },
    ecriture: {
      titre: 'Faire vérifier les coordonnées de la caisse destinataire', a: 'Suivi des transferts', objet: 'Destinataire indiqué sur le récapitulatif', repondre: true,
      consigne: 'Le récapitulatif et la lettre de votre nouvel employeur donnent la même institution, mais deux adresses différentes. Décrivez la différence et demandez quelles coordonnées utiliser avant de poursuivre.',
      modele: 'Bonjour, le récapitulatif du transfert et la lettre de mon nouvel employeur nomment la même caisse de pension, mais les adresses diffèrent. Pourriez-vous vérifier quelle adresse et quelle référence utiliser pour ce transfert avant l’envoi ? Je peux déposer les deux courriers dans votre espace sécurisé.',
    },
  },
  {
    document: {
      id: 'ancien-avoir', titre: 'Préparer la recherche d’un ancien avoir de prévoyance', genre: 'affiche',
      texte: 'La permanence aide à préparer une recherche sur un ancien avoir du deuxième pilier. Avant de venir, notez les noms de vos anciens employeurs et les années travaillées. Si vous avez un ancien certificat, relevez le nom de l’institution. L’équipe vous aidera ensuite à trouver à qui adresser la demande.',
      questions: [['Quel avoir la permanence aide-t-elle à rechercher ?', 'Un ancien avoir du deuxième pilier', 'Un versement du troisième pilier', 'Une réduction de prime maladie'],
        ['Quelles dates noter avant la permanence ?', 'Les années travaillées chez les anciens employeurs', 'Les dates des rendez-vous médicaux', 'La date du prochain atelier'],
        ['Quel nom relever sur l’ancien certificat ?', 'Le nom de l’institution de prévoyance.']],
    },
    ecriture: {
      titre: 'Préparer une fiche de recherche sur un ancien emploi',
      consigne: 'Farah Kaci a travaillé chez Menuiserie du Canal de 2019 à 2021. Son ancien certificat mentionne la Fondation des Ateliers. Elle habite aujourd’hui à Morges. Elle demande des indications pour retrouver la trace de l’avoir.',
      champs: [['Nom de famille', 'Kaci'], ['Ancien employeur', 'Menuiserie du Canal'], ['Période travaillée', '2019 à 2021'],
        ['Institution sur le certificat', 'Fondation des Ateliers'], ['Commune de domicile', 'Morges']],
    },
  },
  {
    document: {
      id: 'arrivee-versement', titre: 'Distinguer transfert annoncé et réception confirmée', genre: 'whatsapp', de: 'Clara',
      texte: 'L’ancienne caisse a annoncé un transfert le 3 juin. Ma nouvelle caisse me dit que le suivi n’affiche pas encore la réception. Je vais garder l’avis d’envoi et leur donner sa référence si je dois poser une question. J’attends la confirmation de l’institution destinataire avant de classer le dossier comme terminé.',
      questions: [['Que confirme le premier avis ?', 'L’annonce du transfert par l’ancienne caisse', 'La réception par la nouvelle caisse', 'La clôture du dossier'],
        ['Quelle information Clara veut-elle garder pour le suivi ?', 'La référence de l’avis', 'Le numéro du bus', 'Le taux d’intérêt d’un compte privé'],
        ['Quelle confirmation attend-elle pour classer le dossier ?', 'Celle de la réception par la caisse destinataire.']],
    },
    ecriture: {
      titre: 'Demander confirmation de la réception d’un transfert', a: 'Nouvelle caisse de pension', objet: 'Suivi du transfert, référence P56',
      consigne: 'Un transfert a été annoncé le 3 juin sous la référence P56. Contactez la caisse destinataire pour savoir si elle l’a retrouvé. Demandez quand vous pourrez consulter une confirmation.',
      modele: 'Bonjour, mon ancienne caisse a annoncé le transfert de mon avoir le 3 juin avec la référence P56. Pourriez-vous vérifier si vous avez reçu le versement ? J’aimerais aussi savoir à quel moment je pourrai consulter votre confirmation et dans quelle rubrique elle sera déposée.',
    },
  },
  {
    document: {
      id: 'espace-pension', titre: 'Trouver les dernières pièces dans l’espace de la caisse de pension', genre: 'panneau',
      texte: 'Dans notre portail, Certificats permet de consulter le document établi pour l’année en cours. Correspondance contient les avis de transfert et les réponses du service. Pour une attestation d’une année ancienne, utilisez Demandes et indiquez l’année dans l’objet. N’envoyez jamais votre code d’accès dans un message.',
      questions: [['Dans quelle rubrique se trouvent les avis de transfert ?', 'Correspondance', 'Certificats', 'Profil'],
        ['Où demander un certificat d’une année ancienne ?', 'Dans Demandes', 'Dans les paramètres de langue', 'Par un message avec le code d’accès'],
        ['Que faut-il indiquer dans l’objet ?', 'L’année recherchée.']],
    },
    ecriture: {
      titre: 'Formuler une demande de copie d’un ancien certificat', a: 'Service des documents de prévoyance', objet: 'Copie du certificat de 2022',
      consigne: 'Expliquez que vous voyez le certificat de l’année en cours mais que vous cherchez celui de 2022. Dites à quoi il vous sert et demandez s’il peut être ajouté au portail.',
      modele: 'Bonjour, je vois le certificat de prévoyance de cette année dans mon espace. Pour vérifier les données d’un ancien emploi, je cherche celui de 2022. Pourriez-vous mettre une copie dans ma messagerie sécurisée ou m’indiquer comment la demander pour cette année précise ?',
    },
  },
  {
    document: {
      id: 'deux-emplois', titre: 'Préparer une question avec deux emplois à temps partiel', genre: 'email', de: 'Accueil de la permanence', a: 'Marco Silva',
      texte: 'Pour préparer le rendez-vous sur la prévoyance professionnelle, notez séparément vos deux emplois, leurs taux et les périodes de travail. Apportez les documents reçus de chaque employeur. La personne qui vous accueille pourra vous aider à repérer les lignes à faire vérifier auprès des institutions concernées.',
      questions: [['Comment présenter les deux emplois ?', 'Séparément, avec les taux et périodes', 'En fusionnant tous les documents', 'Avec un seul ancien bulletin de salaire'],
        ['De qui apporter les documents ?', 'De chaque employeur', 'D’un ami de l’équipe', 'De la caisse maladie'],
        ['Quel est le rôle de la personne qui accueille ?', 'Aider à repérer les lignes à faire vérifier.']],
    },
    ecriture: {
      titre: 'Compléter le résumé de deux emplois pour une permanence',
      consigne: 'Marco Silva travaille depuis janvier à 40 % à l’Atelier des Acacias et depuis avril à 30 % à la Maison du Livre. Il apporte les deux fiches de salaire d’avril. Renseignez la fiche.',
      champs: [['Nom', 'Silva'], ['Emploi 1', 'Atelier des Acacias'], ['Taux emploi 1', '40 %'],
        ['Emploi 2', 'Maison du Livre'], ['Taux emploi 2', '30 %'], ['Mois des fiches de salaire', 'Avril']],
    },
  },
  {
    document: {
      id: 'separer-lignes-salaire', titre: 'Associer une ligne de salaire au bon pilier', genre: 'panneau',
      texte: 'Bulletin de salaire fictif.\nAVS/AI/APG · ligne de cotisations sociales.\nPrévoyance professionnelle · ligne liée à la caisse de pension.\nParticipation repas · ligne sans rapport avec les piliers.\nPour une question, citez le libellé exact et le mois du bulletin. Évitez de déduire le contenu d’un contrat privé à partir de ces trois lignes.',
      questions: [['Quelle ligne indique le deuxième pilier ?', 'Prévoyance professionnelle', 'Participation repas', 'AVS/AI/APG'],
        ['Quelle ligne contient les mentions AVS et AI ?', 'AVS/AI/APG', 'Prévoyance professionnelle', 'Participation repas'],
        ['Quelles précisions donner au service du personnel ?', 'Le libellé exact et le mois du bulletin.']],
    },
    ecriture: {
      titre: 'Comparer deux lignes avant de questionner le service du personnel', a: 'Service des salaires', objet: 'Deux lignes de mon bulletin de mai',
      consigne: 'Sur votre bulletin de mai, les deux lignes AVS/AI/APG et Prévoyance professionnelle attirent votre attention. Dites à quoi vous les associez et demandez pourquoi la seconde ligne a changé depuis avril.',
      modele: 'Bonjour, je relis mon bulletin de mai. Je reconnais l’AVS et l’AI dans la ligne de cotisations sociales. La ligne Prévoyance professionnelle correspond à la caisse de pension. C’est cette seconde ligne qui a changé par rapport à avril. Pourriez-vous en expliquer la raison ?',
    },
  },
  {
    document: {
      id: 'justificatif-3a', titre: 'Choisir le document correspondant au versement 3a', genre: 'email', de: 'Service épargne privée', a: 'Leïla Moreau',
      texte: 'L’attestation annuelle de votre pilier 3a est disponible dans la rubrique Documents. Vérifiez l’année mentionnée en haut. Le relevé du compte présente le solde et les opérations. Le justificatif annuel confirme les versements de la période indiquée. Téléchargez l’attestation si votre dossier la demande spécialement.',
      questions: [['Où trouver l’attestation ?', 'Dans Documents', 'Dans les fiches de salaire', 'Auprès du service AI'],
        ['Que présente le relevé du compte ?', 'Le solde et les opérations', 'Les droits inscrits à l’AVS', 'Le certificat du deuxième pilier'],
        ['Quelle information vérifier en haut de l’attestation ?', 'L’année mentionnée.']],
    },
    ecriture: {
      titre: 'Demander la version annuelle de son attestation 3a', a: 'Service épargne privée', objet: 'Attestation 3a à la place du relevé', repondre: true,
      consigne: 'Vous n’avez trouvé que le relevé mensuel. Demandez le justificatif annuel de l’année passée, expliquez pourquoi le relevé ne correspond pas à la pièce demandée et choisissez un mode de remise.',
      modele: 'Bonjour, je retrouve le relevé mensuel avec les opérations, mais mon dossier demande l’attestation annuelle des versements 3a. Pourriez-vous me dire où télécharger celle de l’année passée ? Si elle n’est plus visible dans Documents, je préfère recevoir la copie dans mon espace sécurisé.',
    },
  },
  {
    document: {
      id: 'attestation-copie', titre: 'Relire une copie avant de l’envoyer', genre: 'whatsapp', de: 'Élodie',
      texte: 'J’ai téléchargé deux fois mon certificat de caisse de pension. Le premier fichier s’ouvre, mais il manque la page où figure la date de validité. Le second est complet et porte la période attendue. Je vais garder ce dernier avec le nom de l’institution et l’année dans le nom du fichier.',
      questions: [['Qu’est-ce qui manque au premier fichier ?', 'La page avec la date de validité', 'La couverture de l’attestation 3a', 'Le numéro de la banque'],
        ['Pourquoi retenir le second ?', 'Il est complet et correspond à la période', 'C’est le fichier le plus court', 'Il ne mentionne aucune date'],
        ['Quels éléments Élodie ajoute-t-elle au nom du fichier ?', 'Le nom de l’institution et l’année.']],
    },
    ecriture: {
      titre: 'Décrire une pièce remplacée dans la messagerie sécurisée', a: 'Responsable du dossier', objet: 'Certificat complet en remplacement',
      consigne: 'Vous aviez transmis le fichier sans la dernière page. Vous déposez le fichier complet. Indiquez le document à prendre en compte et demandez si sa date est lisible.',
      modele: 'Bonjour, j’ai remplacé le certificat de prévoyance déposé hier par un fichier complet. Le nouveau fichier comporte toutes les pages, y compris celle où figure la date de validité. Merci de prendre en compte cette version. Pourriez-vous me confirmer que la date y est bien lisible ?',
    },
  },
  {
    document: {
      id: 'differences-3a-3b', titre: 'Identifier deux formes de prévoyance privée', genre: 'affiche',
      texte: 'La séance présente le troisième pilier, qui est privé et facultatif. Le pilier 3a est la prévoyance liée et le 3b la prévoyance libre. Le groupe repérera les intitulés sur des exemples avant de comparer leurs conditions. Les questions sur un contrat précis sont à poser séparément à l’institution qui le propose.',
      questions: [['Quelle est la forme liée ?', 'Le 3a', 'Le 3b', 'L’AVS'],
        ['Quel est le premier exercice de la séance ?', 'Repérer les intitulés', 'Choisir un contrat à signer', 'Calculer une rente officielle'],
        ['À qui poser une question sur un contrat précis ?', 'À l’institution qui le propose.']],
    },
    ecriture: {
      titre: 'Préparer des questions pour comparer deux documents privés', a: 'Personne chargée de l’atelier', objet: 'Lire les intitulés 3a et 3b',
      consigne: 'Vous avez deux documents d’exemple marqués 3a et 3b. Expliquez les intitulés, demandez quelle page présente les conditions et indiquez que vous souhaitez comprendre les documents avant de prendre une décision.',
      modele: 'Bonjour, sur les exemples je lis « prévoyance liée » pour le 3a et « prévoyance libre » pour le 3b. Pourriez-vous montrer sur quelles pages trouver leurs conditions ? Je souhaite comprendre les deux documents et savoir quelles questions poser ensuite à l’institution qui propose chaque contrat.',
    },
  },
  {
    document: {
      id: 'annee-versement', titre: 'Rapprocher un versement et son attestation annuelle', genre: 'annonce',
      texte: 'Dossier d’exercice. Une personne a donné un ordre de virement fin décembre. Le relevé de l’institution mentionne une opération enregistrée en janvier. L’attestation de l’année précédente ne reprend pas ce versement. Pour faire vérifier le dossier, envoyez les deux dates à l’institution et demandez quelle période elle a retenue.',
      questions: [['Quand l’ordre de virement a-t-il été donné ?', 'Fin décembre', 'En janvier', 'À la fin de l’été'],
        ['Dans quel mois l’opération apparaît-elle sur le relevé ?', 'Janvier', 'Décembre', 'Novembre'],
        ['Que faut-il demander à l’institution ?', 'Quelle période elle a retenue pour le versement.']],
    },
    ecriture: {
      titre: 'Demander quelle année figure pour un versement privé', a: 'Service épargne', objet: 'Date de mon versement et période retenue',
      consigne: 'Vous avez donné un ordre le 29 décembre et le relevé indique le 3 janvier. Citez les deux dates et demandez à quelle année est rattaché le versement dans votre dossier.',
      modele: 'Bonjour, j’ai donné mon ordre de virement le 29 décembre. L’opération apparaît le 3 janvier dans votre relevé. Pourriez-vous m’indiquer quelle année a été retenue pour ce versement et sur quelle attestation je le retrouverai ? Je peux vous donner sa référence par la messagerie.',
    },
  },
  {
    document: {
      id: 'permanence-accessible', titre: 'Préparer une rencontre de prévoyance accessible', genre: 'publicite',
      texte: 'La permanence se tient à la bibliothèque. Une table accessible et une copie en grands caractères sont disponibles sur demande. Le créneau de 17 h est réservé aux personnes qui souhaitent davantage de temps pour lire les documents. L’accueil vous invite à préciser le support souhaité lors de l’inscription.',
      questions: [['Où la permanence se déroule-t-elle ?', 'À la bibliothèque', 'Dans une agence bancaire', 'Au service des salaires'],
        ['À quoi sert le créneau de 17 h ?', 'À prendre plus de temps pour lire', 'À faire des copies de contrats sur place', 'À retirer la rente'],
        ['Quand faut-il préciser le support souhaité ?', 'Lors de l’inscription.']],
    },
    ecriture: {
      titre: 'Réserver un créneau long avec une copie en grands caractères', a: 'Accueil de la bibliothèque', objet: 'Inscription à la permanence de 17 h',
      consigne: 'Demandez le rendez-vous de 17 h et une copie en grands caractères. Vous voulez préparer deux questions sur un certificat. Demandez où entrer et à qui vous annoncer en arrivant.',
      modele: 'Bonjour, j’aimerais réserver le créneau de 17 h pour avoir le temps de relire un certificat de prévoyance. Pourriez-vous prévoir une copie en grands caractères des exemples ? Merci de me confirmer l’entrée à utiliser et de m’indiquer auprès de qui je pourrai annoncer mon arrivée.',
    },
  },
  {
    document: {
      id: 'pieces-exercice', titre: 'Apporter un exemple anonymisé plutôt qu’un dossier complet', genre: 'affiche',
      texte: 'L’atelier des trois piliers utilise un avis AVS, un certificat de caisse de pension et une attestation privée fictifs. Pour parler d’une pièce réelle, vous pouvez noter seulement son titre et votre question. Si vous apportez une copie d’exercice, retirez le nom, l’adresse, les références et les montants personnels.',
      questions: [['Quels documents sont déjà préparés pour l’atelier ?', 'Trois exemples fictifs liés aux piliers', 'Trois contrats à signer', 'Les bulletins des participants'],
        ['Que peut-on noter pour poser une question sur une vraie pièce ?', 'Son titre et une question', 'Le numéro complet d’assurance', 'Toutes les pages du dossier'],
        ['Quelles données retirer d’une copie ?', 'Le nom, l’adresse, les références et les montants personnels.']],
    },
    ecriture: {
      titre: 'Formuler une question de prévoyance sans données personnelles', a: 'Groupe de l’atelier', objet: 'Une rubrique à lire ensemble',
      consigne: 'Vous voulez comprendre la rubrique « prestations projetées » sur un certificat. Préparez une question sans informations personnelles et demandez une explication à partir du certificat fictif fourni.',
      modele: 'Bonjour, sur mon certificat de prévoyance figure une rubrique « prestations projetées ». J’aimerais savoir comment la repérer et à quelle période elle se rapporte. Pourriez-vous nous l’expliquer à partir du certificat fictif de l’atelier ? Je pourrai ensuite vérifier les intitulés sur mon propre document.',
    },
  },
  {
    document: {
      id: 'emploi-etranger', titre: 'Séparer les justificatifs de deux pays', genre: 'email', de: 'Service d’information prévoyance', a: 'Dario Rossi',
      texte: 'Pour votre rendez-vous, dressez une liste des périodes de travail en Suisse et une autre pour celles à l’étranger. Notez le pays et l’organisme émetteur sur chaque document. Cette préparation aidera à repérer les démarches à vérifier auprès des autorités compétentes. La permanence n’établit pas le décompte officiel de vos droits.',
      questions: [['Comment classer les périodes de travail ?', 'Séparer les périodes en Suisse et à l’étranger', 'Ranger les justificatifs uniquement par langue', 'Mettre toutes les périodes dans le deuxième pilier'],
        ['Quelles informations ajouter sur chaque pièce ?', 'Le pays et l’organisme émetteur', 'Le lieu où elle est rangée chez soi', 'L’âge des collègues'],
        ['Que facilite ce classement ?', 'Le repérage des démarches à vérifier auprès des autorités compétentes.']],
    },
    ecriture: {
      titre: 'Résumer les périodes de sa carrière dans deux pays', a: 'Service d’information prévoyance', objet: 'Préparation de mon rendez-vous', repondre: true,
      consigne: 'Vous avez travaillé en Italie de 2015 à 2019 et en Suisse depuis 2020. Présentez les deux périodes, dites où vous avez un document, puis demandez quel organisme joindre pour la période à l’étranger.',
      modele: 'Bonjour, pour préparer notre entretien, j’ai séparé deux périodes. J’ai travaillé en Italie de 2015 à 2019 puis en Suisse depuis 2020. J’ai reçu mon extrait suisse. Pourriez-vous m’indiquer auprès de quel organisme vérifier la période italienne et quel document apporter au rendez-vous ?',
    },
  },
  {
    document: {
      id: 'calendrier-retraite', titre: 'Organiser un calendrier avec plusieurs échéances', genre: 'panneau',
      texte: 'Calendrier fictif de préparation.\nLundi 9 h · Permanence pour vérifier les trois organismes.\nMercredi 14 h · Rendez-vous à la caisse de pension.\nVendredi midi · Dernier moment pour confirmer la demande d’entretien avec la caisse de compensation.\nNotez la référence et les pièces propres à chaque rendez-vous.',
      questions: [['Quel rendez-vous a lieu le mercredi ?', 'Celui de la caisse de pension', 'Celui de la caisse de compensation', 'Celui de la permanence'],
        ['Que doit-on faire avant vendredi midi ?', 'Confirmer la demande d’entretien AVS', 'Envoyer le certificat de la banque', 'Payer une cotisation privée'],
        ['Quelles notes doit-on garder pour chaque rendez-vous ?', 'La référence et les pièces à préparer.']],
    },
    ecriture: {
      titre: 'Reporter les étapes dans un calendrier personnel',
      consigne: 'Maya Roux organise trois démarches. Rendez-vous à la permanence lundi à 9 h, entretien avec la caisse de pension mercredi à 14 h, confirmation de la demande auprès de la caisse de compensation avant vendredi midi. Complétez son agenda.',
      champs: [['Contact du lundi', 'Permanence'], ['Heure du lundi', '9 h'], ['Contact du mercredi', 'Caisse de pension'],
        ['Heure du mercredi', '14 h'], ['Démarche à confirmer avant vendredi midi', 'Demande d’entretien auprès de la caisse de compensation']],
    },
  },
  {
    document: {
      id: 'classer-dossier', titre: 'Donner un titre utile à trois dossiers de prévoyance', genre: 'annonce',
      texte: 'Dans l’exemple de rangement, le dossier Premier pilier contient l’extrait AVS et les échanges avec la caisse de compensation. Le dossier Deuxième pilier contient les certificats de prévoyance professionnelle. Le dossier Épargne privée accueille les pièces du 3a ou du 3b. Indiquez aussi l’année sur les copies que vous conservez.',
      questions: [['Où classer un échange avec la caisse de compensation au sujet de l’AVS ?', 'Dans Premier pilier', 'Dans Deuxième pilier', 'Dans Épargne privée'],
        ['Quel dossier accueille les pièces 3a ou 3b ?', 'Épargne privée', 'Premier pilier', 'Fiches de salaire seulement'],
        ['Quel repère ajouter sur les copies ?', 'L’année.']],
    },
    ecriture: {
      titre: 'Écrire une note pour ranger les attestations reçues', a: 'Votre proche', objet: 'Notre rangement des pièces de prévoyance',
      consigne: 'Votre proche vient de recevoir un extrait AVS, un certificat de prévoyance et un relevé 3a. Expliquez où ranger chaque pièce et proposez une méthode pour savoir quel fichier correspond à quelle année.',
      modele: 'Bonjour, je mettrais l’extrait AVS dans le premier dossier et le certificat de la caisse de pension dans le dossier du deuxième pilier. Le relevé 3a ira avec l’épargne privée. Ajoutons l’année au nom de chaque fichier pour retrouver facilement la version utile.',
    },
  },
]

export function piliersDocuments(theme: string) {
  return societeBankDocuments('trois-piliers', theme, situations, 'A2-B1')
}
