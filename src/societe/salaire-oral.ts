import { societeB1Oral, type SocieteB1Dialogue, type SocieteB1Entretien } from './bank-oral-b1'

const dialogues: readonly SocieteB1Dialogue[] = [
  {
    id: 'comparer-deux-versions', titre: 'Repérer une correction entre deux versions du décompte',
    image: '/lib/images/societe/po/b1/salaire-comparer-decomptes.webp',
    situation: 'Au service des salaires, posez côte à côte les deux versions de votre décompte. Nommez la rubrique modifiée, indiquez comment vous avez reconnu la nouvelle version et demandez quand l’écart sera versé.',
    echanges: [
      ['Qu’est-ce qui a changé entre les deux fiches ?', 'Je vois que le nombre d’heures a été corrigé sur la seconde. Elle porte la mention « version corrigée » et la date du 6 juillet.'],
      ['Cette fiche remplace celle publiée à la fin de juin.', 'Merci. Est-ce que le rappel correspondant a été versé avec le salaire ou fera-t-il l’objet d’un virement séparé ?'],
      ['Nous pouvons vérifier la référence du virement.', 'D’accord. Je regarderai le libellé et le montant avant de classer le dossier.'],
    ],
  },
  {
    id: 'relire-permanence', titre: 'Reconstituer les heures d’une permanence avec son responsable',
    image: '/lib/images/societe/po/b1/salaire-heures-equipe.webp',
    situation: 'Au travail, comparez votre note d’heures au tableau de la personne responsable. Précisez à quelle date la permanence a eu lieu. Faites corriger l’heure de fin et vérifiez le mois de prise en compte.',
    echanges: [
      ['Quelle permanence voulez-vous vérifier ?', 'Celle du 27 avril. Sur le tableau, elle se termine à 17 h. J’ai noté 18 h, parce que je suis restée pour fermer le local.'],
      ['L’heure de début correspond-elle ?', 'Oui, nous avons tous les deux 14 h. Pouvez-vous confirmer que la différence représente une heure et me dire où elle sera reportée ?'],
      ['La ligne sera corrigée dans le suivi de mai.', 'Merci. Je vérifierai que la durée complète de quatre heures apparaît avant la validation.'],
    ],
  },
  {
    id: 'transmettre-billet', titre: 'Associer un billet de train à sa demande de remboursement',
    image: '/lib/images/societe/po/b1/salaire-justifier-frais.webp',
    situation: 'Présentez un billet utilisé pour un déplacement professionnel. Donnez la date et le motif, confirmez à quel dossier le joindre et demandez comment suivre la demande après le dépôt.',
    echanges: [
      ['Pour quel déplacement présentez-vous ce billet ?', 'Pour la réunion d’équipe du 9 novembre. Je suis allé de Sion à Vevey et le billet a coûté 32 francs.'],
      ['Avez-vous déjà ouvert une demande de remboursement ?', 'Oui. Puis-je joindre le billet à la demande existante, ou faut-il créer un envoi séparé ?'],
      ['Ajoutez-le à la demande existante et attendez le statut « validé ».', 'Merci. Je regarderai le statut avant de comparer le remboursement avec mon décompte.'],
    ],
  },
  {
    id: 'filtrer-archives-avec-support', titre: 'Retrouver une fiche archivée avec l’assistance du portail',
    image: '/lib/images/societe/po/b1/salaire-acces-portail.webp',
    situation: 'Vous cherchez le décompte d’un mois ancien avec l’assistance du portail. Montrez l’étape où vous êtes bloqué sur l’écran de démonstration. Demandez où trouver le mois et notez le chemin.',
    echanges: [
      ['Quelle rubrique avez-vous déjà ouverte ?', 'Je suis dans Archives et je peux choisir une année. Après cela, je ne trouve pas le menu des mois.'],
      ['Le filtre apparaît sous la liste des types de documents.', 'Merci. Je sélectionne d’abord « fiches de salaire », puis mars. Est-ce que je peux télécharger le résultat immédiatement ?'],
      ['Oui, le bouton apparaît à côté de la fiche trouvée.', 'Je vais noter les étapes et ouvrir ensuite mon propre compte pour retrouver le document.'],
    ],
  },
  {
    id: 'reperer-brut-net-atelier', titre: 'Annoter les rubriques d’une fiche fictive pendant un atelier',
    image: '/lib/images/societe/po/b1/salaire-consigne-nouvelle-equipe.webp',
    situation: 'À la bibliothèque, utilisez une fiche d’exercice pour montrer trois rubriques. Expliquez à la personne qui anime comment vous passez du brut au net et signalez la ligne à vérifier pour connaître le montant du virement.',
    echanges: [
      ['Quelle ligne avez-vous soulignée en premier ?', 'Le brut. J’ai aussi repéré le total des déductions. Dans cet exemple, je retire ce total pour trouver le net.'],
      ['Si le virement est différent de ce résultat, que regardez-vous ?', 'Je cherche une ligne séparée après le net, par exemple un remboursement. Ensuite je compare le total versé avec le relevé.'],
      ['Quel repère garder pour formuler la question ?', 'Je note le mois et le titre exact de la ligne qui pourrait expliquer la différence.'],
    ],
  },
  {
    id: 'lire-mois-cloture-equipe', titre: 'Vérifier la date de clôture avant la validation des heures',
    image: '/lib/images/grammaire/communication/k2-07-une-femme-montre-un-planning-a-son-groupe.webp',
    situation: 'Votre équipe examine le planning d’un mois. Répétez la date de clôture, vérifiez si une mission prévue après cette date passe dans le mois suivant et proposez un moyen de suivre la validation.',
    echanges: [
      ['La clôture est prévue le 24. Tout le monde a-t-il vérifié ses dates ?', 'J’ai une mission le 26. Elle figure sur le planning, mais je ne la retrouve pas dans les heures déjà saisies.'],
      ['Elle apparaîtra dans le suivi suivant après validation.', 'Dans ce cas, dois-je vérifier le calendrier du mois suivant avant d’envoyer mon relevé ?'],
      ['Oui. Notez aussi la date réelle de la mission.', 'Je garderai les deux repères : le jour travaillé et le mois du relevé où l’heure apparaît.'],
    ],
  },
  {
    id: 'verifier-ligne-dans-portail', titre: 'Trouver deux versions portant le même mois',
    image: '/lib/images/grammaire/communication/j1-08-un-homme-ecrit-sur-un-ordinateur-au-bureau.webp',
    situation: 'Une collègue vous aide à vous repérer dans le portail. Vous voyez deux fichiers de février. Proposez deux critères pour reconnaître la version à consulter et dites comment préserver le fichier initial dans vos archives.',
    echanges: [
      ['Les deux fichiers ont le même mois. Comment les distinguer ?', 'Je comparerais d’abord leur date de publication. Le plus récent devrait aussi porter une mention de correction indiquée par le service.'],
      ['Le premier est daté du 28 et le second du 4 mars.', 'Je vais vérifier l’en-tête du second, puis renommer les deux copies avec la date et la mention de la version.'],
      ['Laquelle utiliseras-tu dans ta demande ?', 'Celle que le service identifie comme corrigée. Je garderai la première pour comprendre l’écart.'],
    ],
  },
  {
    id: 'reperer-premiere-paie', titre: 'Préparer la lecture de sa première fiche à l’arrivée dans l’équipe',
    image: '/lib/images/tcf/co/scenes/travail/accueillir-un-nouveau-salarie.webp',
    situation: 'Vous arrivez dans un nouvel emploi au milieu du mois. Demandez quand le premier décompte sera accessible et quel repère utiliser pour vérifier la période travaillée.',
    echanges: [
      ['As-tu une question avant de terminer la visite ?', 'Oui. J’ai commencé le 12. Est-ce que je trouverai la date retenue en haut de mon premier décompte ?'],
      ['Oui. Il affichera les dates utilisées pour la première période.', 'Où pourrai-je ouvrir la fiche quand elle sera disponible et qui contacter si les dates diffèrent du contrat ?'],
      ['Tu la trouveras dans Salaires. Le service peut vérifier la période.', 'Très bien. Je comparerai les dates avant de comparer les montants avec le mois suivant.'],
    ],
  },
  {
    id: 'partager-mois-taux', titre: 'Faire ventiler une période de changement de taux',
    situation: 'Vous passez de 60 % à 80 % au milieu du mois. Vous voyez un seul taux sur la fiche. Expliquez le changement, demandez comment les deux parties ont été traitées et indiquez le document que vous pouvez joindre.',
    echanges: [
      ['Quel changement a été annoncé dans le contrat ?', 'Mon taux passe de 60 à 80 % dès le 16 mai. Je voudrais savoir à quelle période correspond le taux affiché.'],
      ['Avez-vous la confirmation écrite de la date ?', 'Oui, je peux déposer le contrat modifié dans l’espace sécurisé. Pourriez-vous me dire où vérifier le détail des deux périodes sur le décompte ?'],
      ['Le service pourra vous envoyer un récapitulatif.', 'Merci. Je comparerai chaque date avec la période indiquée sur mon contrat.'],
    ],
  },
  {
    id: 'distinguer-frais-virement', titre: 'Faire expliquer un virement supérieur au net',
    situation: 'Le montant reçu dépasse de 24 CHF le salaire net. Signalez l’écart, demandez quelle ligne peut l’expliquer et vérifiez comment retrouver le justificatif.',
    echanges: [
      ['Quel écart voyez-vous entre les documents ?', 'La fiche indique 3 910 francs de net et mon compte affiche 3 934. J’ai aussi déposé un billet de train de 24 francs.'],
      ['Le remboursement a été ajouté au total versé.', 'D’accord. Est-ce que je dois consulter la fin de la fiche pour voir la ligne et la rubrique Frais pour le justificatif ?'],
      ['Oui, les deux références peuvent être comparées.', 'Merci. Je noterai séparément le salaire net et le remboursement quand je classerai le virement.'],
    ],
  },
  {
    id: 'indiquer-mois-indemnite', titre: 'Faire retrouver la date d’une intervention rémunérée',
    situation: 'Vous avez effectué deux interventions au printemps. Le décompte du mois suivant ne montre qu’un libellé général. Donnez les dates, faites préciser laquelle a été comptée et demandez où suivre l’autre.',
    echanges: [
      ['Sur quelle fiche voyez-vous l’indemnité ?', 'Sur celle de juin, avec la mention « intervention mai ». J’ai fait une intervention le 5 et une autre le 19 mai.'],
      ['La référence affichée correspond à celle du 5.', 'Merci. Où puis-je voir si celle du 19 est en attente de validation ou a été rattachée à une autre fiche ?'],
      ['Le tableau de suivi indique le statut de chaque intervention.', 'Je vérifierai la ligne du 19 et je vous écrirai avec sa référence si le statut reste incomplet.'],
    ],
  },
  {
    id: 'confirmer-changement-compte', titre: 'Vérifier le mois d’effet d’un changement de versement',
    situation: 'Votre demande de nouvelles coordonnées de paiement est encore en attente. Demandez quel mois elle peut concerner et comment lire la confirmation, sans donner vos coordonnées bancaires à voix haute.',
    echanges: [
      ['Votre demande a-t-elle été validée dans le portail ?', 'Elle est encore en attente. Je voudrais savoir si le changement peut s’appliquer à la paie de décembre ou s’il faut attendre janvier.'],
      ['Le mois d’effet sera indiqué après contrôle.', 'Est-ce que je trouverai une confirmation dans la rubrique Données de paiement ou recevrai-je un avis séparé ?'],
      ['Un avis apparaîtra dans votre espace du personnel.', 'Je vérifierai le mois dans cet avis. Je n’ai pas besoin de communiquer les coordonnées par téléphone.'],
    ],
  },
  {
    id: 'deux-virements-avance', titre: 'Rapprocher une avance et un solde avec le service des salaires',
    situation: 'Vous trouvez un virement de 500 CHF à la mi-novembre et un virement de 2 970 CHF à la fin du mois. Demandez si les deux correspondent à votre net de 3 470 CHF et vérifiez comment reconnaître l’avance.',
    echanges: [
      ['Quel versement vous pose question ?', 'Les deux virements de novembre. Le premier correspond-il à l’avance de 500 francs indiquée sur ma fiche ?'],
      ['Oui. Les 2 970 francs correspondent au solde du mois.', 'Je comprends que les deux montants donnent le même total que le net. Où retrouver le libellé qui distingue l’avance des déductions ?'],
      ['L’avance figure en bas, près du solde à verser.', 'Merci. Je la noterai à part puisque ce montant a déjà été versé.'],
    ],
  },
  {
    id: 'pieces-apres-depart', titre: 'Préparer l’accès aux justificatifs après un départ',
    situation: 'Vous terminez votre contrat. Votre accès au portail ferme vendredi. Dites quel document vous avez déjà reçu, lequel manque et comment vous souhaitez le retrouver après la fermeture.',
    echanges: [
      ['Avez-vous déjà retrouvé vos documents de départ ?', 'J’ai mon certificat de travail. Le dernier décompte n’est pas encore publié, et mon accès ferme vendredi.'],
      ['Nous pouvons vous préciser comment en demander une copie.', 'Merci. Quel canal dois-je employer après la fermeture et quels repères d’identification faut-il préparer ?'],
      ['Contactez le service des salaires avec la période recherchée.', 'Je noterai la période du dernier mois. Est-ce le même contact pour le certificat annuel de salaire ?'],
    ],
  },
  {
    id: 'demander-une-piece-precise', titre: 'Choisir une preuve de salaire pour un dossier',
    situation: 'Un service vous demande une preuve de rémunération. Vous avez un relevé bancaire, votre certificat annuel et plusieurs décomptes. Demandez quel document est accepté et pour quelle période.',
    echanges: [
      ['Avez-vous une preuve de salaire à déposer ?', 'Oui, j’ai le certificat annuel et plusieurs décomptes. Votre liste indique une preuve de rémunération sans préciser lequel.'],
      ['Pour ce dossier, il faut deux décomptes récents.', 'Très bien. Les mois d’avril et de mai sont les plus récents. Où les déposer pour qu’ils restent dans mon dossier ?'],
      ['Utilisez la rubrique Pièces dans votre espace.', 'D’accord. Je vais joindre ces deux fiches en gardant la période visible sur chacune.'],
    ],
  },
]

const entretiens: readonly SocieteB1Entretien[] = [
  {
    id: 'faire-le-calcul-horaire', titre: 'Expliquer comment retrouver le brut d’un salaire horaire',
    consigne: 'Dans un exemple, une personne a travaillé 72 heures au tarif brut de 25 CHF. Expliquez comment obtenir le brut puis le net si les déductions s’élèvent à 160 CHF.',
    questions: [
      ['Comment calculez-vous le salaire brut ?', 'Je multiplie les 72 heures prises en compte par le tarif horaire de 25 francs. Le résultat est de 1 800 francs de brut.'],
      ['Comment retrouvez-vous le montant net ?', 'Dans cet exemple, je retire les 160 francs de déductions. Il reste donc 1 640 francs.'],
    ],
  },
  {
    id: 'choisir-deux-chiffres', titre: 'Distinguer le montant du décompte et le coût pour l’entreprise',
    consigne: 'Expliquez la différence entre une déduction indiquée à la charge de la personne et une contribution de l’employeur affichée pour information. Donnez un exemple de lecture.',
    questions: [
      ['Quel total utilisez-vous pour trouver le net de l’exemple ?', 'Je prends les déductions à la charge de la personne et je les retire du brut. Je lis la rubrique séparée de l’entreprise pour information.'],
      ['Que faites-vous si les rubriques sont peu claires ?', 'Je relève leur libellé exact et le mois de la fiche, puis je demande au service des salaires quel total est déjà compris dans le calcul du net.'],
    ],
  },
  {
    id: 'expliquer-trace-corrige', titre: 'Construire une méthode de classement pour des corrections',
    consigne: 'Vous conseillez une personne qui voit deux fichiers de paie pour le même mois. Expliquez une méthode pour retrouver la bonne version et conserver la comparaison.',
    questions: [
      ['Quels indices permettent d’identifier la version à utiliser ?', 'Je vérifie le mois, la date de publication et la mention de correction. Le service des salaires peut confirmer la version en cas de doute.'],
      ['Comment garder la trace du changement ?', 'Je donne un nom distinct aux deux fichiers, puis je note la rubrique et le montant qui ont changé afin de retrouver l’explication.'],
    ],
  },
  {
    id: 'preserver-confidentialite', titre: 'Expliquer comment demander de l’aide sur une fiche confidentielle',
    consigne: 'Une personne veut montrer sa fiche dans un groupe pour comprendre une retenue. Expliquez comment poser une question générale et quel canal utiliser si le service doit voir le document complet.',
    questions: [
      ['Quel exemple peut-on utiliser avec le groupe ?', 'On peut utiliser un décompte fictif ou simplement citer le libellé de la retenue sans l’adresse, le salaire personnel ni les autres données.'],
      ['Comment demander une vérification individuelle ?', 'On indique le mois et la ligne au service des salaires. Si le document entier est demandé, on le transmet via le canal sécurisé prévu.'],
    ],
  },
  {
    id: 'articuler-dates-paie', titre: 'Distinguer mois de référence et dates de versement',
    consigne: 'Expliquez à un proche ce que désignent le mois du décompte, la date annoncée pour le paiement et la date visible sur le relevé bancaire. Décrivez les éléments à comparer.',
    questions: [
      ['À quoi correspond le mois inscrit sur la fiche ?', 'Il identifie la période du décompte et des éléments pris en compte. La date à laquelle l’ordre est envoyé peut être différente.'],
      ['Quels éléments vérifiez-vous sur le relevé bancaire ?', 'Je regarde la date visible, le libellé et le montant. Je compare ces renseignements au décompte avant de demander au service de rechercher l’opération.'],
    ],
  },
  {
    id: 'expliquer-trois-pieces-sortie', titre: 'Reconnaître trois documents remis en fin d’emploi',
    consigne: 'Donnez la fonction du dernier décompte mensuel, du certificat de travail et du certificat annuel de salaire. Expliquez comment préparer une demande de copie en utilisant le bon titre.',
    questions: [
      ['Quel document décrit l’emploi occupé ?', 'Le certificat de travail décrit mon activité professionnelle. Le décompte mensuel explique les montants pris en compte pour la dernière période.'],
      ['Quel document chercher pour le résumé des informations salariales de l’année ?', 'Je demande le certificat annuel de salaire en précisant l’année. Je ne demanderais pas le certificat de travail pour obtenir ce résumé.'],
    ],
  },
  {
    id: 'relire-indemnite-contrat', titre: 'Expliquer comment vérifier un complément prévu au contrat',
    consigne: 'Une personne croit que toutes les entreprises versent un complément au même mois. À partir d’une clause fictive, indiquez quels termes rechercher dans le contrat et quel repère noter sur la fiche.',
    questions: [
      ['Où trouver ce qui est prévu pour cet exemple de complément ?', 'Je lis la clause de rémunération et le calendrier mentionné. Je vérifie que cette clause correspond au contrat et à la période de la personne.'],
      ['Comment retrouver ensuite le complément dans le décompte ?', 'Je cherche le libellé propre à ce complément sur la fiche du mois annoncé. Si je ne le retrouve pas, je pose une question en citant la clause et le mois.'],
    ],
  },
]

export function salaireOral(theme: string) {
  return societeB1Oral('salaire', theme, dialogues, entretiens)
}
