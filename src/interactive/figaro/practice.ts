import { createRng, shuffle } from '../../math/rng'
import { hash } from '../domain/seeds'
import type { Question } from './catalog'

type Step = [prompt: string, solution: string, first: string, second: string, hint: string, reason: string]
type Scenario = [context: string, ...steps: Step[]]

// Original training cases. The guided workshop keeps its own documents,
// review and criteria. A decision quiz never certifies a physical operation.
const cases: Record<string, Scenario> = {
  'dechargement-controle-global': [
    'Le chauffeur livre 10 palettes au quai 2. Le chef de quai te demande le contrôle global et le décompte des supports à échanger.',
    ['Le camion est à quai. Que dois-tu vérifier avant le premier mouvement ?', 'La sécurisation du camion et du quai selon la procédure', 'La date de sortie des produits', 'Le nombre de pièces dans chaque boîte',
      'Pense au risque de départ du véhicule.', 'Le quai et le véhicule doivent être sécurisés avant le déchargement.'],
    ['Les palettes sont déchargées. Quel relevé correspond au contrôle global ?', 'Nombre de palettes et dommages visibles', 'Détail des articles dans chaque sachet', 'Date de la dernière commande du fournisseur',
      'Tu observes les unités de transport.', 'Le contrôle global porte sur les supports, les quantités visibles et leur état.'],
    ['Deux palettes ne répondent pas aux critères d’échange. Que notes-tu sur le bon ?', '8 échangeables et 2 refusées avec les motifs', '10 échangeables, car les marchandises sont arrivées', '8 reçues au total',
      'Distingue réception et échange.', 'Les dix supports ont été reçus. Le décompte d’échange précise le sort des deux supports refusés.'],
  ],
  'controle-detaille': [
    'Tu ouvres un carton de verres pour la commande V41. Le bulletin indique 12 verres de la référence E8, lot 34.',
    ['Sur l’étiquette, que compares-tu d’abord au bulletin ?', 'La référence E8 et le lot 34', 'Uniquement la couleur du carton', 'Le coût du transport',
      'Deux numéros identifient le produit et sa fabrication.', 'La référence identifie le produit et le lot permet de retrouver sa fabrication.'],
    ['Tu comptes 11 verres intacts et retrouves un intercalaire vide. Que fais-tu ?', 'Recompter les verres et contrôler le fond du carton', 'Valider 12 verres sur la foi du bulletin', 'Prélever un verre dans le stock pour compléter',
      'Confirme le constat avant toute saisie.', 'Un second contrôle écarte une erreur de comptage ou une pièce cachée.'],
    ['Le manque est confirmé. Quelle réserve rédiges-tu ?', 'V41, E8, lot 34, 11 reçus sur 12, 1 manquant', 'V41, casse de 1 verre', 'Livraison conforme',
      'Décris uniquement les faits observés.', 'Le bulletin signale un manque précis. Aucun verre cassé n’a été trouvé.'],
  ],
  'preparation-entreposage': [
    'Des cartons de produits frais arrivent à la réception. Ils portent la mention « +2 à +5 °C ». La zone F est à +4 °C, le quai est à +12 °C.',
    ['Où prépares-tu les cartons sans rompre la chaîne du froid ?', 'Dans la zone F autorisée pour ces produits', 'Au quai jusqu’à la fin du service', 'Dans la réserve sèche à température ambiante',
      'Compare les températures à la plage indiquée.', 'La zone F respecte la température prescrite pendant la préparation.'],
    ['Un carton dépasse du support et bascule. Quelle action choisis-tu ?', 'Refaire le chargement pour obtenir un ensemble stable', 'Empiler une seconde charge sur le carton', 'Laisser le carton dépasser en mettant une étiquette',
      'La charge doit rester en place pendant le transfert.', 'Il faut remettre la charge en sécurité avant de la déplacer.'],
    ['Deux lots identiques expirent les 12 et 15 avril. Le site applique FEFO. Lequel doit sortir en premier ?', 'Le lot du 12 avril', 'Le lot du 15 avril', 'Celui reçu en dernier, indépendamment de la date',
      'Cherche la date limite la plus proche.', 'Avec FEFO, le produit dont la date limite arrive en premier sort en premier.'],
  ],
  'etiquetage-enregistrement': [
    'Le bon d’entrée porte sur 15 colis de l’article R7, lot 215. Le service qualité bloque deux colis.',
    ['Quelles données imprimes-tu pour assurer la traçabilité ?', 'Article R7 et lot 215', 'Numéro du quai et prénom du chauffeur', 'Nombre de colis uniquement',
      'Le service qualité doit retrouver la fabrication.', 'L’identifiant de l’article et son lot relient les colis à leur origine.'],
    ['Comment distingues-tu les deux colis en attente ?', 'Les identifier et les séparer dans la zone de blocage', 'Recouvrir leur étiquette de lot', 'Les mélanger aux colis acceptés',
      'Empêche une préparation par erreur.', 'Le statut et la séparation physique évitent une sortie accidentelle.'],
    ['Quel enregistrement termines-tu dans le système ?', '13 disponibles et 2 bloqués', '15 disponibles', '13 disponibles et aucune trace des deux autres',
      'La quantité physique reçue doit rester complète.', 'Les 15 colis restent suivis. Seuls les 13 acceptés sont disponibles.'],
  ],
  'entreposage-gestion-stock': [
    'Le système propose la case B12 pour une palette de 620 kg. B12 est limitée à 600 kg. B13 est libre et autorisée jusqu’à 800 kg pour cet article.',
    ['Que fais-tu de la proposition B12 ?', 'Refuser cette place et demander une autre attribution', 'Accepter le dépassement de 20 kg', 'Retirer le panneau de charge',
      'La valeur affichée est une limite.', 'Les 620 kg dépassent la charge admise pour B12.'],
    ['Le responsable valide B13. Que contrôles-tu avant le dépôt ?', 'L’adresse, la place libre, la charge admise et l’état du rayonnage', 'Le délai de paiement du fournisseur', 'Uniquement la couleur des montants',
      'Vérifie la place réelle proposée à la suite du refus.', 'Une place validée dans le système doit aussi être sûre et disponible sur le terrain.'],
    ['La palette se trouve maintenant en B13. Que confirmes-tu ?', 'Le déplacement vers B13 avec l’identifiant de la palette', 'Le rangement en B12 comme prévu au départ', 'Une nouvelle réception de 620 kg',
      'Le système doit permettre de retrouver la palette.', 'La confirmation enregistre l’emplacement réellement occupé sans doubler le stock.'],
  ],
  'controle-stocks-inventaire': [
    'Tu fais l’inventaire de l’article M6 en case C04. Le stock théorique indique 48 pièces. Les mouvements de la zone sont suspendus.',
    ['Que vérifies-tu avant de compter ?', 'La case C04, la référence M6 et l’unité de comptage', 'Le prix moyen de vente', 'Le nombre de personnes de l’équipe',
      'Une erreur de case fausse le relevé.', 'Le rapprochement porte sur le même article au même endroit et dans la même unité.'],
    ['Tu trouves 4 boîtes de 10 pièces et 2 pièces en vrac. Quel relevé saisis-tu ?', '42 pièces physiques', '6 pièces physiques', '48 pièces physiques',
      'Convertis les boîtes en pièces.', 'Quatre fois dix plus deux donnent 42 pièces effectivement comptées.'],
    ['Le second comptage confirme 42 pièces. Quelle suite donnes-tu ?', 'Signaler un écart de −6 pièces pour contrôle', 'Ajouter 6 pièces au relevé pour égaler l’écran', 'Déclarer un excédent de 6 pièces',
      'Soustrais le stock théorique du stock physique.', '42 moins 48 donnent −6. La correction de stock suit la procédure de validation.'],
  ],
  'donnees-ruptures': [
    'Une commande exige 18 unités de la référence K2 pour ce soir. L’écran affiche 24 unités physiques, dont 10 réservées à une autre commande. Un arrivage est annoncé demain.',
    ['Quelle quantité peux-tu affecter à la nouvelle commande ?', '14 unités', '24 unités', '10 unités',
      'Les réservations existantes restent affectées.', 'Il reste 24 moins 10, soit 14 unités disponibles.'],
    ['Quelle vérification fais-tu avant d’annoncer une rupture ?', 'Contrôler les réservations, les autres emplacements et les entrées prévues', 'Passer la commande en statut livré', 'Augmenter la quantité physique à l’écran',
      'Le manque peut venir d’une donnée ou d’un mouvement en attente.', 'Il faut confirmer le disponible réel et la date de réapprovisionnement.'],
    ['Aucun autre stock n’est libre. Quelle information transmets-tu au service client ?', '14 unités disponibles, 4 manquantes, arrivée prévue demain à confirmer', '18 unités expédiées ce soir', 'Aucune unité disponible cette semaine',
      'Indique l’écart et distingue la prévision de la livraison.', 'Il manque 4 unités. Le service client peut convenir d’un envoi partiel ou d’un report.'],
  ],
  'planification-preparation-groupee': [
    'Les commandes A et B suivent la même allée. A demande 4 unités de P3 et B en demande 3. Tu disposes d’un chariot à deux bacs.',
    ['Comment prépares-tu le chariot ?', 'Identifier un bac A et un bac B avant le départ', 'Laisser les deux bacs sans repère', 'Utiliser uniquement un bac pour mélanger les commandes',
      'Chaque livraison doit rester identifiable.', 'Le marquage des bacs empêche les inversions pendant le parcours commun.'],
    ['À l’adresse de P3, combien d’unités prélèves-tu au total ?', '7 unités après contrôle de la référence', '4 unités, la plus grande commande', '12 unités, le produit des deux quantités',
      'Le passage est commun aux deux commandes.', 'Le prélèvement groupé réunit quatre unités pour A et trois pour B.'],
    ['Le contrôle final trouve 3 pièces dans A et 4 dans B. Que fais-tu ?', 'Passer une pièce de B dans A et contrôler les deux bacs', 'Valider car le total est juste', 'Ajouter une pièce à A sans reprendre celle de B',
      'Compare chaque bac à sa propre commande.', 'Un total de sept ne suffit pas. La répartition exigée est A quatre et B trois.'],
  ],
  'emballage-expedition-etiquetage': [
    'Une pièce fragile de 3 kg part chez un client. Le carton et le calage pèsent ensemble 0,5 kg. Une ancienne étiquette de transport reste sur la boîte.',
    ['Quel emballage prépares-tu ?', 'Un carton résistant adapté et un calage qui immobilise la pièce', 'Une enveloppe sans protection', 'Une grande boîte vide autour de la pièce',
      'Pense aux mouvements pendant le transport.', 'Le calage protège la pièce des chocs contre les parois.'],
    ['Quel poids brut contrôles-tu pour l’expédition ?', '3,5 kg', '3 kg', '2,5 kg',
      'Le transporteur reçoit le colis complet.', 'Le poids brut comprend la pièce, le carton et le calage.'],
    ['Avant la remise, comment poses-tu la nouvelle étiquette ?', 'Retirer l’ancienne et placer la nouvelle à plat sur une face lisible', 'Coller la nouvelle sur une arête', 'Conserver les deux codes de destination visibles',
      'Une seule destination doit être lisible au scanner.', 'Une étiquette unique et plane réduit les erreurs de tri.'],
  ],
  'demandes-commandes-clients': [
    'Une cliente appelle pour signaler une pièce manquante. Tu peux ouvrir une réclamation et transmettre le dossier. Seul le service commercial décide d’un remboursement.',
    ['Comment identifies-tu le dossier ?', 'Vérifier son identité selon la procédure et demander la référence de commande', 'Lire toutes les commandes du jour au téléphone', 'Demander son mot de passe',
      'Recueille seulement les renseignements nécessaires.', 'La référence et la vérification prévue permettent de traiter le bon dossier en protégeant les données.'],
    ['Elle attendait 6 lampes et en a reçu 5. Comment reformules-tu ?', 'Vous avez reçu cinq lampes sur six, il en manque une. C’est bien ça ?', 'Les six lampes sont cassées ?', 'Vous voulez annuler toutes vos commandes ?',
      'Reprends les quantités annoncées et fais confirmer.', 'La reformulation permet de confirmer l’objet de la réclamation.'],
    ['Elle demande un remboursement immédiat. Que peux-tu faire ?', 'Enregistrer le manque, donner la référence du dossier et le transmettre au service commercial', 'Promettre le remboursement avant contrôle', 'Fermer le dossier sans noter l’appel',
      'Relis ton pouvoir de décision.', 'La demande est documentée et confiée au service compétent.'],
  ],
  'controle-expedition-palettes': [
    'Le bordereau du trajet T8 prévoit cinq palettes. Quatre sont devant le quai. Le transporteur attend ta confirmation.',
    ['Quel est ton premier contrôle ?', 'Comparer les identifiants des quatre palettes au bordereau', 'Signer immédiatement pour cinq palettes', 'Ajouter une palette quelconque pour arriver à cinq',
      'Le nombre seul ne confirme pas la destination.', 'Les identifiants permettent de retrouver précisément la palette absente.'],
    ['La cinquième palette est restée en zone de préparation. Que demandes-tu ?', 'La faire acheminer après validation et contrôler son état et son étiquette', 'Remplacer son étiquette par celle d’un autre client', 'L’annoncer chargée avant son arrivée',
      'La palette doit être physiquement prête à partir.', 'La validation de l’unité manquante précède le chargement.'],
    ['Les cinq unités sont remises au transporteur. Quelle preuve conserves-tu ?', 'Le document de remise validé avec quantité, date et transporteur', 'Une liste de prix', 'Une fiche de stock sans indication de remise',
      'Il faut pouvoir établir qui a pris la marchandise et quand.', 'La preuve de remise permet de retracer le transfert des cinq unités.'],
  ],
  'arrimage-chargement': [
    'Le plan de chargement précise la position et les dispositifs d’arrimage de trois palettes. Tu fais le contrôle avec la personne habilitée.',
    ['Sur quelle base répartir les palettes ?', 'Le plan validé, les masses et les charges admises', 'L’ordre alphabétique des fournisseurs', 'La couleur du film',
      'Pense à la stabilité du véhicule.', 'Une répartition conforme au plan respecte les limites de charge prévues.'],
    ['Une sangle prévue présente une coupure. Quelle décision prends-tu ?', 'L’écarter du service, signaler le défaut et prendre une sangle conforme', 'Faire un nœud sur la coupure', 'Remplacer la sangle par du ruban adhésif',
      'Un dispositif endommagé ne garantit plus sa résistance.', 'Une sangle coupée doit être retirée du service et remplacée par du matériel adapté.'],
    ['Les cartons sont filmés sur les palettes. Quel contrôle reste à faire avant le départ ?', 'Faire vérifier l’arrimage au véhicule selon le plan', 'Considérer le film comme fixation au camion', 'Retirer les dispositifs de fixation pour faciliter le déchargement',
      'Distingue la stabilité des cartons de la retenue des palettes.', 'Le film unit les cartons à la palette. L’arrimage retient la charge dans le véhicule.'],
  ],
  'elimination-marchandises': [
    'Après le tri d’un retour, il reste des cartons propres, des piles usagées intactes et un récipient sans étiquette. Le site a une filière pour les piles et un responsable des déchets spéciaux.',
    ['Quel tri peux-tu effectuer immédiatement ?', 'Séparer les cartons propres des piles et utiliser les filières prévues', 'Mettre les piles dans les cartons à recycler', 'Jeter tout le retour dans la même benne',
      'Repère les matières déjà identifiées.', 'Le carton propre est recyclable séparément. Les piles suivent leur filière dédiée.'],
    ['Comment traites-tu le récipient inconnu ?', 'Sécuriser la zone et prévenir la personne responsable sans ouvrir le récipient', 'Sentir son contenu pour l’identifier', 'Verser le contenu dans l’évier',
      'Tu ne connais ni la nature ni les risques du contenu.', 'Le responsable applique la procédure du site pour identifier et éliminer le produit.'],
    ['Le prestataire agréé reprend les déchets. Quel document gardes-tu ?', 'La preuve de remise indiquant nature, quantité et date selon la procédure', 'Le catalogue des produits neufs', 'Une étiquette vierge',
      'Le site doit pouvoir retrouver la filière utilisée.', 'La preuve de remise assure la traçabilité du traitement.'],
  ],
}

export function practice(topic: string, id: string, unit: string, seed: number) {
  const key = id.slice(topic.length + 1)
  if (!id.startsWith(topic + '-') || !Object.hasOwn(cases, key)) throw Error('Mission indisponible.')
  const [context, ...steps] = cases[key]
  const rng = createRng(seed ^ hash(id))
  const questions = steps.map(([prompt, answer, a, b, hint, explanation], item): Question => {
    const choices = shuffle(rng, [answer, a, b])
    return { unit, prompt, choices, correct: choices.indexOf(answer), hint, explanation, group: id,
      origin: { id: id + '/' + item, source: { page: 0, block: 0, item, part: 0, exerciseType: id } } }
  })
  return { context, questions }
}
