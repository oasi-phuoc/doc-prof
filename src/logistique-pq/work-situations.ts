import type { WorksheetDocument } from '@/math/types'

export const LOGISTIQUE_PQ_SITUATIONS_TOPIC = 'logistique-pq-situations'
export const LOGISTIQUE_PQ_WORK_TITLE = 'Travail pratique prescrit · Stockage CFC'

type WorkAction = NonNullable<WorksheetDocument['actions']>[number]
type WorkTask = {
  id: string
  title: string
  summary: string
  steps: readonly string[][]
  actions: readonly WorkAction[]
  knowledge: readonly string[]
  observed: readonly string[]
  example: string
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
      steps: [['Accueil du chauffeur', 'Quai sécurisé', 'Contrôle du bulletin'], ['Déchargement', 'Constat des dégâts', 'Échange des palettes'], ['Bulletin corrigé', 'Signatures', 'Départ autorisé']],
      actions: [
        action('pq/accueil', 'Accueil du chauffeur et rappel des règles du quai.',
          '**Accueillez le chauffeur.** Présentez-vous. Demandez le bulletin de livraison. Montrez le quai et le lieu d’attente. Expliquez les règles de circulation. Faites confirmer que le camion est immobilisé selon les règles du site.'),
        action(dock, 'Contrôle du quai avant le déchargement.',
          '**Vérifiez la sécurité du quai.** Contrôlez les protections et l’engin autorisé. Le chauffeur attend à l’endroit prévu. La voie est libre. Un doute sur le camion ou le pont entre le quai et le camion ? Arrêtez la manœuvre.'),
        action(deliveryNote, 'Comparaison des unités avec le bulletin de livraison.',
          '**Lisez le bulletin de livraison.** Vérifiez le nom du destinataire et le nombre de palettes. Comparez chaque étiquette avec les références sur le bulletin. Vérifiez chaque palette avant de l’accepter.'),
        action('pq/rechargement', 'Rechargement d’une palette destinée à un autre site.',
          '**Repérez les palettes pour un autre site.** Laissez-les dans le camion si possible. Une palette est déjà au sol ? Mettez-la à part. Avec l’accord du chauffeur, faites-la recharger selon les consignes. Notez l’écart sur le bulletin.'),
        action('300/303/commun/log-303-quai-photo-v002', 'Déchargement dans la zone de réception.',
          '**Déchargez les palettes de votre site.** Déposez-les dans la zone prévue. Comptez les palettes et les colis. Regardez le film, les emballages et les supports. En cas de doute, mettez la palette à part selon la consigne.'),
        action(damage, 'Photographie d’un dommage pour le dossier de réception.',
          '**Faites un constat de dégâts.** Notez la date, la référence, le nombre de colis touchés et le dégât. Photographiez la palette, le défaut et l’étiquette ou gardez la preuve prévue. Notez le dégât sur le bulletin. C’est une réserve.'),
        action('300/306/commun/log-306-defaut-photo-v003', 'Examen de l’état d’une palette et de ses défauts.',
          '**Vérifiez les supports de charge.** Repérez les palettes EUR/EPAL, les cadres, les palettes d’un réseau et les palettes à usage unique. Lisez les marques. Contrôlez l’état. Comptez les supports reçus, échangeables et refusés selon l’accord.'),
        action('300/306/glossaire/log-306-compte-courant-palettes-photo-v009', 'Enregistrement des supports et du solde d’échange.',
          '**Corrigez les quantités sur le bulletin.** Notez les quantités réelles et le motif de chaque refus. Indiquez combien de supports vous rendez. Pour le reste, utilisez le bon d’échange ou le compte courant prévu.'),
        action('pq/signature', 'Validation des corrections et contresignature avec le chauffeur.',
          '**Signez avec le chauffeur.** Relisez les chiffres et les réserves ensemble. Faites contresigner le bulletin corrigé, le constat et le bon d’échange selon la consigne. En cas de refus, notez-le et prévenez le responsable. Remettez une copie au chauffeur. Classez les preuves.'),
        action('pq/depart', 'Départ du chauffeur après la fin des opérations de quai.',
          '**Confirmez la fin du déchargement.** Vérifiez avec l’équipe que les manœuvres sont finies. La zone doit être libre et les documents remis. Donnez le signal de départ prévu. Signalez les écarts au responsable.'),
      ],
      knowledge: ['Le contrôle global porte sur les palettes et les colis visibles. Le contrôle détaillé porte sur leur contenu.', 'Vous pouvez rendre les palettes sur place ou noter le solde sur un bon ou un compte.'],
      observed: ['Vous accueillez le chauffeur. Vous vérifiez la sécurité et prenez les bonnes palettes.', 'Les quantités, les réserves et les signatures correspondent à la livraison.'],
      example: '10 palettes arrivent. Vous en acceptez 8 pour l’échange. Vous notez les 2 refus et leur motif.',
      references: 'a2.5, a4.1, c1.3 à c1.7, c2.1 à c2.6, c2.11 pour le constat de dégâts, et g1.1.',
    },
    {
      id: 'controle-detaille',
      title: 'Contrôle détaillé',
      summary: 'Effectuez un contrôle détaillé.',
      steps: [['Commande', 'Articles reçus', 'Écarts', 'Décision']],
      actions: [
        action(receive, 'Vérification de la référence d’un colis reçu.',
          '**Préparez le contrôle.** Prenez la commande et le bulletin. Repérez la référence, le lot, l’unité et les critères de qualité. Selon la consigne, contrôlez tout le lot ou une partie du lot appelée échantillon.'),
        action('100/100/commun/log-100-reception-fragile-photo-v078', 'Ouverture et examen d’un emballage.',
          '**Ouvrez et comptez.** Utilisez les protections et l’outil prévus. Vérifiez l’article, la quantité, l’état et le lot. Selon le produit, vérifiez aussi la date, la température ou le fonctionnement.'),
        action(damage, 'Photographie d’un dommage relevé sur un colis.',
          '**Notez chaque différence.** Indiquez la date, la référence et le lot. Décrivez le défaut et la quantité touchée. Joignez les photos ou les documents au constat. Corrigez le bulletin selon la procédure.'),
        action('300/309/commun/log-309-quarantaine-photo-v003', 'Unités non conformes placées dans une zone de quarantaine.',
          '**Isolez les articles non conformes.** Identifiez les articles et placez-les dans la zone de blocage. Indiquez leur état dans le système. Prévenez le responsable. Libérez seulement les quantités acceptées.'),
      ],
      knowledge: ['Un lot est un groupe de produits qui portent le même numéro de lot.', 'Un article non conforme ne respecte pas la commande ou un critère de qualité.'],
      observed: ['Vous comparez les quantités et la qualité aux documents.', 'Vous isolez les articles à vérifier. Vous gardez la preuve du problème.'],
      example: 'Le carton doit contenir 12 verres. Vous en trouvez 11. Vous notez le manque sur le bulletin.',
      references: 'c2.7, c2.10, c2.11, c2.13, g1.6 et g1.7.',
    },
    {
      id: 'preparation-entreposage',
      title: 'Préparation à l’entreposage',
      summary: 'Préparez les marchandises pour l’entreposage.',
      steps: [['Tri', 'Charge stable', 'Place adaptée', 'Transfert']],
      actions: [
        action(receive, 'Regroupement des unités contrôlées avant leur transfert.',
          '**Triez les marchandises acceptées.** Séparez-les selon leur destination, leur état et les conditions de conservation. Gardez les références, les lots et les dates visibles. Laissez les articles bloqués dans leur zone.'),
        action('600/602/commun/log-602-empilage-croise-photo-v089', 'Répartition des colis sur un support de charge.',
          '**Préparez une charge stable.** Vérifiez le support, le poids et les dimensions. Répartissez le poids. Calez la charge ou posez le film prévu. Laissez l’étiquette visible.'),
        action(shelves, 'Emplacements et rayonnages à contrôler avant le transfert.',
          '**Vérifiez la place de stockage.** Contrôlez la destination, le mode de stockage et le poids permis. Suivez l’ordre prévu selon l’arrivée ou la date limite. Séparez les produits qui ne peuvent pas rester ensemble.'),
        action(stock, 'Déplacement d’une palette vers la zone de transfert.',
          '**Déplacez la marchandise.** Utilisez un engin autorisé. Gardez les passages libres. Indiquez au collègue la destination, les marchandises prêtes et les problèmes éventuels.'),
      ],
      knowledge: ['Une charge stable ne glisse pas et ne bascule pas.', 'La date limite ou la date d’entrée peut fixer l’ordre de sortie.'],
      observed: ['Vous choisissez un support adapté. Le lot reste visible.', 'Vous respectez la place prévue, les limites de poids et les règles de conservation.'],
      example: 'Un carton doit rester au froid. Vous le transférez dans la zone froide prévue.',
      references: 'c3.1 à c3.4, c4.1 et c4.2, c5.4, g1.4, g1.5, g1.8 et g2.3.',
    },
    {
      id: 'etiquetage-enregistrement',
      title: 'Étiquetage et enregistrement',
      summary: 'Étiquetez et enregistrez les marchandises.',
      steps: [['Données', 'Étiquette', 'Lecture du code', 'Enregistrement']],
      actions: [
        action(label, 'Repères d’une étiquette logistique lisible.',
          '**Préparez l’étiquette.** Vérifiez la référence, le lot, les dates et l’unité. Contrôlez le numéro qui identifie le colis ou la palette avant d’imprimer.'),
        action(scan, 'Lecture du code-barres d’un colis.',
          '**Collez l’étiquette au bon endroit.** Choisissez une face visible. Évitez deux codes qui se contredisent. Scannez le code. Comparez le résultat à l’écran avec l’article.'),
        action(digitalStock, 'Saisie dans le système de gestion des stocks.',
          '**Enregistrez l’entrée.** Notez la quantité acceptée, l’unité, le lot, son état et la place prévue. Reliez l’entrée au bulletin. Pour un nouvel article, faites valider la fiche selon vos droits.'),
        action(deliveryNote, 'Rapprochement entre l’entrée et le justificatif de livraison.',
          '**Relisez les données.** Comparez les quantités acceptées, refusées et bloquées avec les documents et la marchandise. Signalez toute correction et gardez une trace.'),
      ],
      knowledge: ['Le numéro de l’article identifie le produit. Le numéro du lot indique son groupe de fabrication.', 'Le stock disponible comprend seulement les articles que vous pouvez utiliser.'],
      observed: ['Vous scannez la bonne étiquette. Le code est lisible.', 'Les quantités et la place à l’écran correspondent à la réalité.'],
      example: 'Vous recevez 15 colis. 2 sont bloqués. Vous enregistrez séparément les 13 colis acceptés.',
      references: 'b5.2 et b5.3, c2.8, c2.9, c2.13, g1.2 et g1.3.',
    },
  ],
  II: [
    {
      id: 'entreposage-gestion-stock',
      title: 'Entreposage et gestion du stock',
      summary: 'Entreposez les marchandises et gérez le stock.',
      steps: [['Place autorisée', 'Rangement', 'Confirmation', 'Surveillance']],
      actions: [
        action(shelves, 'Contrôle des emplacements et des capacités du rayonnage.',
          '**Choisissez une place adaptée.** Vérifiez le poids, les dimensions, la fréquence de sortie et la conservation. Contrôlez les limites de la case et de toute la travée. Signalez un rayonnage abîmé.'),
        action(stock, 'Mise en stock d’une unité de charge.',
          '**Rangez la marchandise.** Utilisez le matériel prévu. Vérifiez sa capacité et la place libre. Posez la charge de façon stable. Séparez les produits incompatibles.'),
        action(scan, 'Vérification de l’identifiant d’une unité avant validation.',
          '**Confirmez la place réelle.** Vérifiez le numéro du lot et l’adresse de la place. Enregistrez les deux dans le système. Le numéro du lot doit rester visible.'),
        action('400/405/commun/log-405-goupille-rayonnage-photo-v012', 'Exemple d’élément de sécurité à observer sur un rayonnage.',
          '**Surveillez le stock.** Vérifiez les dates, l’état des produits et le rangement. En cas de dégât sur un rayonnage, sécurisez la zone et prévenez le responsable. Attendez son accord pour reprendre.'),
      ],
      knowledge: ['Une alvéole est une place dans le rayonnage. Une travée regroupe plusieurs places entre deux montants.', 'Une place peut être fixe ou choisie par le système à chaque entrée.'],
      observed: ['Vous expliquez votre choix. Vous respectez les limites de poids et les voies de circulation.', 'Vous enregistrez la place réelle de la marchandise.'],
      example: 'La limite de la case est de 600 kg. La palette pèse 620 kg. Vous cherchez une autre place autorisée.',
      references: 'a2.5, c4.1 à c4.5, c5.4, g2.3 à g2.9, g2.11 et g2.12.',
    },
    {
      id: 'controle-stocks-inventaire',
      title: 'Contrôle des stocks et inventaire',
      summary: 'Contrôlez les stocks et réalisez l’inventaire.',
      steps: [['Stock compté', 'Stock à l’écran', 'Écart à vérifier']],
      actions: [
        action(shelves, 'Repérage des emplacements concernés par l’inventaire.',
          '**Préparez l’inventaire.** Repérez la zone, les articles et l’unité de comptage. Vérifiez les règles pour les entrées et les sorties pendant le comptage.'),
        action(inventory, 'Comptage physique et lecture des références dans le rayonnage.',
          '**Comptez les articles sur place.** Notez la référence, la place et le lot. Comptez en cartons ou en pièces selon la consigne. Notez à part les marchandises en transit ou bloquées.'),
        action(inventoryGap, 'Écart entre le stock théorique et le stock physique.',
          '**Comparez avec le stock à l’écran.** En cas de différence, comptez à nouveau. Vérifiez le nombre de pièces par carton. Contrôlez les places voisines et les dernières entrées et sorties.'),
        action(digitalStock, 'Saisie du résultat et traitement d’un écart d’inventaire.',
          '**Expliquez la différence.** Notez les contrôles et le résultat. Envoyez la correction à la personne autorisée. Modifiez le stock seulement si vous en avez le droit.'),
      ],
      knowledge: ['Le stock physique est ce que vous comptez. Le stock théorique est la quantité affichée.', 'Un inventaire peut se faire à date fixe ou par zones à des dates différentes.'],
      observed: ['Vous comptez chaque article une seule fois dans la zone prévue.', 'Vous vérifiez les différences. Vous remettez un relevé complet.'],
      example: 'L’écran indique 48 pièces. Vous en comptez 42. Il manque 6 pièces.',
      references: 'b5.2 et b5.3, c6.1 à c6.4, g3.1 à g3.3.',
    },
    {
      id: 'donnees-ruptures',
      title: 'Données de base et ruptures de stock',
      summary: 'Gérez les données de base et traitez les ruptures de stock.',
      steps: [['Quantité disponible', 'Besoin', 'Délai', 'Décision']],
      actions: [
        action(digitalStock, 'Vérification des fiches articles et des données de stock.',
          '**Lisez la fiche de l’article.** Vérifiez le numéro, l’unité, le contenu d’un carton et les places. Repérez le seuil d’alerte. C’est la quantité qui déclenche un avertissement. Faites valider les corrections.'),
        action(inventory, 'Vérification de la quantité disponible à l’emplacement.',
          '**Vérifiez le manque.** Comparez le stock réel et le stock à l’écran. Cherchez les pièces réservées ou bloquées. Vérifiez les derniers mouvements et les livraisons annoncées.'),
        action(inventoryGap, 'Analyse des quantités manquantes avant décision.',
          '**Calculez le besoin.** Regardez la consommation, les commandes en cours, la réserve de sécurité et le délai. Selon la consigne, cherchez un stock dans un autre dépôt ou préparez une commande.'),
        action(scan, 'Validation de l’information et suivi du besoin dans le système.',
          '**Signalez la rupture de stock.** Prévenez les services concernés. Indiquez la quantité qui manque. Commandez seulement si vous y êtes autorisé. Notez la décision et vérifiez quand les articles sont à nouveau disponibles.'),
      ],
      knowledge: ['Une pièce réservée est présente mais déjà prévue pour une commande.', 'Le seuil de commande indique quand il faut commander à nouveau.'],
      observed: ['Vous vérifiez la quantité disponible et le délai de livraison.', 'Vous indiquez ce qui manque et gardez une trace de la décision.'],
      example: 'Il y a 12 pièces. 10 sont réservées. Vous pouvez en utiliser 2 pour une autre commande.',
      references: 'g1.2, c7.1 à c7.3, g3.1 et g3.2, g4.1 à g4.4, g4.7 à g4.9.',
    },
  ],
  III: [
    {
      id: 'planification-preparation-groupee',
      title: 'Planification et préparation groupée',
      summary: 'Planifiez les commandes et préparez-les par groupes.',
      steps: [['Commandes', 'Trajet', 'Prélèvements', 'Contrôle par client']],
      actions: [
        action(digitalStock, 'Consultation des commandes dans le système.',
          '**Lisez les commandes.** Repérez les urgences, les destinations et les quantités. Vérifiez les règles des produits. Regroupez les articles compatibles et prévoyez votre trajet dans les allées.'),
        action(orderPicking, 'Préparation groupée avec des bacs séparés sur un chariot.',
          '**Préparez un bac par commande.** Vous pouvez aussi réserver une place par commande sur le chariot. Identifiez chaque place. Vérifiez l’état et la capacité du chariot. Préparez le lecteur ou la liste.'),
        action('600/611/commun/log-611-prelevement-zone-photo-v014', 'Prélèvement d’articles dans une zone de préparation.',
          '**Prélevez les bons articles.** Vérifiez la place, le numéro et la quantité. Respectez le lot demandé ou l’ordre de sortie. Confirmez la prise et placez les articles dans le bon bac.'),
        action(orderCheck, 'Contrôle du contenu avant la remise au poste suivant.',
          '**Contrôlez chaque commande.** Comparez le contenu du bac avec chaque ligne de la commande. Signalez les manques. Faites corriger les erreurs. Identifiez les commandes avant de les envoyer à l’emballage.'),
      ],
      knowledge: ['Le commissionnement est la préparation des commandes.', 'FIFO donne la priorité à la première arrivée. FEFO donne la priorité à la date limite la plus proche.'],
      observed: ['Vous réduisez les trajets et séparez les commandes.', 'Vous vérifiez chaque numéro et chaque quantité avant de valider.'],
      example: 'Vous prenez 7 articles en un trajet. Vous en mettez 4 dans le bac A et 3 dans le bac B.',
      references: 'a1.2, a2.3, d1.1 et d1.2, h1.1 à h1.8, h3.1, h3.2 et h3.11.',
    },
    {
      id: 'emballage-expedition-etiquetage',
      title: 'Emballage, expédition et étiquetage',
      summary: 'Emballez les marchandises, préparez-les pour l’expédition et étiquetez-les.',
      steps: [['Contenu', 'Protection', 'Pesée', 'Étiquette']],
      actions: [
        action(orderCheck, 'Vérification du contenu et des quantités avant fermeture.',
          '**Vérifiez la commande.** Comparez les articles, les quantités et le destinataire avec la commande. Vérifiez les règles du transport. Mettez à part tout article incorrect avant d’emballer.'),
        action(packing, 'Préparation de l’emballage et du calage.',
          '**Protégez les articles.** Choisissez un emballage selon le poids, la taille et la fragilité. Calez les articles et fermez le colis. Donnez un numéro à chaque colis du même envoi.'),
        action('300/308/commun/log-308-pesee-photo-v002', 'Contrôle du poids d’un colis préparé.',
          '**Pesez le colis fermé.** Mesurez-le si le service le demande. Vérifiez la fermeture et la stabilité. Enregistrez les valeurs. Préparez les documents de transport.'),
        action(label, 'Étiquette à rapprocher des données d’expédition.',
          '**Étiquetez chaque colis.** Vérifiez l’adresse, le service choisi, le numéro et les symboles. Scannez le code pour le vérifier. Déposez le colis dans la zone du bon départ.'),
      ],
      knowledge: ['Le poids brut comprend le produit et son emballage.', 'Le calage empêche le produit de bouger. Utilisez juste assez de matière pour le protéger.'],
      observed: ['Vous protégez le produit et indiquez la bonne adresse.', 'Le poids, les documents, l’étiquette et la zone de départ sont corrects.'],
      example: 'Le produit pèse 3 kg. Le carton et le calage pèsent 0,5 kg. Le poids brut est de 3,5 kg.',
      references: 'd1.3 à d1.7, d2.1 à d2.3, h2.1 et h2.2.',
    },
    {
      id: 'demandes-commandes-clients',
      title: 'Demandes et commandes des clients',
      summary: 'Prenez en charge les demandes des clients et documentez les commandes.',
      steps: [['Demande', 'Vérification', 'Réponse', 'Suivi']],
      actions: [
        action(customer, 'Accueil du client et clarification de la demande.',
          '**Écoutez le client.** Saluez-le. Demandez la référence, la quantité et ce qu’il souhaite. Répétez sa demande avec vos mots. Demandez si vous avez bien compris.'),
        action(deliveryNote, 'Recherche des références dans les documents de livraison.',
          '**Vérifiez les faits.** Retrouvez la commande et les preuves utiles. Comparez les données de préparation, d’emballage et de livraison. Protégez les informations du client.'),
        action('100/103/commun/log-103-client-photo-v004', 'Échange avec le client sur la solution à proposer.',
          '**Proposez une solution possible.** Selon vos droits et l’accord prévu, proposez un envoi complémentaire, un échange ou un retour. Si une autre personne doit décider, envoyez-lui les faits vérifiés.'),
        action(digitalStock, 'Mise à jour du dossier et suivi de la réponse.',
          '**Notez la suite donnée.** Inscrivez la demande, les contrôles, la décision et le nom de la personne qui suit le dossier. Annoncez la prochaine étape au client. Notez la fin du traitement après accord.'),
      ],
      knowledge: ['Reformuler veut dire répéter la demande avec vos mots.', 'Gardez les informations du client privées. Respectez vos droits de décision.'],
      observed: ['Vous vérifiez la demande. Vous répondez ou contactez le bon service.', 'Votre collègue peut reprendre le dossier grâce à vos notes.'],
      example: 'Le client signale un manque. Vous demandez le numéro de commande et le nombre de pièces reçues.',
      references: 'b1.1 à b1.5, b5.2 et b5.3, d2.3 et d2.4, d6.2 et d6.3.',
    },
  ],
  IV: [
    {
      id: 'controle-expedition-palettes',
      title: 'Contrôle et expédition des palettes',
      summary: 'Contrôlez et expédiez les palettes.',
      steps: [['Palettes contrôlées', 'Départ enregistré', 'Remise au transporteur']],
      actions: [
        action(deliveryNote, 'Rapprochement de l’unité d’expédition et du bulletin.',
          '**Comparez la palette aux documents.** Lisez l’ordre de transport et les documents de départ. Vérifiez le destinataire, la référence, le nombre d’articles et le numéro de la palette. Examinez son état.'),
        action('600/602/commun/log-602-empilage-croise-photo-v089', 'Vérification de la disposition des colis sur une palette.',
          '**Vérifiez la stabilité.** Contrôlez le support, le poids et sa répartition. Vérifiez le film, les protections et les marques. Faites corriger tout défaut avant le départ.'),
        action(scan, 'Lecture de l’étiquette d’une unité à expédier.',
          '**Scannez la palette après le contrôle.** Regroupez les palettes par destination ou par départ. Préparez les documents. Vérifiez que chaque numéro correspond à une palette présente.'),
        action('300/303/commun/log-303-quai-photo-v002', 'Zone de départ où les unités sont remises au transporteur.',
          '**Remettez les palettes et les documents.** Confirmez les quantités et l’état avec le transporteur. Notez les réserves en cas de problème. Gardez la preuve de remise prévue.'),
      ],
      knowledge: ['Une unité d’expédition peut être un colis ou une palette.', 'La preuve de remise indique qui a pris la marchandise et quand.'],
      observed: ['Vous vérifiez la stabilité et le départ prévu.', 'Les quantités scannées et les documents correspondent aux palettes remises.'],
      example: 'Le transporteur attend 5 palettes. Vous en comptez 4. Vous cherchez la cinquième avant de signer.',
      references: 'd1.4 à d1.7, d2.1 à d2.4, d3.3 à d3.5, d5.4 et h2.1.',
    },
    {
      id: 'arrimage-chargement',
      title: 'Arrimage et sécurisation du chargement',
      summary: 'Arrimez et sécurisez le chargement.',
      steps: [['Zone sécurisée', 'Répartition', 'Arrimage', 'Contrôle final']],
      actions: [
        action(dock, 'Contrôle de la zone de chargement.',
          '**Sécurisez la zone et le camion.** Suivez la procédure du quai. Vérifiez le plancher, les points de fixation et les protections. Assurez-vous que personne ne se trouve dans la zone de manœuvre.'),
        action('pq/rechargement', 'Mise en place d’une unité de charge dans un véhicule.',
          '**Répartissez les charges.** Suivez le plan de chargement. Vérifiez les destinations et l’ordre de déchargement. Respectez les limites de poids. Gardez les charges stables et séparez les produits incompatibles.'),
        action(straps, 'Sangles de maintien appliquées aux unités de charge.',
          '**Fixez les charges.** C’est l’arrimage. Suivez le plan prévu. Contrôlez les sangles, les points de fixation, les cales et les protections des angles. Écartez tout matériel abîmé.'),
        action('600/617/commun/log-617-controle-depart-schema-v144', 'Repères pour le dernier contrôle avant départ.',
          '**Contrôlez avant le départ.** Avec la personne responsable, vérifiez que les charges tiennent et que le camion est fermé. Signalez et faites corriger tout défaut. Attendez que toutes les conditions de départ soient remplies.'),
      ],
      knowledge: ['Le film maintient les cartons sur la palette. L’arrimage maintient la charge dans le camion.', 'Le plan indique la place des charges et les moyens de fixation à utiliser.'],
      observed: ['Vous suivez le plan. Vous utilisez du matériel adapté et en bon état.', 'Vous vérifiez la tenue de la charge et la sécurité avant le départ.'],
      example: 'Une sangle est coupée. Vous la retirez du service et prenez une sangle adaptée en bon état.',
      references: 'd3.3 à d3.5, d4.1 à d4.4, h2.3 à h2.5.',
    },
    {
      id: 'elimination-marchandises',
      title: 'Élimination correcte des marchandises',
      summary: 'Éliminez les marchandises selon les consignes de tri.',
      steps: [['Accord', 'Tri', 'Récipient adapté', 'Preuve de remise']],
      actions: [
        action(damage, 'Constat du dommage avant la décision sur la marchandise.',
          '**Vérifiez si le produit doit être éliminé.** Identifiez le produit et le motif. Bloquez le produit. Vérifiez si un retour, une nouvelle utilisation ou un recyclage est possible. Demandez l’autorisation avant de l’éliminer.'),
        action(waste, 'Séparation d’un emballage dans le contenant prévu.',
          '**Triez les matières.** Séparez les supports, les produits dangereux et les déchets spéciaux. Suivez les règles du site. En cas de doute, demandez conseil avant de toucher au produit.'),
        action('100/107/commun/log-107-stockage-dechets-speciaux-photo-v078', 'Zone dédiée au stockage temporaire de déchets spéciaux.',
          '**Utilisez le bon récipient.** Portez les protections prévues. Lisez l’étiquette du récipient. Ne mélangez pas les produits incompatibles. Respectez les règles de stockage et laissez les passages libres.'),
        action(digitalStock, 'Enregistrement de la sortie et de son justificatif.',
          '**Gardez une preuve.** Notez la quantité, le motif, la destination et l’accord reçu. Gardez le justificatif de remise. Mettez le stock à jour selon vos droits. Nettoyez le poste et informez le responsable.'),
      ],
      knowledge: ['Le réemploi permet de réutiliser un objet. Le recyclage récupère sa matière.', 'Les déchets spéciaux suivent des règles de tri et de transport précises.'],
      observed: ['Vous vérifiez le produit et l’autorisation avant sa sortie.', 'Vous utilisez le bon récipient et gardez la preuve de remise.'],
      example: 'Une pile usagée va dans le bac prévu pour les piles. Elle reste séparée des cartons.',
      references: 'b4.1 à b4.4, b4.6 et b4.7, b5.2 et b5.3, c5.5 et c5.6.',
    },
  ],
}

export function workTaskDocuments(tasks: readonly WorkTask[]): WorksheetDocument[] {
  return tasks.flatMap(({ title, actions, steps, knowledge, observed, example, references }) =>
    Array.from({ length: Math.ceil(actions.length / 4) }, (_, page) => {
      const lastPage = (page + 1) * 4 >= actions.length
      return {
        kind: 'written',
        title: page === 0 ? title : `${title} (suite)`,
        pqSteps: steps[page],
        actionOffset: page * 4,
        actions: actions.slice(page * 4, (page + 1) * 4),
        ...(lastPage && { pqReview: { knowledge, observed, example } }),
        text: `Plan de formation Logisticienne / Logisticien CFC, section 4 · ${references}`,
      }
    }),
  )
}

export const workInterviewTask: WorkTask = {
  id: 'entretien',
  title: 'Entretien professionnel',
  summary: 'Participez à l’entretien professionnel.',
  steps: [['Travail réalisé', 'Contrôle', 'Amélioration']],
  actions: [
    action('pq/entretien', 'Le candidat commente son travail devant les deux experts.',
      '**Présentez votre travail.** Nommez votre sujet. Décrivez une action que vous venez de faire. Dites ce que vous avez contrôlé et pourquoi.'),
    action('pq/signature', 'Exemple de trace écrite à expliquer pendant l’entretien.',
      '**Montrez une preuve.** Par exemple, prenez le bulletin de livraison. Expliquez la différence que vous avez trouvée. Dites ce que vous avez corrigé ou signalé. Donnez le résultat.'),
    action(orderCheck, 'Contrôle du résultat avant transmission au poste suivant.',
      '**Proposez une amélioration.** Avec plus de temps, que feriez-vous autrement ? Donnez un exemple. Expliquez ce qui changerait pour la sécurité, la qualité ou le travail de votre collègue.'),
  ],
  knowledge: ['Utilisez les mots du métier. Montrez une preuve de votre contrôle.', 'Expliquez ce que vous feriez autrement et pourquoi.'],
  observed: ['Vous décrivez une action que vous avez faite.', 'Vous expliquez votre choix et proposez une amélioration précise.'],
  example: 'J’ai vérifié les numéros avant de signer. La prochaine fois, je préparerai la liste avant l’arrivée du camion.',
  references: 'b2.1 à b2.5, b3.5 et b3.6, b5.2 et b5.3. Voir aussi Entretien → Guide de l’expert.',
}
