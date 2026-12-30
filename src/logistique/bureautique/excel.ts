import type { Sheet } from './index'

export const excel: Sheet[] = [
  ['excel', 'Lire une feuille de calcul', 'Un fichier Excel est un classeur. Il peut contenir plusieurs feuilles.', [
    ['Nouveau', 'Ouvre Excel et choisis Nouveau, puis Classeur vierge. Double-clique sur l’onglet Feuil1 et écris « Réception ».'],
    ['Cellule B2', 'Clique dans la colonne B, à la ligne 2. La case active s’appelle B2. Écris 12 et appuie sur Entrée.'],
    ['Barre de formule', 'Clique de nouveau sur B2. La barre de formule au-dessus de la grille montre ce que tu as saisi.'],
  ], ['Cellule B2', '12'], 'Enregistre ton classeur au format .xlsx. Un seul classeur peut réunir les feuilles Réception et Stock.'],
  ['excel', 'Saisir les quantités reçues', 'Une ligne représente un article. Les titres expliquent le contenu de chaque colonne.', [
    ['Ligne 1', 'Écris Article en A1. Appuie sur Tab. Écris Prévu en B1, Reçu en C1 et Écart en D1.'],
    ['Lignes 2 et 3', 'Saisis Bac, 12 et 10 en ligne 2. En ligne 3, saisis Caisse, 6 et 6. Laisse D2 et D3 vides.'],
    ['Accueil · Nombre', 'Sélectionne B2 à C3. Choisis Nombre dans Accueil. Affiche zéro décimale pour ces quantités entières.'],
  ], ['Prévu    Reçu', '12             10', '6                6'], 'Garde les unités dans les titres. Si tu écris « 10 bacs » dans une case, Excel risque de traiter la quantité comme du texte.'],
  ['excel', 'Mesurer un écart et le recopier', 'L’écart est la quantité reçue moins la quantité prévue. Le signe indique si des articles manquent.', [
    ['D2', 'Clique en D2. Tape le signe =. Clique en C2, tape le signe moins, puis clique en B2.'],
    ['=C2-B2', 'Appuie sur Entrée. Tu lis −2 car tu as reçu 10 bacs sur les 12 prévus.'],
    ['Poignée', 'Sélectionne D2. Fais glisser le petit carré en bas à droite jusqu’en D3. La formule devient =C3-B3.'],
  ], ['D2     −2', 'D3       0'], 'Vérifie avec le bon de livraison. Un écart de zéro signifie que la quantité reçue correspond à la quantité prévue.'],
  ['excel', 'Calculer le prix d’un lot', 'Dans une formule, l’étoile multiplie et la barre oblique divise. Les parenthèses imposent un ordre.', [
    ['B2 et C2', 'Dans une nouvelle feuille, saisis 3 en B2 pour le nombre de caisses et 4 en C2 pour le prix en francs.'],
    ['=B2*C2', 'Dans D2, écris =B2*C2 et valide avec Entrée. Le prix des trois caisses est de 12 francs.'],
    ['=(B2+2)*C2', 'Dans D3, ajoute deux caisses avant de multiplier. Tape =(B2+2)*C2 puis valide.'],
  ], ['3 × 4 = 12 CHF', '5 × 4 = 20 CHF'], 'Excel fait les multiplications avant les additions. La formule =B2+2*C2 donnerait 11. Le signe ^ sert aux puissances.'],
  ['excel', 'Additionner une colonne', 'Une plage est un groupe de cellules. C2:C3 comprend les deux quantités reçues.', [
    ['C4', 'Reviens à la feuille Réception. Clique sous les deux quantités reçues, en C4.'],
    ['Somme automatique', 'Dans Accueil, clique sur Σ. Vérifie que le cadre entoure seulement C2 et C3.'],
    ['Entrée', 'Valide =SOMME(C2:C3). Lis le total. Additionne aussi les deux quantités sur le bon.'],
  ], ['10 + 6 = 16', 'C4     16'], 'Pour faire une moyenne, utilise =MOYENNE(C2:C3). Ici, tu obtiens 8. Laisse la ligne du total hors du calcul.'],
  ['excel', 'Repérer les valeurs extrêmes', 'Excel peut donner la plus petite quantité, la plus grande et le nombre de valeurs.', [
    ['MIN et MAX', 'Saisis =MIN(C2:C3) dans une case vide. Dans la case dessous, saisis =MAX(C2:C3).'],
    ['NB et NBVAL', 'Tape =NB(C2:C3) pour compter les nombres. Utilise NBVAL pour compter toutes les cases remplies.'],
    ['Classement', 'Saisis =GRANDE.VALEUR(C2:C3;2) pour lire la deuxième plus grande quantité. Ici, elle vaut 6.'],
  ], ['MIN    6      MAX    10', 'NB      2'], 'PETITE.VALEUR part de la plus petite valeur. =RANG(C2;C2:C3;0) donne le rang de 10 du plus grand au plus petit.'],
  ['excel', 'Garder le même taux à la copie', 'Une référence absolue garde la même adresse quand la formule change de ligne.', [
    ['E1', 'Dans une feuille de prix, saisis 5 % en E1. Saisis 100 en B2 et 200 en B3.'],
    ['F4', 'En C2, écris =B2*E1. Place le curseur sur E1 dans la formule et appuie sur F4. Tu obtiens =B2*$E$1.'],
    ['Recopier', 'Valide puis recopie vers C3. Vérifie que B2 devient B3 et que $E$1 reste inchangé.'],
  ], ['100 × 5 % = 5', '200 × 5 % = 10'], 'F4 alterne entre $A$1, A$1, $A1 et A1. Un signe $ devant la lettre fixe la colonne. Devant le chiffre, il fixe la ligne.'],
  ['excel', 'Afficher un prix ou un pourcentage', 'Le format change ce que tu vois. Excel garde la valeur utilisée pour ses calculs.', [
    ['Format de cellule', 'Fais un clic droit sur une valeur et ouvre Format de cellule. Par défaut, le format est souvent Standard.'],
    ['Pourcentage', 'Saisis =945/1000 dans une case. Applique Pourcentage et affiche une décimale. Tu lis 94,5 % ou 94.5 %.'],
    ['Comptabilité', 'Dans une autre cellule, saisis 120. Choisis Comptabilité, le symbole CHF et deux décimales.'],
  ], ['Taux    94,5 %', 'Prix     120.00 CHF'], 'Le séparateur décimal dépend de la région choisie sur le PC. Il en va de même pour le séparateur des arguments des fonctions.'],
  ['excel', 'Calculer les cartons nécessaires', 'Il faut ranger 25 pièces par cartons de 12. Un carton incomplet compte aussi.', [
    ['Division', 'Dans une cellule vide, saisis =25/12. Deux cartons ne suffisent pas.'],
    ['ARRONDI.SUP', 'Dans la cellule suivante, saisis =ARRONDI.SUP(25/12;0). Le zéro demande un nombre entier. Tu obtiens 3.'],
    ['ARRONDI.INF', 'Pour connaître le nombre de cartons pleins, tape =ARRONDI.INF(25/12;0). Tu obtiens 2.'],
  ], ['2 cartons pleins', '1 carton avec une pièce'], 'Pour un prix positif en B2, =ARRONDI(B2*20;0)/20 arrondit à 5 centimes. ARRONDI.AU.MULTIPLE permet aussi de choisir un pas.'],
  ['excel', 'Afficher une alerte de livraison', 'La fonction SI choisit entre deux résultats à partir d’une condition.', [
    ['D2', 'Sur la feuille Réception, vérifie l’écart en D2. La valeur −2 indique un manque.'],
    ['E2', 'Dans E2, saisis =SI(D2=0;"Complet";"À vérifier"). Valide. La condition D2=0 est fausse.'],
    ['Recopier', 'Recopie en E3. Cette fois D3 vaut 0. Le message devient « Complet ».'],
  ], ['E2    À vérifier', 'E3    Complet'], 'Un test comme =C2<B2 donne VRAI ou FAUX. Le signe <> signifie « différent de ». Mets les mots entre guillemets dans la formule.'],
  ['excel', 'Compter seulement les manques', 'Un critère indique les lignes qui entrent dans le calcul. Un écart inférieur à zéro signale un manque.', [
    ['NB.SI', 'Dans une cellule vide, saisis =NB.SI(D2:D3;"<0"). Une seule ligne a un écart négatif.'],
    ['SOMME.SI', 'Saisis =SOMME.SI(D2:D3;"<0";C2:C3). Tu additionnes les quantités reçues sur les lignes en manque.'],
    ['Deux critères', 'Avec =NB.SI.ENS(D2:D3;"<0";C2:C3;">0"), compte les lignes incomplètes qui ont reçu au moins une pièce.'],
  ], ['Lignes en manque    1', 'Quantité reçue         10'], 'SOMME.SI.ENS commence par la plage à additionner. Ajoute ensuite chaque plage et son critère. Les plages doivent avoir la même taille.'],
  ['excel', 'Retrouver un article par son code', 'La recherche compare une référence à une liste et renvoie le nom de l’article.', [
    ['A2 et B2', 'Dans une feuille Articles, écris B12 en A2 et Bac en B2. En D2, saisis le code à chercher.'],
    ['RECHERCHEX', 'En E2, écris =RECHERCHEX(D2;A2:A9;B2:B9;"Absent"). Excel cherche le code en A et lit le nom en B.'],
    ['RECHERCHEV', 'Sur une version plus ancienne, utilise =RECHERCHEV(D2;A2:B9;2;FAUX). FAUX exige le code exact.'],
  ], ['Code    B12', 'Article    Bac'], 'Si le code manque, RECHERCHEV renvoie #N/A. SIERREUR peut afficher un message. Vérifie d’abord le code et les plages.'],
  ['excel', 'Séparer un code en deux parties', 'Une étiquette porte « GE-042 ». La première partie indique le dépôt et la seconde le casier.', [
    ['GAUCHE', 'En A2, saisis GE-042. En B2, écris =GAUCHE(A2;2). Tu retrouves GE.'],
    ['DROITE', 'En C2, saisis =DROITE(A2;3). Le résultat est 042. Le zéro reste visible.'],
    ['Assembler', 'Dans D2, écris =B2&"-"&C2 pour réunir le dépôt et le casier. Tu peux aussi utiliser CONCATENER.'],
  ], ['GE     042', 'GE-042'], 'Pour toute une colonne, utilise Données puis Convertir. Choisis le tiret comme séparateur. Vérifie l’aperçu et choisis Texte pour les codes.'],
  ['excel', 'Lire une date et une durée', 'Une date situe un contrôle dans le temps. Une durée indique le temps de travail.', [
    ['Date', 'Entre le 15 avril 2026 en A2 au format de ton poste. Applique le format Date. Vérifie le jour et le mois.'],
    ['JOUR · MOIS', 'Écris =JOUR(A2) et =MOIS(A2) dans deux cases. Tu obtiens 15 et 4. =ANNEE(A2) renvoie 2026.'],
    ['Durée [h]:mm', 'Additionne 14:00 et 12:30 dans deux cellules avec SOMME. Sur le total, choisis Format de cellule, Personnalisée puis [h]:mm.'],
  ], ['15 avril 2026', 'Total    26:30'], 'Les crochets gardent les heures au-delà de 24. Un simple format d’heure pourrait afficher 02:30.'],
  ['excel', 'Estimer une mensualité', 'La fonction VPM calcule un paiement régulier à taux fixe. Le taux et le nombre de paiements utilisent la même période.', [
    ['Montant', 'Dans B2, écris 1200 pour un prêt de 1 200 francs. Dans B3, saisis le taux annuel de 6 %.'],
    ['Durée', 'Écris 12 dans B4 pour douze versements mensuels. Divise le taux annuel par 12 dans la formule.'],
    ['VPM', 'Saisis =VPM(B3/12;B4;-B2). Le signe moins devant le capital permet de lire un paiement positif. Affiche deux décimales.'],
  ], ['12 mensualités', 'environ 103.28 CHF'], 'Ce calcul suppose un paiement en fin de mois. Il ne tient pas compte de frais supplémentaires.'],
  ['excel', 'Contrôler les calculs', 'Le mode Afficher les formules remplace les résultats par les calculs écrits dans les cellules.', [
    ['Formules', 'Dans la feuille Réception, ouvre l’onglet Formules.'],
    ['Afficher les formules', 'Clique sur Afficher les formules. Compare les adresses de D2 et D3. Elles doivent suivre chaque ligne.'],
    ['Résultats', 'Clique de nouveau sur le bouton. Compare 10 moins 12 à la valeur de D2.'],
  ], ['D2    =C2-B2', 'D3    =C3-B3'], 'Si une formule reste visible dans une seule case, vérifie le signe = et le format de la cellule. Choisis Standard et valide à nouveau.'],
  ['excel', 'Comparer les quantités par graphique', 'Un graphique en colonnes montre quelles quantités ont été reçues pour chaque article.', [
    ['Sélection', 'Sur la feuille Réception, sélectionne A1:A3. Garde Ctrl enfoncé et sélectionne aussi C1:C3.'],
    ['Insertion', 'Ouvre Graphiques recommandés. Choisis un histogramme en colonnes. Ne sélectionne pas la ligne du total.'],
    ['Titre du graphique', 'Écris « Articles reçus en avril ». Vérifie les noms et les valeurs. Déplacer le graphique permet de le mettre sur une feuille séparée.'],
  ], ['Bacs    10', 'Caisses    6'], 'Une courbe montre une évolution dans le temps. Un graphique en secteurs montre les parts d’un seul total. Les barres aident à lire les noms longs.'],
  ['excel', 'Préparer des lettres avec Excel et Word', 'Le publipostage associe une lettre type à une liste. Chaque ligne de la liste donne une lettre différente.', [
    ['Excel', 'Crée les colonnes Nom, Rue et Localité. Saisis une ligne par personne. Enregistre le classeur et ferme-le.'],
    ['Word · Publipostage', 'Ouvre ta lettre. Dans Publipostage, clique sur Sélection des destinataires, puis Utiliser une liste existante. Ouvre le classeur.'],
    ['Aperçu', 'Insère les champs de fusion. Vérifie plusieurs lettres dans Aperçu des résultats. Clique sur Terminer et fusionner.'],
  ], ['Nom      Rue      Localité', 'Martin    Quai 4    Sion'], 'Contrôle les adresses une à une. Un champ vide dans Excel peut laisser une ligne blanche dans la lettre.'],
]
