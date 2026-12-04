import { societeBankDocuments, type SocieteDocumentScenario } from './bank-documents'

const situations: readonly SocieteDocumentScenario[] = [
  {
    document: {
      id: 'stage-atelier', titre: 'Première matinée de stage à l’atelier', genre: 'email', de: 'Atelier du Rhône', a: 'Samir Benali',
      texte: 'Bonjour,\nNous vous attendons lundi à 8 h 15 devant l’entrée des visiteurs. Prévoyez un pantalon long et des chaussures fermées. Les lunettes de protection seront disponibles sur place. Avant la pause, vous observerez un apprenti qui vérifie le matériel. Merci de confirmer avant vendredi midi.',
      questions: [
        ['Où a lieu le rendez-vous ?', 'Devant l’entrée des visiteurs', 'À l’intérieur de l’atelier', 'Dans la salle de pause'],
        ['Quel équipement est fourni sur place ?', 'Les lunettes de protection', 'Les chaussures fermées', 'Le pantalon long'],
        ['Quand faut-il confirmer au plus tard ?', 'Vendredi à midi'],
      ],
    },
    ecriture: {
      titre: 'Confirmer une première matinée de stage', a: 'Atelier du Rhône', objet: 'Ma venue lundi', repondre: true,
      consigne: 'Confirmez votre venue. Dites que vous avez prévu la tenue demandée et demandez quelle personne vous accueillera.',
      modele: 'Bonjour, je confirme que je viendrai lundi à 8 h 15 devant l’entrée des visiteurs. Je porterai un pantalon long et des chaussures fermées. Pouvez-vous me donner le nom de la personne qui m’accueillera ? Merci.',
    },
  },
  {
    document: {
      id: 'test-niveau', titre: 'Un entretien pour choisir son groupe', genre: 'affiche',
      texte: 'Les entretiens de niveau ont lieu mercredi en salle 14. Ils durent environ vingt minutes. Apportez la confirmation de votre rendez-vous. Vous pouvez présenter une attestation de cours si vous en avez une. À la fin, l’enseignante indiquera le groupe qui correspond à vos besoins.',
      questions: [
        ['Quand les entretiens ont-ils lieu ?', 'Mercredi', 'Mardi', 'Jeudi'],
        ['Quel document faut-il apporter ?', 'La confirmation du rendez-vous', 'Un nouveau formulaire', 'Une lettre de l’employeur'],
        ['Qui propose un groupe après l’entretien ?', 'L’enseignante'],
      ],
    },
    ecriture: {
      titre: 'Demander un entretien de niveau le soir', a: 'Accueil de l’école de français', objet: 'Horaire du test de niveau',
      consigne: 'Votre test est prévu à 15 h, mais vous travaillez jusqu’à 17 h. Expliquez votre difficulté, proposez deux jours après 18 h et demandez si vos documents sont suffisants.',
      modele: 'Bonjour, mon test de niveau est prévu à 15 h, mais je travaille jusqu’à 17 h. Je peux venir mardi ou jeudi après 18 h. La confirmation et mon ancienne attestation de cours suffisent-elles ? Merci.',
    },
  },
  {
    document: {
      id: 'module-du-soir', titre: 'Choisir entre deux formations du soir', genre: 'publicite',
      texte: 'Centre des métiers. Initiation au tableur le mardi de 18 h 30 à 20 h, sur quatre semaines. Pour apprendre à classer des fichiers, choisissez notre atelier du jeudi de 19 h à 20 h 30. Un ordinateur est disponible pour chaque personne. Les informations et les inscriptions se font à l’accueil.',
      questions: [
        ['Quel est le jour de l’initiation au tableur ?', 'Le mardi', 'Le mercredi', 'Le jeudi'],
        ['Que travaille-t-on pendant l’atelier du jeudi ?', 'Le classement des fichiers', 'La rédaction de lettres', 'Le calcul sur tableur'],
        ['Où peut-on s’inscrire ?', 'À l’accueil'],
      ],
    },
    ecriture: {
      titre: 'Demander un renseignement sur une formation du soir',
      consigne: 'Lidia Ferreira veut suivre l’atelier du jeudi sur le classement des fichiers. Elle peut passer à l’accueil mercredi après 17 h et souhaite emprunter un ordinateur sur place. Remplissez sa demande.',
      champs: [['Nom de famille', 'Ferreira'], ['Atelier souhaité', 'Le classement des fichiers', 'Le tableur', 'La rédaction de lettres'],
        ['Jour du cours', 'Jeudi'], ['Disponibilité pour passer à l’accueil', 'Mercredi après 17 h'], ['Matériel demandé', 'Un ordinateur']],
    },
  },
  {
    document: {
      id: 'deposer-dossier', titre: 'Déposer un travail sur la plateforme de cours', genre: 'panneau',
      texte: 'Ouvrez la rubrique Travaux de votre groupe. Choisissez l’activité prévue cette semaine. Nommez votre document avec votre prénom et le titre du travail. Un seul fichier est demandé. Après l’envoi, vérifiez que la date apparaît sur la page. Si elle manque, signalez le problème au secrétariat.',
      questions: [
        ['Dans quelle rubrique faut-il ouvrir l’activité ?', 'Dans Travaux', 'Dans Horaires', 'Dans Absences'],
        ['Combien de fichiers sont demandés ?', 'Un seul', 'Deux', 'Trois'],
        ['Que faut-il vérifier juste après l’envoi ?', 'Que la date apparaît sur la page'],
      ],
    },
    ecriture: {
      titre: 'Signaler un devoir dont le dépôt ne s’affiche pas', a: 'Secrétariat des cours', objet: 'Dépôt de mon travail dans le groupe 2',
      consigne: 'Vous avez envoyé votre travail mardi à 19 h, mais la date ne s’affiche pas sur la page. Indiquez votre groupe, décrivez ce que vous voyez et demandez comment faire vérifier le dépôt.',
      modele: 'Bonjour, je suis dans le groupe 2. J’ai envoyé le travail mardi vers 19 h, mais la date n’apparaît pas dans la rubrique Travaux. Pouvez-vous vérifier si vous avez reçu le fichier ? Je peux le transmettre à nouveau si nécessaire.',
    },
  },
  {
    document: {
      id: 'semaine-apprentissage', titre: 'Une semaine entre entreprise et école', genre: 'annonce',
      texte: 'Je m’appelle Amina et je prépare un CFC dans le commerce. Cette semaine, je suis en entreprise lundi, mardi et vendredi. Mercredi, je vais à l’école professionnelle pour écrire des courriels et faire des exercices de calcul. Jeudi, je suis un cours avec des apprentis d’autres entreprises. Je note les lieux et les heures dans le même agenda.',
      questions: [
        ['Quel certificat Amina prépare-t-elle ?', 'Un CFC', 'Une attestation de langue', 'Un diplôme universitaire'],
        ['Où passe-t-elle la journée de mercredi ?', 'À l’école professionnelle', 'Dans son entreprise', 'Chez un autre employeur'],
        ['Qui retrouve-t-elle jeudi ?', 'Des apprentis d’autres entreprises'],
      ],
    },
    ecriture: {
      titre: 'Vérifier son horaire de la semaine avec son formateur', a: 'Formateur en entreprise', objet: 'Planning de la première semaine',
      consigne: 'Vous commencez votre apprentissage lundi. Vous avez reçu une invitation à l’école le mercredi et vous ne savez pas à quelle heure venir en entreprise jeudi. Résumez votre planning et posez la question.',
      modele: 'Bonjour, je commence lundi dans votre entreprise. J’ai reçu la confirmation de l’école professionnelle pour mercredi. Jeudi, je reviens en entreprise, mais je n’ai pas l’heure. Pouvez-vous m’indiquer à quelle heure je dois être sur place ? Merci.',
    },
  },
  {
    document: {
      id: 'pret-materiel', titre: 'Emprunter du matériel pour un atelier', genre: 'panneau',
      texte: 'Le matériel s’emprunte au bureau B12. Inscrivez votre nom, votre groupe et l’objet voulu sur le formulaire. Gardez le matériel dans le bâtiment et rapportez-le avant 17 h. Si un objet ne fonctionne pas, signalez-le avec le numéro inscrit sur l’étiquette.',
      questions: [
        ['Dans quel bureau retirer le matériel ?', 'Au bureau B12', 'Au bureau B21', 'À l’entrée du bâtiment'],
        ['À quelle heure au plus tard faut-il le rapporter ?', 'Avant 17 h', 'Avant 12 h', 'Après 17 h'],
        ['Quelle information faut-il donner si l’objet ne fonctionne pas ?', 'Le numéro inscrit sur l’étiquette'],
      ],
    },
    ecriture: {
      titre: 'Réserver du matériel pour un travail en classe',
      consigne: 'Eli Morgan est dans le groupe 3. Pour l’exercice de jeudi, il veut emprunter une tablette au bureau B12 à 14 h et la rendre à 16 h 30. Remplissez son formulaire.',
      champs: [['Nom de famille', 'Morgan'], ['Groupe', '3'], ['Objet demandé', 'Une tablette', 'Un projecteur', 'Un dictionnaire'],
        ['Jour et heure du retrait', 'Jeudi à 14 h'], ['Heure prévue du retour', '16 h 30']],
    },
  },
  {
    document: {
      id: 'rencontre-enseignante', titre: 'Un rendez-vous pour parler de la lecture', genre: 'email', de: 'Enseignante de la classe', a: 'Famille d’Oscar',
      texte: 'Bonjour,\nJe vous propose un rendez-vous mardi à 16 h 45 pour parler de la lecture d’Oscar. Nous nous retrouvons devant la salle 6. S’il peut venir, il pourra nous montrer un livre qu’il lit seul. Si l’heure ne vous convient pas, merci de répondre avec un autre créneau.',
      questions: [
        ['De quel sujet l’enseignante souhaite-t-elle parler ?', 'De la lecture', 'Du sport', 'Du comportement à la cantine'],
        ['Où retrouve-t-on l’enseignante ?', 'Devant la salle 6', 'Dans la bibliothèque', 'Au secrétariat'],
        ['Qu’est-ce qu’Oscar peut apporter ?', 'Un livre qu’il lit seul'],
      ],
    },
    ecriture: {
      titre: 'Préparer une rencontre avec l’enseignante', a: 'Enseignante de la classe', objet: 'Rendez-vous pour Oscar', repondre: true,
      consigne: 'Confirmez que vous viendrez avec Oscar. Expliquez une difficulté qu’il rencontre en lisant à la maison et demandez si vous pouvez apporter un exemple.',
      modele: 'Bonjour, nous serons devant la salle 6 mardi à 16 h 45. À la maison, Oscar lit seul, mais il a du mal à raconter ce qu’il a compris. Pouvons-nous apporter le livre qu’il a choisi pour en parler ?',
    },
  },
  {
    document: {
      id: 'mentorat', titre: 'Un binôme pour les premières semaines', genre: 'affiche',
      texte: 'Vous commencez une formation au centre en septembre ? Un ancien élève peut vous aider à trouver les salles et à comprendre votre emploi du temps. Le premier rendez-vous est mardi à la pause de midi, à côté de la bibliothèque. Pour avoir un binôme, contactez l’accueil vendredi au plus tard.',
      questions: [
        ['À quoi sert le binôme ?', 'À se repérer et à comprendre son emploi du temps', 'À passer le test de niveau', 'À choisir les résultats des examens'],
        ['Où a lieu le premier rendez-vous ?', 'À côté de la bibliothèque', 'Dans l’atelier de cuisine', 'Devant le parking'],
        ['Jusqu’à quand faut-il contacter l’accueil ?', 'Jusqu’à vendredi'],
      ],
    },
    ecriture: {
      titre: 'Demander le contact d’une personne du programme de mentorat', a: 'Accueil du centre', objet: 'Un binôme pour mon premier mois',
      consigne: 'Expliquez que vous commencez en septembre et que vous avez du mal à lire les horaires. Demandez un binôme et précisez que vous pouvez venir à la pause de midi.',
      modele: 'Bonjour, je commence ma formation en septembre. J’ai encore du mal à lire les horaires de mon groupe et à trouver les salles. Est-ce que je peux avoir un binôme ? Je peux venir mardi pendant la pause de midi.',
    },
  },
  {
    document: {
      id: 'amenagement-examen', titre: 'Une version écrite des consignes', genre: 'email', de: 'Équipe des évaluations', a: 'Yumi Sato',
      texte: 'Bonjour,\nNous avons reçu votre demande de consignes écrites pour l’évaluation. Présentez-vous mardi à 8 h 40 devant la salle 12. Une feuille avec toutes les indications vous sera remise avant le début de l’épreuve. Si vous voulez revoir un point avec l’examinatrice, signalez-le à l’accueil.',
      questions: [
        ['Qu’est-ce qui sera remis avant l’épreuve ?', 'Une feuille de consignes', 'Un résultat imprimé', 'Une carte de bibliothèque'],
        ['Où se présenter à 8 h 40 ?', 'Devant la salle 12', 'Devant la salle 2', 'À la sortie du bâtiment'],
        ['Où demander un échange avec l’examinatrice ?', 'À l’accueil'],
      ],
    },
    ecriture: {
      titre: 'Confirmer la réception de consignes écrites', a: 'Équipe des évaluations', objet: 'Consignes de l’évaluation de mardi', repondre: true,
      consigne: 'Confirmez votre présence. Demandez si vous pourrez lire les consignes avant le départ du chronomètre et à qui montrer votre confirmation en arrivant.',
      modele: 'Bonjour, merci pour votre réponse. Je serai devant la salle 12 mardi à 8 h 40. Pourrai-je lire la feuille avant que le chronomètre démarre ? À qui dois-je montrer ce message de confirmation en arrivant ?',
    },
  },
  {
    document: {
      id: 'carnet-stage', titre: 'Compléter le carnet de stage', genre: 'annonce',
      texte: 'Avant de partir, notez une tâche observée et une tâche que vous avez essayée. Ajoutez une question pour la journée suivante. Vendredi à 15 h, présentez votre carnet à la personne qui vous accompagne en entreprise. Son commentaire sera discuté lors de votre retour en classe.',
      questions: [
        ['Combien de tâches faut-il noter chaque jour ?', 'Deux', 'Une', 'Trois'],
        ['À quelle heure faut-il présenter le carnet vendredi ?', 'À 15 h', 'À 10 h', 'À 17 h'],
        ['Où va-t-on discuter du commentaire ?', 'En classe'],
      ],
    },
    ecriture: {
      titre: 'Écrire trois lignes dans son carnet de découverte', a: 'Ma tutrice de stage', objet: 'Mon carnet de mardi',
      consigne: 'Vous avez regardé la préparation d’une commande et vous avez rangé le matériel avec une collègue. Racontez ces deux moments, puis écrivez une question à poser demain.',
      modele: 'Mardi matin, j’ai regardé ma collègue préparer une commande. Ensuite, je l’ai aidée à ranger le matériel sur les étagères. Demain, j’aimerais savoir comment on choisit le bon emballage pour les objets fragiles.',
    },
  },
  {
    document: {
      id: 'expose-groupe', titre: 'Une répétition avant l’exposé', genre: 'whatsapp', de: 'Noah, groupe 4',
      texte: 'Salut, on présente jeudi à 10 h. Je peux expliquer le premier exemple et Eva présente l’image du quartier. Il nous faut encore quelqu’un pour conclure. On répète mercredi à 16 h dans la salle du fond de la bibliothèque. Dites-moi si vous venez.',
      questions: [
        ['Quand le groupe présente-t-il son travail ?', 'Jeudi à 10 h', 'Mercredi à 16 h', 'Vendredi à 10 h'],
        ['Quelle partie reste à préparer ?', 'La conclusion', 'Le premier exemple', 'L’image du quartier'],
        ['Où aura lieu la répétition ?', 'Dans la salle du fond de la bibliothèque'],
      ],
    },
    ecriture: {
      titre: 'Se porter volontaire pour la conclusion', a: 'Noah', objet: 'Notre présentation', repondre: true,
      consigne: 'Dites que vous pouvez faire la conclusion. Vous ne pouvez pas aller à la bibliothèque à 16 h. Proposez de transmettre un court enregistrement et demandez la durée de votre partie.',
      modele: 'Salut Noah, je peux préparer la conclusion. Je ne serai pas libre mercredi à 16 h, mais je peux envoyer un court enregistrement au groupe. Combien de temps doit durer ma partie ? À jeudi.',
    },
  },
  {
    document: {
      id: 'attestation-cours', titre: 'Retirer son attestation de présence', genre: 'panneau',
      texte: 'Les attestations sont remises au secrétariat du lundi au jeudi, entre 13 h et 16 h. Apportez une pièce d’identité et le nom de votre cours. Pour un envoi par courriel, indiquez votre adresse sur le formulaire disponible à l’accueil.',
      questions: [
        ['Quels jours peut-on retirer une attestation sur place ?', 'Du lundi au jeudi', 'Seulement le vendredi', 'Le week-end'],
        ['Que faut-il présenter au secrétariat ?', 'Une pièce d’identité', 'Une facture du cours', 'Le support de la dernière leçon'],
        ['Que faut-il indiquer pour un envoi par courriel ?', 'Son adresse de courriel'],
      ],
    },
    ecriture: {
      titre: 'Demander l’envoi de son attestation de cours',
      consigne: 'Nadia Santos a suivi le cours Français A2 du mardi, d’avril à juin. Elle demande l’envoi de son attestation par courriel à nadia@example.com. Remplissez son formulaire.',
      champs: [['Nom de famille', 'Santos'], ['Cours', 'Français A2 du mardi'], ['Période', 'D’avril à juin'], ['Adresse', 'nadia@example.com'],
        ['Mode de remise', 'Par courriel', 'Sur place', 'Par téléphone']],
    },
  },
  {
    document: {
      id: 'revenir-apres-pause', titre: 'Reprendre les cours après une pause', genre: 'email', de: 'Service des formations continues', a: 'Elena Ruiz',
      texte: 'Bonjour,\nLe module du mercredi a déjà commencé, mais il reste une place dans le groupe du samedi matin. Avant de reprendre, vous pouvez consulter le plan des trois premières séances sur demande. Pour réserver la place de samedi, répondez avant mercredi à 18 h.\nCordialement',
      questions: [
        ['Dans quel groupe reste-t-il une place ?', 'Dans celui du samedi matin', 'Dans celui du mercredi', 'Dans celui du vendredi soir'],
        ['Quel document peut-on demander ?', 'Le plan des trois premières séances', 'Un nouveau diplôme', 'La liste nominative des élèves'],
        ['Quelle est la date limite de la réponse ?', 'Mercredi à 18 h'],
      ],
    },
    ecriture: {
      titre: 'Réserver une place pour reprendre sa formation', a: 'Service des formations continues', objet: 'Groupe du samedi', repondre: true,
      consigne: 'Réservez la place proposée. Expliquez que vous voulez revoir les trois premières leçons et demandez où trouver les exercices avant samedi.',
      modele: 'Bonjour, je souhaite réserver la place dans le groupe du samedi matin. J’aimerais revoir les trois premières leçons avant de reprendre. Pouvez-vous m’envoyer le plan et m’indiquer où se trouvent les exercices ? Merci.',
    },
  },
  {
    document: {
      id: 'sortie-atelier-musee', titre: 'Une activité de dessin hors de l’école', genre: 'email', de: 'Responsable de la sortie', a: 'Familles de la classe',
      texte: 'Jeudi, la classe ira au musée pour un atelier de dessin. Nous partons à pied depuis l’école à 13 h 20 et nous rentrerons vers 16 h. Prenez un crayon et un carnet. Si votre enfant ne peut pas participer, prévenez l’enseignant au plus tard mercredi à midi.',
      questions: [
        ['Que fera la classe au musée ?', 'Un atelier de dessin', 'Un cours de calcul', 'Un exercice de lecture'],
        ['D’où part la classe ?', 'De l’école', 'De la gare', 'De la bibliothèque'],
        ['Jusqu’à quand doit-on annoncer une absence ?', 'Mercredi à midi'],
      ],
    },
    ecriture: {
      titre: 'Signaler qu’un élève rejoindra le groupe au musée', a: 'Responsable de la sortie', objet: 'Rendez-vous au musée',
      consigne: 'Votre enfant a un rendez-vous qui finit à 13 h 30. Demandez s’il peut retrouver le groupe à l’entrée du musée. Indiquez à quelle heure vous pourrez l’accompagner.',
      modele: 'Bonjour, mon enfant a un rendez-vous qui termine jeudi à 13 h 30. Il ne pourra pas partir de l’école avec le groupe. Puis-je l’accompagner à l’entrée du musée vers 13 h 45 ? Merci de me dire si cela convient.',
    },
  },
  {
    document: {
      id: 'seance-decouverte-metiers', titre: 'Observer deux métiers au centre de formation', genre: 'publicite',
      texte: 'Samedi, découvrez deux activités au centre. À 9 h, une apprentie explique comment lire un plan dans l’atelier bois. À 11 h, un apprenti du commerce présente l’accueil des clients. Inscrivez-vous à une activité avant jeudi. Les visiteurs entrent par la porte près de l’arrêt de bus.',
      questions: [
        ['Quelle est l’activité proposée à 9 h ?', 'Lire un plan dans l’atelier bois', 'Accueillir des clients', 'Assister à un cours de français'],
        ['Qui présente l’accueil des clients ?', 'Un apprenti du commerce', 'Un enseignant de français', 'Le conducteur du bus'],
        ['Où les visiteurs doivent-ils entrer ?', 'Par la porte près de l’arrêt de bus'],
      ],
    },
    ecriture: {
      titre: 'Choisir une activité pour découvrir un métier',
      consigne: 'Rachid Lopes veut découvrir l’atelier bois et comprendre comment les apprentis lisent un plan. Il peut venir samedi à 9 h et demande un rappel le vendredi. Complétez sa fiche.',
      champs: [['Nom de famille', 'Lopes'], ['Activité', 'L’atelier bois', 'L’accueil des clients', 'Le cours de français'],
        ['Jour et heure', 'Samedi à 9 h'], ['Sujet qui l’intéresse', 'Lire un plan'], ['Jour du rappel demandé', 'Vendredi']],
    },
  },
  {
    document: {
      id: 'accueil-nouveaux', titre: 'Un atelier d’entraide au centre de cours', genre: 'affiche',
      texte: 'Tous les mardis de 17 h à 18 h, des élèves s’entraident dans la salle 8. Apportez un devoir ou une question du cours. On travaille d’abord en petits groupes. À la fin, chacun présente une astuce qu’il pourra réutiliser en classe. La participation est libre.',
      questions: [
        ['Quand l’atelier a-t-il lieu ?', 'Le mardi de 17 h à 18 h', 'Le jeudi de 17 h à 18 h', 'Le mardi de 18 h à 19 h'],
        ['Qu’est-ce qu’on peut apporter ?', 'Un devoir ou une question', 'Un dossier d’embauche', 'Un billet de train'],
        ['Que présente chaque personne à la fin ?', 'Une astuce réutilisable en classe'],
      ],
    },
    ecriture: {
      titre: 'Inviter un nouvel élève à l’atelier d’entraide', a: 'Nouveau membre du groupe 2', objet: 'Un atelier pour travailler ensemble',
      consigne: 'Écrivez à une nouvelle personne de votre groupe. Expliquez le principe de l’atelier, indiquez où et quand le retrouver et proposez de relire ensemble un devoir.',
      modele: 'Bonjour, bienvenue dans le groupe 2 ! Mardi, je vais à l’atelier d’entraide dans la salle 8, de 17 h à 18 h. On peut relire un devoir ensemble ou poser une question. Tu veux venir avec moi ?',
    },
  },
  {
    document: {
      id: 'bilan-stage', titre: 'Le bilan de fin de stage', genre: 'email', de: 'Accompagnement des stages', a: 'Jourdan Ali',
      texte: 'Bonjour,\nVotre bilan aura lieu lundi à 14 h avec votre tutrice. Apportez le carnet signé et choisissez deux exemples de ce que vous avez appris. Après le bilan, vous recevrez une attestation du centre. Si votre tutrice ne peut pas venir, contactez-nous pour fixer un autre moment.',
      questions: [
        ['Avec qui aura lieu le bilan ?', 'Avec la tutrice', 'Avec un autre stagiaire', 'Avec un parent'],
        ['Combien d’exemples faut-il choisir ?', 'Deux', 'Un', 'Trois'],
        ['Quel document est remis après le bilan ?', 'Une attestation du centre'],
      ],
    },
    ecriture: {
      titre: 'Préparer les sujets de son bilan de stage', a: 'Accompagnement des stages', objet: 'Rendez-vous de bilan', repondre: true,
      consigne: 'Confirmez le rendez-vous. Nommez deux tâches que vous avez découvertes et posez une question sur la suite de votre formation.',
      modele: 'Bonjour, je confirme le rendez-vous de lundi à 14 h. Pendant le stage, j’ai appris à accueillir un client et à préparer une commande. J’aimerais savoir quelles formations permettent de continuer dans ce domaine.',
    },
  },
]

export function formationDocuments(theme: string) {
  return societeBankDocuments('formation', theme, situations)
}
