# ClairFLE · Jouer en classe et Figaro

**Cahier des charges V2.1 · Proposition avant implémentation**

[Maquette autonome à télécharger](figaro/Maquette-EVA-PQ.html) · [PDF](figaro/Figaro-EVA-PQ.pdf) · [Word](figaro/Figaro-EVA-PQ.docx) · [Parcours](#parcours) · [Matières](#perimetre) · [Quiz](#quiz) · [Figaro](#figaro) · [Recette](#validation) · [Suivi technique et lots](suivi.md)

**Le parcours à réussir en premier** — Depuis une fiche ouverte, cliquer sur **Jouer cette fiche**, vérifier la copie, puis **Lancer le quiz**. Pour jouer seul, choisir **En solo**. Pour combattre, choisir **Figaro**. On garde les mêmes questions dans les trois cas.

![Accueil de la maquette avec les trois entrées et le raccourci Figaro](accueil.png)

**Réviser sans préparer de fiche.** Choisir **Par thème ou module → FLE → A1 → Faire connaissance**. Garder tout le thème ou sélectionner seulement **L’identité**. Cliquer sur **Préparer le jeu** puis choisir le quiz ou Figaro.

**Essai en 2 minutes.** Télécharger la maquette autonome et l’ouvrir dans un navigateur. Depuis une copie du dépôt, on peut aussi ouvrir `docs/jouer-en-classe/maquette.html` dans un navigateur. Choisir **En solo → Essayer Figaro**. Pour tester la préparation, revenir à l’accueil, ouvrir **Utiliser une fiche → FLE A1 · Les salutations**, ajouter une question et choisir **Figaro**. La proposition passe à deux manches de quatre et trois questions. La fiche d’origine conserve ses six questions et son dialogue.

La maquette fonctionne en mémoire. Elle utilise des exemples fictifs et les mascottes du dépôt. Actualiser l’onglet efface la session. La connexion aux comptes, la conversion des fiches réelles, les banques complètes, la sauvegarde durable et la salle en réseau relèvent des lots suivants. Le lien de salle explique ce qui sera disponible. Aucun code de participation factice n’est diffusé.

## 1. Ce que l’on veut pouvoir faire

Un enseignant ouvre sa fiche **FLE A1 · Les salutations**. Il retrouve les six questions qu’il a préparées et voit que le dialogue libre reste disponible à part. Il peut lancer un quiz, faire affronter un dragon à toute la classe ou ajouter une question. Il retrouve sa fiche d’origine intacte après la partie.

Une personne seule peut faire la même activité sur son téléphone, sans créer de salle, sans second joueur et sans personne pour révéler les réponses. Une erreur lui donne droit à un indice et à un nouvel essai dans Figaro.

**Pour se repérer**, répondre à trois questions successives. Avec qui vais-je jouer ? D’où viennent les questions ? Comment allons-nous jouer ? Le mode, la source et la forme de jeu se choisissent séparément. On peut changer de mode pendant la préparation sans perdre ni renouveler ses questions.

| Avec qui ? | D’où viennent les questions ? | Comment jouer ? |
|---|---|---|
| En classe | Par thème ou module, Utiliser une fiche, Créer un jeu | Quiz au tableau, quiz sur les téléphones ou Figaro coopératif au tableau |
| En solo | Par thème ou module, Utiliser une fiche, Créer un jeu | Quiz individuel ou Figaro contre le dragon |

Le rythme d’un quiz en direct avec code de salle reprend un usage familier de Kahoot. Le combat au tour par tour, les créatures et les pouvoirs donnent à Figaro une logique de jeu de rôle. ClairFLE conserve ses propres illustrations, textes, personnages, noms de pouvoirs et repères graphiques. La victoire dépend de la compréhension et des choix du joueur.

### Décisions de conception

| Situation observée dans la V1 ou dans l’application | Choix retenu pour la V2.1 | Preuve attendue |
|---|---|---|
| Une entrée « Contenu » puis un second écran de réglages rendent le départ difficile à anticiper. | Trois entrées visibles, une préparation commune, un seul bouton principal de départ. | Le professeur démarre depuis sa fiche sans retrouver le thème dans une banque. |
| Le changement de mode peut perdre la sélection. | Séparer la copie, la façon de jouer et la progression. | Passer de classe à solo puis revenir conserve les corrections et le tirage. |
| Le jeu se bloque dès l’ajout d’une septième question. | Découper en manches annoncées et conserver la place de chaque question. | Rendre compte des sept réponses au bilan. |
| Le même second essai sert au quiz et au combat. | Une réponse en quiz, un indice et un nouvel essai dans Figaro. | Le bilan distingue les réussites autonomes, aidées et les difficultés. |
| Le bouclier de la première version ne peut sauver aucune victoire sur six tours. | Annoncer un danger fort à l’avance et permettre de le bloquer. | Rejouer les deux fins du [cas tactique](#tactique). |
| L’ancien duel oppose deux joueurs sur un même écran. | Figaro fonctionne seul ou avec une décision commune au tableau. | Un téléphone seul suffit. Aucune salle à ouvrir. |

Cette V2.1 reprend la première maquette de `94f2ffff2` et les décisions logistiques du cahier illustré de `275eb2df3`. Le [fichier source de la maquette](maquette.html) et la version autonome présentent le même parcours. Les salutations restent le scénario de l’essai rapide. Les valeurs de combat et les seuils d’usage sont des réglages de départ à évaluer pendant le pilote.

<a id="parcours"></a>

## 2. Les écrans et les actions

### 2.1 Accueil

Le titre **Jouer en classe** reste sous la marque ClairFLE. Deux onglets visibles **En classe** et **En solo** précisent le mode actif par le texte et l’état sélectionné. **En classe** est sélectionné à la première arrivée.

| Élément | En classe | En solo |
|---|---|---|
| **Par thème ou module** | Travailler la matière du jour | Réviser une partie précise du cours |
| **Utiliser une fiche** | Retrouver les questions d’une fiche | S’entraîner avec une fiche accessible |
| **Créer un jeu** | Choisir des exercices ou écrire ses questions | Composer sa série d’entraînement |
| **Essai rapide · FLE A1** | **Figaro · Les salutations**. Toute la classe affronte le dragon. | **Figaro · Les salutations**. Affronte le dragon à ton rythme. |
| **Essayer Figaro** | Ouvre le premier tour en un geste | Ouvre le premier tour en un geste |

La première carte ouvre le programme de cours. Les deux suivantes permettent de réutiliser une fiche ou de composer un jeu libre. Le sélecteur classe ou solo reste accessible en préparation. L’essai annonce **Six questions, sans chrono** et **Données fictives · Aucun enregistrement**. Il ne demande ni nom, ni réglage, ni création de partie. **Quitter l’essai** revient au même onglet. Le compte rendu de l’essai disparaît à la fermeture.

En classe, **Rejoindre avec un code** et **Imprimer les cartes** restent des liens secondaires faciles à trouver. Ouvrir la saisie d’un code ne change pas la préparation en cours. À terme, **Reprendre** apparaît seulement si une partie compatible existe sur cet appareil pour le compte actif. Les options de projection et les archives restent accessibles après le choix du contenu.

### 2.2 Utiliser une fiche

1. Depuis l’accueil, rechercher une fiche par nom ou filtrer par matière et niveau. Afficher sa date et ses domaines. Depuis **Jouer cette fiche** dans la bibliothèque, aller directement à la copie.
2. Vérifier les droits, ouvrir la fiche en lecture seule et produire un aperçu. La copie de jeu est indépendante de la fiche enregistrée ou du travail en cours dans le générateur.
3. Afficher les éléments jouables, ceux à travailler à part et les éventuels problèmes. Chaque élément indique sa page et son rang d’origine. Rien ne disparaît sans explication.
4. Choisir la forme de jeu. La dernière vue annonce le nombre exact de questions, le support, le mode, la durée éventuelle et une seule action principale de lancement.

![Préparation de la fiche avec les six questions et le dialogue à part](preparer.png)

La première zone répond à **Que va-t-on travailler ?** Elle indique le titre, la provenance, les questions sélectionnées et les activités à part. La seconde répond à **Comment jouer ?** Elle affiche les modes compatibles, le support, le nombre de manches et le bouton de départ. Sur téléphone, conserver cet ordre en une colonne. Placer la longue liste de questions derrière **Voir les questions**. La fermer après consultation ramène au lancement.

**Voir le dialogue** ouvre la situation et les rôles sans interrompre la préparation. Le modèle est réservé à la correction. Le dialogue reste exploitable à l’oral après la partie. **Voir les questions** permet de prévisualiser, cocher, déplacer, corriger ou retirer des éléments de la copie, avec annulation. Le compteur se met à jour. Après l’ajout d’un QCM valide, il passe à sept. L’original contient toujours six questions et le dialogue.

Si la liste est vide, proposer **Créer un jeu**. Si la recherche ne donne rien, proposer de retirer les filtres. Si le service est indisponible, proposer **Réessayer** et conserver les données de préparation déjà chargées. Si aucun exercice ne convient au score, afficher les motifs et proposer **Ajouter une question** ou **Travailler à part**.

### 2.3 Créer un jeu

**Créer un jeu** ouvre un écran léger avec un titre modifiable, les questions retenues et deux actions qui peuvent se combiner.

- **Choisir des exercices** ouvre les matières accessibles. Après la matière viennent le niveau ou la filière, le thème et les exercices compatibles. L’utilisateur voit un exemple et choisit la quantité. La sélection reste visible quand il change de filtre. La première génération est demandée par **Préparer les questions**.
- **Écrire une question** ouvre un formulaire court. Renseigner la matière, l’énoncé, deux à six propositions et une seule bonne réponse. Quatre emplacements sont proposés au départ. Ajouter un indice et une courte explication pour Figaro. On peut joindre un média de la bibliothèque si le compte y a droit. **Aperçu élève** masque la solution. **Ajouter** insère la question dans la liste.

Le formulaire signale près du champ une proposition vide, deux choix identiques, une solution absente ou multiple ou un média indisponible. L’auteur vérifie à l’aperçu que l’indice ne donne pas directement la réponse. Pour les nombres, vérifier les équivalences mathématiques. Par exemple, 0,5 et 1/2 ne peuvent pas servir de réponses différentes à la même question de valeur. Un énoncé libre sans corrigé vérifiable peut être conservé à part.

Une série peut combiner des questions écrites, une sélection de banque et une fiche autorisée. Les mêmes contrôles s’appliquent aux ajouts depuis la copie. **Enregistrer le jeu sur cet appareil** crée une version nommée pour le compte. L’utilisateur voit où elle est conservée. Une modification ultérieure crée une nouvelle version. Un jeu sans titre reçoit un titre proposé à partir du thème. Aucun enregistrement dans la bibliothèque des fiches n’est déclenché par le jeu.

### 2.4 Par thème ou module

Un enseignant peut travailler directement la leçon du jour. Une personne seule peut revoir les mêmes contenus. Le sélecteur propose les intitulés du programme dans l’ordre du générateur. Il affiche uniquement les choix accessibles au compte. Aucun passage par la création d’une fiche n’est nécessaire.

![FLE A1 · Le thème Faire connaissance propose quatre sous-thèmes sélectionnables](themes-fle.png)

**Exemple FLE.** Dans « Faire connaissance », les quatre sous-thèmes sont cochés au départ. Dans la maquette, cela donne 6 questions sur les salutations, 3 sur l’identité, 3 sur les nationalités et 3 sur les métiers. Pour travailler l’identité et les métiers, cliquer sur **Tout retirer** puis cocher ces deux lignes. La sélection contient 6 questions. Figaro propose une manche.

- **Matière, puis niveau, puis thème.** Afficher le niveau quand il existe. Si un thème n’a aucune subdivision, aller directement aux activités de la leçon. Garder le titre complet lisible, y compris sur mobile.
- **Thème entier ou sélection.** Offrir **Tout sélectionner** et **Tout retirer**. Afficher le nombre de questions par ligne et le total. Si la liste est vide, expliquer quoi cocher et désactiver **Préparer le jeu**.
- **Avant de jouer.** Vérifier les questions, changer entre classe et solo ou utiliser **Modifier la sélection**. Revenir sans valider conserve la série précédente. Ajuster les cases d’un même thème conserve les modifications des questions gardées.
- **Après le jeu.** Présenter par rubrique le nombre de questions travaillées et celles à revoir. Reprendre les erreurs et les réussites aidées, ou retourner à la sélection. Au tableau, les repères à revoir viennent des observations de l’enseignant.

### 2.5 Repères selon la matière

![EVA · Les modules 307 et 308 donnent douze questions et deux manches](modules-eva.png)

| Matière | Parcours dans le programme | Exemple de sélection |
|---|---|---|
| FLE | A1, A2 ou B1 → thème → sous-thèmes disponibles | A1 → Parler de sa famille → La situation familiale |
| Logistique EVA | Filière autorisée → thème → modules par code et titre | 307 pour les dommages, 308 pour les quantités, ou les deux |
| Logistique PQ | Poste → tâche → mission pratique entière | STA II → Contrôle des stocks et inventaire → L’inventaire des lampes |
| Algèbre | Thème → types d’exercices | Additions → En ligne |
| Géométrie | Thème → types d’exercices | Périmètres → Carré |
| TCF | CSC, CFR ou B1 → compétence → exercice | CFR → Compréhension écrite → S’informer |
| TCM | CSC ou CFR → épreuve → exercice | CFR → Test CFR → Comparer des décimaux |

**Maquette.** Le sélecteur propose un échantillon de 87 questions réparties dans 24 rubriques. Les trois modules EVA présentés sont communs à la première année des deux filières. PQ présente deux postes et une mission par poste. Une seule option disponible peut être affichée comme un libellé fixe. La démonstration TCF couvre des exemples de lecture CSC et CFR.

**Application cible.** Reprendre les thèmes et les modules autorisés du catalogue courant. Une recherche accepte le numéro d’un module ou un mot de son titre. En FLE, proposer au besoin un filtre secondaire par catégorie. En EVA, filtrer par diplôme, année et type d’exercice. Les situations ouvertes restent accessibles en atelier. Les extraits audio et les missions conservent toutes leurs étapes.

### 2.6 Comprendre les réglages et garder le fil

La quantité, le support et le mode sont toujours visibles. Une rubrique **Options** regroupe le chrono du quiz, les cartes, le contraste, l’ordre et le préchargement. À la première utilisation, le chrono et le classement sont désactivés. Un enseignant peut lancer un quiz au tableau depuis une fiche ouverte en deux actions, **Jouer cette fiche**, puis **Lancer le quiz**, si la sélection ne comporte aucun blocage. Le choix de Figaro reste visible avant ce lancement.

**Retour** conserve la sélection et les modifications. En partie, **Pause** arrête le tour local et les médias. **Quitter** propose la reprise si les données peuvent être conservées. La fin de partie et l’abandon d’une copie modifiée demandent confirmation. Une erreur de stockage ne doit jamais faire croire qu’une reprise est possible.

### 2.7 Ce qui se passe lors d’un retour, d’une pause ou d’une erreur

| Depuis | Action | Écran suivant et données conservées |
|---|---|---|
| Générateur ou bibliothèque | **Jouer cette fiche** | Préparation sur une copie. Mémoriser la page de départ et sa position. Le retour retrouve la fiche. |
| Accueil | **Essayer Figaro** | Tour 1 dans le mode affiché. La préparation précédente reste intacte. |
| Préparation | **Retour**, puis **Reprendre la préparation** | Même titre, sélection, ordre, indications de compatibilité et réglages. Remplacer une copie modifiée demande confirmation. |
| Éditeur | **Aperçu élève**, puis fermer | Retour au champ précédent. Aucune solution ni indice dans l’aperçu. **Annuler** abandonne uniquement la saisie en cours. |
| Préparation | Changer le mode | Conserver la sélection. Signaler les incompatibilités. En solo, remplacer le support « téléphones » par « cet appareil ». |
| Préparation | Aucune question compatible | Afficher le motif et une action de correction. Garder les activités guidées consultables. Une série vide ne démarre jamais. |
| Partie | **Pause**, puis **Reprendre** | Même question, même tentative, même temps restant et même support. Restaurer la lecture sur geste explicite. |
| Partie | **Quitter** | Choix entre continuer, sauvegarder si disponible ou abandonner. Une démo quittée revient à son onglet. |
| Bilan | **Revoir les questions** | Uniquement les erreurs, les aides ou les questions signalées. Conserver le bilan initial accessible. |
| Bilan | **Rejouer** ou **Retour à la préparation** | Nouvelle progression ou édition de la copie. Aucun nouveau tirage. |

**Règles de navigation.** Le bouton Retour du navigateur respecte les mêmes transitions. Remettre le focus sur la commande d’origine à la fermeture d’une fenêtre. À la reprise, afficher la série, le mode et la question en cours avant de continuer. En cas de double clic sur le lancement, une seule partie est créée. Une réponse réseau tardive d’une préparation abandonnée ne peut modifier la suivante.

### 2.8 Textes de secours à utiliser

- **Image absente.** « La figure de la question 4 ne s’affiche pas. » Proposer **Réessayer** ou **Retirer cette question**. Expliquer si d’autres questions ont la même figure.
- **Aide à compléter.** « Il manque un indice pour la question 3. » Proposer **Ajouter un indice** ou **Jouer en quiz**.
- **Salle indisponible.** « Les téléphones ne peuvent pas se connecter. » Proposer **Jouer au tableau** avec la même sélection.
- **Session locale.** « Cette partie sera perdue si tu fermes la page. » Proposer **Continuer ici** ou **Retour**.
- **Droits modifiés.** « Ce jeu n’est plus disponible pour ce compte. » Revenir aux jeux autorisés, sans dévoiler la ressource.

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
| Logistique EVA et PQ | `logistique-eva`, `logistique-pq` | 0 |
| **Total du périmètre** | **12 identifiants** | **86 sur 765** |

**Mesure dans le dépôt.** Le tableau compte les entrées de `src/interactive/pools/catalog.generated.json` dont le domaine figure dans la liste. Ce sont des types d’exercice, avant droits, validation des paramètres et contrôle du corrigé. Deux entrées TCF de production écrite sont signalées comme guidées. Un zéro indique qu’il manque une entrée directe dans ce catalogue. Il ne mesure ni le nombre de fiches convertibles ni la taille des banques. La création directe FLE, TCF B1 et logistique doit donc être construite et testée.

**Règle de sélection.** Pour les parties réelles, une question doit à la fois relever d’une matière autorisable, être accessible au compte pour cette activité et être compatible avec le mode choisi. L’accès administrateur reste borné au même périmètre de jeu. Les autres domaines, notamment TPM, TPF, alphabétisation, grammaire autonome, jeux imprimables autonomes, français général et soutien, restent hors menu. Les exercices déjà autorisés dans un parcours FLE conservent leur niveau FLE, y compris lorsqu’ils utilisent une ressource grammaticale interne.

| Cas | Comportement attendu |
|---|---|
| Enseignant connecté | Peut préparer, jouer, imprimer et reprendre les contenus auxquels il a droit. La création de salle exige en plus l’accès enseignant au service. |
| Personne seule | Peut jouer et composer dans ses droits existants. Le mode solo fonctionne sur un seul appareil. Au premier déploiement, un compte autorisé ouvre les vraies séries. Un lien solo restreint et révocable relève du lot 13. |
| Participant avec code | Accède uniquement à la salle en cours avec une mascotte et un numéro. Aucune fiche, archive ou commande de l’enseignant ne lui est transmise. |
| Fiche mixte, droits complets sur la fiche | Signaler les blocs hors périmètre et laisser confirmer la copie des seuls blocs utilisables. Préserver leurs positions et leurs dépendances. |
| Autorisation manquante, retirée ou indéterminée | Masquer la source ou refuser sa réouverture sans en exposer le contenu. La copie ne prolonge pas l’autorisation. Les droits sont revérifiés avant lancement et reprise. |

Appliquer les contrôles aux listes, aux accès directs par URL, aux brouillons, aux jeux récents, à l’import, aux fiches en mode libre et à la création de salle côté serveur. Examiner chaque bloc et ses sources imbriquées. Le filtrage visuel seul ne suffit pas. Conserver notamment les restrictions de Logistique PQ et les exclusions propres au compte `full`, y compris les exercices d’addition concernés. Les résultats d’examen et les copies d’élèves n’entrent pas dans le jeu.

### 3.1 Logistique EVA · Un test mixte

**Utiliser une fiche → Logistique EVA · La réception**. Le bon annonce huit cartons de douze pièces. Sept arrivent pleins, un arrive vide. Le même support reste consultable à chaque étape. L’élève retrouve les unités et les informations nécessaires sur l’écran courant.

| Travail | Questions du jeu | Correction à préserver |
|---|---|---|
| Théorie | Identifier le document et le type de contrôle. | Bon de livraison et contrôle quantitatif. |
| Calculs appliqués | Déterminer la quantité prévue puis la quantité comptée. | 8 × 12 = 96 pièces attendues. 7 × 12 = 84 pièces reçues. |
| Décisions | Formuler une réserve et enregistrer les pièces acceptées. | Décrire l’écart observé. Conserver la quantité réellement reçue. |

EVA peut mêler les trois types sur une fiche. Conserver l’ordre des étapes liées et les pièces jointes. Une justification libre reste à discuter en classe. AFP et CFC peuvent préciser la filière d’une fiche autorisée. Ces deux banques ne constituent aucune entrée autonome dans le jeu.

### 3.2 Logistique PQ · Un cas pratique

**Utiliser une fiche → Logistique PQ · La palette abîmée**. Dans le cas C17, un carton est déchiré au quai. Le joueur doit suspendre le rangement, relever la référence du colis, décrire le défaut, choisir la zone de blocage autorisée, inscrire le statut puis transmettre les faits utiles à l’équipe suivante.

![Figaro en logistique PQ avec la mission visible et les mascottes face à face](figaro/Figaro-face-a-face.png)

- **Une mission par cas.** La création demande une situation de travail, une décision à prendre et son corrigé vérifiable. Pour chaque étape, identifier sur quel fait, document ou consigne professionnelle repose la décision.
- **Ordre protégé.** Garder le contexte visible. Interdire un mélange ou une extraction qui casserait la chronologie. Une question de cours, un calcul isolé ou la seule modification du titre d’un test EVA ne rendent pas une fiche compatible PQ.
- **Évaluation.** Seules les décisions vérifiables comptent dans le jeu. L’enseignant observe le geste en atelier, par exemple la mise à l’écart réelle du colis. Une victoire ne valide aucune compétence professionnelle.
- **Révision.** Représenter le contexte et les faits précédant la première étape à revoir. Ne pas compter une nouvelle fois les étapes déjà validées. Ne jamais montrer la suite du cas avant l’étape concernée.
- **Publication.** Contrôler la filière, le droit PQ et le type d’exercice à la création, à la reprise et au lancement. Les sujets réservés, réponses d’examen et données d’élèves sont exclus. Les cas fictifs servent uniquement à l’entraînement.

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

### Contrat pédagogique par domaine

| Exemple à préparer | Ce que le joueur voit ou entend | Indice, puis justification | Réemploi après la partie |
|---|---|---|---|
| FLE A1 · Saluer | « Tu rencontres ta professeure le matin. » Choisir la formule adaptée parmi des salutations de moments distincts. | « La journée commence. » Puis « Bonjour, Madame ! » pour saluer le matin. | Rejouer la rencontre avec un ami et comparer le registre. |
| TCF · Lire une annonce | « Le cours est reporté à vendredi. » Choisir le nouveau jour. | « Lis la fin de l’annonce. » Puis surligner « à vendredi ». | Expliquer la différence entre annulation et report. |
| Algèbre · Comparer | Trouver le seul nombre supérieur à 36 parmi 29, 36 et 42. | « Compare les dizaines. » Puis montrer 4 dizaines contre 3. | Placer les trois nombres sur une droite. |
| Géométrie · Reconnaître | Choisir le triangle parmi trois figures de tailles et d’orientations variées. | « Compte les côtés. » Puis faire apparaître les trois segments. | Dessiner un autre triangle. |
| TCM · Suite numérique | Après 5, 10 et 15, continuer de 5 en 5. | « Cherche l’écart. » Puis montrer 15 + 5 = 20. | Trouver le nombre suivant. |
| Logistique EVA · Réception | Compter les pièces de sept cartons pleins de douze pièces et d’un carton vide. | « Compte les cartons pleins. » Puis montrer 7 × 12 = 84 pièces. | Expliquer le résultat à un collègue. |

Une question mesure une compétence identifiable. Décrire le contexte nécessaire sans demander de deviner le genre d’une personne ou un usage régional. Prévoir une seule réponse défendable et des distracteurs plausibles. L’indice indique une stratégie et laisse la réponse à trouver. La correction justifie le bon choix en une ou deux phrases. La reprise après le jeu relève de l’enseignant et reste facultative.

**Supports communs.** Pour une compréhension orale, former un groupe avec l’extrait, ses conditions d’écoute et toutes ses questions. Montrer la progression dans ce groupe. L’enseignant lance le son au tableau, le joueur le lance en solo. En salle, signaler un échec de lecture avant de démarrer le temps. Une explication qui révèle une réponse ultérieure attend la fin du groupe. Si le simple verdict ou l’indice dévoile cette réponse, proposer un quiz avec correction groupée ou un atelier. Bloquer Figaro pour ce groupe tant qu’une correction immédiate indépendante est impossible.

<a id="quiz"></a>

## 5. Quiz

**Une question à la fois.** Montrer la progression, la consigne, le support et les propositions. Chaque choix a une lettre, une forme, une couleur et un texte ou une illustration. Les quatre choix d’une question A–D restent quatre, même si l’on imprime six cartes A–F. Les lettres du support, de la projection et des téléphones correspondent. La correction indique le bon choix, une explication courte et l’action suivante.

| Support | Qui valide ? | Quand corriger ? | Ce qui entre au bilan |
|---|---|---|---|
| Tableau | Le professeur révèle la réponse. | Au signal du professeur. | Nombre de questions présentées et repères à revoir. |
| Solo | Le joueur donne un choix. | Aussitôt, sauf support lié. | Justes, erreurs, questions non vues. |
| Téléphones | Le serveur accepte un vote par place. | Après clôture du tour. | Répartition, justes, erreurs, absences de réponse. |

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

Le joueur choisit une réponse. La correction et l’explication apparaissent aussitôt. Il passe à la suite quand il est prêt. Une option permet l’enchaînement automatique. À la fin, il peut **Revoir les questions** ou **Rejouer**. Aucun code, deuxième avatar humain ou classement en ligne n’est requis. Une question d’écoute laisse entendre le support avant le départ d’un éventuel chrono.

<a id="figaro"></a>

## 6. Figaro, le combat pédagogique

### Un adversaire annoncé, une décision par tour

L’élève incarne une chouette dorée face à un dragon vert. En classe, toute la classe dirige la même chouette. Les mascottes ClairFLE se regardent. La chouette occupe la gauche et le dragon la droite sur tous les écrans. Retourner uniquement la silhouette du dragon. Garder le texte, les jauges et les symboles dans le sens de lecture. Le terrain de jeu doit laisser lire l’énoncé et les choix. L’animation montre le résultat d’une décision déjà calculée. Elle ne calcule jamais les dégâts.

**Repères visuels du premier tour.** Les deux barres indiquent **100/100 PV**. Le bandeau **Le dragon attaque −10 PV** annonce la menace du tour. Le retrait attend la fin du tour. Le joueur voit **Question 1 sur 6** puis « Il est 8 h. Tu salues ton professeur. »

| A | B | C | D |
|---|---|---|---|
| Bonjour, Monsieur ! | Bonne nuit ! | À demain ! | Au revoir ! |

La réponse attendue est **A**. Après une erreur, l’indice « La journée commence. » aide à réessayer. Après résolution, l’explication rappelle que le matin, on dit « bonjour ». Ces deux aides restent masquées jusqu’au moment prévu.

**Repères visuels du troisième tour sur mobile.** « Tu parles à un ami. Comment le tutoyer ? » Après la bonne réponse, le bandeau indique **Bravo ! · Comment vas-tu ?** puis *Avec un ami, tu peux dire « tu ».* La question et l’explication restent à l’écran. Le dragon se repose. La zone **Choisis ton action · Énergie 2 / 2** montre les trois actions avec leur effet et leur coût. Avant ce choix, l’écran affiche **Toi 90** et **Dragon 70**.

![Premier tour de Figaro sur ordinateur](figaro.png)

<img src="action-mobile.png" width="320" alt="Tour 3 sur téléphone. Réponse correcte, explication, énergie et actions disponibles.">

### Boucle de jeu

**Observer → répondre → comprendre → agir → constater.** Garder la question à l’écran jusqu’à la fin du tour. Après la réponse, remplacer les propositions par la correction. Puis afficher les choix tactiques avec le nombre de dégâts et le coût réels. Après l’action, montrer les points perdus de chaque côté et la raison du résultat. Le joueur décide quand poursuivre. Si le dragon prépare une attaque de 40 PV ou plus, prévenir aussi au tour précédent.

### Règles du duel

Au départ, chaque camp a 100 points de vie (PV). La chouette a 0 énergie sur 2. Les six intentions du dragon sont annoncées dans l’ordre **10, 10, repos, 20, 60, 30**. L’essai ne comporte ni chrono, ni coup critique aléatoire, ni bonus de vitesse.

| Étape | Comportement attendu |
|---|---|
| 1. Annonce | Afficher l’intention, le numéro de la question et les choix. Aucune perte de PV. |
| 2. Premier essai juste | Afficher l’explication puis gagner 1 énergie avant l’action, dans la limite de 2. |
| 3. Premier essai faux | Montrer un indice et autoriser un second choix. Conserver les PV, l’énergie, les propositions, leur ordre et l’intention. Tous les choix restent actifs. |
| 4. Second essai juste | Afficher l’explication et ouvrir les actions avec 10 dégâts de moins, au minimum zéro. Aucun gain d’énergie. L’énergie déjà disponible reste utilisable. |
| 5. Second essai faux | Montrer la solution et l’explication. Marquer la question à revoir. Aucune action ni gain. Le dragon exécute son intention une seule fois. |
| 6. Action après réussite | Appliquer exactement une action. Retirer les PV du dragon et déduire un éventuel coût. Si le dragon atteint zéro, arrêter le combat avant sa riposte. |
| 7. Riposte | Si le dragon est encore debout, appliquer uniquement les dégâts annoncés, moins la protection du tour. Un repos inflige zéro. Vérifier la fin du combat avant de poursuivre. |

| Action visible | Dégâts directs | Après indice | Effet sur la chouette |
|---|---:|---:|---|
| **Attaquer** | 20 | 10 | Aucun coût. La riposte reste possible. |
| **Se protéger** | 10 | 0 | Bloque toute la riposte de ce tour. Indisponible au repos, avec le motif affiché. |
| **Pouvoir** | 40 | 30 | Coûte 2 énergies. Afficher la quantité manquante si nécessaire. |

La protection expire après la riposte. Les PV restent compris entre zéro et le maximum de la manche. L’énergie reste entre 0 et 2. Une double pression ou une reprise pendant l’animation ne rejoue aucun effet. Les animations sont facultatives et peuvent être passées. Lorsqu’une action met le dragon à zéro, sa riposte est annulée, même si elle aurait suffi à gagner.

**Deux choix seulement.** Après une erreur sur un vrai ou faux, l’élève peut déduire la solution par élimination. La seconde réponse est donc toujours classée « avec indice » si elle est correcte. Elle ne donne aucune énergie et la question rejoint la révision. Préférer trois ou quatre choix plausibles pour élaborer une nouvelle question. Éviter d’inventer un distracteur pour une alternative naturellement binaire.

### Déroulé de référence vérifiable

Les cinq premières réponses ci-dessous sont justes au premier essai. Les valeurs de fin du tour incluent la riposte.

| Tour | Menace | Énergie avant action | Action | Toi | Dragon | Énergie restante |
|---|---:|---:|---|---:|---:|---:|
| Départ | — | — | — | 100 | 100 | 0 |
| 1 | 10 | 1 | Attaquer | 90 | 80 | 1 |
| 2 | 10 | 2 | Se protéger | 90 | 70 | 2 |
| 3 | Repos | 2 | Pouvoir | 90 | 30 | 0 |
| 4 | 20 | 1 | Attaquer | 70 | 10 | 1 |
| 5 | 60 | 2 | Attaquer, victoire avant la riposte | 70 | 0 | 2 |
| 6 | — | — | Entraînement et correction | 70 | 0 | 2 |

Pour vérifier ce parcours dans la maquette, choisir successivement **A, B, C, D, B, A**. Après chaque bonne réponse, utiliser l’action indiquée dans le tableau tant que le combat continue.

Le troisième écran de référence se place **entre la réponse et l’action du tour 3**. Le joueur n’a donc pas encore dépensé les deux énergies. Si le joueur fait deux erreurs au premier tour, il aborde le deuxième avec 90 PV, le dragon avec 100 PV et l’énergie à zéro.

<a id="tactique"></a>

### Quand se protéger change la partie

Après deux doubles erreurs, la chouette a 80 PV et le dragon 100. Au tour 3, une réussite directe suivie d’une attaque donne 80 contre 80. Au tour 4, une autre réussite permet le pouvoir. La riposte laisse **60 contre 40**, avec zéro énergie. Au tour 5, la réponse juste donne 1 énergie. Le dragon annonce 60 dégâts.

- **Attaquer** laisse 20 PV au dragon. Il riposte, la chouette tombe à zéro. La dernière question reste à travailler.
- **Se protéger** laisse 30 PV au dragon et 60 à la chouette. Une bonne réponse directe au dernier tour permet le pouvoir et la victoire.

Le jeu doit rendre cette décision compréhensible sans calcul mental obligatoire. Au moment du choix, indiquer « Bloque 60 PV » et signaler « Ta chouette risque de perdre la manche » si une riposte est fatale. En mode calme, garder les nombres et cette indication sans flash ni secousse.

### Coopération, fin de manche et bilan

- **En solo**, le joueur choisit la réponse et son action. Le dragon suit le scénario. Il n’y a ni second joueur simulant un élève, ni course au premier clic.
- **En classe au tableau**, l’enseignant recueille la réponse commune avec les cartes et la saisit. En cas d’égalité, il organise une brève discussion puis un nouveau vote. Après une réussite, la classe choisit l’action à main levée. L’enseignant déclenche une seule action pour tous. Le mode montre « La classe » à la place de « Toi ». Les erreurs ne désignent aucun élève. Le vote Figaro sur les téléphones est une extension possible après le pilote.
- **Victoire** dès que le dragon atteint zéro. Si les PV de la chouette atteignent zéro, annoncer **Le dragon gagne la manche**. Si les deux camps ont encore des PV après la dernière question, afficher **Défi à reprendre**. La victoire ou la défaite arrête les effets du combat. Les questions restantes se font en entraînement avec indice et explication, sans nouveaux dégâts ni énergie.
- **Bilan pédagogique** sur les six questions, en distinguant les réussites du premier coup, les réussites avec indice et les questions à revoir. Les trois nombres totalisent six à la fin. En cas d’arrêt, compter séparément les questions non jouées. Le résultat du combat figure à part. Proposer **Revoir les questions**, **Rejouer** et **Quitter**. La révision inclut les questions ayant nécessité un indice et conserve le bilan initial.

### Adapter la longueur sans perdre de question

| Questions de la manche | PV au départ pour chaque camp | Intentions du dragon, en dégâts |
|---|---:|---|
| 1 ou 2 | Entraînement | Indice et explication, sans combat ni verdict de victoire |
| 3 | 40 | 10, 30, 20 |
| 4 | 60 | 10, 10, 40, 20 |
| 5 | 80 | 10, 10, 20, 40, 30 |
| 6 | 100 | 10, 10, repos, 20, 60, 30 |

1. **Compter les questions retenues**, sans compter les pages, explications ou exercices à part. Zéro bloque le lancement.
2. **Répartir la série dans l’ordre.** Prendre le nombre minimal de manches de six au plus. Équilibrer les longueurs et placer les plus longues d’abord. Sept donne 4 + 3, douze donne 6 + 6, treize donne 5 + 4 + 4. Montrer la répartition avant de lancer.
3. **Respecter les supports indivisibles.** Si une limite coupe un support, chercher parmi les frontières de groupes une répartition en manches de 3 à 6. Minimiser d’abord le nombre de manches, puis l’écart des tailles. À égalité, placer la plus longue en premier. Exemple avec quatre questions audio liées suivies de cinq questions liées, conserver 4 + 5. Si aucune solution n’existe, proposer le quiz intégral ou une modification explicite de la sélection. Ne jamais couper une écoute ou répéter une question pour combler une manche.
4. **Finir chaque manche.** Après une victoire ou une défaite, poursuivre les questions restantes en entraînement. Récapituler puis réinitialiser les PV et l’énergie au prochain départ. L’élève voit le numéro de la manche et sa progression globale. Un seul bilan pédagogique cumule la série entière.

**Exemple de bilan sur sept questions.** Quatre réussites autonomes, deux réussites avec indice, une erreur persistante. Le total est sept. **Revoir les questions** reprend les deux réponses aidées et l’erreur, soit trois questions. Les résultats des manches restent séparés. Une révision donne un nouveau bilan et laisse le premier consultable. Une question non vue lors d’une interruption reste à faire. Elle ne compte jamais comme une erreur.

**Contrôle mathématique du réglage.** Le [script d’équilibrage](figaro-equilibre.cjs) énumère les suites de trois verdicts possibles par question et toutes les actions légales. Pour six questions, 103 des 729 suites permettent au moins un chemin gagnant. Dans 40 de ces suites, il faut utiliser le bouclier. Une série de réponses toutes justes suivies d’attaques simples gagne toujours. Une série entièrement aidée permet de s’entraîner sans remporter le combat. Ces nombres décrivent les règles. Le pilote doit vérifier la difficulté ressentie et l’envie de rejouer.

## 7. Lisibilité, accès et données

### Pour la classe et le téléphone

Sur un écran de 1 200 px, présenter les trois cartes d’entrée côte à côte, avec l’essai rapide à proximité. À 360 px, les empiler et garder les deux modes accessibles. Dans Figaro, placer les PV, l’intention et la progression au-dessus de l’énoncé. Au moment de choisir une action, remplacer les cartes de réponse par les commandes en conservant le bon choix et l’explication. Sur petit écran, les actions peuvent s’empiler. Les barres de vie ne recouvrent ni le texte ni les personnages. Aucun passage forcé en paysage.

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
| `src/interactive/pools/PoolPage.tsx`, `src/interactive/components/FicheChooser.tsx`, `src/interactive/components/SetupHub.tsx` | L’accueil regroupe la banque et les fiches sous **Contenu**. Un second bouton ouvre l’impression. Recherche et filtrage par compte existent. | Mettre les trois entrées au premier plan et partager la même préparation entre classe et solo. Ajouter l’éditeur de questions et la démonstration dédiée. |
| `src/components/generator/SavedFichesPage.tsx`, `src/interactive/navigation.ts`, `src/fiches/recipe.ts`, `src/interactive/game-run.ts` | La bibliothèque peut ouvrir une fiche. Une première ouverture de type `saved` peut appeler `nextGameSeed`. Les données de reprise se fondent sur la source et la graine. | Utiliser la recette d’origine au premier chargement. Stocker la copie résolue et réserver `renewGameSource` à la demande explicite. |
| `src/interactive/GameApp.tsx`, `src/interactive/domain/convert.ts`, `plan-options.ts`, `plan.ts` | L’ouverture d’une compétition peut appeler `newPart(false)`. Les nouveaux plans plafonnent certains choix à trois. Le mode classe peut retenir deux questions par audio. | Neutraliser les renouvellements et réductions implicites du nouveau parcours. Vérifier le même contenu entre aperçu, lancement et reprise, y compris les quatre réponses de l’essai. |
| `src/access.ts`, `src/fiches/full-access.ts`, `src/fiches/recipe-domain.ts`, `src/fle/domains.ts`, `src/logistique/domains.ts` | Des règles existent par domaine, activité, compte et filière. | Partager une décision d’éligibilité fondée sur ces règles pour chaque entrée dans le jeu. Tester le refus hors périmètre. |
| `src/interactive/pools/config.ts`, `src/fle/comprehension/dossier.ts`, `src/interactive/domain/logistics.ts`, `src/interactive/domain/types.ts` | Le catalogue, les questions FLE, la logistique guidée et les corrections séparées constituent des bases distinctes. | Relier les banques manquantes, vérifier chaque famille de formats et garder la provenance des questions ajoutées. |
| `src/interactive/SessionView.tsx`, `src/interactive/domain/session.ts`, `src/interactive/domain/settings.ts` | Classe et solo existent. Le minuteur actuel est activé par défaut pour 30 secondes. | Préserver les commandes de l’enseignant, introduire les nouveaux réglages par défaut sans écraser les anciens et isoler l’essai de la persistance. |
| `src/interactive/competition/core.ts`, `src/interactive/competition/client.ts`, `api/fiches/src/competition.ts` | Le salon, les mascottes, le code, les vues participants et le calcul des scores existent. La disponibilité du service déployé reste à vérifier. | Tester les fonctionnalités disponibles avant de proposer une salle, vérifier les droits sur le contenu et ajouter le bilan pédagogique. |
| `src/interactive/duel/core.ts`, `src/interactive/duel/rules.ts`, `src/interactive/domain/mascot.ts` | Le duel actuel oppose deux camps sur le même écran. Il possède ses critiques, ses règles et trente mascottes partagées. | Réutiliser les ressources visuelles autorisées. Isoler les règles de Figaro, son tour déterministe et sa reprise. Conserver les anciens duels dans leur parcours historique. |

**Précision sur les chemins.** Les fichiers `plan-options.ts` et `plan.ts` se trouvent dans `src/interactive/domain/`. Le sélecteur de banque est décrit dans le code sous le nom de « pool ». Ce terme reste réservé au code.

**Principe technique proposé.** La copie de jeu contient les questions. La partie enregistre la progression. L’affichage lit ces deux éléments et envoie des actions au moteur. La même réponse doit produire le même verdict dans le quiz et Figaro. Le mode de jeu détermine ensuite l’effet de ce verdict. Les anciennes sauvegardes et le format des fiches restent lisibles. Une version inconnue ne doit jamais être écrasée.

### Contrats à respecter entre les composants

| Donnée | Contenu minimal | Quand la modifier |
|---|---|---|
| Copie de jeu | Identifiant de version, références autorisées, graine, ordre de questions, supports et paramètres résolus, diagnostic, corrections à part | À la validation de la préparation. Une modification crée une autre version. |
| Question | Identité stable, provenance logique, objectif, consigne, choix identifiés, type de validation, indice, explication et référence de groupe | Dans la préparation. La lettre affichée est calculée à partir de l’ordre des choix. |
| Partie | Version figée, mode, support, instant de départ, manche, question courante, tentative, phase, intention, PV, énergie et file de révision | Après chaque transition validée. Un identifiant d’action empêche une double application. |
| Bilan | Verdict par question unique, statut des questions non vues, références de révision, résultats de manche et portée collective ou individuelle | À la clôture. Une révision référence son bilan d’origine sans le modifier. |

**Frontière de confiance.** Le client participant reçoit uniquement le texte, les médias publics à ce tour et des identifiants opaques de choix. Avant correction, vérifier aussi les noms de fichiers, descriptions accessibles, réponses réseau et événements de reconnexion. Aucun corrigé, choix attendu, indice futur, URL privée réutilisable ou jeton enseignant dans les données du participant. Une salle ne réutilise pas le stockage de l’éditeur.

**Règle de reprise.** Le moteur confirme chaque action avec la version de partie attendue. Une deuxième commande portant le même identifiant retourne le résultat connu. Une commande d’un tour précédent laisse l’état intact. Enregistrer ensemble la nouvelle phase, les compteurs et la dépense d’énergie avant l’effet visuel. Restaurer la correction déjà validée après fermeture en cours d’animation. Si l’écriture échoue, garder la partie en mémoire et prévenir immédiatement.

**Fluidité à mesurer sur le pilote.** Utiliser le poste de classe et un téléphone d’entrée de gamme. Documenter le navigateur, la connexion et l’état du cache. Sur vingt essais par appareil, viser au 95ᵉ centile une première action utilisable en moins de 2 s après ouverture depuis l’application chargée, une réaction locale visible en moins de 150 ms et le passage à la question préchargée en moins de 500 ms. Mesurer séparément une ouverture à froid et l’attente des médias. Ce sont des cibles de conception.

- Séparer l’accueil, la participation à une salle et les banques d’auteur. Ouvrir une invitation ne télécharge aucune banque de création.
- Charger le thème demandé, vérifier ses médias essentiels avec une progression réelle, puis anticiper le support suivant. Éviter de charger toutes les fiches ou les trente mascottes au départ.
- Annuler les requêtes d’une recherche remplacée. Ne jamais redessiner une figure, changer une valeur ou redémarrer un audio parce que la fenêtre a changé de taille.
- Une animation de victoire peut être passée. Le texte du résultat et la suite restent utilisables sans attendre un effet sonore.

<a id="validation"></a>

## 9. Critères de réception

Ces contrôles sont à exécuter pendant le développement. Ils ne constituent pas un compte rendu de tests déjà réussis.

| Scénario à faire rejouer | Résultat attendu |
|---|---|
| Ouvrir l’accueil sur mobile et sur un tableau | Les deux modes et les trois entrées sont identifiables. L’essai est accessible en une action. Aucun compte à créer pendant l’essai. |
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

### Scénarios à ajouter à la recette de la V1

| Cas | Attendu |
|---|---|
| 1, 2, 3, 6, 7, 12 et 13 questions | Entraînement, entraînement, 3, 6, 4 + 3, 6 + 6, 5 + 4 + 4. À la fin, chaque identifiant apparaît une seule fois dans le bilan principal. |
| Deux groupes liés de 4 puis 5, puis un groupe indivisible de 7 | 4 + 5 dans le premier cas. Pour le groupe de 7, une alternative explicite sans supprimer de question. |
| Même erreur en quiz solo et en Figaro | Correction immédiate en quiz. Indice, propositions conservées et deuxième essai en Figaro. |
| EVA et PQ dans la liste, en création et via un ancien lien | Test mixte EVA conservé. Contexte C17 visible et ordre protégé pour PQ. Refus des accès directs AFP et CFC et de la théorie isolée en PQ. |
| Deux échecs puis deux bonnes réponses et la menace de 60 | Vérifier les deux fins détaillées dans le cas tactique, puis réviser les deux erreurs. |
| Réponse aidée après un vrai ou faux, puis pause | Le succès aidé rejoint la révision, sans gain d’énergie ni changement d’ordre. |
| Reconnexion après vote accepté et avant fermeture | Même place, même état du vote. Aucun double score et aucune correction prématurée. |
| Exercice modifié pendant l’impression puis copié en jeu | Comparer les questions logiques et le corrigé par identifiant. Le découpage A4 ne crée ni perte ni doublon. |
| Fiche en lecture seule et compte qui perd son accès | Retour, réouverture et lien direct ne révèlent aucun contenu devenu interdit. |
| Quiz collectif sans vote numérique | Le bilan mentionne les questions présentées et les points à revoir. Aucun taux individuel fictif. |

**Contrôle du périmètre choisi.** Tester une sélection vide, un module, deux modules, un thème complet, un changement de niveau et une mission PQ. Comparer les identifiants de chaque question entre aperçu, jeu, reprise, bilan et révision. Aucune question d’une autre branche ne doit revenir à la suite d’un changement de filtre.

**Vérifications à préparer.** Étendre les tests du moteur dans `tests/interactive/`, en particulier `game-run.test.mjs`, `pools.test.mjs`, `fiches-access.test.mjs` et `competition-core.test.mjs`. Ajouter des tests dédiés aux tours de Figaro, aux états de reprise et aux copies figées. Automatiser les parcours du premier écran au bilan, puis vérifier sur de vrais appareils la lecture à distance, les gestes, le clavier et les cartes.

Les commandes disponibles comprennent `npm test`, `npm run test:interactive:setup`, `npm run test:interactive:sources`, `npm run test:interactive:pools`, `npm run test:interactive:classroom`, `node tests/interactive/solo-browser.mjs`, `npm run test:interactive:competition-worker`, `npm run test:interactive:accessibility` et `npm run test:interactive:a4`. Les scénarios qui supposent un nouveau tirage automatique devront distinguer les anciennes séances des copies de la refonte.

## 10. Ordre de livraison et décision de mise en service

Le [tableau de suivi](suivi.md) fait foi pour les dépendances, les preuves et les états. Chaque lot comporte une démonstration reproductible, les tests exécutés, les limites connues et le commit. Les changements de l’application commenceront après cette étape documentaire.

| Étape | Lots | Démonstration qui autorise la suite |
|---|---|---|
| Conception et essai | 00 | Un enseignant retrouve sa fiche. Une personne seule peut comprendre le premier tour sur téléphone. |
| Droits et fidélité de la copie | 01–02 | La fiche réelle des salutations et un calcul personnalisé survivent à tous les changements de mode. Les refus sont explicites. |
| Premier parcours de bout en bout | 03–04 | Choisir un thème ou un module, préparer la série, écrire une question, lancer le quiz individuel ou projeté, corriger et retrouver la fiche intacte. |
| Figaro | 05–06 | Partie solo puis collective, coupure, révision, plusieurs manches et bilan sans perte. Premier pilote encadré. |
| Extension et salles | 07–11 | Vérification par niveau et filière, test réel à deux appareils, puis charge jusqu’à la limite autorisée. |
| Ouverture progressive | 12 | Pilote concluant, procédure de retour vérifiée, activation des deux boutons du générateur. |
| Extensions facultatives | 13 | Lien solo révocable et vote Figaro à distance après validation spécifique. |

### Protocole d’essai avant ouverture

1. **Préparation.** Donner à cinq enseignants découvrant l’interface la consigne « Lancez au tableau le quiz de votre fiche des salutations ». Observer sans aider. Au moins quatre sur cinq doivent réussir en moins d’une minute. Relever le premier bouton choisi, les retours et les hésitations.
2. **Autonomie.** Sur téléphone, demander à cinq apprenants de lancer l’essai, d’utiliser un indice, de trouver l’explication et de rejouer une question. Viser quatre parcours autonomes sur cinq. Demander « Que fera le dragon ? » et « Que peux-tu faire avec deux énergies ? ». Revoir les mots et l’affichage en cas de confusion.
3. **Classe sans appareil élève.** Faire voter avec les cartes A–F, provoquer une égalité, puis marquer une question à revoir. Vérifier depuis le fond de la salle la lisibilité des mots, nombres, formes et figures.
4. **Transfert.** Après la correction, proposer une situation proche avec de nouvelles données. Relever les erreurs persistantes et les réponses qui deviennent autonomes. Recueillir aussi le ressenti sur la grosse attaque et les manches courtes. Évaluer séparément la compréhension, la facilité d’usage et le résultat du jeu.
5. **Incident.** Couper le réseau pendant une écoute puis reprendre une partie. Vérifier le message réel, le repli au tableau et la conservation de chaque vote déjà confirmé.

### Conditions de blocage et de retour

Suspendre l’ouverture en cas d’accès indu, de fuite de solution, de fiche modifiée, de changement de tirage non demandé, de question perdue, de score dupliqué ou de commande essentielle inaccessible. Documenter le scénario et ajouter un test avant toute reprise. Déployer d’abord aux comptes pilotes. La désactivation de la nouvelle entrée doit conserver les fiches, les historiques et les versions de parties. Revenir au parcours précédent pour les séances compatibles avec les droits en vigueur.
