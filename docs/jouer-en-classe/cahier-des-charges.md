# ClairFLE · Jouer en classe et Figaro

**Cahier des charges de la refonte · Version de relecture**

[Essayer la maquette](maquette.html) · [Parcours](#parcours) · [Périmètre](#perimetre) · [Quiz](#quiz) · [Figaro](#figaro) · [Validation](#validation)

## 1. Ce que l’on veut pouvoir faire

Un enseignant ouvre sa fiche **FLE A1 · Les salutations**. Il retrouve les six questions qu’il a préparées et voit que le dialogue libre reste disponible à part. Il peut lancer un quiz, faire affronter un dragon à toute la classe ou ajouter une question. Il retrouve sa fiche d’origine intacte après la partie.

Une personne seule peut faire la même activité sur son téléphone, sans créer de salle, sans second joueur et sans personne pour révéler les réponses. Une erreur lui donne droit à un indice et à un nouvel essai dans Figaro.

**Pour se repérer**, répondre à trois questions successives. Avec qui vais-je jouer ? D’où viennent les questions ? Comment allons-nous jouer ? Le mode, la source et la forme de jeu se choisissent séparément. On peut changer de mode pendant la préparation sans perdre ni renouveler ses questions.

| Avec qui ? | D’où viennent les questions ? | Comment jouer ? |
|---|---|---|
| En classe | Utiliser une fiche ou Créer un jeu | Quiz au tableau, quiz sur les téléphones ou Figaro coopératif au tableau |
| En solo | Utiliser une fiche ou Créer un jeu | Quiz individuel ou Figaro contre le dragon |

Le rythme d’un quiz en direct avec code de salle reprend un usage familier de Kahoot. Le combat au tour par tour, les créatures et les pouvoirs donnent à Figaro une logique de jeu de rôle. ClairFLE conserve ses propres illustrations, textes, personnages, noms de pouvoirs et repères graphiques. La victoire dépend de la compréhension et des choix du joueur.

**Statut de ce document.** Les libellés et valeurs signalés comme *repères visuels* reprennent les écrans de référence. Les règles détaillées, les seuils et le découpage en lots sont des propositions à arbitrer. Le présent document prépare une décision de développement. La maquette utilise des données fictives, simule la classe au tableau et n’enregistre rien. Elle ne démontre ni une connexion à la bibliothèque ni le fonctionnement d’une salle en ligne.

<a id="parcours"></a>

## 2. L’expérience à relire écran par écran

### 2.1 Accueil

Le titre **Jouer en classe** reste sous la marque ClairFLE. Deux onglets visibles **En classe** et **En solo** précisent le mode actif par le texte et l’état sélectionné. **En classe** est sélectionné à la première arrivée.

| Élément | En classe | En solo |
|---|---|---|
| **Utiliser une fiche** | Retrouver les questions d’une fiche | S’entraîner avec une fiche accessible |
| **Créer un jeu** | Choisir des exercices ou écrire ses questions | Composer sa série d’entraînement |
| **Essai rapide · FLE A1** | **Figaro · Les salutations**. Toute la classe affronte le dragon. | **Figaro · Les salutations**. Affronte le dragon à ton rythme. |
| **Essayer Figaro** | Ouvre le premier tour en un geste | Ouvre le premier tour en un geste |

Les deux premières actions sont les deux grandes cartes de l’accueil. L’essai annonce **Six questions, sans chrono** et **Données fictives · Aucun enregistrement**. Il ne demande ni nom, ni réglage, ni création de partie. **Quitter l’essai** revient au même onglet. Le compte rendu de l’essai disparaît à la fermeture.

En classe, **Rejoindre avec un code** et **Imprimer les cartes** restent des liens secondaires faciles à trouver. Ouvrir la saisie d’un code ne change pas la préparation en cours. À terme, **Reprendre** apparaît seulement si une partie compatible existe sur cet appareil pour le compte actif. Les options de projection et les archives restent accessibles après le choix du contenu.

### 2.2 Utiliser une fiche

1. Depuis l’accueil, rechercher une fiche par nom ou filtrer par matière et niveau. Afficher sa date et ses domaines. Depuis **Jouer cette fiche** dans la bibliothèque, aller directement à la copie.
2. Vérifier les droits, ouvrir la fiche en lecture seule et produire un aperçu. La copie de jeu est indépendante de la fiche enregistrée ou du travail en cours dans le générateur.
3. Afficher les éléments jouables, ceux à travailler à part et les éventuels problèmes. Chaque élément indique sa page et son rang d’origine. Rien ne disparaît sans explication.
4. Choisir la forme de jeu. La dernière vue annonce le nombre exact de questions, le support, le mode, la durée éventuelle et une seule action principale de lancement.

**Repère visuel de la copie**

> **FLE A1 · Les salutations**
>
> Copie de la fiche · Votre fiche reste intacte.
>
> **6 questions à choix** · Voir les questions · Ajouter une question
>
> **1 dialogue libre à travailler à part** · Il reste dans la fiche. · Voir le dialogue
>
> **Comment jouer ?**
>
> **Quiz** · Au tableau ou sur les téléphones
>
> **Figaro** · Unissez vos forces contre le dragon.

**Voir le dialogue** ouvre la situation et les rôles sans interrompre la préparation. Le modèle est réservé à la correction. Le dialogue reste exploitable à l’oral après la partie. **Voir les questions** permet de prévisualiser, cocher, déplacer, corriger ou retirer des éléments de la copie, avec annulation. Le compteur se met à jour. Après l’ajout d’un QCM valide, il passe à sept. L’original contient toujours six questions et le dialogue.

Si la liste est vide, proposer **Créer un jeu**. Si la recherche ne donne rien, proposer de retirer les filtres. Si le service est indisponible, proposer **Réessayer** et conserver les données de préparation déjà chargées. Si aucun exercice ne convient au score, afficher les motifs et proposer **Ajouter une question** ou **Travailler à part**.

### 2.3 Créer un jeu

**Créer un jeu** ouvre un écran léger avec un titre modifiable, les questions retenues et deux actions qui peuvent se combiner.

- **Choisir des exercices** ouvre les matières accessibles. Après la matière viennent le niveau ou la filière, le thème et les exercices compatibles. L’utilisateur voit un exemple et choisit la quantité. La sélection reste visible quand il change de filtre. La première génération est demandée par **Préparer les questions**.
- **Écrire une question** ouvre un formulaire court. Renseigner la matière, l’énoncé, deux à six propositions et une seule bonne réponse. Quatre emplacements sont proposés au départ. Ajouter un indice et une courte explication pour Figaro. On peut joindre un média de la bibliothèque si le compte y a droit. **Aperçu élève** masque la solution. **Ajouter** insère la question dans la liste.

Le formulaire signale près du champ une proposition vide, deux choix identiques, une solution absente ou multiple ou un média indisponible. L’auteur vérifie à l’aperçu que l’indice ne donne pas directement la réponse. Pour les nombres, vérifier les équivalences mathématiques. Par exemple, 0,5 et 1/2 ne peuvent pas servir de réponses différentes à la même question de valeur. Un énoncé libre sans corrigé vérifiable peut être conservé à part.

Une série peut combiner des questions écrites, une sélection de banque et une fiche autorisée. Les mêmes contrôles s’appliquent aux ajouts depuis la copie. **Enregistrer le jeu sur cet appareil** crée une version nommée pour le compte. L’utilisateur voit où elle est conservée. Une modification ultérieure crée une nouvelle version. Un jeu sans titre reçoit un titre proposé à partir du thème. Aucun enregistrement dans la bibliothèque des fiches n’est déclenché par le jeu.

### 2.4 Comprendre les réglages et garder le fil

La quantité, le support et le mode sont toujours visibles. Une rubrique **Options** regroupe le chrono du quiz, les cartes, le contraste, l’ordre et le préchargement. À la première utilisation, le chrono et le classement sont désactivés. Un enseignant peut lancer un quiz au tableau depuis une fiche ouverte en deux actions, **Jouer cette fiche**, puis **Lancer le quiz**, si la sélection ne comporte aucun blocage. Le choix de Figaro reste visible avant ce lancement.

**Retour** conserve la sélection et les modifications. En partie, **Pause** arrête le tour local et les médias. **Quitter** propose la reprise si les données peuvent être conservées. La fin de partie et l’abandon d’une copie modifiée demandent confirmation. Une erreur de stockage ne doit jamais faire croire qu’une reprise est possible.

<a id="perimetre"></a>

## 3. Périmètre exclusif et droits

Les matières proposées sont limitées au FLE, à l’algèbre, à la géométrie, aux TCF et TCM et à la logistique. L’interface peut regrouper ces matières sous **Français**, **Mathématiques** et **Logistique**, à condition que les libellés FLE, TCF et TCM restent visibles. Le regroupement « Français » ne donne aucun accès au domaine général `français`.

| Source autorisable | Identifiants du dépôt | Types présents en création directe avant droits |
|---|---|---:|
| FLE A1, A2 et B1 | `fle-a1`, `fle-a2`, `fle-b1` | 0 |
| TCF | `tcf-csc`, `tcf-cfr`, `tcf-b1` | 8 + 8 + 0 |
| Algèbre | `algèbre` | 30 |
| Géométrie | `géométrie` | 18 |
| TCM | `tcm-csc`, `tcm-cfr` | 13 + 9 |
| Logistique | `logistique-afp`, `logistique-cfc`, `logistique-eva`, `logistique-pq` | 0 |
| **Total du périmètre** | **14 identifiants** | **86 sur 765** |

**Mesure dans le dépôt.** Le tableau compte les entrées de `src/interactive/pools/catalog.generated.json` dont le domaine figure dans la liste. Ce sont des types d’exercice, avant droits, validation des paramètres et contrôle du corrigé. Deux entrées TCF de production écrite sont signalées comme guidées. Un zéro indique qu’il manque une entrée directe dans ce catalogue. Il ne mesure ni le nombre de fiches convertibles ni la taille des banques. La création directe FLE, TCF B1 et logistique doit donc être construite et testée.

**Règle de sélection.** Pour les parties réelles, une question doit à la fois relever d’une matière autorisable, être accessible au compte pour cette activité et être compatible avec le mode choisi. L’accès administrateur reste borné au même périmètre de jeu. Les autres domaines, notamment TPM, TPF, alphabétisation, grammaire autonome, jeux imprimables autonomes, français général et soutien, restent hors menu. Les exercices déjà autorisés dans un parcours FLE conservent leur niveau FLE, y compris lorsqu’ils utilisent une ressource grammaticale interne.

| Cas | Comportement attendu |
|---|---|
| Enseignant connecté | Peut préparer, jouer, imprimer et reprendre les contenus auxquels il a droit. La création de salle exige en plus l’accès enseignant au service. |
| Personne seule | Peut jouer et composer dans ses droits existants. Le mode solo fonctionne sur un seul appareil. L’ouverture d’un accès autonome aux élèves sans compte reste à décider. |
| Participant avec code | Accède uniquement à la salle en cours avec une mascotte et un numéro. Aucune fiche, archive ou commande de l’enseignant ne lui est transmise. |
| Fiche mixte, droits complets sur la fiche | Signaler les blocs hors périmètre et laisser confirmer la copie des seuls blocs utilisables. Préserver leurs positions et leurs dépendances. |
| Autorisation manquante, retirée ou indéterminée | Masquer la source ou refuser sa réouverture sans en exposer le contenu. La copie ne prolonge pas l’autorisation. Les droits sont revérifiés avant lancement et reprise. |

Appliquer les contrôles aux listes, aux accès directs par URL, aux brouillons, aux jeux récents, à l’import, aux fiches en mode libre et à la création de salle côté serveur. Examiner chaque bloc et ses sources imbriquées. Le filtrage visuel seul ne suffit pas. Conserver notamment les restrictions de Logistique PQ et les exclusions propres au compte `full`, y compris les exercices d’addition concernés. Les résultats d’examen et les copies d’élèves n’entrent pas dans le jeu.

## 4. Fidélité de la copie et formats

### Ce qui est figé

À l’ouverture, reconstruire la fiche avec sa graine d’origine, ses saisies libres, ses modifications et ses remplacements d’images. Matérialiser une seule fois la série de jeu. Conserver dans sa version les énoncés, valeurs, unités, figures, pièces audio, choix et ordre, indices, liens vers les supports, provenance et corrigés séparés. Garder une référence de version et une empreinte de la série. Le moteur de jeu travaille sur cette copie. Toute modification doit être visible avant validation.

| Commande | Effet sur les questions |
|---|---|
| Ouvrir, actualiser, reprendre, changer de mode, préparer une salle | Les questions et les choix validés restent identiques. En cas de format incompatible, proposer une adaptation explicite. |
| Rejouer | Même contenu, nouvelle progression, compteurs remis à zéro. |
| Mélanger l’ordre | Réordonne seulement les éléments choisis dans une nouvelle version. Respecte les références entre questions et les groupes liés. |
| Nouveau tirage | Renouvelle seulement les exercices générables sélectionnés. Affiche un aperçu avant remplacement. L’annulation ou l’échec conserve l’ancienne version. |
| Modifier la fiche d’origine après coup | Propose d’ouvrir la version à jour séparément. Une partie entamée garde son contenu sous réserve des droits. |

Si une ancienne recette ne permet plus de retrouver le tirage ou si un support manque, signaler l’écart. Aucun tirage de remplacement silencieux. Les questions saisies manuellement et les éléments figés ne sont jamais régénérés. L’ouverture d’une compétition, le retour de pause et le changement de taille d’écran ne déclenchent aucune génération.

### Ce qui peut compter pour le score

| Format | Traitement dans la refonte |
|---|---|
| Question à choix unique, vrai ou faux, choix illustré | Deux à six choix distincts avec une seule bonne réponse vérifiable. Utilisable en quiz et dans Figaro si un indice et une explication existent. |
| FLE et TCF, lecture ou écoute | Garder le texte ou l’enregistrement complet, les questions choisies, l’ordre des extraits et les limites d’écoute. Afficher la transcription autorisée seulement après la dernière réponse liée. |
| Algèbre et TCM | Vérifier le corrigé exact, les unités et les valeurs équivalentes. Afficher les fractions correctement et expliciter le calcul après réponse. |
| Géométrie | Afficher la figure du tirage et ses cotes utiles. Masquer la valeur recherchée, y compris dans les descriptions accessibles. Écarter les figures incohérentes. |
| Logistique | Garder le contexte de travail et les tableaux lisibles. Un choix de matériel vérifiable peut être noté. Un geste professionnel à observer reste guidé. |
| Dialogue, oral libre, écrit ouvert, exercice à plusieurs solutions | **À travailler à part** avec modèle et validation humaine. Aucun point ni effet de combat. |
| Association, ordre, tri, mémory ou loto | Conserver les séances compatibles déjà enregistrées. Étudier une extension après les deux formes de jeu prioritaires. Ne pas transformer ces activités automatiquement en QCM. |
| Corrigé ambigu, média nécessaire manquant, version inconnue | Donner le motif et proposer de réparer, réessayer ou écarter explicitement le bloc. Bloquer le lancement si la sélection jouable devient vide. |

**Exemples de contrôle.** Pour « 3x + 2 = 14 », la correction donne x = 4 et explique les deux étapes. Pour un rectangle de 6 cm sur 4 cm, l’aire vaut 24 cm² et le périmètre 20 cm. Pour une commande de quatre cartons de six unités, le total attendu est 24 unités. Une demande de justifier une procédure de sécurité reste à valider par l’enseignant.

<a id="quiz"></a>

## 5. Quiz

**Une question à la fois.** Montrer la progression, la consigne, le support et les propositions. Chaque choix a une lettre, une forme, une couleur et un texte ou une illustration. Les quatre choix d’une question A–D restent quatre, même si l’on imprime six cartes A–F. Les lettres du support, de la projection et des téléphones correspondent. La correction indique le bon choix, une explication courte et l’action suivante.

### Au tableau, sans téléphone

L’enseignant projette la question et donne le temps de réfléchir. Les élèves répondent simultanément avec les cartes imprimées ou à main levée. L’enseignant peut lancer la discussion, puis commande **Révéler la réponse** et **Question suivante**. Il peut saisir un comptage facultatif ou marquer la question **À revoir**. Le bilan distingue une observation de l’enseignant d’une réponse enregistrée. Il n’invente aucun résultat individuel.

### Sur les téléphones

1. L’enseignant vérifie la disponibilité du service, crée une salle et projette un code à six chiffres et un QR. L’accès enseignant est distinct du code des participants.
2. Chaque participant rejoint la salle, choisit une mascotte et voit son numéro. Aucun compte élève, prénom ou pseudonyme n’est demandé. La liste d’attente indique combien de joueurs sont prêts. L’enseignant peut retirer une inscription.
3. Au départ, les inscriptions ferment. Chaque appareil reçoit la question courante. Un seul choix est accepté par participant et par question. Un accusé de réception confirme le vote. Le tableau montre le nombre de réponses, sans révéler leur contenu.
4. Quand tout le monde a répondu, à la fin du temps ou sur clôture explicite par l’enseignant, la salle passe à la correction. La synthèse montre la répartition des choix. Le professeur peut expliquer avant de poursuivre. Un élève qui n’a pas répondu est distingué d’un élève qui s’est trompé.
5. Le bilan donne les réponses justes sur le nombre de questions, les thèmes à revoir et, sur demande, un classement par mascottes. Le serveur valide les réponses, le temps et les points. Une réponse juste vaut 1 000 points, une erreur ou une absence de réponse zéro. L’option de rapidité existante, de 500 à 1 000 points pour une bonne réponse, reste réservée au quiz chronométré. Les ex æquo partagent le rang.

La proposition conserve les plafonds actuels de **60 participants**, **100 questions** et **deux heures de salle**. Une déconnexion suspend l’envoi sur l’appareil concerné. En cas de retour, retrouver le même joueur et l’état courant, sans second vote. L’enseignant peut mettre la salle en pause. Si le service ne répond pas, proposer le tableau avec la même série. Ne jamais fusionner un comptage manuel et des résultats partiels reçus en ligne.

### En solo

Le joueur choisit une réponse. La correction et l’explication apparaissent aussitôt. Il passe à la suite quand il est prêt. Une option permet l’enchaînement automatique. À la fin, il peut **Revoir mes erreurs** ou **Rejouer**. Aucun code, deuxième avatar humain ou classement en ligne n’est requis. Une question d’écoute laisse entendre le support avant le départ d’un éventuel chrono.

<a id="figaro"></a>

## 6. Figaro, le combat pédagogique

### Un adversaire annoncé, une décision par tour

L’élève incarne une chouette dorée face à un dragon vert. En classe, toute la classe dirige la même chouette. Les illustrations sont originales. Le terrain de jeu doit laisser lire l’énoncé et les choix. L’animation montre le résultat d’une décision déjà calculée. Elle ne calcule jamais les dégâts.

**Repères visuels du premier tour.** Les deux barres indiquent **100/100 PV**. Le bandeau **Le dragon attaque −10 PV** annonce la menace du tour. Le retrait attend la fin du tour. Le joueur voit **Question 1 sur 6** puis « Il est 8 h. Tu salues ton professeur. »

| A | B | C | D |
|---|---|---|---|
| Bonjour, Monsieur ! | Bonne nuit ! | À demain ! | Au revoir ! |

La réponse attendue est **A**. Après une erreur, l’indice « La journée commence. » aide à réessayer. Après résolution, l’explication rappelle que le matin, on dit « bonjour ». Ces deux aides restent masquées jusqu’au moment prévu.

**Repères visuels du troisième tour sur mobile.** « Tu parles à un ami. Comment le tutoyer ? » Après la bonne réponse, le bandeau indique **Bravo ! · Comment vas-tu ?** puis *Avec un ami, tu peux dire « tu ».* La question et l’explication restent à l’écran. Le dragon se repose. La zone **Choisis ton action · Énergie 2 / 2** montre les trois actions avec leur effet et leur coût. Avant ce choix, l’écran affiche **Toi 90** et **Dragon 70**.

### Règles proposées pour reproduire ces états

Au départ, chaque camp a 100 points de vie (PV). La chouette a 0 énergie sur 2. Les six intentions du dragon sont annoncées dans l’ordre **10, 10, repos, 20, 30, 30**. L’essai ne comporte ni chrono, ni coup critique aléatoire, ni bonus de vitesse.

| Étape | Comportement attendu |
|---|---|
| 1. Annonce | Afficher l’intention, le numéro de la question et les choix. Aucune perte de PV. |
| 2. Premier essai juste | Afficher l’explication puis gagner 1 énergie avant l’action, dans la limite de 2. |
| 3. Premier essai faux | Montrer un indice et autoriser un second choix. Conserver les PV, l’énergie, les propositions, leur ordre et l’intention. |
| 4. Second essai juste | Afficher l’explication et ouvrir les mêmes actions, avec leurs dégâts habituels. Aucun gain d’énergie. L’énergie déjà disponible reste utilisable. |
| 5. Second essai faux | Montrer la solution et l’explication. Marquer la question à revoir. Aucune action ni gain. Le dragon exécute son intention une seule fois. |
| 6. Action après réussite | Appliquer exactement une action. Retirer les PV du dragon et déduire un éventuel coût. Si le dragon atteint zéro, arrêter le combat avant sa riposte. |
| 7. Riposte | Si le dragon est encore debout, appliquer uniquement les dégâts annoncés, moins la protection du tour. Un repos inflige zéro. Vérifier la fin du combat avant de poursuivre. |

| Action visible | Effet contre le dragon | Effet sur la chouette |
|---|---:|---|
| **Attaquer** | 20 dégâts | Aucun coût |
| **Se protéger** | 10 dégâts | Bloque jusqu’à 10 dégâts de la riposte en cours. La protection expire à la fin du tour. |
| **Pouvoir** | 40 dégâts | Coûte 2 énergies. Afficher la quantité manquante quand l’action est indisponible. |

Une protection ne soigne jamais. Les PV restent compris entre 0 et 100. Une énergie gagnée à 2 sur 2 est perdue. La cible est toujours le dragon. Une double pression, le retour d’arrière-plan ou la reprise pendant l’animation ne rejouent aucun effet.

### Déroulé de référence vérifiable

Les cinq premières réponses ci-dessous sont justes au premier essai. Les valeurs de fin du tour incluent la riposte.

| Tour | Menace | Énergie avant action | Action | Toi | Dragon | Énergie restante |
|---|---:|---:|---|---:|---:|---:|
| Départ | — | — | — | 100 | 100 | 0 |
| 1 | 10 | 1 | Attaquer | 90 | 80 | 1 |
| 2 | 10 | 2 | Se protéger | 90 | 70 | 2 |
| 3 | Repos | 2 | Pouvoir | 90 | 30 | 0 |
| 4 | 20 | 1 | Attaquer | 70 | 10 | 1 |
| 5 | 30 | 2 | Attaquer, victoire avant la riposte | 70 | 0 | 2 |
| 6 | — | — | Entraînement et correction | 70 | 0 | 2 |

Pour vérifier ce parcours dans la maquette, choisir successivement **A, B, C, D, B, A**. Après chaque bonne réponse, utiliser l’action indiquée dans le tableau tant que le combat continue.

Le troisième écran de référence se place **entre la réponse et l’action du tour 3**. Le joueur n’a donc pas encore dépensé les deux énergies. Si le joueur fait deux erreurs au premier tour, il aborde le deuxième avec 90 PV, le dragon avec 100 PV et l’énergie à zéro.

### Coopération, fin de manche et bilan

- **En solo**, le joueur choisit la réponse et son action. Le dragon suit le scénario. Il n’y a ni second joueur simulant un élève, ni course au premier clic.
- **En classe au tableau**, l’enseignant recueille la réponse commune avec les cartes et la saisit. En cas d’égalité, il organise une brève discussion puis un nouveau vote. Après une réussite, la classe choisit l’action à main levée. L’enseignant déclenche une seule action pour tous. Le mode montre « La classe » à la place de « Toi ». Les erreurs ne désignent aucun élève. Le vote Figaro sur les téléphones est une extension possible après le pilote.
- **Victoire** dès que le dragon atteint zéro. Si les PV de la chouette atteignent zéro, annoncer **Le dragon gagne la manche**. Si les deux camps ont encore des PV après la dernière question, afficher **Défi à reprendre**. La victoire ou la défaite arrête les effets du combat. Les questions restantes se font en entraînement avec indice et explication, sans nouveaux dégâts ni énergie.
- **Bilan pédagogique** sur les six questions, en distinguant les réussites du premier coup, les réussites avec indice et les questions à revoir. Les trois nombres totalisent six à la fin. En cas d’arrêt, compter séparément les questions non jouées. Le résultat du combat figure à part. Proposer **Revoir mes erreurs**, **Rejouer** et **Quitter**. La révision inclut les questions ayant nécessité un indice et conserve le bilan initial.

**Choix à tester pour les autres longueurs.** La maquette réserve Figaro aux séries de six questions. Le quiz permet d’essayer les autres longueurs. Pour une série plus longue, proposer des manches successives de six, en conservant l’ordre et en annonçant les groupes avant lancement. Pour une manche courte de une à cinq questions, proposer au dragon 20 PV par question, avec les premières intentions de la séquence. La chouette commence chaque manche à 100 PV et sans énergie. Une bonne réponse suivie d’une attaque à chaque tour suffit ainsi à gagner. La dernière manche ne répète aucune question. Ce réglage et la difficulté des ripostes doivent être évalués avec les élèves.

## 7. Lisibilité, accès et données

### Pour la classe et le téléphone

Sur un écran de 1 200 px, présenter les deux cartes d’entrée côte à côte, avec l’essai rapide à proximité. À 360 px, les empiler et garder les deux modes accessibles. Dans Figaro, placer les PV, l’intention et la progression au-dessus de l’énoncé. Au moment de choisir une action, remplacer les cartes de réponse par les commandes en conservant le bon choix et l’explication. Sur petit écran, les actions peuvent s’empiler. Les barres de vie ne recouvrent ni le texte ni les personnages. Aucun passage forcé en paysage.

- Vérifier de 360 à 1 200 px, puis sur une projection de 1 366 × 768 et 1 920 × 1 080. Pas de défilement horizontal. Laisser défiler verticalement les documents longs et permettre d’agrandir les images sans perdre l’état du tour.
- Viser des zones tactiles de 44 × 44 pixels CSS au minimum, un contraste de 4,5 pour 1 pour le texte courant et de 3 pour 1 pour les grands textes et composants. Tester le zoom à 200 %, le clavier seul, le retour du focus et les annonces de changement d’état avec un lecteur d’écran.
- Donner un équivalent textuel aux effets, au bouclier et à l’énergie. Ne dépendre ni du son ni de la couleur pour identifier la bonne réponse. Prévoir une réduction des mouvements et la coupure des sons du jeu, distincte de l’écoute pédagogique.
- Garder la palette des cartes imprimées A–F, leurs formes, lettres et motifs. Vérifier le recto verso et la correspondance entre papier et écran. L’impression du jeu reste indépendante de la fiche A4 ou double A5.

### Confidentialité et continuité

- Séparer la vue publique de la correction et des données de l’enseignant. Une salle diffuse les données nécessaires à la question courante. Elle ne transmet avant révélation ni clé de correction, ni transcription, ni élément caché donnant la réponse. Aucune fiche complète, identité d’auteur ou annotation privée sur les téléphones.
- Maintenir le contrôle des droits côté serveur. Un code de participation ne permet ni de créer une salle ni de piloter le cours. Limiter la collecte aux données de partie nécessaires. Ne demander aucun nom d’élève. Prévoir l’effacement local et l’isolation par compte sur les postes partagés.
- Proposer un stockage local versionné pour les jeux volontairement enregistrés, distinct des brouillons et des historiques. Garder les délais actuels de 24 heures après dernière ouverture pour les brouillons et sept jours pour les journaux locaux. Afficher la durée et le périmètre de chaque sauvegarde. Une partie reprise après modification des droits doit être contrôlée à nouveau.
- Enregistrer, pour une partie réelle, la version de la série, le tour, la tentative, les effets déjà appliqués, les PV, l’énergie et l’intention. Après interruption, reprendre au dernier état validé sans rejouer les dégâts. Si le stockage est indisponible, proposer une séance temporaire avec avertissement.
- Précharger les médias utiles pour un usage local. Tester la poursuite dans l’onglet ouvert après coupure réseau. Un premier démarrage entièrement hors connexion et une salle synchronisée entre appareils isolés sont hors périmètre. L’essai fictif reste en mémoire et n’écrit ni partie ni bilan.

## 8. Ce que le dépôt permet de reprendre

Le [cahier initial](../interactive/cahier-des-charges.md), l’[architecture existante](../interactive/architecture.md), le [guide de compétition](../interactive/guide-competition.md) et les décisions sur [les banques](../interactive/adr-0060-pools-multidomaines.md) et [la préparation](../interactive/adr-0064-accueil-et-preparation.md) documentent les versions précédentes. Le périmètre restreint, l’entrée classe ou solo, la copie figée et le combat coopératif sont les orientations de cette refonte.

| Point du dépôt | État observé | Travail proposé |
|---|---|---|
| `src/components/generator/ClassPlayLink.tsx`, `src/components/generator/routing.ts`, `src/interactive/InteractiveApp.tsx` | Le bouton global est désactivé par `classPlayEnabled = false`. La route `/interactif` existe. La participation par `/interactif/rejoindre` a un accès distinct. | Remplacer l’accueil et vérifier les accès directs. Réactiver le lien après validation du pilote. Préserver les liens de reprise, de projection, de cartes et de participation. |
| `src/interactive/pools/PoolPage.tsx`, `src/interactive/components/FicheChooser.tsx`, `src/interactive/components/SetupHub.tsx` | L’accueil regroupe la banque et les fiches sous **Contenu**. Un second bouton ouvre l’impression. Recherche et filtrage par compte existent. | Mettre les deux sources au premier plan et partager la même préparation entre classe et solo. Ajouter l’éditeur de questions et la démonstration dédiée. |
| `src/components/generator/SavedFichesPage.tsx`, `src/interactive/navigation.ts`, `src/fiches/recipe.ts`, `src/interactive/game-run.ts` | La bibliothèque peut ouvrir une fiche. Une première ouverture de type `saved` peut appeler `nextGameSeed`. Les données de reprise se fondent sur la source et la graine. | Utiliser la recette d’origine au premier chargement. Stocker la copie résolue et réserver `renewGameSource` à la demande explicite. |
| `src/interactive/GameApp.tsx`, `src/interactive/domain/convert.ts`, `plan-options.ts`, `plan.ts` | L’ouverture d’une compétition peut appeler `newPart(false)`. Les nouveaux plans plafonnent certains choix à trois. Le mode classe peut retenir deux questions par audio. | Neutraliser les renouvellements et réductions implicites du nouveau parcours. Vérifier le même contenu entre aperçu, lancement et reprise, y compris les quatre réponses de l’essai. |
| `src/access.ts`, `src/fiches/full-access.ts`, `src/fiches/recipe-domain.ts`, `src/fle/domains.ts`, `src/logistique/domains.ts` | Des règles existent par domaine, activité, compte et filière. | Partager une décision d’éligibilité fondée sur ces règles pour chaque entrée dans le jeu. Tester le refus hors périmètre. |
| `src/interactive/pools/config.ts`, `src/fle/comprehension/dossier.ts`, `src/interactive/domain/logistics.ts`, `src/interactive/domain/types.ts` | Le catalogue, les questions FLE, la logistique guidée et les corrections séparées constituent des bases distinctes. | Relier les banques manquantes, vérifier chaque famille de formats et garder la provenance des questions ajoutées. |
| `src/interactive/SessionView.tsx`, `src/interactive/domain/session.ts`, `src/interactive/domain/settings.ts` | Classe et solo existent. Le minuteur actuel est activé par défaut pour 30 secondes. | Préserver les commandes de l’enseignant, introduire les nouveaux réglages par défaut sans écraser les anciens et isoler l’essai de la persistance. |
| `src/interactive/competition/core.ts`, `src/interactive/competition/client.ts`, `api/fiches/src/competition.ts` | Le salon, les mascottes, le code, les vues participants et le calcul des scores existent. La disponibilité du service déployé reste à vérifier. | Tester les fonctionnalités disponibles avant de proposer une salle, vérifier les droits sur le contenu et ajouter le bilan pédagogique. |
| `src/interactive/duel/core.ts`, `src/interactive/duel/rules.ts`, `src/interactive/domain/mascot.ts` | Le duel actuel oppose deux camps sur le même écran. Il possède ses critiques, ses règles et trente mascottes partagées. | Réutiliser les ressources visuelles autorisées. Isoler les règles de Figaro, son tour déterministe et sa reprise. Conserver les anciens duels dans leur parcours historique. |

**Précision sur les chemins.** Les fichiers `plan-options.ts` et `plan.ts` se trouvent dans `src/interactive/domain/`. Le sélecteur de banque est décrit dans le code sous le nom de « pool ». Ce terme reste réservé au code.

**Principe technique proposé.** La copie de jeu contient les questions. La partie enregistre la progression. L’affichage lit ces deux éléments et envoie des actions au moteur. La même réponse doit produire le même verdict dans le quiz et Figaro. Le mode de jeu détermine ensuite l’effet de ce verdict. Les anciennes sauvegardes et le format des fiches restent lisibles. Une version inconnue ne doit jamais être écrasée.

<a id="validation"></a>

## 9. Critères de réception

Ces contrôles sont à exécuter pendant le développement. Ils ne constituent pas un compte rendu de tests déjà réussis.

| Scénario à faire rejouer | Résultat attendu |
|---|---|
| Ouvrir l’accueil sur mobile et sur un tableau | Les deux modes et les deux sources sont identifiables. L’essai est accessible en une action. Aucun compte à créer pendant l’essai. |
| Ouvrir la fiche des salutations, puis ajouter un QCM | La copie passe de 6 à 7 questions. Le dialogue reste accessible. La fiche, ses corrections et l’impression d’origine sont identiques après fermeture. |
| Ouvrir une fiche de calcul, changer de mode, ouvrir une salle, reprendre puis rejouer | Valeurs, figures, ordre, choix et corrigés identiques à la version validée. Seul **Nouveau tirage** modifie les exercices générables. Son annulation conserve la copie. |
| Écrire une question avec deux choix équivalents ou deux solutions | L’éditeur explique le problème et bloque le score. Une fois corrigée, la question rejoint la série sans changer les autres. |
| Utiliser un compte restreint, un ancien lien, une fiche mixte et un import | Aucun contenu interdit révélé. Les droits s’appliquent aussi aux blocs libres, aux contenus récents et aux salles. Tester séparément un compte logistique, un compte `full` et un administrateur. |
| Essayer chaque matière et chaque filière proposée | Disposer au minimum d’un exemple réel jouable par source annoncée. Pour chaque format, tester un cas valide et un refus expliqué. Les quantités du catalogue correspondent aux droits effectifs. |
| Ouvrir une écoute avec quatre questions et une image absente | Aucune perte silencieuse. Le support reste lié à ses questions. L’enseignant peut réessayer ou écarter explicitement les éléments concernés. |
| Jouer au tableau, puis dans une salle avec deux appareils | Correspondance entre cartes et choix, correction au bon moment, vote unique, reconnexion sans double score. Aucun classement individuel déduit du vote papier. |
| Reproduire les trois premiers tours de Figaro | À la troisième réponse juste avant l’action, 90 et 70 PV, repos et 2/2 énergies. Après **Pouvoir**, 90 et 30 PV, énergie à zéro. |
| Se tromper deux fois, réussir après indice, interrompre une animation | Une seule riposte par tour, aucune énergie gagnée après indice, aucun effet dupliqué. Vérifier aussi le pouvoir indisponible et une protection pendant le repos. |
| Gagner au cinquième tour ou rater les six questions | Le premier cas donne une dernière question sans combat. Le second donne 0 PV à la chouette et six questions à revoir. Le bilan pédagogique est distinct du résultat du combat. |
| Fermer l’essai, perdre le réseau ou refuser le stockage | Aucune trace de l’essai dans les parties. Les possibilités de reprise et de jeu local sont annoncées avec exactitude. Les séances locales déjà préparées restent utilisables. |

**Vérifications à préparer.** Étendre les tests du moteur dans `tests/interactive/`, en particulier `game-run.test.mjs`, `pools.test.mjs`, `fiches-access.test.mjs` et `competition-core.test.mjs`. Ajouter des tests dédiés aux tours de Figaro, aux états de reprise et aux copies figées. Automatiser les parcours du premier écran au bilan, puis vérifier sur de vrais appareils la lecture à distance, les gestes, le clavier et les cartes.

Les commandes disponibles comprennent `npm test`, `npm run test:interactive:setup`, `npm run test:interactive:sources`, `npm run test:interactive:pools`, `npm run test:interactive:classroom`, `node tests/interactive/solo-browser.mjs`, `npm run test:interactive:competition-worker`, `npm run test:interactive:accessibility` et `npm run test:interactive:a4`. Les scénarios qui supposent un nouveau tirage automatique devront distinguer les anciennes séances des copies de la refonte.

## 10. Lots de réalisation proposés

| Lot | Livrable attendu | Condition de passage |
|---|---|---|
| 0 · Relecture | Maquette locale, parcours, règles et liste des domaines | Le propriétaire peut expliquer la différence entre fiche, jeu et partie, puis reproduire les trois premiers tours. |
| 1 · Accueil et droits | Deux modes, deux sources, essai fictif et contrôles communs d’accès | Les cas de refus et la navigation mobile sont vérifiés avant de brancher les données réelles. |
| 2 · Copie et création | Première fiche FLE A1, éditeur de questions, sauvegarde locale et aperçu | La série réelle des salutations et une fiche mathématique restent stables dans tous les parcours. |
| 3 · Quiz et matières | Quiz solo et tableau, supports pédagogiques et raccordement des banques autorisées | La matrice de formats et de droits est vérifiée par matière. Les séries longues et les médias absents sont traités explicitement. |
| 4 · Figaro | Combat solo puis coopératif, indices, reprise et bilan | Le déroulé chiffré, les fins de manche et le jeu vertical sur téléphone sont validés. |
| 5 · Salles et pilote | Quiz sur les téléphones, repli au tableau, impression et tests en classe | Vérifier le service de salle, la confidentialité, la reprise et l’absence de régression sur les fiches. Ouvrir progressivement le lien général après accord. |

**Pilote proposé.** Observer cinq enseignants qui n’ont pas utilisé la refonte. Au moins quatre doivent pouvoir lancer sans aide un quiz depuis une fiche en moins d’une minute. Faire jouer une personne seule sur téléphone et une classe sans téléphones. Leur demander de distinguer l’indice, l’énergie, les PV et ce qu’il reste à réviser. Revoir l’interface si les élèves peuvent gagner sans comprendre la correction ou si le professeur ne sait pas retrouver sa fiche.

**Décisions à prendre à la relecture**

1. Confirmer l’accès solo depuis un compte autorisé ou demander, dans un lot ultérieur, un lien individuel limité à une série.
2. Valider les dégâts, le gain d’énergie au premier essai et l’adaptation aux manches plus courtes que six questions.
3. Confirmer le tableau comme premier support de Figaro coopératif et préciser si un vote collectif sur téléphone doit suivre.
4. Confirmer l’enregistrement local des jeux créés ou demander une bibliothèque de jeux synchronisée, avec droits et durée de conservation propres.
