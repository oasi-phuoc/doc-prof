# Suivi de la refonte du mode Libre

**Mise à jour le 5 décembre 2026**

Le générateur ouvre directement l’éditeur complet, y compris pour les anciennes fiches enregistrées. L’aperçu occupe le tiers gauche et les paramètres les deux tiers droits, avec des minimums de 340 px et 480 px. Sous 900 px, les commandes Aperçu et Édition donnent accès aux deux vues. Le panneau droit réunit les paramètres de l’activité, les commandes de génération, la mise en page et l’en-tête.

Le double A5 utilise le même espace de travail. Les éditeurs qui prennent en charge les deux moitiés permettent de choisir la mini-fiche à modifier. Les commandes interactives de placement dans un repère restent disponibles en A4. Les recettes historiques de repérage gardent leurs formes, leurs points et leurs questions dans le PDF double A5.

Sur grand écran, le panneau regroupe Domaine, Thème et Type d’exercice sur une ligne, puis Niveau, Questions et Colonnes sur la suivante selon l’activité. Les calculs en ligne s’affichent par deux lorsque le panneau est assez large. La recette de présentation couvre les largeurs de 320 à 2 560 px et le passage entre les deux formats d’impression. [Recette navigateur](../../tests/mode-libre/layout-browser.mjs)

- [Cahier des charges validé — V1.2](cahier-des-charges.md)
- [Référence du code consulté pour la publication](https://github.com/oasi-phuoc/doc-prof/commit/c24a995b76c68c284b2614e113120cdb2873ba81)
- [Cahier des charges Logistique V2.13](../logistique/cahier-des-charges.md) et [suivi Logistique](../logistique/avancement-cahier-des-charges-20261126.md)

## Prérequis Cloudflare

Le 26 novembre, le Worker `clairfle-fiches` a répondu HTTP 200 à `/health`, avec les vérifications d’accès administrateur et de schéma positives. D1 enregistre les trois migrations `0001_fiches.sql`, `0002_personal_accounts.sql` et `0003_admin_accounts.sql`. La requête préalable CORS depuis le site a répondu HTTP 204.

La recette en production a vérifié 22 réponses HTTP sur deux comptes synthétiques, dont un avec les droits Logistique AFP et CFC. Elle couvre la création par l’administrateur, le rejet d’un formulaire incomplet ou invalide, la connexion, le refus d’un doublon, les droits, l’enregistrement et l’isolation des fiches, le retrait d’un domaine et la révocation des sessions. Le nettoyage des deux comptes et des fiches de recette a été vérifié. Les suites locales du serveur et du script de déploiement ont également passé 18 tests. Le parcours et les commandes de vérification figurent dans la [documentation des comptes](../comptes/installation.md).

Dans Chrome, la recette du site de production a vérifié la connexion administrateur, l’ouverture de **Comptes enseignants**, la création depuis **Créer le compte** (HTTP 201) et la connexion du compte créé depuis **Mon compte** (HTTP 200). Le compte synthétique de ce test a également été supprimé.

## Avancement par lot

| Lot | État | Preuve ou étape suivante |
|---|---|---|
| Prérequis comptes | Validé en production | Recette Cloudflare, contrôle D1 et tests des comptes ci-dessus. |
| Cahier des charges | V1.2 validée | Exigences, arbitrages et critères de réception approuvés et publiés. |
| L0 — Inventaire exécutable | Actualisé | L’inventaire des profils couvre tous les contextes générables en A4. Le rapport identifie les cinq variantes dont la banque ne fournit aucune série complète avec les médias requis. Les rapports historiques restent disponibles pour les [types](audit-types.md), les [comparaisons écran et PDF](audit-controles.md) et les [recettes](audit-recettes.md). |
| L1 — Générateur et contrats d’état | En cours | Panneau unique, géométrie, listes identifiées et verrous vérifiés sur l’Algèbre. Historique et reprise locale par compte et par fiche. Étendre les preuves aux autres profils et aux droits individuels. |
| L2 — Pilotes | En cours | Calcul en ligne, CE avec support commun et CO 1 avec QCM illustrés. Édition et correction testées sur les trois pilotes. Étendre les preuves de reprise et de verrouillage par forme. |
| L3 — Mathématiques et tests | En cours | Les contextes générables de mathématiques et de Logique ont un profil Libre en A4. Les parcours TPM et TCM vérifient les copies personnalisées et la conservation du barème standard. Les effets des réglages et la précision papier restent à documenter par variante. |
| L4 — Autres profils imprimables | En cours | Les 707 contextes d’Alphabétisation, les 45 contextes de Gattegno et les contextes générables de Soutien FR sont raccordés en A4, ainsi que la calligraphie et les cartes. Poursuivre les vérifications par profil et par format papier. |
| L5 — Grammaire et TCF/TPF | En cours | Les dix présentations graduées de grammaire et les activités CO, CE, PE et PO ont un profil A4. Les recettes vérifient le choix des supports et des questions, le focus après régénération et les barèmes lors d’un remplacement de piste. La preuve de chaque forme et barème reste à étendre. |
| L6 — Société et Logistique AFP/CFC | En cours | Les fiches de Société gardent leur type pendant la génération. Les quatre compétences et le lexique ont des éditeurs dédiés. Les références de Logistique sont éditables en A4. Poursuivre la vérification des activités mixtes et des mesures papier. |
| L7 — Cas d’échec et ergonomie avancée | En cours | Reprise, isolation, conflit entre onglets et quota vérifiés. La persistance des médias est vérifiée avec le Worker et D1 locaux. Les parcours de calcul couvrent les espacements par activité, la sélection et les actions en série. |
| L8 — Réception complète | En cours | Voir les résultats de la réception ci-dessous. La couverture exhaustive des réglages, les essais avec des formateurs et un lecteur d’écran, et la réouverture d’une fiche avec média sur un second appareil en production restent à compléter. |

À chaque lot, inscrire le commit vérifié, les commandes et leurs résultats, les liens vers les preuves et les éventuels cas bloqués. L’état « validé » correspond à une condition de sortie démontrée.

### Réception du 30 novembre

Les audits `types` et `recettes` portent sur `db25071`. Le parcours de sélection TCF passe sur ce code. TypeScript et la compilation Vite passent aussi sur `6518aaf`, qui intègre les tutoriels vidéo ACM publiés ensuite sur `origin/main`.

| Critères | Vérifications |
|---|---|
| CAP-01, SAVE-02 | Sur 5 473 contextes, les 5 433 générables ont un profil A4, dont 618 en aperçu pilote. L’audit génère aussi 118 pages des évaluations standard. L’audit `recettes` rouvre les 14 fiches témoins, dont les anciens formats de calligraphie et de grammaire, les migrations TCF et TCM et les deux diplômes de Logistique. |
| UI-01 à UI-05, EDIT-01, UX-03 et UX-04 | L’audit `controles` retrouve les mêmes dimensions d’aperçu, questions et textes PDF dans les 11 parcours A4 avant et après l’ouverture de Libre. Le bouton reste désactivé sur les deux parcours double A5. La recette de [mise en page](../../tests/mode-libre/layout-browser.mjs) couvre neuf largeurs A4. La recette [d’accessibilité](../../tests/mode-libre/accessibility-browser.mjs) vérifie le clavier, le toucher, les infobulles et sept états avec axe-core. |
| EDIT-05, EDIT-07, AUDIO-01, SCORE-01 | La [recette de sélection](../../tests/mode-libre/tcf-selection-browser.mjs) couvre le choix des supports CO, CE, PE et PO, le choix des questions et leur ordre dans les CO, ainsi que les documents de grammaire. Pour le CO « Situations », le remplacement d’un dialogue conserve la transcription adaptée d’une autre piste, les leurres compatibles et le barème individuel après réouverture. |
| EDIT-07, LOCK-01, LOCK-03 et CHECK-02 | Trois recettes vérifient le [focus après régénération](../../tests/mode-libre/grammar-math-browser.mjs) en grammaire, les [tirages et copies de questions verrouillées](../../tests/logistique/libre-locking-browser.mjs) en Logistique et la [reprise de saisie incomplète](../../tests/mode-libre/draft-browser.mjs) après enregistrement. |
| MEDIA-01 à MEDIA-03, DRAFT-04, SAVE-04 et SAVE-05 | La [recette des médias](../../tests/mode-libre/media-browser.mjs) passe avec le Worker et D1 locaux. Elle couvre le cadrage, la réouverture depuis une seconde session, le refus d’un autre compte, un échec réseau, la reprise après renouvellement de session et le blocage du PDF corrigé avant validation. |
| PERF-01 | Exécuté seul dans Chromium, l’audit `performances` mesure au 95ᵉ centile 60,24 ms sur une fiche de huit additions, 566,4 ms jusqu’au chargement du segment sur la règle graduée et 77,33 ms pour l’édition d’un atelier illustré de deux pages. Le focus reste dans le champ sur les 48 saisies. L’addition a atteint 194,09 ms au premier passage, avec une autre recette Chromium en cours. |
| REG-01, SEC-01 | Les parcours de personnalisation des évaluations de mathématiques et de français réussissent. Chromium vérifie les [formes CO et les corrigés CE](../../tests/interactive/tcf-formats-browser.mjs) pour TCF CSC, TCF CFR et TPF. Les suites [des formats TCF](../../tests/interactive/tcf-layout-settings.test.mjs) et [des accès aux fiches](../../tests/interactive/fiches-access.test.mjs) passent respectivement neuf et dix tests, dont l’isolation des comptes et les refus d’accès du Worker. |

Le second contexte Chromium vérifie le parcours logiciel de SAVE-04. La réouverture sur un second appareil physique avec le service de production reste à vérifier. CAP-03 demande encore un essai à deux valeurs pour chacun des contrôles applicables et un cas où il doit être absent. Les essais avec un lecteur d’écran et avec des formateurs complètent les vérifications automatiques d’accessibilité et d’ergonomie.

### Effets des réglages du 2 décembre

Pour CAP-03, `tests/mode-libre/settings-effects-browser.mjs` vérifie deux valeurs du nombre de colonnes, de l’espacement des rangées et de l’espacement des colonnes. Le parcours mesure la position des additions dans l’aperçu et la version imprimable et vérifie que le second exercice de la page garde son contenu et ses espacements. L’espacement des rangées disparaît pour une seule rangée de calculs. Les valeurs réapparaissent lorsqu’on rétablit la grille qui les utilise. Le même test vérifie l’absence de quantité et de colonnes sur une théorie et mesure l’espacement à l’intérieur d’un tableau de syllabes de Soutien FR.

La mise en page et l’accessibilité s’appuient sur une fiche d’additions explicite. Le parcours de mise en page passe sur neuf largeurs A4 et deux configurations double A5. Le parcours d’accessibilité passe sur sept états. La recette des médias repasse avec le Worker local, les quatre migrations D1 et deux sessions Chromium. Elle vérifie l’isolation par compte et la reprise du brouillon après une coupure de synchronisation. La matrice CAP-03 reste à étendre aux autres réglages.

### Panneau d’activité et réglages applicables

La bascule conserve le même panneau de gauche. Le mode Libre ajoute l’édition, l’historique et les réglages repliables de présentation des questions, de mise en page et d’en-tête. Les formats de réponse, sauts de page et commandes de grille du bloc actif apparaissent dans ce panneau. L’aperçu garde la même largeur dans les deux modes. Sur téléphone, la bascule Édition / Aperçu conserve l’activité en cours.

**Présentation du contenu** permet de renommer une activité qui possède un en-tête d’exercice. **Espacement de l’activité** permet de régler la hauteur des lignes de réponse lorsqu’elles sont présentes dans la fiche. Les deux réglages s’appliquent au bloc en cours et peuvent être réinitialisés ou annulés. Le parcours `tests/mode-libre/settings-effects-browser.mjs` en vérifie l’effet à deux valeurs dans l’aperçu et le rendu imprimable, ainsi que la réouverture de la fiche et l’accès au réglage de hauteur à 390 px.

En mode simple, une liste à une seule valeur disparaît et les réglages de quantité ou de difficulté suivent les capacités du générateur. Les plages numériques, les modèles de calligraphie et la personnalisation du contenu des jeux sont accessibles dans le mode Libre. Les bornes et les niveaux des types de mathématiques ont été comparés sur trois graines fixes, avec le même contexte de génération. Les réglages de contenu et de présentation qui dépendent d’un support sont affichés selon les unités effectivement rendues.

`tests/mode-libre/layout-browser.mjs` couvre neuf largeurs en A4 et deux en double A5, de 320 à 2 560 px. Le parcours vérifie le maintien du panneau, la visibilité des réglages selon l’activité, l’application des options d’impression et d’en-tête et leur annulation. `tests/mode-libre/structured-browser.mjs` vérifie aussi les sauts de page et l’import d’images initiés dans le panneau.

#### Aide contextuelle des réglages

Les indications de quantité, de taille, de colonnes, de saut et de tirage sont accessibles depuis un bouton d’aide près du réglage concerné. Elles s’ouvrent après 600 ms de survol, dès le focus clavier et au toucher. Échap les ferme en laissant le focus sur le bouton. L’infobulle s’affiche au-dessus ou au-dessous du réglage selon la place disponible. Les totaux, les alertes de débordement et les limites de la banque restent visibles quand ils s’appliquent.

`tests/mode-libre/accessibility-browser.mjs` vérifie le délai, l’absence de déplacement de la mise en page, le retour du focus et l’ouverture tactile à 320 px. Le parcours vérifie aussi l’absence de l’aide dans la zone imprimable et passe sept audits axe-core, dont celui de l’infobulle ouverte.

#### Navigation au clavier et au toucher

Les listes annoncent le champ et sa valeur. Les flèches parcourent les options disponibles, Début et Fin ouvrent l’accès aux extrémités, et Échap ramène le focus au champ. Les boutons de retrait des pages et exercices sont distincts des boutons de sélection. En mode Libre, le défilement de l’aperçu est accessible au clavier. Le retour depuis l’aperçu sur téléphone restaure le dernier champ, et la fermeture du panneau revient au bouton Mode libre.

`tests/mode-libre/accessibility-browser.mjs` vérifie ces parcours et passe six audits axe-core WCAG 2.2 AA à 1 366 px et 320 px. Les états testés couvrent notamment les listes ouvertes au clavier, le verrou annoncé et l’aperçu tactile. Les vérifications avec un lecteur d’écran et des formateurs restent ouvertes.

Les 14 recettes témoins se rouvrent sur le lot accessibilité. La suite Logistique passe 69 tests de génération et de compatibilité des recettes. `tests/logistique/published-browser.mjs 105 405` vérifie l’impression des cours et des résumés illustrés pour les deux diplômes. Le contrôle de pagination de Grammaire passe sur 618 variantes avec conservation de l’ordre, des supports et des sauts manuels. Le parcours historique du lot Action vérifie encore une répartition automatique des longues fiches, alors que la pagination active repose sur les sauts posés par l’enseignant. [Décision de pagination en Grammaire](../grammaire/implementation/pagination-manuelle-20261124.md)

Sur `ff7c805f`, l’audit `types` compte 5 073 contextes générables sur 5 113. Chacun dispose d’un profil Libre en A4. L’audit `controles` compare 11 parcours A4 et constate des dimensions d’aperçu et des textes PDF identiques à l’ouverture de Libre. Il vérifie aussi deux parcours double A5 où le bouton reste désactivé. Le temps de saisie jusqu’au rendu du corrigé de l’addition témoin atteint 37,26 ms au 95ᵉ centile dans Chromium. Le parcours `tests/logistique/generator-browser.mjs` couvre les deux diplômes, les évaluations, les modifications de questions et de tableaux, l’enregistrement, la réouverture et le PDF.

L’inventaire de la version intégrée `e500ef9e` compte 4 272 contextes, dont 4 233 générables avec les pilotes, 36 masqués et trois domaines en attente de contenu. Il compte 852 contextes générables à raccorder en A4 et 2 134 en double A5. Les suites unitaires de métadonnées, de génération et de droits totalisent 47 réussites. Les dix recettes témoins conservent le contenu et les données libres après réouverture.

### Références mathématiques en A4

Les 23 leçons et les deux glossaires d’algèbre et de géométrie utilisent le panneau Libre. Les leçons exposent le titre, l’objectif, le vocabulaire, les étapes, l’exemple et le schéma. Le glossaire permet de modifier les notions, leurs définitions, les exemples, les schémas et l’ordre. La quantité de notions est bornée par la banque et conserve les entrées personnalisées. Les fiches de référence ne portent pas de barème et les options de difficulté sont masquées.

Le scénario `tests/mode-libre/native-browser.mjs` vérifie sur la leçon d’addition et le glossaire de géométrie la mise à jour de la fiche, l’import et le rétablissement du schéma, l’annulation, la quantité et le contenu destiné à l’impression.

### Retrait de contenu dans les théories

Le panneau Libre propose le retrait d’un bloc principal ou d’un élément à l’intérieur d’une section. Une activité garde au moins un bloc principal. Les théories de mathématiques permettent aussi de retirer l’objectif, l’exemple, les mots et les étapes. Les sections vides sont retirées de la fiche et de l’impression. Les sauts manuels restent associés aux blocs conservés. Les actions de retrait de parties sont réservées aux types de théorie.

`node tests/mode-libre/structured-browser.mjs` couvre l’Algèbre, la Géométrie, la Grammaire, la Logistique AFP et CFC, Société et Sciences et santé. Le parcours de Grammaire vérifie le retrait avant un saut de page, l’annulation, le rétablissement et la recette après enregistrement et réouverture. Le PDF témoin présente les blocs conservés sur deux pages A4. Les témoins de glossaire vérifient la portée de la commande. L’inventaire raccorde les 12 théories de Sciences et santé et relève 483 contextes en attente sur 4 420, sans erreur de génération.

### Phrases à lire en Alphabétisation

Les 15 récits donnent accès à la consigne et au texte de chaque phrase dans le panneau Libre. Le nombre de phrases suit le récit choisi. La fiche présente le texte à lire, y compris lorsqu’elle est associée à des activités notées.

Le parcours Chromium vérifie un récit généré, une ancienne recette, l’annulation et la mise à jour du texte imprimable. L’inventaire relève 468 contextes A4 à raccorder sur 4 420 et aucune erreur de génération.

### Dictées de mots et de syllabes en Alphabétisation

Le panneau Libre permet de modifier les éléments dictés et leur consigne. Le réglage de quantité suit la capacité de la banque. Un changement de quantité conserve les éléments déjà modifiés. La fiche élève garde les lignes d’écriture et les mots attendus apparaissent au corrigé.

Le parcours Chromium couvre une dictée de syllabes et une dictée de mots issue d’un récit. Il vérifie le corrigé, la saisie vide, la quantité et l’annulation. L’inventaire raccorde 24 contextes et relève 444 contextes A4 en attente sur 4 420, sans erreur de génération.

### Phrases à remettre en ordre en Alphabétisation

Le panneau Libre permet de modifier et déplacer les mots proposés, d’ajuster la phrase attendue et de vérifier sa correspondance avec les mots. Le sujet affiche les mots et une ligne d’écriture. Le nombre de phrases suit la capacité du récit.

Le parcours Chromium vérifie le tirage, la reprise d’une ancienne recette, le déplacement des mots et la confirmation du corrigé. L’inventaire raccorde 15 contextes et relève 429 contextes A4 en attente sur 4 430, sans erreur de génération.

### Grilles de lecture et mots à entourer en Alphabétisation

Les grilles de lecture permettent de modifier les cases, le titre, l’écriture script ou cursive, la casse et le nombre de colonnes. Les grilles à entourer proposent le choix de la cible et des autres cases. Le corrigé marque les occurrences de la cible. Le réglage de quantité conserve les grilles personnalisées.

Le parcours Chromium couvre une grille de mots-outils, une ancienne grille de syllabes et une activité à entourer issue d’un récit. L’inventaire raccorde 18 contextes de lecture en grille et 24 contextes à entourer. Sur 4 430 contextes, 387 raccordements A4 restent en attente, dont 15 en Alphabétisation. Aucune erreur de génération n’est relevée.

### Alphabet, mots à former et mots à classer en Alphabétisation

Le panneau Libre recalcule l’ordre des lettres, la lettre suivante, le mot formé et le nombre de syllabes. Il permet de modifier l’exemple pour une initiale, les choix proposés et la catégorie de classement. Une saisie invalide conserve la dernière valeur imprimable. Les questions verrouillées sont conservées lors d’un nouveau tirage.

Le scénario `tests/mode-libre/structured-browser.mjs` vérifie les cinq types, dont la reprise d’anciennes recettes, le corrigé imprimable, le changement de quantité, l’annulation et la régénération ciblée. L’inventaire raccorde les 15 derniers contextes d’Alphabétisation. Les tirages de référence des 707 contextes d’Alphabétisation gardent le même contenu. Il reste 607 raccordements A4 sur 4 836 contextes recensés dans tous les domaines, sans erreur de génération.

### Syntaxe et tableaux de Gattegno en A4

Le panneau Libre permet de modifier les mots et leurs fonctions dans les sept variantes de syntaxe. Le corrigé identifie les sujets et verbes et peut marquer les compléments. Les filtres s’appliquent au prochain tirage quand des phrases ont déjà été personnalisées. Les trois tableaux permettent de modifier les couleurs et les cases affichées. Les libellés et les mots sont éditables dans les tableaux qui les affichent.

`tests/mode-libre/structured-browser.mjs` couvre les dix types, l’ouverture d’une ancienne fiche de syntaxe, la saisie invalide, le verrou et le nouveau tirage. Il vérifie aussi les cases sur la fiche imprimable, le rétablissement des réglages et la réouverture d’un tableau de mots enregistré. L’inventaire rapproche les 45 tirages de référence de Gattegno et recense dix nouveaux raccordements. Il reste 603 raccordements A4 sur 4 842 contextes recensés, sans erreur de génération.

### Activités créatrices et manuelles en A4 — 100 fiches

L’éditeur commun couvre Origami, Peinture, Collage, Quilling, Paper layering et Cartes pop-up. Le titre, la présentation, la durée, le matériel et les étapes sont éditables. Les photos restent liées à leur étape et la pagination conserve la numérotation. L’éditeur permet aussi d’importer une image et d’en modifier le texte alternatif.

`tests/mode-libre/acm.test.mjs` vérifie la génération et la relecture du contenu personnalisé dans les 100 contextes. `tests/mode-libre/acm-browser.mjs` vérifie une fiche multipage, l’import d’une image, son déplacement avec l’étape, l’annulation et la réouverture après enregistrement. Le catalogue élargi recense 5 096 contextes. Le lot passe de 657 à 557 raccordements A4 à réaliser, sans erreur de génération.

Le deuxième lot étend le même éditeur à 100 fiches de Pâte à sel, Créations saisonnières, Perspective et espace, Ombrage et Paysage en papier déchiré. La vérification des 200 recettes passe, avec un essai Chromium sur l’empreinte de feuille en pâte à sel. L’inventaire compte 457 raccordements A4 restants.

### Sciences et santé et dernier lot ACM — 100 raccordements

Le troisième lot raccorde les dix fiches de Dessin qui terminent les 210 activités manuelles. Il raccorde aussi les 90 activités de lecture, d’écoute et de production écrite ou orale du domaine Sciences et santé. Le panneau réutilise les éditeurs de documents, pistes, questions, réponses et productions. Les fiches conservent la source de leur activité, les questions sélectionnées et la pagination.

`tests/mode-libre/sante.test.mjs` vérifie les 90 recettes. `tests/mode-libre/sante-browser.mjs` couvre les quatre compétences, l’aperçu imprimable, l’annulation et la réouverture. Le parcours ACM vérifie aussi un dessin. L’inventaire compte 357 raccordements A4 restants.

### Grammaire, vocabulaire et exercices mathématiques — 100 raccordements

Le quatrième lot raccorde 30 activités de Grammaire, la fiche de vocabulaire des soins et 69 contextes de mathématiques. Chaque étape d’un parcours de grammaire a sa propre version éditable. Les cartes de vocabulaire gardent les personnalisations au passage en mode « Retrouver les mots ». Le panneau des exercices mathématiques conserve les grilles de calcul, les étapes guidées, les figures et le corrigé correspondant aux valeurs saisies.

`tests/mode-libre/grammar-math.test.mjs` vérifie les 11 parcours, les 17 banques de vocabulaire et six calculs en colonnes. `tests/mode-libre/grammar-math-browser.mjs` vérifie les étapes du parcours, les cartes verrouillées, les retenues et le changement de figure sur la fiche imprimable. L’audit compte 257 raccordements A4 restants sur 5 096 contextes, avec les mêmes tirages de référence.

### Calculs en ligne, comparaisons, dictées et tracés — 100 raccordements

Le cinquième lot rend éditables les opérandes des calculs en ligne, les termes à comparer et les données des tracés. Les éditeurs existants de dictée, de figures sur quadrillage et de plan de métro s’ouvrent directement dans le panneau Libre. Le repérage CSC permet de choisir le sens des axes et de déplacer les formes dans le tableau.

`tests/mode-libre/numeric-constructions.test.mjs` vérifie les formes générées, le recalcul et les tirages de dictées. `tests/mode-libre/numeric-constructions-browser.mjs` vérifie le calcul des fractions, une construction et les coordonnées CSC dans Chromium. L’audit compte 157 raccordements A4 restants sur 5 096 contextes et les tirages de référence restent identiques.

### Problèmes, expressions, équations et consignes — 100 raccordements

Le sixième lot raccorde les problèmes, les exercices guidés de nombres et de fonctions, les expressions, les équations et plusieurs familles de figures. Les valeurs communes sont conservées lors d’un nouveau tirage d’expression. Les consignes des tests sont éditables dans le panneau et conservent leur présentation.

`tests/mode-libre/algebra-problems.test.mjs` vérifie les corrections d’équations et d’expressions sur plusieurs niveaux et tirages, la relecture des réglages communs et les consignes TPF et TCF. `tests/mode-libre/algebra-problems-browser.mjs` vérifie les modifications sur la fiche et les erreurs de saisie. L’audit compte 57 raccordements A4 restants sur 5 096 contextes.

### Dernier lot de géométrie et de proportionnalité — 57 raccordements

Le dernier lot raccorde 28 types de géométrie dans chacun des domaines Géométrie et TPM, ainsi que le type de proportionnalité du TPM. Les modifications de cotes, graduations, piles, repères, trajets, vues et transformations reconstruisent le support et son corrigé.

`tests/mode-libre/spatial-exercises.test.mjs` vérifie les 56 contextes sur plusieurs niveaux et tirages ainsi que la proportionnalité du TPM. Chromium vérifie la règle, un itinéraire, un empilement, un quart de tour et la réouverture d’une fiche enregistrée. Le test de mise en page couvre le panneau à gauche et la fiche à droite sur grand écran, ainsi que le verrou et l’impression du double A5.

L’audit compte **0 raccordement A4 restant**. Sur 5 096 contextes recensés, 5 056 sont générables et raccordés, dont les 601 contextes de l’aperçu pilote. Le relevé tient aussi compte de 39 contextes masqués et d’un emplacement réservé. Les tirages de référence gardent le même contenu. Les six lots de 100 et le dernier lot de 57 couvrent les 657 raccordements recensés au début de la reprise.

### Réception A4 et médias des QCM

Sur `81ff8bcb`, `node scripts/audit-mode-libre.mjs /tmp/doc-prof-reception recettes` rouvre les 14 recettes témoins. Avec `LIBRE_TEST_URL` réglé sur l’aperçu, `node scripts/audit-mode-libre.mjs /tmp/doc-prof-reception controles` compare 11 parcours A4 et vérifie deux parcours historiques en double A5. Les dimensions de l’aperçu et le texte extrait du PDF restent identiques à l’ouverture de Libre. La mesure locale du calcul en ligne donne 55,47 ms au 95ᵉ centile entre la saisie et la mise à jour du corrigé. Cette mesure couvre un seul type d’activité.

Le panneau Libre permet de recadrer une illustration de question ou de choix. Le recadrage se règle au clavier et l’image résultante est intégrée à la recette. Des flèches déplacent les choix illustrés avec leur image et leur correction. La modification est portée par la question concernée. Les recettes historiques qui appliquent un remplacement par source continuent de l’afficher.

`BASE_URL=http://127.0.0.1:3171 node tests/mode-libre/media-browser.mjs` vérifie le recadrage de l’un de deux QCM illustrés qui partagent une source, l’annulation du recadrage au clavier, le déplacement du choix, la confirmation de la correction, la sauvegarde et les images imprimables après réouverture. La touche Tab passe de la banque à l’import, puis au recadrage. À 320 px, les commandes de recadrage tiennent dans le panneau et le contrôle axe-core ciblé passe avec les règles WCAG 2.2 AA.

Le même parcours importe aussi un PNG et vérifie que le rejet d’un fichier illisible conserve l’image appliquée. Un second contexte Chromium ouvre la recette reçue par un serveur simulé et décode le recadrage et l’image importée. La réouverture sur un autre appareil avec le service de fiches en production reste à vérifier.

#### Sauvegarde d’images avec le Worker local

Sur la base `cd55fe6e`, l’inventaire compte 5 113 contextes recensés, dont 5 073 générables et raccordés en mode Libre A4. La recette de médias exécute la sauvegarde et la réouverture contre `clairfle-fiches` sous Wrangler 4.151.1, avec les quatre migrations appliquées à D1 en local. Une nouvelle session Chromium du même compte ouvre la fiche depuis la bibliothèque et décode les images au bon choix, avec le recadrage enregistré. Un autre compte qui possède également le droit TPF ne retrouve pas la fiche dans sa bibliothèque et reçoit une réponse 404 s’il demande sa mise à jour. Le Worker refuse une recette au-delà de 800 000 caractères. Une interruption de synchronisation simulée dans Chromium laisse la version enregistrée intacte et l’image de remplacement est récupérée du brouillon au rechargement.

À 320 px, le recadrage d’un choix illustré prend toute la largeur de la ligne. Les cases de correction et de position fixe passent sur la ligne suivante et les curseurs disposent d’une hauteur de 44 px. Le test axe-core ciblé du recadrage passe avec les règles WCAG 2.2 AA.

Pour reproduire la recette, démarrer le Worker depuis `api/fiches`, avec une base locale dédiée et un mot de passe de test.

```sh
npm run db:apply:local -- --persist-to /tmp/doc-prof-save04-d1
npm run dev -- --local --persist-to /tmp/doc-prof-save04-d1 --ip 127.0.0.1 --port 8787 --var ACCESS_ADMIN:libre-media-admin-local
```

Depuis la racine du dépôt, compiler le client pour cette API locale et démarrer l’aperçu dans un autre terminal. Exécuter ensuite le test Chromium.

```sh
VITE_FICHES_API_URL=http://127.0.0.1:8787 NODE_OPTIONS=--max-old-space-size=4096 \
  ./node_modules/.bin/vite build --outDir /tmp/doc-prof-save04-client --emptyOutDir
./node_modules/.bin/vite preview --outDir /tmp/doc-prof-save04-client --host 127.0.0.1 --port 3172
```

```sh
BASE_URL=http://127.0.0.1:3172 LIBRE_MEDIA_WORKER_URL=http://127.0.0.1:8787 \
  LIBRE_MEDIA_ADMIN=libre-media-admin-local node tests/mode-libre/media-browser.mjs
```

La preuve locale couvre la liste des fiches, les droits, le refus de sauvegarde et la reprise exigés par SAVE-04. L’essai avec le service de production et un second appareil physique reste ouvert.

#### Impression après réouverture d’un corrigé à vérifier

La même recette Chromium couvre CHECK-01 et SAVE-05 sur le QCM illustré. Elle enregistre la fiche pendant que le corrigé du deuxième QCM reste à vérifier, puis ouvre la fiche depuis la bibliothèque dans une nouvelle session. L’indication reste liée à la deuxième question. Depuis le bouton d’impression, refuser la fiche élève seule annule la sortie et l’accepter imprime une page. Le PDF généré directement par Chromium contient lui aussi une seule page élève. Après confirmation du corrigé, les deux voies proposent de nouveau le sujet et son corrigé. Le texte de la page élève reste identique et les bonnes réponses sont signalées sur la page corrigée. `pdftotext` (Poppler) vérifie la pagination et le texte des PDF.

Pour HIST-01, le parcours `media-browser.mjs` supprime au clavier la bonne réponse du deuxième QCM après confirmation du corrigé. Le focus passe au choix voisin et le PDF contient une seule page élève. Une annulation restaure le choix à sa place, l’image recadrée, la bonne réponse et les deux pages du PDF. Rétablir la suppression remet le corrigé à vérifier et retire de nouveau sa page du PDF. Le scénario passe avec le Worker et D1 locaux.

#### Impression d’une fiche incomplète

Le contrôle du sujet prévu au §9.5 s’applique aussi à la sortie PDF directe du navigateur. Si un énoncé ou un support obligatoire manque, le PDF contient une page d’avis qui indique la page et l’exercice à compléter. Le bouton d’impression affiche la même indication, sélectionne l’exercice et ramène le focus au panneau du mode Libre. La recette Chromium vide un énoncé de QCM, lance l’impression depuis une autre page à 390 px et vérifie le retour à l’exercice. Après rétablissement de l’énoncé et confirmation du corrigé, le PDF contient de nouveau les deux sorties.

#### Confirmation d’une sortie avec une saisie incomplète

La recette CHECK-02 couvre les nombres dans `tests/mode-libre/layout-browser.mjs` et le texte d’un document de grammaire dans `tests/mode-libre/draft-browser.mjs`. Dans l’exercice actif, la confirmation nomme le champ et affiche la dernière valeur valide ou un extrait pour un texte long. Annuler rouvre la question repliée et remet le focus dans le champ. Avec un corrigé à vérifier, la confirmation propose la fiche élève seule à l’impression et signale cet état à l’enregistrement. Le test d’enregistrement utilise une API simulée. Il compare le document envoyé avec la dernière version valide et vérifie que la saisie incomplète est récupérée depuis IndexedDB après rechargement.

Le parcours `tests/mode-libre/layout-browser.mjs` passe sur neuf largeurs en A4 et deux en double A5, avec trois recettes historiques de repérage. Sur la branche de réception à jour de `7e0a344`, l’inventaire `types` compte 5 153 contextes, dont 5 113 générables et raccordés en A4. Les 40 fiches supplémentaires d’illusions optiques d’ACM résolvent le profil des activités manuelles.

`LIBRE_TEST_URL=http://127.0.0.1:3170 node scripts/audit-mode-libre.mjs /tmp/doc-prof-reception performances` mesure trois opérations en Chromium. Le 95ᵉ centile est de 94,93 ms pour la saisie et le corrigé sur une fiche de huit additions, de 601,21 ms pour le recalcul jusqu’à l’image chargée d’une règle graduée, et de 63,18 ms pour la mise à jour et le contrôle de pagination d’un atelier illustré de deux pages. Le focus est conservé sur les 48 saisies. Une exécution précédente avec d’autres tests simultanés a atteint 238,45 ms sur le calcul. La mesure en conditions formateur reste à faire.

Les essais de repérage et de symétrie mesurent les images effectivement imprimées. Un repère de lecture de droites nominalement large de 171 mm est ajusté à 168,94 mm pour tenir entre les marges. Les quatre variantes de symétrie atteignent la largeur demandée à 0,6 mm près dans les cas testés.

#### Réception des ateliers de symétrie et des cours de Logistique

La référence intégrée `334f7a7` reprend `fae019a` sur `main`. Les preuves ci-dessous portent sur les ajouts et les scénarios indiqués pour chaque critère du [cahier des charges](cahier-des-charges.md).

| Critère | Vérification |
|---|---|
| CAP-01 | L’inventaire recense 5 193 contextes. Les 5 153 générables, dont 618 pilotes, disposent tous d’un profil Libre A4. Il compte aussi 39 contextes masqués et un domaine en attente. |
| EDIT-02 | Les 40 nouveaux ateliers de symétrie conservent une activité personnalisée dans la recette. Les témoins Renard sur quadrillage et Abeille en reflet vérifient dans Chromium la mise à jour du contenu rendu, l’enregistrement et la réouverture. |
| EDIT-03 | Deux étapes peuvent avoir le même énoncé. Sur les deux témoins, les déplacer conserve leurs illustrations respectives et l’annulation rétablit l’ordre initial. |
| LAYOUT-02 | Les deux fiches personnalisées tiennent sur une page A4, sans débordement au pied de page. Les modèles élèves téléchargés sont aussi des PDF A4 d’une page. |
| LAYOUT-03 | Le rendu d’impression des cours 105 AFP et CFC et 901 et 902 CFC est contrôlé sur 191 pages double A5. Après décodage des images, la réserve minimale est de 29,1 px pour 25 px exigés. |

```sh
node scripts/audit-mode-libre.mjs /tmp/doc-prof-libre types
node --test tests/mode-libre/acm.test.mjs
node tests/mode-libre/acm-browser.mjs acm-symetrie-a-completer-renard-quadrillage
node tests/mode-libre/acm-browser.mjs acm-symetrie-a-completer-abeille-reflet
node tests/logistique/double-a5-browser.mjs 105 901 902
```

#### Continuité de l’édition, verrous et sauvegarde

| Critère | Vérification |
|---|---|
| LIVE-03 | Dans l’addition, changer de page, fermer et rouvrir Libre puis revenir conserve l’identifiant de la question, la saisie incomplète « − » et le corrigé calculé sur la valeur appliquée 29. |
| LIVE-04 | Un QCM illustré reçoit 20 changements d’énoncé pendant deux imports d’image. Quand le premier fichier finit de décoder en dernier, l’aperçu conserve le second fichier, le dernier énoncé et le focus. Les tirages de questions s’exécutent actuellement de manière synchrone. |
| LOCK-04 | Sur un courriel de compréhension écrite du TPF, verrouiller une question désactive la régénération depuis le panneau Libre et depuis l’aperçu. Le texte du courriel et les deux questions restent en place. Le déverrouillage réactive la commande. |
| HIST-02 | Dans l’addition, une annulation inverse toute la saisie effectuée dans le même champ et la première nouvelle édition désactive le rétablissement. Dans les ateliers de symétrie, une seule annulation inverse le déplacement d’une étape avec son image. |
| SAVE-03 | La même fiche historique puis enrichie passe par le lecteur et l’écrivain du client et le Worker en SQLite local. La seconde réouverture conserve le format double A5, la consigne, l’identifiant, le verrou et l’image. Le client refuse une version de recette inconnue et le Worker répond HTTP 400 avec un message dédié sans écraser la fiche enregistrée. |

```sh
node tests/mode-libre/layout-browser.mjs
node tests/mode-libre/structured-browser.mjs
node --test tests/interactive/fiches-access.test.mjs
```

Le scénario concurrent utilise la commande `media-browser.mjs` et le Worker D1 local décrits ci-dessus. La suite Accès passe neuf tests. La suite de mise en page couvre aussi 11 configurations et trois recettes historiques de repérage.

#### Aperçu du corrigé pendant l’édition et à la reprise

En mode Libre, régénérer une question ou un exercice conserve la vue choisie, fiche élève ou corrigé. Le parcours de Grammaire vérifie deux tirages de la deuxième question, dont un au clavier. Le premier énoncé reste en place, le bouton de la question régénérée garde le focus et le corrigé reste affiché.

Pour DRAFT-01, le brouillon local mémorise aussi le choix de l’aperçu. Le parcours d’addition vérifie le retour au corrigé, la dernière réponse calculée, le verrou et la saisie incomplète après rechargement, puis l’ouverture de la même révision dans un second onglet. Les anciens brouillons restent lisibles avec leur format existant.

```sh
node tests/mode-libre/grammar-math-browser.mjs
node tests/mode-libre/draft-browser.mjs
```

#### Changement de domaine avec des questions verrouillées

Le scénario LOCK-02 vérifie une fiche d’algèbre de deux pages. Réduire la quantité sous le nombre de questions verrouillées affiche le conflit et conserve la quantité. Changer de domaine depuis le deuxième exercice demande aussi confirmation si le premier exercice de la page contient des verrous. Annuler conserve le contenu et l’exercice actif, puis rend le focus au sélecteur de domaine. Après confirmation, le remplacement de cette page conserve le contenu et le verrou de la seconde page.

`node tests/mode-libre/layout-browser.mjs` réussit. Le scénario ciblé reproduit l’absence de confirmation sur `81e6c1f`.

#### Tirage et duplication des questions de Logistique

Pour LOCK-01, une évaluation CFC du module 306 comporte dix questions dont trois sont verrouillées et illustrées. Le tirage remplace les sept autres questions. La recette enregistrée confirme que les trois questions protégées gardent leur position, leur identifiant, leur énoncé, leur corrigé, leurs points et leur image. Le bouton de tirage de la banque est désactivé quand toutes les questions sont protégées. Il se réactive lorsqu’une question tirée est déverrouillée.

Pour LOCK-03, une copie reçoit un identifiant propre et reprend les points, le contenu et l’image. Elle démarre avec les verrous de la question et des points désactivés. Après déplacement de l’original, le scénario modifie la copie et lui retire l’image. À la réouverture, l’original garde son identité, ses verrous et son illustration dans la sortie imprimable.

`BASE_URL=http://127.0.0.1:3188 node tests/logistique/libre-locking-browser.mjs` exécute le scénario Chromium avec la banque publiée et une API de sauvegarde simulée. L’aperçu est compilé avec `VITE_FICHES_API_URL=/__libre_fiches`.

#### Choix d’une révision et reprise après expiration de session

| Critère | Vérification |
|---|---|
| DRAFT-02 | Le scénario bloque IndexedDB, puis essaie de reprendre une révision de version inconnue et une révision contenant une référence d’image locale expirée. Les messages indiquent le problème. Chaque refus conserve la fiche ouverte et les révisions déjà enregistrées sur l’appareil. |
| DRAFT-03 | Les révisions d’une même fiche sont numérotées de la plus récente à la plus ancienne. Chaque entrée indique la date à la seconde et la feuille et l’exercice actifs. Les boutons annoncent ce contexte aux aides techniques. Dans Chromium, choisir la deuxième révision restitue exactement son calcul, et l’autre révision reste disponible. Une deuxième fiche nouvelle obtient son propre identifiant et son propre brouillon. |
| DRAFT-04 | Avec le Worker et D1 en local, une session Chromium neuve ne retrouve que l’image enregistrée. Après simulation de l’expiration de session, une nouvelle connexion au même compte dans le contexte Chromium d’origine récupère l’image du brouillon. L’enregistrement explicite rend cette image disponible sur le Worker et retire le brouillon devenu inutile. |

Les scénarios sont dans `tests/mode-libre/draft-browser.mjs` et `tests/mode-libre/media-browser.mjs`. La recette des médias utilise la configuration Worker locale décrite ci-dessus. Les deux contextes Chromium simulent deux appareils.

### Société suisse en A4

Le générateur respecte le thème et le type sélectionnés sur chaque fiche de Société suisse. L’ancienne recette sur les devoirs civiques ouvre le thème Participation. Les recettes qui contiennent des questions déjà personnalisées gardent ces questions et leur éditeur.

Les 60 activités de compréhension ou de production donnent accès à leur support, aux questions et aux champs de correction applicables. La compréhension orale conserve les modifications en passant de Questions à Vrai ou faux. Les trois affirmations, leur réponse et leur justification sont éditables. Le lexique réutilise l’éditeur de cartes illustrées.

`node --test tests/mode-libre/societe.test.mjs` vérifie la génération des types du catalogue, y compris l’atlas, et la conservation des supports personnalisés sur les 60 activités de communication. `BASE_URL=http://127.0.0.1:3174 node tests/mode-libre/societe-browser.mjs` vérifie les quatre compétences, les deux présentations de compréhension orale, l’annulation et la réouverture des recettes.

L’audit renouvelé compte 100 contextes de Société générables. Sur les 5 096 contextes recensés dans tous les domaines, les 5 056 contextes générables ont un profil A4 et la génération ne relève aucune erreur. Les 14 recettes témoins se rouvrent.

### Copies personnalisées des tests de mathématiques

Les sujets TPM, TCM CSC et TCM CFR se reconnaissent à leur page de consignes suivie des activités du même test. En mode Libre, **Créer une copie personnalisée** ouvre une fiche distincte. Son premier enregistrement crée un nouvel identifiant. Les recettes historiques qui ouvrent un exercice isolé gardent leurs réglages.

Les sujets standard gardent les quantités et pondérations de leur recette. Le TPM conserve ses 36 exercices, le TCM CSC l’ordre du catalogue et la mention de 100 points dans ses consignes, et le TCM CFR ses regroupements et pondérations par étape. Dans la copie, l’ordre des pages et des exercices d’une page, la quantité des questions compatibles et les points deviennent modifiables. Les sous-parties d’un même exercice se déplacent ensemble. Les consignes de la copie indiquent le nombre d’exercices et le total calculés. La mention « Évaluation personnalisée » apparaît dans le panneau, sur la fiche imprimable et dans la bibliothèque.

`node --test tests/mode-libre/math-assessment.test.mjs` compare les trois tests et vérifie la stabilité des tirages après déplacement. Le parcours `tests/mode-libre/math-assessment-browser.mjs` vérifie sur un TPM que la copie garde son total après enregistrement et que la fiche standard se rouvre avec sa recette initiale. Les requêtes d’enregistrement sont simulées dans Chromium.

Le nouveau tirage d’une question indépendante conserve ses points et son statut de question notée. Dans la copie TPM témoin, un nouveau tirage remplace les nombres d’une comparaison à 3 points en conservant le total de 11 points sur la page de consignes. Une annulation restaure les nombres d’origine et leur corrigé.

Le scénario BATCH-01 attribue 4,5 points à deux questions sélectionnées dans un exercice mêlant additions et soustractions. Le filtre des verrous masque l’une des deux questions dans le panneau et la sélection reste active. Une troisième question sélectionnée reste non notée et une question hors sélection garde ses 7 points. L’évaluation standard ne permet pas ce réglage. Le total imprimé de la copie passe de 12 à 16 points. Pour HIST-01, une seule annulation restaure les barèmes des deux questions. L’annulation et le rétablissement d’un tirage de la sélection restaurent aussi le contenu correspondant dans la fiche imprimable.

Pour LIVE-05, le catalogue fixe le plafond à six questions pour les deux exercices de calcul mixte du TPM. Les tests unitaires comparent ce plafond au nombre de questions que chaque générateur produit. Le témoin Chromium passe de quatre à six questions en gardant les identifiants, l’ordre et le barème des quatre premières. Saisir neuf conserve les six questions. Annuler le retrait conserve les six, puis le confirmer retire uniquement la dernière question déverrouillée et le total imprimé passe de 18 à 17 points.

### Copies personnalisées des tests de français

Le TPF standard suit la progression CO et CE d’A1 à B1, puis les tâches de production du catalogue. Les TCF CSC, CFR et B1 suivent chacun le déroulé et les barèmes du niveau de leur banque. Les contrôles d’ordre, de quantité et de notation sont accessibles via **Créer une copie personnalisée** dans le panneau Libre.

La copie permet de déplacer les pages après les consignes, de modifier les quantités et les points des unités proposées par chaque éditeur, et de déplacer les questions d’un même audio. Pour les audios courts, la piste et sa question se déplacent ensemble. La dernière question d’une piste reste requise. Pour un cadre audio qui portait un total sans détail, la copie affecte ce total à la première question jusqu’à la modification des points. La page d’informations recalcule les totaux par compétence et affiche les compétences dans leur ordre de première apparition. La copie est identifiée dans le panneau Libre, la bibliothèque et le PDF.

`node --test tests/mode-libre/french-assessment.test.mjs` compare les quatre tests, le tirage après déplacement et les barèmes par compétence. Le parcours `tests/mode-libre/french-assessment-browser.mjs` vérifie le TCF CSC dans Chromium avec un enregistrement API simulé, le PDF et la réouverture de la copie et de l’original.

### Choix des supports et des questions en français

Dans le panneau de gauche, les listes **Audio principal de la banque**, **Texte de la banque**, **Sujet de production écrite** et **Scénario de production orale** sont accessibles en mode normal et en mode libre. Pour un document CO à piste unique, choisir un audio long charge sa transcription et toutes ses questions dans l’ordre de la banque. En CE, choisir un texte charge aussi toutes ses questions. La liste **Questions de la banque** permet ensuite d’ajuster la sélection en mode libre. En PE et en PO, le sujet ou scénario vient avec son contenu et son corrigé. Depuis une évaluation TCF ou TPF standard, choisir un support crée une copie personnalisée dans le mode actif.

Six pistes ont été remises dans l’ordre de leur transcription, dont « Choisir entre le tennis et une sortie à vélo » et « Le Train Bleu, restaurant de la Gare de Lyon ».

En Grammaire, les audios à questions retrouvent leur banque complète après enregistrement. Les fiches graduées de compréhension écrite permettent de choisir les textes puis les questions de chaque texte. Les productions graduées proposent les sujets de leur niveau.

En Sciences et santé, les listes réunissent les supports de la compétence dans le thème actif. En Société suisse et Vie scolaire, elles réunissent les supports de la compétence dans le domaine. La sélection charge le thème, le contenu et le corrigé associés. Les pistes d’une même leçon de Vie scolaire peuvent être choisies individuellement.

Le choix d’un texte de Sciences et santé active toutes ses questions. Les lectures longues sont réparties sur plusieurs feuilles en l’absence de sauts manuels. Le réglage du nombre de questions conserve les énoncés édités et les verrous des questions conservées. Le panneau Libre donne accès à la banque complète du texte pour rétablir une question retirée.

Le parcours `tests/mode-libre/tcf-selection-browser.mjs` vérifie les choix sur les fiches TCF et Grammaire dans Chromium, leur effet sur le contenu et leur conservation dans les recettes. Il vérifie aussi que les points d’une fiche TCF indépendante restent associés aux questions cochées. Le parcours `tests/mode-libre/curriculum-supports-browser.mjs` vérifie les quatre compétences dans les deux modes pour Sciences et santé, Société suisse et Vie scolaire. Pour CAP-03, il applique deux quantités en compréhension écrite avant et après édition et vérifie l’absence du réglage en production orale.

#### Tirage par piste en compréhension orale TCF

Sur les séries à pistes courtes ou moyennes, **Tirer cette piste au hasard** remplace la piste choisie et ses questions. Les autres pistes gardent leur contenu et leur barème. Pour LOCK-04, verrouiller une question protège sa piste et toutes les questions qui y sont liées. **Autre série au hasard** renouvelle les pistes disponibles en conservant le nombre de questions par piste. La commande est désactivée lorsque chaque piste est protégée.

Le parcours `tests/mode-libre/tcf-selection-browser.mjs` vérifie un tirage ciblé et un tirage partiel depuis le panneau d’une copie TCF. Il compare l’identifiant, le corrigé et les points du groupe protégé dans la recette enregistrée. Une ancienne fiche à audios courts vérifie aussi la régénération depuis l’aperçu avec une question verrouillée sans numéro d’audio enregistré.

#### Remplacement d’un dialogue dans le CO « Situations »

Le choix d’une piste connue ou **Tirer cette piste au hasard** remplace le dialogue et l’image qui lui correspond. Les autres transcriptions, illustrations et numéros restent associés. Le tirage conserve les leurres compatibles et remplace un leurre de la banque lorsque le nouveau dialogue le rend incompatible. Si les illustrations et transcriptions ont été adaptées, le choix local conserve les leurres et demande de confirmer le corrigé. Un remplacement qui créerait un doublon sans solution conserve le montage en cours.

`tests/mode-libre/tcf-association.test.mjs` vérifie les associations et les leurres sur la banque. Le parcours `tests/mode-libre/tcf-selection-browser.mjs` vérifie les deux commandes, la transcription éditée, l’historique, le barème et la réouverture.

#### Compréhension orale de Grammaire en Vrai ou faux

Le panneau Libre propose **Affirmations de la banque** pour les enregistrements thématiques avec une présentation Vrai ou faux. L’enseignant coche les affirmations à imprimer et peut réinitialiser son choix. L’ordre suit la banque de la piste, les corrections accompagnent les affirmations retenues et le barème compte les lignes affichées. Le passage à Questions garde les énoncés déjà personnalisés. Revenir à Vrai ou faux retrouve la sélection de la même piste.

Le parcours `tests/mode-libre/tcf-selection-browser.mjs` vérifie la sélection, l’annulation, le changement de présentation et la réouverture dans Chromium. Les suites `tests/interactive/transcripts.test.mjs` et `tests/mode-libre/metadata.test.mjs` vérifient le barème et les corrections de la sélection, sa conversion interactive et la validation des identifiants de la recette. `tests/interactive/fiches-access.test.mjs` confirme en SQLite que le Worker conserve la sélection après une tentative de mise à jour avec un identifiant en double.

### Symétries axiales et centrales en A4

Les quatre exercices de symétrie sur repère donnent accès aux sommets, à l’axe ou au centre Ω, à la taille et à la graduation du repère dans le panneau Libre. L’édition au clavier et le placement sur le repère recalculent le sujet et le corrigé. Une valeur hors du repère conserve la dernière figure applicable. Les contrôles avancés restent dans le panneau Libre.

`node tests/mode-libre/transformations-browser.mjs` vérifie les quatre variantes, le maintien de la figure à l’ouverture, l’ajout et le retrait par clic, l’annulation, la correction et la largeur réelle du repère imprimé à 0,6 mm près.

L’inventaire sur `0974f642` raccorde les quatre variantes. Sur 4 269 contextes de sélection, il reste 580 profils à raccorder en A4 et aucune erreur de génération n’est relevée.

### Périmètres des figures simples en A4

Les 17 types de périmètres donnent accès aux cotes connues, au périmètre donné lorsqu’une cote est à trouver, à l’unité et à la valeur de π. Les exercices mixtes et ceux sur les quadrilatères permettent aussi de choisir une figure. Les modifications recalculent la figure, l’énoncé et le corrigé. Les cotes en cours de saisie s’appliquent ensemble dès qu’elles forment une figure valide.

Le test `node tests/mode-libre/figure-measures-browser.mjs` couvre le calcul du périmètre, la cote inconnue, le changement d’unité et de figure, le rejet d’un triangle dégénéré, le verrou, l’annulation et le passage en double A5. Les 153 tirages automatiques comparés à `54fcc3b3` gardent les mêmes figures et résultats. L’inventaire sur `ebb8c54b` compte 523 contextes A4 à raccorder sur 4 269. Il ne relève aucune erreur de génération.

### Aires des figures simples en A4

Les 17 types d’aires partagent le panneau des mesures. Les champs disponibles suivent la figure et la question posée. Une aire donnée recalcule la cote cherchée, et l’unité s’affiche au carré pour l’aire et en unité de longueur pour une cote. Le navigateur vérifie le côté décimal d’un carré, la hauteur d’un triangle, le rayon d’un disque et le rejet d’une hauteur incompatible avec un losange. Les 153 tirages automatiques comparés à `13091c87` gardent leurs figures et leurs résultats.

L’inventaire sur `32a4f080` relève 506 raccordements A4 en attente sur 4 269 contextes et aucune erreur de génération.

### Volumes des solides en A4

Les 12 types de volumes reprennent les champs de cotes, l’unité, la valeur de π et le volume donné lorsque l’exercice demande une cote. Le choix du solide est disponible pour les exercices mixtes et les prismes à faces quadrilatères. Le navigateur vérifie le calcul de l’arête du cube, la hauteur du cône, le volume de la sphère et le rejet d’un volume nul. Les 108 tirages automatiques comparés à `32a4f080` gardent les mêmes données et résultats.

L’inventaire relève 494 raccordements A4 en attente sur 4 269 contextes et aucune erreur de génération. Les 14 recettes témoins se réécrivent et se rouvrent avec leur contenu. Les quatre nouveaux témoins couvrent l’axe choisi et les périmètres, aires et volumes personnalisés avec leur verrou.

### Repérage des formes et des points en A4

Les cinq variantes de lecture, de placement et de composition reprennent les formes ou les points affichés quand leur composition manuelle commence. Le réglage de quantité garde les éléments existants. Les commandes de dimensions refusent une réduction qui retirerait un élément déjà placé.

`node tests/mode-libre/reperage-browser.mjs` vérifie le maintien du tirage des cinq variantes, l’ajout et le retrait de formes, le changement de quantité, le déplacement de l’origine et l’annulation. La recette des symétries est aussi repassée avec le ciblage du repère de l’activité active.

### Réutilisation des éditeurs mathématiques dans le TPM

Le panneau du TPM permet de modifier ses 46 exercices de mesures, ses 11 variantes de repérage et de symétrie et ses 25 références mathématiques. Les types de leçons produisent désormais leur fiche de théorie et le barème les exclut. Les 117 blocs des sujets standard comparés au relevé précédent gardent leur contenu.

Le navigateur vérifie l’aire d’un rectangle, le repérage, la symétrie, la modification d’une leçon et celle d’une notion de glossaire dans le TPM. L’inventaire de `5635e356` compte 407 raccordements A4 en attente sur 4 269 contextes et aucune erreur de génération.

### Écoute de mots en Soutien FR et Alphabétisation

Le panneau Libre permet de changer les mots des activités d’écoute avec QR et des activités d’écoute illustrées. La banque fournit les médias associés et le son de la leçon détermine la coche proposée dans le corrigé. La case reste modifiable pour une prononciation particulière. Un changement de quantité ou de colonnes conserve les mots personnalisés et leurs médias.

Les parcours Chromium vérifient un exemple en Soutien FR et un en Alphabétisation. Ils couvrent la saisie invalide, le QR, l’import d’image, la correction et l’annulation. Les quatre tests de conversion en jeu interactif passent. Le relevé comporte 4 269 contextes, dont 160 raccordés pour l’écoute de mots. Il reste 664 contextes A4 à raccorder et le relevé ne signale aucune erreur de génération.

```sh
node tests/mode-libre/native-browser.mjs
node --test tests/interactive/sound-check.test.mjs
node scripts/audit-mode-libre.mjs /tmp/doc-prof-libre-ecoute-audit types
```

### Lettres mélangées dans les phrases de Soutien FR

Le panneau permet de modifier le texte avant et après le blanc, le mot attendu, l’ordre des lettres et l’illustration. Les lettres sont recalculées après un changement de mot. Une permutation invalide conserve la dernière version imprimable. Le navigateur vérifie le sujet, le corrigé, l’import d’image, le changement de quantité et l’annulation. Le PDF témoin contient une page élève et une page de corrigé au format A4, toutes deux avec la phrase et les lettres modifiées.

L’inventaire raccorde les 40 contextes de cette famille. Le relevé de 4 269 contextes compte 624 raccordements A4 en attente et aucune erreur de génération.

### Syllabes à relier en Soutien FR

Le panneau Libre permet de modifier les deux parties de chaque paire et de mélanger la partie droite. La quantité suit la capacité du tirage. Changer la quantité ou le nombre de colonnes conserve les paires modifiées. Le corrigé associe chaque occurrence dans sa colonne, y compris lorsqu’une même syllabe figure deux fois. Le navigateur vérifie ces correspondances, la saisie incomplète et l’annulation.

L’inventaire raccorde les 40 contextes de cette famille. Le relevé de 4 269 contextes compte 584 raccordements A4 en attente et aucune erreur de génération.

### Mots mêlés en Soutien FR

Le panneau Libre permet de choisir les mots et les sens autorisés, de recomposer la grille et de déplacer chaque mot. Le corrigé se recalcule à partir des positions. Une position incompatible ou une liste avec un doublon conserve la dernière grille valide. Le parcours Chromium couvre aussi une ancienne recette sans positions enregistrées, la modification des mots et l’annulation.

Les 40 contextes de mots mêlés terminent le raccordement des activités générables de Soutien FR en A4. Après intégration des quatre symétries, l’inventaire de `feeff150` relève 4 269 contextes de sélection, dont 540 à raccorder en A4 dans les autres domaines. Il ne relève aucune erreur de génération.

## Panneau unique et addition A4

Le commit `03ec309`, basé sur `6cd8c38`, intègre les réglages et les éditeurs spécialisés dans le panneau gauche du mode Libre. L’en-tête et le pied de page utilisent le même emplacement. La bascule Édition / Aperçu apparaît jusqu’à 550 px et rend le focus au dernier champ utilisé.

Le test Chromium couvre sept largeurs en A4 et deux en double A5 sur la fiche Algèbre. Il vérifie la géométrie, le contenu à l’ouverture et à la fermeture, les menus du rôle partiel et l’absence de débordement horizontal global. Les PDF comparés à 1 366 px conservent leur texte, leur pagination et leurs dimensions.

L’addition en ligne A4 recalcule le corrigé à la saisie. La quantité augmente en gardant les questions éditées et une réduction demande confirmation. Une saisie invalide conserve la dernière valeur appliquée. Les boutons d’impression et d’enregistrement proposent cette valeur, et l’annulation rend le focus au champ. Le brouillon durable, les autres profils, l’édition directe du double A5 et les sorties consignées au §9.5 restent à recevoir.

Les générateurs des phrases à remettre en ordre acceptent les noms composés. L’association de syllabes retourne une activité vide lorsque sa banque de mots est épuisée. La relance de l’inventaire sur `03ec309` couvre 4 141 contextes, sans erreur de génération. L’activation de cinq variantes sans unité reste à traiter.

```sh
node scripts/audit-mode-libre.mjs /tmp/doc-prof-libre-l1 types
node tests/mode-libre/layout-browser.mjs
node tests/logistique/generator-browser.mjs
node --test tests/logistique/generation.test.mjs tests/interactive/fiches-access.test.mjs
node_modules/.bin/tsc -b
node_modules/.bin/vite build --outDir /tmp/doc-prof-libre-l1-dist --emptyOutDir
npm run lint
```

Les dix parcours Mode Libre et les deux parcours Logistique sur fixture passent. Les suites Logistique et accès totalisent 16 tests réussis. TypeScript, Vite et le lint passent. La compilation émet des avertissements de taille des bundles et signale les médias interactifs absents du checkout partiel.

## Révisions, reprise et pilotes

La révision `3e93ba5` ajoute jusqu’à 50 niveaux d’annulation, le verrou des calculs et un brouillon IndexedDB par compte enseignant et par fiche. La recette Chromium vérifie la restauration d’une saisie invalide, le choix entre deux versions créées dans plusieurs onglets et l’isolation entre deux comptes. La récupération automatique s’appuie sur l’identifiant stable du compte enseignant.

La révision `89211f7` raccorde la compréhension écrite et les QCM illustrés CO 1 du TPF et des deux TCF. Une modification du support demande de vérifier les corrigés liés. L’import d’une image cible un choix. Le parcours de sauvegarde et de réouverture a été testé sur une API simulée dans Chromium. Les validations communes de format sont partagées avec le Worker.

La révision `db12f47` raccorde les additions, soustractions, multiplications et divisions en ligne, avec leurs variantes à trou. Les tests vérifient le recalcul, la conservation de la dernière valeur valide et le refus d’un diviseur nul. Les essais de calligraphie, de cartes recto-verso et de Gattegno vérifient la stabilité à l’ouverture et la modification en direct.

```sh
node tests/mode-libre/layout-browser.mjs
node tests/mode-libre/draft-browser.mjs
node tests/mode-libre/structured-browser.mjs
node tests/mode-libre/arithmetic-browser.mjs
node --test tests/mode-libre/arithmetic.test.mjs tests/mode-libre/metadata.test.mjs
```

## Double A5 et contenus structurés

Le double A5 utilise les éditeurs directs de la Grammaire graduée, de la compréhension orale de Grammaire et des activités CE, CO, PE et PO du TPF et des deux TCF. Les exemplaires d’un même support reprennent le contenu personnalisé. Les modèles de phrases de Gattegno, les mots illustrés et les mots à compléter reprennent aussi leurs données personnalisées dans les deux exemplaires. La comparaison et le rangement des tests mathématiques peuvent être modifiés indépendamment par moitié.

L’en-tête compact de Grammaire et du TCF laisse plus de place au contenu sur une demi-feuille. La mesure surveille les différentes pages physiques de l’activité, y compris les deux moitiés. Un dépassement est signalé dans le panneau Libre. Le témoin TCF vérifie la modification du support et l’état des corrigés, l’apparition du message après l’ajout d’un texte long, puis les deux exemplaires sans chevauchement à l’impression après rétablissement du texte court.

L’inventaire de `43548de0` relève 962 contextes nouvellement raccordés en double A5. Il reste 1 172 contextes à raccorder dans ce format et 852 en A4. Les chiffres décrivent les profils raccordés. Les preuves navigateur et PDF portent sur les scénarios exécutés.

La révision `d90588a` permet de modifier chaque moitié A5 des calculs en ligne. Le navigateur vérifie la conservation de l’autre moitié, le verrou lors d’un tirage local et le contenu destiné à l’impression. La validation des recettes distingue les deux listes d’occurrences et leurs identifiants.

Les essais sur les mots illustrés et les mots à compléter partent de la liste visible. Le changement de colonnes en Alphabétisation garde les mots édités. Les essais Grammaire et Logistique modifient le contenu structuré, y compris un tableau après un saut de page. Pour le module Logistique 101, le passage de Résumé à Complet demande une confirmation lorsque la référence a été modifiée. Les deux diplômes conservent la grille de calcul et la séparation du sujet et du corrigé. Un exercice de Société et l’état sans contenu de Soutien FR sont également testés.

La suite des banques de Logistique génère les 858 types. La recette navigateur des cours vérifie les 80 modules CFC et les 63 modules AFP, ainsi que les mises en page des exercices des modules 105 et 110. Les suites unitaires Calcul, Métadonnées, Logistique et Accès totalisent 26 réussites.

```sh
node tests/mode-libre/native-browser.mjs
node tests/logistique/published-browser.mjs
node --test tests/mode-libre/arithmetic.test.mjs tests/mode-libre/metadata.test.mjs tests/logistique/generation.test.mjs tests/interactive/fiches-access.test.mjs
```

## Couverture et recettes du 27 novembre

L’inventaire sur `123af49` compte 4 141 contextes de sélection, dont 4 097 générables et 5 sans unité. Le registre attribue un profil d’édition directe à 2 356 contextes en A4 et à 8 en double A5. Il reste 1 741 contextes générables à raccorder en A4 et 4 089 en double A5 dans l’inventaire par format. La présence d’un profil indique son raccordement logiciel. Les essais ci-dessous établissent les parcours vérifiés.

- Les 13 comparaisons de l’audit Algèbre et Logistique AFP/CFC gardent le contenu, le PDF et les dimensions du cadre à l’ouverture de Libre. Les trois effets vérifiés sont le nombre de questions, l’absence du contrôle audio en addition et le recalcul du premier opérande.
- Les dix recettes témoins passent après réécriture et réouverture. Elles comprennent les recettes historiques Logistique AFP et CFC et le verrou de la demi-feuille droite en double A5.
- Les tests des calculs vérifient le reste de la division posée, la conversion de longueur et l’isolement des espacements entre deux activités. La sélection filtrée conserve toutes les questions sur le papier. Le verrouillage et le tirage de la sélection s’annulent chacun en une opération.
- Les essais navigateur vérifient la modification d’une cellule, la casse et la correction de la grille, la portée d’un fichier image et le refus d’un SVG importé. Ils vérifient également le choix d’une figure en Logique, l’instantané d’une question de grammaire et le rattachement de la question à la piste audio après suppression d’une autre piste.
- Le test de quota IndexedDB conserve à la fois la révision précédente sur l’appareil et la nouvelle saisie dans la fiche ouverte quand l’écriture échoue. Les suites de Grammaire vérifient les contrats et la pagination sur 601 offres.

Les essais complémentaires du repère vérifient un seul éditeur de questions, la conservation des droites et une largeur SVG imprimée à moins de 0,6 mm de la largeur déclarée. Les suites Worker en base SQLite locale vérifient la conservation du double A5 et de ses verrous après lecture et écriture client, le rejet des identifiants dupliqués et l’isolation entre deux enseignants dotés de droits Logistique AFP et CFC distincts.

Les nouveaux parcours Chromium vérifient les syllabes saisies dans un mot, l’édition des associations de grammaire, l’ordre des tokens, la production écrite, les dialogues, les textes à corriger et la conservation d’un document modifié lors de l’ajout d’un second. Ils vérifient aussi le verrou d’une question de calcul Logistique CFC sur la moitié droite et un tirage ciblé qui laisse la moitié gauche intacte.

La pagination du résumé AFP 101 en double A5 utilise une estimation adaptée à sa largeur et à la hauteur réellement disponible. La recette imprime les deux moitiés et contrôle les 25 px de réserve après chargement des images.

La référence intégrée `a066a4c` reprend les changements de `39ccacf` sur `main`. Son inventaire couvre 4 141 contextes, dont 4 097 générables. La résolution annonce un profil pour 2 937 contextes en A4 et 1 569 en double A5. Il reste 1 160 contextes A4 et 2 528 contextes double A5 à raccorder. Les dix recettes et les treize comparaisons écran/PDF réussissent. Le délai de l’addition atteint 21,37 ms au 95ᵉ centile sur 24 saisies de la même fiche dans Chromium, avec les valeurs et le focus vérifiés à chaque saisie.

Les essais sur les tests mathématiques vérifient le refus d’un nombre supérieur à 100 dans la comparaison CSC et le refus d’un doublon dans le tri CFR. Le navigateur recalcule le signe et le tri dès la saisie, avec le nombre d’unités et le sens du tri du sujet. L’essai des préférences vérifie qu’une activité nouvelle d’un enseignant reprend l’espacement compatible, qu’une recette rouverte garde son espacement enregistré et que le réglage reste isolé du second compte.

Les essais du TCF vérifient la sélection et l’import local d’une image en reconnaissance d’objets, l’état du corrigé d’un formulaire incomplet et l’édition d’un thème de production orale. Le sujet de production orale garde les questions de l’examinateur dans le corrigé. La validation de la recette vérifie les identifiants des situations et refuse un média attaché à une URL de session. Le navigateur vérifie aussi une modification syllabique confinée à la moitié droite du double A5.

L’inventaire de `01d9c5e` retrouve 4 097 contextes générables et 1 089 profils A4 à raccorder, ainsi que 2 328 profils double A5 à raccorder. Les treize comparaisons écran/PDF conservent la pagination, les dimensions et le contenu à l’ouverture de Libre. Le délai de l’addition atteint un 95ᵉ centile de 93,27 ms sur ce relevé.

Le relevé initial de la pagination des 143 cours complets de Logistique en double A5 comptait 52 cas sous la réserve de 25 px. Les tableaux et les listes dépassant la hauteur disponible sont répartis à l’impression. Le test unitaire sur le module 305 vérifie la conservation de chaque ligne dans l’ordre, la répétition des en-têtes et la présence du tableau entier dans l’éditeur. Un deuxième relevé après découpe des tableaux avait isolé quatre cas de listes longues dans les modules 105 et 410.

Le contrôle après découpe des listes couvre les 143 cours complets et 2 700 pages. Chaque moitié mesure 148,5 × 210 mm à la tolérance du test. La réserve minimale après décodage des images est de 38,0 px. Les résumés A4 et les PDF des quatre modules illustrés 101, 306, 407 et 409 restent vérifiés pour les deux diplômes.

```sh
node tests/logistique/double-a5-browser.mjs
node tests/logistique/published-browser.mjs 101 306 407 409
```

Les associations audio de Soutien FR et d’Alphabétisation utilisent les mots et médias de la banque de la leçon. Le navigateur vérifie le remplacement d’un mot, la conservation du focus, le déplacement d’une piste, la mise à jour du numéro dans son corrigé et l’isolement de la seconde moitié. La quantité supplémentaire est limitée aux associations distinctes disponibles. Les cinq déclarations qui ne peuvent composer une série ne sont pas proposées à la création et restent documentées pour les anciennes recettes. Ce relevé intermédiaire totalise 4 136 contextes, 4 097 générables et aucun résultat vide dans les sélecteurs.

Le verrou d’une unité graduée protège ses choix, ses données et, quand elle en contient, son document ou son dialogue avec leurs sous-questions. La recette vérifie le nouveau tirage d’une unité déverrouillée et l’annulation jusqu’à la sélection précédente. L’édition du CO thématique réutilise le niveau et l’enregistrement de la banque de Grammaire. La modification de l’énoncé affiche son état de correction et le verrou bloque la régénération du support lié.

Les essais de numération couvrent l’écriture en lettres, la position d’un chiffre et l’encadrement. Les suites recalculent les termes masqués à partir du premier terme et du pas. Les essais vérifient le refus d’un pas incompatible avec l’exercice CSC et la conservation des trous du sujet.

```sh
node scripts/audit-mode-libre.mjs /tmp/doc-prof-libre types
node scripts/audit-mode-libre.mjs /tmp/doc-prof-libre recettes
node scripts/audit-mode-libre.mjs /tmp/doc-prof-libre controles
node tests/mode-libre/arithmetic-browser.mjs
node tests/mode-libre/native-browser.mjs
node tests/mode-libre/structured-browser.mjs
node tests/mode-libre/draft-browser.mjs
node scripts/test-grammar-contracts.cjs
node scripts/test-grammar-pagination.cjs
```
