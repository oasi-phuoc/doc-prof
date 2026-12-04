import { societeA2Oral, type SocieteA2Scene } from './a2-oral'

const scenes: readonly SocieteA2Scene[] = [
  {
    id: 'horaires-mairie', titre: 'Trouver un horaire qui convient',
    image: 'grammaire/communication/description-physique-01-deux-femmes-parlent-devant-la-mairie.webp',
    description: 'Deux femmes discutent sur la place devant la mairie. L’une tient un dossier sous son bras.',
    lieu: 'sur la place de la mairie', candidat: 'une personne qui travaille le matin', interlocuteur: 'une habitante du quartier',
    tache: 'demander quel jour l’accueil ouvre l’après-midi et jusqu’à quelle heure',
    dialogue: [
      ['Bonjour. Vous cherchez quelque chose ?', 'Bonjour. Le guichet est fermé et je travaille tous les matins. Est-ce qu’il ouvre aussi l’après-midi ?'],
      ['Oui, il ouvre à 14 h le jeudi.', 'Merci. Je termine à 16 h. À quelle heure ferme le guichet ?'],
    ],
  },
  {
    id: 'deposer-enveloppe', titre: 'Déposer une enveloppe quand le bureau est fermé',
    image: 'grammaire/communication/j7-02-deux-personnes-parlent-devant-une-porte-a-la-mairie.webp',
    description: 'Dans le hall de la mairie, deux personnes discutent près d’une porte fermée.',
    lieu: 'dans le hall de la mairie', candidat: 'une personne qui apporte un courrier', interlocuteur: 'une personne de l’accueil',
    tache: 'trouver la boîte où déposer un courrier et demander quel nom écrire sur l’enveloppe',
    dialogue: [
      ['Le bureau est fermé. Puis-je vous aider ?', 'J’ai un courrier pour le service des habitants. Où puis-je le déposer ?'],
      ['Il y a une boîte à droite de la sortie.', 'Merci. Est-ce que je dois écrire le nom du service sur l’enveloppe ?'],
    ],
  },
  {
    id: 'inviter-atelier', titre: 'Inviter une personne à un atelier de quartier',
    image: 'grammaire/communication/e2-02-un-homme-remet-une-invitation-dans-une-salle-de-quartier.webp',
    description: 'Dans une salle de quartier, un homme tend une carte à une femme. D’autres personnes discutent derrière eux.',
    lieu: 'dans une salle de quartier', candidat: 'une personne qui organise un atelier', interlocuteur: 'une personne du quartier',
    tache: 'présenter un atelier, inviter la personne et lui indiquer ce qu’elle peut apporter',
    dialogue: [
      ['Merci pour l’invitation. Quel atelier proposez-vous ?', 'Samedi, nous apprenons à réparer de petits objets. Vous pouvez venir essayer avec nous.'],
      ['Je peux venir avec ma lampe cassée ?', 'Oui, apportez-la. L’atelier commence à 10 h dans cette salle.'],
    ],
  },
  {
    id: 'comprendre-facture', titre: 'Comprendre une ligne de sa facture',
    image: 'grammaire/communication/f10-07-une-femme-montre-une-facture-a-un-guichet.webp',
    description: 'Une femme montre une feuille à un employé derrière le comptoir. Il indique une ligne sur le document.',
    lieu: 'au guichet des paiements', candidat: 'une personne qui vient de recevoir une facture', interlocuteur: 'un employé du guichet',
    tache: 'demander à quoi correspond une somme sur la facture, puis demander une preuve de paiement',
    dialogue: [
      ['Bonjour. Vous avez une question sur cette facture ?', 'Oui. Je comprends le prix de la salle, mais à quoi correspondent ces 20 francs ?'],
      ['Sur votre facture, c’est le prix du matériel que vous avez pris en plus.', 'D’accord. Si je paie ici, est-ce que vous pouvez me donner un reçu ?'],
    ],
  },
  {
    id: 'montrer-photo', titre: 'Faire vérifier une photo au guichet',
    image: 'grammaire/communication/i4-08-un-homme-tend-une-photo-didentite-au-guichet.webp',
    description: 'Un homme en fauteuil roulant tend une petite photo à l’employée derrière le comptoir.',
    lieu: 'au guichet indiqué sur votre convocation', candidat: 'une personne qui a apporté une photo d’identité', interlocuteur: 'une employée du guichet',
    tache: 'montrer la photo de votre dossier et demander quand vous saurez si elle convient',
    dialogue: [
      ['Bonjour. Vous avez apporté la photo demandée ?', 'Oui, la voici. Est-ce que vous pouvez vérifier si elle convient à mon dossier ?'],
      ['Ma collègue pourra la vérifier cet après-midi.', 'Est-ce que je dois revenir ou allez-vous me contacter ?'],
    ],
  },
  {
    id: 'preuve-depot', titre: 'Demander une confirmation de dépôt',
    image: 'grammaire/communication/i4-10-un-homme-remplit-un-formulaire-a-la-mairie.webp',
    description: 'Un homme écrit sur une feuille au comptoir pendant qu’une employée lui parle. Des personnes attendent derrière lui.',
    lieu: 'au guichet de la mairie', candidat: 'une personne qui vient de déposer une demande', interlocuteur: 'une employée de l’accueil',
    tache: 'obtenir une confirmation datée du dépôt et choisir comment recevoir la réponse',
    dialogue: [
      ['Merci. Je garde votre demande signée.', 'Pouvez-vous me donner un papier avec la date du dépôt ? Je voudrais garder une preuve.'],
      ['Oui. Comment souhaitez-vous recevoir la réponse ?', 'Par courriel, s’il vous plaît. Je consulte rarement ma boîte aux lettres en semaine.'],
    ],
  },
  {
    id: 'changer-carte-lecture', titre: 'Échanger une carte de bibliothèque provisoire',
    image: 'grammaire/communication/futur-proche-09-une-lectrice-tend-sa-carte-a-la-bibliotheque.webp',
    description: 'Au comptoir d’une bibliothèque, une lectrice tend sa carte à la bibliothécaire. Plusieurs personnes attendent.',
    lieu: 'à l’accueil de la bibliothèque communale', candidat: 'une personne avec une carte provisoire', interlocuteur: 'la bibliothécaire',
    tache: 'obtenir votre carte définitive et vérifier la date de retour des livres déjà empruntés',
    dialogue: [
      ['Bonjour. Vous avez votre carte provisoire ?', 'Oui, la voici. Est-ce que je peux recevoir la carte définitive aujourd’hui ?'],
      ['Oui, je peux vous la remettre. Vous avez déjà des livres à la maison ?', 'Oui, deux livres. Avec la nouvelle carte, est-ce que je dois les rendre à la même date ?'],
    ],
  },
  {
    id: 'creneau-piscine', titre: 'Choisir une heure calme à la piscine',
    image: 'tcf/co/scenes/delf-actif/dialogue-a1-piscine-deux-interlocuteurs.png',
    description: 'Deux personnes discutent à côté du bassin couvert. Le jeune homme tient une serviette.',
    lieu: 'près du bassin de la piscine communale', candidat: 'une personne qui débute en natation', interlocuteur: 'une personne de l’équipe de la piscine',
    tache: 'demander quand il y a moins de monde et repérer la partie du bassin où vous avez pied',
    dialogue: [
      ['Bonjour. Vous venez nager pour la première fois ici ?', 'Oui, je débute. J’aimerais venir quand il y a moins de monde. Quelle heure me conseillez-vous ?'],
      ['Le mardi, c’est calme vers 10 h.', 'Merci. À quelle extrémité du bassin est-ce que j’ai pied ?'],
    ],
  },
  {
    id: 'file-rendez-vous', titre: 'Trouver la bonne file sans dépasser',
    image: 'tcf/co/scenes/delf-actif/scenario-b1-desaccord-file-guichet.png',
    description: 'Deux personnes se parlent près des barrières de la file d’attente. Une autre personne est au guichet.',
    lieu: 'dans la file d’un guichet', candidat: 'une personne qui a rendez-vous', interlocuteur: 'une personne déjà dans la file',
    tache: 'expliquer votre rendez-vous et vérifier où attendre sans prendre la place de quelqu’un',
    dialogue: [
      ['Bonjour. Vous passez devant moi ?', 'Je cherche la file pour les rendez-vous. J’ai rendez-vous à 10 h 30. Est-ce que c’est ici ?'],
      ['Ici, c’est pour les personnes sans rendez-vous.', 'Merci. Est-ce que je peux passer sur le côté pour demander au guichet ?'],
    ],
  },
  {
    id: 'proposer-activite', titre: 'Proposer une activité pour les familles',
    image: 'tcf/co/scenes/delf-actif/scenario-b1-discuter-loisirs-citoyens.png',
    description: 'Deux personnes parlent dans une cour. À côté d’elles, des jeux en bois sont posés sur une table.',
    lieu: 'dans la cour de la maison de quartier', candidat: 'une personne qui veut organiser un après-midi de jeux', interlocuteur: 'une personne bénévole de la maison de quartier',
    tache: 'proposer un après-midi de jeux pour les familles et prévoir un lieu en cas de pluie',
    dialogue: [
      ['Que pourrions-nous faire pour les familles dimanche ?', 'Je propose d’installer des jeux en bois dans la cour. Les enfants et les adultes pourront jouer ensemble.'],
      ['Bonne idée. Et s’il pleut ?', 'On peut déplacer les jeux sous le préau. Est-ce qu’il est libre dimanche ?'],
    ],
  },
  {
    id: 'reperer-exposition', titre: 'Se repérer à l’exposition du village',
    image: 'tcf/co/scenes/fetes/exposition-du-village-devant-la-mairie.webp',
    description: 'Devant la mairie, des exposants présentent leurs objets sur des tables. Des visiteurs s’arrêtent à un stand.',
    lieu: 'au premier stand de l’exposition du village', candidat: 'une personne qui souhaite voir des photos anciennes', interlocuteur: 'une personne qui tient un stand',
    tache: 'demander où sont exposées les photos anciennes et vérifier jusqu’à quelle heure les voir',
    dialogue: [
      ['Bonjour ! Vous cherchez un stand en particulier ?', 'Oui, je voudrais voir les photos anciennes du village. Où se trouve le stand ?'],
      ['C’est sous la tente au fond, près de la porte de la mairie.', 'Merci. Est-ce que les photos sont encore visibles après 17 h ?'],
    ],
  },
  {
    id: 'sinstaller-marche', titre: 'Demander comment tenir un stand au marché',
    image: 'grammaire/communication/demande-au-marche.webp',
    description: 'Deux femmes se parlent entre les étals du marché. L’une tient un panier.',
    lieu: 'sur la place du marché', candidat: 'une personne qui voudrait vendre ses créations', interlocuteur: 'une personne qui connaît les commerçants du marché',
    tache: 'identifier qui attribue les emplacements et vérifier si vous devez apporter une table',
    dialogue: [
      ['Bonjour. Vous cherchez quelque chose au marché ?', 'Bonjour. J’aimerais vendre mes poteries un samedi. À qui demander une place ?'],
      ['L’organisatrice est sous la tente à l’entrée.', 'Merci. Je vais aussi lui demander si je dois apporter ma propre table.'],
    ],
  },
  {
    id: 'aider-cuisine', titre: 'Se répartir les tâches dans une cuisine de quartier',
    image: 'grammaire/communication/i4-06-un-homme-lave-des-legumes-dans-une-cuisine-collective.webp',
    description: 'Plusieurs personnes préparent un repas dans une cuisine collective. Au premier plan, un homme rince des légumes.',
    lieu: 'dans la cuisine collective du quartier', candidat: 'une personne qui aide pour le déjeuner', interlocuteur: 'une personne qui coordonne le repas',
    tache: 'prendre en charge une tâche et demander à quelle heure le repas doit être prêt',
    dialogue: [
      ['Merci d’être venu aider. Vous voulez commencer par quoi ?', 'Je peux préparer la salade. Il faut d’abord rincer tous ces légumes ?'],
      ['Oui, les autres préparent le plat chaud.', 'D’accord. Pour quelle heure est-ce que la salade doit être prête ?'],
    ],
  },
  {
    id: 'obtenir-parcelle', titre: 'Demander une parcelle dans un jardin communal',
    image: 'grammaire/communication/f10-08-deux-personnes-parlent-pres-dun-arrosoir-au-jardin.webp',
    description: 'Deux personnes parlent à côté des bacs du jardin. L’une tient un arrosoir.',
    lieu: 'dans le jardin communal', candidat: 'une personne qui souhaite cultiver quelques légumes', interlocuteur: 'une personne qui s’occupe du jardin',
    tache: 'demander comment obtenir une parcelle libre et vérifier si les jardiniers partagent des outils',
    dialogue: [
      ['Bonjour. Vous venez visiter le jardin ?', 'Oui. J’aimerais cultiver des légumes. Comment puis-je demander une petite parcelle ?'],
      ['Laissez votre nom chez le responsable, il y a parfois des places.', 'Merci. Est-ce qu’il y a des outils à partager ou faut-il apporter les siens ?'],
    ],
  },
  {
    id: 'trier-objet', titre: 'Trier des planches à la déchèterie',
    image: 'societe/po/a2/commune-decheterie.webp',
    description: 'Une femme tient un morceau de bois. Un agent en gilet jaune lui montre le bac où se trouvent d’autres planches.',
    lieu: 'à la déchèterie communale', candidat: 'une personne qui apporte des planches', interlocuteur: 'l’agent de la déchèterie',
    tache: 'expliquer quels matériaux vous apportez et confirmer le bon bac pour chaque pièce',
    dialogue: [
      ['Bonjour. Qu’est-ce que vous apportez ?', 'Des planches d’une étagère et plusieurs barres en métal. Je peux mettre les planches dans ce bac ?'],
      ['Oui, ici c’est le bois. Les barres vont avec le métal.', 'Merci. Où se trouve le bac pour les barres ?'],
    ],
  },
  {
    id: 'reservation-salle', titre: 'Préparer le mobilier d’une salle communale',
    image: 'societe/po/a2/commune-salle-communale.webp',
    description: 'Deux personnes sont dans une salle lumineuse. Un homme montre des chaises pliées rangées contre le mur.',
    lieu: 'dans la salle communale', candidat: 'une personne qui prépare une fête', interlocuteur: 'le gardien de la salle',
    tache: 'vérifier combien de chaises sont disponibles et où les ranger après la fête',
    dialogue: [
      ['Voilà les chaises qui sont à votre disposition.', 'Merci. Nous serons 28 et nous voulons manger assis. Est-ce qu’il y a assez de chaises ?'],
      ['Oui, il y en a trente en tout.', 'Parfait. Est-ce que je dois les replier et les remettre ici à la fin ?'],
    ],
  },
  {
    id: 'se-diriger-canne', titre: 'Se faire guider vers le bon guichet',
    image: 'societe/po/a2/commune-acces-guichet.webp',
    description: 'Un homme équipé d’une canne blanche parle à une femme qui lui indique l’accueil à l’intérieur du bâtiment.',
    lieu: 'à l’entrée d’un service communal', candidat: 'une personne qui se déplace avec une canne blanche', interlocuteur: 'une personne chargée de l’accueil',
    tache: 'demander un repère clair pour rejoindre sans marche le comptoir où se tient votre rendez-vous',
    dialogue: [
      ['Bonjour. Vous cherchez l’accueil ?', 'Oui. J’ai rendez-vous au service des habitants. Y a-t-il des marches entre cette porte et le guichet ?'],
      ['Non, le sol est plat. Le guichet est à droite.', 'Merci. À partir de la porte, est-ce que je tourne tout de suite à droite ou après le tapis ?'],
    ],
  },
  {
    id: 'localiser-lampe', titre: 'Préciser l’emplacement d’une lampe en panne',
    image: 'societe/po/a2/commune-eclairage-public.webp',
    description: 'Dans la rue, une femme montre un lampadaire à un agent qui prend des notes. Il y a un banc à côté du lampadaire.',
    lieu: 'dans une rue du quartier', candidat: 'une personne qui a remarqué une panne d’éclairage', interlocuteur: 'un agent de l’équipe d’entretien',
    tache: 'identifier la lampe et dire quand vous avez remarqué la panne',
    dialogue: [
      ['Vous pouvez me montrer la lampe qui ne fonctionne plus ?', 'C’est celle près du banc, devant le numéro 12. L’autre lampe fonctionne encore.'],
      ['À quel moment avez-vous remarqué la panne ?', 'Hier vers 20 h, en rentrant. Il faisait déjà nuit dans cette partie de la rue.'],
    ],
  },
  {
    id: 'verifier-etat-civil', titre: 'Faire corriger un prénom sur un document',
    image: 'societe/po/a2/commune-etat-civil.webp',
    description: 'Au guichet, une femme et un employé regardent ensemble un document que l’employé lui présente.',
    lieu: 'au service de l’état civil', candidat: 'une personne qui voit une faute dans son prénom', interlocuteur: 'un employé du service',
    tache: 'indiquer la ligne à corriger, épeler votre prénom et demander quand le document sera prêt',
    dialogue: [
      ['Voici votre document. Est-ce que les informations sont correctes ?', 'La ligne du prénom contient une erreur. Je m’appelle Maya, M-A-Y-A. Ici, il est écrit Maia avec un I.'],
      ['Merci, je vais vérifier avec votre dossier.', 'Est-ce que je peux attendre ici ou dois-je revenir chercher le document ?'],
    ],
  },
]

export const communeOral = (theme: string) => societeA2Oral('commune', theme, scenes)
