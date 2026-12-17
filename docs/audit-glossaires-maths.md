# Audit des glossaires d’algèbre et de géométrie

Les 33 thèmes du générateur proposent un glossaire. Les 450 entrées comprennent 46 ajouts. Une notion peut figurer dans plusieurs thèmes lorsque le contexte change. Les deux anciens thèmes de comptage restent compatibles avec les fiches enregistrées. Leurs dix entrées figurent déjà dans les nombres naturels et sont comptées une seule fois ici.

| Domaine | Thèmes | Avant | Après | Schémas | Exemples écrits |
|---|---:|---:|---:|---:|---:|
| Algèbre | 22 | 128 | 161 | 75 | 86 |
| Géométrie | 11 | 276 | 289 | 286 | 3 |
| Ensemble | 33 | 404 | 450 | 361 | 89 |

## Comment lire les illustrations

- Dans le repérage, le quadrillage garde les mêmes lettres et les mêmes nombres. Une bande horizontale montre la ligne 2. Une bande verticale montre la colonne B. Un carré délimite la case B2. Un point marque le croisement de deux lignes.
- En géométrie, le tracé met en évidence la partie étudiée. Le contour indique le périmètre, la surface colorée indique l’aire. Le rayon relie le centre du cercle à son bord.
- Pour les calculs, les suites et les expressions, un exemple chiffré met en évidence le terme étudié quand une écriture mathématique aide davantage qu’un dessin.
- Les schémas sont tracés à partir des notions pour rester nets à l’impression et possèdent un texte alternatif. Les douze cartes de l’activité distincte « Vocabulaire des formes » gardent leurs images.

## Algèbre

| Thème | Entrées | Schémas | Exemples écrits | Notions ajoutées |
|---|---:|---:|---:|---|
| Nombres naturels | 19 | 15 | 4 | Nombre pair, Nombre impair, Millier |
| Suite de nombres | 5 | 0 | 5 | Suite de nombres, Terme, Rang, Pas, Terme manquant |
| Nombres croisés | 6 | 5 | 1 | Indice, Case à remplir, Case grise, Horizontal, Vertical, Croisement |
| Priorités des opérations | 5 | 0 | 5 | Priorité, Parenthèses, Puissance, Même priorité, Étape de calcul |
| Additions | 6 | 5 | 1 | Addition posée |
| Soustractions | 6 | 4 | 2 | Vérification |
| Comparaison | 7 | 5 | 2 | Ordre croissant, Ordre décroissant |
| Estimation et arrondi | 5 | 1 | 4 | — |
| Multiplications | 6 | 2 | 4 | Double |
| Divisions | 7 | 3 | 4 | Moitié, Division exacte |
| Problèmes | 5 | 2 | 3 | — |
| Multiples et diviseurs | 6 | 2 | 4 | Commun |
| Fractions | 8 | 8 | 0 | — |
| Lecture de graphiques | 6 | 6 | 0 | Légende |
| Nombres décimaux | 7 | 2 | 5 | Partie décimale, Millième |
| Pourcentages et proportions | 5 | 1 | 4 | — |
| Nombres relatifs | 6 | 4 | 2 | Zéro |
| Puissances | 5 | 1 | 4 | Cube d’un nombre |
| Racines | 6 | 1 | 5 | — |
| Expressions algébriques | 15 | 0 | 15 | — |
| Fonctions | 13 | 7 | 6 | — |
| Équations | 7 | 1 | 6 | Vérifier une solution |

## Géométrie

| Thème | Entrées | Schémas | Exemples écrits | Notions ajoutées |
|---|---:|---:|---:|---|
| Pythagore | 8 | 6 | 2 | — |
| Formes | 40 | 40 | 0 | Milieu d’un segment, Angle plat, Angle rentrant |
| Grandeurs et mesures | 21 | 20 | 1 | Tare, Intervalle |
| Propriétés des formes | 59 | 59 | 0 | Angle rentrant, Milieu d’un segment, Corde |
| Vues solides | 20 | 20 | 0 | — |
| Conversions d’unités | 28 | 28 | 0 | — |
| Périmètres | 17 | 17 | 0 | Arc de cercle, Aire |
| Aires | 22 | 22 | 0 | Périmètre |
| Volumes | 31 | 31 | 0 | Patron du cube |
| Repérage dans le plan | 23 | 23 | 0 | Milieu |
| Isométrie | 20 | 20 | 0 | — |

## Vérifications reproductibles

- `node --test tests/math/glossary.test.mjs` vérifie les thèmes du catalogue, les définitions, la présence des exemples, les textes alternatifs et les répétitions de visuels identiques dans un thème. Le test couvre aussi les deux anciens glossaires généraux et les cartes de vocabulaire.
- `node tests/logistique/theorie-pratique-browser.mjs` charge le générateur avec Chromium, vérifie que toutes les entrées apparaissent et mesure les marges au-dessus du pied de page en A4 et double A5. Le test utilise les réglages par défaut et une marge minimale de 25 px.
- Pour une vérification visuelle après modification, comparez ligne, colonne, case et intersection. Contrôlez aussi le contour et le remplissage, les points de départ et d’arrivée des transformations et les unités écrites dans les exemples.
