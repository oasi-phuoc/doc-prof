import { societeB1Oral, type SocieteB1Dialogue, type SocieteB1Entretien } from './bank-oral-b1'

const dialogues: readonly SocieteB1Dialogue[] = [
  {
    id: 'expliquer-ligne-absente', titre: 'Faire examiner une année absente du compte AVS',
    image: '/lib/images/societe/po/b1/piliers-relever-carriere.webp',
    situation: 'À la caisse de compensation, montrez une année qui manque à votre extrait. Expliquez ce que vous avez déjà vérifié, comparez vos pièces et demandez comment suivre la demande.',
    echanges: [
      ['Quelle période devons-nous examiner ?', 'Je vois une inscription pour 2023 et pour 2025, mais aucune pour 2024. J’ai gardé mes fiches de salaire et une attestation de mon employeur pour cette année.'],
      ['Avez-vous repéré un mois précis ou toute l’année ?', 'Toute l’année manque sur cet extrait. J’ai surtout des fiches de mars à décembre. Vaut-il mieux joindre aussi l’attestation qui décrit toute la période ?'],
      ['Oui, elle permettra de comprendre la période indiquée.', 'D’accord. Pourriez-vous me montrer où déposer les pièces et retrouver l’avis de suivi ?'],
    ],
  },
  {
    id: 'confirmer-destinataire', titre: 'Vérifier l’adresse de la caisse destinataire avec les RH',
    image: '/lib/images/societe/po/b1/piliers-changer-employeur.webp',
    situation: 'Vous avez commencé un nouvel emploi. Deux courriers donnent des adresses différentes pour la caisse de pension. Comparez les titres et demandez au service du personnel de confirmer les coordonnées à transmettre.',
    echanges: [
      ['Quel document de notre service avez-vous reçu ?', 'La lettre d’accueil nomme la nouvelle caisse, mais je lis une autre adresse sur le récapitulatif de mon ancienne institution.'],
      ['Pouvez-vous me montrer les deux adresses ?', 'Oui. Celle de ce courrier est le siège de la caisse. Pouvez-vous vérifier si l’autre est l’adresse utilisée pour les transferts ?'],
      ['Je vous donnerai les coordonnées confirmées et la référence.', 'Merci. Je les transmettrai à l’ancienne caisse après avoir comparé le nom du destinataire.'],
    ],
  },
  {
    id: 'remise-attestation-annuelle', titre: 'Vérifier la période d’une attestation 3a au guichet',
    image: '/lib/images/societe/po/b1/piliers-retrouver-attestation.webp',
    situation: 'Au guichet de l’institution qui gère votre épargne privée, expliquez que vous cherchez une attestation annuelle différente de votre relevé courant. Lisez l’année sur la pièce remise et demandez un accès à une copie.',
    echanges: [
      ['Quel document souhaitez-vous retirer ?', 'L’attestation de versements 3a de l’année passée. J’ai déjà un relevé qui montre le solde et les opérations.'],
      ['Vérifiez que l’année et le titre de cette pièce correspondent.', 'Oui, je lis la bonne année et le titre mentionne les versements. Pourrais-je retrouver une copie dans mon espace en ligne ?'],
      ['Elle se trouve dans la rubrique Documents annuels.', 'Merci, je vérifierai que la copie numérique reprend la même période.'],
    ],
  },
  {
    id: 'attribuer-trois-dossiers', titre: 'Créer un rangement à trois dossiers avec un proche',
    image: '/lib/images/societe/po/b1/piliers-organiser-dossiers.webp',
    situation: 'Vous aidez votre voisin à ranger trois pièces de prévoyance. Demandez-lui de lire deux titres, justifiez le classement et proposez un repère pour retrouver le certificat de l’année passée.',
    echanges: [
      ['J’ai posé les trois dossiers, mais par quoi commencer ?', 'Cherchons le titre de chaque pièce. Si tu lis « compte individuel AVS », on la classe dans le dossier du premier pilier.'],
      ['Et cette feuille de la caisse de pension ?', 'C’est le certificat de prévoyance professionnelle. Il va dans le deuxième dossier. Je mettrais les attestations de la banque dans l’épargne privée.'],
      ['Comment éviter de ressortir le certificat de la mauvaise année ?', 'Notons l’année et le nom de l’institution sur les dossiers. On pourra comparer les dates avant de partager une copie.'],
    ],
  },
  {
    id: 'retrouver-echeances', titre: 'Prioriser deux échéances avec une conseillère',
    image: '/lib/images/societe/po/b1/piliers-revoir-calendrier.webp',
    situation: 'En permanence, examinez votre agenda avec une conseillère. Distinguez le jour où vous devez confirmer une demande AVS du jour de votre entretien de prévoyance professionnelle. Nommez les pièces à préparer.',
    echanges: [
      ['Quel rappel est le plus urgent ?', 'Je dois confirmer demain ma demande d’entretien AVS. Mon rendez-vous à la caisse de pension est seulement mercredi prochain.'],
      ['Comment allez-vous les noter sur votre agenda ?', 'J’écris « confirmer » pour demain et « se rendre au rendez-vous » pour mercredi. Je vais mettre les deux contacts à côté.'],
      ['Quel document préparez-vous pour mercredi ?', 'Le dernier certificat de la caisse de pension et mes questions sur les changements depuis l’année passée.'],
    ],
  },
  {
    id: 'obtenir-creneau-rh', titre: 'Organiser une demande de prévoyance sans interrompre le travail',
    image: '/lib/images/grammaire/communication/f10-09-deux-collegues-parlent-pres-dun-bureau-et-dun-agenda.webp',
    situation: 'Au bureau, vous souhaitez obtenir un moment pour demander des explications sur les cotisations. Votre collègue a une réunion le matin. Proposez un créneau, limitez le sujet à deux pièces et vérifiez ce qui peut être envoyé en avance.',
    echanges: [
      ['Je ne suis pas libre avant ma réunion. Que souhaites-tu revoir ?', 'J’ai deux questions sur la ligne caisse de pension de mai et sur le dernier certificat. Est-ce qu’un quart d’heure à 14 h te conviendrait ?'],
      ['Oui. Puis-je préparer quelque chose ?', 'Je peux t’envoyer le titre des deux documents et le mois du bulletin. Je garderai les montants personnels pour l’entretien.'],
      ['D’accord. Retrouvons-nous dans la salle au fond.', 'Merci. Je viendrai avec les documents pour distinguer les données du bulletin et celles du certificat.'],
    ],
  },
  {
    id: 'relire-ancienne-version', titre: 'Repérer le bon certificat parmi deux versions imprimées',
    image: '/lib/images/grammaire/communication/i4-05-deux-femmes-verifient-une-facture-au-bureau.webp',
    situation: 'Au service du personnel, une collègue vous apporte deux versions de son certificat. Vous l’aidez à retrouver celle qui tient compte d’un changement d’activité. Faites vérifier l’année, la date d’effet et la rubrique utile.',
    echanges: [
      ['Les deux feuilles portent le même titre. Laquelle dois-je relire ?', 'Regardons la date. Ce premier certificat est antérieur à ton changement de taux. Le second a été préparé après l’annonce.'],
      ['Dois-je seulement regarder le taux imprimé ?', 'Je vérifierais aussi la date à laquelle il s’applique. On peut alors comparer les deux certificats correctement.'],
      ['Et si le second porte encore l’ancien taux ?', 'Prévenons le service du personnel avec la date et le libellé de la ligne pour qu’il vérifie la transmission.'],
    ],
  },
  {
    id: 'noter-contact-nouvel-emploi', titre: 'Préparer ses deux premiers contacts dans un nouvel emploi',
    image: '/lib/images/tcf/co/scenes/travail/accueillir-un-nouveau-salarie.webp',
    situation: 'Le premier jour d’un emploi, demandez qui peut expliquer le bulletin de salaire et quel organisme fournit le certificat de prévoyance professionnelle. Reformulez les deux réponses pour les noter.',
    echanges: [
      ['Avez-vous d’autres questions avant de commencer ?', 'Oui, je voudrais savoir à qui écrire si une ligne de ma première fiche de salaire n’est pas claire.'],
      ['Pour le bulletin, contactez le service des salaires.', 'Je note. Et pour demander un certificat du deuxième pilier, est-ce que je contacte la caisse de pension directement ?'],
      ['Oui, son nom figure dans le dossier d’arrivée.', 'Très bien. Je garde deux contacts séparés : les salaires pour le bulletin et la caisse pour le certificat.'],
    ],
  },
  {
    id: 'comparer-dates-estimation', titre: 'Comparer deux hypothèses de départ avec la caisse',
    situation: 'Vous lisez une estimation AVS calculée pour octobre et envisagez janvier suivant. Demandez comment obtenir une seconde estimation et quels éléments doivent rester comparables.',
    echanges: [
      ['Quel est l’écart entre votre projet et le document reçu ?', 'L’estimation retient octobre, mais j’envisage janvier suivant. J’aimerais voir une projection qui corresponde à cette autre date.'],
      ['Il faut préciser la nouvelle date envisagée.', 'Puis-je aussi vérifier quelles données de carrière ont servi pour la première estimation ? Cela m’aidera à comparer les deux résultats.'],
      ['Oui, le service peut vous indiquer les données utilisées.', 'Merci. Je garderai les deux estimations pour voir le rôle des hypothèses retenues.'],
    ],
  },
  {
    id: 'retrouver-reception', titre: 'Relancer une caisse après l’annonce d’un versement',
    situation: 'Votre ancienne caisse annonce un transfert et vous n’avez reçu qu’un accusé du courrier. Expliquez la différence, donnez la référence et demandez quel indicateur confirme la réception de l’avoir.',
    echanges: [
      ['Quel avis avez-vous déjà reçu ?', 'Un avis indique que vous avez reçu la lettre de l’ancienne caisse. La référence est P56. Je ne vois pas encore de confirmation du versement.'],
      ['La lettre et le versement sont suivis séparément.', 'Quel libellé dois-je chercher pour savoir que le montant a bien été reçu ?'],
      ['Un avis de réception sera ajouté à la rubrique Correspondance.', 'D’accord. Je garderai le premier avis et j’attendrai la confirmation avant de classer le dossier.'],
    ],
  },
  {
    id: 'retrouver-ancien-employeur', titre: 'Trouver par où commencer une recherche d’avoir',
    situation: 'Lors d’une permanence, expliquez quel ancien emploi vous souhaitez documenter. Dites ce qui manque et proposez deux recherches avant d’écrire à un organisme.',
    echanges: [
      ['Quelle pièce cherchez-vous ?', 'Une trace du deuxième pilier pour mon emploi à la menuiserie, entre 2019 et 2021. J’ai gardé mon contrat, mais je ne sais pas quelle caisse était compétente.'],
      ['Avez-vous un ancien certificat ou un bulletin qui la mentionne ?', 'Je vais regarder dans mes archives. Je peux aussi demander au service du personnel de l’époque le nom de sa caisse.'],
      ['Ces indices permettront d’orienter la recherche.', 'Merci. Je noterai le nom de l’employeur et la période avant de solliciter un autre service.'],
    ],
  },
  {
    id: 'verifier-institution-ai', titre: 'Orienter une personne vers l’office AI compétent',
    situation: 'Une personne confond l’extrait AVS et une demande d’information sur la procédure AI. Clarifiez son besoin, repérez la question utile et proposez un contact sans demander d’informations de santé.',
    echanges: [
      ['Pour poser ma question à l’AI, dois-je demander d’abord un extrait AVS ?', 'Que souhaitez-vous vérifier exactement ? L’extrait AVS indique les inscriptions au compte. Une question sur la procédure AI s’adresse à l’office AI compétent.'],
      ['Je voudrais savoir comment commencer une demande.', 'Cherchons les coordonnées de l’office qui peut renseigner pour votre lieu de domicile. Vous pourrez ensuite demander la liste des étapes.'],
      ['Faut-il que je vous montre mon dossier ici ?', 'Votre question générale suffit pour trouver le contact. L’office vous dira lui-même quelles pièces il doit recevoir.'],
    ],
  },
  {
    id: 'confirmer-deux-employeurs', titre: 'Préparer deux questions pour deux employeurs',
    situation: 'Vous avez deux emplois à temps partiel. Au cours d’une permanence, expliquez pourquoi vous gardez les deux bulletins séparés puis indiquez la question que vous poserez à chaque service du personnel.',
    echanges: [
      ['Pourquoi avez-vous apporté deux bulletins du même mois ?', 'Ils concernent deux emplois différents. Je veux d’abord voir quelles lignes apparaissent chez l’un et chez l’autre.'],
      ['Quelle question poserez-vous à votre premier employeur ?', 'Je demanderai à quelle caisse appartient le certificat que j’ai reçu. Au deuxième employeur, je demanderai qui peut expliquer la ligne de prévoyance.'],
      ['Comment garderez-vous le suivi ?', 'Je noterai le nom de chaque employeur et son contact entre les deux séries de questions.'],
    ],
  },
  {
    id: 'confirmer-annee-credit', titre: 'Faire préciser la période d’un versement enregistré en janvier',
    situation: 'Un versement privé a été ordonné en décembre et apparaît en janvier sur le relevé. Donnez les deux dates, posez une question sur la période figurant sur l’attestation et précisez la référence utile.',
    echanges: [
      ['À quelle date avez-vous demandé le virement ?', 'Le 29 décembre. Chez vous, le relevé montre le 3 janvier. Je voudrais connaître la période que vous avez retenue dans mon dossier.'],
      ['Pouvez-vous donner la référence du virement ?', 'Oui, je peux la donner via mon espace sécurisé. Une fois l’année confirmée, à quel endroit retrouverai-je l’attestation correspondante ?'],
      ['Vous la verrez avec les documents annuels.', 'Merci. Je vérifierai que la date et la période correspondent avant de l’ajouter à mon dossier.'],
    ],
  },
  {
    id: 'demander-documents-etranger', titre: 'Séparer deux périodes travaillées avant un rendez-vous',
    situation: 'Vous avez travaillé en Suisse et dans un autre pays. Décrivez les périodes d’après vos dossiers, dites quelle pièce vous manque et demandez quel organisme contacter pour vérifier cette période.',
    echanges: [
      ['De quelles périodes avez-vous les justificatifs ?', 'J’ai un extrait suisse pour mon emploi depuis 2020. J’ai travaillé en Italie de 2015 à 2019, mais je n’ai qu’une ancienne lettre de mon employeur.'],
      ['Quel renseignement voulez-vous compléter ?', 'Je voudrais savoir à quel organisme demander un document pour cette période. Votre liste donne-t-elle le service qui peut m’orienter ?'],
      ['Je peux vous indiquer le point de contact à vérifier.', 'Merci. J’indiquerai séparément les deux pays et les dates pour que ma demande soit claire.'],
    ],
  },
]

const entretiens: readonly SocieteB1Entretien[] = [
  {
    id: 'expliquer-lignes-bulletin', titre: 'Expliquer la différence entre deux lignes de cotisations',
    consigne: 'Vous aidez une personne à comprendre son bulletin de salaire. Expliquez ce que les mots AVS et Prévoyance professionnelle permettent de reconnaître et dites où demander les deux documents.',
    questions: [
      ['À quel pilier associez-vous l’AVS ?', 'Au premier pilier. Pour vérifier les inscriptions du compte AVS, on demande un extrait à une caisse de compensation.'],
      ['Quel terme indique le deuxième pilier ?', 'La prévoyance professionnelle. Le certificat se demande à la caisse de pension liée à l’emploi concerné.'],
    ],
  },
  {
    id: 'reconnaitre-projection', titre: 'Distinguer une projection d’une décision officielle',
    consigne: 'Votre proche confond une estimation AVS et une décision officielle. Expliquez comment les reconnaître, indiquez à quel élément du document vous faites attention et proposez une question à poser si le titre n’est pas clair.',
    questions: [
      ['Que décrit l’estimation ?', 'Elle présente une projection selon les données disponibles et une date donnée. Il faut lire les hypothèses et vérifier si elles correspondent à son projet.'],
      ['Que demander en cas de doute ?', 'Je demanderais si le document est une estimation ou une décision et à quelle étape un document officiel sera communiqué.'],
    ],
  },
  {
    id: 'comparer-conditions-privees', titre: 'Présenter 3a et 3b dans une discussion simple',
    consigne: 'Expliquez à une personne qui découvre la prévoyance privée où se situent le 3a et le 3b. Donnez une question concrète à poser à l’institution avant de comparer deux documents.',
    questions: [
      ['Que signifient les intitulés 3a et 3b ?', 'Tous deux relèvent de la prévoyance privée facultative. Le 3a est la prévoyance liée et le 3b la prévoyance libre.'],
      ['Quelle question poser si une condition est peu claire ?', 'Je demanderais à quelle forme de prévoyance la condition se rapporte et dans quelle partie des documents je peux lire son détail.'],
    ],
  },
  {
    id: 'planifier-rangement-durable', titre: 'Choisir les repères utiles pour retrouver une pièce',
    consigne: 'Proposez une méthode de classement qui fonctionne après plusieurs changements d’employeur. Expliquez le rôle du pilier, du nom de la caisse et des dates dans le nom d’un fichier.',
    questions: [
      ['Quel repère utiliser pour séparer les pièces ?', 'Je partirais de la catégorie, par exemple premier pilier, caisse de pension ou épargne privée. Pour les certificats, je noterais aussi l’institution.'],
      ['Que faire s’il y a deux versions la même année ?', 'Je conserverais leur date exacte et la période concernée. Cela permet de choisir la version qui correspond à la question à vérifier.'],
    ],
  },
  {
    id: 'annonce-et-preuve', titre: 'Expliquer à quel moment un transfert est confirmé',
    consigne: 'Un proche a reçu un avis de transfert sans confirmation de réception. Expliquez la différence puis décrivez comment préparer une demande de suivi.',
    questions: [
      ['Que signifie un avis d’envoi de l’ancienne caisse ?', 'Il informe sur le transfert du côté de l’ancienne institution. Pour savoir si l’avoir apparaît chez le destinataire, je cherche la confirmation de la nouvelle caisse.'],
      ['Quels renseignements préparer avant de contacter la nouvelle caisse ?', 'Je note la date de l’avis, la référence et le nom de l’ancienne caisse, puis je demande où lire la confirmation du versement.'],
    ],
  },
  {
    id: 'choisir-canal-prevoyance', titre: 'Expliquer comment poser une question sans partager un document entier',
    consigne: 'Un ami vous demande de transmettre sa pièce de prévoyance à un groupe de discussion. Montrez comment transformer sa question en exemple et proposez un canal pour une vérification par l’institution.',
    questions: [
      ['Quel élément suffit pour expliquer une question générale ?', 'Le nom de la rubrique ou une phrase inventée peut suffire. On peut lire un exemple anonyme à la place de reprendre les informations réelles de son dossier.'],
      ['Si la caisse demande la pièce complète, comment la transmettre ?', 'J’utilise le canal sécurisé indiqué par la caisse et je vérifie à quel dossier joindre la pièce.'],
    ],
  },
  {
    id: 'preparer-changement-activite', titre: 'Expliquer un changement de taux avec des documents datés',
    consigne: 'Une collègue est passée de 60 % à 80 %. Expliquez comment vérifier la date d’effet, le bulletin et le certificat. Indiquez ce que vous feriez si l’un des documents n’a pas été actualisé.',
    questions: [
      ['Quelles pièces comparez-vous et pourquoi ?', 'Je vérifie d’abord la date sur la confirmation de l’employeur. Puis je regarde le bulletin du mois et le certificat pour repérer les données qui ont été prises en compte.'],
      ['Que dites-vous au service du personnel si les chiffres diffèrent ?', 'J’indique le taux attendu, sa date d’effet et la rubrique qui diffère. Je demande de vérifier l’information transmise et la date de mise à jour.'],
    ],
  },
]

export function piliersOral(theme: string) {
  return societeB1Oral('trois-piliers', theme, dialogues, entretiens)
}
