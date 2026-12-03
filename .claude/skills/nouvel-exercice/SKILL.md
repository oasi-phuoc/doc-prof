---
name: nouvel-exercice
description: >-
  Ajoute un type d’exercice dans n’importe quel domaine de bout en bout (entrée catalog.ts, branche
  déterministe dans generate.ts, layout ItemView si besoin, colonnes /
  préférences). À utiliser dès qu'on demande d'ajouter, créer ou implémenter un
  exercice, un type de fiche, un générateur (addition en colonnes, fractions,
  périmètre, division posée, suites, problèmes…), même sans le mot « exercice ».
---

# Créer un type d’exercice

Déclarer le type dans le catalogue du domaine, le raccorder au générateur et réutiliser un `layout` rendu par `ItemView.tsx` si possible. `src/math/catalog.ts` rassemble les types proposés par le générateur.

## Avant de coder

Lire `CLAUDE.md` et un type proche dans `catalog.ts` / `generate.ts`. Fixer en une phrase chacun :

1. **Domaine** et identifiant de **thème** (`topic`).
2. **Ce que l'élève fait sur le papier** (calculer, poser, comparer, mesurer sur figure…). En français : le type appartient à un thème communicatif + un `track` Voc / Gram / Com ; le code vit sous `src/francais/`.
3. **Layout** : réutiliser un `Layout` existant (`inline`, `column`, `column-empty`, `division-column`, `text`, `compare`, `sequence`, `geo`, `coord`…) autant que possible.
4. **Paramètres implicites** : bornes de nombres selon `PageConfig.difficulty`, `preferredColumns`, `figure` éventuelle.
5. **Corrigé** : champ `answer` + données de rendu (chiffres, retenues, dims, steps…).

## Fiches FLE · Grammaire, Société suisse et Vie scolaire

- Reprendre l’organisation de la refonte de Grammaire pour les thèmes, les sous-thèmes, les activités, le niveau et la présentation. Un support peut avoir plusieurs formats de réponse dans le même type. Garder les identifiants stables pour les fiches enregistrées. [Cahier de Grammaire](../../../docs/grammaire/implementation/cahier-des-charges-v2.md)
- Pour une théorie, utiliser les blocs FALC existants. Partir d’une situation visible, utiliser des phrases courtes, puis donner un exemple et un essai. Pour le lexique, rapprocher le mot de son image, de son geste ou d’un exemple. [Cadre FALC](../falc/SKILL.md)
- Pour CO, CE, PO et PE, prendre une fiche TCF de même compétence comme référence. Générer les items avec `tcfExerciseItems` et utiliser les vues TCF existantes dans le générateur. Préserver le type de tâche du domaine, ses médias, ses réponses et ses exemples de correction.
- Pour une CO, réutiliser une piste adaptée et garder le lien avec sa transcription. Quand le vrai ou faux est proposé, reprendre le tableau de Grammaire. Pour une CE, rattacher les réponses au document. Pour une PO ou une PE, situer l’échange, préciser le résultat attendu et présenter le modèle dans le corrigé.
- Examiner le chemin normal du générateur, les versions élève et corrigé, et les contraintes d’impression du domaine. [Formats communs](../../../docs/societe/formats-fiches.md)

## Niveau (Facile / Moyen / Avancé)

Champ `difficulty` sur `PageConfig` (`src/math/difficulty.ts` + SelectBox **Niveau** sous le type).

| Niveau | Calculs simples (+ −) | Problèmes | Équations |
|---|---|---|---|
| Facile | opérandes 1–100 | texte A1, une opération | linéaires simples, sans puissance |
| Moyen | 1–1000 | texte A2 + donnée piège inutile | fractions / deux côtés |
| Avancé | 1–10 000 | texte B1, plusieurs opérations | fractions + puissances / racines |

Toujours lire `config.difficulty` dans `generate.ts` / `algebra.ts` (via `pairAdd`, `makeWordProblem`, `generateEquations`…).

## Étapes pour les maths

1. Ajouter l'entrée avec l'helper `t(...)` dans `exerciseTypes` (`catalog.ts`) : `id`, `topic`, `label`, `description`, `instruction`, `visual`, extras (`preferredColumns`, `figure`).
2. Dans `generate.ts`, brancher sur `config.exerciseType` (ou le motif déjà utilisé) pour produire des `MathItem[]` via `rng` uniquement (`int`, `pick`, `shuffle` de `src/math/rng.ts`).
3. Si le `layout` n'existe pas : l'ajouter dans `types.ts`, le rendu dans `ItemView.tsx`, les styles dans `App.css` (école, N&B).
4. Vérifier densité A4 : `preferredColumns` et `count` par défaut compatibles avec une page fixe (voir skill `test-impression`).
5. Appliquer la procédure du dépôt pour les vérifications et la publication. [Publier sur main](../pousser-main/SKILL.md)

## Contrat du générateur

- **Pur** : mêmes `(PageConfig, seed)` → même `WorksheetPage`. Uniquement `createRng(seed)`.
- Chaque item a un `answer` string utilisable en mode `answers`.
- Opérateurs unicode scolaires : `+`, `−`, `×`, `÷` (pas `-` ASCII pour la soustraction affichée).
- Décimaux affichés avec virgule (`fmt`).
- Figures : dims réalistes + `triangleKind` aléatoire si triangle ; ne pas copier de SVG externe.

## Contrat du rendu

- Numéro simple (pas de pastille / cadre).
- Réponses élèves : `.answer-line-field` (souligné), pas de boîte.
- **Trait de réponse = pleine largeur par défaut** (`display: block; width: 100%`). Partout : texte, calculs après `=`, algèbre, géométrie, problèmes. Ne pas utiliser `med` / `wide` / `slim`.
- Un trou dans une phrase ou un mot utilise `.inline-answer-line`. Une case compacte (suite, division, opérande manquant) peut garder `.answer-line-field.compact` lorsque le gabarit le demande.
- **Expressions algébriques** : grille de brouillon de 3 lignes sous l’expression (6 lignes en 2 colonnes).
- **Périmètre, aire, volume** : grille de 3 lignes sous la figure, cotes en couleur du thème. Deux types par forme (calculer la mesure, retrouver une cote).
- **Texte / écrire en chiffres ou en lettres** : layout `text` → énoncé au-dessus, trait pleine largeur dessous (`.prompt-stack`).
- **Calculs avec `=`** : énoncé à gauche, trait qui **occupe le reste de la ligne** à droite du `=` (`.eq-row` / `.inline-prompt.equation`).
- Mode `answers` remplit les mêmes emplacements sans changer la mise en page.
- Points d'éval : total dans la consigne / en-tête, pas par question.
- **Alignement du texte** : `text-align: justify` par défaut pour les énoncés, consignes et textes de fiche. Centrer **uniquement** si c’est explicitement demandé (ex. titre centré).

## Espacement fiche (harmonisé)

Variables CSS dans `:root` (`src/App.css`) — ne pas hardcoder d'autres paddings sur `.exercise-item` :

| Variable | Valeur | Rôle |
|---|---|---|
| `--ex-pad-y` | `8px` | Padding vertical de chaque question |
| `--ex-pad-x` | `2px` | Padding horizontal de chaque question |
| `--ex-num-gap` | `8px` | Espace numéro ↔ contenu |
| `--ex-grid-gap` | `12px 16px` | Espacement grille d'exercices |
| `--ex-prompt-gap` | `6px` | Espace énoncé ↔ trait de réponse |
| `--ex-answer-h` | `1.35em` | Hauteur utile du trait de réponse |

Règles :
- `.exercise-item` utilise uniquement `padding: var(--ex-pad-y) var(--ex-pad-x)` et `gap: var(--ex-num-gap)`.
- Une ligne de réponse dédiée utilise `.answer-line-field` ou `.write-line` à pleine largeur. Pour un blanc dans le texte, appliquer `.inline-answer-line`.
- Ne pas réintroduire `min-height` fixe ni cadres autour des questions.

## Réglages du mode libre

Ces règles s’appliquent aux exercices de tous les domaines.

- Pour un trait à compléter dans une phrase ou dans un mot, réutiliser `renderEnonceText` ou ajouter `inline-answer-line` à l’élément du trait. Le curseur commun apparaît dès qu’un trait de ce type est présent dans l’activité. Il règle `inlineBlankPx` de **25 à 250 px**. Si le gabarit a une largeur initiale spécifique, la définir dans sa feuille de style pour laisser le réglage prendre le relais.
- Pour les questions successives, utiliser la grille de l’activité. Si une vue contient ses propres lignes ou sa propre liste de questions, utiliser `var(--question-gap, …)` pour espacer les questions, avec la valeur habituelle du gabarit en repli. Le curseur commun règle `questionGapPx` de **5 à 50 px**.
- Vérifier que les curseurs agissent sur le bloc sélectionné dans l’aperçu et à l’impression, et que les valeurs sont reprises quand on rouvre la fiche.

## Gabarits

Voir `assets/` pour un squelette de branche générateur et de test de déterminisme.

## Terminé quand

Type visible dans les SelectBox Thème → Type · générateur déterministe · rendu élève/corrigé · mise en page élève et corrigé cohérente avec le type.
