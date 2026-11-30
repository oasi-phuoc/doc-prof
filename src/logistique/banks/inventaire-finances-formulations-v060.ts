import type { LogistiqueUnit } from '../approved-banks'

type WordingById = Readonly<Partial<Record<string, readonly string[]>>>

const falcByModule: Readonly<Partial<Record<string, WordingById>>> = {
  '701': {
    'maths-fiche-1': [
      'Vous comptez 5 cartons fermés.',
      'Chaque carton contient 24 joints.',
      'Il y a aussi 7 joints en vrac, hors des cartons.',
      'Combien de joints relevez-vous en tout ?',
    ],
    'maths-fiche-2': ['La caisse pleine pèse 13,2 kg.', 'La caisse vide pèse 1,2 kg.', 'Chaque pièce pèse 0,15 kg.', 'Combien de pièces y a-t-il dans la caisse ?'],
    'maths-fiche-3': ['Le registre indique un stock théorique de 96 pièces.', 'Vous trouvez 89 pièces.', 'Soustrayez le stock théorique du stock physique.', 'Quel est l’écart ?'],
    'maths-fiche-4': ['Vous mesurez trois morceaux de câble.', 'Les longueurs sont 7,2 m, 6,6 m et 3,1 m.', 'Quelle longueur de câble reste-t-il en tout ?'],
    'maths-fiche-5': ['Le recomptage confirme un écart de −8 pièces.', 'Une pièce vaut 17,50 CHF.', 'Calculez la valeur de l’écart. Gardez son signe.'],
    'maths-fiche-6': [
      'Avant le comptage, vous prélevez 9 pièces.',
      'Cette sortie est encore absente du système.',
      'Vous comptez 68 pièces. L’ancien solde indique 80 pièces.',
      'Quel écart reste après l’enregistrement de la sortie ?',
    ],
    'verification-fiche-1': ['Vous cherchez un écart d’inventaire.', 'Quelles quantités devez-vous comparer ?'],
    'verification-fiche-2': ['Vous devez compter les stocks de plusieurs zones.', 'En quoi un inventaire tournant peut-il aider ?'],
    'verification-fiche-3': ['Des palettes arrivent pendant le comptage.', 'Pourquoi faut-il les mettre à part ?'],
    'verification-fiche-4': ['Le site vend le produit au mètre.', 'Une partie du rouleau a déjà été utilisée.', 'Dans quelle unité devez-vous noter la quantité restante ?'],
    'verification-fiche-5': ['Le premier relevé dépasse le seuil d’écart permis.', 'Que faites-vous après ce premier comptage ?'],
    'verification-fiche-6': [
      'Vous utilisez un échantillon pour estimer la valeur du stock.',
      'Les prix des articles sont très différents.',
      'Pourquoi cette extrapolation peut-elle donner une estimation trompeuse ?',
    ],
    'situation-fiche-1': [
      'Une boîte porte l’étiquette « 20 ». Elle est ouverte.',
      'Une autre boîte du même produit est fermée et intacte.',
      'Expliquez comment relever chacune des deux boîtes.',
    ],
    'situation-fiche-2': ['Le système indique 64 unités.', 'Vous en comptez 56.', 'Au quai, une sortie de 8 unités apparaît.', 'Que vérifiez-vous avant de corriger le stock ?'],
    'situation-fiche-3': ['Deux références se ressemblent.', 'Elles sont rangées côte à côte dans votre secteur.', 'Comment éviter de les confondre pendant le comptage ?'],
    'verification-acquis-v008-1': ['Un écart d’inventaire peut venir d’une sortie non enregistrée ou d’une erreur de comptage.', 'Expliquez la différence entre ces deux causes.'],
    'situation-acquis-v008-1': [
      'Vous avez déjà compté un lot dans la première zone.',
      'Pendant le comptage, le lot arrive dans la deuxième zone.',
      'Comment faire pour que l’équipe le compte une seule fois ?',
    ],
    'maths-acquis-v008-1': [
      'Le système indique 137 pièces pour une référence.',
      'Vous comptez 129 pièces en réserve et 5 pièces au contrôle.',
      'Toutes ces pièces sont dans le périmètre de l’inventaire.',
      'Quel écart obtenez-vous ?',
    ],
    'qcm-v009': ['Vous comptez 29 unités.', 'Le système indique 35 unités.', 'Que faut-il faire avant de valider la correction du stock ?'],
    'lignes-v009': [
      'Il manque six unités pour une référence.',
      'Vous cherchez une entrée ou une sortie qui n’a pas été saisie.',
      'Indiquez deux traces de mouvements à comparer.',
    ],
    'ordonner-inventaire-v009': ['Vous contrôlez l’inventaire d’une allée.', 'Numérotez les actions de 1 à 3 dans l’ordre du cours.'],
    'choix-multiples-v011': [
      'Dans le même rayon, vous comptez certains articles à la pièce.',
      'Vous comptez d’autres articles en boîtes.',
      'Comment préparer ces relevés pour pouvoir les utiliser ensuite ?',
    ],
    'vrai-faux-v011': ['Les étiquettes des rayons aident l’équipe à trouver les emplacements.', 'Elles aident aussi l’équipe à suivre le plan de comptage.'],
    'corriger-releve-v012': ['Vous vérifiez un inventaire.', 'Le stock théorique et la quantité comptée doivent être donnés en pièces.'],
    'associations-v013': ['Dans la première colonne, lisez le type d’inventaire.', 'Reliez-le à la bonne organisation.'],
    'frise-plan-inventaire-v015': ['Complétez le planning d’inventaire.', 'Le comptage a lieu le 26 novembre.', 'Vous examinez les écarts le lendemain.'],
    'lire-graphique-v018': ['Vous suivez le comptage dans chaque zone.', 'L’objectif est de contrôler 20 emplacements par zone.'],
  },
  '702': {
    'maths-fiche-1': ['Vous avez 60 bacs à 22 CHF chacun.', 'Vous avez aussi 45 couvercles à 8 CHF chacun.', 'Quelle est la valeur totale du stock ?'],
    'maths-fiche-2': ['La valeur du stock moyen est de 54 000 CHF.', 'Le taux d’intérêt annuel est de 3 %.', 'Calculez l’intérêt annuel sur ce stock.'],
    'maths-fiche-3': ['L’entrepôt paie 32 400 CHF de frais fixes par an.', 'Il dispose de 180 emplacements.', 'Quel est le coût fixe annuel moyen d’un emplacement ?'],
    'maths-fiche-4': ['Le site prévoit 640 commandes ce mois-ci.', 'Les frais fixes sont de 4 200 CHF.', 'L’emballage coûte 1,75 CHF par commande.', 'Calculez le coût du mois.'],
    'maths-fiche-5': ['Un appareil coûte 24 000 CHF.', 'Après 5 ans, sa valeur de revente prévue est de 4 000 CHF.', 'Calculez l’amortissement linéaire par an.'],
    'maths-fiche-6': ['Le chariot coûte 32 000 CHF.', 'Il est amorti sur 5 ans. Il n’a pas de valeur résiduelle.', 'Quelle est sa valeur nette après 3 ans ?'],
    'maths-fiche-7': [
      'Le stock moyen valait 80 000 CHF.',
      'Il vaut maintenant 64 000 CHF.',
      'Le taux est de 2,5 % par an.',
      'De combien les intérêts théoriques diminuent-ils par an ?',
    ],
    'verification-fiche-1': ['Le cours classe les dépenses de stockage en cinq catégories.', 'Nommez ces catégories.'],
    'verification-fiche-2': ['Le nombre de commandes baisse.', 'Le loyer mensuel reste le même.', 'Dans quelle catégorie de coûts classez-vous ce loyer ?'],
    'verification-fiche-3': ['La facture d’énergie peut avoir une part fixe et une part variable.', 'Expliquez pourquoi.'],
    'verification-fiche-4': ['Vous calculez le coût fixe pour un emplacement.', 'À quoi sert ce calcul ?'],
    'verification-fiche-5': ['Vous comparez deux chariots.', 'Pourquoi devez-vous tenir compte de leur entretien ?'],
    'situation-fiche-1': ['Un fournisseur offre une remise si vous achetez deux fois plus.', 'Que comparez-vous avant d’accepter la remise ?'],
    'situation-fiche-2': [
      'Vous choisissez entre des cartons jetables et des bacs réutilisables.',
      'À l’achat, les cartons coûtent moins cher.',
      'Comment comparer les dépenses sur une même durée d’utilisation ?',
    ],
    'situation-fiche-3': ['Les frais du bâtiment augmentent.', 'L’entreprise envisage de déménager.', 'Quelles données demandez-vous pour comparer les deux locaux ?'],
    'maths-v005-interet-1': ['Au début, le stock vaut 48\'000 CHF.', 'À la fin, il vaut 62\'000 CHF.', 'Estimez le capital moyen à partir de ces deux relevés.'],
    'maths-v005-amortissement-1': ['L’équipement coûte 28\'000 CHF.', 'Sa valeur résiduelle prévue est de 4\'000 CHF.', 'Quelle base amortissable devez-vous retenir ?'],
    'maths-v005-interet-2': ['Le capital moyen est de 55\'000 CHF.', 'Le taux annuel fictif est de 3,2 %.', 'Quel intérêt annuel attribuez-vous au stock dans cet exercice ?'],
    'maths-v005-amortissement-2': [
      'La valeur amortissable est de 24\'000 CHF.',
      'La durée prévue est de 6 ans.',
      'Calculez l’amortissement linéaire par an. Arrondissez au centime.',
    ],
    'maths-v005-interet-3': ['L’intérêt de stockage vaut 1\'760 CHF par an.', 'Le stock reste 5 mois.', 'Calculez l’intérêt proportionnel à cette durée. Arrondissez au centime.'],
    'maths-v005-amortissement-3': [
      'Au départ, l’équipement vaut 28\'000 CHF.',
      'La base amortissable est de 24\'000 CHF sur 6 ans.',
      'Calculez sa valeur nette comptable après 2 ans. Arrondissez au centime.',
    ],
    'maths-v005-interet-4': ['Le stock occupe 112 m².', 'Dans cet exercice, le loyer est de 14 CHF par m² et par mois.', 'Combien coûte le loyer de cette surface pour 5 mois ?'],
    'maths-v005-amortissement-4': [
      'L’équipement vaut 28\'000 CHF au départ.',
      'Sa valeur résiduelle est de 4\'000 CHF. Il est amorti sur 6 ans.',
      'L’entretien coûte 850 CHF par an.',
      'Calculez le coût annuel pour l’amortissement et l’entretien. Arrondissez au centime.',
    ],
    'verification-acquis-v008-1': [
      'L’entreprise a payé les marchandises.',
      'Elles sont intactes et restent en stock.',
      'Pourquoi ces marchandises peuvent-elles créer un coût financier ?',
    ],
    'situation-acquis-v008-1': [
      'Le magasin hésite entre acheter ou louer le même matériel.',
      'La comparaison porte sur la même durée et le même service.',
      'Quelles dépenses et valeurs faut-il inclure ?',
    ],
    'maths-acquis-v008-1': [
      'Un équipement coûte 26 400 CHF.',
      'Après 6 ans, sa valeur résiduelle prévue est de 2 400 CHF.',
      'Quelle est sa valeur comptable après 4 ans d’amortissement linéaire ?',
    ],
  },
  '703': {
    'maths-fiche-1': ['Le salaire brut du mois est de 4 800 CHF.', 'Le total des retenues est de 510 CHF.', 'Quel est le salaire net ?'],
    'maths-fiche-2': [
      'Le salaire brut est de 5 200 CHF.',
      'Le taux fictif des retenues est de 7,2 % du brut.',
      'Ajoutez aussi la retenue LPP de 205 CHF.',
      'Calculez le salaire net de cet exemple.',
    ],
    'maths-fiche-3': ['Deux personnes travaillent 36 h chacune.', 'Le coût retenu est de 41 CHF par heure.', 'Combien coûte le travail des deux personnes en tout ?'],
    'maths-fiche-4': ['Le salaire brut annuel est de 62 400 CHF.', 'Les charges employeur sont de 8 200 CHF.', 'La formation coûte 1 500 CHF.', 'Calculez le budget global.'],
    'maths-fiche-5': [
      'Vous avez besoin de 160 h de travail.',
      'L’agence facture 53 CHF/h.',
      'En interne, le coût est de 45 CHF/h. Ajoutez 600 CHF de coûts d’intégration.',
      'Comparez les deux coûts.',
    ],
    'maths-fiche-6': ['Le planning prévoit 1 280 heures.', 'Les absences représentent 64 heures.', 'Quel pourcentage des heures prévues correspond aux absences ?'],
    'verification-fiche-1': ['Comparez le salaire brut et le coût total pour l’employeur.', 'Qu’est-ce qui les distingue ?'],
    'verification-fiche-2': ['En Suisse, la prévoyance repose sur trois piliers.', 'Nommez les trois piliers.'],
    'verification-fiche-3': ['Le montant du salaire net peut varier d’un décompte à l’autre.', 'Qu’est-ce qui peut expliquer cette différence ?'],
    'verification-fiche-4': ['L’équipe suit une formation à la préparation des commandes.', 'Que peut-elle améliorer dans son travail ?'],
    'verification-fiche-5': ['Dans une entreprise, il faut prévenir les accidents du travail.', 'Qui doit participer à cette prévention ?'],
    'situation-fiche-1': [
      'Le quai a plus de travail pendant trois semaines.',
      'L’équipe peut faire des heures supplémentaires. Une autre option est une mission temporaire.',
      'Quels éléments comparez-vous pour choisir ?',
    ],
    'situation-fiche-2': [
      'Une personne arrive dans la zone de manutention.',
      'Elle ne porte pas l’équipement obligatoire.',
      'Que faites-vous avant qu’elle commence le travail ?',
    ],
    'situation-fiche-3': ['Vous comparez deux décomptes.', 'Le salaire brut est le même sur les deux.', 'Les salaires nets sont différents.', 'Que vérifiez-vous ?'],
    'maths-v005-net-1': [
      'Le salaire brut fictif est de 5250 CHF.',
      'Les retenues comprennent 6,4 % du brut et 47 CHF en plus.',
      'Calculez le total des retenues. Arrondissez au centime.',
    ],
    'maths-v005-avantages-1': [
      'Dans cet exemple, le salaire brut est de 5400 CHF par mois.',
      'Un avantage convenu vaut 210 CHF par mois.',
      'Quelle rémunération totale retenez-vous par mois ?',
    ],
    'maths-v005-net-2': ['Sur la fiche fictive, le salaire brut est de 5250 CHF.', 'Les retenues sont de 383 CHF.', 'Calculez le salaire net.'],
    'maths-v005-avantages-2': [
      'La mission dure 6 mois.',
      'Le salaire est de 5400 CHF par mois. L’avantage vaut 210 CHF par mois.',
      'Calculez le coût de ces deux postes pour la mission.',
    ],
    'maths-v005-net-3': [
      'Le salaire brut mensuel est de 5250 CHF.',
      'La charge patronale fictive vaut 12,5 % du brut.',
      'L’équipement coûte 82 CHF par mois.',
      'Calculez le coût total du mois pour l’employeur sur ces postes. Arrondissez au centime.',
    ],
    'maths-v005-avantages-3': [
      'La mission dure 6 mois.',
      'Au début, l’équipement coûte 840 CHF et la formation coûte 1440 CHF.',
      'Quel est le coût moyen par mois de ces deux dépenses ? Arrondissez au centime.',
    ],
    'maths-v005-net-4': ['La mission dure 3 mois.', 'Pour l’employeur, elle coûte 5\'988,25 CHF chaque mois.', 'Calculez le budget prévu pour toute la mission.'],
    'maths-v005-avantages-4': [
      'Une mission temporaire comparable coûte 6370 CHF par mois.',
      'L’autre solution revient à 5610 CHF par mois pour les mêmes postes.',
      'Quel est l’écart mensuel en CHF ?',
    ],
    'verification-acquis-v008-1': [
      'Une personne temporaire remplace un membre de l’équipe.',
      'Pourquoi mettre par écrit les horaires convenus et les responsabilités avant le remplacement ?',
    ],
    'situation-acquis-v008-1': [
      'Le dépôt prévoit plusieurs courtes périodes avec plus de travail.',
      'Il envisage de remplacer toute l’équipe fixe par du personnel temporaire.',
      'Quels effets comparez-vous avant de décider ?',
    ],
    'maths-acquis-v008-1': [
      'Les deux équipes font le même volume de travail.',
      'L’équipe A travaille 12 heures à 31 CHF, avec 38 CHF de frais indirects.',
      'L’équipe B travaille 11 heures à 34 CHF, avec 26 CHF de frais indirects.',
      'Quel écart sépare les coûts des deux équipes ?',
    ],
  },
  '704': {
    'maths-fiche-1': ['Le stock contient 140 unités au début de la période.', 'Il contient 100 unités à la fin.', 'Calculez le stock moyen avec ces deux relevés.'],
    'maths-fiche-2': [
      'Vous relevez le stock au début de l’année et à la fin de chaque trimestre.',
      'Vous relevez 180, 120, 90, 110 puis 100 unités.',
      'Calculez la moyenne de ces relevés.',
    ],
    'maths-fiche-3': [
      'La période dure 360 jours.',
      'Pendant cette période, vous consommez 2 400 unités.',
      'Le stock moyen est de 300 unités.',
      'Calculez la rotation et la durée moyenne de stockage.',
    ],
    'maths-fiche-4': ['Il reste 168 unités en stock.', 'En moyenne, il sort 24 unités par jour ouvré.', 'Calculez la couverture du stock en jours ouvrés.'],
    'maths-fiche-5': ['Le site observe 250 commandes.', 'Il en satisfait 236 dans le délai convenu.', 'Calculez le taux de service selon ce critère.'],
    'maths-fiche-6': [
      'Le site observe 420 livraisons.',
      'Parmi elles, 15 sont non conformes, dont 3 avec plusieurs défauts.',
      'Calculez le taux d’erreur par livraison. Arrondissez au dixième de pour cent.',
    ],
    'maths-fiche-7': [
      'Au premier quai, il y a 2 erreurs sur 50 livraisons.',
      'Au second, il y a 8 erreurs sur 350 livraisons.',
      'Quel est le taux d’erreur global des deux quais ?',
    ],
    'verification-fiche-1': ['Le stock varie beaucoup selon les saisons.', 'Pourquoi faut-il relever le stock plusieurs fois ?'],
    'verification-fiche-2': ['Vous indiquez la couverture du stock en jours.', 'Pourquoi préciser si ce sont des jours ouvrés ou des jours civils ?'],
    'verification-fiche-3': ['On utilise deux indicateurs pour parler du stock.', 'Quelle différence faites-vous entre la rotation et la couverture ?'],
    'verification-fiche-4': ['Une équipe calcule un taux pour chaque ligne.', 'Une autre le calcule par commande.', 'Pouvez-vous comparer directement les deux taux ? Expliquez.'],
    'verification-fiche-5': ['Vous préparez les commandes au quai de départ.', 'Quel contrôle aide à éviter d’expédier le mauvais article ?'],
    'situation-fiche-1': ['Le stock moyen baisse.', 'Le taux de service baisse aussi.', 'Que devez-vous vérifier avant de dire que la situation s’améliore ?'],
    'situation-fiche-2': ['Un fournisseur livre souvent trop peu d’articles.', 'Proposez un contrôle à réaliser.', 'Comment suivrez-vous ces erreurs dans le temps ?'],
    'situation-fiche-3': ['Le stock couvre 4 jours ouvrés.', 'La prochaine livraison est prévue dans 6 jours ouvrés.', 'Que proposez-vous ?'],
    'maths-v005-stock-1': ['Au début, le stock de l’article est de 168 pièces.', 'À la fin, il est de 224 pièces.', 'Calculez le stock moyen à partir de ces deux relevés.'],
    'maths-v005-stock-2': [
      'Pendant la période, la consommation est de 2392 pièces.',
      'Le stock moyen de la période est de 196 pièces.',
      'Calculez la rotation. Arrondissez au centième.',
    ],
    'maths-v005-stock-3': [
      'La période dure 360 jours.',
      'Vous consommez 2392 pièces pendant la période.',
      'Le stock moyen est de 196 pièces.',
      'Calculez la durée moyenne de stockage. Arrondissez au centième de jour.',
    ],
    'maths-v005-stock-4': [
      'Le stock actuel est de 224 pièces.',
      'La demande moyenne est de 20 pièces par jour.',
      'Calculez la couverture au centième de jour.',
      'La couverture permet-elle d’atteindre 14 jours ?',
    ],
    'verification-acquis-v008-1': ['La consommation annuelle reste comparable.', 'Que devient la durée moyenne de stockage si la rotation augmente ?'],
    'situation-acquis-v008-1': [
      'Deux livraisons semblent en retard.',
      'Au départ, une seule adresse était correcte.',
      'Comment classez-vous les causes avant de chercher à améliorer le service ?',
    ],
    'maths-acquis-v008-1': [
      'L’exercice se déroule sur 360 jours.',
      'Au départ, la rotation de l’article vaut 8 par an.',
      'Avec un nouvel emplacement, elle passe à 10 pour une demande comparable.',
      'De combien baisse la durée moyenne de stockage ?',
    ],
  },
  '705': {
    'maths-fiche-1': [
      'Les coûts fixes sont de 18 000 CHF.',
      'Les coûts variables sont de 24 000 CHF.',
      'Le chiffre d’affaires est de 50 000 CHF.',
      'Calculez le résultat et le ratio coûts sur chiffre d’affaires.',
    ],
    'maths-fiche-2': [
      'Il sort 14 pièces par jour ouvré.',
      'Le délai de réapprovisionnement est de 5 jours ouvrés.',
      'Le stock de réserve est de 30 pièces.',
      'Calculez le point de commande.',
    ],
    'maths-fiche-3': ['À l’arrivée de la livraison, il reste 30 pièces en stock.', 'La commande apporte 105 pièces.', 'Combien de pièces y a-t-il juste après la réception ?'],
    'maths-fiche-4': [
      'L’amortissement annuel de l’appareil coûte 5 600 CHF.',
      'Les autres coûts sont de 850 CHF pour l’entretien et 760 CHF pour l’énergie.',
      'Ajoutez 280 CHF d’assurance et 690 CHF d’intérêt.',
      'Calculez le coût annuel total.',
    ],
    'maths-fiche-5': ['Le capital vaut 12 000 CHF.', 'Le taux d’intérêt est de 3 % par an.', 'Utilisez 360 jours pour une année.', 'Calculez le coût du capital pour 60 jours.'],
    'maths-fiche-6': [
      'Les coûts de stockage sont de 9 000 CHF par an, hors intérêt.',
      'La valeur du stock moyen est de 150 000 CHF.',
      'Le taux annuel du capital est de 2 %.',
      'Calculez le taux de possession.',
    ],
    'maths-fiche-7': ['Le stock se renouvelle 6 fois par an.', 'Calculez la durée moyenne sur 360 jours.', 'Le taux annuel vaut 4 %. Quel taux correspond à cette durée ?'],
    'verification-fiche-1': ['Le ratio coûts sur chiffre d’affaires est de 100 %.', 'Qu’est-ce que cela signifie pour l’activité étudiée ?'],
    'verification-fiche-2': ['Vous calculez le taux de possession.', 'Pourquoi vérifier si les charges de stockage comprennent déjà les intérêts ?'],
    'verification-fiche-3': ['L’entreprise a prévu un stock de sécurité.', 'Dans quelles situations doit-elle utiliser cette réserve ?'],
    'verification-fiche-4': ['Le délai de réapprovisionnement augmente.', 'La demande et la réserve restent les mêmes.', 'Quel effet cela produit-il sur le point de commande ?'],
    'verification-fiche-5': ['Vous examinez les coûts de détention du stock.', 'Pourquoi regarder aussi le taux de service ?'],
    'situation-fiche-1': ['Le délai de réapprovisionnement varie.', 'L’entrepôt utilise encore une durée fixe pour commander.', 'Que faut-il mesurer et mettre à jour ?'],
    'situation-fiche-2': [
      'Un responsable préfère le chariot le moins cher à l’achat.',
      'Vous devez comparer les offres.',
      'Quels autres coûts et valeurs prenez-vous en compte sur la même durée ?',
    ],
    'situation-fiche-3': ['Le chiffre d’affaires augmente.', 'Le ratio coûts sur chiffre d’affaires passe de 85 % à 92 %.', 'Comment recherchez-vous la cause de cet écart ?'],
    'maths-v005-resultat-1': [
      'L’entrepôt prévoit 1710 opérations.',
      'Les coûts fixes sont de 15900 CHF.',
      'Les coûts variables sont de 17 CHF par opération.',
      'Calculez les coûts totaux.',
    ],
    'maths-v005-engins-1': ['L’engin coûte 36\'500 CHF.', 'Sa valeur résiduelle prévue est de 6\'500 CHF.', 'Quelle base amortissable faut-il retenir ?'],
    'maths-v005-possession-1': ['Au début, le stock vaut 83\'500 CHF.', 'À la fin, il vaut 71\'200 CHF.', 'Estimez le capital moyen à partir de ces deux relevés.'],
    'maths-v005-resultat-2': ['Le chiffre d’affaires est de 51800 CHF.', 'Les coûts du même périmètre sont de 44970 CHF.', 'Quel est le résultat ?'],
    'maths-v005-engins-2': ['La valeur amortissable est de 30\'000 CHF.', 'La durée prévue est de 6 ans.', 'Calculez l’amortissement linéaire par an. Arrondissez au centime.'],
    'maths-v005-possession-2': ['Le capital moyen est de 77\'350 CHF.', 'Le taux annuel fictif est de 3,4 %.', 'Quel intérêt annuel attribuez-vous à ce stock ?'],
    'maths-v005-resultat-3': [
      'Le chiffre d’affaires est de 51800 CHF.',
      'Les coûts sont de 44970 CHF.',
      'Quel pourcentage du chiffre d’affaires ces coûts représentent-ils ? Arrondissez au centième de pour cent.',
    ],
    'maths-v005-engins-3': [
      'Au départ, l’équipement vaut 36\'500 CHF.',
      'Sa base amortissable est de 30\'000 CHF sur 6 ans.',
      'Calculez sa valeur nette comptable après 3 ans. Arrondissez au centime.',
    ],
    'maths-v005-possession-3': [
      'L’intérêt annuel de stockage est de 2\'629,9 CHF.',
      'Le stock reste 4 mois.',
      'Calculez l’intérêt proportionnel à cette durée. Arrondissez au centime.',
    ],
    'maths-v005-resultat-4': [
      'Vous prévoyez 1710 opérations.',
      'Le coût total est de 44970 CHF.',
      'Quel chiffre d’affaires moyen par opération couvre exactement ces coûts ? Arrondissez au centime.',
    ],
    'maths-v005-engins-4': [
      'L’engin vaut 36\'500 CHF au départ.',
      'Sa valeur résiduelle est de 6\'500 CHF. Il est amorti sur 6 ans.',
      'L’entretien coûte 1\'320 CHF par an.',
      'Calculez le coût annuel de l’amortissement et de l’entretien. Arrondissez au centime.',
    ],
    'maths-v005-possession-4': [
      'Le stock occupe 138 m².',
      'Dans cet exercice, le loyer est de 16 CHF par m² et par mois.',
      'Quel loyer faut-il payer pour cette surface sur 4 mois ?',
    ],
    'verification-acquis-v008-1': [
      'Vous distinguez deux quantités en stock.',
      'Quelle différence y a-t-il entre le stock de sécurité et le stock prévu pour la consommation habituelle ?',
    ],
    'situation-acquis-v008-1': [
      'L’entreprise réduit sa réserve.',
      'Ses coûts de stockage baissent, mais les ruptures doublent.',
      'Quels chiffres comparez-vous avant de maintenir la décision ?',
    ],
    'maths-acquis-v008-1': [
      'Il y a de la place pour 240 unités.',
      'Le stock maximum économique est de 210 unités.',
      'Il y a déjà 68 unités en stock.',
      'Combien d’unités pouvez-vous recevoir sans dépasser ce maximum ?',
    ],
  },
}

const inventoryQuestions: WordingById = {
  'log-701-corriger-releve-v012': [
    'Pourquoi la quantité inscrite dans le relevé est-elle fausse ?',
    'Combien de pièces faut-il inscrire dans le relevé ?',
    'Comparez avec le stock théorique. Quel écart reste-t-il ?',
  ],
  'log-701-lire-graphique-v018': [
    'Dans quelle zone a-t-on contrôlé le moins d’emplacements ?',
    'Combien d’emplacements a-t-on déjà contrôlés dans la zone B ?',
    'Combien d’emplacements faut-il encore contrôler dans la zone C ?',
  ],
}

export function reviewLogistiqueInventoryAndFinanceWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    if (!('prompt' in unit) || unit.wording) return unit
    const lines = falcByModule[unit.module]?.[unit.id.slice(`log-${unit.module}-`.length)]
    if (!lines) return unit
    const subquestions = inventoryQuestions[unit.id]
    const questions = subquestions && unit.table?.questions?.map((question, index) => ({
      ...question, wording: { normal: question.prompt, falc: subquestions[index]! },
    }))
    return { ...unit, wording: { normal: unit.prompt, falc: lines.join('\n') },
      ...(questions && { table: { ...unit.table!, questions } }) }
  })
}
