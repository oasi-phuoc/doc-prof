import type { TcfPoDialogue, TcfPoEntretien } from '@/tcf/types'

type Dialogue = {
  id: string
  titre: string
  image?: string
  situation: string
  echanges: readonly (readonly [examinateur: string, eleve: string])[]
}
type Entretien = {
  id: string
  titre: string
  consigne: string
  questions: readonly (readonly [question: string, reponse: string])[]
}

const dialogues: readonly Dialogue[] = [
  {
    id: 'preparer-subsides', titre: 'Préparer son dossier de réduction de primes',
    image: '/lib/images/societe/po/b1/caisse-dossier-subsides.webp',
    situation: 'À une permanence, expliquez que vous voulez demander une réduction de primes après votre arrivée dans le canton. Dites quelles pièces vous avez déjà et demandez comment vérifier que le dossier est complet.',
    echanges: [
      ['Avez-vous trouvé les renseignements du service cantonal ?', 'J’ai trouvé la page et noté le délai. J’ai apporté les deux pièces qui étaient dans la liste, mais je ne sais pas si elles suffisent après un déménagement.'],
      ['Vérifions ensemble quelle liste correspond à votre dossier.', 'D’accord. Si une pièce manque, est-ce que je peux demander au service une confirmation avant de déposer le dossier ?'],
      ['Oui. Indiquez votre situation dans votre question.', 'Je préciserai la date d’arrivée et demanderai quelles pièces correspondent à mon cas.'],
    ],
  },
  {
    id: 'rectifier-donnees', titre: 'Faire corriger un nom chez le prestataire',
    image: '/lib/images/societe/po/b1/caisse-corriger-nom.webp',
    situation: 'Au cabinet, la feuille de facturation contient une faute dans votre nom. Montrez ce qui diffère sur la carte, demandez une correction et convenez de la manière de vérifier la nouvelle version.',
    echanges: [
      ['Quel renseignement voulez-vous vérifier ?', 'Il manque un accent sur mon nom dans la feuille de facturation. Sur ma carte, il est bien indiqué. Pourriez-vous comparer les deux ?'],
      ['Je vois la différence. Je mets à jour notre dossier.', 'Merci. Est-ce que la feuille sera recréée après la correction, et comment puis-je la consulter ?'],
      ['Vous pourrez la vérifier avant de quitter le cabinet.', 'Très bien. Je contrôlerai le nom et la date avant de repartir.'],
    ],
  },
  {
    id: 'choisir-modele', titre: 'Comparer les modèles de l’assurance de base à deux',
    image: '/lib/images/societe/po/b1/caisse-relever-couverture.webp',
    situation: 'Vous étudiez deux modèles de base avec un proche. Le premier impose un appel préalable dans cet exemple. Le second coûte plus cher sur le devis. Exposez vos priorités et décidez quelle condition faire confirmer à la caisse.',
    echanges: [
      ['Lequel te semble le mieux adapté ?', 'Le premier coûte moins cher, mais je veux comprendre le rôle de l’appel préalable. Je préfère une règle que je peux suivre facilement.'],
      ['Est-ce que ton cabinet habituel fait partie du réseau ?', 'Je ne le vois pas dans la liste que j’ai reçue. Je vais demander une confirmation pour ce cabinet et pour les cas où la règle change.'],
      ['Tu choisis maintenant ?', 'Je déciderai après avoir reçu la réponse écrite sur les conditions, puis je comparerai les primes pour la même période.'],
    ],
  },
  {
    id: 'attestation-au-guichet', titre: 'Retirer une attestation de couverture au guichet',
    image: '/lib/images/societe/po/b1/caisse-demander-attestation.webp',
    situation: 'Au guichet de la caisse, donnez la période que doit confirmer votre attestation. Vérifiez le titre, l’adresse de destination et la possibilité de demander un nouvel exemplaire.',
    echanges: [
      ['Voici l’enveloppe. Pour quelle période avez-vous besoin de l’attestation ?', 'Le service souhaite vérifier ma couverture du 1er janvier au 30 juin. Est-ce bien la période indiquée sur la feuille ?'],
      ['Oui. Nous l’avons préparée pour votre dossier communal.', 'Pourriez-vous me montrer où vérifier l’adresse du service avant de remettre l’enveloppe ?'],
      ['Elle se trouve aussi sur la confirmation.', 'Merci. Si le service me demande un second exemplaire, pourrai-je le télécharger ?'],
    ],
  },
  {
    id: 'trier-deux-enveloppes', titre: 'Classer les documents avant un paiement',
    image: '/lib/images/societe/po/b1/caisse-deux-enveloppes.webp',
    situation: 'Chez un proche, vous examinez deux enveloppes. Il veut décider dans quel dossier classer une attestation de versement et un avis de prime. Demandez-lui de repérer les mots utiles et expliquez ce qu’il doit vérifier avant de payer.',
    echanges: [
      ['Les deux enveloppes portent le même logo. Dois-je les régler toutes les deux ?', 'Regardons les titres. Celle-ci résume les primes déjà payées, tandis que l’autre indique la prime du mois et une échéance.'],
      ['Comment savoir si j’ai déjà réglé cette dernière ?', 'Cherche sa référence dans ton suivi de paiements. Si tu vois un versement avec la même référence, vérifie son statut auprès du service.'],
      ['Et le relevé de versements ?', 'Garde-le dans tes attestations. Il te servira de preuve si tu dois montrer les primes déjà payées.'],
    ],
  },
  {
    id: 'separer-contrats', titre: 'Vérifier à quel contrat appartient une prestation',
    image: '/lib/images/tcf/po/a2/assurance.webp',
    situation: 'Au bureau d’assurance, vous avez deux courriers de la même caisse. Demandez sur quel document se trouvent les conditions de votre assurance de base et où vérifier une prestation évoquée dans l’autre document.',
    echanges: [
      ['Quelle partie du dossier souhaitez-vous examiner ?', 'Je vois deux intitulés différents. Pouvez-vous m’indiquer les conditions qui se rapportent à mon assurance de base ?'],
      ['Elles figurent sur le premier document. La seconde lettre concerne une option facultative.', 'Puis-je vérifier séparément si cette option est active et à partir de quelle date ?'],
      ['Oui, regardons la confirmation du contrat concerné.', 'Merci. J’aimerais repartir avec les références des deux documents pour pouvoir les comparer.'],
    ],
  },
  {
    id: 'retrouver-392', titre: 'Relancer la recherche d’un paiement',
    situation: 'Par téléphone, signalez qu’une facture de 292 CHF est encore ouverte alors que le relevé affiche un paiement. Donnez deux informations utiles et convenez du justificatif à transmettre sans communiquer le reste de votre relevé.',
    echanges: [
      ['Quel règlement cherchons-nous ?', 'Il s’agit de 292 francs versés le 6 avril, avec une référence qui se termine par 392. Le suivi en ligne indique encore « ouvert ».'],
      ['Avez-vous une preuve du paiement ?', 'Oui. Je préfère envoyer un extrait limité à ce versement. Quel canal dois-je utiliser ?'],
      ['Envoyez-le depuis votre espace assuré.', 'D’accord, je joindrai uniquement la preuve de l’opération et demanderai une confirmation de réception.'],
    ],
  },
  {
    id: 'nommer-fichier', titre: 'Déposer deux pièces sous la bonne référence',
    situation: 'Votre démarche nécessite un justificatif et une lettre. Appelez le support. Expliquez quels documents vous avez, demandez s’ils doivent aller dans un seul fichier et reformulez la façon de nommer l’envoi.',
    echanges: [
      ['Quel dossier voulez-vous compléter ?', 'Le dossier N18. J’ai une lettre d’une page et le justificatif de trois pages. Dois-je les déposer ensemble ?'],
      ['Utilisez deux fichiers dans le même dossier.', 'Donc je garde le justificatif en trois pages dans un fichier et la lettre dans un autre. Faut-il mettre N18 dans le nom des deux ?'],
      ['Oui, et ajoutez « lettre » ou « justificatif ».', 'Très bien, je vais nommer clairement les deux fichiers avant de les envoyer.'],
    ],
  },
  {
    id: 'ordonner-relances', titre: 'Fixer une date de relance pour une demande en cours',
    situation: 'Votre demande d’attestation est reçue mais toujours en cours. Décrivez votre échéance, demandez ce que confirme le statut et convenez de la date à laquelle rappeler si la pièce n’arrive pas.',
    echanges: [
      ['Depuis quand attendez-vous la pièce ?', 'J’ai déposé la demande mardi. J’ai un accusé de réception, mais l’organisme veut l’attestation jeudi prochain.'],
      ['Le statut indique que la demande est enregistrée et doit encore être traitée.', 'Pourriez-vous me dire quand il serait utile de rappeler si le document n’apparaît pas ?'],
      ['Vérifiez lundi, puis appelez mardi matin si nécessaire.', 'Très bien. Je vérifierai lundi et je rappellerai mardi avec le numéro de la demande.'],
    ],
  },
  {
    id: 'confirmer-periode-accident', titre: 'Clarifier deux dates de couverture accidents',
    situation: 'Après un changement d’emploi, vous avez deux courriers qui mentionnent des dates différentes. Exposez le doute à votre service du personnel et demandez une confirmation écrite avant d’appeler la caisse.',
    echanges: [
      ['Quelles sont les deux dates qui vous posent problème ?', 'Mon contrat indique une prise de poste le 5 septembre. Le courrier sur la couverture accidents mentionne le 1er. Est-ce que ces dates désignent bien deux choses différentes ?'],
      ['Je dois vérifier le document de couverture.', 'Pourriez-vous me confirmer par écrit la date qui compte pour la couverture ?'],
      ['Oui, je vous écrirai après vérification.', 'Merci. Je transmettrai ensuite la date confirmée à la caisse si elle me la demande.'],
    ],
  },
  {
    id: 'demander-support-numerique', titre: 'Se faire aider à retrouver la messagerie sécurisée',
    situation: 'Lors d’une permanence numérique, vous ne trouvez pas la messagerie de la caisse. Expliquez l’étape où vous êtes bloqué et demandez à la personne de vous orienter sans lui montrer votre dossier ni lui donner votre mot de passe.',
    echanges: [
      ['Sur quel écran êtes-vous bloqué ?', 'Je vois l’accueil du portail, mais je ne trouve pas où cliquer pour ouvrir les messages. Pouvez-vous me montrer sur l’écran de démonstration ?'],
      ['Oui, ce menu se trouve près de l’icône d’enveloppe.', 'Merci. Est-ce que je pourrai revenir à ce menu après avoir ouvert mon propre compte ?'],
      ['Oui. Vous pouvez vous connecter en privé et noter le chemin.', 'Parfait. Je le ferai seul, puis j’enverrai ma pièce dans la messagerie.'],
    ],
  },
  {
    id: 'sejour-contact', titre: 'Clarifier qui joindre pendant un séjour',
    situation: 'Vous partez à l’étranger. Vous avez déjà téléchargé votre justificatif. Demandez quel service contacter pendant le voyage, à quel moment le joindre et quelles informations avoir sous la main.',
    echanges: [
      ['Que voulez-vous préparer avant votre départ ?', 'J’ai mon justificatif pour le voyage. Je voudrais enregistrer le numéro à appeler si une question se pose pendant le séjour.'],
      ['Les coordonnées sont dans la rubrique Voyages.', 'Le même service répond-il le soir ? De quelles informations a-t-il besoin pour retrouver mon dossier ?'],
      ['Regardez les heures et préparez votre numéro d’assuré.', 'Merci. Je garderai les coordonnées et les instructions avec mon justificatif.'],
    ],
  },
  {
    id: 'verifier-acces-agence', titre: 'Préparer une visite avec un accueil adapté',
    situation: 'Vous fixez un rendez-vous pour relire un document. Demandez une salle calme équipée d’une boucle d’écoute, puis vérifiez où entrer et comment faire savoir que vous êtes arrivé.',
    echanges: [
      ['Quel créneau souhaitez-vous réserver ?', 'Mardi à 10 h si possible. Pour comprendre le rendez-vous, j’ai besoin de la petite salle équipée d’une boucle d’écoute.'],
      ['Je vérifie. Elle est disponible à 10 h 30.', 'Ça me convient. Une fois entré par la rue des Tilleuls, à quel endroit dois-je annoncer mon arrivée ?'],
      ['Au comptoir, juste à côté de la porte.', 'Merci. Pouvez-vous préciser la salle et l’entrée dans la confirmation ?'],
    ],
  },
  {
    id: 'trouver-reference-cabinet', titre: 'Obtenir la référence d’une facture auprès du cabinet',
    situation: 'Votre caisse vous demande une référence que vous ne retrouvez pas. Appelez le cabinet avec la date des soins, vérifiez quel numéro figure sur la facture et demandez une copie si nécessaire.',
    echanges: [
      ['Bonjour, quelle consultation cherchez-vous ?', 'Celle du 17 mai. Sur le document que j’ai, je vois un numéro de rendez-vous, mais ma caisse demande la référence de la facture.'],
      ['La référence de la facture se trouve dans l’en-tête.', 'La feuille que j’ai ne contient pas cet en-tête. Pourriez-vous me dire comment obtenir la bonne copie ?'],
      ['Le secrétariat peut vous indiquer le mode de remise.', 'Très bien. Je vérifierai la date et la référence avant de prévenir la caisse.'],
    ],
  },
  {
    id: 'modifier-courrier', titre: 'Distinguer adresse de domicile et adresse de courrier',
    situation: 'Vous déménagez mais, pendant une semaine, vous gardez une adresse de réception différente. Expliquez le calendrier et demandez comment vérifier que les prochains courriers seront bien adressés.',
    echanges: [
      ['Quand votre nouveau domicile devient-il effectif ?', 'Le 3 mars. Jusqu’au 10 mars, je souhaite garder l’ancienne adresse uniquement pour recevoir le courrier.'],
      ['Nous allons indiquer deux dates sur la demande.', 'Puis-je vérifier dans l’espace assuré que l’adresse postale change bien après le 10 mars ?'],
      ['Oui, les deux adresses y seront visibles.', 'Je noterai les dates et je vous recontacterai si je vois un écart.'],
    ],
  },
  {
    id: 'verifier-serie-factures', titre: 'Faire préciser la dernière facture hors paiement automatique',
    situation: 'Vous changez votre mode de règlement. Deux factures sont affichées à l’écran. Demandez quel mois payer séparément et reformulez la réponse en citant l’échéance du mois concerné.',
    echanges: [
      ['À partir de quel mois avez-vous activé le nouveau mode ?', 'À partir d’avril. Je vois les factures de mars et d’avril. Laquelle dois-je encore payer moi-même ?'],
      ['Mars reste à régler séparément dans votre dossier.', 'Si je comprends bien, je règle mars avant le 28 et je vérifie le premier paiement automatique en avril. Ai-je la bonne échéance ?'],
      ['Oui, elle est indiquée sur la facture de mars.', 'Merci. Je vérifierai ensuite le statut des deux factures dans l’espace assuré.'],
    ],
  },
]

const entretiens: readonly Entretien[] = [
  {
    id: 'franchise-exemple', titre: 'Expliquer le rôle de la franchise avec un exemple',
    consigne: 'Expliquez comment lire une franchise annuelle. Utilisez l’exemple de 300 CHF, dont 230 CHF sont déjà imputés. Distinguez le solde de la franchise et la quote-part.',
    questions: [
      ['Combien reste-t-il de franchise dans l’exemple ?', 'Il reste 70 francs à imputer. Les 230 francs déjà imputés et les 70 restants font le total annuel de 300 francs.'],
      ['Que regardez-vous si vous cherchez la quote-part ?', 'Je regarde la ligne de quote-part dans le décompte du soin. Elle est distincte du solde de franchise indiqué dans le relevé annuel.'],
    ],
  },
  {
    id: 'ecrire-ou-appeler', titre: 'Justifier le choix entre appeler ou écrire',
    consigne: 'Comparez deux moyens de joindre la caisse. Choisissez-en un pour une question sur un décompte qui contient plusieurs lignes, et expliquez comment garder une trace de la réponse.',
    questions: [
      ['Dans quel cas l’appel est-il pratique ?', 'Il est pratique pour une question simple ou pour savoir quel service contacter. Je peux noter le nom du service et les étapes convenues.'],
      ['Que préférez-vous pour un calcul à vérifier ?', 'J’écrirais dans la messagerie sécurisée pour donner la référence, citer la ligne et garder la réponse avec mon dossier.'],
    ],
  },
  {
    id: 'verifier-canal-document', titre: 'Expliquer quels documents garder confidentiels',
    consigne: 'Votre groupe veut échanger des exemples du quotidien. Expliquez comment aider une personne à comprendre son document tout en limitant la diffusion de ses données.',
    questions: [
      ['Que peut-on montrer à un groupe sans transmettre un dossier ?', 'On peut utiliser un cas inventé ou recopier une seule ligne, en retirant le nom, la date de naissance et la référence du dossier.'],
      ['Que faites-vous si la caisse exige le document complet ?', 'Je vérifie le canal prévu par la caisse et je le dépose dans l’espace sécurisé si cette procédure est indiquée.'],
    ],
  },
  {
    id: 'distinguer-aide-canton', titre: 'Présenter les rôles du canton et de la caisse',
    consigne: 'Expliquez à une personne qui veut une réduction de primes où chercher les conditions et où regarder ensuite si une décision a été appliquée dans la facturation.',
    questions: [
      ['Où vérifiez-vous si une réduction est possible ?', 'Sur le site ou auprès du service de mon canton. Il explique les conditions, la démarche et les pièces demandées.'],
      ['Que vérifiez-vous après avoir reçu la décision ?', 'Je conserve la décision. Je vérifie la période et je la compare à l’information qui apparaît sur la facture quand la caisse a traité le changement.'],
    ],
  },
  {
    id: 'construire-budget', titre: 'Prévoir les dépenses régulières et variables',
    consigne: 'Une famille prépare son budget. Décrivez comment noter une prime régulière et les frais à la charge de la famille après des soins. Donnez un exemple simple.',
    questions: [
      ['Comment notez-vous une prime mensuelle de 310 francs ?', 'Je la mets dans les dépenses régulières du mois, parce qu’elle correspond au prix de l’assurance pour cette période.'],
      ['Où placez-vous 45 francs à charge après une consultation ?', 'Je les place parmi les dépenses variables de soins. Je garde le décompte pour comprendre le montant et le distinguer de la prime.'],
    ],
  },
  {
    id: 'organiser-historique', titre: 'Organiser un dossier par dates de soins et de paiement',
    consigne: 'Vous conseillez une personne qui classe ses documents. Proposez un rangement qui lui permette de retrouver un soin en décembre et son décompte publié en janvier.',
    questions: [
      ['Quelle date inscrivez-vous en premier pour retrouver la consultation ?', 'Je commence par la date des soins, puisque c’est ce que la personne connaît le mieux. J’inscris aussi la référence du décompte à côté.'],
      ['Pourquoi noter aussi le mois de publication ?', 'Le mois de publication m’aide à le retrouver dans l’espace assuré. J’ajoute la date du règlement à part, seulement si je souhaite suivre les paiements.'],
    ],
  },
]

export function caisseOral(theme: string): (TcfPoDialogue | TcfPoEntretien)[] {
  const base = (id: string, scene: string) => ({
    id: `societe-assurance-maladie-po-${id}`, scene, theme, competence: 'PO' as const, niveau: 'A2-B1' as const, questions: [],
  })
  return [
    ...dialogues.map<TcfPoDialogue>(({ id, titre, situation, image, echanges }) => ({
      ...base(id, titre),
      type_exercice: 'dialogue',
      support: {
        situation,
        ...(image ? { images: [image] } : {}),
        repliques_au_corrige: true,
        repliques: echanges.flatMap(([examinateur, eleve]) => [
          { locuteur: 'examinateur', texte: examinateur }, { locuteur: 'eleve', texte: eleve },
        ]),
      },
    })),
    ...entretiens.map<TcfPoEntretien>(({ id, titre, consigne, questions }) => ({
      ...base(id, titre),
      type_exercice: 'entretien',
      consigne,
      support: { questions: questions.map(([question]) => question), echanges: questions.map(([question, reponse]) => ({ question, reponse })) },
    })),
  ]
}
