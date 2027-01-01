# Refonte des exercices de grammaire FLE

**Grammaire FLE · Nouvelle refonte** — [Cahier des charges et progression par sous-thème](refonte-a1-b1/parcours/README.md). Les sept fiches de la description et du temps sont prioritaires. Les décisions de remplacement concernent les prochaines fiches.

**Première version du cahier · références pour la relecture**

[Cahier illustré et fiches pilotes en PDF](refonte-exercices-fle.pdf) · [Classeur de relecture](matrice-refonte-exercices-fle.xlsx) · [Exemples au format CSV](matrice-refonte-exercices-fle.csv)

## 1. Résultat attendu

Un élève qui ouvre **La famille** apprend à dire « ma sœur » et « mes parents ». Dans **Les nationalités**, il apprend à distinguer « Je viens du Maroc. » et « Je suis marocaine. » À la fin du travail, il doit pouvoir écrire ou dire une phrase nouvelle, avec les mots étudiés et la forme grammaticale attendue.

L’enseignant doit pouvoir choisir l’action à travailler, voir un exemple et imprimer la fiche avec son corrigé. Il doit aussi pouvoir garder uniquement une activité pour reprendre une difficulté précise.

**Décision de conception proposée.** Chaque sous-thème reçoit un parcours construit à partir de ses propres notions et de son vocabulaire. Les mises en page qui fonctionnent déjà servent de modèles. L’équipe conserve, adapte ou remplace chaque activité après lecture de la fiche élève et de sa correction. Les exigences ci-dessous décrivent la refonte à réaliser.

### Ce qui entre dans la refonte

- Toutes les entrées de grammaire accessibles depuis les sous-thèmes, les exercices spécialisés, les fiches courtes, les parcours, les exercices repris dans les dossiers et les compléments du catalogue FLE.
- Les consignes, les exemples, les supports utiles, les choix proposés, les réponses, les explications et l’impression. Une même activité doit se comporter de façon cohérente dans tous ses points d’accès.
- A1 et A2 par sous-thème. Au B1, rattacher chaque notion à sa leçon, à ses expressions et à ses situations de communication.

La théorie et les listes de vocabulaire servent de références. Si elles se contredisent, faire trancher le cas pendant la relecture. Les activités autonomes de vocabulaire, d’écoute, de lecture, d’expression et les jeux gardent leur programme propre.

## 2. Partir de ce que l’élève voit déjà

Le [plan précédent](plan-refonte-exercices-grammaire-fle.md) documente un état historique des banques. Le décompte du [registre des situations](../../src/fle/grammaire/banks.ts) et des [objectifs](../../src/fle/entrainement/plan.ts) donne le point de départ suivant.

| Niveau | Périmètre du registre | Situations enregistrées |
| --- | --- | ---: |
| A1 | 84 parcours | 4 200 |
| A2 | 55 parcours | 2 750 |
| B1 | 22 notions | 1 100 |
| Ensemble | 161 banques | 8 050 |

Ce décompte mesure des entrées sources. Une même situation peut fournir plusieurs exercices. Inventorier séparément les salutations, les cinq séries courtes A1, les formats spécialisés et les compléments réellement visibles dans le menu. Une fiche accessible sous deux rubriques garde une seule référence de contenu. La validation pédagogique reste à faire.

### Quatre modèles de départ

| Référence existante | À conserver | À vérifier à chaque adaptation |
| --- | --- | --- |
| [Les salutations](../../src/fle/Salutations.tsx) et [les pronoms sujets](../../src/fle/SubjectPractice.tsx) | Deux interlocuteurs identifiables, dialogues courts, expressions à placer, choix puis écriture et remplacement du sujet. | Le contexte donne la relation entre les personnes. L’élève doit choisir le bon pronom ou adapter le verbe. |
| [L’identité](../../src/fle/grammaire/ExercicesIdentite.tsx) | Une question suivie d’une ligne, l’exercice inverse, le repérage sujet-verbe, l’ordre des mots et la réécriture. | Un indice impose la personne, le registre ou l’information demandée. Le prénom seul ne suffit pas pour réussir. |
| [Les nationalités](../../src/fle/grammaire/EtreExercise.tsx) et [la provenance](../../src/fle/grammaire/OriginePage.tsx) | Du choix d’une forme à la phrase entière, puis au portrait en trois phrases. | Le pays, la préposition et l’adjectif sont corrects. L’élève distingue origine et nationalité. |
| [Faire connaissance](../../src/fle/enchante/EncounterPage.tsx) et [l’inscription](../../src/fle/enchante/RegistrationPage.tsx) | Une situation, des rôles, un document simple et une parole adressée à quelqu’un. | Le formulaire fournit les données. La réponse évalue la construction de la question ou de la phrase. |

### Deux raisons de revoir les activités, même avec une banque complète

Le [rendu commun](../../src/fle/entrainement/Grammaire.tsx) sait tirer plusieurs présentations d’un même cas. Or demander d’entourer le verbe et de souligner le sujet convient à « Elle est italienne. » pour repérer *elle* et *est*. Cette consigne ne vérifie pas l’accord de *italienne*. Pour l’évaluer, demander « Réécrivez la phrase pour deux femmes. » et attendre « Elles sont italiennes. »

De même, une question suivie d’une ligne suffit pour une réponse courte. Un **dialogue à deux** doit donner un rôle à chacun, un motif d’échange et au moins une réplique qui dépend de ce que l’autre vient de dire. Adapter le contenu avant de choisir la présentation.

## 3. Définir le travail de chaque sous-thème

La matrice de relecture comporte une ligne par couple **sous-thème et notion**. Si deux notions sont proposées dans le même menu, chacune doit posséder des activités qui l’isolent avant toute synthèse.

| Champ | À renseigner avant de rédiger |
| --- | --- |
| Repère | Niveau, leçon, sous-thème, identifiant, entrée du menu et fiche de théorie associée. |
| Objectif observable | Une action précise, telle que « choisir *mon*, *ma* ou *mes* selon le nom qui suit ». |
| Lexique | Mots et expressions de la liste locale, formes fléchies admises, mots déjà acquis nécessaires à la consigne. |
| Difficultés | Contrastes à travailler, erreur typique, indice qui permet de décider, formes réservées à plus tard. |
| Parcours | Gabarits retenus, aide présente à chaque étape, tâche finale et exemple de réponse. |
| Décision | Conserver, adapter, remplacer ou retirer du menu courant. Justifier la décision et donner la référence de remplacement. |
| Suivi | Nombre de cas distincts, relecture linguistique, vérification en classe, contrôle de la fiche et du corrigé, anomalies à traiter. |

**Exemple de cadrage pédagogique.** A1 · *La famille élargie* · `parente`. L’élève présente des proches dans un album. Il choisit *ma* devant *tante*, *mon* devant *oncle* et *amie*, *mes* devant *cousins*. Le piège est « ma amie ». Après le repérage, faire compléter deux légendes, modifier le nombre puis écrire une légende inédite. La réussite finale exige un possessif approprié et une phrase qui identifie les personnes.

### Règles de rédaction

1. Ouvrir le menu de la leçon et relever **toutes** les notions proposées. Croiser le menu avec les objectifs, la théorie, les mots réellement affichés et les exercices spécialisés. Un nom technique de leçon ne suffit pas à déduire son contenu.
2. Inscrire dans chaque question, dans sa réponse attendue ou dans le support indispensable au moins un mot ou une expression du sous-thème. Les mots grammaticaux et le vocabulaire courant déjà acquis restent disponibles. Pour les salutations, une expression telle que « Comment allez-vous ? » constitue une unité de vocabulaire.
3. Rédiger d’abord la phrase correcte et la situation qui la rend nécessaire. Déterminer ensuite ce que l’élève doit retrouver. Un seul apprentissage nouveau par exercice guidé. Les exercices de synthèse peuvent combiner des acquis annoncés.
4. Écrire une consigne courte avec un verbe d’action. Fournir un modèle résolu, différent des questions à faire, à la première rencontre d’un format. Employer le vouvoiement dans la consigne. Choisir *tu* ou *vous* dans les dialogues selon la relation indiquée.
5. **Vérifier que la grammaire est indispensable.** Masquer le mot ou le groupe visé. Si la couleur, le dessin, la longueur des blancs ou la simple copie d’un nom suffit à trouver la réponse, réécrire la question. Si le même exercice convient tel quel à n’importe quel thème, réintroduire une situation et des mots propres au sous-thème.
6. Conserver le seuil existant de 50 cas distincts pour les banques de situations. Une série de portraits, une liste finie de pays ou une déclinaison du même cas en plusieurs formats se comptent séparément. Une permutation, un autre prénom ou une autre date ne constitue pas une situation nouvelle. Varier la personne qui parle, l’information à obtenir et le problème à résoudre.

## 4. Une progression modulable pour l’enseignant

| Étape visible | Travail proposé | Aide disponible |
| --- | --- | --- |
| Je découvre | Comparer deux exemples et repérer la forme qui change. | Exemple résolu et repère visuel. |
| Je choisis | Associer, classer ou choisir entre des formes qui se ressemblent. | Liste courte de propositions. |
| Je construis | Compléter, remettre en ordre, accorder ou conjuguer. | Indice lexical ou donnée de la situation. |
| Je transforme | Modifier une phrase, une personne ou un échange et réécrire ce qui change. | Modèle pour le premier essai, puis consigne seule. |
| J’utilise | Écrire ou dire une phrase nouvelle, une réponse ou plusieurs phrases liées. | Fiche, image ou rôle qui donne les faits. |
| Je vérifie | Traiter une situation inédite sans modèle et reprendre une difficulté. | Corrigé consulté après la production. |

Pour chaque notion, prévoir au minimum **une activité de reconnaissance, une manipulation écrite et un réemploi sans amorce**. Ces trois étapes peuvent tenir sur une fiche courte. Afficher des titres qui annoncent le travail, comme « Choisir *tu* ou *vous* », « Écrire la question » ou « Présenter une personne ». Regrouper les exercices sous la notion concernée. Conserver la sélection à l’unité, le réglage de quantité et l’aperçu du corrigé.

## 5. Répertoire des gabarits

Les codes **T01 à T14** servent à la matrice de conception. L’élève voit la consigne. Les identifiants existants gardent leur sens pour les fiches enregistrées. Par exemple, le numéro 7 de l’identité correspond à l’ordre des mots, tandis que le numéro 7 du parcours commun sert à compléter une phrase.

| Code | Activité | Mise en page et critère de réussite |
| --- | --- | --- |
| T01 | Observer et repérer | Deux phrases ou deux échanges en regard. L’élève entoure, souligne ou compare les éléments demandés. Le corrigé reprend les marques de la consigne. |
| T02 | Choisir une forme | Deux ou trois formes dans un cadre, puis la phrase à réécrire si demandé. Chaque mauvaise réponse correspond à une erreur identifiable. |
| T03 | Associer ou classer | Deux colonnes à relier ou tableau de classement. Écrire les catégories en toutes lettres. Indiquer si une proposition peut servir plusieurs fois. |
| T04 | Compléter une phrase | Une ligne au bon endroit, de largeur suffisante. Une liste peut aider au départ. Elle disparaît au rappel. |
| T05 | Conjuguer ou accorder dans un tableau | Donner le sujet et une information du thème. Demander le groupe verbal ou la phrase accordée. Varier personne, genre et nombre selon la notion. |
| T06 | Remettre en ordre | Étiquettes Gattegno et ligne pour la phrase complète. Préserver la ponctuation et les groupes qui doivent rester ensemble. |
| T07 | Transformer | Phrase source, changement demandé, ligne entière. Vérifier tous les mots dépendants du changement. |
| T08 | Juger et corriger | Signaler si la phrase convient. En cas d’erreur, réécrire la phrase. Donner au corrigé la raison du changement. |
| T09 | Poser une question ou répondre | Une réplique par ligne. Dans le sens inverse, donner l’information recherchée et l’interlocuteur pour lever les ambiguïtés. |
| T10 | Compléter un dialogue | Un cadre par situation, des rôles et des tours de parole. Les propositions sont regroupées au-dessus. Terminer par un échange sans liste. |
| T11 | Produire une phrase à partir d’un indice | Une information à gauche, une ligne vierge à droite. Le modèle montre la phrase entière et le geste grammatical. |
| T12 | Écrire à partir d’une fiche | Portrait ou document, données utiles, puis autant de lignes numérotées que de phrases demandées. Un exemple résolu ouvre la série. |
| T13 | Rédiger en situation | Un destinataire, une intention, une ou plusieurs contraintes linguistiques et un espace défini. Le corrigé donne une réponse possible et les critères. |
| T14 | Rappeler sans aide et faire le bilan | Un cas nouveau, à écrire de mémoire ou sous dictée ciblée. L’élève indique ensuite « seul », « avec aide » ou « à revoir » et reprend une erreur. |

Une dictée, un vrai ou faux, une copie de mémoire ou une autoévaluation ne valent comme travail grammatical que si la forme étudiée peut être repérée et corrigée. Ne pas imposer les quatorze gabarits à chaque sous-thème.

## 6. Fiches de référence pour la relecture

Les exemples qui suivent fixent le contenu et l’ordre de lecture. Les mentions de portrait ou de drapeau indiquent l’emplacement de l’image existante dans la fiche.

### A. Les salutations · T02, T06, T07 et T10

**Objectif.** Distinguer une personne que l’on tutoie, une personne que l’on vouvoie et plusieurs personnes. Faire correspondre le pronom et le verbe.

**Choisissez le pronom sujet.** Vous vouvoyez votre professeur. « Bonjour, Monsieur ! [Tu / Vous] allez bien ? » Le corrigé donne « Bonjour, Monsieur ! Vous allez bien ? » Puis demander de réécrire la question pour un ami. Une réponse possible est « Salut ! Tu vas bien ? »

**Remettez les mots dans l’ordre. Écrivez la phrase.**

| Étiquettes mélangées | Corrigé |
| --- | --- |
| [bien.] [Merci,] [vais] [je] | Merci, je vais bien. |
| [allez-vous ?] [Madame,] [comment] | Madame, comment allez-vous ? |

La virgule reste attachée à « Merci, » ou « Madame, ». Le point et le point d’interrogation voyagent avec le bon mot. La casse et les signes se retrouvent dans la phrase finale.

**Complétez les dialogues avec le verbe *aller*. Utilisez chaque forme une fois.**

| vont | vais | allez |
| --- | --- | --- |
| va | allons | vas |

**Dialogue 1 · Deux amis**

— Salut, Nora ! Tu ______ bien ?

— Oui, je ______ très bien, merci !

**Dialogue 2 · Un voisin et une dame qui se vouvoient**

— Bonjour, Madame ! Comment ______-vous ?

— Très bien, merci. Et votre fils, comment ______-t-il ?

**Dialogue 3 · Deux camarades après les vacances**

— Salut, Inès ! Tes parents ______ bien ?

— Oui, merci. À la maison, nous ______ tous très bien.

**Corrigé.** 1. *Tu vas* et *je vais*. 2. *Allez* et *va*. 3. *Tes parents vont* et *nous allons*. Faire observer que *vous* désigne ici une seule personne. Si la classe découvre les pronoms, fournir les formes verbales et faire retrouver uniquement les sujets. Réserver la conjugaison complète à une séance où ces formes ont été vues.

**Réemploi.** Vous saluez deux voisins et vous leur demandez des nouvelles. L’un des voisins répond pour les deux. Une réponse possible est « Bonjour ! Vous allez bien ? — Oui, nous allons bien, merci. »

### B. L’identité et faire connaissance · T01, T04, T07 et T09

**Support.** Au secrétariat d’un cours, une nouvelle élève présente sa carte. Prénom · Lina. Nom de famille · Martin. Âge · 24 ans. Les deux personnes se vouvoient.

| Consigne donnée à l’élève | Réponse attendue et point à vérifier |
| --- | --- |
| Dans « Lina a 24 ans. », soulignez le sujet et entourez le verbe. | Souligner « Lina » et entourer « a ». |
| Vous êtes Lina. Complétez « Je ______ Lina Martin. » avec *s’appeler*. | Je m’appelle Lina Martin. Le pronom change avec le sujet. |
| Répondez par une phrase. « Quel âge avez-vous ? » | J’ai 24 ans. Pour l’âge, employer *avoir*. |
| Lina répond « Mon nom de famille est Martin. » Écrivez la question du secrétaire. | « Quel est votre nom de famille ? » Accepter aussi « Pouvez-vous me donner votre nom de famille ? » |
| Présentez Lina à la classe en deux phrases. Donnez son nom, son prénom et son âge. Utilisez *elle* dans la deuxième phrase. | Elle s’appelle Lina Martin. Elle a 24 ans. Accepter aussi « Voici Lina Martin. Elle a 24 ans. » |

**Réemploi sans aide.** Deux personnes se rencontrent au cours. Demandez son prénom à votre partenaire en le tutoyant. Présentez-le ensuite au groupe. Une réponse possible est « Comment tu t’appelles ? — Je m’appelle Alex. — Il s’appelle Alex. » Les élèves peuvent inventer un personnage. Aucune donnée personnelle réelle n’est requise.

### C. Les nationalités · T11 · Dire d’où je viens

Conserver les modes *pays* et *portrait* de la [banque de provenance](../../src/fle/grammaire/origine.ts) et leur [mise en page](../../src/fle/grammaire/origine.css). Le modèle et les questions sont distincts.

**Écrivez une phrase pour chaque pays. Commencez par « Je viens ».**

| Drapeau et pays avec article | Phrase entière |
| --- | --- |
| Exemple · Drapeau de la France · la France | Je viens de France. |
| 1. Drapeau du Maroc · le Maroc | ________________________________________ |
| 2. Drapeau de l’Italie · l’Italie | ________________________________________ |
| 3. Drapeau de la Suisse · la Suisse | ________________________________________ |

Sur la fiche, afficher le drapeau lui-même et le pays avec son article dans la première colonne. Laisser la deuxième colonne entièrement libre après l’exemple. Ne pas y préimprimer « Je viens », une préposition ni le point final.

**Corrigé.** 1. Je viens du Maroc. 2. Je viens d’Italie. 3. Je viens de Suisse.

**Contrôle.** France → Je viens de France. Pour les pays singuliers de cette série, contraster *de*, *du* et *d’*. Aucun espace après l’apostrophe. Le modèle « la France » ne revient pas dans le tirage. Pour une série d’au moins trois pays, représenter les trois constructions. Traiter séparément les pays pluriels qui exigent *des*.

### D. Les nationalités · T12 · Présenter une personne

**Présentez chaque personne en trois phrases comme dans l’exemple.**

**Exemple résolu · Portrait de Fatima**

| Prénom | Pays de provenance | Nationalité |
| --- | --- | --- |
| Fatima | Maroc | marocaine |

1. Elle s’appelle Fatima.
2. Elle vient du Maroc.
3. Elle est marocaine.

**À vous · Portrait de Luca**

| Prénom | Pays de provenance | Nationalité |
| --- | --- | --- |
| Luca | Italie | italien |

1. \_______________________________________________
2. \_______________________________________________
3. \_______________________________________________

**Corrigé réservé à l’enseignant.** 1. Il s’appelle Luca. 2. Il vient d’Italie. 3. Il est italien.

Sur la fiche A4, placer le portrait à côté des trois données. En dessous, réserver exactement **trois traits vierges numérotés**, sans pronom, sans début de phrase, sans verbe, sans point final. Chaque nouvelle fiche reprend cette disposition. Imprimer l’exemple résolu une seule fois en tête de série.

La nationalité est fournie. Elle ne se devine ni par le prénom ni par l’apparence. Ici, l’élève construit trois phrases et reprend la forme donnée. Pour vérifier séparément l’accord, donner ensuite « Il est italien. » et demander de parler de deux femmes. Attendre « Elles sont italiennes. » Un pays de provenance ne détermine pas à lui seul une nationalité.

### E. La famille · T03, T05, T08 et T13

**Situation.** Vous présentez votre album à un camarade. Chaque personne mentionnée est un de vos proches.

- **Classez** *frère*, *sœur*, *parents* dans trois colonnes *mon*, *ma*, *mes*. On obtient *mon frère*, *ma sœur*, *mes parents*.
- **Complétez le tableau** en écrivant une phrase pour présenter chaque photo avec « Voici » et un possessif. La colonne de gauche donne successivement *le père*, *la mère*, *les jumeaux*. La colonne de droite reçoit « Voici mon père. », « Voici ma mère. », « Voici mes jumeaux. »
- **Corrigez la légende** « Ce sont ma parents. » La réponse attendue est « Ce sont mes parents. » *Parents* est pluriel. Le possessif s’accorde avec ce nom, quel que soit le genre de la personne qui parle.
- **Écrivez deux légendes** pour une photo de votre grand-mère et une photo de vos parents. Utilisez deux possessifs différents. Une réponse possible est « C’est ma grand-mère. Voici mes parents. »

**Prolongement réservé à la famille élargie.** L’amie de la famille est sur la photo. Corrigez « Voici ma amie. » Attendre « Voici mon amie. » Devant la voyelle, *mon* remplace *ma*. Au pluriel, on écrit « Voici mes amies. »

### F. Extension A2 et B1

| Niveau et notion | Exercice de transfert | Correction et explication |
| --- | --- | --- |
| A2 · La banque · Négation au passé composé · T07 puis T10 | Vous avez préparé le virement, puis vous avez fermé l’application avant de le confirmer. Le conseiller demande « Vous avez confirmé le virement ? » Répondez par une phrase négative. | « Non, je n’ai pas confirmé le virement. » Les deux parties de la négation encadrent *ai*. Accepter « Non, je ne l’ai pas confirmé. » si les pronoms compléments sont acquis. |
| B1 · Les souvenirs · Accord du participe passé avec *avoir* · T07 puis T13 | Vous légendez une photo de classe. Réunissez « Nous avons retrouvé des photos. Ces photos datent de la fête de l’école. » Commencez par « Les photos que… ». Expliquez l’accord. | « Les photos que nous avons retrouvées datent de la fête de l’école. » *Que* reprend *les photos*, complément direct placé avant *avons retrouvées*. Dans la phrase de départ, le complément suit le verbe. |

Au niveau A2, l’information utile peut se trouver dans la réplique précédente. Au B1, faire justifier le choix par le sens, le repère temporel ou la fonction du mot dans le texte. Une activité supplémentaire peut demander de rédiger la légende d’une autre photo avec la même construction.

## 7. Mise en page et impression

Appliquer la [charte commune des exercices](impression-fle.md#charte-commune-des-exercices) et la [charte des images](charte-images-fle.md). Les valeurs ci-dessous se vérifient sur la fiche élève et sur le corrigé. Contrôler la taille effective du texte dans le rendu, en particulier pour les portraits et les pays dont la feuille de style locale définit encore une valeur de 13 pt.

| Élément | Exigence de rendu |
| --- | --- |
| Texte courant | Même police et **14 pt** pour consignes, modèles, énoncés, propositions, dialogues, réponses et corrections. Seuls les titres peuvent être plus grands. Interligne d’au moins 1,5 dans les cadres de théorie. |
| Dialogues | Un cadre indépendant par dialogue. Laisser **25 px sous le bloc de propositions** avant le premier cadre et **25 px entre deux cadres** au réglage par défaut. Mesurer l’écart visible entre les bords, sans additionner deux marges. Un tiret par tour de parole et des rôles lisibles. |
| Propositions | Répartir six propositions sur **deux rangées de trois**, quatre sur deux rangées de deux. Pour les groupes longs, réduire le nombre de colonnes et équilibrer les rangées. Aucune réduction de police. Une proposition ne doit pas être isolée par manque de place. |
| Pronoms sujets | Centrer le pronom, ou le groupe de pronoms proposé, horizontalement et verticalement dans le cadre. Aligner le cadre sur la ligne de la phrase. Préserver l’élision dans « J’ai ». |
| Remise en ordre | Reprendre les classes grammaticales et les couleurs Gattegno. Utiliser le composant commun. Attacher chaque virgule et chaque signe final au bon mot **avant** de mélanger. Garder l’espace fine insécable avant « ? » et « ! ». Contrôler les mots répétés et les élisions. Par défaut, sept phrases et 22 px avant la première et entre les questions. |
| Images et écriture | Une image apporte une information utile, vérifiable dans le texte. Prévoir la place pour écrire à la main la réponse la plus longue. Le modèle ne compte jamais comme question. Les traits restent visibles en noir et blanc. |
| Pagination | A4 portrait. Garder ensemble une consigne et son début d’exercice, un dialogue et ses répliques, un portrait et ses trois lignes, un énoncé et son espace de réponse. Reporter un bloc entier sur la page suivante. Reprendre la numérotation sans saut. |

Si une série doit tenir sur plusieurs pages, placer les propositions utiles sur la page où on les emploie et vérifier à nouveau la consigne « une fois ». Présenter l’exemple au début de la série. Si la fiche est générée pour une seule activité, son modèle et sa consigne doivent rester compréhensibles sans le reste du dossier.

## 8. Corrigés et cas à refuser

**Réponse fermée.** Exiger une seule solution défendable dans le contexte donné. Montrer le résultat dans la phrase complète et signaler l’indice utile. Dans un exercice d’association, vérifier l’unicité de l’ensemble des correspondances, y compris après permutation.

**Réponse ouverte.** Indiquer « Exemple de réponse » et énoncer les critères linguistiques. Distinguer une erreur sur la notion, une information oubliée et une formulation différente mais juste. Pour « Quel âge avez-vous ? », *J’ai vingt-quatre ans* et *J’ai 24 ans* sont équivalents, sauf si la consigne évalue l’écriture des nombres.

| Cas à reprendre | Remède |
| --- | --- |
| « Bonjour ! ___ allez bien ? » présenté comme un choix de registre, sans indication de la relation. | Dire à qui l’on parle. Pour évaluer réellement le registre, faire choisir entre deux répliques complètes, toutes deux grammaticales. |
| « ___ sœur » avec *ma*, *ta*, *sa* sans préciser la personne qui parle. | Donner le possesseur ou faire comparer *mon*, *ma*, *mes* pour un même possesseur. |
| Une série change seulement le prénom, l’heure ou le drapeau. | Diversifier les opérations et les intentions. Compter les variantes d’une série fermée comme des occurrences de pratique. |
| La nationalité est déjà écrite sur la carte et le corrigé prétend mesurer l’accord autonome. | Évaluer la phrase complète sur la carte, puis proposer une transformation sans la forme cible. |
| « Il est marié. » à déduire d’un portrait ou d’une apparence. | Fournir un renseignement explicite et fictif. Évaluer la forme grammaticale. |
| Le dialogue est résolu par la longueur des traits ou par l’ordre des réponses. | Uniformiser les espaces, mélanger les choix et vérifier qu’une seule répartition fonctionne. |
| Une réponse libre est refusée parce qu’elle diffère du modèle. | Énumérer dans le corrigé les contraintes obligatoires et donner une variante acceptable. |

## 9. Intégration à prévoir

| Travail | Emplacements à examiner |
| --- | --- |
| Recenser les entrées visibles et leurs objectifs | [Menu](../../src/fle/activity-menu.ts), [compléments](../../src/fle/grammar-paths.json), [notions](../../src/fle/theorie/index.ts), [objectifs A1](../../src/fle/entrainement/objectifs.json), [objectifs A2](../../src/fle/entrainement/objectifs-a2.json) et [programme B1](../../src/fle/b1/programme.ts). |
| Identifier les mots vraiment enseignés | [Parcours des dossiers](../../src/fle/dossier/parcours.ts), [cartes lexicales](../../src/fle/dossier/banques.json), [expressions des salutations](../../src/fle/salutations.ts) et lexique propre à la leçon. |
| Revoir les banques et situations | [Modèle des données](../../src/fle/grammaire/model.ts), banques [A1](../../src/fle/grammaire/a1/index.ts), [A2](../../src/fle/grammaire/a2/index.ts), [B1](../../src/fle/grammaire/b1/index.ts) et [séries courtes A1](../../src/fle/grammaire/a1/lecons.ts). |
| Conserver les réglages et les fiches enregistrées | [Catalogue](../../src/fle/entrainement/catalogue.ts), [sélection des questions](../../src/fle/grammaire/practice-bank.ts), [quantités](../../src/fle/grammaire/questions.ts) et [dossiers](../../src/fle/dossier/Dossier.tsx). |
| Vérifier la construction de la page | [Ordre des mots](../../src/fle/entrainement/SentenceOrder.tsx), [ponctuation](../../src/fle/entrainement/punctuation.ts), [styles des salutations](../../src/fle/salutations.css), [styles communs](../../src/grammaire/theory/fle/fle-page.css) et [espacements](../../src/fle/layout.ts). |

**Évolution proposée.** Associer à chaque cas une notion principale, les références lexicales locales, les gabarits compatibles, les réponses admises et les critères du corrigé. Pour un dialogue ou un portrait, enregistrer les rôles, les données et les répliques propres à l’activité. Éviter de convertir automatiquement un cas à réponse unique en dialogue ou en production libre.

Conserver une référence stable par cas. En cas de modification de l’ordre ou du sens d’une banque, créer une nouvelle révision et garder la lecture de l’ancienne. Le chargement, l’aperçu, l’impression et le corrigé doivent retrouver le même tirage. Un changement d’espacement modifie uniquement la pagination. Seule une action explicite de l’enseignant renouvelle les questions.

## 10. Vérifications avant diffusion

Les contrôles ci-dessous sont à exécuter pendant la réalisation de la refonte. Les tests existants constituent un point de départ. La justesse pédagogique nécessite une relecture humaine.

| Vérification | Condition de validation |
| --- | --- |
| Couverture | Toutes les entrées visibles ont une décision de relecture. Chaque notion du menu dispose des trois étapes minimales. Aucune activité n’est proposée au mauvais niveau. |
| Langue et lexique | Chaque question a une cible identifiable, un lien lexical local et un corrigé relu. Aucun choix ambigu non signalé. Aucune série de substitutions comptée comme autant de situations nouvelles. |
| Exemples de référence | Contrôler les trois prépositions, l’exemple France, l’exemple Fatima, les trois lignes vierges de Luca, les six propositions, les pronoms centrés et les signes attachés après mélange. |
| Sélection et conservation | Vérifier une question, la quantité par défaut et le maximum. Modifier puis annuler une question. Enregistrer, rouvrir, comparer l’aperçu et le corrigé. Rouvrir une fiche antérieure à la refonte. |
| Impression | Tester les tirages 27 et 83, une page avec en-tête, une page suivante, les espacements modifiés et une coupure manuelle. Aucune image manquante, ligne tronquée ou réponse révélée. Même ordre, mêmes numéros et mêmes regroupements dans le corrigé. |
| Essai en classe | Faire réaliser une série courte puis un réemploi inédit sans modèle. Recueillir les formulations acceptables, les demandes d’explication et les erreurs. Corriger toute consigne qui exige une explication imprévue ou permet de réussir par simple copie. |

Exécuter à la racine du dépôt les vérifications adaptées au lot. Le contrôle général de la leçon complète celui des banques, notamment pour les formats spécialisés.

```sh
node --test scripts/test-fle-grammaire-situations.cjs scripts/test-fle-salutations.cjs scripts/test-fle-nationalites.cjs
node --test scripts/test-fle-practice.cjs scripts/test-fle-selection.cjs
node --test --test-name-pattern='^Impression FLE' scripts/test-grammar-fle.cjs
FLE_LEVEL=A1 FLE_LESSON=a1-l01 node scripts/audit-impression-fle.cjs --pdf
FLE_LEVEL=A1 FLE_SEED=83 node scripts/audit-impression-fle.cjs --situations --pdf
FLE_LEVEL=A2 node scripts/audit-impression-fle.cjs --situations --pdf
FLE_LEVEL=B1 node scripts/audit-impression-fle.cjs --situations --pdf
```

Répéter les contrôles d’impression avec l’autre tirage et vérifier visuellement des PDF représentatifs, en couleur et en noir et blanc. Ajouter des tests ciblés pour les exigences absentes des contrôles existants, notamment les espaces mesurés de 25 px et la correspondance entre mots, activité et notion. Noter le niveau, le sous-thème, l’activité, le tirage et le numéro de page pour toute anomalie.

## 11. Ordre de réalisation proposé

| Lot | Périmètre | Livrable à relire |
| --- | --- | --- |
| 1 · Pilote A1 | Faire connaissance, salutations, identité, nationalités et métiers. | Sélection des gabarits, fiches élève et corrigés, comparaison avec les exercices d’origine, compte rendu de l’essai en classe. |
| 2 · Validation sur une autre leçon | Famille, situation familiale et famille élargie. | Trois progressions qui distinguent clairement les possessifs, les accords et les cas particuliers devant une voyelle. |
| 3 · Généralisation A1 | Tous les autres sous-thèmes, dans l’ordre du catalogue, avec les fiches courtes et les dossiers. | Matrice A1 complète, inventaire des activités conservées ou remplacées et contrôles d’impression. |
| 4 · A2 | Les 55 parcours, avec davantage de questions en contexte et de transformations liées à une situation. | Fiches et corrigés par sous-thème, tests de sélection et exemples de réemploi autonome. |
| 5 · B1 | Les 22 notions, leurs leçons et les compléments accessibles. | Textes courts, transformations justifiées et productions évaluées selon des critères explicites. |

**Décision attendue à la relecture.** Valider la progression minimale, les modèles de la première leçon et les critères de correction avant de généraliser. Pour chaque lot, consigner les contrôles réussis, les réserves et les activités restant à revoir. Une notion est prête lorsque l’élève peut l’utiliser dans une nouvelle situation du sous-thème et que l’enseignant dispose d’un corrigé qui explique ce qu’il doit vérifier.


## 12. Matrice de relecture et décisions pédagogiques

La [matrice de relecture](matrice-refonte-exercices-fle.csv) présente **191 exemples corrigés**. Chaque ligne indique le sous-thème, la notion, un choix de mots locaux, la progression suggérée, le gabarit illustré, la consigne, une réponse possible et un critère de réussite. Les codes de gabarit renvoient à la section 5. Les mots proposés servent aussi à construire les variantes. Une seule question ne doit pas tous les employer.

| Niveau | Parcours ou notions | Compléments | Exemples |
| --- | --- | --- | --- |
| A1 | 85 sous-thèmes, salutations comprises | 18 | 103 |
| A2 | 55 sous-thèmes | 11 | 66 |
| B1 | 22 notions regroupées en 15 leçons | 0 | 22 |

Les 156 accès du menu comprennent aussi le répertoire transversal B1, qui renvoie aux mêmes notions. Les 2 973 entrées de grammaire recensées dans les menus incluent les théories et les renvois. Ce nombre mesure les accès à examiner. Les 8 050 situations du registre représentent les contenus sources. La matrice illustre la conception attendue. La rédaction exhaustive et l’essai en classe restent à réaliser.

### Arbitrages proposés pour les écarts repérés

- **Les outils du bureau.** Le menu propose « Mettre une nationalité au pluriel ». Réserver les nationalités à leur leçon. Conserver le travail sur l’accord avec « Le clavier est neuf. L’imprimante est neuve. Les tablettes sont neuves. » Faire produire les deuxième et troisième phrases à partir de la première.
- **Le caractère.** La liste de mots est composée d’adjectifs. Travailler « Paul est gentil. Léa est gentille. » et « Paul est timide. Léa est timide. » Déplacer le travail sur les noms de qualités avec *avoir* dans une leçon où ces noms sont étudiés. Ne pas réintroduire « la patience » dans cette liste.
- **La provenance.** Distinguer les pays singuliers traités dans la série A1 et les lieux qui gardent un article. « Je viens de France » et « Je viens de la gare » illustrent deux constructions. Éviter de faire apprendre « de la France » pour la provenance simple.

### Comment effectuer la relecture

Choisir le sous-thème, masquer la réponse et réaliser la tâche. Nommer ensuite la forme qu’il a fallu produire et le mot du thème qui lui donne son sens. Tester une autre réponse grammaticalement recevable. Consigner le choix de conserver, adapter, remplacer ou retirer l’activité, sa justification et, le cas échéant, la référence de remplacement. Une décision porte sur un accès précis du menu. Aucun exemple de la matrice ne vaut validation de toutes les questions de sa banque.
