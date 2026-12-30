# Jouer en classe · Mise en œuvre et suivi

[Retour au plan et aux maquettes](cahier-des-charges.md) · Audit de la branche principale au commit `275eb2df3`.

La proposition et sa maquette sont prêtes à discuter. **Aucune modification de l’application n’est livrée dans ce lot documentaire.** Le relevé décrit le code local. Il ne prouve ni l’activation des salles en production, ni les droits d’un compte particulier.

## Ce que le dépôt permet déjà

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

## Plan de livraison

Priorités **P0** pour le premier parcours utilisable, **P1** pour le périmètre complet, **P2** pour les extensions. À la fin de chaque lot, consigner les tests réellement exécutés et le commit dans la dernière colonne.

| Lot | Priorité | Dépend de | Livrable et preuve attendue | État / commit |
| --- | --- | --- | --- | --- |
| 00 | P0 | — | Plan et maquette. Tester le parcours sans aide avec un enseignant et un apprenant. | Maquette vérifiée techniquement · essai en classe à faire |
| 01 | P0 | 00 | Politique de domaines commune et inventaire actualisé. Prouver les refus par lien, import, reprise et compte restreint. | À faire |
| 02 | P0 | 01 | Conversion fidèle d’une fiche et diagnostic. Comparer une sélection modifiée de 12 questions sur plusieurs pages avec son corrigé. | À faire |
| 03 | P0 | 01, 02 | Accueil, préparation unique, reprise, création depuis banque et rédaction d’un QCM. Vérifier clavier, mobile et retour sans perte. | À faire |
| 04 | P0 | 02, 03 | Quiz au tableau et solo. Pilotes FLE A1 salutations, comparaison de nombres, figures, réception EVA. Valider un exercice par pilote et un bilan explicable. | À faire |
| 05 | P0 | 04 | Figaro solo. Choix de mascotte, intentions, trois actions, indice, défaite, défi à reprendre, reprise, erreurs et questions non vues. | À faire |
| 06 | P0 | 05 | Figaro collectif sur un écran. Vérifier le vote, la correction pilotée, le rôle des équipes et l’absence de résultat nominatif. | À faire |
| 07 | P1 | 04 | FLE A1 complet puis A2 puis B1. Pour chaque sous-thème, inventorier les formats, tester les médias, les quatre compétences et l’orientation des questions ouvertes. | À faire |
| 08 | P1 | 04 | Algèbre et géométrie, puis TCM CSC/CFR. Contrôler les fractions, nombres entendus, unités, graduations et figures. | À faire |
| 09 | P1 | 04 | TCF CSC/CFR/B1. Une écoute commune, plusieurs questions. Transcription différée et modèles de production protégés. | À faire |
| 10 | P1 | 04 | Logistique EVA (test mixte) et PQ (situations pratiques uniquement). Contrôler l’absence d’entrée AFP ou CFC autonome. Tester les documents professionnels et les comptes dédiés. | À faire |
| 11 | P1 | 03, 04 | Accès direct aux salles, QR, console, appareil partagé et défis locaux. Vérifier la reconnexion, l’enseignant sans clé et la salle complète. | À faire |
| 12 | P1 | 06 à 11 | Recette transversale, bilans, impression, préchargement, retour arrière. Activer le bouton standard et compact après validation. | À faire |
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

La maquette couvre **sept séries fictives**. Elles contiennent six questions de FLE A1, trois pour chacun des quatre exemples Algèbre, Géométrie, TCF et TCM, six pour EVA et six pour PQ. Les trente questions permettent de tester l’interface. Elles ne modifient aucune banque de production.

| Contrôle reproductible | Observation sur la V2 |
|---|---|
| Affichage Chromium à 360, 390, 768, 1 200 et 1 366 px | Accueil, préparation, dialogue, édition, aperçu, changement de mode, pause et bilan. Aucun débordement horizontal sur les parcours testés. |
| Question ajoutée dans la copie | Six deviennent sept. Figaro annonce 4 + 3. Changer de mode, revenir et annuler rétablit les six questions. |
| Quiz de la classe et quiz individuel | Révélation par le professeur au tableau. Correction immédiate au premier choix en solo. Six cartes A–F distinctes en mode impression. |
| Figaro solo et collectif | Gain d’énergie, protection, pouvoir, réussite aidée, victoire et défaite avant la dernière question. Les six questions sont traitées. Le bilan initial survit à la révision. |
| Banques et manches | Les sept exemples se jouent jusqu’au bilan. Neuf questions distinctes donnent 5 + 4 et deux fins de manche. La création PQ exige le contexte de travail. |
| Salles | Le lien décrit le principe du code. Le service de salle et les votes à distance restent à tester au lot 11. |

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
