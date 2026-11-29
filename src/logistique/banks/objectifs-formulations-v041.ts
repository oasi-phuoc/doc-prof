import type { LogistiqueUnit } from '../approved-banks'

const reviewedPrompts: Readonly<Partial<Record<string, readonly [normal: string, falc: string]>>> = {
  'log-103-maths-source-1': [
    'Un navire doit parcourir 19 535 km à une vitesse moyenne de 28 km/h. Estimez la durée du trajet en jours, heures et minutes. Arrondissez à la minute la plus proche.',
    'Le navire parcourt 19 535 km.\nSa vitesse moyenne est de 28 km/h.\nCalculez la durée du trajet en jours, heures et minutes.\nArrondissez à la minute la plus proche.',
  ],
  'log-103-maths-source-2': [
    'Un navire parcourt 19 535 km à 28 km/h. Sa consommation est de 13,5 t de carburant par heure de navigation. Calculez la consommation totale, puis arrondissez au centième de tonne.',
    'Le navire parcourt 19 535 km.\nIl avance à 28 km/h.\nIl consomme 13,5 t de carburant par heure de navigation.\nCombien de tonnes de carburant consomme-t-il pour ce trajet ?\nArrondissez le résultat final à deux chiffres après la virgule.',
  ],
  'log-103-maths-source-3': [
    'Pour ce calcul simplifié, prenez une consommation de 9 418,66 t et un prix de 1,10 CHF par kilogramme de carburant. Calculez le coût total, arrondi au franc près.',
    'Utilisez la consommation donnée : 9 418,66 t de carburant.\nLe carburant coûte 1,10 CHF par kilogramme.\nCombien coûte le carburant en tout ?\nArrondissez au franc près.',
  ],
  'log-103-maths-source-4': [
    'Un navire part le 1er février 2027 à 08 h en temps universel. Il navigue pendant 29 jours, 1 h et 41 min sans escale. Donnez la date et l’heure d’arrivée en temps universel.',
    'Le navire part le 1er février 2027 à 08 h, en temps universel.\nIl navigue pendant 29 jours, 1 h et 41 min.\nIl ne fait aucune escale.\nÀ quelle date et à quelle heure arrive-t-il ?\nDonnez l’heure d’arrivée en temps universel.',
  ],
  'log-103-maths-origine-1': [
    'Le dépôt doit livrer 40 pièces et en a préparé 27. Calculez le nombre de pièces qui restent à préparer.',
    'Le dépôt doit livrer 40 pièces.\nIl a déjà préparé 27 pièces.\nCombien de pièces doit-il encore préparer ?',
  ],
  'log-103-maths-origine-2': [
    'Pour le même service, une offre coûte 84 CHF et l’autre 76 CHF. De combien les deux prix diffèrent-ils ?',
    'Deux offres proposent le même service.\nLa première coûte 84 CHF.\nLa seconde coûte 76 CHF.\nQuelle est la différence de prix en francs ?',
  ],
  'log-103-maths-origine-3': [
    'Si vous commandez aujourd’hui, le fournisseur livrera dans quatre jours. Le client a besoin des pièces dans six jours. Calculez le nombre de jours de marge.',
    'Vous commandez aujourd’hui.\nLe fournisseur livre dans quatre jours.\nLe client a besoin des pièces dans six jours.\nCombien de jours y a-t-il entre la livraison et le jour prévu par le client ?',
  ],
  'log-103-verification-source-1': [
    'Quels trois objectifs faut-il équilibrer pour bien gérer un stock ?',
    'Vous organisez un stock.\nVous devez trouver un équilibre entre trois objectifs.\nQuels sont ces objectifs ?',
  ],
  'log-103-verification-source-2': [
    'Donnez les six conditions à respecter selon la règle des 6B.',
    'La règle des 6B aide à vérifier une livraison.\nÉcrivez les six conditions de cette règle.',
  ],
  'log-103-verification-source-3': [
    'Quels sont les deux repères ajoutés à la règle des 6B dans le cours ?',
    'Dans le cours, deux autres repères complètent la règle des 6B.\nNommez ces deux repères.',
  ],
  'log-103-verification-source-4': [
    'Pour une équipe qui prépare des commandes, quelle est la différence entre efficacité et efficience ?',
    'Une équipe prépare des commandes.\nQue veut dire « efficacité » pour cette équipe ?\nQue veut dire « efficience » pour cette équipe ?',
  ],
  'log-103-verification-source-5': [
    'D’après ce chapitre, quels sont les deux flux que la logistique cherche à organiser ?',
    'Un flux désigne ce qui circule.\nD’après ce chapitre, quels sont les deux flux que la logistique organise ?',
  ],
  'log-103-verification-origine-1': [
    'Pourquoi un stock de marchandises très important peut-il gêner l’entreprise ?',
    'L’entreprise garde beaucoup de marchandises disponibles en stock.\nPourquoi ce stock important peut-il poser problème ?',
  ],
  'log-103-situation-source-1': [
    'Deux fournisseurs vendent le même article, avec la même qualité. Le fournisseur A demande 38 CHF et livre sous quatre jours. Le fournisseur B demande 44 CHF et livre sous deux jours. Le client a besoin de l’article dans trois jours. Choisissez une offre et justifiez votre décision.',
    'Les deux fournisseurs proposent le même article. La qualité est la même.\nLe fournisseur A livre sous quatre jours. Il demande 38 CHF.\nLe fournisseur B livre sous deux jours. Il demande 44 CHF.\nLe client a besoin de l’article dans trois jours.\nQuel fournisseur choisissez-vous ? Pourquoi ?',
  ],
  'log-103-situation-source-2': [
    'Deux articles régulièrement demandés sont en rupture. Le délai de réapprovisionnement dépasse le délai accepté par les clients. Quel objectif est menacé ? De quelles informations avez-vous besoin avant de fixer un stock minimal ?',
    'Le stock de deux articles est vide.\nLes clients demandent ces articles régulièrement.\nLe réapprovisionnement prend plus de temps que le délai demandé par les clients.\nQuel objectif est en danger ?\nQuelles informations cherchez-vous avant de proposer un stock minimal ?',
  ],
  'log-103-situation-source-3': [
    'L’équipe livre la bonne référence et la bonne quantité à l’heure prévue. Le colis arrive au mauvais quai. Nommez le B concerné et proposez une action pour éviter la même erreur.',
    'L’équipe livre les bons articles, dans la bonne quantité et à l’heure prévue.\nLe colis arrive au mauvais quai.\nQuel B de la règle manque ici ?\nQue pouvez-vous faire pour éviter la même erreur ?',
  ],
  'log-103-situation-origine-1': [
    'Les deux équipes préparent chacune 120 commandes conformes dans le délai. L’une travaille 8 heures et l’autre 10. Comparez leur efficacité et leur efficience à partir de ces résultats.',
    'Chaque équipe prépare 120 commandes conformes à temps.\nLa première travaille 8 heures. La seconde en travaille 10.\nComparez l’efficacité des deux équipes à partir de ces résultats.\nComparez ensuite leur efficience.',
  ],
  'log-103-maths-v003-01': [
    'Une équipe prélève 180 lignes de commande en 3 heures. Calculez sa cadence moyenne en lignes par heure.',
    'Votre équipe prélève 180 lignes de commande.\nElle travaille pendant 3 heures.\nCombien de lignes prélève-t-elle en moyenne par heure ?',
  ],
  'log-103-maths-v003-02': [
    'Vous devez préparer 72 colis avant 16 h. À 15 h, 52 sont prêts. Votre équipe prépare 16 colis par heure. Si la cadence se maintient, combien de colis manqueront à l’heure prévue ?',
    'Il faut préparer 72 colis avant 16 h.\nÀ 15 h, 52 colis sont prêts.\nLa cadence reste la même : 16 colis par heure.\nCombien de colis manqueront à l’heure prévue ?',
  ],
  'log-103-maths-v003-03': [
    'Le véhicule part à 06 h 45. Le trajet dure 1 h 20 et le déchargement 25 min. Calculez le temps de marge avant l’échéance de 09 h.',
    'La livraison part à 06 h 45.\nLe trajet dure 1 h 20.\nLe déchargement dure 25 min.\nTout doit être déchargé avant 09 h.\nCombien de minutes reste-t-il entre la fin du déchargement et l’heure limite ?',
  ],
  'log-103-maths-v003-04': [
    'Pour vérifier le critère du bon coût, estimez le carburant d’une tournée de 75 km. La tournée de référence fait 90 km et son carburant coûte CHF 54. Utilisez le même coût par kilomètre.',
    'Le carburant coûte CHF 54 pour 90 km.\nUne autre tournée fait 75 km.\nLe coût par kilomètre est le même.\nQuel est le coût du carburant pour cette autre tournée ?',
  ],
  'log-103-maths-v003-05': [
    'Une méthode permet de livrer 48 commandes conformes en 6 h de travail. Une autre en livre 54 en 9 h. Calculez le nombre de commandes conformes par heure pour chaque méthode.',
    'La première méthode livre 48 commandes conformes en 6 h de travail.\nLa deuxième méthode en livre 54 en 9 h.\nPour chaque méthode, combien de commandes conformes sont livrées par heure ?',
  ],
  'log-103-verification-v003-01': [
    'Dans une commande, quelle différence faites-vous entre le délai promis au client et le temps passé à la préparer ?',
    'Vous annoncez un délai au client.\nL’équipe mesure aussi sa durée de préparation.\nQuelle est la différence entre les deux ?',
  ],
  'log-103-verification-v003-02': [
    'Donnez un exemple de décision qui respecte le critère du bon coût et qui préserve la qualité.',
    'Vous voulez tenir compte du bon coût.\nVous voulez garder la même qualité.\nDonnez un exemple de décision qui permet les deux.',
  ],
  'log-103-verification-v003-03': [
    'Quel effet une utilisation excessive de l’espace peut-elle avoir sur l’efficience ?',
    'Une activité utilise plus de place que nécessaire.\nComment cela peut-il changer l’efficience de l’activité ?',
  ],
  'log-103-verification-v003-04': [
    'Le bon indique des caisses et le stock est compté en pièces. Expliquez comment vérifier que la quantité est correcte.',
    'Le bon donne la quantité en caisses.\nLe magasin compte le stock en pièces.\nComment vérifiez-vous que la quantité est correcte ?',
  ],
  'log-103-verification-v003-05': [
    'Que faut-il définir pour pouvoir utiliser un indicateur de délai ?',
    'Vous utilisez un indicateur pour mesurer un délai.\nQuelles informations devez-vous définir pour utiliser cet indicateur ?',
  ],
  'log-103-situation-v003-01': [
    'La livraison arrive à l’heure. Une partie du lot a été abîmée en route. Quels critères de livraison devez-vous vérifier séparément ?',
    'Le fournisseur livre à l’heure.\nUne partie du lot est abîmée pendant le trajet.\nQuels critères devez-vous suivre séparément ?',
  ],
  'log-103-situation-v003-02': [
    'Pour respecter le délai, l’équipe organise souvent des trajets séparés qui coûtent cher. Proposez une nouvelle organisation et deux indicateurs pour en suivre les effets.',
    'L’équipe fait souvent des trajets séparés.\nElle le fait pour respecter le délai.\nCes trajets coûtent cher.\nProposez un changement.\nIndiquez deux choses à mesurer pour suivre les effets du changement.',
  ],
  'log-103-situation-v003-03': [
    'Deux magasins se ressemblent et leurs colis sont parfois échangés. Quel contrôle de la règle des B faut-il renforcer pour éviter l’erreur ?',
    'Deux magasins se ressemblent.\nParfois, chaque magasin reçoit le colis de l’autre.\nQuel contrôle de la règle des B faut-il renforcer ?',
  ],
  'log-103-situation-v003-04': [
    'La production reste stable. L’équipe prépare plus de commandes par heure, mais les retours augmentent aussi. Expliquez comment évaluer si la situation s’améliore.',
    'La production reste stable.\nL’équipe prépare plus de commandes par heure.\nLe nombre de retours augmente aussi.\nComment vérifiez-vous si le travail s’améliore ?',
  ],
  'log-103-maths-v005-service-5': [
    'Le dépôt suit les 6B. Sur 172 commandes, 18 ne sont pas satisfaites. L’objectif est de satisfaire au moins 93 % des commandes. Calculez la différence signée entre le nombre minimal à satisfaire et le nombre déjà satisfait. Exprimez-la en unités.',
    'Le dépôt suit les 6B.\nSur 172 commandes, 18 ne sont pas satisfaites.\nL’objectif est de satisfaire au moins 93 % des commandes.\nCalculez le minimum à satisfaire. Retirez le nombre déjà satisfait.\nDonnez l’écart en unités, avec son signe.',
  ],
  'log-103-maths-v005-cout-5': [
    'Sur le budget d’exercice de CHF 14380, CHF 680 sont prévus pour un autre poste. Le reste couvre les 540 commandes étudiées. Calculez le coût moyen par commande au centime près.',
    'Le budget de l’exercice est de CHF 14380.\nUne autre tâche utilise CHF 680.\nLe reste du budget sert à traiter 540 commandes.\nQuel est le coût moyen par commande ?\nArrondissez au centime près.',
  ],
  'log-103-verification-acquis-v008-1': [
    'Le cours explique le passage des 4B aux 6B. Lorsque le bon article est livré, pourquoi faut-il aussi vérifier la quantité réellement livrée ?',
    'Le cours présente les 4B, puis les 6B.\nVous avez reçu le bon article.\nPourquoi devez-vous aussi vérifier la quantité reçue ?',
  ],
  'log-103-verification-acquis-v008-2': [
    'Pourquoi faut-il faire circuler les informations logistiques même quand les marchandises ne bougent pas ?',
    'Les marchandises restent au même endroit.\nPourquoi faut-il quand même faire circuler les informations sur ces marchandises ?',
  ],
  'log-103-situation-acquis-v008-1': [
    'Des pièces conformes arrivent à temps à l’atelier B. Elles étaient destinées à l’atelier A. Nommez le critère des 6B qui est en défaut, la correction à faire et la donnée à rectifier pour la prochaine tournée.',
    'Les bonnes pièces arrivent à l’heure.\nElles arrivent à l’atelier B au lieu de l’atelier A.\nQuel critère des 6B manque ici ?\nComment corrigez-vous l’erreur ?\nQuelle donnée changez-vous pour la prochaine tournée ?',
  ],
  'log-103-situation-acquis-v008-2': [
    'Deux commandes portent sur la même référence. Il reste une palette. La première commande peut attendre, alors que le retard de la seconde immobilise un atelier. Quelles informations vérifiez-vous avant d’attribuer la palette ?',
    'Il reste une palette pour la même référence sur deux commandes.\nLa première commande peut attendre.\nSans la seconde commande, un atelier reste à l’arrêt.\nQue vérifiez-vous avant de choisir à quelle commande donner la priorité ?',
  ],
  'log-103-maths-acquis-v008-1': [
    'Le contrôle des 6B compte 31 livraisons au mauvais endroit. Parmi elles, 8 sont aussi en retard. Il relève 16 autres livraisons en retard, arrivées au bon endroit. Combien de livraisons ne respectent pas au moins un de ces critères ?',
    'Vous vérifiez les 6B.\nLe contrôle compte 31 livraisons au mauvais endroit.\nParmi elles, 8 sont aussi en retard.\nIl y a 16 autres livraisons en retard, au bon endroit.\nCombien de livraisons sont au mauvais endroit, en retard ou les deux ?',
  ],
  'log-103-choix-multiples-v011': [
    'Vous cherchez à réduire le capital immobilisé dans le stock tout en gardant les articles disponibles pour les livraisons. Sélectionnez les décisions que vous pouvez étudier.',
    'Vous voulez garder moins d’argent immobilisé dans le stock.\nLes articles doivent rester disponibles pour les livraisons.\nQuelles décisions pouvez-vous étudier ? Cochez toutes les bonnes réponses.',
  ],
  'log-103-vrai-faux-v011': [
    'Un stock de réserve peut améliorer la disponibilité de livraison et, en même temps, immobiliser du capital.',
    'Le stock de réserve peut aider à livrer les clients.\nCe stock peut aussi immobiliser du capital.',
  ],
  'log-103-associations-v013': [
    'Associez chaque objectif logistique à la décision qui contribue le plus directement à l’atteindre.',
    'Lisez les objectifs et les décisions.\nPour chaque objectif, reliez-le à la décision qui aide le plus à l’atteindre.',
  ],
}

export function reviewLogistiqueObjectivesWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const reviewed = reviewedPrompts[unit.id]
    if (unit.wording || !reviewed) return unit
    const [normal, falc] = reviewed
    return { ...unit, prompt: normal, wording: { normal, falc } }
  })
}
