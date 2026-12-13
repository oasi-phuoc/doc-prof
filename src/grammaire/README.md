# Base graduée et retrait des anciennes banques — 22 novembre 2026

Le suivi actuel est dans [le cahier des charges de grammaire](../../docs/grammaire/implementation/cahier-des-charges-v2.md) et [la clôture du pilote Décrire](../../docs/grammaire/implementation/avancement-20261123-decrire-final.md). Le bilan historique ci-dessous précède la migration progressive vers les banques A1/A2/B1.


Les notions migrées utilisent désormais uniquement `curriculum/data/`, avec leurs niveaux A1/A2/B1 réellement disponibles. Les anciennes banques et les générateurs spécialisés remplacés ont été retirés à la demande du propriétaire. Les recettes historiques sans niveau de ces notions sont retirées ; les recettes graduées, théories, CO et notions non migrées restent utilisables. Les anciennes descriptions ci-dessous sont un historique technique et peuvent citer des fichiers supprimés. Voir [le suivi courant](../../docs/grammaire/implementation/README.md) et [le retrait des banques](../../docs/grammaire/implementation/retrait-banques-20261122.md).

# Grammaire — théorie FALC (SCAI) + exercices

Domaine dédié pour les **fiches de théorie** FALC et les **exercices** liés à chaque sous-thème.

| Fichier / dossier | Rôle |
|---|---|
| `catalog.ts` | Thèmes SCAI + types théorie + types exercices |
| `theory/*.ts` | Contenu FALC français |
| `exercises/` | kinds, sous-thèmes, banques, générateur |
| `exercises/bank/lessons-revised.ts` | 90 banques de 50 phrases, une par sous-thème repris |
| `exercises/bank/lessons-protected.ts` | 7 banques d’introduction conservées et complétées à 50 |
| `exercises/communication-data.json` | 160 situations, dix variantes de CE/PE/PO par thème communicatif |
| `curriculum/` | Banques par niveau, contrats, validation, sélections sauvegardées et pagination |
| `scripts/grammar_curriculum/` | Sources éditoriales et reconstruction des contenus |
| `generate.ts` | Théorie **ou** exercices selon le type |

## UI

1. **Thème** = partie SCAI (ex. Conjuguer au présent)
2. **Sous-thème** = notion (Être, Avoir, -er… / Passé composé… / fiche théorie)
3. **Type** = **Théorie** + exercices du sous-thème (libellés de leçon)

Les fiches de théorie sont conservées dans leur état antérieur au commit `b04247cb`, hors ancien thème Aide-mémoire. La reconstruction des exercices ne les modifie plus. Chaque sous-thème repris a une banque de 50 phrases distinctes avec une seule réponse, trois choix et une variante inline dans le même type d’exercice. Les activités communicatives historiques proposent dix situations par type CE, PE et PO. Les modules particuliers de présentation restent disponibles. Le [rapport de reprise](../../docs/grammaire/README.md) décrit la couverture et la validation.

## Curriculum par niveau

Le menu **Niveau de grammaire** propose les banques A1, A2 ou B1 disponibles. Les recettes sauvegardent le niveau, la présentation et les unités. Les corrections manuelles se font en mode Libre. [Cahier des charges v2](../../docs/grammaire/implementation/cahier-des-charges-v2.md) · [Suivi](../../docs/grammaire/implementation/README.md)

Au 21 novembre 2026, Se présenter comporte 37 offres pilotes sur 40 : pronoms, provenance, identité, nationalités et premiers types de famille. La dernière tranche ajoute 20 activités et 24 offres : 50 unités par activité courte et 20 textes pour chacune des quatre banques CE. L’enseignant choisit le nombre de textes ; les questions enfants et les sauts de page restent associés au document. Les réponses personnelles et les formulaires disposent d’un contrat ouvert, d’un modèle non exclusif au corrigé et d’une appréciation enseignante au tableau.

Les sources éditoriales, les relectures et les commandes de reconstruction sont documentées dans le [dossier de construction](../../scripts/grammar_curriculum/README.md).

## Programme HarmoS de la 5H à la 9H

Dans Grammaire, les exercices portent leur année scolaire dans le menu **Type d’exercice**. Ils sont rangés sous **La phrase et la ponctuation**, **Les fonctions dans la phrase** et **Les classes grammaticales**. Chaque sous-thème propose un rappel avec un exemple et des règles courtes.

Les 281 activités disposent chacune de 50 questions, avec réponse et explication. Les documents fournis servent à relever les compétences et les séries d’entraînement. Les phrases et les corrigés sont rédigés pour ClairFLE. Le niveau A1, A2 ou B1 indique la difficulté de lecture dans le générateur. L’indication 5H à 9H correspond à l’année scolaire du programme. [Banques HarmoS](curriculum/harmos/index.ts)

## Types d’exercice (kinds)

Les types affichés sont les banques disponibles pour le sous-thème. Les anciennes catégories restent reconnues pour les activités d’introduction existantes. Les nouvelles banques regroupent QCM et réponse inline ; la communication ajoute « Lire une situation », « Écrire une phrase utile » et « Dire une phrase utile ».

Les libellés du sélecteur viennent de `GramLesson.label` (ex. « Compléter avec être »).

Le rendu des exercices reprend la mise en page TCF : QCM texte / image / phrase (3 icônes), audios comme la CO (téléchargement, pas de lecteur sur la fiche), documents à lire comme la CE, rédaction comme la PE. Une phrase = une réponse (pas de `suis / m’appelle` sur le même item). Un seul verbe à conjuguer va dans la consigne, sans infinitif entre parenthèses dans la phrase ; sinon l’infinitif (pas les parenthèses) est à la couleur du thème. Le mode libre ouvre le même éditeur que le TCF.

## Mise en forme dans une phrase de théorie

Dans un paragraphe, un exemple, une astuce, une attention ou une case de tableau :

| Balise | Effet |
|---|---|
| `{g}mot{/g}` | gras |
| `{c}mot{/c}` | gras et couleur du thème |
| `{s}mot{/s}` | souligné de la couleur du thème |
| `{ligne}` | un interligne complet à la place du défaut |
| `{ligne/2}` | un demi-interligne à la place du défaut |
| `{ligne/3}` | un tiers d’interligne à la place du défaut |

Entre deux kinds, l’espace par défaut est un quart d’interligne (`ligne/4`). `{ligne}`, `{ligne/2}` et `{ligne/3}` **remplacent** cet espace (ils ne s’ajoutent pas). Ne pas écrire `{ligne/4}` : c’est déjà le défaut.

Deux paragraphes de texte qui se suivent sont fusionnés en un seul (un espace, pas de retour). Pour un interligne plus grand, intercaler `{ligne}` ou `{ligne/2}`. Dans une phrase, `{ligne}` force encore un saut.

Exemple : `J’utilise {c}être{/c}, {g}habiter{/g} et {s}parler{/s}.`  
Ligne vide : `{ kind: 'paragraph', text: '{ligne}' }` ou `…Martigny.{ligne}Je parle français.`

## Bloc tab

Tableau sans bordures. `rows` sépare les lignes, comme pour `table`. Par défaut : 1 tabulation, sans flèche. On n’écrit `tab` et `fleche` que si on en a besoin.

```ts
{ kind: 'tab', rows: [['Verbe', 'Être', 'Nationalité'], ['', 'Habiter à', 'ville']] }
```

Deux tabulations et une flèche :

```ts
{
  kind: 'tab',
  tab: 2,
  fleche: true,
  rows: [['Verbe', 'Être', 'Nationalité'], ['', 'Habiter à', 'ville']],
}
```

## Feuille suivante

La théorie n’est plus coupée tous les 6 blocs. Les boutons « Page » à droite des sections « Je regarde », « J’explique » et « Je retiens » permettent de placer la suite sur une nouvelle feuille. Les blocs page déjà présents dans les données définissent les coupures initiales :

```ts
{ kind: 'page' },
```

La suite commence alors sur la feuille suivante. Les coupures peuvent être activées ou retirées dans l’aperçu.

## Déterminisme

Tirage via `createRng(seed)` + `shuffle` ; jamais `Math.random()` dans le générateur.

## Lecture et compréhension dans « Parler de sa famille »

- **Photo de famille** regroupe les anciennes activités d’arbre, de photo et de récit : 20 documents uniques, avec cinq questions chacun, sur les liens de parenté et les métiers.
- **Message et email** propose 20 messages et emails reçus ou envoyés, avec cinq questions chacun.
- Les documents sont conservés dans `exercises/family-reading-data.json` et `exercises/family-message-data.json`. Le rendu CE offre QCM et réponse écrite par question, ainsi qu’un bouton de saut de page avant chaque question. Les sauts conservent le document tiré, les numéros et les autres exercices de la fiche.
- **Compréhension orale** conserve les audios existants. **Écrire sur sa famille** reste en dernière position, au format PE.

## Compléments pour tous les sous-thèmes du présent

Chacun des onze sous-thèmes propose **Corriger l’erreur** (50 phrases à réécrire) et **Mots dans l’ordre** (banques A1 et A2 réunies). Les mots mélangés utilisent les pastilles de couleur Gattegno et une ligne pour réécrire la phrase ; le corrigé montre la phrase complète. Pour l’ordre, les paramètres permettent de choisir la forme affirmative, négative ou mixte, ainsi que les catégories facultatives ; le plafond de questions suit les filtres choisis. Les catégories qui regroupent plusieurs verbes affichent l’infinitif en couleur après la ligne de réponse. Les banques sont dans `exercises/present-supplement-data.json` ; `scripts/build-present-supplement.py` reconstruit les groupes à partir du lexique et conserve les banques être/avoir rédigées séparément. Le générateur du curriculum ne les réécrit pas.

## Poser une question : questions fermées, ouvertes et avec quel

Chaque type hors CE contient **50 questions ou phrases**. Chaque sous-thème dispose de **20 textes CE rédigés séparément**, avec des genres et situations variés, et non de variantes d’un même gabarit. Les trois banques ne partagent pas leurs textes (60 textes au total).

**Questions fermées**, dans l’ordre :

1. Poser des questions avec est-ce que.
2. Poser des questions avec l’inversion.
3. Réponse affirmative.
4. Réponse négative.
5. Lire un texte (CE) : questions avec est-ce que et inversion, réponses affirmatives et négatives mélangées.
6. Lire un texte et écrire des questions : l’élève invente des questions fermées sur le texte.

**Questions ouvertes**, dans l’ordre :

1. Pronom interrogatif + est-ce que.
2. Pronom interrogatif + inversion.
3. Répondre à la question.
4. Lire un texte (CE) : répondre aux questions ouvertes.
5. Lire un texte et écrire des questions : inventer des questions ouvertes.

**Questions avec quel**, dans l’ordre :

1. Poser des questions avec quel.
2. Répondre à la question avec quel.
3. Lire un texte (CE) : répondre aux questions avec quel, quelle, quels ou quelles.
4. Lire un texte et écrire des questions avec ces formes.

Les constructions sont indiquées dans la consigne en gras couleur thème. Chaque question ou phrase est suivie d’une ligne de réponse. Les modèles du corrigé restent masqués sur la fiche élève. Pour les questions personnelles et les questions inventées, le corrigé est un exemple possible. Les six types CE offrent un bouton de saut de page avant chaque question.

Les lectures sont dans `question-reading-data.json`, `question-open-reading-data.json` et `question-quel-reading-data.json` sous `exercises/`. Les banques de transformation et de réponses sont dans les fichiers `question-*-data.json`. `scripts/build-question-transforms.py` reconstruit les questions fermées ; les autres données sont rédigées directement en JSON. **La phrase exclamative** reste un thème distinct juste après « Poser une question ».

## Taille des banques du présent

Tous les types hors CE de « Conjuguer au présent » contiennent 50 questions ou situations, y compris « Écrire une phrase utile » et « Dire une phrase utile » des verbes modaux. Leur source est `exercises/modal-production-data.json`, reconstruite par `scripts/build-modal-production.py`. La lecture des verbes modaux dispose de 20 textes originaux dans `exercises/modal-reading-data.json`, avec QCM ou réponse écrite et sauts de page. Les autres thèmes de communication conservent leurs banques existantes.

## Ateliers illustrés du quotidien

Les deux volumes de *La grammaire au quotidien* servent de référence pour les situations de communication et les formes de réponse. Les dialogues, exemples, choix et corrigés des nouveaux ateliers sont rédigés pour le projet. Les références aux leçons sont enregistrées dans chaque banque sous `curriculum/daily/`.

Les 19 thèmes ont chacun une lecture illustrée avec 20 documents de trois questions. Dans le générateur, elles se trouvent dans **Compréhension écrite (CE)**. Une fiche peut faire travailler dans la même situation le repérage d’un mot, le choix d’une forme et la réécriture d’une phrase. Les cinq autres banques proposent des questions individuelles et illustrées. Les deux banques à compléter partagent leurs questions entre les variantes QCM et lacune.

| Exercice individuel | Sous-thème | Niveau |
| --- | --- | --- |
| Se présenter avec être, avoir et s’appeler | Qui suis-je ? | A1 |
| Relier chaque objet à son déterminant possessif | Les déterminants possessifs | A1 |
| Choisir bon, bien, meilleur ou mieux | Le comparatif | A2 |
| Donner une consigne et transformer en interdiction | L’impératif | A2 |
| Placer lui et leur dans des phrases mélangées | Pronoms COI | A2 |

Chaque question ou document utilise une illustration du projet adaptée au format A4. Le [manifeste](../../docs/grammaire/implementation/quotidien-illustrations.json) associe le fichier d’origine, le texte alternatif et la copie optimisée à son empreinte. Les corrections donnent la réponse et expliquent la règle. Les lectures relient aussi chaque correction à un extrait du document.
