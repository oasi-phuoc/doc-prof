import type { LogistiqueUnit } from '../approved-banks'

const reviewedPrompts: Readonly<Partial<Record<string, readonly [normal: string, falc: string]>>> = {
  'log-102-maths-source-1': [
    'Sur les 182 500 envois traités par une entreprise, 1,8 % comportent une erreur. Calculez le nombre d’envois concernés.',
    'L’entreprise traite 182 500 envois.\n1,8 % des envois comportent une erreur.\nCombien d’envois comportent une erreur ?',
  ],
  'log-102-maths-source-2': [
    'L’entreprise prévoit 182 500 envois. Elle accepte un taux d’erreurs de 1,6 % au maximum. Calculez le nombre maximal d’envois qui peuvent comporter une erreur.',
    'L’entreprise prévoit 182 500 envois.\nAu maximum, 1,6 % des envois peuvent comporter une erreur.\nCombien d’envois au maximum peuvent comporter une erreur ?',
  ],
  'log-102-maths-source-3': [
    'Vous changez 80 978 dollars de Hong Kong (HKD) au taux de 0,11 CHF pour 1 HKD. Calculez le montant en francs suisses avant les frais de change.',
    'Vous changez 80 978 dollars de Hong Kong (HKD).\n1 HKD vaut 0,11 franc suisse (CHF).\nCombien de francs suisses obtenez-vous avant les frais ?',
  ],
  'log-102-maths-source-4': [
    'Convertissez un trajet de 979 km en miles avec le taux 1 mile = 1,60934 km. Arrondissez la distance au centième.',
    'Le trajet fait 979 km.\nPour le calcul, 1 mile vaut 1,60934 km.\nQuelle est la distance en miles ?\nArrondissez à deux chiffres après la virgule.',
  ],
  'log-102-verification-source-1': [
    'Quel est le rôle de la logistique dans la circulation des marchandises et des données qui les accompagnent ?',
    'Des marchandises circulent avec des informations.\nQuel est le rôle de la logistique pour les marchandises et les informations ?',
  ],
  'log-102-verification-source-2': [
    'Expliquez ce que signifie « intralogistique ». Donnez un exemple sur un site.',
    'Que veut dire « intralogistique » ?\nDonnez un exemple dans une entreprise, sur un seul site.',
  ],
  'log-102-verification-source-3': [
    'La logistique organise la réalisation des opérations. Que coordonne en plus la gestion de la chaîne d’approvisionnement ?',
    'La logistique organise les opérations.\nDans la gestion de la chaîne d’approvisionnement, que faut-il coordonner en plus ?',
  ],
  'log-102-verification-source-4': [
    'Donnez quatre critères utiles pour comparer deux modes de transport.',
    'Vous comparez deux façons de transporter une marchandise.\nDonnez quatre critères pour les comparer.',
  ],
  'log-102-verification-source-5': [
    'Quel mot correspond à chacune des lettres du sigle TTS ?',
    'Vous lisez le sigle TTS.\nÉcrivez le mot de la logistique qui correspond à chaque lettre.',
  ],
  'log-102-verification-origine-1': [
    'Nommez, dans l’ordre, les quatre domaines de la chaîne logistique vus dans le cours.',
    'Le cours présente quatre domaines de la chaîne logistique.\nÉcrivez leurs noms dans l’ordre.',
  ],
  'log-102-verification-origine-2': [
    'Le magasin remet une commande au transporteur. Quelles informations peut-il lui transmettre ? Donnez deux exemples.',
    'Le magasin donne une commande au transporteur.\nDonnez deux informations que le magasin peut transmettre au transporteur.',
  ],
  'log-102-situation-source-1': [
    'Votre équipe doit fournir 40 pièces à la production pour 10 h. Indiquez ce que vous faites avec les pièces et une information à transmettre.',
    'La production a besoin de 40 pièces pour 10 h.\nQuelle action faites-vous avec les pièces ?\nQuelle information transmettez-vous ?',
  ],
  'log-102-situation-source-2': [
    'Un atelier reçoit du carton, fabrique des boîtes, les livre à des magasins et collecte les chutes pour les faire valoriser. Associez chaque opération au domaine logistique correspondant.',
    'Un atelier reçoit du carton.\nIl fabrique des boîtes.\nIl livre les boîtes à des magasins.\nIl collecte les chutes de carton pour les faire valoriser.\nAssociez chacune de ces quatre actions à son domaine logistique.',
  ],
  'log-102-situation-source-3': [
    'La référence d’un lot livré est incorrecte. Proposez une action logistique à faire tout de suite, puis une décision à prendre avec au moins deux partenaires de la chaîne.',
    'Vous recevez un lot avec une mauvaise référence.\nQuelle action logistique faites-vous tout de suite ?\nQuelle décision prenez-vous avec au moins deux partenaires de la chaîne ?',
  ],
  'log-102-situation-source-4': [
    'Deux partenaires signalent une rupture de stock chez le même client. Ils prennent une décision commune sur la commande, la livraison et la facturation. Expliquez pourquoi cette décision fait partie de la gestion de la chaîne d’approvisionnement (SCM).',
    'Un client n’a plus de stock. Deux partenaires le signalent.\nIls décident ensemble quoi faire pour la commande, la livraison et la facturation.\nPourquoi cette décision fait-elle partie de la gestion de la chaîne d’approvisionnement (SCM) ?',
  ],
  'log-102-situation-source-5': [
    'Un produit vendu en Suisse est fabriqué avec des pièces qui viennent de deux pays. Donnez un avantage, un risque logistique et une mesure pour réduire ce risque.',
    'Les pièces viennent de deux pays.\nOn utilise ces pièces pour fabriquer un produit vendu en Suisse.\nDonnez un avantage de cette organisation.\nDonnez un risque logistique. Que pouvez-vous faire face à ce risque ?',
  ],
  'log-102-situation-origine-1': [
    'Le bon de remise au transporteur indique 20 cartons. Vous en comptez 19. Quels contrôles faites-vous avant de valider la remise ?',
    'Vous remettez les cartons au transporteur.\nLe bon indique 20 cartons. Vous en comptez 19.\nQue vérifiez-vous avant de valider la remise ?',
  ],
  'log-102-maths-v003-01': [
    'Le magasin a 110 unités disponibles. L’atelier utilise 55 unités par jour. Pour combien de jours le stock disponible suffit-il ?',
    'L’atelier utilise 55 unités chaque jour.\nLe magasin a 110 unités disponibles.\nPour combien de jours ces unités suffisent-elles ?',
  ],
  'log-102-maths-v003-02': [
    'Le transbordement commence à 10 h 48. Il faut 12 min pour décharger, 9 min pour contrôler et 16 min pour recharger. Calculez l’heure de fin.',
    'Le transbordement commence à 10 h 48.\nLe déchargement dure 12 min.\nLe contrôle dure 9 min.\nLe rechargement dure 16 min.\nÀ quelle heure le transbordement se termine-t-il ?',
  ],
  'log-102-maths-v003-03': [
    'Sur les 120 expéditions prévues aujourd’hui, 105 sont prêtes. Le quai peut en traiter 130 par jour. Calculez combien d’expéditions peuvent partir et combien restent à préparer.',
    'Aujourd’hui, 120 expéditions sont prévues.\nL’équipe a préparé 105 expéditions.\nLe quai peut traiter 130 expéditions par jour.\nCombien d’expéditions peuvent partir ?\nCombien d’expéditions faut-il encore préparer ?',
  ],
  'log-102-maths-v003-04': [
    'Par la route, le trajet direct fait 140 km. Avec transbordement, les deux tronçons font 45 km et 85 km. Comparez les distances routières et calculez leur écart.',
    'Le camion direct roule sur 140 km.\nAvec transbordement, le premier camion roule sur 45 km et le second sur 85 km.\nQuelle est la distance totale par la route avec transbordement ?\nQuel est l’écart avec le trajet direct ?',
  ],
  'log-102-maths-v003-05': [
    'Pour expédier 2 680 pièces, le fournisseur remplit d’abord des palettes de 240 pièces et met le reste en cartons de 40 pièces. Combien de palettes et de cartons doit-il annoncer au transporteur ?',
    'Le fournisseur doit expédier 2 680 pièces.\nIl remplit d’abord des palettes de 240 pièces.\nIl met les pièces qui restent dans des cartons de 40 pièces.\nCombien de palettes et de cartons doit-il annoncer au transporteur ?',
  ],
  'log-102-verification-v003-01': [
    'À la réception, quelle information commune permet à deux partenaires de reconnaître le même lot ?',
    'Deux partenaires parlent d’un lot à la réception.\nQuelle information leur permet de vérifier qu’ils parlent du même lot ?',
  ],
  'log-102-verification-v003-02': [
    'À quoi sert un lieu de transbordement lorsque plusieurs transporteurs interviennent dans une même chaîne ?',
    'Plusieurs transporteurs interviennent dans une chaîne.\nÀ quoi sert le lieu de transbordement ?',
  ],
  'log-102-verification-v003-03': [
    'Pourquoi vérifier que les données de facturation correspondent à ce qui a été expédié ?',
    'L’équipe expédie des marchandises. Elle établit aussi une facture.\nPourquoi comparer la facture avec les marchandises envoyées ?',
  ],
  'log-102-verification-v003-04': [
    'Donnez un exemple d’information qui circule du client vers son fournisseur.',
    'Le client transmet une information au fournisseur.\nDonnez un exemple de ce flux d’informations.',
  ],
  'log-102-verification-v003-05': [
    'Dans une chaîne logistique, à quoi servent respectivement une interface physique et une interface de données ?',
    'À quoi sert une interface physique dans la chaîne logistique ?\nÀ quoi sert une interface de données ?',
  ],
  'log-102-situation-v003-01': [
    'Au quai, vous donnez des bacs au transporteur et récupérez des bacs vides. Quelles informations enregistrez-vous séparément ?',
    'Au quai, vous donnez des bacs au transporteur.\nVous récupérez des bacs vides.\nQuelles informations notez-vous pour les bacs qui sortent ?\nQuelles informations notez-vous pour les bacs qui entrent ?',
  ],
  'log-102-situation-v003-02': [
    'L’atelier modifie son ordre de fabrication alors que le magasin se prépare à sortir l’ancien lot. Expliquez comment coordonner l’atelier et le magasin pour rétablir le flux.',
    'L’atelier change son ordre de fabrication.\nLe magasin s’apprête à sortir l’ancien lot.\nQue doivent faire l’atelier et le magasin ensemble pour rétablir le flux ?',
  ],
  'log-102-situation-v003-03': [
    'Un article va du fabricant au distributeur, qui le stocke, puis du distributeur au client. Indiquez un contrôle à chaque remise.',
    'Le fabricant remet l’article au distributeur. Le distributeur le stocke.\nPlus tard, le distributeur remet l’article au client.\nQue vérifiez-vous à la première remise ?\nQue vérifiez-vous à la deuxième remise ?',
  ],
  'log-102-situation-v003-04': [
    'Deux dépôts de la même chaîne souhaitent chacun un stock de sécurité très élevé. Comment peuvent-ils prendre une décision commune tout en préservant les délais ?',
    'Deux dépôts font partie de la même chaîne.\nChaque dépôt souhaite un stock de sécurité très élevé.\nComment peuvent-ils décider ensemble et continuer à respecter les délais ?',
  ],
  'log-102-maths-v005-environnement-1': [
    'Un trajet fait 156 km. Le facteur fictif de l’exercice est de 0,82 kg de CO₂e par km. Calculez l’impact prévu pour ce trajet.',
    'Le trajet fait 156 km.\nDans cet exercice, chaque km correspond à 0,82 kg de CO₂e. Ce chiffre est fictif.\nCombien de kg de CO₂e le trajet représente-t-il ?',
  ],
  'log-102-maths-v005-environnement-2': [
    'Le service nécessite 9 trajets de 156 km chacun. L’exercice utilise un facteur fictif de 0,82 kg de CO₂e par km. Calculez l’impact de tous ces trajets.',
    'Le service demande 9 trajets.\nChaque trajet fait 156 km.\nDans cet exercice, chaque km correspond à 0,82 kg de CO₂e. Ce chiffre est fictif.\nCombien de kg de CO₂e cela représente-t-il en tout ?',
  ],
  'log-102-maths-v005-environnement-3': [
    'Deux options rendent le même service. L’exercice leur attribue des facteurs fictifs : 156 km à 0,82 kg de CO₂e par km pour la première et 129 km à 0,94 kg de CO₂e par km pour la deuxième. Calculez l’écart entre leurs impacts.',
    'Les deux options rendent le même service.\nPremière option : 156 km, à 0,82 kg de CO₂e par km.\nDeuxième option : 129 km, à 0,94 kg de CO₂e par km.\nLes taux de l’exercice sont fictifs.\nQuel est l’écart entre les deux options en kg de CO₂e ?',
  ],
  'log-102-maths-v005-environnement-4': [
    'L’objectif est de ne pas dépasser 135 kg de CO₂e pour un trajet. Avec le facteur fictif de 0,82 kg de CO₂e par km, quelle est la distance maximale en kilomètres entiers ?',
    'Un trajet peut représenter au maximum 135 kg de CO₂e.\nDans cet exercice, chaque km correspond à 0,82 kg de CO₂e. Ce chiffre est fictif.\nCombien de kilomètres entiers peut-on parcourir au maximum ?',
  ],
  'log-102-verification-acquis-v008-1': [
    'Une entreprise conçoit ses produits en Suisse, les assemble à l’étranger et les vend dans plusieurs pays. En plus du transport, quels échanges et quelles liaisons le logisticien doit-il coordonner ?',
    'Une entreprise conçoit ses produits en Suisse.\nElle les assemble à l’étranger. Elle les vend dans plusieurs pays.\nLe logisticien organise le transport.\nQuelles autres liaisons doit-il coordonner ?',
  ],
  'log-102-verification-acquis-v008-2': [
    'Certaines tâches de production quittent la région. Citez un métier logistique encore nécessaire près des clients et expliquez ce qu’il fait.',
    'Une partie de la production se fait maintenant ailleurs.\nQuel métier de la logistique reste utile près des clients ?\nExpliquez son rôle.',
  ],
  'log-102-situation-acquis-v008-1': [
    'Votre fournisseur confirme « next Friday ». Vos deux sites travaillent dans des langues et des fuseaux horaires différents. Rédigez un message de confirmation pour que le départ ait lieu le bon jour.',
    'Votre fournisseur écrit « next Friday ».\nVos deux sites n’utilisent pas la même langue ni le même fuseau horaire.\nÉcrivez un message pour confirmer le départ. Votre message doit éviter une erreur sur le jour.',
  ],
  'log-102-situation-acquis-v008-2': [
    'Le magasin central souhaite réduire son stock, alors que deux sites éloignés connaissent déjà des ruptures. Proposez une décision de gestion de la chaîne qui tienne compte des trois sites.',
    'Le magasin central veut garder moins de stock.\nDeux sites éloignés manquent déjà de marchandises.\nQuelle décision de gestion de la chaîne proposez-vous pour tenir compte des trois sites ?',
  ],
  'log-102-maths-acquis-v008-1': [
    'Le trajet principal d’un lot importé a duré 9 jours. Le lot a ensuite passé 28 heures au point de transfert. La livraison locale a duré 16 heures. Calculez le temps total hors du trajet principal, en heures.',
    'Le trajet principal dure 9 jours.\nLe lot passe 28 heures au point de transfert.\nLa livraison locale dure 16 heures.\nCombien d’heures le lot passe-t-il hors du trajet principal ?',
  ],
}

export function reviewLogistiqueSupplyChainWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const reviewed = reviewedPrompts[unit.id]
    if (unit.wording || !reviewed) return unit
    const [normal, falc] = reviewed
    return { ...unit, prompt: normal, wording: { normal, falc } }
  })
}
