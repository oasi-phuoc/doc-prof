# Logistique AFP et CFC

[Suivi des élèves par module](suivi-eleves/README.md) · Cahier des charges, maquette interactive et plan de test pour attribuer les fiches, suivre les réponses et vérifier les acquis.

Le [cahier des charges consolidé](cahier-des-charges.md) reprend la v2.10 fournie et les décisions de reprise jusqu’à la v2.16 au §0. Le gabarit de fiche, le générateur et les actions communes servent de référence de recette.

Pour continuer l’implémentation, ouvrir le [point de reprise du chantier](avancement-cahier-des-charges-20261126.md#reprise-du-chantier). Il indique le prochain module à illustrer, les énoncés encore à relire et les commandes qui recalculent les compteurs depuis la banque active.

## Préparation de la refonte pédagogique

Le [plan de refonte](preparation/refonte-pedagogique/README.md) décrit les repères FALC, les fiches recto verso et la relecture des questions. Il recense les 80 modules historiques et les 11 modules de distribution supplémentaires. Les activités proposées restent en préparation.

## Références

- Doc-Prof au départ de la reprise : `0a23f9287`.
- Contenus Git EPCAS : `ac2ceeae3ba7944fb4d24a7de103d41d3da98e1f`.
- L’ancien écran de préfiguration et ses preuves restent consultables dans l’historique au commit `767525134`.

## État du raccordement

Le générateur commun propose les neuf thèmes et 80 modules du CFC, ainsi que les sept thèmes et 63 modules de l’AFP. Chaque module présente six types. Objectifs et aperçu précède Théorie dans le sélecteur standard. La génération, les titres, le corrigé, la grille de calcul et les sauts manuels passent par les feuilles standard. Les recettes enregistrent la révision de la banque et contrôlent le diplôme à la lecture. L’en-tête de la fiche utilise le visuel EPCA déjà fourni et le libellé du diplôme.

La banque active permet de générer les six types des 80 modules CFC et des 63 modules AFP, soit 858 combinaisons diplôme, module et type. Les banques atteignent les volumes nominaux. Le chantier poursuit la relecture des formulations, l’illustration des glossaires et les fonctions avancées d’évaluation et d’édition. [Banque active](../../src/logistique/approved-banks.ts).

Le type Théorie propose Complet et Résumé pour les 80 modules CFC et les 63 modules AFP. La deuxième relecture a enrichi les deux versions avec 62 nouveaux visuels en couleur. Les ancrages, légendes, textes alternatifs et résumés figurent dans les [dossiers de préparation](preparation/). Les résultats par lot figurent dans le [suivi de la relecture des illustrations](avancement-cahier-des-charges-20261126.md#relecture-des-illustrations-par-chapitre).

## Sources et pilote

- L’[inventaire source](inventaire-epcas.generated.json) couvre les 80 codes. Il compte 16 emplacements sans déclaration en CFC et 7 en AFP. Les déclarations AFP présentes dans ce registre sont des candidatures à l’héritage.
- Les [sources archivées](sources-epcas/) et les [sources du 105](pilote-105/sources-epcas.json) contiennent 540 pages pédagogiques du Git de référence, avec leurs versions complètes et résumées et leurs corrigés lorsqu’ils existent. L’import a exclu 149 références historiques et consigné leurs emplacements. L’archive demeure la référence de travail pour les enrichissements.
- Le [dossier du 105](pilote-105/relecture.md) contient le projet de résumé, le glossaire reconstruit, les corrections proposées, la couverture par section et les points à arbitrer. Le Git inspecté ne fournit pas la validation pédagogique du CFC ou de l’AFP ni les éventuelles variantes publiées hors Git.
- Les cours actifs disposent de schémas originaux placés au fil de la théorie. Les sources et les empreintes figurent dans le [registre de la V2.12](preparation/references-illustrees-v002.json) et les [dossiers des modules suivants](preparation/).

L’extraction se reproduit avec `node scripts/import-logistique-epcas.mjs /chemin/vers/le/depot/epcas`. Le script lit les objets Git du commit fixé et analyse les déclarations statiques.

## Contrôles

- `npm run test:logistique` contrôle les effectifs, l’ordre des types, l’éligibilité, la déduplication et les révisions de recettes.
- `npm run test:logistique:browser` démarre un Vite local et contrôle le parcours des deux diplômes en Chromium, dont les dimensions du gabarit, la grille, le corrigé, le PDF et la réouverture d’une recette. La vérification des publications contrôle les objectifs et aperçus, les cours complets et les résumés illustrés, ainsi que la génération du PDF. Elle mesure la réserve au pied de la fiche et vérifie aussi le corrigé et l’enchaînement des calculs des modules 105 et 110.
