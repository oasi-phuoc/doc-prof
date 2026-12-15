# Audit des paramètres des questions

L’inventaire couvre 8 419 configurations dans 26 domaines. Il vérifie la génération, le type de contenu produit et l’éditeur disponible dans chaque format. Pour « Lire un plan ou une carte », il vérifie chaque plan proposé dans les modes lettres et chiffres et chiffres uniquement.

Les 80 configurations générées sans éditeur de questions en A4 sont des mémos sonores. Les 13 supports de Logistique PQ sans questions sont des documents de situation professionnelle. Les 39 configurations masquées et l’entrée de vocabulaire sans activité sont comptées dans l’inventaire.

| Domaine | Configurations | Générées | Sans éditeur dédié en A4 | Sans éditeur dédié en A5 |
| --- | ---: | ---: | ---: | ---: |
| Alicia | 1 | 1 | 0 | 0 |
| ACM | 920 | 920 | 0 | 920 |
| Algèbre | 364 | 364 | 0 | 0 |
| Alphabétisation | 908 | 908 | 40 | 40 |
| Calligraphie | 30 | 30 | 0 | 30 |
| Gattegno | 45 | 45 | 0 | 0 |
| Géométrie | 768 | 768 | 0 | 10 |
| Grammaire | 1 274 | 1 241 | 0 | 0 |
| Jeux | 288 | 288 | 0 | 288 |
| Logique | 9 | 9 | 0 | 0 |
| Logistique AFP | 441 | 441 | 0 | 0 |
| Logistique CFC | 593 | 593 | 0 | 0 |
| Évaluations Logistique | 189 | 189 | 0 | 0 |
| Logistique PQ | 17 | 4 | 0 | 0 |
| Sciences et santé | 179 | 179 | 0 | 1 |
| Société | 100 | 100 | 0 | 0 |
| Soutien français | 719 | 719 | 40 | 40 |
| Vie scolaire | 149 | 149 | 0 | 0 |
| Vocabulaire | 1 | 0 | 0 | 0 |
| TCF CSC | 42 | 42 | 0 | 1 |
| TCF CFR | 34 | 33 | 0 | 1 |
| TCF B1 | 28 | 26 | 0 | 1 |
| TCM CSC | 25 | 25 | 0 | 20 |
| TCM CFR | 29 | 29 | 0 | 27 |
| TPF | 100 | 97 | 0 | 3 |
| TPM | 1 166 | 1 166 | 0 | 851 |

## Réglages raccordés

- « Lire et placer dans un repère » et « Reconnaître les cadrans et les axes » permettent de modifier l’abscisse et l’ordonnée de chaque point. Le repère et le corrigé se recalculent ensemble. Les points compatibles sont conservés lors d’un changement de taille ou de quantité.
- Le réglage du nombre de points donnés, le côté des carrés et la présentation du plan sont enregistrés avec l’activité. Les tailles historiques peuvent encore être lues dans les fiches enregistrées.
- En A4, les collections de dénombrement disposent des mêmes réglages dans les activités TPM et en algèbre.
- Les écoutes d’anatomie ouvrent l’éditeur des questions et de leur corrigé. Modifier la quantité conserve les questions verrouillées et actualise les références aux pistes. Le vocabulaire de la pharmacie ouvre son éditeur de contenu.
- La régénération s’applique au bloc choisi. L’état du bouton tient compte des questions de grammaire verrouillées et des questions disponibles dans leur banque.

## Vérifications

Les tests automatisés couvrent l’alignement des questions, la taille du repère, le nombre de points donnés, la rotation en A4 et l’édition des écoutes Santé. Un essai de régénération sur une fiche à deux activités vérifie que le second tirage est conservé. Les éditeurs disponibles en A5 restent à compléter dans les domaines indiqués dans le tableau.

```sh
node scripts/audit-mode-libre.mjs /tmp/audit-parametres-questions types
```

Le rapport `audit-types.json` contient les identifiants des activités, le résultat de génération, les champs produits et le profil d’édition reconnu selon le format.
