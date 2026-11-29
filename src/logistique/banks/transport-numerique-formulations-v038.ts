import type { LogistiqueUnit } from '../approved-banks'

const reviewedPrompts: Readonly<Record<string, readonly [normal: string, falc: string]>> = {
  'log-606-maths-v005-rplp-1': [
    'Pour le calcul de la RPLP, le camion représente 18 t sur un trajet de 312 km. Calculez le nombre de tonnes-kilomètres.',
    'La RPLP est une redevance pour les poids lourds.\nLe camion représente 18 tonnes.\nIl roule 312 km.\nCombien de tonnes-kilomètres cela fait-il ?',
  ],
  'log-606-maths-v005-rplp-2': [
    'Pour l’exercice, la RPLP est de CHF 0,025 par tonne-kilomètre. Quelle redevance paie-t-on pour 18 t sur 312 km ? Arrondissez au centime.',
    'Le camion représente 18 tonnes et roule 312 km.\nLe tarif fictif est de CHF 0,025 par tonne-kilomètre.\nCalculez la RPLP en francs.\nGardez deux chiffres après la virgule.',
  ],
  'log-606-maths-v005-rplp-3': [
    'Un même camion de 18 t peut parcourir 312 km ou 245 km. Le tarif fictif de la RPLP est de CHF 0,025 par tonne-kilomètre. Combien coûte le trajet long de plus en RPLP ? Arrondissez au centime.',
    'Le camion représente 18 tonnes sur chaque trajet.\nUn trajet fait 312 km, l’autre 245 km.\nLe tarif fictif est de CHF 0,025 par tonne-kilomètre.\nQuelle est la différence de RPLP entre les deux trajets ? Gardez deux chiffres après la virgule.',
  ],
  'log-606-maths-v005-rplp-4': [
    'Pour 312 km, la RPLP s’élève à CHF 140,4 avec le tarif fictif de CHF 0,025 par tonne-kilomètre. Quelle masse en tonnes a servi au calcul ?',
    'Le camion roule 312 km.\nLa RPLP coûte CHF 140,4.\nLe tarif d’exercice est de CHF 0,025 par tonne-kilomètre.\nCombien de tonnes ont été comptées ?',
  ],
  'log-606-maths-v005-rplp-5': [
    'Calculez la RPLP des deux trajets au tarif fictif de CHF 0,025 par tonne-kilomètre. Le premier trajet fait 312 km avec 18 t et le second 245 km avec 22 t. Ajoutez CHF 35 de frais fixes une seule fois. Donnez le total au centime.',
    'Le premier camion représente 18 tonnes sur 312 km.\nLe second représente 22 tonnes sur 245 km.\nLe tarif fictif est de CHF 0,025 par tonne-kilomètre.\nAjoutez CHF 35 de frais fixes pour les deux trajets ensemble.\nQuel est le coût total au centime ?',
  ],
  'log-801-maths-v005-gtin-1': [
    'Dans ce GTIN-13, la clé est le dernier chiffre. Avant la clé, les chiffres aux positions impaires totalisent 25 et ceux aux positions paires totalisent 34. Calculez la somme pondérée avec les coefficients 1 et 3, respectivement.',
    'Ignorez le dernier chiffre du code GTIN-13.\nC’est la clé.\nLes chiffres aux places impaires donnent 25.\nLes chiffres aux places paires donnent 34.\nCalculez la somme pondérée. Utilisez le coefficient 1 pour les places impaires et le coefficient 3 pour les places paires.',
  ],
  'log-801-maths-v005-gtin-2': [
    'La somme pondérée des chiffres d’un GTIN-13 avant la clé vaut 127. Quelle clé faut-il ajouter pour atteindre le prochain multiple de dix ?',
    'Pour contrôler le GTIN-13, la somme doit être un multiple de dix.\nAvant d’ajouter la clé, la somme vaut 127.\nQuel chiffre devez-vous ajouter pour atteindre ce multiple ?',
  ],
  'log-801-maths-v005-gtin-3': [
    'La somme pondérée d’un GTIN-13 avant la clé vaut 127. La clé saisie est 6. Le total obtenu avec cette clé est-il un multiple de dix ?',
    'Pour ce GTIN-13, la somme avant la clé vaut 127.\nLa clé saisie est 6.\nAjoutez la clé à la somme.\nLe résultat est-il un multiple de dix ?',
  ],
  'log-801-maths-v005-gtin-4': [
    'Dans un lot de 140 codes, 9 échouent au contrôle de la clé. Quel pourcentage passe ce contrôle ? Arrondissez à deux décimales.',
    'Vous vérifiez la clé de 140 codes.\nPour 9 codes, la clé est incorrecte.\nQuel pourcentage a une clé correcte ? Donnez deux chiffres après la virgule.',
  ],
  'log-801-maths-v005-gtin-5': [
    'Au moins 95 % des 140 lectures doivent passer le contrôle de la clé. Quel est le nombre maximal de lectures qui peuvent échouer ?',
    'Vous vérifiez 140 codes.\nAu moins 95 % doivent avoir une clé correcte.\nCombien de codes au maximum peuvent avoir une clé incorrecte ?',
  ],
  'log-801-maths-v005-placement-1': [
    'Le fichier d’étiquettes compte 21 pages. Vous en imprimez 8 exemplaires en recto, sur une seule face par feuille. Combien de feuilles faut-il ?',
    'Le fichier contient 21 pages.\nVous imprimez 8 exemplaires.\nVous imprimez une seule page par feuille.\nCombien de feuilles faut-il en tout ?',
  ],
  'log-801-maths-v005-placement-2': [
    'Imprimez 8 exemplaires de 21 pages chacun en recto verso, en commençant chaque exemplaire sur une nouvelle feuille. Combien de feuilles faut-il au total ?',
    'Il faut 8 exemplaires de 21 pages.\nVous imprimez sur les deux faces des feuilles.\nChaque exemplaire commence sur une nouvelle feuille.\nCombien de feuilles faut-il en tout ?',
  ],
  'log-801-maths-v005-placement-3': [
    'Vous ajoutez une annexe de 5 pages après les 21 pages du fichier d’étiquettes. La numérotation part de 1 et continue dans l’annexe. Quel est le numéro de la dernière page ?',
    'Le fichier compte 21 pages numérotées à partir de 1.\nVous ajoutez 5 pages à la fin.\nVous continuez les numéros.\nQuel numéro porte la dernière page ?',
  ],
  'log-801-maths-v005-placement-4': [
    'Vous avez 21 étiquettes à répartir sur des planches de 4. Combien de planches faut-il, même si vous ne remplissez pas la dernière ?',
    'Il faut placer 21 étiquettes.\nUne planche peut porter 4 étiquettes.\nComptez aussi la dernière planche si elle n’est pas pleine.\nCombien de planches faut-il ?',
  ],
  'log-804-maths-v005-format-1': [
    'Le fichier affiche 09/04/2026 dans l’ordre jour, mois, année. Écrivez la même date dans l’ordre mois, jour, année.',
    'Le fichier affiche 09/04/2026.\nLe premier nombre indique le jour.\nÉcrivez la date en chiffres.\nMettez d’abord le mois, puis le jour, puis l’année.',
  ],
  'log-804-maths-v005-format-2': [
    'Dans deux fichiers, les dates correspondent aux jours 9 et 18 du même mois. Combien de jours séparent ces deux dates ?',
    'Le premier fichier date du 9.\nLe deuxième date du 18.\nC’est le même mois.\nCombien de jours y a-t-il entre ces dates ?',
  ],
  'log-804-maths-v005-format-3': [
    'L’import affiche 327.46 CHF avec un point décimal. Exprimez ce montant en centimes de franc.',
    'Le fichier écrit 327.46 CHF avec un point.\nLe point sépare les francs et les centimes.\nCombien de centimes cela fait-il ?',
  ],
  'log-804-maths-v005-format-4': [
    'Deux fichiers affichent les montants CHF 327.46 et CHF 214,50 avec des séparateurs différents. Additionnez-les et écrivez le total en francs avec une virgule décimale.',
    'Un fichier indique 327.46 francs.\nLe point des décimales vaut une virgule.\nL’autre fichier indique 214,50 francs.\nAdditionnez les deux montants.\nÉcrivez le total avec une virgule.',
  ],
  'log-804-maths-v005-fichiers-5': [
    'Le dossier de formation occupe 216 Mo. Avec la règle d’exercice 1 Go = 1 000 Mo, exprimez sa taille en Go à trois décimales.',
    'Le dossier prend 216 Mo.\nDans cet exercice, 1 Go vaut 1 000 Mo.\nConvertissez la taille du dossier en Go.\nÉcrivez trois chiffres après la virgule.',
  ],
  'log-805-maths-v005-tirage-1': [
    'Le rapport Word compte 17 pages. Vous en imprimez 8 exemplaires en recto. Combien de feuilles faut-il ?',
    'Le rapport compte 17 pages.\nVous imprimez 8 exemplaires.\nVous imprimez sur une seule face par feuille.\nCombien de feuilles faut-il ?',
  ],
  'log-805-maths-v005-images-1': [
    'Une page Word mesure 210 mm de large. Les marges gauche et droite mesurent 20 mm chacune. Quelle largeur reste au texte et aux images ?',
    'La page fait 210 mm de large.\nGardez 20 mm libres de chaque côté.\nQuelle largeur reste entre les marges ?',
  ],
  'log-805-maths-v005-tirage-2': [
    'Vous imprimez 8 exemplaires du rapport de 17 pages en recto verso. Chaque exemplaire commence sur une nouvelle feuille. Combien de feuilles faut-il au total ?',
    'Il faut 8 exemplaires de 17 pages.\nVous imprimez sur les deux faces des feuilles.\nChaque exemplaire commence sur une nouvelle feuille.\nCombien de feuilles faut-il ?',
  ],
  'log-805-maths-v005-images-2': [
    'La page Word mesure 297 mm de haut. La marge du haut et celle du bas mesurent 21 mm chacune. Calculez la hauteur disponible entre les marges.',
    'La page fait 297 mm de haut.\nVous gardez une marge de 21 mm au-dessus et au-dessous du texte.\nQuelle hauteur reste pour le texte et les images ?',
  ],
  'log-805-maths-v005-tirage-3': [
    'Le rapport de 17 pages reçoit une annexe de 5 pages. La numérotation part de 1 et continue dans l’annexe. Quel numéro porte la dernière page ?',
    'Le rapport a 17 pages numérotées à partir de 1.\nVous ajoutez 5 pages après le rapport.\nContinuez les numéros.\nQuel est le dernier numéro ?',
  ],
  'log-805-maths-v005-images-3': [
    'Le cadre utile du rapport mesure 170 mm sur 255 mm. Calculez son aire en cm² avec 1 cm² = 100 mm².',
    'Le cadre fait 170 mm de large et 255 mm de haut.\nCalculez son aire en mm².\nPuis donnez le résultat en cm².\nPour passer en cm², 100 mm² valent 1 cm².',
  ],
  'log-805-maths-v005-tirage-4': [
    'Placez les 17 éléments du dossier sur des planches de 3 éléments maximum. Combien de planches faut-il, en comptant la dernière même si elle est incomplète ?',
    'Vous avez 17 éléments à placer.\nUne planche peut recevoir 3 éléments.\nComptez aussi la planche qui n’est pas pleine.\nCombien faut-il de planches ?',
  ],
  'log-805-maths-v005-images-4': [
    'L’image mesure 84 mm de large sur 53 mm de haut. Dans Word, vous doublez sa largeur en conservant les proportions. Quelle hauteur l’image atteint-elle ?',
    'L’image fait 84 mm de large et 53 mm de haut.\nVous voulez une image deux fois plus large.\nVous gardez la même forme.\nQuelle sera sa hauteur ?',
  ],
  'log-805-maths-v005-tirage-5': [
    'Lors d’un contrôle, vous écartez 4 pages sur les 17 du rapport. Quel pourcentage peut être imprimé ? Arrondissez à deux décimales.',
    'Le rapport contient 17 pages.\nVous n’en imprimez pas 4.\nQuel pourcentage des pages pouvez-vous imprimer ? Donnez deux chiffres après la virgule.',
  ],
  'log-806-maths-v005-formules-1': [
    'De B2 à B5, le relevé Excel contient 43, 59, 36 et 62 colis. Écrivez la formule utilisant SOMME et calculez le total.',
    'Dans Excel, les cellules B2 à B5 contiennent 43, 59, 36 et 62.\nCes nombres comptent les colis.\nÉcrivez la formule avec SOMME.\nDonnez le nombre total de colis.',
  ],
  'log-806-maths-v005-format-1': [
    'Excel affiche 07/05/2026 dans l’ordre jour, mois, année. Écrivez la même date dans l’ordre mois, jour, année.',
    'Excel affiche 07/05/2026.\nLe premier nombre indique le jour.\nÉcrivez la date en chiffres.\nMettez d’abord le mois, puis le jour, puis l’année.',
  ],
  'log-806-maths-v005-formules-2': [
    'Les cellules B2 à B5 contiennent 43, 59, 36 et 62. Écrivez la formule Excel qui renvoie le maximum et indiquez le résultat.',
    'Dans Excel, les cellules B2 à B5 contiennent 43, 59, 36 et 62.\nQuel est le plus grand nombre ? Écrivez aussi la formule Excel pour le trouver.',
  ],
  'log-806-maths-v005-format-2': [
    'Deux dates importées dans Excel correspondent aux jours 7 et 22 du même mois. Combien de jours séparent ces dates ?',
    'Une date indique le jour 7.\nL’autre indique le jour 22 du même mois.\nCombien de jours y a-t-il entre les deux dates ?',
  ],
  'log-806-maths-v005-formules-3': [
    'Les cellules B2 à B5 contiennent 43, 59, 36 et 62. Écrivez la formule de la moyenne et donnez le résultat arrondi à deux décimales.',
    'Dans Excel, les cellules B2 à B5 contiennent 43, 59, 36 et 62.\nÉcrivez la formule qui calcule leur moyenne.\nDonnez la moyenne avec deux chiffres après la virgule.',
  ],
  'log-806-maths-v005-format-3': [
    'Le fichier importé dans Excel affiche 418.75 CHF avec un point décimal. Exprimez ce montant en centimes de franc.',
    'Le fichier montre 418.75 CHF.\nLe point sépare les francs et les centimes.\nCombien de centimes cela fait-il ?',
  ],
  'log-806-maths-v005-formules-4': [
    'Dans Excel, B2 contient 43, B3 contient 59 et E1 contient le prix unitaire de CHF 4. La cellule C2 contient =B2*$E$1. Quelle formule obtient-on en la recopiant vers C3 ? Quel est son résultat ?',
    'Excel affiche 43 en B2 et 59 en B3.\nLe prix de CHF 4 est en E1.\nEn C2, la formule est =B2*$E$1.\nLes signes $ gardent la référence du prix fixe.\nQuelle formule voyez-vous après la copie vers C3 ? Quel montant donne-t-elle ?',
  ],
  'log-806-maths-v005-format-4': [
    'Deux colonnes importées affichent CHF 418.75 et CHF 209,50. Additionnez ces montants. Écrivez le total en francs avec une virgule décimale.',
    'Une colonne indique 418.75 francs.\nLe point des décimales vaut une virgule.\nL’autre colonne indique 209,50 francs.\nAdditionnez les deux montants.\nÉcrivez le total avec une virgule.',
  ],
  'log-807-maths-v005-duree-1': [
    'Un commentaire de 26 s accompagne chacune des 9 diapositives. Combien de secondes durent les commentaires ensemble, avant d’ajouter les transitions ?',
    'Le diaporama contient 9 diapositives.\nVous parlez pendant 26 secondes pour chacune.\nComptez seulement le temps où vous parlez.\nCombien de secondes cela fait-il ?',
  ],
  'log-807-maths-v005-support-1': [
    'Le support de présentation compte 19 pages. Vous imprimez 6 exemplaires en recto. Combien de feuilles faut-il ?',
    'Le document compte 19 pages.\nIl faut 6 exemplaires.\nVous imprimez sur une seule face de chaque feuille.\nCombien de feuilles faut-il ?',
  ],
  'log-807-maths-v005-image-1': [
    'Une diapositive mesure 280 mm de large. Vous prévoyez 18 mm de marge de chaque côté. Quelle largeur reste pour le contenu ?',
    'La diapositive fait 280 mm de large.\nGardez 18 mm de chaque côté.\nQuelle largeur reste entre les marges ?',
  ],
  'log-807-maths-v005-duree-2': [
    'Le diaporama comprend 9 diapositives. Chaque passage d’une diapositive à la suivante dure 3 s. Calculez la durée de toutes les transitions.',
    'Vous avez 9 diapositives.\nEntre deux diapositives, le changement dure 3 secondes.\nIl n’y a rien à ajouter avant la première ou après la dernière.\nCombien de secondes durent les transitions en tout ?',
  ],
  'log-807-maths-v005-support-2': [
    'Imprimez 6 exemplaires séparés du support de 19 pages en recto verso. Chaque exemplaire commence sur une nouvelle feuille. Combien de feuilles faut-il ?',
    'Le document a 19 pages.\nIl faut 6 exemplaires.\nUtilisez les deux faces des feuilles.\nCommencez chaque exemplaire sur une nouvelle feuille.\nCombien de feuilles faut-il ?',
  ],
  'log-807-maths-v005-image-2': [
    'La diapositive mesure 158 mm de haut. Ses marges haute et basse mesurent 12 mm chacune. Calculez la hauteur utile.',
    'La diapositive fait 158 mm de haut.\nGardez une marge de 12 mm au-dessus et au-dessous du contenu.\nQuelle hauteur reste pour le contenu ?',
  ],
  'log-807-maths-v005-duree-3': [
    'Le commentaire dure 234 s, les transitions 24 s et la vidéo 59 s. Indiquez la durée totale en minutes et secondes.',
    'Le commentaire dure 234 secondes.\nLes transitions durent 24 secondes.\nLa vidéo dure 59 secondes.\nAjoutez les trois durées.\nÉcrivez le total en minutes et secondes.',
  ],
  'log-807-maths-v005-support-3': [
    'Vous ajoutez une annexe de 4 pages après les 19 pages du support. Les pages sont numérotées à partir de 1 sans interruption. Quel numéro porte la dernière page ?',
    'Le support a 19 pages numérotées à partir de 1.\nVous ajoutez 4 pages à la fin.\nContinuez les numéros.\nQuel est le numéro de la dernière page ?',
  ],
  'log-807-maths-v005-image-3': [
    'La zone utile d’une diapositive mesure 244 mm sur 134 mm. Calculez son aire en cm² avec 1 cm² = 100 mm².',
    'La zone fait 244 mm de large et 134 mm de haut.\nCalculez son aire en mm².\nDonnez ensuite le résultat en cm².\nRappelez-vous que 100 mm² valent 1 cm².',
  ],
  'log-807-maths-v005-duree-4': [
    'La présentation doit tenir dans 330 s. Sa version actuelle dure 317 s. Combien de secondes séparent les deux durées ? Indiquez si la présentation est plus courte ou plus longue que le temps prévu.',
    'Vous disposez de 330 secondes.\nVotre présentation dure 317 secondes.\nCalculez la différence.\nDites si vous avez du temps en plus ou si vous dépassez la durée.',
  ],
  'log-807-maths-v005-support-4': [
    'Répartissez les 19 diapositives sur des planches de 3 diapositives maximum. Combien de planches faut-il en comptant la dernière même si elle est incomplète ?',
    'Vous avez 19 diapositives.\nUne planche peut en montrer 3.\nComptez aussi la dernière planche si elle n’est pas pleine.\nCombien de planches faut-il ?',
  ],
  'log-807-maths-v005-image-4': [
    'L’image mesure 118 mm de large et 65 mm de haut. Vous doublez sa largeur dans PowerPoint en gardant les proportions. Quelle hauteur obtient-on ?',
    'L’image fait 118 mm de large et 65 mm de haut.\nVous la rendez deux fois plus large.\nVous gardez la même forme.\nQuelle hauteur aurez-vous ?',
  ],
  'log-808-maths-v005-ressources-5': [
    'Les ressources du bloc-notes OneNote occupent 144 Mo. Dans cet exercice, 1 Go = 1 000 Mo. Indiquez la taille en Go à trois décimales.',
    'Les ressources prennent 144 Mo.\nDans cet exercice, 1 Go vaut 1 000 Mo.\nQuelle est la taille en Go ? Écrivez trois chiffres après la virgule.',
  ],
}

export function reviewLogistiqueTransportDigitalWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    const reviewed = reviewedPrompts[unit.id]
    if (unit.kind !== 'maths' || unit.wording || !reviewed) return unit
    const [normal, falc] = reviewed
    return { ...unit, prompt: normal, wording: { normal, falc } }
  })
}
