import type { ReviewBlock } from './revue-pdf-100-200-v143'

type Tone = NonNullable<Extract<ReviewBlock, { kind: 'heading' }>['logistiqueFalcTone']>
type Idea = { title: string; tone: Tone; points: string[]; diagram?: string }

const idea = (tone: Tone, title: string, points: string[], diagram?: string): Idea => ({ title, tone, points, diagram })

const ideas: Readonly<Record<string, Idea[]>> = {
  '613': [
    idea('notion', 'Reconnaître un bon service', [
      'Le client attend un service précis. Comparez le délai, l’état de l’envoi et l’accueil avec ce qui était convenu.',
      'Retenez les {g}6 B{/g} : bonne marchandise, bonne qualité, bonne quantité, bon moment, bon endroit, bon prix.',
      'Respectez votre engagement. En cas d’écart, écoutez le client et transmettez les faits. Un bon service aide à fidéliser les clients.',
    ]),
    idea('vigilance', 'Distinguer trois services postaux', [
      '{g}Réservé{/g} : certaines lettres intérieures jusqu’à {g}50 g{/g} relèvent du droit exclusif de la Poste. La loi prévoit des exceptions.',
      '{g}Non réservé{/g} : la Poste doit fournir ces prestations de base. D’autres entreprises peuvent aussi les proposer.',
      '{g}Libre{/g} : prestation hors du service universel, par exemple un service de coursier. CEC signifie coursier, express et colis.',
    ]),
    idea('notion', 'Suivre ce qui circule', [
      '{g}Marchandises{/g} : les envois vont de l’expéditeur au destinataire.',
      '{g}Informations{/g} : les scans et les documents indiquent l’état de l’envoi.',
      '{g}Argent{/g} : l’entreprise facture et reçoit des paiements. Elle règle aussi ses dépenses.',
    ], 'trois-flux-distribution'),
    idea('chiffre', 'Lire les coûts et la marge', [
      'Les cinq postes de coûts sont le loyer, les personnes, les machines, les véhicules et le matériel.',
      '{g}Marge brute par unité{/g} = prix de vente − prix d’achat. Exemple : 25 CHF − 15 CHF = {g}10 CHF{/g}.',
      'Pour le bénéfice, il faut aussi tenir compte des autres charges.',
    ]),
  ],
  '614': [
    idea('notion', 'Choisir où remettre un envoi', [
      'L’expéditeur remet l’envoi. Le transporteur le prend en charge. Le destinataire le reçoit.',
      'Le transporteur peut venir chez le client. Une collecte peut être régulière ou à la demande.',
      'Le client peut aller à un guichet, chez un partenaire ou à un point sans personnel. Une boîte aux lettres reçoit les lettres affranchies.',
      'Un automate propose des services selon le site. Le self-service pour les entreprises suit la convention du client.',
    ]),
    idea('action', 'Prendre en charge chez le client', [
      'Vérifiez la demande et les envois attendus. Scannez l’envoi avec l’outil prévu.',
      'Confirmez la prise en charge. Gardez le lien entre l’envoi et sa preuve. Orientez l’envoi vers la bonne filière.',
    ]),
    idea('action', 'Faire la levée en cinq gestes', [
      'Respectez l’heure autorisée. Scannez le point de collecte.',
      'Videz toute la boîte. Vérifiez qu’elle est bien fermée. Regardez autour de vous avant de partir.',
    ], 'levee-boites'),
    idea('vigilance', 'Traiter un problème au point de dépôt', [
      'Protégez les envois de la pluie et des regards. Gardez les données confidentielles.',
      'Signalez les dommages, le casier plein et les envois oubliés. La récupération d’un envoi suit la procédure du service.',
      'Au point commercial, vérifiez les supports, les quantités et les prestations prévues.',
    ]),
  ],
  '615': [
    idea('vigilance', 'Repérer les envois spéciaux avant le tri', [
      'Vérifiez le service, le format et la destination. Orientez chaque lot vers le support prévu.',
      'Un colis fragile ou hors format peut demander une filière particulière. Si le contenu est réglementé ou incertain, arrêtez le traitement et contactez le service qualifié.',
    ]),
    idea('action', 'Choisir la bonne filière pour les lettres', [
      'Séparez le courrier à oblitérer et le courrier déjà prêt.',
      'Pour le courrier déjà prêt, séparez le courrier {g}A{/g} et le courrier {g}B{/g}. Dans les deux groupes, jusqu’au format B5 le tri est automatique dans l’exemple. Les autres formats passent au manuel.',
      'Pour le courrier à oblitérer, repérez trois groupes : jusqu’à B5, autres formats et B4 admissible. Utilisez le gabarit et les consignes du centre.',
    ], 'separation-sept'),
    idea('notion', 'Identifier le support et le trajet', [
      'Une étiquette indique {g}ce que contient{/g} le support et {g}où il va{/g}. Gardez-la lisible.',
      'En Suisse, le numéro postal d’acheminement (NPA) compte {g}4 chiffres{/g}. Suivez le tableau du prestataire pour choisir le centre.',
      'Un hub regroupe et réoriente les envois. En cross-docking, le regroupement se fait au quai avant un nouveau départ.',
      'Choisissez route, rail, eau ou air selon le délai, le coût et le type d’envoi. Un même trajet peut combiner leurs usages.',
    ], 'reseau-niveaux'),
  ],
  '616': [
    idea('notion', 'Comprendre les deux tris', [
      'Le {g}tri de dépôt{/g} dirige les envois vers la bonne zone. Si la zone dépend d’un autre centre, le lot repart vers ce centre.',
      'Le {g}tri de distribution{/g} répartit les envois de la région. Le commissionnement regroupe ensuite les envois pour les bases.',
    ], 'tri-entree-sortie'),
    idea('action', 'Préparer les lettres pour la tournée', [
      'Séparez les formats et les produits. Utilisez le tri automatique ou manuel selon le courrier.',
      'Une adresse illisible peut passer par le vidéocodage. Le tri GFS remet le courrier dans l’ordre des boîtes de la tournée.',
      'Le bac BB contient le courrier ordonné. Les bacs sont regroupés pour la base où part la tournée.',
    ], 'tri-sequentiel'),
    idea('action', 'Orienter les colis', [
      'Contrôlez l’état et l’aptitude du colis au tri. Adressez les colis endommagés au service prévu.',
      'Identifiez le colis. Le tri l’oriente vers une sortie locale ou vers un autre centre.',
      'Un plateau, une bande transversale ou des rouleaux font sortir le colis selon le système utilisé.',
    ]),
    idea('vigilance', 'Lire le code et respecter le site', [
      'Le NPA suisse a 4 chiffres. Un code IATA d’aéroport a 3 lettres, par exemple ZRH.',
      'La centrale de site coordonne les quais, les véhicules et les grues. Vérifiez l’étiquette du support et les limites de l’équipement.',
      'Utilisez uniquement les machines pour lesquelles vous avez l’autorisation et la formation demandées.',
    ]),
  ],
  '617': [
    idea('action', 'Préparer les envois et le matériel', [
      'Vérifiez le secteur, les documents et les avis de retrait. Classez les envois dans l’ordre de la tournée.',
      'Préparez les bacs, les supports roulants, le scanner et les protections. Arrimez la charge.',
    ], 'materiel-tournee'),
    idea('action', 'Faire les six contrôles du véhicule', [
      'Vérifiez l’énergie, les feux, les pneus et les freins.',
      'Observez le véhicule et la remorque. Vérifiez la charge, sa stabilité et les fermetures.',
      'Respectez la charge admise et les prescriptions de circulation. Signalez tout défaut dangereux avant de partir.',
    ], 'controle-depart'),
    idea('vigilance', 'Réagir à un incident', [
      'Sécurisez le lieu et prévenez la personne responsable.',
      'Notez les faits, le lieu, l’heure et les dommages. Ajoutez les justificatifs demandés.',
      'Suivez la décision du responsable pour le véhicule et la suite de la tournée.',
    ]),
  ],
  '618': [
    idea('vigilance', 'Voir les risques de la tournée', [
      'Repérez le sol glissant, les chocs et les risques de circulation. Arrêtez-vous sur un sol stable pour consulter le scanner.',
      'Évitez le contact avec les animaux. Protégez les envois contre le vol. Appliquez la procédure en cas d’agression.',
      'Utilisez les protections et les aides au port prévues. Signalez les accidents et les situations qui auraient pu en provoquer un.',
    ], 'risques-tournee'),
    idea('notion', 'Comprendre pourquoi la charge bouge', [
      'Une charge peut glisser vers l’avant au freinage, vers l’arrière à l’accélération ou vers l’extérieur en virage.',
      '{g}Arrimer{/g} signifie empêcher la charge de bouger. Le conducteur vérifie la charge et garde une bonne visibilité.',
    ], 'mouvements-charge'),
    idea('action', 'Arrimer et contrôler avant le départ', [
      'Choisissez une paroi, une cale ou une barre pour bloquer. Utilisez les sangles, les filets et les tapis autorisés selon la charge.',
      'Respectez les limites du fabricant. Utilisez les points d’ancrage prévus et des sangles en bon état. La bâche protège de la pluie et retient les petits éléments.',
      'Sur un trois-roues, placez le lourd en bas. Répartissez la charge de la remorque. Rien ne dépasse. Fermez les portes et gardez la visibilité.',
      'Le cours s’appuie sur les art. 30 et 31 LCR et sur l’art. 58 OCR.',
    ]),
  ],
  '619': [
    idea('action', 'Rouler avec anticipation', [
      'Regardez loin. Gardez une distance suffisante. Accélérez et ralentissez en douceur.',
      'Vérifiez les pneus et retirez le poids inutile. Choisissez le rapport ou le mode adapté au véhicule.',
      'Pour un véhicule électrique, suivez la notice pour la récupération d’énergie.',
    ], 'conduite-anticipative'),
    idea('chiffre', 'Calculer l’économie sur le même trajet', [
      '{g}Litres consommés{/g} = kilomètres × litres pour 100 km ÷ 100. Utilisez des kWh pour un véhicule électrique.',
      'Sur 2 000 km : 7,0 L/100 km donnent 140 L. À 6,5 L/100 km, on utilise 130 L.',
      'Multipliez l’écart par le prix unitaire : 10 L × 1,85 CHF/L = {g}18,50 CHF{/g}.',
    ], 'economies-energie'),
    idea('notion', 'Comparer les résultats', [
      'Suivez séparément l’énergie, l’usure des pneus et des freins, et les coûts d’accident.',
      'Comparez des tournées semblables. Vérifiez la distance, la charge, les arrêts, la météo et le type de véhicule.',
    ]),
  ],
  '620': [
    idea('notion', 'Lire la prestation avant de livrer', [
      'Le service précise le délai, le suivi et la preuve. Une remise en main propre et une remise contre signature ont des conditions différentes.',
      'Selon l’offre, l’envoi va dans une boîte, au domicile, au guichet, chez un partenaire ou dans un automate. Un envoi numérique suit le service prévu.',
      'Un dépôt hors boîte exige l’accord et les conditions du service. L’endroit doit protéger l’envoi.',
    ], 'remise-envoi'),
    idea('action', 'Vérifier la remise et l’enregistrer', [
      'Vérifiez la personne admise et les pièces demandées. En cas de doute, demandez une validation avant la remise.',
      'Enregistrez la preuve, l’avis ou la nouvelle tentative. Au point de retrait, vérifiez aussi le délai de garde.',
    ]),
    idea('vigilance', 'Suivre les règles des actes', [
      'Un acte judiciaire et un acte de poursuite suivent chacun leur procédure.',
      'Vérifiez l’identité ou le droit de recevoir, les dates, les signatures et les justificatifs.',
      'Pour un acte de poursuite, suivez aussi les instructions sur les exemplaires et l’éventuelle opposition.',
    ], 'remise-actes'),
  ],
  '621': [
    idea('notion', 'Reconnaître pourquoi la remise échoue', [
      'Une adresse inexacte, un destinataire introuvable, un refus ou un délai de retrait dépassé empêchent la remise.',
      'Une erreur d’acheminement se corrige dans le réseau. Un {g}renvoi{/g} retourne à l’expéditeur. Une {g}réexpédition{/g} vise la nouvelle adresse confirmée.',
    ], 'envoi-non-distribuable'),
    idea('action', 'Vérifier puis traiter', [
      'Comparez le nom, le NPA, la rue et le numéro avec les sources autorisées. Protégez les données personnelles.',
      'Pour réexpédier, vérifiez la période du mandat, l’adresse et les produits couverts. Certains actes suivent des restrictions.',
      'Pour renvoyer, identifiez l’expéditeur et indiquez le motif. Sans adresse de retour, utilisez la filière prévue.',
    ]),
    idea('vigilance', 'Garder un suivi lisible', [
      'Enregistrez le motif, le statut et la décision. Utilisez l’étiquette prévue sans masquer les informations utiles au suivi.',
      'Contrôlez le statut et le bon circuit avant la transmission.',
    ]),
  ],
  '622': [
    idea('notion', 'Identifier le document du dépôt', [
      'Pour les lettres en nombre, le {g}bordereau AVZ{/g} décrit le lot et sert de preuve. Comparez client, quantités, formats et prestations.',
      'Pour un colis, le {g}code{/g} relie l’envoi à ses données. Contrôlez l’adresse, le produit, l’emballage et les dimensions.',
      'Le client peut déposer au guichet ou chez un partenaire, ou faire prendre en charge ses envois selon le service.',
    ], 'depot-professionnel'),
    idea('action', 'Enregistrer puis remettre la preuve', [
      'Traitez un écart avec le client avant de valider le dépôt. Enregistrez la remise et transmettez au bon circuit.',
      'Dans une offre professionnelle automatisée, le scan peut alimenter la facturation du compte. Pour DHL, contrôlez la lettre de voiture, puis le paiement ou le compte.',
    ]),
    idea('vigilance', 'Garder une preuve en cas de panne', [
      'Suivez la procédure de continuité. Reliez le justificatif au lot et prévenez le responsable.',
      'Quand l’outil fonctionne à nouveau, rapprochez les saisies et les dépôts en attente.',
    ], 'depot-panne'),
  ],
  '623': [
    idea('notion', 'Identifier les cinq catégories de coûts', [
      '{g}LVMMP{/g} : loyer, véhicules, machines, matériel, personnes. Le module 613 les présente dans un autre ordre.',
      'Un centre de coûts suit les dépenses d’une activité, comme le dépôt, le tri ou la tournée.',
    ]),
    idea('chiffre', 'Calculer le coût par envoi', [
      'Divisez le coût total par le nombre d’envois pour la même période et le même périmètre.',
      'Exemple avec 4 000 CHF de frais fixes : 2 000 envois donnent 2 CHF chacun. Avec 1 600 envois, le montant passe à {g}2,50 CHF{/g}.',
      'Calculez séparément les frais variables et la marge.',
    ], 'cout-par-envoi'),
    idea('action', 'Expliquer le prix et contrôler le paiement', [
      'Expliquez ce que couvrent le dépôt, le tri, le transport et la remise. Comparez les options adaptées à la demande.',
      'Espèces : vérifiez le montant et la quittance. Carte ou mobile : vérifiez la confirmation. Facture : rapprochez le compte, les bordereaux, les suppléments et l’échéance.',
    ]),
  ],
  '624': [
    idea('notion', 'Suivre un envoi international', [
      'Un {g}hub{/g} regroupe les envois et les dirige vers la suite du trajet. Le suivi relie le dépôt, le réseau et la remise.',
      'Distinguez les formalités au départ, en transit et à destination.',
    ], 'reseau-international'),
    idea('action', 'Poser les bonnes questions au dépôt', [
      'Demandez le pays, le contenu exact, la valeur, le poids, la taille et le délai.',
      'Vérifiez si le produit est admis. Distinguez document et marchandise. Comparez le service standard et l’express selon le coût, le suivi et le délai.',
    ]),
    idea('vigilance', 'Préparer les pièces de douane', [
      'La lettre de voiture identifie le trajet et les personnes. La facture décrit le contenu et justifie sa valeur.',
      'Selon le service, ajoutez une déclaration {g}CN 22{/g}, {g}CN 23{/g} ou numérique. Vérifiez les justificatifs propres au produit et au pays.',
      'Vérifiez les seuils et qui paie les frais. Corrigez les données et les pièces avant le départ.',
    ], 'controles-douane'),
  ],
  '625': [
    idea('action', 'Protéger l’envoi pendant le transport', [
      'Choisissez un emballage solide contre les chutes, la pression et l’humidité. Maintenez l’objet immobile avec le calage. Fermez l’ensemble.',
      'Séparez les objets fragiles. Protégez les angles d’une pièce lourde. Respectez les conditions du transporteur pour les liquides et les envois particuliers.',
      'Si vous réutilisez une boîte, vérifiez son état. Retirez les anciennes étiquettes.',
    ], 'couches-emballage'),
    idea('notion', 'Écrire l’adresse selon la remise', [
      'Indiquez le nom, la rue et le numéro, ou la case postale, puis le NPA et la localité.',
      'Pour une entreprise, indiquez la raison sociale. Chez un tiers, indiquez {g}c/o{/g}. À l’étranger, ajoutez le pays en toutes lettres sur la dernière ligne.',
    ]),
    idea('vigilance', 'Rendre la lettre ou le colis lisible', [
      'Sur une lettre, utilisez les zones prévues pour le destinataire, l’expéditeur et l’affranchissement. Laissez la zone de codage libre.',
      'Sur le colis, collez l’étiquette bien droite sur la face prévue. Évitez les bords, les joints et les fermetures. L’adresse et le code doivent rester lisibles.',
    ], 'zones-adresse'),
  ],
  '626': [
    idea('notion', 'Remplir mieux sans surcharger', [
      'La densification réduit les places vides. Le taux de remplissage compare le volume occupé au volume utile.',
      'Regroupez les lettres par destination. Dans un rollbox, mettez les colis lourds et stables en bas. Protégez les fragiles.',
      'Vérifiez les roues, l’étiquette, la fermeture et la charge admise. Rangez les supports vides dans les zones prévues et gardez les passages libres.',
    ], 'charger-rollbox'),
    idea('chiffre', 'Calculer le nombre de trajets', [
      'Divisez le volume à transporter par le volume chargé par trajet. Arrondissez au nombre entier supérieur.',
      'Exemple pour 18 m³ et un véhicule de 12 m³ : à 60 %, il faut 3 trajets. À 90 %, il faut 2 trajets.',
      'À 160 CHF par trajet, on passe de 480 CHF à 320 CHF. L’économie est de {g}160 CHF{/g}.',
    ], 'densification-trajets'),
    idea('vigilance', 'Comparer les limites de volume et de poids', [
      'Exemple : 4,5 m³ ÷ 0,03 m³ = 150 colis. 1 000 kg ÷ 4 kg = 250 colis.',
      'Retenez la plus petite valeur, ici {g}150 colis{/g}. Vérifiez ensuite la stabilité, la charge réelle et l’accès aux colis selon la tournée.',
    ], 'limites-chargement'),
  ],
  '627': [
    idea('notion', 'Distinguer les deux pools', [
      'Un {g}pool{/g} gère des contenants ou des supports réutilisables.',
      'Dans un pool ouvert, les partenaires échangent selon des règles communes, par exemple pour les palettes EURO.',
      'Dans un pool fermé, le support revient au circuit du gestionnaire, par exemple pour certains contenants de prestataire.',
    ], 'pools-ouvert-ferme'),
    idea('action', 'Faire revenir le support dans son circuit', [
      'Préparez et identifiez le support. Enregistrez sa remise et son retour. Contrôlez-le avant de le réutiliser.',
      'Pour une palette EPAL 1, vérifiez les dimensions {g}1 200 × 800 mm{/g}, le marquage et l’état.',
      'Selon l’accord, échangez un support équivalent ou inscrivez le solde au compte. Suivez les retours, le coût du nettoyage et les pertes.',
    ]),
    idea('vigilance', 'Empêcher la remise en circulation d’un défaut', [
      'Un support perdu, en retard ou dans le mauvais pool ralentit les échanges. Vérifiez l’identifiant et la destination de retour.',
      'Retirez tout support défectueux du service. Indiquez son défaut. Prévenez le responsable et suivez la filière de réparation.',
    ], 'materiel-defectueux'),
  ],
}

export function distributionFalc(module: string, blocks: readonly ReviewBlock[]): ReviewBlock[] | undefined {
  const moduleIdeas = ideas[module]
  if (!moduleIdeas) return
  const title = blocks.find((block) => block.kind === 'heading')
  if (!title) return
  return [
    title,
    { kind: 'note', text: '{g}L’essentiel en FALC{/g} · CFC · Option Distribution' },
    ...moduleIdeas.flatMap<ReviewBlock>(({ title: text, tone, points, diagram }) => {
      const figure = diagram && blocks.find((block) => block.kind === 'image' && block.src.includes(`-${diagram}-schema-`))
      return [
        { kind: 'heading', sub: true, text, logistiqueFalcTone: tone },
        { kind: 'list', items: points },
        ...(figure ? [figure] : []),
      ]
    }),
  ]
}
