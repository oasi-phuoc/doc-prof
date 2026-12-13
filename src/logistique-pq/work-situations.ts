import type { WorksheetDocument } from '@/math/types'

export const LOGISTIQUE_PQ_SITUATIONS_TOPIC = 'logistique-pq-situations'
export const LOGISTIQUE_PQ_WORK_TITLE = 'Travail pratique prescrit · Stockage CFC'

type WorkAction = NonNullable<WorksheetDocument['actions']>[number]
type WorkTask = {
  id: string
  title: string
  summary: string
  actions: readonly WorkAction[]
  knowledge: readonly string[]
  observed: readonly string[]
  references: string
}

function action(asset: string, caption: string, text: string): WorkAction {
  return { text, image: { src: `/assets/logistique/${asset}.webp`, alt: caption } }
}

const receive = '100/100/commun/log-100-reception-photo-v002'
const deliveryNote = '300/303/glossaire/log-303-bon-de-livraison-photo-v009'
const dock = '300/305/commun/log-305-dechargement-photo-v002'
const damage = '300/307/commun/log-307-dommage-photo-v002'
const stock = '300/310/commun/log-310-mise-en-stock-photo-v002'
const shelves = '400/403/commun/log-403-rayonnages-photo-v002'
const scan = '600/611/commun/log-611-temps-saisie-photo-v014'
const inventory = '700/701/commun/log-701-inventaire-photo-v002'
const digitalStock = '700/701/commun/log-701-stock-theorique-photo-v014'
const inventoryGap = '700/701/commun/log-701-ecart-inventaire-photo-v014'
const orderPicking = '600/611/commun/log-611-batch-picking-photo-v014'
const orderCheck = '100/103/commun/log-103-controle-commande-photo-v078'
const packing = '600/602/commun/log-602-conditionnement-photo-v002'
const label = '600/605/commun/log-605-etiquette-colis-quatre-reperes-photo-v097'
const customer = '200/201/commun/log-201-client-photo-v002'
const straps = '600/603/commun/log-603-sangles-photo-v002'
const waste = '100/106/commun/log-106-tri-photo-v002'

export const workSituationTasks: Record<'I' | 'II' | 'III' | 'IV', readonly WorkTask[]> = {
  I: [
    {
      id: 'dechargement-controle-global',
      title: 'Déchargement et contrôle global',
      summary: 'Déchargez les marchandises et effectuez un contrôle global.',
      actions: [
        action('pq/accueil', 'Accueil du chauffeur et rappel des règles du quai.',
          '**Accueillez** le chauffeur, présentez-vous et demandez son bulletin de livraison. Confirmez le quai attribué, le lieu d’attente et les règles de circulation. Demandez-lui de confirmer que le véhicule est immobilisé selon la procédure du site.'),
        action(dock, 'Contrôle du quai avant le déchargement.',
          '**Vérifiez** le quai, les protections et le moyen de manutention autorisé. Assurez-vous que la zone de manœuvre est libre et que le chauffeur se trouve dans la zone prévue. En cas de doute sur l’immobilisation ou le pont de liaison, interrompez l’opération.'),
        action(deliveryNote, 'Comparaison des unités avec le bulletin de livraison.',
          '**Contrôlez** le destinataire et le nombre d’unités annoncées sur le bulletin. Comparez les étiquettes des palettes avec les références de la livraison. Contrôlez chaque unité avant de la réceptionner.'),
        action('pq/rechargement', 'Rechargement d’une palette destinée à un autre site.',
          '**Écartez** les palettes dont la destination diffère. Laissez-les à bord quand cela est possible. Si une unité a été descendue, identifiez-la à part, puis faites-la recharger avec l’accord du chauffeur et selon les consignes. Notez la différence sur le bulletin.'),
        action('300/303/commun/log-303-quai-photo-v002', 'Déchargement dans la zone de réception.',
          '**Déchargez** les unités destinées à votre site et déposez-les dans la zone de réception prévue. Comptez les palettes et les colis reçus. Vérifiez l’état apparent du film, des emballages et des supports. Séparez les unités douteuses selon la procédure.'),
        action(damage, 'Photographie d’un dommage pour le dossier de réception.',
          '**Établissez** un constat de dégâts si une palette ou un emballage présente un dommage visible. Notez l’unité, le nombre touché, la nature du dégât et la date. Photographiez l’ensemble, le défaut et l’étiquette ou conservez la preuve prévue par le site. Reportez la réserve sur le bulletin.'),
        action('300/306/commun/log-306-defaut-photo-v003', 'Examen de l’état d’une palette et de ses défauts.',
          '**Identifiez** les supports de charge, par exemple les palettes EUR/EPAL ou les cadres de palettes, les supports d’un pool et les palettes à usage unique. Vérifiez les marquages et l’état. Distinguez le nombre livré, le nombre échangeable et le nombre refusé selon l’accord d’échange.'),
        action('300/306/glossaire/log-306-compte-courant-palettes-photo-v009', 'Enregistrement des supports et du solde d’échange.',
          '**Inscrivez** les quantités réelles sur le bulletin ou le justificatif d’échange. Rectifiez les quantités annoncées si elles diffèrent. Précisez le motif du refus et, selon la procédure, indiquez le nombre remis ou le solde à reporter sur un bon ou un compte courant.'),
        action('pq/signature', 'Validation des corrections et contresignature avec le chauffeur.',
          '**Relisez** le bulletin avec le chauffeur. Faites valider les quantités, les écarts et les réserves. Signez et faites contresigner le bulletin corrigé, le constat de dégâts et le bon d’échange selon la procédure du site. Si le chauffeur refuse, notez-le et avertissez le responsable. Remettez son exemplaire et classez le constat avec ses preuves.'),
        action('pq/depart', 'Départ du chauffeur après la fin des opérations de quai.',
          '**Libérez** le chauffeur selon les consignes, une fois le contrôle terminé, les documents remis et la zone dégagée. Confirmez la fin des manœuvres avec les personnes concernées, puis transmettez les écarts au responsable.'),
      ],
      knowledge: [
        'Bulletin de livraison, marquage du destinataire, unités de transport et différence entre contrôle global et détaillé.',
        'Conditions d’échange des supports, critères d’état, échange immédiat, bon d’échange et compte courant.',
      ],
      observed: [
        'L’accueil est professionnel. Le candidat vérifie la sécurité avant toute manœuvre et ne réceptionne que les unités destinées au site.',
        'Le comptage, les réserves, le statut des supports et la signature concordent avec les faits. La trace est exploitable après le départ.',
      ],
      references: 'a2.5, a4.1, c1.3 à c1.7, c2.1 à c2.6, c2.11 pour le constat de dégâts, et g1.1.',
    },
    {
      id: 'controle-detaille',
      title: 'Contrôle détaillé',
      summary: 'Effectuez un contrôle détaillé.',
      actions: [
        action(receive, 'Vérification de la référence d’un colis reçu.',
          '**Préparez** le contrôle avec la commande, le bulletin et la consigne. Identifiez la référence, l’unité de comptage, le lot et les critères de qualité. Choisissez un contrôle complet ou un échantillon selon la procédure.'),
        action('100/100/commun/log-100-reception-fragile-photo-v078', 'Ouverture et examen d’un emballage.',
          '**Ouvrez** l’emballage avec l’outil adapté et les protections requises. Comptez le contenu et comparez l’article, son état, le lot et, lorsque cela s’applique, la date, la température ou la fonctionnalité demandée.'),
        action(damage, 'Photographie d’un dommage relevé sur un colis.',
          '**Consignez** les écarts de quantité et les défauts. Notez la référence, le lot, la quantité, l’état constaté et la date. Ajoutez les photos ou pièces demandées au constat et corrigez le bulletin selon la procédure.'),
        action('300/309/commun/log-309-quarantaine-photo-v003', 'Unités non conformes placées dans une zone de quarantaine.',
          '**Isolez** et identifiez les unités non conformes en zone de blocage. Enregistrez leur statut, signalez le constat à la personne compétente et ne libérez que les quantités validées.'),
      ],
      knowledge: ['Contrôle global, contrôle complet, contrôle par échantillonnage et constat de dégâts.', 'Écart quantitatif, non-conformité qualitative, traçabilité du lot et statut bloqué.'],
      observed: ['Le candidat vérifie le contenu réel et consigne précisément les écarts.', 'Les produits bloqués restent distincts du stock disponible.'],
      references: 'c2.7, c2.10, c2.11, c2.13, g1.6 et g1.7.',
    },
    {
      id: 'preparation-entreposage',
      title: 'Préparation à l’entreposage',
      summary: 'Préparez les marchandises pour l’entreposage.',
      actions: [
        action(receive, 'Regroupement des unités contrôlées avant leur transfert.',
          '**Triez** les unités libérées par destination, statut et conditions de conservation. Gardez visibles les références, les lots et les dates. Laissez les marchandises bloquées dans la zone prévue.'),
        action('600/602/commun/log-602-empilage-croise-photo-v089', 'Répartition des colis sur un support de charge.',
          '**Constituez** une unité stable sur un support adapté. Vérifiez l’état du support, le poids et les dimensions. Répartissez la charge et calez ou filmez l’unité selon la consigne en gardant l’étiquette lisible.'),
        action(shelves, 'Emplacements et rayonnages à contrôler avant le transfert.',
          '**Vérifiez** la destination, le type de stockage et la charge admissible à l’emplacement. Respectez la rotation prescrite, par date d’entrée ou par échéance, et séparez les produits incompatibles.'),
        action(stock, 'Déplacement d’une palette vers la zone de transfert.',
          '**Transférez** la marchandise avec un moyen autorisé. Maintenez les passages libres. Confirmez au poste suivant la destination, les unités prêtes et les écarts éventuels.'),
      ],
      knowledge: ['Flux de transfert, stabilité des unités, identification des lots et capacités des emplacements.', 'Rotation FIFO ou FEFO selon la consigne. Règles particulières pour les produits dangereux ou sensibles.'],
      observed: ['Les unités restent stables, identifiables et séparées selon leur statut.', 'La zone de transfert reste accessible et la destination est vérifiée.'],
      references: 'c3.1 à c3.4, c4.1 et c4.2, c5.4, g1.4, g1.5, g1.8 et g2.3.',
    },
    {
      id: 'etiquetage-enregistrement',
      title: 'Étiquetage et enregistrement',
      summary: 'Étiquetez et enregistrez les marchandises.',
      actions: [
        action(label, 'Repères d’une étiquette logistique lisible.',
          '**Identifiez** les données à reprendre selon le produit. Vérifiez la référence, le lot, les dates, l’unité et l’identifiant logistique avant d’imprimer ou d’utiliser une étiquette.'),
        action(scan, 'Lecture du code-barres d’un colis.',
          '**Posez** l’étiquette sur la bonne unité, à un endroit visible et accessible. Évitez les identifiants contradictoires. Testez la lecture du code et comparez la donnée affichée à la marchandise.'),
        action(digitalStock, 'Saisie dans le système de gestion des stocks.',
          '**Enregistrez** la quantité acceptée, l’unité, le lot, le statut et l’emplacement prévu. Reliez l’entrée aux documents d’origine. Pour un nouvel article, saisissez ou faites valider ses données de base selon vos droits.'),
        action(deliveryNote, 'Rapprochement entre l’entrée et le justificatif de livraison.',
          '**Relisez** l’entrée enregistrée. Vérifiez que les unités acceptées, refusées ou bloquées correspondent aux documents et aux mouvements réalisés. Signalez et tracez toute correction.'),
      ],
      knowledge: ['Code article, code-barres, identifiant d’unité, lot, emplacement, statut et preuve de réception.', 'Différence entre donnée de base d’un article et mouvement de stock.'],
      observed: ['L’étiquette correspond à l’unité réelle. Le code peut être lu.', 'Le stock disponible reflète les quantités libérées et le dossier reste traçable.'],
      references: 'b5.2 et b5.3, c2.8, c2.9, c2.13, g1.2 et g1.3.',
    },
  ],
  II: [
    {
      id: 'entreposage-gestion-stock',
      title: 'Entreposage et gestion du stock',
      summary: 'Entreposez les marchandises et gérez le stock.',
      actions: [
        action(shelves, 'Contrôle des emplacements et des capacités du rayonnage.',
          '**Choisissez** un emplacement selon les dimensions, le poids, le type de produit, sa rotation et les conditions de conservation. Comparez les limites de l’alvéole et de la travée. Signalez tout rayonnage abîmé.'),
        action(stock, 'Mise en stock d’une unité de charge.',
          '**Déplacez** la charge avec le matériel adapté et déposez-la à l’emplacement validé. Respectez la capacité, les dégagements, la stabilité et la séparation des marchandises incompatibles.'),
        action(scan, 'Vérification de l’identifiant d’une unité avant validation.',
          '**Validez** l’unité et l’emplacement dans le système. Vérifiez que le dépôt physique correspond à l’enregistrement et que le lot reste identifiable.'),
        action('400/405/commun/log-405-goupille-rayonnage-photo-v012', 'Exemple d’élément de sécurité à observer sur un rayonnage.',
          '**Surveillez** l’état du stock, les dates, les dommages et les anomalies de rangement. Signalez un défaut de rayonnage et appliquez les consignes de mise en sécurité avant de reprendre le travail.'),
      ],
      knowledge: ['Stockage en blocs ou en rayonnages, charges admissibles, emplacement fixe ou attribué et rotation des produits.', 'Risques liés aux rayonnages, compatibilité des produits et entretien du stock.'],
      observed: ['Le choix de l’emplacement est justifié. La manutention respecte les limites et les zones de circulation.', 'Le mouvement de stock est saisi à l’emplacement réel.'],
      references: 'a2.5, c4.1 à c4.5, c5.4, g2.3 à g2.9, g2.11 et g2.12.',
    },
    {
      id: 'controle-stocks-inventaire',
      title: 'Contrôle des stocks et inventaire',
      summary: 'Contrôlez les stocks et réalisez l’inventaire.',
      actions: [
        action(shelves, 'Repérage des emplacements concernés par l’inventaire.',
          '**Préparez** le relevé. Délimitez la zone, identifiez les articles et les unités de comptage. Suivez la consigne sur les entrées et sorties pendant l’inventaire.'),
        action(inventory, 'Comptage physique et lecture des références dans le rayonnage.',
          '**Comptez** le stock physique par référence, emplacement et lot. Convertissez les cartons et les pièces dans l’unité indiquée. Relevez les unités en zone de transit ou bloquées selon leur statut.'),
        action(inventoryGap, 'Écart entre le stock théorique et le stock physique.',
          '**Comparez** le relevé au stock du système. Refaites le comptage si un écart apparaît. Vérifiez le conditionnement, les emplacements voisins et les mouvements récents.'),
        action(digitalStock, 'Saisie du résultat et traitement d’un écart d’inventaire.',
          '**Documentez** l’écart vérifié. Notez le résultat des contrôles et transmettez la correction à la personne autorisée. Validez le mouvement uniquement selon les droits prévus.'),
      ],
      knowledge: ['Inventaire permanent, tournant ou à date fixe. Stock physique, stock théorique, unité de comptage et écart.', 'Exemple de comparaison. Si le système indique 48 pièces et que 42 sont confirmées, le stock physique présente un manque de 6 pièces.'],
      observed: ['Le périmètre du comptage est clair. Les articles sont identifiés sans double comptage.', 'Le candidat justifie l’écart et le transmet avec un relevé complet.'],
      references: 'b5.2 et b5.3, c6.1 à c6.4, g3.1 à g3.3.',
    },
    {
      id: 'donnees-ruptures',
      title: 'Données de base et ruptures de stock',
      summary: 'Gérez les données de base et traitez les ruptures de stock.',
      actions: [
        action(digitalStock, 'Vérification des fiches articles et des données de stock.',
          '**Contrôlez** la fiche article, son unité, son conditionnement et ses emplacements. Vérifiez l’identifiant et le seuil d’alerte. Transmettez toute correction de donnée de base pour validation.'),
        action(inventory, 'Vérification de la quantité disponible à l’emplacement.',
          '**Vérifiez** le manque sur place et dans le système. Distinguez le stock physique du stock réellement disponible. Consultez les réservations, les mouvements et les entrées annoncées.'),
        action(inventoryGap, 'Analyse des quantités manquantes avant décision.',
          '**Évaluez** le besoin en tenant compte de la consommation, des commandes ouvertes, du stock de sécurité et du délai de livraison. Comparez un réapprovisionnement interne à une commande selon la consigne.'),
        action(scan, 'Validation de l’information et suivi du besoin dans le système.',
          '**Annoncez** la rupture aux services concernés. Transmettez la quantité nécessaire ou déclenchez le réapprovisionnement selon vos droits. Documentez la décision et vérifiez le suivi jusqu’à la remise à disposition.'),
      ],
      knowledge: ['Données de base, réservations, stock disponible, stock minimum, seuil de commande et délai de réapprovisionnement.', 'Écart d’inventaire et rupture réelle peuvent avoir des causes différentes.'],
      observed: ['La décision s’appuie sur des données vérifiées et distingue les quantités présentes et disponibles.', 'Le délai, la quantité et la suite à donner sont communiqués et tracés.'],
      references: 'g1.2, c7.1 à c7.3, g3.1 et g3.2, g4.1 à g4.4, g4.7 à g4.9.',
    },
  ],
  III: [
    {
      id: 'planification-preparation-groupee',
      title: 'Planification et préparation groupée',
      summary: 'Planifiez les commandes et préparez-les par groupes.',
      actions: [
        action(digitalStock, 'Consultation des commandes dans le système.',
          '**Lisez** les commandes. Repérez les priorités, les destinations, les quantités et les contraintes des produits. Regroupez les prélèvements compatibles et préparez un trajet efficace selon les emplacements.'),
        action(orderPicking, 'Préparation groupée avec des bacs séparés sur un chariot.',
          '**Identifiez** un contenant par commande ou un emplacement distinct sur le chariot. Contrôlez l’état et la capacité de l’équipement. Préparez le lecteur ou la liste de prélèvement.'),
        action('600/611/commun/log-611-prelevement-zone-photo-v014', 'Prélèvement d’articles dans une zone de préparation.',
          '**Prélevez** chaque référence et quantité au bon emplacement. Respectez le lot ou la rotation prescrite. Validez le prélèvement et placez l’article dans le contenant de la bonne commande.'),
        action(orderCheck, 'Contrôle du contenu avant la remise au poste suivant.',
          '**Contrôlez** les commandes une par une. Comparez le contenu réel avec les lignes de commande. Signalez les manquants, faites corriger les erreurs et transférez les commandes identifiées à l’emballage.'),
      ],
      knowledge: ['Commissionnement, préparation groupée, plan de prélèvement, lot, FIFO ou FEFO et séparation des commandes.', 'Flux de matériel et flux de données. Contrôle de la commande avant le transfert.'],
      observed: ['Le regroupement réduit les déplacements et chaque commande reste identifiable.', 'Les références, quantités et statuts correspondent au système et à la commande.'],
      references: 'a1.2, a2.3, d1.1 et d1.2, h1.1 à h1.8, h3.1, h3.2 et h3.11.',
    },
    {
      id: 'emballage-expedition-etiquetage',
      title: 'Emballage, expédition et étiquetage',
      summary: 'Emballez les marchandises, préparez-les pour l’expédition et étiquetez-les.',
      actions: [
        action(orderCheck, 'Vérification du contenu et des quantités avant fermeture.',
          '**Comparez** le contenu, les quantités et le destinataire avec la commande. Vérifiez les conditions de transport et isolez un écart avant d’emballer.'),
        action(packing, 'Préparation de l’emballage et du calage.',
          '**Choisissez** un emballage adapté au poids, aux dimensions et à la fragilité. Calez les articles, protégez-les et fermez l’emballage selon la consigne. Identifiez séparément les unités d’un envoi contenant plusieurs colis.'),
        action('300/308/commun/log-308-pesee-photo-v002', 'Contrôle du poids d’un colis préparé.',
          '**Pesez** le colis terminé et mesurez-le si le service l’exige. Contrôlez la stabilité et la fermeture. Saisissez les données et préparez les documents d’accompagnement demandés.'),
        action(label, 'Étiquette à rapprocher des données d’expédition.',
          '**Étiquetez** chaque colis ou support. Vérifiez l’adresse, le service, l’identifiant et les marquages. Testez le scan et déposez l’envoi dans la zone du bon départ.'),
      ],
      knowledge: ['Poids brut, résistance de l’emballage, calage, marquage, données de livraison et documents d’accompagnement.', 'Limiter les emballages inutiles tout en préservant la sécurité et l’intégrité de la marchandise.'],
      observed: ['Chaque colis est protégé, identifié et associé au bon destinataire.', 'Le poids, les données, le marquage et la zone de départ correspondent à l’envoi.'],
      references: 'd1.3 à d1.7, d2.1 à d2.3, h2.1 et h2.2.',
    },
    {
      id: 'demandes-commandes-clients',
      title: 'Demandes et commandes des clients',
      summary: 'Prenez en charge les demandes des clients et documentez les commandes.',
      actions: [
        action(customer, 'Accueil du client et clarification de la demande.',
          '**Accueillez** le client de manière professionnelle. Identifiez le besoin, la référence, la quantité et le résultat attendu. Reformulez la demande et obtenez une confirmation.'),
        action(deliveryNote, 'Recherche des références dans les documents de livraison.',
          '**Recherchez** les données de commande et les justificatifs utiles. En cas d’écart, comparez les traces de préparation, d’emballage et de livraison. Respectez la confidentialité des données.'),
        action('100/103/commun/log-103-client-photo-v004', 'Échange avec le client sur la solution à proposer.',
          '**Proposez** une suite réalisable, par exemple un complément, un remplacement ou un retour selon l’accord et les droits prévus. Si la décision vous dépasse, transmettez le dossier avec les faits vérifiés.'),
        action(digitalStock, 'Mise à jour du dossier et suivi de la réponse.',
          '**Documentez** la demande, les vérifications, la décision et la personne responsable du suivi. Confirmez au client la prochaine étape et consignez la clôture quand elle est validée.'),
      ],
      knowledge: ['Écoute, reformulation, confidentialité et traçabilité des échanges.', 'Vérification d’une commande, traitement d’une réclamation et limites de responsabilité.'],
      observed: ['Le candidat clarifie la demande et apporte une réponse adaptée ou l’oriente vers le bon service.', 'Le dossier permet à un collègue de reprendre le suivi.'],
      references: 'b1.1 à b1.5, b5.2 et b5.3, d2.3 et d2.4, d6.2 et d6.3.',
    },
  ],
  IV: [
    {
      id: 'controle-expedition-palettes',
      title: 'Contrôle et expédition des palettes',
      summary: 'Contrôlez et expédiez les palettes.',
      actions: [
        action(deliveryNote, 'Rapprochement de l’unité d’expédition et du bulletin.',
          '**Comparez** la palette au mandat et aux documents de départ. Vérifiez le destinataire, la référence, les quantités, le numéro d’unité et l’état apparent.'),
        action('600/602/commun/log-602-empilage-croise-photo-v089', 'Vérification de la disposition des colis sur une palette.',
          '**Inspectez** le support et la stabilité. Vérifiez la répartition, la protection, le filmage, le poids et le marquage. Faites corriger une palette abîmée, instable ou mal identifiée avant le départ.'),
        action(scan, 'Lecture de l’étiquette d’une unité à expédier.',
          '**Validez** le scan de départ après les contrôles. Regroupez les palettes par destination, trajet ou départ prévu. Préparez les documents et assurez la correspondance avec les unités physiques.'),
        action('300/303/commun/log-303-quai-photo-v002', 'Zone de départ où les unités sont remises au transporteur.',
          '**Remettez** les palettes et les documents selon la procédure. Confirmez les quantités et le statut avec le transporteur, consignez les réserves et conservez la preuve de remise demandée.'),
      ],
      knowledge: ['Unité d’expédition, stabilité d’une palette, données d’accompagnement et preuve de remise.', 'Ordre de départ, répartition par destination et enregistrement des mouvements.'],
      observed: ['La palette est stable, conforme au document et prête au bon départ.', 'Le scan, les quantités et les documents remis correspondent aux unités réelles.'],
      references: 'd1.4 à d1.7, d2.1 à d2.4, d3.3 à d3.5, d5.4 et h2.1.',
    },
    {
      id: 'arrimage-chargement',
      title: 'Arrimage et sécurisation du chargement',
      summary: 'Arrimez et sécurisez le chargement.',
      actions: [
        action(dock, 'Contrôle de la zone de chargement.',
          '**Sécurisez** la zone et le véhicule selon la procédure. Vérifiez l’état du plancher, les points d’ancrage, les moyens de protection et l’absence de personnes dans la zone de manœuvre.'),
        action('pq/rechargement', 'Mise en place d’une unité de charge dans un véhicule.',
          '**Répartissez** les unités selon le plan de chargement, les destinations, les limites de masse et l’ordre de déchargement. Maintenez leur stabilité et respectez les consignes de séparation des marchandises.'),
        action(straps, 'Sangles de maintien appliquées aux unités de charge.',
          '**Choisissez** les moyens d’arrimage adaptés selon le plan et les consignes. Vérifiez les sangles, les ancrages, le calage et les protections d’angle. Écartez le matériel endommagé.'),
        action('600/617/commun/log-617-controle-depart-schema-v144', 'Repères pour le dernier contrôle avant départ.',
          '**Contrôlez** le maintien du chargement et la fermeture du véhicule avec la personne compétente. Confirmez que les consignes de départ sont remplies. Signalez et corrigez toute anomalie avant d’autoriser la suite.'),
      ],
      knowledge: ['Différence entre le maintien des colis sur la palette et l’arrimage de la palette dans le véhicule.', 'Plan de chargement, répartition des masses, calage, points d’ancrage et capacité des moyens d’arrimage.'],
      observed: ['Le candidat respecte le plan et exploite uniquement du matériel adapté en bon état.', 'Le contrôle final tient compte de la stabilité du chargement et de la sécurité au départ.'],
      references: 'd3.3 à d3.5, d4.1 à d4.4, h2.3 à h2.5.',
    },
    {
      id: 'elimination-marchandises',
      title: 'Élimination correcte des marchandises',
      summary: 'Éliminez les marchandises selon les consignes de tri.',
      actions: [
        action(damage, 'Constat du dommage avant la décision sur la marchandise.',
          '**Identifiez** la marchandise concernée, le motif d’élimination et son statut. Bloquez-la et demandez la validation prévue. Vérifiez d’abord si elle peut être réemployée, retournée ou valorisée selon les consignes.'),
        action(waste, 'Séparation d’un emballage dans le contenant prévu.',
          '**Triez** les matières et les supports selon les filières du site. Gardez les produits dangereux et les déchets spéciaux séparés. En cas de doute, demandez au référent avant toute manipulation.'),
        action('100/107/commun/log-107-stockage-dechets-speciaux-photo-v078', 'Zone dédiée au stockage temporaire de déchets spéciaux.',
          '**Déposez** la marchandise dans le contenant compatible et identifié. Respectez les protections prescrites, les règles de stockage et les voies de circulation. Évitez de mélanger les produits incompatibles.'),
        action(digitalStock, 'Enregistrement de la sortie et de son justificatif.',
          '**Tracez** la quantité, le motif, la filière, la validation et le justificatif de remise. Mettez le stock à jour selon vos droits. Laissez le poste propre et transmettez toute information utile au responsable.'),
      ],
      knowledge: ['Prévention, réemploi, recyclage, élimination et règles applicables aux déchets spéciaux.', 'Identification des dangers, filières du site, autorisation de sortie, quantité et preuve de remise.'],
      observed: ['La marchandise est identifiée et l’élimination est autorisée avant la sortie.', 'Le tri, le stockage temporaire et les justificatifs correspondent à la filière prévue.'],
      references: 'b4.1 à b4.4, b4.6 et b4.7, b5.2 et b5.3, c5.5 et c5.6.',
    },
  ],
}

export function workTaskDocuments(tasks: readonly WorkTask[]): WorksheetDocument[] {
  return tasks.flatMap(({ title, actions, knowledge, observed, references }) =>
    Array.from({ length: Math.ceil(actions.length / 4) }, (_, page) => {
      const lastPage = (page + 1) * 4 >= actions.length
      return {
        kind: 'written',
        title: page === 0 ? title : `${title} (suite)`,
        actionOffset: page * 4,
        actions: actions.slice(page * 4, (page + 1) * 4),
        text: [
          ...(lastPage ? [
            '[[b]]À connaître[[/b]]',
            ...knowledge.map(point => `• ${point}`),
            '[[b]]Points à observer[[/b]]',
            ...observed.map(point => `• ${point}`),
          ] : []),
          `[[b]]Plan de formation Logisticienne / Logisticien CFC, section 4[[/b]] · ${references}`,
        ].join('\n'),
      }
    }),
  )
}

export const workInterviewTask: WorkTask = {
  id: 'entretien',
  title: 'Entretien professionnel',
  summary: 'Participez à l’entretien professionnel.',
  actions: [
    action('pq/entretien', 'Le candidat commente son travail devant les deux experts.',
      '**Présentez** le sujet choisi et appuyez-vous sur la mission que vous venez de réaliser. Décrivez une action, le contrôle que vous avez effectué et la raison de votre choix.'),
    action('pq/signature', 'Exemple de trace écrite à expliquer pendant l’entretien.',
      '**Expliquez** un constat ou un écart à partir d’une trace concrète. Montrez ce que vous avez vérifié, corrigé ou transmis et décrivez le résultat obtenu.'),
    action(orderCheck, 'Contrôle du résultat avant transmission au poste suivant.',
      '**Proposez** une amélioration concrète. Dites ce que vous corrigeriez ou compléteriez avec plus de temps et quel effet cela aurait sur la sécurité, la qualité ou la suite du travail.'),
  ],
  knowledge: ['Sujet choisi, vocabulaire du poste, trace de contrôle et amélioration réalisable.'],
  observed: ['Le candidat s’appuie sur sa pratique, justifie son choix et nomme une piste d’amélioration précise.'],
  references: 'b2.1 à b2.5, b3.5 et b3.6, b5.2 et b5.3. Voir aussi Entretien → Guide de l’expert.',
}
