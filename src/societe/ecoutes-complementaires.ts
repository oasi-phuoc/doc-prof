import type { GrammarCoStatement } from '@/grammaire/exercises/co-true-false'
import type { SocieteQuestion } from './types'

type Listening = {
  id: string
  title: string
  transcript: string
  questions: SocieteQuestion[]
  statements: GrammarCoStatement[]
}

function track(
  id: string, title: string, transcript: string,
  questions: readonly (readonly [string, string, string, string])[],
  statements: readonly (readonly [string, boolean, string])[],
): Listening {
  return {
    id, title, transcript,
    questions: questions.map(([prompt, answer, wrong1, wrong2]) => ({ prompt, answer, options: [answer, wrong1, wrong2] })),
    statements: statements.map(([text, correct, evidence], index) => ({ id: `affirmation-${index + 1}`, text, correct, evidence })),
  }
}

export const extraListening: Readonly<Partial<Record<string, readonly Listening[]>>> = {
  voisins: [
    track('rheinfelden-a-pied', 'Traverser le pont à Rheinfelden',
      'Bonjour. Nous sommes à Rheinfelden, en Suisse. À dix heures, nous traversons le pont sur le Rhin à pied. De l’autre côté, nous sommes en Allemagne. Le groupe s’arrête près du premier banc.',
      [
        ['Dans quel pays est le groupe au départ ?', 'En Suisse', 'En Allemagne', 'En Italie'],
        ['Comment le groupe traverse-t-il le pont ?', 'À pied', 'En bus', 'En train'],
        ['Où le groupe s’arrête-t-il ?', 'Près du premier banc', 'À la gare', 'Devant un musée'],
      ], [
        ['Le groupe traverse le pont à dix heures.', true, 'À dix heures, nous traversons le pont sur le Rhin à pied.'],
        ['Le groupe arrive en Italie.', false, 'De l’autre côté, nous sommes en Allemagne.'],
      ]),
    track('correspondance-schaan', 'Changer de bus pour Vaduz',
      'Salut. Nous partons de Buchs, en Suisse. On prend le premier bus jusqu’à Schaan. À Schaan, on change de bus pour Vaduz. Vaduz est au Liechtenstein. Je vous attends devant le musée à onze heures.',
      [
        ['De quelle ville part le groupe ?', 'De Buchs', 'De Schaan', 'De Vaduz'],
        ['À quel arrêt le groupe change-t-il de bus ?', 'À Schaan', 'À Genève', 'À Chiasso'],
        ['À quelle heure est le rendez-vous ?', 'À 11 h', 'À 10 h', 'À 9 h'],
      ], [
        ['Le groupe change de bus à Schaan.', true, 'À Schaan, on change de bus pour Vaduz.'],
        ['Le rendez-vous est à la gare.', false, 'Je vous attends devant le musée à onze heures.'],
      ]),
  ],
  cantons: [
    track('train-ne-vaud', 'De Neuchâtel à Yverdon, deux cantons',
      'Bonjour. Notre train part de Neuchâtel à neuf heures. Nous arrivons à Yverdon-les-Bains, dans le canton de Vaud. À la gare, attendez devant la sortie. Nous allons au musée à pied.',
      [
        ['D’où part le train ?', 'De Neuchâtel', 'De Berne', 'De Sion'],
        ['Dans quel canton arrive le groupe ?', 'Dans le canton de Vaud', 'Dans le canton du Tessin', 'Dans le canton de Neuchâtel'],
        ['Où retrouve-t-on le groupe ?', 'Devant la sortie de la gare', 'Dans le train', 'Devant le musée'],
      ], [
        ['Le groupe arrive dans le canton de Vaud.', true, 'Nous arrivons à Yverdon-les-Bains, dans le canton de Vaud.'],
        ['Le groupe va au musée en bus.', false, 'Nous allons au musée à pied.'],
      ]),
    track('cartes-tessin-grisons', 'Deux cartes, deux sigles cantonaux',
      'Prenez les deux cartes sur la table. La carte du Tessin porte les lettres T I. Montrez Bellinzone sur cette carte. La carte des Grisons porte les lettres G R. Sur celle-ci, cherchez Coire. Commencez par la carte du Tessin.',
      [
        ['Quel sigle est sur la carte des Grisons ?', 'GR', 'TI', 'GE'],
        ['Sur quelle carte cherche-t-on Bellinzone ?', 'Sur la carte du Tessin', 'Sur la carte des Grisons', 'Sur la carte du Jura'],
        ['Par quelle carte commence-t-on ?', 'Par la carte du Tessin', 'Par la carte des Grisons', 'Par la carte du Valais'],
      ], [
        ['On cherche Coire sur la carte des Grisons.', true, 'Sur celle-ci, cherchez Coire.'],
        ['On travaille d’abord sur les Grisons.', false, 'Commencez par la carte du Tessin.'],
      ]),
  ],
  paysages: [
    track('plaine-broye', 'Une sortie entre les champs de la Broye',
      'Bonjour à tous. Aujourd’hui, nous marchons dans la plaine de la Broye, sur le Plateau suisse. Le chemin est plat et passe entre les champs. À midi, nous mangeons près de la grange. Le retour se fait en bus.',
      [
        ['Dans quelle région a lieu la sortie ?', 'Sur le Plateau', 'Dans le Jura', 'Dans les Alpes'],
        ['Comment est le chemin ?', 'Il est plat', 'Il monte beaucoup', 'Il descend tout le temps'],
        ['Où le groupe mange-t-il à midi ?', 'Près de la grange', 'À l’arrêt de bus', 'Au sommet'],
      ], [
        ['Le chemin passe entre des champs.', true, 'Le chemin est plat et passe entre les champs.'],
        ['Le retour se fait à pied.', false, 'Le retour se fait en bus.'],
      ]),
  ],
  salaire: [
    track('horaire-apres-cloture', 'Faire vérifier des heures saisies après la clôture',
      'Bonjour, ici le service du temps de travail. Nous avons retrouvé votre permanence du vingt-sept avril. Le relevé d’avril avait été arrêté deux jours plus tôt, donc cette permanence apparaît maintenant dans le suivi de mai. Vérifiez les heures de début et de fin sur la ligne. Si l’une des heures est différente de votre note, transmettez la date de la permanence et la bonne durée à votre responsable avant mercredi midi.',
      [
        ['À quelle date a eu lieu la permanence ?', 'Le 27 avril', 'Le 25 avril', 'Le 27 mai'],
        ['Dans quel mois les heures apparaissent-elles ?', 'Dans le suivi de mai', 'Dans le suivi d’avril', 'Dans le suivi de juin'],
        ['Que faut-il relire sur la ligne ?', 'Les heures de début et de fin', 'Le total des retenues', 'Le lieu de départ du train'],
        ['Quand faut-il transmettre la correction éventuelle ?', 'Avant mercredi midi', 'Vendredi matin', 'Le dernier jour du mois'],
      ], [
        ['La clôture du relevé d’avril a eu lieu avant la permanence.', true, 'Le relevé d’avril avait été arrêté deux jours plus tôt, donc cette permanence apparaît maintenant dans le suivi de mai.'],
        ['On vérifie la ligne en lisant le montant net.', false, 'Vérifiez les heures de début et de fin sur la ligne.'],
      ]),
    track('net-frais-virement', 'Rapprocher le salaire net et un remboursement de frais',
      'Bonjour Madame. Votre fiche de juin indique trois mille neuf cent dix francs de salaire net. Le versement atteint trois mille neuf cent trente-quatre francs, car il inclut aussi le remboursement de votre billet de train de vingt-quatre francs. Vous trouverez ce remboursement sur une ligne séparée, après le net. Si vous cherchez le justificatif du déplacement, retrouvez la référence de la demande dans la rubrique Frais. Le décompte de salaire reste dans la rubrique Salaires.',
      [
        ['Quel montant est indiqué comme salaire net ?', '3 910 CHF', '3 934 CHF', '24 CHF'],
        ['Pourquoi le montant versé est-il plus élevé ?', 'Le billet de train a été remboursé', 'Une cotisation a été retenue deux fois', 'Le salaire de juillet a été ajouté'],
        ['Où se trouve le remboursement sur la fiche ?', 'Sur une ligne après le net', 'Au-dessus du brut', 'Dans la rubrique Congés'],
        ['Dans quelle rubrique retrouver la référence du déplacement ?', 'Frais', 'Salaires', 'Horaires'],
      ], [
        ['Le virement inclut vingt-quatre francs de remboursement.', true, 'Le versement atteint trois mille neuf cent trente-quatre francs, car il inclut aussi le remboursement de votre billet de train de vingt-quatre francs.'],
        ['La référence du déplacement se retrouve dans Salaires.', false, 'Si vous cherchez le justificatif du déplacement, retrouvez la référence de la demande dans la rubrique Frais.'],
      ]),
  ],
  pouvoirs: [
    track('visite-deux-chambres', 'Une visite des deux chambres du Parlement',
      'Bonjour et bienvenue. Pour cette visite de l’Assemblée fédérale, nous commencerons par la tribune du Conseil national, la chambre qui représente le peuple. Nous passerons ensuite du côté du Conseil des États, qui représente les cantons. Les deux conseils examinent des projets de loi fédérale. Regardez le nom de chaque chambre sur le plan. À la fin, nous reprendrons ensemble la différence entre le Parlement et le Conseil fédéral, qui dirige le gouvernement.',
      [
        ['Par quelle chambre commence la visite ?', 'Le Conseil national', 'Le Conseil des États', 'Le Conseil fédéral'],
        ['Qui le Conseil des États représente-t-il ?', 'Les cantons', 'Les tribunaux', 'Les visiteurs'],
        ['De quel type de projets parlent les deux chambres ?', 'Des projets de loi fédérale', 'Des chantiers d’un seul quartier', 'Des jugements du tribunal'],
        ['Quelle autorité dirige le gouvernement ?', 'Le Conseil fédéral', 'Le Conseil des États', 'Le greffe'],
      ], [
        ['La visite commence par le Conseil des États.', false, 'Pour cette visite de l’Assemblée fédérale, nous commencerons par la tribune du Conseil national, la chambre qui représente le peuple.'],
        ['Le Conseil des États représente les cantons.', true, 'Nous passerons ensuite du côté du Conseil des États, qui représente les cantons.'],
      ]),
    track('orientation-greffe', 'S’orienter avant un rendez-vous au tribunal',
      'Bonjour Madame, vous avez appelé le greffe au sujet de votre rendez-vous. Pour entrer sans marche, utilisez la porte côté cour, puis demandez la salle trois au guichet d’accueil. Gardez votre convocation à portée de main, elle indique la référence du dossier. Si votre question concerne les pièces à transmettre, relisez la marche à suivre indiquée sur la deuxième page. L’accueil peut vous renseigner sur l’accès et les horaires.',
      [
        ['Quelle entrée est accessible sans marche ?', 'La porte côté cour', 'L’entrée sur la rue principale', 'Le passage côté parking'],
        ['Quelle salle faut-il demander ?', 'La salle 3', 'La salle 2', 'La salle 13'],
        ['Sur quel document figure la référence du dossier ?', 'La convocation', 'Le plan du quartier', 'Le règlement cantonal'],
        ['Où lire la démarche pour les pièces à transmettre ?', 'Sur la deuxième page de la convocation', 'Sur la porte de la salle', 'Sur la première page du plan de ville'],
      ], [
        ['La référence du dossier figure sur la convocation.', true, 'Gardez votre convocation à portée de main, elle indique la référence du dossier.'],
        ['Pour entrer sans marche, il faut passer par la rue principale.', false, 'Pour entrer sans marche, utilisez la porte côté cour, puis demandez la salle trois au guichet d’accueil.'],
      ]),
  ],
  'trois-piliers': [
    track('transfert-reception', 'Suivre un transfert entre deux caisses',
      'Bonjour, ici la caisse de pension qui reprend votre dossier. Nous avons reçu le courrier de votre ancienne institution lundi. Le courrier annonce le transfert de votre avoir, mais il ne confirme pas la réception du montant. Pour suivre le transfert, ouvrez la rubrique Correspondance. Quand le versement sera enregistré, vous recevrez un second avis. Si vous devez nous rappeler, indiquez le numéro qui apparaît en haut du premier courrier.',
      [
        ['Qu’a reçu la nouvelle caisse lundi ?', 'Le courrier de l’ancienne institution', 'La confirmation du versement', 'Une demande de rente A V S'],
        ['Où doit-on chercher les avis sur le transfert ?', 'Dans la rubrique Correspondance', 'Dans la rubrique Salaires', 'Dans la rubrique Épargne privée'],
        ['Qu’est-ce qui arrive lorsque le versement est enregistré ?', 'Un second avis', 'Une nouvelle carte', 'Un certificat de salaire'],
        ['Quel numéro faut-il donner en cas de rappel ?', 'Celui qui figure sur le premier courrier', 'Celui du compte bancaire', 'Celui du nouvel employeur'],
      ], [
        ['Le premier courrier confirme déjà la réception du montant.', false, 'Le courrier annonce le transfert de votre avoir, mais il ne confirme pas la réception du montant.'],
        ['Un nouvel avis est prévu après l’enregistrement du versement.', true, 'Quand le versement sera enregistré, vous recevrez un second avis.'],
      ]),
    track('attestation-privee', 'Retrouver son attestation de prévoyance privée',
      'Bonjour Madame. Pour votre dossier, vous cherchez l’attestation annuelle du pilier trois a. Vous trouverez les opérations et le solde sur le relevé courant. Pour l’attestation, ouvrez plutôt la rubrique Documents annuels, puis choisissez l’année demandée. Le titre doit mentionner les versements de prévoyance. Si vous ne voyez que le relevé, envoyez une demande depuis la messagerie en précisant l’année voulue. Une copie sera déposée dans votre espace.',
      [
        ['Quel document la personne cherche-t-elle ?', 'L’attestation annuelle du pilier 3a', 'Le certificat du deuxième pilier', 'L’extrait AVS'],
        ['Quelles informations donne le relevé courant ?', 'Les opérations et le solde', 'La date de départ à la retraite', 'Les périodes de travail chez différents employeurs'],
        ['Dans quelle rubrique chercher l’attestation ?', 'Documents annuels', 'Correspondance professionnelle', 'Informations bancaires'],
        ['Que faut-il préciser dans une demande de copie ?', 'L’année voulue', 'Le salaire de l’employeur actuel', 'Le numéro de l’ancien certificat de prévoyance'],
      ], [
        ['Le document recherché appartient au deuxième pilier.', false, 'Pour votre dossier, vous cherchez l’attestation annuelle du pilier trois a.'],
        ['Il faut indiquer l’année voulue pour demander une copie.', true, 'Si vous ne voyez que le relevé, envoyez une demande depuis la messagerie en précisant l’année voulue.'],
      ]),
  ],
}

export const additionalListening: Readonly<Record<string, Listening>> = {
  voisins: track('deux-trajets', 'Deux départs vers la frontière',
    'Bonjour, ici l’accueil. Pour aller à Chiasso, restez en Suisse. Pour aller à Côme, prenez le train pour l’Italie. Le point de rendez-vous est devant la gare de Chiasso, à neuf heures.',
    [
      ['Dans quel pays se trouve Côme ?', 'En Italie', 'En France', 'En Suisse'],
      ['Où est le point de rendez-vous ?', 'Devant la gare de Chiasso', 'Devant la gare de Côme', 'À l’office du tourisme'],
      ['À quelle heure est le rendez-vous ?', 'À 9 h', 'À 8 h', 'À 10 h'],
    ], [
      ['À Chiasso, on reste en Suisse.', true, 'Pour aller à Chiasso, restez en Suisse.'],
      ['Le groupe se retrouve à Côme.', false, 'Le point de rendez-vous est devant la gare de Chiasso, à neuf heures.'],
    ]),
  cantons: track('lausanne-sion', 'Deux courriers pour deux cantons',
    'Sur la première enveloppe, je lis Lausanne et le sigle vé dé. Vé dé, c’est Vaud. Sur la deuxième, je lis Sion et le sigle vé èsse. Vé èsse, c’est le Valais. Pour la pochette du Valais, prends la deuxième enveloppe.',
    [
      ['Dans quel canton se trouve Lausanne ?', 'Vaud', 'Valais', 'Genève'],
      ['Quel sigle lit-on sur la deuxième enveloppe ?', 'VS', 'VD', 'GE'],
      ['Quelle ville est écrite sur l’enveloppe pour le Valais ?', 'Sion', 'Lausanne', 'Berne'],
    ], [
      ['VD désigne le canton de Vaud.', true, 'Vé dé, c’est Vaud.'],
      ['La deuxième enveloppe indique Lausanne.', false, 'Sur la deuxième, je lis Sion et le sigle vé èsse.'],
    ]),
  paysages: track('guide-du-jura', 'Le guide prépare une balade dans le Jura',
    'Bienvenue dans le Jura. Aujourd’hui, on marche en forêt. Nous descendons dans la vallée. Il y a des montagnes autour. Le rendez-vous est à dix heures, près du parking.',
    [
      ['Dans quelle région se trouve le groupe ?', 'Dans le Jura', 'Dans les Alpes', 'Sur le Plateau'],
      ['Où descend le groupe ?', 'Dans la vallée', 'Au bord du lac', 'À la gare'],
      ['Où est le rendez-vous ?', 'Près du parking', 'Devant un musée', 'Près du pont'],
    ], [
      ['Le groupe va marcher en forêt.', true, 'Aujourd’hui, on marche en forêt.'],
      ['Le guide donne rendez-vous à la gare.', false, 'Le rendez-vous est à dix heures, près du parking.'],
    ]),
  eaux: track('en-bateau', 'Le bateau et le lac de Neuchâtel',
    'Regardez à gauche. C’est le lac de Neuchâtel. Le bateau part du port à onze heures. Moi, je vais rester sur la rive. Je vous attends devant le port à midi.',
    [
      ['Quel lac est nommé ?', 'Le lac de Neuchâtel', 'Le Léman', 'Le lac de Bienne'],
      ['Quand part le bateau ?', 'À 11 h', 'À midi', 'À 10 h'],
      ['Où la personne attend-elle le groupe ?', 'Devant le port', 'Sur le bateau', 'Devant la gare'],
    ], [
      ['Le bateau part à onze heures.', true, 'Le bateau part du port à onze heures.'],
      ['La personne monte dans le bateau.', false, 'Moi, je vais rester sur la rive.'],
    ]),
  langues: track('accueil-bienne', 'Un message d’accueil à Bienne',
    'Bonjour. Vous pouvez parler français ou allemand au guichet. Notre adresse est huit, rue des Ateliers, à Bienne. Le code postal est deux mille cinq cent deux. Le guichet ferme à quatre heures.',
    [
      ['Quelle langue, avec le français, est proposée ?', 'L’allemand', 'L’italien', 'L’espagnol'],
      ['Quel est le nom de la rue ?', 'Rue des Ateliers', 'Rue de la Gare', 'Rue du Parc'],
      ['Quel est le code postal ?', '2502', '2025', '5202'],
    ], [
      ['Le guichet se trouve à Bienne.', true, 'Notre adresse est huit, rue des Ateliers, à Bienne.'],
      ['L’accueil propose l’italien et le français.', false, 'Vous pouvez parler français ou allemand au guichet.'],
    ]),
  histoire: track('deux-cartels', 'Le guide compare deux dates',
    'Commençons par la vitrine de gauche. En mille huit cent quarante-huit, une Constitution crée l’État fédéral moderne. Avancez ensuite vers la seconde vitrine. Le cartel de mille neuf cent soixante et onze parle du droit de vote des femmes au niveau fédéral. Les deux vitrines montrent donc deux changements différents.',
    [
      ['Que présente la première vitrine ?', 'La création de l’État fédéral moderne', 'L’entrée du Jura dans la Confédération', 'Le droit de vote des femmes au niveau fédéral'],
      ['Quelle année lit-on dans la seconde vitrine ?', '1971', '1848', '1979'],
      ['À quel niveau le droit de vote change-t-il en 1971, selon le guide ?', 'Au niveau fédéral', 'Dans une seule commune', 'Dans tous les pays voisins'],
    ], [
      ['La première vitrine présente la Constitution de 1848.', true, 'En mille huit cent quarante-huit, une Constitution crée l’État fédéral moderne.'],
      ['Le cartel de 1971 parle de la création d’un canton.', false, 'Le cartel de mille neuf cent soixante et onze parle du droit de vote des femmes au niveau fédéral.'],
    ]),
  commune: track('guichet-deplace', 'Le rendez-vous change de guichet',
    'Bonjour, c’est le service des habitants. Votre rendez-vous reste fixé à jeudi, à quinze heures. Le guichet du rez-de-chaussée est fermé pour travaux. Présentez-vous au guichet cinq, au premier étage. Apportez la confirmation du rendez-vous et une pièce d’identité.',
    [
      ['Quand le rendez-vous a-t-il lieu ?', 'Jeudi à 15 h', 'Vendredi à 15 h', 'Jeudi à 17 h'],
      ['À quel guichet faut-il aller ?', 'Au guichet 5', 'Au guichet 2', 'Au guichet du rez-de-chaussée'],
      ['Que faut-il apporter en plus de la confirmation ?', 'Une pièce d’identité', 'Une photo', 'Une facture'],
    ], [
      ['L’heure du rendez-vous est maintenue.', true, 'Votre rendez-vous reste fixé à jeudi, à quinze heures.'],
      ['Le guichet du rez-de-chaussée reste ouvert.', false, 'Le guichet du rez-de-chaussée est fermé pour travaux.'],
    ]),
  transports: track('correspondance-vevey', 'Une correspondance à Vevey',
    'Mesdames et messieurs, notre train arrive à Vevey à dix heures vingt-six. Si vous continuez vers Blonay, le train de dix heures trente part de la voie quatre. Pour rejoindre le bord du lac, prenez le bus six devant la gare. Le prochain bus part à dix heures quarante.',
    [
      ['À quelle heure le train arrive-t-il à Vevey ?', 'À 10 h 26', 'À 10 h 30', 'À 10 h 40'],
      ['De quelle voie part le train vers Blonay ?', 'De la voie 4', 'De la voie 6', 'De la voie 2'],
      ['Quel bus faut-il prendre pour aller au bord du lac ?', 'Le bus 6', 'Le bus 4', 'Le bus 2'],
    ], [
      ['Le train vers Blonay part à 10 h 30.', true, 'Si vous continuez vers Blonay, le train de dix heures trente part de la voie quatre.'],
      ['Le bus pour le bord du lac part de la voie quatre.', false, 'Pour rejoindre le bord du lac, prenez le bus six devant la gare.'],
    ]),
  logement: track('eau-dans-la-cave', 'La régie rappelle au sujet de la cave',
    'Bonjour, ici la régie. Merci pour votre message au sujet de l’eau dans la cave. Un technicien passera demain entre huit heures et dix heures pour vérifier la conduite près de la porte. Laissez le passage libre. La buanderie reste ouverte à son horaire habituel.',
    [
      ['Quel problème la personne a-t-elle signalé ?', 'De l’eau dans la cave', 'Une panne dans l’ascenseur', 'Une porte cassée'],
      ['Quand le technicien passera-t-il ?', 'Demain entre 8 h et 10 h', 'Aujourd’hui entre 8 h et 10 h', 'Demain entre 10 h et midi'],
      ['Que demande la régie ?', 'De laisser le passage libre', 'De fermer la buanderie', 'De déplacer le rendez-vous'],
    ], [
      ['Le technicien vérifie la conduite près de la porte.', true, 'Un technicien passera demain entre huit heures et dix heures pour vérifier la conduite près de la porte.'],
      ['La buanderie est fermée demain matin.', false, 'La buanderie reste ouverte à son horaire habituel.'],
    ]),
  formation: track('portes-ouvertes', 'Les portes ouvertes d’un centre de formation',
    'Bonjour. La séance sur l’apprentissage commence à dix-huit heures dans la salle deux. Vous pourrez rencontrer une apprentie et une personne qui la forme en entreprise. Si vous souhaitez ensuite un entretien individuel, inscrivez-vous à l’accueil avant de partir.',
    [
      ['À quelle heure commence la séance ?', 'À 18 h', 'À 16 h', 'À 20 h'],
      ['Qui les participants pourront-ils rencontrer ?', 'Une apprentie et une personne qui la forme', 'Deux parents d’élèves', 'La directrice et le médecin scolaire'],
      ['Que faut-il faire pour obtenir un entretien individuel ?', 'S’inscrire à l’accueil', 'Aller directement dans la salle 2', 'Téléphoner le lendemain'],
    ], [
      ['La séance a lieu dans la salle deux.', true, 'La séance sur l’apprentissage commence à dix-huit heures dans la salle deux.'],
      ['L’inscription pour un entretien se fait le lendemain.', false, 'Si vous souhaitez ensuite un entretien individuel, inscrivez-vous à l’accueil avant de partir.'],
    ]),
  'assurance-maladie': track('deux-documents', 'La prime et le décompte',
    'Bonjour, je vous rappelle au sujet des documents que vous avez reçus. La facture de prime concerne le mois de juin. Le décompte concerne votre consultation du quinze avril. Dans ce décompte, quarante francs restent à votre charge. Si vous souhaitez connaître le détail du calcul, indiquez la référence A dix-sept quand vous contactez notre service.',
    [
      ['Quel document concerne la consultation du 15 avril ?', 'Le décompte', 'La facture de prime', 'La carte d’assurance'],
      ['Quel montant reste à la charge de la personne ?', '40 CHF', '15 CHF', '17 CHF'],
      ['Quelle information faut-il indiquer pour demander le détail du calcul ?', 'La référence A17', 'Le prix de la prime de juin', 'Le numéro du cabinet médical'],
    ], [
      ['La facture de prime concerne juin.', true, 'La facture de prime concerne le mois de juin.'],
      ['La référence A17 indique le montant à payer.', false, 'Si vous souhaitez connaître le détail du calcul, indiquez la référence A dix-sept quand vous contactez notre service.'],
    ]),
  'trois-piliers': track('deux-attestations', 'Deux documents de prévoyance à demander',
    'Vous souhaitez préparer un dossier pour votre retraite. Pour obtenir un extrait de votre compte A V S, adressez-vous à une caisse de compensation A V S. Pour le certificat de prévoyance professionnelle, contactez votre caisse de pension. Si vous ne connaissez pas son nom, demandez-le au service du personnel. Un justificatif de pilier trois a concerne l’épargne privée.',
    [
      ['Qui peut fournir un extrait du compte AVS ?', 'Une caisse de compensation AVS', 'Le service du personnel', 'La caisse maladie'],
      ['À qui demander le nom de la caisse de pension ?', 'Au service du personnel', 'À la commune', 'Au médecin'],
      ['Quel document concerne l’épargne privée ?', 'Un justificatif de pilier 3a', 'L’extrait du compte AVS', 'Le certificat de la caisse de pension'],
    ], [
      ['Le certificat professionnel se demande à la caisse de pension.', true, 'Pour le certificat de prévoyance professionnelle, contactez votre caisse de pension.'],
      ['Le service du personnel établit l’extrait du compte AVS.', false, 'Pour obtenir un extrait de votre compte A V S, adressez-vous à une caisse de compensation A V S.'],
    ]),
  pouvoirs: track('deux-services', 'Qui répond aux habitants ?',
    'Bonjour, vous êtes au service communal des travaux. Nous pouvons vous renseigner sur les heures du chantier de votre rue et sur l’accès aux immeubles. Si votre question concerne les règles cantonales de l’école, adressez-vous au service de l’enseignement du canton. Avant de téléphoner, notez le nom de votre rue ou celui de l’école, selon votre question.',
    [
      ['Quel service renseigne sur l’accès aux immeubles pendant le chantier ?', 'Le service communal des travaux', 'Le service cantonal de l’enseignement', 'Le Tribunal fédéral'],
      ['Quel sujet est renvoyé au canton ?', 'Les règles cantonales de l’école', 'L’heure de fermeture du chantier', 'L’accès à l’entrée de l’immeuble'],
      ['Qu’est-il conseillé de noter avant d’appeler pour le chantier ?', 'Le nom de la rue', 'Le nom de l’école', 'Le numéro de passeport'],
    ], [
      ['Le service communal renseigne sur l’accès aux immeubles.', true, 'Nous pouvons vous renseigner sur les heures du chantier de votre rue et sur l’accès aux immeubles.'],
      ['Le service communal explique les règles cantonales de l’école.', false, 'Si votre question concerne les règles cantonales de l’école, adressez-vous au service de l’enseignement du canton.'],
    ]),
  participer: track('consultation-ecrite', 'Deux façons de donner son avis sur le quartier',
    'La commune invite les habitants à proposer des améliorations pour la place du quartier. La rencontre commence mardi à dix-neuf heures à la salle des fêtes. Si vous ne pouvez pas venir, envoyez votre proposition par courriel avant vendredi midi. Pensez à expliquer à quel endroit vous voulez faire un changement et pourquoi.',
    [
      ['Sur quoi porte la consultation ?', 'La place du quartier', 'L’horaire des trains', 'Le prix des abonnements de sport'],
      ['Quelle solution est proposée en cas d’absence ?', 'Envoyer un courriel', 'Déposer un bulletin de vote', 'Téléphoner après vendredi'],
      ['Que doit expliquer chaque proposition ?', 'Le lieu du changement et sa raison', 'Le nom des personnes présentes', 'Le montant d’un devis'],
    ], [
      ['La rencontre commence mardi à 19 h.', true, 'La rencontre commence mardi à dix-neuf heures à la salle des fêtes.'],
      ['Le courriel doit arriver au plus tard le lundi suivant.', false, 'Si vous ne pouvez pas venir, envoyez votre proposition par courriel avant vendredi midi.'],
    ]),
  salaire: track('appel-salaire', 'La réponse du service des salaires',
    'Bonjour, ici le service des salaires. Votre décompte de mai indique trois mille six cents francs de salaire brut. Les retenues de cet exemple s’élèvent à trois cent vingt francs. Le montant net à verser est donc de trois mille deux cent quatre-vingts francs. Si vous avez une question sur une retenue, indiquez le mois du décompte et le nom de la ligne qui pose problème.',
    [
      ['Quel montant figure sur la ligne du salaire brut ?', '3 600 CHF', '3 280 CHF', '320 CHF'],
      ['Quel montant sera versé dans cet exemple ?', '3 280 CHF', '3 600 CHF', '320 CHF'],
      ['Quelles précisions faut-il donner pour une question sur une retenue ?', 'Le mois et le nom de la ligne', 'Le numéro du compte et la date du versement', 'Le montant brut et l’adresse du domicile'],
    ], [
      ['Le message porte sur le décompte de mai.', true, 'Votre décompte de mai indique trois mille six cents francs de salaire brut.'],
      ['Les retenues s’élèvent à 3 280 francs.', false, 'Les retenues de cet exemple s’élèvent à trois cent vingt francs.'],
    ]),
}
