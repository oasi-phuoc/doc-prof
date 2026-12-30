# Bureautique et logistique • 804 à 808

[Consulter le cahier des charges](Cahier-informatique.pdf) ou [ouvrir le répertoire des 162 activités et 53 grilles de notation](Repertoire-informatique.xlsx). Les liens du classeur fonctionnent après extraction complète de ce répertoire.

Les dossiers des [bases](Bases), de [Word](Word), d’[Excel](Excel), de [PowerPoint](PowerPoint), de [OneNote](OneNote) et les [compléments d’évaluation](Complements) contiennent les fichiers modifiables. Les [guides AFP et CFC](guides) présentent la théorie.

- Distribuer les documents 01 et les fichiers 02 avec leurs annexes et le dossier Ressources.
- Réserver les résultats 03, sorties 04 et 05 et barèmes au personnel enseignant.
- Le répertoire de notation contient l’inventaire des références. Garder ce classeur dans le dossier de l’enseignant.

Les archives d’examens sont inventoriées. Onze sujets complémentaires ont été adaptés. Les vidéos d’origine sont exclues.

## Fonctionnement dans le générateur

Dans Logistique AFP ou CFC, ouvrir le thème 800 puis **Bureautique · Exercices et évaluations**. La recherche et les filtres ne changent pas la fiche en cours. Les activités communes sont visibles dans les deux diplômes. La mention AFP ou CFC sur une série la réserve au diplôme correspondant.

Le manifeste `src/logistique/bureautique/activites.json` répertorie les dossiers. Toute nouvelle activité doit avoir un code stable et un dossier du même nom. Placer les pièces exactement au même niveau que dans les dossiers existants. Une série déjà utilisée pour une évaluation doit garder son code et ses fichiers. Créer une nouvelle série si la donnée ou le barème change.

Depuis `api/fiches`, `npm run packs` prépare les quatre ZIP locaux par activité dans le répertoire ignoré `.bureautique`. Les commandes npm de développement et de déploiement exécutent cette étape automatiquement. Le Worker sert chaque archive uniquement après contrôle du compte et du diplôme. Conserver `run_worker_first = true` et les archives hors des fichiers publics du front.

Les contrôles de contenu et d’accès s’exécutent depuis la racine avec `node --test tests/interactive/bureautique.test.mjs` après installation des dépendances de la racine et de l’API. Le parcours navigateur est dans `tests/logistique/bureautique-browser.mjs`.
