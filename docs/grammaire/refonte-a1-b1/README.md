# Grammaire FLE A1 à B1

Le [cahier avec références](Cahier-grammaire-references.pdf) et la [répartition par sous-thème](Repartition-grammaire-A1-B1.xlsx) décrivent la refonte. [Banques-grammaire.csv](Banques-grammaire.csv) réunit les deux exemples corrigés de chaque objectif. Les identifiants G001 à G191 servent de repères stables.

Les [fiches A1](Fiches-A1.pdf), leur [corrigé](Corrige-A1.pdf) et le [premier cahier modifiable](Cahier-grammaire-FLE.docx) accompagnent la première version de la matrice.

## Utiliser les exercices

Dans le générateur, choisir le niveau FLE et le sous-thème, puis **Grammaire → Grammaire en contexte**. Choisir l’objectif sous « Type d’exercice ». Ouvrir **Contenu** pour régler le nombre de questions et modifier les exercices. Vérifier la fiche élève et le corrigé avant l’impression. Cette option préserve les sélections par défaut des fiches existantes.

Les 191 objectifs ont chacun deux exercices corrigés. Les objectifs G001 à G018 ont huit exercices supplémentaires chacun, soit 526 exercices au total. Ces compléments sont conservés dans `src/fle/grammaire/contextes/variantes-a1.ts`. Ajouter les nouvelles entrées à la fin de chaque liste pour conserver les positions enregistrées dans les fiches.

## Actualiser et contrôler la banque

Après une modification du CSV, exécuter à la racine du dépôt les commandes suivantes.

```sh
python3 scripts/import-fle-contextes.py
python3 scripts/import-fle-contextes.py --check
node --test scripts/test-fle-contextes.cjs scripts/test-fle-grammaire-variantes-a1.cjs
```

Pour vérifier les fiches et les corrigés A1, A2 et B1 dans Chromium, démarrer le serveur local puis lancer `GRAMMAR_TEST_URL=http://127.0.0.1:5183 node tests/grammar/fle-contextes.mjs` en adaptant le port.
