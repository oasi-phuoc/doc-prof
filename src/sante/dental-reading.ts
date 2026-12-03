import { dentalReadingId } from './soins-topics'

type DentalReading = {
  id: string
  title: string
  genre: 'e' | 'w' | 'a'
  text: string
  questions: [question: string, answer: string, distractor1: string, distractor2: string][]
}

const readings: DentalReading[] = [
  { id: 'sante-dentiste-ce-courriel', title: 'Préparer la visite au cabinet dentaire', genre: 'e',
    text: 'Objet : Votre rendez-vous de jeudi\n\nBonjour Madame Rami,\n\nVotre rendez-vous est jeudi à 14 h au cabinet des Lilas. Apportez votre carte d’assurance. La dentiste regardera la dent qui vous fait mal. Si vous ne pouvez pas venir, appelez-nous avant mercredi à 18 h.\n\nLe secrétariat',
    questions: [
      ['Quel jour est le rendez-vous ?', 'Jeudi', 'Mardi', 'Vendredi'],
      ['À quelle heure commence-t-il ?', 'À 14 h', 'À 18 h', 'À 16 h'],
      ['Que faut-il apporter ?', 'La carte d’assurance', 'La brosse à dents', 'Une radiographie'],
      ['Pourquoi la dentiste reçoit-elle Mme Rami ?', 'Elle a mal à une dent.', 'Elle vient chercher une carte.', 'Elle apporte un appareil dentaire.'],
    ] },
  { id: 'sante-dentiste-ce-message', title: 'Après le contrôle des dents', genre: 'w',
    text: 'Salut Lina ! Je sors du cabinet dentaire. La dentiste a pris une radio de ma dent. Elle m’a donné un nouveau rendez-vous mardi à 15 h. Je passe à la pharmacie pour acheter une brosse à dents souple. Je rentre ensuite. À ce soir ! — Nino',
    questions: [
      ['Qui envoie le message ?', 'Nino', 'Lina', 'La dentiste'],
      ['Qu’a fait la dentiste ?', 'Elle a pris une radio.', 'Elle a vendu une brosse à dents.', 'Elle a annulé le rendez-vous.'],
      ['Quand Nino revient-il au cabinet ?', 'Mardi à 15 h', 'Ce soir à 15 h', 'Jeudi à 17 h'],
      ['Que veut acheter Nino ?', 'Une brosse à dents souple', 'Une carte d’assurance', 'Un tube de sirop'],
    ] },
  {
    id: dentalReadingId,
    title: 'Un rendez-vous au cabinet dentaire',
    genre: 'a',
    text: 'Note du secrétariat\n\nM. Collet peut venir aujourd’hui à 15 h 45. Cette heure ne lui convient pas. Le cabinet n’a plus de place aujourd’hui. La secrétaire propose lundi à 18 h 30. M. Collet accepte et donne les lettres de son nom. C’est sa première visite. Il doit arriver 10 minutes avant le rendez-vous.',
    questions: [
      ['Quelle heure est proposée aujourd’hui ?', '15 h 45', '15 h 15', '18 h 30'],
      ['Quel rendez-vous M. Collet accepte-t-il ?', 'Lundi à 18 h 30', 'Lundi à 15 h 45', 'Aujourd’hui à 18 h 30'],
      ['Que fait M. Collet pour aider la secrétaire à écrire son nom ?', 'Il donne les lettres de son nom.', 'Il montre une carte.', 'Il demande l’adresse.'],
      ['Quand doit-il arriver ?', 'Dix minutes avant le rendez-vous', 'Exactement à l’heure', 'Dix minutes après le rendez-vous'],
    ],
  },
  {
    id: 'sante-dentiste-ce-entree',
    title: 'L’entrée du cabinet pendant les travaux',
    genre: 'a',
    text: 'Pendant les travaux, la porte avec la croix verte est fermée. Entrez par la cour, à côté de la boulangerie. Le cabinet est au premier étage. Si vous avez besoin de l’ascenseur, sonnez à la porte de la cour.',
    questions: [
      ['Pourquoi la porte avec la croix verte est-elle fermée ?', 'Il y a des travaux.', 'Le cabinet est en vacances.', 'La boulangerie est fermée.'],
      ['Par où faut-il entrer ?', 'Par la cour', 'Par la boulangerie', 'Par le garage'],
      ['À quel étage se trouve le cabinet ?', 'Au premier étage', 'Au deuxième étage', 'Au rez-de-chaussée'],
      ['Que faut-il faire si on a besoin de l’ascenseur ?', 'Sonner dans la cour.', 'Appeler la boulangerie.', 'Attendre dans la rue.'],
    ],
  },
  {
    id: 'sante-dentiste-ce-retard-bus',
    title: 'Le bus est en retard',
    genre: 'w',
    text: 'Salut Nour ! Le bus 4 est bloqué. Je vais arriver au cabinet avec dix minutes de retard. J’ai déjà téléphoné au secrétariat. On garde mon rendez-vous. Tu peux m’attendre dans la salle d’attente ? — Sami',
    questions: [
      ['Quel bus est bloqué ?', 'Le bus 4', 'Le bus 10', 'Le bus 14'],
      ['Quel retard Sami annonce-t-il ?', 'Dix minutes', 'Cinq minutes', 'Vingt minutes'],
      ['À qui Sami a-t-il déjà téléphoné ?', 'Au secrétariat', 'À la pharmacie', 'Au chauffeur'],
      ['Où Nour peut-elle attendre Sami ?', 'Dans la salle d’attente', 'Devant la pharmacie', 'Dans le bus'],
    ],
  },
  {
    id: 'sante-dentiste-ce-radio-a-transmettre',
    title: 'Envoyer une ancienne radio',
    genre: 'e',
    text: 'Objet : Votre ancienne radio\n\nBonjour Monsieur Diallo,\n\nVotre nouveau dentiste veut regarder votre radio du mois de mai. Vous pouvez envoyer le fichier par courriel ou l’apporter sur une clé USB. Si vous n’avez plus la radio, appelez votre ancien cabinet.\n\nMerci,\nLe secrétariat',
    questions: [
      ['Quel document demande le secrétariat ?', 'Une radio du mois de mai', 'Une facture du mois de mai', 'Une ordonnance du mois de mai'],
      ['Qui veut regarder le document ?', 'Le nouveau dentiste', 'Le pharmacien', 'L’assureur'],
      ['Sur quoi peut-on apporter le fichier ?', 'Une clé USB', 'Une carte d’assurance', 'Une carte de rendez-vous'],
      ['Qui faut-il appeler si le fichier manque ?', 'L’ancien cabinet', 'Le nouveau patient', 'L’accueil de la pharmacie'],
    ],
  },
  {
    id: 'sante-dentiste-ce-brosse-atelier',
    title: 'Un atelier pour apprendre à se brosser les dents',
    genre: 'a',
    text: 'Atelier gratuit vendredi de 16 h à 17 h à la maison de quartier. Une assistante dentaire montre le brossage sur de grandes dents en plastique. Les participants apportent une petite serviette. Les brosses à dents sont sur place. Inscription à l’accueil.',
    questions: [
      ['Quand a lieu l’atelier ?', 'Vendredi de 16 h à 17 h', 'Jeudi de 16 h à 17 h', 'Vendredi de 17 h à 18 h'],
      ['Sur quoi l’assistante montre-t-elle le brossage ?', 'Des dents en plastique', 'Un écran', 'Une photo'],
      ['Que faut-il apporter ?', 'Une petite serviette', 'Une brosse à dents', 'Un verre'],
      ['Où s’inscrit-on ?', 'À l’accueil', 'Chez le dentiste', 'À la pharmacie'],
    ],
  },
  {
    id: 'sante-dentiste-ce-boite-appareil',
    title: 'La boîte de l’appareil dentaire',
    genre: 'w',
    text: 'Bonjour Maman ! J’ai laissé la boîte bleue de mon appareil dentaire sur la table de la cuisine. Elle est près de la corbeille de fruits. J’en ai besoin pour la visite de cet après-midi. Tu peux la mettre dans mon sac gris ? — Lila',
    questions: [
      ['De quelle couleur est la boîte ?', 'Bleue', 'Grise', 'Verte'],
      ['Où est la boîte ?', 'Sur la table de la cuisine', 'Dans le sac gris', 'Dans la salle de bain'],
      ['Quand Lila a-t-elle besoin de la boîte ?', 'Cet après-midi', 'Ce matin', 'Demain matin'],
      ['Où sa maman doit-elle mettre la boîte ?', 'Dans le sac gris de Lila', 'Dans la corbeille', 'À la pharmacie'],
    ],
  },
  {
    id: 'sante-dentiste-ce-devis',
    title: 'Lire le devis avant le soin',
    genre: 'e',
    text: 'Objet : Le prix du soin\n\nBonjour Sofia,\n\nVoici le devis pour réparer votre dent. Le soin coûte 180 francs. Lisez le document avant de choisir un rendez-vous. Si vous avez une question sur le prix, appelez Mme Lopez le matin.\n\nLe cabinet du Parc',
    questions: [
      ['Quel document est envoyé ?', 'Un devis', 'Une radiographie', 'Une ordonnance'],
      ['Quel est le prix indiqué ?', '180 francs', '80 francs', '118 francs'],
      ['Quand faut-il lire le document ?', 'Avant de choisir un rendez-vous', 'Après le soin', 'Après le paiement'],
      ['Quand peut-on appeler Mme Lopez ?', 'Le matin', 'À midi', 'Le soir'],
    ],
  },
  {
    id: 'sante-dentiste-ce-plan-urgence',
    title: 'Le cabinet est fermé samedi',
    genre: 'a',
    text: 'Samedi, le cabinet de la Gare est fermé. Pour un problème urgent, appelez le cabinet du Lac de 9 h à 12 h. Avant de vous déplacer, téléphonez pour expliquer le problème. Pour un contrôle, rappelez le cabinet de la Gare lundi.',
    questions: [
      ['Quel cabinet est fermé samedi ?', 'Le cabinet de la Gare', 'Le cabinet du Lac', 'Les deux cabinets'],
      ['Quel cabinet appeler en cas de problème urgent samedi ?', 'Le cabinet du Lac', 'Le cabinet de la Gare', 'La pharmacie de la Gare'],
      ['Quand le cabinet du Lac répond-il au téléphone ?', 'De 9 h à 12 h', 'De 12 h à 15 h', 'De 15 h à 19 h'],
      ['Quel jour rappeler pour un contrôle ?', 'Lundi', 'Samedi', 'Dimanche'],
    ],
  },
  {
    id: 'sante-dentiste-ce-dent-tombee',
    title: 'Une dent de lait',
    genre: 'w',
    text: 'Papa, Nina a perdu sa première dent de lait au goûter. Elle va bien. Elle a mis la dent dans une enveloppe jaune. L’enveloppe est dans le tiroir du salon. Elle veut te la montrer quand tu rentres. — Alex',
    questions: [
      ['Quand Nina a-t-elle perdu sa dent ?', 'Au goûter', 'Au petit déjeuner', 'Pendant la nuit'],
      ['Quelle dent est tombée ?', 'Une dent de lait', 'Une dent cassée', 'Une dent de devant déjà réparée'],
      ['Où est l’enveloppe ?', 'Dans un tiroir du salon', 'Sur la table de la cuisine', 'Dans le sac d’école'],
      ['À qui Nina veut-elle montrer la dent ?', 'À son papa', 'À Alex', 'À sa dentiste'],
    ],
  },
  {
    id: 'sante-dentiste-ce-controle-et-detartrage',
    title: 'Deux soins sur la même liste',
    genre: 'e',
    text: 'Objet : Votre visite avec Mme Rey\n\nBonjour M. Ba,\n\nVendredi à 11 h, Mme Rey contrôle vos dents. Le détartrage aura lieu une autre fois. Pour le détartrage, choisissez un jour à l’accueil après le contrôle. Le rendez-vous de vendredi dure environ vingt minutes.',
    questions: [
      ['Qui contrôle les dents vendredi ?', 'Mme Rey', 'M. Ba', 'Le secrétaire'],
      ['Quel soin a lieu vendredi ?', 'Un contrôle', 'Un détartrage', 'Une radio'],
      ['Où faut-il choisir le jour du détartrage ?', 'À l’accueil', 'Dans la pharmacie', 'Dans la salle de radio'],
      ['Combien de temps dure le contrôle ?', 'Environ vingt minutes', 'Environ dix minutes', 'Environ une heure'],
    ],
  },
  {
    id: 'sante-dentiste-ce-objets-attente',
    title: 'Objets trouvés dans la salle d’attente',
    genre: 'a',
    text: 'Une écharpe noire et une trousse rouge sont à l’accueil du cabinet. La trousse contient une brosse à dents neuve. Pour reprendre votre objet, dites sa couleur à la secrétaire. L’accueil ferme à 17 h 30.',
    questions: [
      ['Quels objets sont à l’accueil ?', 'Une écharpe et une trousse', 'Un manteau et un sac', 'Une brosse et une clé'],
      ['Que contient la trousse ?', 'Une brosse à dents neuve', 'Une carte d’assurance', 'Un stylo rouge'],
      ['Que faut-il dire à la secrétaire ?', 'La couleur de l’objet', 'Le prix de l’objet', 'L’heure du rendez-vous'],
      ['À quelle heure ferme l’accueil ?', '17 h 30', '17 h', '18 h 30'],
    ],
  },
  {
    id: 'sante-dentiste-ce-pause-soin',
    title: 'Comment demander une pause',
    genre: 'w',
    text: 'Salut Aya ! Chez le dentiste, j’étais un peu stressé. Quand j’ai levé la main, Mme Weber a arrêté le soin. J’ai bu un peu d’eau. Après, je lui ai dit que j’étais prêt. Le rendez-vous s’est bien passé. — Yassin',
    questions: [
      ['Comment Yassin se sentait-il au début ?', 'Un peu stressé', 'Très en colère', 'Très fatigué'],
      ['Quel geste a-t-il fait pour demander une pause ?', 'Il a levé la main.', 'Il a tapé du pied.', 'Il a fermé la porte.'],
      ['Qu’a fait Mme Weber à ce moment-là ?', 'Elle a arrêté le soin.', 'Elle a fermé le cabinet.', 'Elle a appelé Aya.'],
      ['Qu’a bu Yassin pendant la pause ?', 'De l’eau', 'Du café', 'Du jus d’orange'],
    ],
  },
  {
    id: 'sante-dentiste-ce-payer-facture',
    title: 'Payer la facture du contrôle',
    genre: 'e',
    text: 'Objet : Facture du contrôle du 8 avril\n\nBonjour Mme Mendes,\n\nVotre facture est en pièce jointe. Le prix du contrôle est de 65 francs. Vous pouvez payer à l’accueil par carte ou par virement. Si vous payez à l’accueil, prenez votre numéro de facture.',
    questions: [
      ['Quelle visite figure sur la facture ?', 'Le contrôle du 8 avril', 'La radio du 8 mai', 'Le détartrage du 6 avril'],
      ['Quel est le prix du contrôle ?', '65 francs', '56 francs', '95 francs'],
      ['Comment peut-on payer à l’accueil ?', 'Par carte', 'Par SMS', 'Avec la carte de rendez-vous'],
      ['Que faut-il prendre à l’accueil ?', 'Le numéro de facture', 'Le numéro de bus', 'Une ordonnance'],
    ],
  },
  {
    id: 'sante-dentiste-ce-nouveau-cabinet',
    title: 'Le cabinet change de rue',
    genre: 'a',
    text: 'À partir du 3 juin, le cabinet ouvre au 12, rue des Tilleuls. Le nom de la dentiste et le numéro de téléphone restent les mêmes. Le bus 2 s’arrête devant le nouveau cabinet. Sonnez à gauche de la porte vitrée.',
    questions: [
      ['À partir de quel jour le cabinet reçoit-il à la nouvelle adresse ?', 'Le 3 juin', 'Le 12 juin', 'Le 3 juillet'],
      ['Quelle est la nouvelle adresse ?', '12, rue des Tilleuls', '3, rue des Tilleuls', '12, rue du Lac'],
      ['Quel bus s’arrête devant le cabinet ?', 'Le bus 2', 'Le bus 3', 'Le bus 12'],
      ['De quel côté de la porte se trouve la sonnette ?', 'À gauche', 'À droite', 'Derrière la porte'],
    ],
  },
  {
    id: 'sante-dentiste-ce-course-pharmacie',
    title: 'Une course après le rendez-vous',
    genre: 'w',
    text: 'Salut Zoé ! Je sors plus tard que prévu du cabinet. La petite boîte de fil dentaire est prête à la pharmacie du Marché. Peux-tu la prendre en sortant du cours ? Elle est au nom de Mila Costa. Je te retrouve à l’arrêt du bus.',
    questions: [
      ['Quel produit est prêt à la pharmacie ?', 'Du fil dentaire', 'Un bain de bouche', 'Une boîte de dentifrice'],
      ['Dans quelle pharmacie faut-il aller ?', 'À la pharmacie du Marché', 'À la pharmacie de la Gare', 'À la pharmacie du Lac'],
      ['À quel nom est la boîte ?', 'Mila Costa', 'Zoé Costa', 'Mila Rey'],
      ['Où les deux personnes se retrouvent-elles ?', 'À l’arrêt du bus', 'Dans le cabinet', 'Dans la salle de cours'],
    ],
  },
  {
    id: 'sante-dentiste-ce-traduction',
    title: 'Venir avec une personne qui traduit',
    genre: 'e',
    text: 'Objet : Votre première visite\n\nBonjour M. Chen,\n\nVotre sœur peut venir avec vous et vous aider à comprendre les questions de la dentiste. Votre rendez-vous est à 9 h. Arrivez quinze minutes avant pour remplir la fiche. La secrétaire peut vous aider.',
    questions: [
      ['Qui peut accompagner M. Chen ?', 'Sa sœur', 'Son frère', 'Un autre patient'],
      ['Comment cette personne peut-elle l’aider ?', 'Elle peut traduire les questions.', 'Elle peut faire le contrôle.', 'Elle peut déplacer le rendez-vous.'],
      ['À quelle heure le rendez-vous commence-t-il ?', 'À 9 h', 'À 8 h 15', 'À 9 h 15'],
      ['Pourquoi faut-il venir quinze minutes avant ?', 'Pour remplir la fiche.', 'Pour acheter une brosse.', 'Pour faire une radio.'],
    ],
  },
  {
    id: 'sante-dentiste-ce-petit-formulaire',
    title: 'La fiche pour une première visite',
    genre: 'a',
    text: 'Première visite au cabinet ? Prenez une fiche bleue à l’accueil. Écrivez votre nom, votre date de naissance et votre numéro de téléphone. Si vous prenez un médicament, notez son nom. Donnez la fiche à l’assistante avec votre carte d’assurance.',
    questions: [
      ['De quelle couleur est la fiche ?', 'Bleue', 'Rouge', 'Blanche'],
      ['Quelle date faut-il écrire ?', 'Sa date de naissance', 'La date de ses vacances', 'La date du prochain contrôle'],
      ['Que faut-il écrire si on prend un médicament ?', 'Son nom', 'Son prix', 'La couleur de la boîte'],
      ['Que faut-il donner avec la fiche ?', 'La carte d’assurance', 'Une pièce de monnaie', 'Une radio de la dent'],
    ],
  },
  {
    id: 'sante-dentiste-ce-bouge-appareil',
    title: 'L’appareil bouge',
    genre: 'w',
    text: 'Salut Lucie. Mon appareil dentaire bouge depuis hier soir. J’ai téléphoné à l’orthodontiste. On me reçoit demain matin à 8 h 15. Je prendrai le premier bus. Peux-tu dire au prof de français que je serai en retard ? — Issa',
    questions: [
      ['Qu’est-ce qui bouge ?', 'L’appareil dentaire', 'La brosse à dents', 'Le siège du bus'],
      ['Depuis quand l’appareil bouge-t-il ?', 'Depuis hier soir', 'Depuis ce matin', 'Depuis une semaine'],
      ['À quelle heure Issa a-t-il rendez-vous ?', '8 h 15', '8 h 50', '15 h'],
      ['Qui Lucie doit-elle prévenir ?', 'Le professeur de français', 'Le chauffeur du bus', 'L’orthodontiste'],
    ],
  },
  {
    id: 'sante-dentiste-ce-attestation',
    title: 'Un justificatif pour le cours',
    genre: 'e',
    text: 'Objet : Attestation de présence\n\nBonjour Aminata,\n\nVous êtes venue au cabinet mardi de 10 h à 10 h 30. Votre attestation est prête. Vous pouvez la retirer à l’accueil jusqu’à vendredi ou nous demander de l’envoyer par courriel. Donnez-la à votre école.',
    questions: [
      ['Quel document est prêt ?', 'Une attestation de présence', 'Un devis', 'Une ordonnance'],
      ['Quel jour Aminata est-elle venue ?', 'Mardi', 'Jeudi', 'Vendredi'],
      ['Jusqu’à quel jour peut-elle venir à l’accueil ?', 'Vendredi', 'Mardi', 'Mercredi'],
      ['À qui doit-elle donner le document ?', 'À son école', 'À un autre cabinet', 'À la pharmacie'],
    ],
  },
  {
    id: 'sante-dentiste-ce-bus-prevention',
    title: 'Le contrôle dans le bus de prévention',
    genre: 'a',
    text: 'Mercredi, le bus de prévention dentaire vient devant le centre de formation. Il propose un contrôle gratuit de 13 h à 16 h. Pour réserver, écrivez votre nom à l’accueil du centre avant mardi à midi. Le bus a une rampe.',
    questions: [
      ['Où s’arrête le bus ?', 'Devant le centre de formation', 'Devant la gare', 'Devant la pharmacie'],
      ['Quel jour le bus vient-il ?', 'Mercredi', 'Mardi', 'Vendredi'],
      ['Combien coûte le contrôle ?', 'Il est gratuit.', 'Il coûte 13 francs.', 'Il coûte 16 francs.'],
      ['Avant quand faut-il s’inscrire ?', 'Mardi à midi', 'Mercredi à 13 h', 'Vendredi à 16 h'],
    ],
  },
  {
    id: 'sante-dentiste-ce-photo-medicament',
    title: 'Une question à poser avant le rendez-vous',
    genre: 'w',
    text: 'Salut Marco, demain j’ai mon contrôle chez la dentiste. Je veux lui parler du médicament que je prends chaque matin. La boîte est dans le tiroir près du lavabo. Tu peux m’envoyer une photo du nom sur la boîte ? Merci ! — Léa',
    questions: [
      ['Quel jour Léa va-t-elle chez la dentiste ?', 'Demain', 'Aujourd’hui', 'Après-demain'],
      ['Quand prend-elle son médicament ?', 'Chaque matin', 'Chaque soir', 'Une fois le dimanche'],
      ['Où est la boîte ?', 'Dans le tiroir près du lavabo', 'Dans le sac de Marco', 'Sur la table du salon'],
      ['Que demande Léa à Marco ?', 'Une photo du nom sur la boîte', 'Une nouvelle boîte', 'Un numéro de téléphone'],
    ],
  },
  {
    id: 'sante-dentiste-ce-consignes-boisson',
    title: 'Après le soin, une consigne à relire',
    genre: 'a',
    text: 'Fiche remise à M. Perrin après son soin. Aujourd’hui, ne buvez pas de boisson très chaude tant que votre joue est encore endormie. Gardez le numéro du cabinet sur cette fiche. Si vous avez une question, appelez avant 17 h.',
    questions: [
      ['À qui est remise la fiche ?', 'À M. Perrin', 'À tous les élèves', 'À la secrétaire'],
      ['Quand lui donne-t-on la fiche ?', 'Après le soin', 'Avant la première visite', 'Le jour du paiement'],
      ['Quelle boisson la fiche lui demande-t-elle d’éviter ?', 'Une boisson très chaude', 'De l’eau à température ambiante', 'Un petit verre d’eau fraîche'],
      ['Avant quelle heure peut-il appeler ?', '17 h', '15 h', '19 h'],
    ],
  },
  {
    id: 'sante-dentiste-ce-accord-photo',
    title: 'Demander l’autorisation pour une photo',
    genre: 'e',
    text: 'Objet : Photo pour votre dossier\n\nBonjour Madame Morel,\n\nÀ votre prochain rendez-vous, la dentiste propose de prendre une photo de vos dents pour votre dossier. Elle vous demande votre accord avant la photo. Si vous refusez, votre contrôle a quand même lieu.',
    questions: [
      ['Qu’est-ce que la dentiste propose ?', 'Une photo des dents', 'Une nouvelle radio', 'Un nouveau devis'],
      ['Où sera mise la photo ?', 'Dans le dossier de Mme Morel', 'Dans la salle d’attente', 'Sur la facture'],
      ['Quand la dentiste demande-t-elle l’accord ?', 'Avant de prendre la photo', 'Après le contrôle', 'Quand Mme Morel paie'],
      ['Que se passe-t-il si Mme Morel refuse ?', 'Le contrôle a lieu.', 'Le cabinet annule le contrôle.', 'Le contrôle est reporté.'],
    ],
  },
]

export const dentalReadings = readings.map(reading => ({ ...reading, level: 'A1' as const }))
