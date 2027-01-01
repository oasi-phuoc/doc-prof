# Jouer en classe · Mise en œuvre et suivi

[Retour au plan et aux maquettes](cahier-des-charges.md) · [Protocole de recette](recette.md) · Audit de la branche principale au commit `1192cf897`.

## Pilote Figaro dans l’application

Ouvrir **`/interactif/figaro`**. Une personne déconnectée est invitée à se connecter pour revenir au pilote. La route ouvre le programme, les fiches et les exemples de la maquette V2.1. Les deux boutons principaux restent désactivés en diffusion générale. Une version de test peut les activer avec `VITE_FIGARO_PILOT=true` pour la recette du lot 12. Le jeu historique, les fiches enregistrées et les salles suivent leur parcours habituel.

- **Essai rapide.** Avec un compte ayant accès au FLE A1, choisir **En solo → Essayer Figaro**. Répondre A et attaquer, B et se protéger, puis C. Au troisième tour, vérifier les 90 et 70 PV, les deux énergies et le dragon au repos. Seule la silhouette de droite est retournée. En classe, l’enseignant saisit la réponse commune et l’action décidée à main levée.
- **Par thème ou module.** Le programme courant s’ouvre avec les droits du compte. Les anciens exemples restent accessibles sous **Utiliser une fiche → Explorer les exemples par thème**. Les 87 questions thématiques de la maquette et les six questions de la réception EVA sont des données d’essai. Les modules 307 et 308 peuvent se jouer ensemble. Les deux missions PQ conservent le contexte et l’ordre de chaque décision. Lors de la révision, les étapes précédentes sont consultables. L’essai ne valide aucun geste en atelier.
- **Utiliser une fiche.** Le pilote copie le tirage de la bibliothèque ou l’une des sept fiches fictives. Un ajout aux six questions des salutations donne deux manches de quatre et trois. Un cas lié reste entier. Le choix entre quiz, combat, classe et solo conserve l’ordre.
- **Créer un jeu.** Saisir deux à six choix et une réponse. Pour Figaro et les décisions PQ, ajouter aussi une explication et un indice. L’aperçu élève masque le corrigé. Les propositions textuelles identiques et les valeurs numériques équivalentes prises en charge par le calcul exact sont refusées. Pour PQ, décrire une mission fictive avec une à six décisions ordonnées. Une illustration du vocabulaire de la matière peut accompagner chaque question personnelle.
- **Bilan.** Le combat distingue les réussites immédiates, les réussites avec indice, les erreurs et les questions non vues. La révision reprend les réponses aidées ou erronées. Le quiz au tableau compte les questions présentées et les repères du professeur. Une pause conserve le tour. Les exemples restent temporaires. « Reprendre la dernière partie » devient « Revoir le dernier bilan » en fin de jeu. Les jeux personnels enregistrés et les parties réelles compatibles partagent un emplacement local par compte pendant sept jours après la dernière décision. Les brouillons personnels expirent après 24 heures sans ouverture.

**Accès et limites.** La liste fermée de douze domaines et les autorisations du compte filtrent les exemples et le lancement. Le compte `full` ne voit ni les additions ni la logistique. Les seuls domaines logistiques du pilote sont EVA et PQ. Aucun exercice TCF B1 n’est simulé. Le pilote refuse les chemins supplémentaires et les paramètres de sélection. Les exemples sont fictifs. Les activités réelles sont contrôlées depuis le compte et la fiche. Les salles vérifient les identifiants déclarés par l’enseignant. Seule la saisie locale de jeux personnels est enregistrable comme version nommée.

Depuis la racine, les [contrôles du pilote](recette.md) démarrent et arrêtent leurs serveurs de test.

```sh
node tests/interactive/figaro-review.mjs
```

Les tests de logique vérifient les données, les droits, les choix, les manches et les 1 080 suites de verdicts du cahier. Chromium couvre les refus directs, le compte restreint, le double clic, la pause, le bilan et la révision à 360, 390, 768, 1 366 et 1 920 px. Un parcours à 360 px vérifie aussi EVA, PQ, la rédaction, l’aperçu et le quiz au tableau. Des tests en classe et la validation des supports réels restent nécessaires.

## Point de départ avant le pilote

| Constat vérifié | Décision de refonte | Repères dans le dépôt |
| --- | --- | --- |
| Le bouton principal est désactivé par `classPlayEnabled = false`. L’accès par les fiches enregistrées et les routes de jeu existent toujours. | Unifier les conditions d’accès avant d’activer les deux variantes du bouton. | `src/components/generator/ClassPlayLink.tsx`, `SavedFichesPage.tsx`, `routing.ts`, `src/interactive/InteractiveApp.tsx` |
| « Contenu » ouvre un premier choix. Une seconde préparation redonne accès au contenu, aux réglages et à la compétition. | Garder une seule préparation et réutiliser les sélecteurs plutôt que créer un autre catalogue. | `src/interactive/pools/PoolPage.tsx`, `components/FicheChooser.tsx`, `components/SetupHub.tsx`, `GameApp.tsx`, [ADR 0064](../interactive/adr-0064-accueil-et-preparation.md) |
| Le démarrage interactif appelle une préparation commune de banques, même pour rejoindre une salle. | Isoler l’accueil, le client de salle et le chargement de la sélection. Garder les contrôles de lisibilité et des médias. | `src/App.tsx`, `src/banks/load.ts`, `src/interactive/layout/preflight.tsx`, `src/interactive/media/` |
| Les brouillons locaux et les recettes enregistrées sont distincts. Au premier accès à une fiche enregistrée, `createGameSource` peut déjà changer son tirage. | Distinguer « Questions de la fiche », « Reprendre » et « Nouveau tirage ». Versionner le choix de départ. | `src/interactive/navigation.ts`, `game-run.ts`, `domain/source.ts`, `domain/source-position.ts` |
| La conversion générale parcourt les blocs. De nombreux exercices FLE portent le rendu `theory` et les données `flePage`. | Extraire le sens pédagogique depuis les données structurées avant la pagination. | `src/interactive/domain/convert.ts`, `domain/source-adapters.ts`, `src/fle/generate.ts`, `src/math/generate.ts` |
| Classe, Solo, appareils partagés et salles existent. La salle accepte jusqu’à 60 joueurs et de 1 à 100 questions vérifiables. | Conserver les moteurs, simplifier leur accès. Confirmer la disponibilité du serveur et de l’autorisation enseignant avant d’afficher un code. | [Guide de compétition](../interactive/guide-competition.md), `src/interactive/competition/core.ts`, `local.ts`, `teacher-access.ts`, `src/interactive/SessionView.tsx` |
| Le duel local repose sur le premier clic, les PV et les critiques. Le solo actuel ne joue pas contre un adversaire. | Créer une variante indépendante au tour par tour. Réutiliser les 30 mascottes et les effets adaptés. | `src/interactive/duel/core.ts`, `rules.ts`, `storage.ts`, `CombatPortrait.tsx`, `vfx/`, `src/interactive/domain/mascot.ts`, [ADR 0066](../interactive/adr-0066-vie-infinie-et-questions.md) |

## Inventaire initial des banques directes

Comptage de `src/interactive/pools/catalog.generated.json`, avant droits, filtrage à l’exécution et nouvelle certification. Une **entrée** identifie un type et son contexte. Ce comptage ne mesure ni le nombre de questions, ni le nombre de fiches convertibles.

| Domaine | Entrées brutes retenues | Travail nécessaire |
| --- | ---: | --- |
| FLE A1, A2, B1 | 0 | Construire l’accès aux nouvelles leçons. Commencer par A1 · Faire connaissance. |
| Algèbre | 30 | Contrôler les tirages et les restrictions par activité. |
| Géométrie | 18 | Vérifier la lisibilité des figures et des propositions. |
| TCF CSC, CFR, B1 | 8 + 8 + 0 | Ajouter B1, vérifier les questions guidées et les écoutes groupées. |
| TCM CSC, CFR | 13 + 9 | Contrôler les nombres entendus, fractions, décimaux et variantes. |
| Logistique EVA, PQ | 0 | Relier les adaptations de fiches déjà présentes au catalogue. Séparer les sujets réservés. |
| **Périmètre demandé** | **86 sur 765** | Garder les autres banques dans leurs domaines d’origine. |

Reproduire le comptage depuis la racine du dépôt.

```sh
node - <<'JS'
const {items} = require('./src/interactive/pools/catalog.generated.json')
const ids = ['fle-a1','fle-a2','fle-b1','algèbre','géométrie','tcf-csc','tcf-cfr','tcf-b1',
  'tcm-csc','tcm-cfr','logistique-eva','logistique-pq']
console.table(ids.map(domain => ({domain, types: items.filter(t => t.domain === domain).length})))
console.log(items.filter(t=>ids.includes(t.domain)).length, '/', items.length)
JS
```

### Contrôle du lot 01

`node --test tests/interactive/figaro-sources.test.cjs tests/interactive/figaro.test.mjs` vérifie les domaines, activités et accès aux fiches. L’inventaire direct passe à 82 entrées pour un compte `full` disposant de tous les domaines non logistiques, à 18 pour un compte limité à la géométrie et à zéro sans session. Deux des 86 entrées initiales sont guidées. Les données d’une fiche passent d’abord par la migration et la validation de la bibliothèque. Le contrôle du jeu inclut ses blocs supplémentaires et son instantané libre. Une fiche mixte autorisée peut fournir les pages du périmètre. Une activité interdite masque toute la fiche.

## Contrat de conversion

1. **Droits.** Centraliser une liste fermée de domaines du jeu. La croiser avec `domainsForAccount`, les règles de `src/fiches/full-access.ts` et `src/logistique/domains.ts`. Contrôler le contenu à la préparation et à l’ouverture, y compris fiche directe, nouvelle série, reprise, import, partage et publication en salle. Respecter les restrictions de l’activité addition et les autorisations PQ. Une restriction n’est jamais contournée par un alias de domaine.
2. **Source.** Mutualiser le calcul du tirage et la répartition grammaticale de l’impression, dont `distributeGrammar`. Partir des questions logiques avant découpage A4. Conserver une référence stable par source, bloc, support et identifiant de question, sa révision, son ordre et ses modifications. Une question répartie sur plusieurs pages reste unique.
3. **FLE.** Utiliser les sélections et modifications de `src/fle/comprehension/questions.ts`, `resources.ts`, `src/fle/dossier/draw.ts`, `src/fle/entrainement/plan.ts` et `src/fle/grammaire/questions.ts`. Associer extrait, transcription privée, texte, image, choix et réponse modèle. Éviter de déduire les questions à partir du HTML, d’un PDF ou du seul champ de rendu.
4. **Mathématiques et tests.** Conserver les générateurs numériques et les figures, les formats TCF et TCM, la précision et les unités. Deux choix équivalents comme 0,5 et 1/2 doivent déclencher une correction dans un QCM à réponse unique.
5. **Logistique.** Réutiliser `src/interactive/domain/logistics.ts` et la conversion des QCM dans `convert.ts`. Un schéma ou un bon peut servir de support commun. En PQ, conserver les étapes du même cas pratique sans les mélanger. Une situation ouverte conserve le corrigé modèle, ses critères professionnels et la validation humaine.
6. **Résultat.** Pour chaque activité, fournir ses formats compatibles et les raisons de refus. Conserver un énoncé élève distinct du corrigé. Le serveur reçoit la solution nécessaire au calcul, les appareils des élèves reçoivent seulement les données de la phase autorisée. Une solution absente, un média indisponible et une activité guidée ont trois motifs différents.
7. **Publication.** Après toute modification de contenu, annuler l’ancien diagnostic, vérifier le nouveau tirage, puis figer la sélection pour la partie. Aucune modification de fiche source. Un tirage sauvegardé incompatible reste récupérable et propose une nouvelle copie.

| Nature de la question | Tableau / solo | Quiz en salle et Figaro, première version |
| --- | --- | --- |
| QCM à solution unique, 2 à 6 choix | Oui | Oui, après contrôle du format et des médias |
| Texte, image, figure, écoute | Support de la question | Oui si le moteur restitue le support et ses choix fidèlement |
| Réponse courte avec variantes | Autocorrection si critères déterministes | Seulement après adaptation en choix non ambigus |
| Tri, association, mémoire, loto | Atelier compatible avec le matériel | Hors classement initial |
| Jeu de rôle, production écrite ou construction | Atelier, modèle et critères | Aucune note mécanique |
| Théorie, guide, corrigé ou média privé | Ressource du professeur selon les droits | Exclu du tour et des points |

## Sélection par thème ou module · Lots 01 à 04

La première carte de l’accueil mène au même écran de préparation que les fiches et la création libre. Utiliser les données pédagogiques du générateur pour les menus et les données des exercices pour les questions. Le tableau des exemples dans la maquette est réservé à la démonstration.

| Branche | Références du dépôt | Contrôle lors du raccordement |
|---|---|---|
| FLE | `src/math/catalog.ts`, `src/fle/activity-menu.ts`, `src/fle/dossier/parcours.ts`, `src/fle/b1/programme.ts` | Résoudre les thèmes accessibles puis les unités avec `unitTitles` et `unitFor`. Par exemple, `fle-a1-l01` regroupe `salutations`, `identite`, `nationalites` et `metiers`. Le numéro affiché ne se déduit pas de l’identifiant. La bibliothèque B1 transversale reste distincte d’une leçon. |
| EVA | `src/logistique/catalog.ts`, `curriculum.generated.json`, `evaluation.ts` | À partir du diplôme autorisé, obtenir les modules compatibles avec `logistiqueModulesForKind`. Interroger le domaine source de la filière. Une lecture directe de `logistiqueModules('logistique-eva')` ne fournit pas la liste. Garder les codes sous forme de chaînes. Filtrer les types `verification`, `maths` et `situation` selon les droits. |
| PQ | `src/logistique-pq/catalog.ts`, `work-situations.ts`, `src/logistique/domains.ts` | Vérifier `canAccessLogistiquePq` et les droits de la mission. Présenter les postes STA et leurs tâches. Aucun numéro de module EVA inventé. Conserver l’intégralité du scénario et le contexte de chaque décision. |
| Algèbre et géométrie | `src/math/catalog.ts` | Lire `topicsForDomain` et `typesForTopic`. La comparaison courante rattache `nombres-comparer` à `comparaison`, même si une ancienne banque indique `nombres`. |
| TCF et TCM | `src/tcf/catalog.ts`, `src/tcm-csc/catalog.ts`, `src/tcm-cfr/catalog.ts` | Conserver le domaine réel dans la clé. Un identifiant TCF identique peut désigner des exercices différents selon le test. Écarter les pages d’information et les activités non notables automatiquement du tirage à points. |

**Règles de sélection à vérifier avant livraison**

1. Enregistrer les clés de domaine, niveau ou parcours, diplôme si applicable, thème, unités et types. Changer de branche efface les filtres descendants devenus invalides. Une navigation annulée laisse la copie intacte. Appliquer la vérification des droits avant tout décompte.
2. Unir uniquement les unités cochées. Écarter les doublons par identifiant de ressource, support et question. Un même énoncé sur deux documents différents ne suffit pas à identifier un doublon. Conserver une rubrique principale par question pour le bilan. Isoler les ajouts manuels.
3. En cas de tirage partiel, répartir les places à tour de rôle entre les rubriques en respectant les groupes liés. Si la quantité empêche de couvrir les rubriques retenues, annoncer la difficulté et proposer un ajustement. Ne jamais remplir avec le thème voisin.
4. Conserver le diagnostic par rubrique, le détail de la sélection, la série figée et le tirage. Réévaluer la compatibilité au changement de support ou de mode. Présenter tout changement de quantité avant lancement.
5. Compter au bilan les questions distinctes présentées et celles à revoir par rubrique. Le total par rubrique concorde avec le bilan de partie. Une révision ne modifie pas le premier bilan.

## Plan de livraison

Priorités **P0** pour le premier parcours utilisable, **P1** pour le périmètre complet, **P2** pour les extensions. À la fin de chaque lot, consigner les tests réellement exécutés et le commit dans la dernière colonne.

| Lot | Priorité | Dépend de | Livrable et preuve attendue | État / commit |
| --- | --- | --- | --- | --- |
| 00 | P0 | — | Plan et maquette. Tester le parcours sans aide avec un enseignant et un apprenant. | Maquette vérifiée techniquement · essai en classe à faire |
| 01 | P0 | 00 | Politique de domaines commune et inventaire actualisé. Prouver les refus par lien, import, reprise et compte restreint. | Politique commune des exemples et des fiches, contrôle des activités et inventaire vérifiés. Aucun import dans le pilote. Contrôles serveur des salles testés au lot 11. |
| 02 | P0 | 01 | Conversion fidèle d’une fiche et diagnostic. Comparer une sélection modifiée de 12 questions sur plusieurs pages avec son corrigé. | Comparaison de 12 questions modifiées et générées réussie. Bibliothèque et fiche courante raccordées, nouveau tirage avec aperçu et annulation. Boutons du générateur réservés à la recette. |
| 03 | P0 | 01, 02 | Accueil, choix par thème ou module, préparation unique, reprise, création depuis banque et rédaction d’un QCM. Vérifier clavier, mobile et retour sans perte. | Sélection du programme réel, consultation des exemples et reprise locale des parties non modifiées. Versions locales nommées pour les créations illustrées, y compris les missions PQ. |
| 04 | P0 | 02, 03 | Quiz au tableau et solo. Pilotes FLE A1 salutations, comparaison de nombres, figures, réception EVA. Valider un exercice par pilote et un bilan explicable. | Tirages réels vérifiés pour les quatre pilotes. Comptage des cartes, chrono, enchaînement du solo et deux terminaux simulés vérifiés. |
| 05 | P0 | 04 | Figaro solo. Choix de mascotte, intentions, trois actions, indice, défaite, défi à reprendre, reprise, erreurs et questions non vues. | Dernière partie ou dernier bilan conservé sept jours sur les séries réelles non modifiées. Reprise du pouvoir testée. Choix de mascotte et orientation du dragon vérifiés. |
| 06 | P0 | 05 | Figaro collectif sur un écran. Vérifier le vote, la correction pilotée, le rôle des équipes et l’absence de résultat nominatif. | Pilote au tableau avec une décision commune. Essai en classe à faire. |
| 07 | P1 | 04 | FLE A1 complet puis A2 puis B1. Pour chaque sous-thème, inventorier les formats, tester les médias, les quatre compétences et l’orientation des questions ouvertes. | Inventaire exécutable des formats et des médias sur les 155 rubriques. Les choix affichent les disponibilités. Un tirage par rubrique contrôlé. Les 30 segments du cas des salutations passent hors connexion sur Chromium. |
| 08 | P1 | 04 | Algèbre et géométrie, puis TCM CSC/CFR. Contrôler les fractions, nombres entendus, unités, graduations et figures. | Images, nombres entendus et figures intégrés. Les 22 rubriques TCM ont fourni un tirage, dont les quatre figures de CSC 17. |
| 09 | P1 | 04 | TCF CSC/CFR/B1. Une écoute commune, plusieurs questions. Transcription différée et modèles de production protégés. | Quiz de compréhension écrite et orale, correction groupée et transcription différée quand la source en fournit une. Associations, formats à cocher et productions orientés vers les ateliers. Atelier complémentaire indiqué pour le texte CFR absent de la banque du test. |
| 10 | P1 | 04 | Logistique EVA (test mixte) et PQ (situations pratiques uniquement). Contrôler l’absence d’entrée AFP ou CFC autonome. Tester les documents professionnels et les comptes dédiés. | 143 modules EVA vérifiés en tirage mixte, 13 missions guidées en PQ et 39 décisions jouables sur 13 cas d’entraînement. |
| 11 | P1 | 03, 04 | Accès direct aux salles, QR, console, appareil partagé et défis locaux. Vérifier la reconnexion, l’enseignant sans clé et la salle complète. | Manches de partage proposées au professeur en cas de dépassement. Essais locaux réussis avec deux navigateurs élèves et 60 places sur le Worker de test. Essai physique à faire. |
| 12 | P1 | 06 à 11 | Recette transversale, bilans, impression, préchargement, retour arrière. Activer le bouton standard et compact après validation. | [Protocole reproductible et grille de décision](recette.md). Les essais sur le matériel de classe, auprès des enseignants et des apprenants et sur le service déployé restent à faire. |
| 13 | P2 | 12 | Lien solo révocable, variantes d’équipe et combat coopératif synchronisé. Chaque extension exige une décision de déploiement distincte. | Proposition |

## Points techniques de reprise

- **Catalogue** — revoir `scripts/interactive-inventory.mjs`, `scripts/game-pool-catalog.mjs` et `scripts/certify-game-pool.mjs`. Parcourir les contextes actuels de `topicsForDomain` et `typesForTopic`, vérifier trois tirages et les seize positions des séries. Comparer les sources à jour, les générateurs et les médias. Ne pas considérer la vérification de l’empreinte d’un ancien inventaire comme une certification.
- **Sélection** — conserver le maximum actuel de 16 types par série, les limites particulières de chaque type et les séries indivisibles. En salle, respecter aussi la limite du serveur. En cas de dépassement, proposer deux manches, afficher leurs effectifs et attendre le choix du professeur.
- **Figaro** — séparer son moteur déterministe du duel historique. Phases proposées `intention → réponse → aide éventuelle → correction → action éventuelle → résolution → suite ou bilan`. Sauvegarder un identifiant de tour, l’état des deux combattants, les tentatives, la file de révision et le tirage. Ignorer un clic déjà consommé. Les effets lisent le résultat et ne calculent aucun dégât. Après interruption, reprendre sans compter une réponse deux fois. Utiliser une clé de stockage versionnée distincte des duels existants.
- **Salles et données** — vérifier le comportement d’une session élève Logistique active sur `/interactif/rejoindre` avant toute modification du routage. L’accès anonyme à une salle ne donne pas accès à l’éditeur. Distinguer la console du même navigateur et les appareils distants. Conserver la séparation entre autorisation de création, accès à la salle et droits sur les contenus.
- **Durées actuelles** — brouillon local 24 heures après ouverture, bilans Classe/Solo sept jours après usage, salle deux heures au maximum. Montrer clairement ce qui reste local et ce qui expire. Les nouveaux liens d’entraînement auront leur propre politique d’expiration et de révocation.
- **Migration** — garder les liens `/interactif`, les identifiants de fiches et les paramètres de brouillon ou de série. Rouvrir les anciennes séries autorisées. Si une série n’entre plus dans le périmètre, expliquer le blocage sans effacer les données. Activer la nouvelle entrée progressivement. Prévoir le retour au parcours précédent sans réécrire les sauvegardes.

## Recette à exécuter lors de l’implémentation

| Cas | Résultat attendu |
| --- | --- |
| Même fiche depuis le générateur et la bibliothèque | Même tirage, réponses éditées conservées. Le bouton de nouveau tirage change seulement ce qui peut être généré. |
| Fiche comprenant 6 QCM, 2 activités guidées, 1 théorie, 1 image manquante | Dix entrées expliquées. Six questions candidates au combat. Aucun lancement silencieux avec une sélection différente. |
| Fiche entièrement ouverte | Atelier proposé, modèles accessibles après le travail. Aucun faux score. |
| Salle d’écoute avec un extrait et trois questions | Une lecture groupée selon les conditions du support. Aucune transcription ou solution avant la phase autorisée. |
| Premier essai faux, deuxième juste | Un tour enregistré, réussite aidée, dégâts réduits de 10, aucun gain d’énergie, question à revoir. |
| Pause après choix du pouvoir, fermeture, reprise | Une seule dépense et un seul calcul des dégâts. Aucun retour à la première question. |
| Victoire avant la fin ou défaite anticipée | La manche continue en entraînement sans dégâts. Seul un arrêt laisse des questions non vues. |
| Deux équipes sur un appareil et une salle sur plusieurs téléphones | Aucun mélange des règles locales et réseau. Pas de résultat transmis deux fois lors d’une reconnexion. |
| Absence de réseau, stockage plein, son ou image manquant | Avertissement précis et action de reprise. Aucun message « prêt » trompeur. |
| Affichage à 360, 390, 768, 1 366 px, projecteur et zoom 200 % | Aucune réponse inaccessible. Lettres et formes distinctes, clavier et réduction des animations opérationnels. |

Reprendre les tests existants dans `tests/interactive/`, en particulier `fiches-access.test.mjs`, `source-adapters.test.mjs`, `pools.test.mjs`, `competition-core.test.mjs`, `duel.test.mjs`, `setup-home-browser.mjs`, `solo-browser.mjs`, `classroom-browser.mjs`, `competition-browser.mjs` et `duel-browser.mjs`. Adapter les scénarios de catalogue qui s’appuient sur Gattegno ou TPM. Réconcilier les attentes sur le bouton désactivé dans `tests/grammar/fle-exercices.mjs` et le lien actif de `tests/interactive/mobile-browser.mjs`. Ajouter des tests de parité fiche/jeu, de droits et du moteur Figaro. Ces suites concernent le futur code de production.

## Preuves du lot 00

La maquette couvre **sept séries fictives**. Elles contiennent six questions de FLE A1, trois pour chacun des quatre exemples Algèbre, Géométrie, TCF et TCM, six pour EVA et six pour PQ. Le nouveau sélecteur en réemploie 24, complétées par 63 nouvelles questions. La maquette comporte donc 93 questions distinctes, dont 87 proposées par thème ou module. Les six questions du test mixte EVA restent groupées dans leur fiche. Elles ne modifient aucune banque de production.

| Contrôle reproductible | Observation sur la V2.1 |
|---|---|
| Sélecteur FLE | Faire connaissance donne 15 questions. L’identité seule en donne 3. Le passage à la famille donne 9 questions et remplace la sélection précédente. Vérifier aussi A2 et B1. |
| Logistique | EVA 307 et 308 donnent 12 questions, puis 308 seul en donne 6. Une erreur volontaire au module 308 est reprise seule en révision. Le bilan initial est conservé. Le passage à PQ conserve la mission d’inventaire entière. |
| Autres domaines | Tester les additions, le périmètre du carré et les deux tests CFR. Comparer les questions préparées à la branche sélectionnée. |
| Affichage Chromium à 360, 390, 768, 1 200 et 1 366 px | Accueil, préparation, dialogue, édition, aperçu, changement de mode, pause et bilan. Aucun débordement horizontal sur les parcours testés. |
| Question ajoutée dans la copie | Six deviennent sept. Figaro annonce 4 + 3. Changer de mode, revenir et annuler rétablit les six questions. |
| Quiz de la classe et quiz individuel | Révélation par le professeur au tableau. Correction immédiate au premier choix en solo. Six cartes A–F distinctes en mode impression. |
| Figaro solo et collectif | Gain d’énergie, protection, pouvoir, réussite aidée, victoire et défaite avant la dernière question. Les six questions sont traitées. Le bilan initial survit à la révision. |
| Banques et manches | Les sept exemples se jouent jusqu’au bilan. Neuf questions distinctes donnent 5 + 4 et deux fins de manche. La création PQ exige le contexte de travail. |
| Salles | Le lien ouvre la saisie du code. Le serveur reste à déployer après recette. |

### Rejouer les contrôles

Depuis la racine du dépôt, avec Node et les dépendances du projet. Le test du navigateur utilise Chromium via Playwright. La variable `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` permet de choisir son exécutable.

```sh
node docs/jouer-en-classe/figaro-equilibre.cjs
node docs/jouer-en-classe/verifier.cjs
node docs/jouer-en-classe/autonome.cjs --verifier
```

Le premier script calcule les trajectoires de combat indépendamment de l’interface. Le deuxième pilote la maquette dans Chromium et sert uniquement ses trois ressources locales. Le dernier vérifie que le fichier à télécharger correspond au HTML source et aux deux mascottes intégrées.

| Questions dans la manche | Suites de résultats | Victoire possible | Dont protection indispensable |
|---:|---:|---:|---:|
| 3 | 27 | 7 | 4 |
| 4 | 81 | 30 | 9 |
| 5 | 243 | 61 | 16 |
| 6 | 729 | 103 | 40 |

Une suite distingue pour chaque réponse une réussite autonome, une réussite aidée ou un échec. Compter chaque suite une seule fois, y compris lorsque le combat prend fin avant le dernier tour. La protection est indispensable si une suite permet une victoire et que toutes les stratégies gagnantes la nécessitent. Ces valeurs ne sont pas des taux de réussite en classe.

### Actualiser les livrables

Modifier uniquement [le HTML source](maquette.html) pour les parcours. Les images utilisent les deux mascottes ClairFLE de `public/lib/images/interactive/`. Régénérer les captures et la copie autonome, puis relire le cahier illustré.

```sh
node docs/jouer-en-classe/verifier.cjs --captures
node docs/jouer-en-classe/autonome.cjs
node docs/jouer-en-classe/autonome.cjs --verifier
```

**Limites de la maquette.** Les données vivent dans l’onglet. Les contrôles du formulaire portent sur les champs, le nombre de propositions, le choix de la bonne réponse, les doublons textuels et la présence d’un cas PQ. La pertinence pédagogique, les équivalences numériques et l’éligibilité métier des contenus ne sont pas certifiées par cette maquette. Les essais en classe, la conversion depuis une vraie fiche, les autorisations, la reprise après fermeture, la lecture audio et les objectifs de performance restent à valider lors des lots correspondants.

### Contrôle du lot 02

La carte **Utiliser une fiche** charge la bibliothèque à la demande si le service est configuré. La sélection autorisée est une copie en mémoire. La bibliothèque est relue avant lancement, reprise après pause, révision et nouvelle partie. Si la version change, ouvrir explicitement la nouvelle fiche. Une fiche enregistrée ne reçoit une nouvelle graine qu’avec **Nouveau tirage**. La graine et les positions d’origine sont conservées sur les séries mixtes. La sélection partielle demande confirmation.

Le test de parité `tests/interactive/figaro-sources.test.cjs` compare 12 questions, dont une fraction modifiée, au résultat de `buildWorksheets` sur deux pages. Il contrôle les corrigés, les positions des pages, le nouveau tirage et la conservation des modifications. La suite `tests/interactive/figaro-browser.mjs` vérifie le pilote à 360, 390, 768 et 1 366 px. Les supports non restitués sont signalés. Les fiches ouvertes dans le générateur, les médias et les activités guidées restent à raccorder.


### Contrôles des lots 03 à 05

**Par thème ou module** utilise les rubriques du générateur. **Créer un jeu** permet aussi de partir de cette banque. La conservation du tirage par rubrique évite de changer les questions d’un module quand on en retire un autre. La préparation garde les activités guidées à part. Elles ont leur support, leur consigne et un modèle à consulter après l’activité. Les décisions guidées ne donnent aucun point.

Le test de sources parcourt chaque rubrique avec une graine fixe. Au moins une question jouable a été trouvée sur les 85 sous-thèmes A1, 55 A2, 15 B1, 30 types d’algèbre, 18 de géométrie et 143 combinaisons de module et de diplôme EVA en vérification des connaissances. Les 13 tâches pratiques PQ sont des ateliers sans notation automatique. Ce contrôle porte sur un tirage de chaque rubrique. Il ne valide ni la totalité des formats ni toutes les graines. La lecture TCF, le TCM et le raccordement des images et des écoutes sont partiels.

Une lecture commune reste entière dans la manche. La vérification de l’algorithme couvre deux groupes de 4 et 5 questions et un cas impossible. Un groupe indivisible trop long reste jouable en quiz. Au lancement d’une série du programme ou d’une fiche non modifiée, le navigateur garde pendant sept jours la référence, la graine, une empreinte et les décisions. L’utilisateur peut effacer cette reprise depuis l’accueil. Aucune question, solution ou donnée personnelle de la fiche n’entre dans le journal. Le service est consulté à nouveau pour une fiche enregistrée. La série est contrôlée avant de rejouer les décisions dans l’ordre. Le test vérifie notamment la reprise à 80 et 40 PV après le pouvoir, énergie à zéro et tour terminé. En cas de changement du document, une reprise est refusée. Les démos et copies modifiées restent temporaires.

Le test `tests/interactive/figaro-library-browser.mjs` simule la réponse du service sur une installation où `VITE_FICHES_API_URL` est configuré. Il vérifie les appels en lecture seule, la première question et le changement de version avant reprise. Il n’écrit aucune fiche distante.


### Supports du quiz et correction groupée · lots 07 à 09

- Le programme propose un document complet de compréhension orale par rubrique FLE. Sur le tirage 19, les 85 rubriques A1, 55 A2 et 15 B1 disposent chacune d’un audio présent sur disque et d’une série complète de QCM. Une rubrique sans document compatible garde un diagnostic. La sélection des écoutes refuse le repli automatique sur Les salutations.
- Le quiz conserve les images des énoncés et des choix, les pistes et les limites d’écoute. La progression du groupe reste visible. Le bilan et la transcription ne sont dévoilés qu’après la dernière réponse du document. Les écoutes restent réservées au quiz pour éviter une correction prématurée en combat.
- Les 14 tests des suites `figaro.test.mjs` et `figaro-sources.test.cjs` passent. Sur Chromium à 360 px, `figaro-listening-browser.mjs` a vérifié un téléchargement interrompu, la reprise, la lecture puis six questions hors connexion jusqu’au bilan. Le contrôle TypeScript ciblé des 15 fichiers Figaro passe. Ces contrôles ne certifient pas tous les tirages ni une salle synchronisée.


### Ateliers et tests mixtes · lots 07, 09 et 10

- Un tirage du programme FLE sur les 155 rubriques vérifie la présence et le modèle des productions écrites et orales guidées. Le niveau B1 ajoute une lecture guidée. Le modèle reste dans un volet séparé. Ces activités ne donnent aucun point.
- TCF CSC, CFR et B1 proposent les quatre compétences. Formulaires, scènes, dialogues, associations de documents, écoutes en images et textes à compléter passent en atelier. Les activités sont adaptées lors de la conversion du tirage existant. Le générateur ne tire aucune deuxième série. La banque du deuxième exercice de production écrite CFR a renvoyé un emplacement vide sur le tirage 19. Le diagnostic le signale.
- Sur le même tirage, les 143 modules de vérification EVA ont fourni 850 QCM et 286 activités guidées en mathématiques et mises en situation. Diplôme, année et types se règlent dans EVA. Pour les 13 missions de travail PQ, le test compare la fiche et le programme, vérifie chaque référence d’image, l’ordre des étapes et l’exclusion du compte restreint. Le modèle n’est accessible qu’à la dernière étape. Les entretiens et les banques AFP ou CFC autonomes restent exclus.
- Les cinq tests de `figaro-sources.test.cjs` passent, ainsi que le contrôle TypeScript ciblé sur 18 fichiers. Le scénario navigateur couvre désormais le franchissement de toutes les étapes avant ouverture du modèle. Un essai métier avec un formateur reste à faire.


### Fiche en cours et nouveau tirage · lots 02 et 03

- Lancer le serveur de recette avec `VITE_FIGARO_PILOT=true` pour essayer les boutons standard et compact du générateur. Par défaut ils restent désactivés. La route du pilote reste disponible aux comptes autorisés. Pour revenir au comportement antérieur, retirer la variable puis reconstruire l’application.
- **Jouer cette fiche** passe une seule copie en mémoire au navigateur, après contrôle des droits et de la version. L’entrée de jeu dans l’historique ne contient aucune fiche. Le retour retrouve la fiche d’origine et le même tirage. Une copie issue du générateur n’est pas enregistrée dans la reprise locale. **Nouveau tirage** montre les questions et les activités guidées avant le remplacement. L’annulation conserve la préparation et les ajouts.
- `tests/interactive/figaro-current-browser.mjs` passe sous Chromium avec le pilote activé. Douze questions, aperçu différent, annulation, lancement au tableau, retour au générateur avec la graine initiale et deux pages inchangées. Le test `figaro-browser.mjs` passe sur quatre largeurs avec le parcours EVA et le défilement intégral des étapes PQ. Le contrôle TypeScript ciblé passe sur 22 fichiers.

### Salles et appareil partagé · lot 11

- Dans le pilote, préparer un quiz de comparaison depuis **Par thème ou module → Algèbre**. En classe, ouvrir **Sur les téléphones ou en défi local**. Le défi peut reprendre sur le même tirage dans l’onglet. La séance au tableau conserve la série en cas d’échec de création. Les résultats de la salle ne sont pas reportés sur une séance locale.
- Les QCM du programme sans ajout personnel, sans écoute ni pièce jointe sont éligibles à la salle. Les fiches, questions personnelles et images restent utilisables sur l’appareil de classe. L’écoute conserve sa correction groupée au tableau ou en solo. Les ateliers et PQ ne sont jamais envoyés aux téléphones.
- Le service doit annoncer `figaro-classroom-v1` et être hébergé sur le service des fiches configuré. Le nouveau point d’entrée contrôle la clé enseignant et le compte avant de vérifier chaque identifiant d’activité dans le programme. Le texte pédagogique vient du navigateur de l’enseignant. Le serveur valide sa structure, sans pouvoir en certifier le sens. Il remplace le titre par la matière et supprime les identifiants d’origine. Ni la clé ni le compte ne sont transmis aux participants.
- Relancer `node scripts/figaro-programme.cjs --check` après une modification des banques. La liste de 107 rubriques se reconstruit sans `--check`. Tester le Worker sans le déployer avec `node tests/interactive/competition-worker.mjs`. Dans Miniflare et SQLite, 60 places occupées, refus de la 61e, 60 réponses simultanées à 1 000 points et rang partagé. Le compte restreint ne peut pas créer une salle d’additions. Voir [le rapport du Worker](../interactive/competition-worker-results.json).
- Les suites `competition*.test.mjs` et `figaro.test.mjs` passent, soit 48 tests. `node tests/interactive/figaro-room-browser.mjs` a vérifié dans trois contextes Chromium le refus sans clé, le QR, la reconnexion sans second vote, le bilan, puis le défi sur le même appareil et le même tirage. Les contrôles TypeScript ciblés passent sur le client et le Worker. Deux appareils physiques et un essai en classe restent nécessaires pour la mise en service. Aucun déploiement du Worker ni ouverture générale des boutons.


### Création personnelle et options · lots 03 à 05 et 12

- **Créer un jeu → Logistique PQ** demande un cas de travail et une à six décisions vérifiables à saisir dans l’ordre. Les autres matières acceptent jusqu’à cent questions. **Enregistrer le jeu sur cet appareil** conserve une nouvelle version nommée du texte et du corrigé dans le navigateur. Chaque version est effaçable. La bibliothèque des fiches reste inchangée. Une série mixte, les pièces jointes et les exemples du pilote ne sont pas recopiés dans ce stockage.
- **Options du jeu** conserve la chouette dorée par défaut et propose les 29 mascottes autres que le dragon fixe de droite. En quiz, le chrono est facultatif. Il est désactivé pour les écoutes. Au tableau il révèle la correction, en solo un dépassement est compté séparément des erreurs. L’enchaînement facultatif du solo laisse six secondes de correction. Les journaux de partie autorisés mémorisent le réglage et le temps à la seconde près.
- La salle porte le titre « Quiz proposé par l’enseignant » attribué par le serveur. Les identifiants du programme et les droits sur les activités sont contrôlés. Le texte transmis par l’enseignant ne porte aucune certification éditoriale.
- `tests/interactive/figaro-options-browser.mjs` passe à 360 px. Mission créée puis enregistrée, rechargée, jouée et supprimée, changement de mascotte, sens du dragon, chrono, pause, reprise, passage automatique et distinction entre questions sans réponse et non vues. Les 26 tests des suites Figaro et API de compétition passent. Le contrôle TypeScript ciblé passe sur 38 fichiers.

### Décisions PQ, figures TCM et texte illustré CFR · lots 08 à 10

- **Par thème ou module → Logistique PQ** permet de jouer les décisions d’un cas de travail ou d’ouvrir l’atelier pratique complet. Le test de sources vérifie la présence d’un cas par mission, trois décisions liées, 39 questions distinctes avec corrigé, la conservation des consignes originales et le refus du compte restreint. Cet entraînement complète le programme. Il ne modifie ni l’évaluation pratique ni les fiches enregistrées. Les décisions sont jouées dans l’ordre sur l’écran de classe ou en solo.
- Les 13 rubriques TCM CSC et 9 CFR donnent chacune des questions sur le tirage 19. La sélection du programme CSC 17 demande quatre formes, ce qui permet de proposer les quatre noms pour chaque figure.
- Quand le texte à compléter de TCF CFR n’existe pas dans la banque, la sélection par programme propose un **entraînement complémentaire** identifié comme tel et signale encore l’absence dans le diagnostic. Trois textes originaux à cinq images et leurs modèles sont testés. Une fiche enregistrée garde son contenu exact, sans ajout.
- Les six contrôles de `node --test tests/interactive/figaro-sources.test.cjs` passent. Le parcours PQ de `figaro-browser.mjs` vérifie la sélection, la première décision, le contexte et la progression jusqu’au modèle de l’atelier. Le parcours général est vérifié à 360, 390, 768 et 1 366 px sous Chromium.

### Préparation et supports en projection · lots 02, 03 et 12

- **Voir les questions** présente les propositions et supports visuels à la demande. Dans **Mélanger l’ordre**, comparer l’aperçu au tirage précédent puis valider ou annuler. Les questions liées gardent leur ordre dans le bloc. Un cas PQ ou un seul bloc indivisible ne propose aucun mélange. La reprise vérifie la permutation et l’empreinte du tirage avant de rejouer les décisions.
- Sur la fiche courante de 12 questions, `figaro-current-browser.mjs` vérifie la conservation des valeurs, l’ordre validé et le retour à la graine initiale. Les 13 tests du moteur passent, dont le refus d’une permutation qui répète une question ou sépare deux étapes.
- La commande **Agrandir les supports** ouvre les illustrations de l’énoncé et des propositions, les figures ou les suites dans une fenêtre séparée des boutons de réponse. Elle suspend le chrono. Le test `figaro-browser.mjs` vérifie le passage à 150 %, le retour du focus après Échap et la reprise au même endroit. Il vérifie aussi l’agrandissement d’une étape PQ et le parcours général à 360, 390, 768, 1 366 et 1 920 px de largeur.
- **Options du jeu** permet de renforcer le contraste, de comparer les six cartes à la version imprimée et de recharger leurs réglages avant la projection. `node tests/interactive/figaro-print-browser.mjs` vérifie sous Chromium le changement de la forme A, les deux sens de retournement de la planche à six cartes, deux pages PDF A4 et la restitution des quatre seules réponses d’une question A–D à 1 366 × 768. L’alignement sur une imprimante physique reste à vérifier. Le contrôle TypeScript ciblé passe sur 43 fichiers et le contrôle oxlint sur le pilote et ses tests.

### Jeux personnels et reprise · lots 03 à 05 et 12

- Les douze domaines prévus sont proposés selon les droits, y compris TCF B1. Les questions personnelles d’un quiz acceptent une réponse vérifiable sans indice. L’activation de Figaro nécessite l’indice et l’explication. Ces champs restent exigés pour les décisions pratiques PQ. Dans **Voir les questions**, développer une question personnelle pour la modifier ou la retirer.
- **Garder un brouillon pendant 24 heures** conserve sur demande un jeu personnel textuel dans le navigateur. Sa réouverture reporte l’expiration. Le brouillon est distinct des versions nommées et du journal de reprise. La lecture revérifie le compte et refuse un jeu hors périmètre ou un contenu invalide.
- Une version personnelle enregistrée et jouée sans modification peut être reprise pendant sept jours. Le journal contient son identifiant et les décisions de jeu. La réouverture recherche la version autorisée et vérifie la série avant de restaurer le tour. Les créations en cours, les fiches ouvertes dans le générateur et les démonstrations restent temporaires.
- `figaro-options-browser.mjs` vérifie sur Chromium à 360 px la reprise PQ après actualisation, la modification d’une question TCF B1, le quiz sans indice, la récupération et l’effacement du brouillon, puis les options de mascotte et de minuterie. Les treize tests de logique, les 43 fichiers du contrôle TypeScript ciblé et le contrôle oxlint passent.

### Composer une séance dans l’onglet · lots 02 et 03

- Depuis un jeu personnel, une fiche ou un thème compatible, **Ajouter un thème ou module** ou **Ajouter une fiche** ouvre l’aperçu de la série réunie. L’ajout nécessite une validation. Les deux actions peuvent se succéder et la rédaction de questions reste disponible. Les exercices liés et les écoutes gardent leurs groupes respectifs. Le pilote refuse la répétition d’une même piste, d’une fiche ou de questions identiques, ainsi que l’ajout d’une mission PQ.
- Chaque source est contrôlée au lancement et à la reprise. La série composée reste dans l’onglet tant qu’elle n’est pas enregistrée volontairement. Le partage d’une série composée sur les téléphones reste désactivé.
- Avec une API de bibliothèque simulée, `figaro-library-browser.mjs` vérifie l’ajout du thème FLE A1 des salutations aux douze questions d’une fiche de comparaison, la conservation des douze énoncés, la lecture seule, l’absence de partage et le refus de reprise après modification de la fiche. Les quatorze tests moteur, le contrôle TypeScript ciblé sur 44 fichiers et le contrôle oxlint passent.

### Quatre compétences des fiches FLE · lots 02 et 07

- Une copie de fiche de lecture ou d’écoute reprend le document du scénario, la piste, les questions sélectionnées, leur ordre et les modifications de forme et de texte. Les illustrations remplacées restent attachées à leur proposition. Une sélection devenue introuvable est signalée. Les documents entièrement à choix unique sont jouables en quiz. Une réponse ouverte conserve le document entier, toutes ses questions et sa correction dans un atelier guidé.
- L’atelier des quatre dialogues reprend les six images, les quatre extraits, la consigne orale et les deux écoutes de la liste d’origine. L’atelier de production reprend le scénario écrit et les modifications de consigne, la scène à deux rôles ou les quatre images, avec le modèle replié. Les cartes recto et verso ne créent aucune activité supplémentaire.
- La conversion vise les pages de scénario CE, PE et PO et les écoutes de type document ou scènes. Les anciennes pages sans ces paramètres et les dossiers FIDE restent dans la fiche. Une activité de production ne donne aucun point.
- Les 22 tests de logique et de sources passent avec `node --test tests/interactive/figaro.test.mjs tests/interactive/figaro-sources.test.cjs`. Les deux nouveaux tests comparent les sélections, substitutions d’illustrations, pistes, rôles et champs édités du dossier des salutations. Le contrôle TypeScript ciblé sur 45 fichiers et oxlint passent.

### Images du formulaire de création · lots 03 et 12

- **Joindre une image de la bibliothèque** permet de rechercher une illustration, de vérifier son ouverture et de la changer ou la retirer avant de valider. L’aperçu élève, le quiz et le combat utilisent la même image. La version personnelle et le brouillon conservent un chemin de la banque de la matière. Les fichiers importés, adresses externes et documents privés sont refusés.
- Vérification sur disque des 2 518 illustrations de vocabulaire pour le FLE et le TCF, dont 435 accessibles en maths et TCM et 823 en logistique. Aucun fichier manquant dans cette sélection. Les 14 tests du moteur passent avec le refus des chemins arbitraires et des images hors matière.
- `figaro-options-browser.mjs` vérifie à 360 px l’ajout d’une illustration de camion à la première décision d’un cas pratique, sa réouverture après actualisation, son affichage après préchargement et la reprise de la partie. Le contrôle TypeScript ciblé sur 47 fichiers et oxlint passent.

### Quantité et couverture par rubrique · lots 03 et 12

- Dans la banque du cours, **Choisir le nombre de questions** affiche un exemple par rubrique, les quantités disponibles et le total des ateliers guidés. Sans intervention, le jeu conserve le tirage complet. Le choix d’une quantité réutilise exactement l’aperçu de ces rubriques.
- Le sélecteur répartit les questions ou les documents entiers à tour de rôle. Toutes les rubriques jouables gardent au moins un élément. Les valeurs qui imposeraient de couper une écoute ou d’écarter une rubrique sont exclues. Les cas pratiques PQ conservent leur ordre et leur quantité. Le journal conserve la quantité choisie avec la graine initiale.
- Chromium à 360 px vérifie les 12 questions des modules 307 et 308, puis 5 questions réparties en 3 et 2 et le retour au sélecteur. Les 23 tests de logique et de sources vérifient notamment un ensemble de trois questions liées et la reconstruction de la même sélection. Les cinq largeurs de la recette générale, le contrôle TypeScript ciblé sur 48 fichiers et oxlint passent.

### Supports indisponibles · lots 04 et 12

- En cas d’échec de téléchargement ou de décodage, le jeu indique les numéros concernés, sans montrer le chemin du fichier ni la proposition en cause. Un incident sur une seule question inclut tout le document lié. **Réessayer** conserve la série.
- Si un autre groupe reste disponible, il est possible d’écarter le groupe signalé et de revenir à la préparation. Le choix doit être confirmé avant le lancement. La nouvelle copie reste temporaire. Une reprise en cours, une mission PQ ou une série qui deviendrait vide ne propose aucun retrait.
- Les 40 tests du moteur et des médias passent avec `node --test --test-concurrency=1 tests/interactive/{figaro,media,full-preload}.test.mjs`. Le contrôle TypeScript ciblé et oxlint passent. Sur Chromium à 360 px, `figaro-listening-browser.mjs` simule une panne, vérifie la protection de la dernière écoute, le nouvel essai hors connexion après préchargement, puis le retrait explicite d’un groupe et le lancement des autres groupes.

### Retour, interruption et écoute · lots 04, 05 et 12

- Le retour du navigateur ferme l’aperçu de la question, quitte un réglage ou met en pause la partie locale. Une seule entrée de navigation intermédiaire contient un repère d’écran, sans fiche, réponse ou donnée de compte. Le bouton du générateur revient à la fiche d’origine. Le jeu demande confirmation avant de quitter une préparation courante modifiée.
- Une pause ou le masquage de l’onglet suspend le son et le chrono. Le lecteur conserve sa position et ne repart que sur demande. Une interruption suivie de la reprise d’une même lecture ne doit pas consommer une autre écoute. Quitter une partie enregistrable ouvre les commandes de pause. Terminer prématurément et abandonner demandent confirmation.
- Les cinq parcours Chromium `figaro-listening-browser.mjs`, `figaro-current-browser.mjs`, `figaro-browser.mjs`, `figaro-options-browser.mjs` et `figaro-library-browser.mjs` couvrent l’écoute hors ligne après retour, le retour à la fiche, la restitution du focus, le refus d’un arrêt et le contrôle des droits à la reprise. Le contrôle TypeScript ciblé sur 49 fichiers et oxlint passent.

### Choix des compétences et mesure du rendu · lots 07 et 12

- Le professeur peut choisir directement la compétence FLE. Le filtre du support comporte dix formats de lecture, trois de production écrite et sept d’écoute. Les quatre dialogues en images, les cartes de rôles et les récits en quatre scènes disposent chacun de leur entrée. Les exercices ouverts passent en atelier sans points. Une rubrique indisponible est signalée, sans changer de format. Ces supports restent locaux.
- Les 24 contrôles de `node --test tests/interactive/figaro.test.mjs tests/interactive/figaro-sources.test.cjs` passent. Pour 155 rubriques A1 à B1, un tirage par compétence vérifie la présence des supports, des questions ou du modèle. Les vingt filtres ont été testés sur les salutations. Le contrôle ne certifie pas chaque variante des banques. Le contrôle TypeScript ciblé sur 49 fichiers et oxlint passent.
- `figaro-skills-browser.mjs` vérifie sur Chromium à 360 px sept parcours de préparation, l’aperçu des questions ou l’atelier avec modèle fermé, puis le retour au filtre précédent et le changement de matière.
- `figaro-timing-browser.mjs` mesure la démo solo déjà chargée, entre le clic et deux rafraîchissements avec l’état attendu. Chromium 156 sans écran, vingt répétitions par largeur après le premier essai. Le 95ᵉ centile atteint respectivement 49, 40, 34 et 34 ms à 360 × 820 pour démarrer, répondre, attaquer et avancer. À 1 366 × 768, on relève 37, 33, 33 et 36 ms. Premier démarrage du jeu en 68 et 35 ms. Ces chiffres excluent le chargement initial de la page, les médias et le réseau de la classe. L’essai sur appareils physiques reste à faire.

### Inventaire FLE et cadrans · lots 07 et 12

- `node scripts/figaro-fle-formats.cjs --csv > inventaire.csv` construit le relevé du jour. Chaque ligne associe une rubrique à un format, y compris quand il manque. Le script essaie chaque position de départ en lecture, écoute par document, production écrite et orale. Pour les quatre dialogues en images, il vérifie un tirage par rubrique. Il compte séparément les supports utilisables en quiz et ceux réservés à un atelier.
- Le relevé de recette porte sur 155 rubriques, 3 565 couples rubrique et format, dont 706 vides au moment du contrôle. Les 27 340 rattachements de supports testés ont donné 15 000 quiz et 12 340 ateliers. Un même document lié à deux rubriques compte deux fois. Aucun échec de conversion et aucun fichier absent parmi les 6 229 chemins testés sur disque. Ces nombres évoluent avec les banques. Le test ne juge ni la diversité des textes, ni la qualité des pistes, ni la disponibilité du réseau.
- Le sélecteur indique le nombre de supports de chaque rubrique pour le format choisi. Les rubriques non servies restent cochées tant que l’utilisateur ne les retire pas. Si toutes les rubriques choisies sont vides, le bouton de préparation est désactivé.
- Les 25 cadrans de la lecture A1 utilisent le même composant que la fiche. Les 21 horloges à aiguilles et 4 affichages numériques restent visibles dans le quiz, l’aperçu et l’atelier. Ces séries restent au tableau ou en solo tant que l’écran partagé ne sait pas rendre les cadrans.
- Les 38 tests de `node --test --test-concurrency=1 tests/interactive/figaro.test.mjs tests/interactive/figaro-sources.test.cjs scripts/test-fle-ce-a1.cjs` passent. Le contrôle TypeScript ciblé sur 51 sources et oxlint passent. Le parcours Chromium de `figaro-skills-browser.mjs` vérifie en plus le compteur des 25 cadrans et leur agrandissement à 360 px.

### Nouveau tirage d’une fiche mixte · lots 02 et 12

- L’action renouvelle les blocs générables via la graine locale du générateur. Les saisies libres, les documents FLE ou TCF choisis et les récits EVA conservent leur sélection. La graine globale, qui pilote aussi les figures TCM appariées, ne change pas. Les reprises du premier pilote gardent leur ancien mode de calcul.
- Le jeu vérifie si du contenu a réellement changé avant d’ouvrir l’aperçu. Un simple changement d’identifiant ou d’ordre ne suffit pas. Après quatre tentatives sans renouvellement, la préparation reste intacte. Les questions ajoutées suivent la copie. Un indice et une explication personnalisés suivent seulement une question dont la source, l’énoncé, les supports, les choix et le corrigé sont inchangés.
- Les 26 tests du moteur et des sources passent. Les comparaisons vérifient le contenu complet du bloc libre sur deux pages ou sur la même page, le renouvellement du bloc voisin, la reprise des deux versions du tirage et les collisions d’identifiants. TypeScript ciblé sur 51 sources et oxlint passent.

### Manches pour le partage · lots 11 et 12

- Une série trop longue propose des manches distinctes de 100 questions et 16 types au maximum. Le professeur voit les effectifs et les numéros avant de choisir. Chaque manche crée une partie indépendante. Au retour, la préparation du tableau garde les questions et leur ordre. Les documents restent entiers. Si un seul dépasse la limite, le partage est bloqué avec un message explicite.
- Le serveur vérifie également le plafond de 16 types déclarés, en plus des droits existants. Les fiches privées restent sur l’appareil. Les titres et les annotations des fiches ne sont pas envoyés en salle.
- Les 41 tests du moteur Figaro, de la compétition et de son API passent. TypeScript ciblé sur 51 sources et oxlint passent. Les parcours Chromium de la fiche courante et de la bibliothèque simulée vérifient notamment une fiche de 108 questions, proposée en deux manches de 54 sur téléphone. Le retour de la seconde conserve les 108 énoncés dans le même ordre.

### Écoute des quatre dialogues · lots 07, 09 et 12

- Les images et pistes des ateliers sont vérifiées et chargées dans l’onglet avant le début de l’activité. En cas de panne, le message précise quelle activité est concernée et permet de réessayer ou de revenir à la préparation.
- L’association de quatre dialogues et six images garde deux colonnes et trois lignes, avec agrandissement. Un lecteur enchaîne les 30 segments de la fiche, y compris la consigne, le temps d’observation, les annonces, les signaux, les deux écoutes et les silences. La pause garde la position. La lecture s’arrête à la dernière piste. Les limites du lecteur de nombres restent inchangées.
- Le programme applique la révision de tirage du sous-thème. Le test sur l’adresse compare images et pistes des fiches de révisions 1 et 2, puis vérifie qu’une nouvelle sélection utilise la révision 2.
- À 360 px dans Chromium, `figaro-skills-browser.mjs` simule la panne de la consigne puis vérifie la reprise, les six images sur trois lignes, la pause et le passage hors connexion sur chaque segment. Le test avance à la fin de chaque piste et compare les deux passages de chacun des quatre documents distincts. Il vérifie l’enchaînement, sans évaluer la qualité des voix. Le test `figaro-listening-browser.mjs` vérifie aussi les dix questions du cas de quiz hors connexion et la correction groupée.

### Observation au tableau · lots 04 et 12

- Après révélation du quiz au tableau, le professeur peut saisir ou effacer un comptage par lettre. Le bilan présente ces observations à part et garde les repères « À revoir ». Les cartes ne produisent aucun taux individuel et ne rejoignent aucune salle. Pour un document audio, les observations se saisissent après la dernière question liée.
- Le journal de reprise garde les nombres saisis avec l’index de la question. Le moteur refuse un comptage en solo, avant la correction, pour une autre question, avec un nombre de cases erroné ou avec des valeurs invalides.
- Les 29 tests de `node --test --test-concurrency=1 tests/interactive/figaro.test.mjs tests/interactive/figaro-sources.test.cjs` passent. TypeScript ciblé sur 52 sources, oxlint et les parcours Chromium `figaro-browser.mjs`, `figaro-skills-browser.mjs` et `figaro-listening-browser.mjs` passent. Le contrôle à 360 px du comptage couvre la saisie de 14 cartes, le bilan après un arrêt anticipé et les contrôles axe du formulaire et du bilan. Les essais avec enseignants et apprenants restent à réaliser.

### Bilan et continuité locale · lots 05 et 12

- Le dernier bilan remplace le journal de partie en cours dans le même emplacement du navigateur. À la réouverture, le jeu vérifie la source et les droits, puis reconstruit le bilan avec les décisions enregistrées. La révision reste temporaire. Quitter une révision conserve le bilan initial. Rejouer ou remplacer un bilan enregistré demande confirmation.
- Le délai de sept jours repart à chaque décision. Les actualisations du minuteur ne le prolongent pas. Avant une écriture ou un effacement, le navigateur compare la source, la version, les réglages et les décisions au dernier état lu. Un onglet en retard détecte alors un changement ou une suppression et poursuit la séance en mémoire avec un avertissement. Ce contrôle sur le stockage local ne garantit pas l’exclusion de deux écritures strictement simultanées.
- Les 19 tests de `node --test tests/interactive/figaro.test.mjs` passent, dont les cas de bilan partiel, de remplacement, d’effacement et de progression dans un autre onglet simulé. TypeScript sur 52 sources et oxlint passent. Sous Chromium à 360 px, `figaro-options-browser.mjs` relit le bilan après actualisation, interrompt une révision puis rejoue une mission personnelle PQ. `figaro-listening-browser.mjs` remplace explicitement le bilan de dix questions et vérifie toujours la reprise après incident.

### Lots 01, 11 et 12 · Accès en cours de partie et recette reproductible

- Le pilote vérifie le profil actif à la reprise de visibilité, au retour sur la page, au clic et à l’expiration locale de la session. Deux connexions Logistique avec les mêmes domaines ont des espaces de jeu distincts. Un identifiant aléatoire de session sépare les sauvegardes sans stocker le jeton d’accès dans le jeu. Les anciennes sauvegardes communes à un code Logistique ne sont pas réattribuées. Se reconnecter avec un code ouvre un nouvel espace.
- Les routes publiques des cartes et de participation par code évitent le préchargement de toutes les disciplines. Une session élève d’évaluation Logistique garde la priorité. Le pilote n’accorde aucun nouveau droit.
- Le test `figaro-access-browser.mjs` ouvre deux sessions de droits identiques, vérifie l’absence de partie récupérable par la seconde, provoque l’expiration pendant la saisie puis tente une invitation et un lien direct avec une évaluation élève active.
- La [recette](recette.md) isole quatre groupes de contrôles. Le groupe `salle` vérifie deux participants, la reprise du service local, le refus du 61ᵉ joueur et les 60 votes simultanés. L’option `--check` évite de réécrire le compte rendu du Worker. Ces tests ne déploient aucun service. Les boutons généraux restent désactivés.

### Lots 02, 11 et 12 · Accès depuis la bibliothèque et cartes en classe

- Sur la version pilote, **Jouer cette fiche** dans la bibliothèque ouvre directement la copie des activités du périmètre. La fiche est relue et sa version est contrôlée avant le transfert, au lancement et à la reprise. Une version périmée est refusée. La recherche, l’onglet, le tri, le filtre et la position de la liste restent temporairement en mémoire pour le retour. L’historique ne contient qu’un repère aléatoire. En dehors du pilote ou pour une autre discipline, le parcours historique reste disponible.
- **Utiliser une fiche** propose une recherche par nom et un filtre de matière et niveau. Les résultats indiquent la date, les matières et la lecture seule selon la source. Un test à 390 px compare les douze questions de la bibliothèque et du pilote, revient sur la même recherche, puis vérifie le refus d’une version devenue obsolète. Le test de la fiche ouverte à 1 280 px vérifie le retour dans le générateur. Aucun de ces parcours n’écrit dans la bibliothèque.
- La palette des cartes du tableau accompagne désormais les questions en salle et sur appareil partagé. Le Worker valide les six formes et les six couleurs. Deux élèves, l’enseignant et le défi local retrouvent la même forme de cœur pour A. Le changement de contraste est opérationnel dans la console. Le test du Worker local avec 60 votes reste concluant.
- Les six scénarios de navigateur du groupe `classe` passent. Les contrôles des trois niveaux FLE tiennent compte de l’intégration de Santé et Vie scolaire dans les leçons. Les 16 tests d’accès ont été rejoués après la mise à jour de cette assertion. Le contrôle TypeScript ciblé des 55 sources et le contrôle de style des fichiers applicatifs concernés sont passés.
- Une exécution locale de Chromium 156 sous charge a atteint 353 ms au 95ᵉ centile pour le retour de réponse à 1 366 px, au-dessus de la cible de 150 ms. Une nouvelle série de vingt essais à chaque largeur avec une charge réduite donne 63 ms à 360 px et 68 ms à 1 366 px. Le passage à la question suivante a pris respectivement 83 et 40 ms. Refaire les mesures sur les appareils du pilote avant de conclure.

### Lots 01 et 11 · Reprendre la console après actualisation

- L’enseignant retrouve **Reprendre la salle** depuis l’accueil Figaro du même onglet après actualisation. **Oublier la salle** retire cet accès local sans fermer la salle. Une nouvelle salle remplace la précédente dans cet emplacement. La durée maximale est de deux heures et le serveur reste responsable de la validité de la salle.
- Le contrôle porte sur la connexion, les domaines du compte et le service configuré. Le jeton de console est séparé des invitations élèves et des anciennes salles. Le stockage de l’onglet ne contient ni clé enseignant, ni mot de passe de connexion, ni texte de la fiche. Si ce stockage échoue, le pilote prévient que l’actualisation ne permettra pas de reprendre la console. La reprise de la salle ne restaure pas les modifications temporaires de la préparation.
- Le groupe `salle` rejoue l’actualisation, retrouve le bilan de la salle, puis simule la perte de connexion du compte et vérifie la disparition de l’accès. La reprise de vote côté élève et la saturation du Worker local à 60 participants restent vérifiées. TypeScript ciblé sur 56 sources sans diagnostic.

### Lots 02 et 03 · Organiser et corriger la copie

- Dans **Voir les questions**, ouvrir une question pour lire sa référence, ses supports et ses choix, puis utiliser **Modifier cette question**. La correction d’un élément issu d’une fiche conserve son document, ses figures, ses choix illustrés et sa place. Une correction reste dans l’onglet et n’est jamais proposée pour une salle en ligne.
- **Organiser les questions** déplace ou retire des blocs entiers. Le compteur indique le nombre de questions conservées. La sélection vide est bloquée. Un simple changement d’ordre garde la possibilité de reprendre une série éligible. Un retrait rend la série temporaire. Les missions PQ du programme et les cas ordonnés ne proposent ni réorganisation ni correction isolée. **Annuler la modification** restaure la préparation précédente.
- Chromium à 1 280 px a interverti deux questions d’une fiche de calcul de deux pages, retiré une troisième, puis vérifié l’annulation et la référence de la première question de la page 2. Une correction a ensuite été appliquée et annulée. Après le quiz, le générateur a retrouvé les deux pages et la graine 13. Les 20 tests du moteur, le contrôle de style et TypeScript ciblé sur 57 sources sont passés.

### Lots 11 et 12 · Révision à la fin d’une salle

- Le tableau présente les réussites du groupe, le nombre de questions vues et non présentées, les thèmes à reprendre et les résultats par question. Le classement reste replié. Chaque téléphone reçoit son bilan individuel après clôture. Le défi sur un appareil partagé garde un bilan collectif.
- Les titres de révision du programme proviennent des libellés publics validés par le Worker. Les noms de fiche, les libellés privés et les références des questions ne servent jamais de titres en ligne. La vérification `node scripts/figaro-programme.cjs --check` retrouve 107 rubriques. Les salles Figaro antérieures sans libellés utilisent leur titre pour la révision. Les autres salles gardent le comportement historique.
- Les 25 tests de logique et d’API des salles ont été rejoués après avoir séparé les deux essais de création, qui déclenchaient ensemble la limite de dix tentatives. Les 14 contrôles des journaux, des accès enseignant et des transcriptions sont passés. Sous Chromium, l’enseignant et deux élèves retrouvent une réponse enregistrée après interruption. Le deuxième élève voit une absence de réponse. Le classement ne s’ouvre que sur demande. La console restaurée et le défi local retrouvent le bilan. Le test du Worker local avec 60 votes simultanés passe, sans déploiement.

### Lots 04, 08 et 12 · Indices de mathématiques et corrections groupées

- Les 30 rubriques d’algèbre, les 18 de géométrie et les 18 rubriques TCM sans audio ont été vérifiées sur le tirage 19. Les indices ciblent la démarche de calcul ou d’observation. Les suites montrent l’écart et le nombre de pas. Les quatre rubriques d’écoute TCM gardent leur quiz et leur plafond d’écoutes.
- Pour les propriétés d’une figure, les cinq questions portent bien sur les angles, les côtés, les paires de côtés parallèles, les axes et les sommets. Les choix sont des nombres adaptés à ces figures, avec « Une infinité » pour les axes. La bonne réponse et sa position restent celles de la fiche.
- Les propriétés liées, classements et suites à plusieurs trous attendent le dernier vote du groupe pour afficher les corrections. Ces groupes sont réservés au quiz au tableau ou en solo. Les journaux déjà créés reprennent leur ancienne version de la série.
- Les 32 tests du moteur et des sources, le contrôle de style et TypeScript ciblé sur 58 sources passent. À 360 px, Chromium a vérifié cinq formulations distinctes, quatre votes sans correction visible, cinq corrections après le dernier vote et la disponibilité du combat pour les périmètres. Ce parcours fait partie de la commande de recette `classe`.

### Lots 04, 10 et 12 · Accompagnement des QCM logistiques EVA

- Les **1 111 questions de vérification à réponse unique** de la publication approuvée disposent d’une aide. Les 161 QCM historiques ont chacun un indice et une explication. Les 80 décisions métier associent un indice au corrigé du cours. Pour les 870 notions, la démarche dépend de la nature de la définition. La correction rappelle le terme et la définition approuvée du module.
- Le rapprochement vérifie le module, l’identifiant et la révision, le libellé normal ou simplifié, la bonne réponse et les choix. Le jeu garde l’ordre tiré. Une modification privée et une révision inconnue ne récupèrent pas de corrigé public. Ces aides concernent les tests EVA. Les gestes observés restent guidés et le parcours PQ garde ses missions.
- L’empreinte des anciennes parties reste vérifiée avec leur propre version des aides. Les 33 tests du moteur et des sources incluent les 1 111 entrées et un tirage des 143 rubriques EVA. TypeScript ciblé sur 60 sources et le contrôle de style passent. À 360 px, Chromium a préparé 12 questions des modules 307 et 308, vérifié les aides des deux modules et la disponibilité du combat puis limité la série à cinq questions.

### Lots 09 et 12 · Conserver le document et le choix de réponse TCF

- Les compréhensions CSC, CFR et B1 gardent le format tiré sur la feuille. Un QCM texte conserve son ordre même si la banque propose aussi des images. Une réponse ouverte déclenche un atelier sans score pour le document entier. Les images choisies, les remplacements, le titre d’annonce et les en-têtes de courrier suivent la copie. L’ancienne adaptation reste réservée aux journaux antérieurs.
- Le lecteur rattache les illustrations et les transcriptions à leur piste. Les preuves d’écoute de la banque restent dans le corrigé. En lecture, le jeu ne cite un passage que lorsqu’il retrouve la réponse complète dans une seule phrase. Quand la justification est incertaine ou révèle une autre réponse, le quiz attend la fin du groupe. Un corrigé signalé à revoir bloque le document.
- Les 35 tests du moteur et des sources passent, dont les formulaires texte, image, lignes, les trois pistes d’une même activité, les remplacements et le vrai ou faux. Chromium à 390 px a comparé deux tirages de la même fiche TCF CSC. Le premier reste textuel. Le second affiche trois illustrations et une réponse libre avec le modèle replié. Le parcours rejoint la recette `bibliotheque`. TypeScript sur 61 sources et le contrôle de style passent.
- La recette `classe` a également été rejouée sur les sept parcours après le lot EVA. Sur 20 répétitions du pilote en local, le 95e centile le plus élevé des actions mesurées est de 103 ms à 360 px et 165 ms à 1 366 px. Les essais physiques et la recette de la salle déployée restent à effectuer.

### Coupure du réseau, stockage et retrait du pilote · lots 02 et 12

- Le retour à une préparation depuis l’accueil contrôle de nouveau les droits et la révision. Sur une fiche enregistrée, la reprise d’une partie interrompue exige aussi ce contrôle. En cas de coupure, le bouton **Réessayer** conserve les changements de l’onglet sans réafficher la question en attendant la connexion. Une version modifiée reste refusée. Le lecteur des questions sonores est chargé avant le premier tour, même si la série commence par du texte.
- À 390 px, `figaro-library-browser.mjs` a vérifié le retrait des filtres, la création depuis une liste vide, la reprise après reconnexion sur le même énoncé, le refus après changement de version et le jeu temporaire après refus du stockage, sans reprise annoncée au rechargement.
- Au clavier, la démo atteint la question 2 après une erreur, un indice, une attaque, une pause et une reprise. Le contrôle vérifie le focus visible, les commandes de 44 px au minimum et l’absence de défilement horizontal avec zoom CSS à 200 % sur 720 px.
- `node tests/interactive/figaro-review.mjs retour` passe avec le pilote désactivé dans Vite. La bibliothèque rejoint le jeu historique. Le générateur garde le bouton désactivé à 1 366 px et dans **Actions** à 390 px. TypeScript ciblé sur 61 sources et oxlint passent. Répéter sur la version de secours déployée et sur le matériel de classe avant ouverture.

### Versions locales des jeux composés · lots 02, 03 et 12

- **Enregistrer le jeu sur cet appareil** propose une version nommée d’une fiche enregistrée, d’une sélection du programme ou d’un assemblage avec les nouvelles questions de l’enseignant. Le navigateur conserve les références, le tirage, l’ordre des blocs et les ajouts personnels. Le titre par défaut reprend la matière. Les énoncés, le titre, les supports et les corrigés de la source ne sont pas recopiés dans le rangement local.
- **Créer un jeu → Jeux composés sur cet appareil** retrouve les versions du compte, jusqu’à leur suppression. La réouverture vérifie chaque fiche et chaque rubrique, puis compare les questions et les ateliers au contenu validé. Un retrait de droits ou une révision incompatible bloque la version. La suppression efface également le journal associé sans modifier une partie plus récente. Le journal de sept jours ne contient que l’identifiant de version et les données de progression.
- La fiche courante non enregistrée, les modifications du texte ou du corrigé d’une question source et les exemples de démonstration restent temporaires. Une mission PQ garde son propre parcours. Une composition ne peut pas être publiée dans une salle de téléphones.
- `node --test tests/interactive/figaro.test.mjs` valide 22 cas, dont la conservation des groupes, le refus après modification de la banque et la séparation des ajouts personnels. À 390 px, `figaro-composition-browser.mjs` vérifie une fiche de comparaison, les salutations et une question ajoutée, leur ordre après réouverture, la reprise à la deuxième question, le refus après modification de la fiche et l’effacement du jeu et du journal. L’API de bibliothèque simulée reçoit uniquement des lectures. TypeScript ciblé sur 62 sources et oxlint passent.

### Recherche EVA et retour au tableau · lots 03, 10, 11 et 12

- **Par thème → Logistique EVA** accepte le numéro ou le titre du module, avec ou sans accents. Les réponses des autres thèmes respectent le diplôme et l’année. Ouvrir l’une de ces réponses sélectionne ce module seul. Les cases de chaque thème sont conservées pendant la navigation dans le sélecteur. La recherche indique les cases masquées, permet de les consulter ou de garder uniquement les résultats. Une recherche vide de résultats ou un test sans activité bloque la préparation.
- En cas de coupure avant l’ouverture d’une salle, **Réessayer la connexion** vérifie le service sans créer de salle. **Jouer au tableau** reprend la série depuis la préparation après contrôle des droits, sans nouvelle génération.
- À 360 px, `figaro-browser.mjs` vérifie le passage au module AFP 307 dans un autre thème, la recherche sans accents du 308, une case masquée, les deux cases conservées au retour et le blocage sans activité. Le clavier, la pause, la révision et le bilan passent aussi, jusqu’à 1 920 px.
- `node tests/interactive/figaro-review.mjs salle` vérifie la coupure simulée, le premier énoncé identique au tableau, le rétablissement de la connexion, le vote de deux participants et la reprise de la console. Le Worker local accepte 60 votes et refuse le 61e participant. TypeScript ciblé sur 62 sources et oxlint passent. Les vérifications en classe et sur appareils physiques restent à faire.

### Corrections conservées dans la sélection · lots 02, 03 et 12

- **Créer un jeu** permet de saisir le titre avant la première question. La mission PQ du carton déchiré vérifie sous Chromium que le titre survit au passage dans l’éditeur puis à l’enregistrement et à la réouverture de la version.
- **Modifier la sélection** conserve sur la copie de chaque question toujours présente l’énoncé corrigé, les propositions, le bon choix, l’indice et la justification. L’identification porte sur la version initiale et le support complet. Elle reste en mémoire dans l’onglet. Une question qui change de document ne reçoit aucune correction de l’ancien document. Le bouton **Nouveau tirage** reste distinct et signale le remplacement des corrections.
- 23 tests de logique passent, dont la conservation après deux modifications, les refus sur un autre contexte ou corrigé et la distinction entre sélection et nouveau tirage. À 360 px, Chromium vérifie les corrections du 307 après retrait du 308, puis le retour aux deux modules. TypeScript ciblé sur 62 sources et oxlint passent.
- Les sept scénarios de `classe` sont passés en plusieurs exécutions, dont le volet géométrie après allongement de l’attente du premier chargement du catalogue Vite. Deux pages A4 vérifiées dans les deux sens de retournement. Sur 20 tours après le premier essai, le 95e centile du temps entre clic et affichage de la réponse vaut 62 ms à 360 px et 91 ms à 1 366 px sous Chromium 156 local. Ces mesures excluent le chargement de l’application.

### Coupure pendant le vote · lots 11 et 12

- Le téléphone bloque les choix dès la perte de connexion détectée. La console propose à l’enseignant **Recommencer au tableau** quand le service ne répond plus dans l’onglet qui a préparé la série. L’enseignant peut également attendre la reconnexion automatique. La lecture de la salle est limitée à huit secondes par tentative. Un refus de droits ne propose pas ce repli.
- Le tableau revérifie les droits et reprend la première question de la même série dans une partie temporaire. La partie en ligne reste ouverte. Les scores en ligne, les observations au tableau et le journal du précédent jeu sur cet appareil sont séparés. Une salle retrouvée après rechargement de l’onglet ne possède pas une copie locale de la série et attend la reconnexion.
- `figaro-room-browser.mjs` vérifie avec trois contextes Chromium que le premier vote confirmé survit à une coupure, que le deuxième téléphone ne peut plus voter pendant sa coupure et que le retour au tableau montre le même énoncé sans modifier le journal. Au retour dans la salle, le vote confirmé ne peut pas être rejoué et la seconde place compte comme absence de réponse. Vérifications complémentaires sur deux appareils physiques prévues au protocole.

### Corriger une question avant de jouer · lots 03 et 12

- L’aperçu et l’ajout indiquent le premier champ à corriger. Le clavier y revient et le message est associé au champ. Pour des valeurs équivalentes, le message identifie les deux propositions concernées.
- Un indice qui recopie la bonne réponse bloque la validation de l’éditeur. Si l’enseignant ajoute cet indice dans **Compléter les questions pour Figaro**, la copie reste disponible en quiz. Le combat et l’enregistrement du jeu personnel attendent la correction.
- `figaro-options-browser.mjs` vérifie à 360 px les champs vides, les valeurs 0,5 et 1/2, le choix manquant, l’indice et le retour du focus. Il vérifie aussi le brouillon TCF B1 et sa réouverture sans indice en quiz. 23 tests unitaires, TypeScript ciblé et oxlint passent.

### Sélecteur du programme avant chargement des banques · lots 01, 03 et 12

- **Par thème ou module** ouvre un index de 38 154 octets. Les 111 rubriques et 420 unités du compte administrateur correspondent aux 12 domaines. Les 107 rubriques hors PQ gardent l’index existant de la salle. Le sélecteur ne contient que les libellés, les identifiants et les années, sans exercices ni corrigés. La préparation et le décompte par format utilisent les banques courantes et leurs contrôles de droits.
- Pour renouveler les libellés après évolution du contenu, exécuter `node scripts/figaro-programme.cjs`, puis la même commande avec `--check`. Le test de parité dans `figaro-sources.test.cjs` vérifie toutes les matières, leur ordre et leurs intitulés pour un administrateur, les profils full, partial et log, sans compte et avec retrait de chaque domaine. Les accès AFP, CFC et matières hors périmètre restent exclus.
- Chromium vérifie que le menu s’ouvre sans demander les modules de génération, que les activités non autorisées ne figurent pas dans les options, et qu’on peut annuler une préparation en attente, garder les cases et en lancer une autre. À titre indicatif, à 390 px, 344 ms se sont écoulées entre la fin du clic et la disponibilité du sélecteur sous Vite. Le premier tirage nécessite encore le chargement des banques.
- À 360 px, **Ajouter un indice**, **Modifier l’indice** et **Ajouter une explication** ouvrent le bon champ de la question concernée. **Jouer en quiz** replace le focus sur le mode Quiz. Une confirmation protège la préparation modifiée lorsqu’on reprend une autre partie. Le test de création vérifie que l’annulation laisse le nouveau titre en place.
- Le groupe `moteur` passe avec 93 tests. L’inventaire des 155 sous-thèmes FLE vérifie 6 570 médias référencés et n’identifie aucun lien manquant. Il relève encore 576 combinaisons sans support sur les 3 565 couples de rubrique et format examinés. TypeScript ciblé sur 65 sources et oxlint passent.

### Repli sans stockage et documents manquants · lots 02, 07, 09 et 12

- Si la sauvegarde d’une nouvelle partie échoue, la préparation reste disponible. **Retour** conserve la sélection. **Continuer ici** vérifie à nouveau les droits et la version de la source avant de démarrer sans journal. La fermeture de la page efface cette séance. En cas de double activation, un seul lancement peut être en cours.
- Le chargement distingue la figure absente de l’enregistrement illisible et indique le numéro de la question ou de l’activité. Un document et ses questions restent ensemble. En cas d’annulation avant le premier tour, seul le journal de la tentative en cours peut être retiré. Un journal repris ou modifié dans un autre onglet est protégé.
- À 390 px, le test de la bibliothèque force une erreur de quota, revient aux 12 questions, joue sans sauvegarde, puis vérifie l’absence de reprise après actualisation. À 360 px, le test d’écoute vérifie l’abandon, la nouvelle tentative et la correction différée hors ligne. Les sept sélections de compétences passent également.
- Les groupes de tests `salle` et `retour` passent en local avec une console et deux participants simulés, le contrôle du Worker et le pilote désactivé. Le retour sur une version déployée et les essais humains restent à vérifier avant toute ouverture.
- Le groupe `bibliotheque` passe dans son intégralité. Un test TCF bloque les images du premier document, confirme le retrait des six questions liées, lance les six autres puis rouvre les douze questions de la fiche intacte.

### Grilles du pilote sur site · lot 12

- Le [relevé interactif hors ligne](figaro/Essai-en-classe.html) et les [quatre pages A4 vierges](figaro/Essai-en-classe.pdf) séparent cinq essais enseignants, cinq essais apprenants, deux séries de vingt mesures et les contrôles matériels. La feuille distingue les réussites autonomes, l’apprentissage après correction et les résultats du combat.
- Chromium vérifie le format A4 à vide et après saisie, le seuil strict de 60 secondes, le calcul de la 19ᵉ valeur, les relevés manquants et le refus d’un contrôle. La grille fonctionne à 360 px sans requête externe et ne modifie jamais le statut du pilote. Rejouer `node tests/interactive/figaro-observation-browser.mjs`.
- **Décision en attente.** Les essais automatiques ne remplacent ni les personnes, ni le matériel de classe, ni une restauration sur le service de test. Laisser les deux accès du générateur désactivés jusqu’à la recette de terrain.

### Synchronisation du FLE · lots 01, 03 et 12

- Le menu de préparation et le contrôle des accès de l’API affichent **Le calendrier** en A1.4.1. Le changement de libellé conserve la clé des fiches enregistrées.
- Les QCM des métiers retrouvent les cartes des anciennes lectures, y compris les noms sans article. Les choix illustrés pour « un bisou », « un livreur », le foyer et l’hôtel restent disponibles dans la fiche. Les 28 tests de `scripts/test-fle-ce-a1.cjs` et `tests/interactive/figaro-sources.test.cjs` passent, dont le contrôle des dessins après permutation des réponses.
- Après la fin des lectures A2, les lectures B1.1 et les productions écrites B1, `node scripts/figaro-fle-formats.cjs --csv` recense 40 636 supports dans 155 sous-thèmes, dont 27 206 pour le quiz et 13 430 pour les ateliers. Sur 3 565 lignes, 176 associations de format et de sous-thème restent sans support. Les 9 608 chemins de médias contrôlés existent et aucune entrée ne présente d’erreur de structure.
- Les 15 tests de `tests/interactive/figaro-sources.test.cjs` passent. Ils portent sur les sources des jeux. L’évaluation de la pertinence des questions, de la qualité sonore et de l’utilisation en classe reste distincte.
- L’ouverture au public reste suspendue aux essais du lot 12.
