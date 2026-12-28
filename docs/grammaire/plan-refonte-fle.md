# Plan de refonte des domaines FLE

**Consignes FLE** — Dans toutes les fiches et tous les exercices, adressez-vous aux élèves avec « vous ». Employez l’impératif pluriel (« Choisissez », « Écrivez », « Entourez »). Gardez le registre naturel des dialogues, des transcriptions et des phrases à étudier. Le titre du type d’exercice reste court et la consigne complète figure sur la fiche.

[Mises en situation · Cahier des charges](cahier-des-charges-mises-en-situation.md) · [Fiche de conception](modele-mise-en-situation.md)

[Plan de refonte des exercices de grammaire A1, A2 et B1](plan-refonte-exercices-grammaire-fle.md)

[Liste des tâches restantes et avancement par leçon](taches-refonte-fle.md)

[Catalogue des 67 formats A1 avec consignes et exemples corrigés](catalogue-exercices-a1.md) · [Exercices disponibles par sous-thème](exercices-a1-par-sous-theme.md)

[Progression et révision du vocabulaire A1](vocabulaire-a1.md)

[Parcours de grammaire FLE A1 et plan des 81 sous-thèmes](exercices-fle-a1.md)

[Les 67 formats A2 avec exemples corrigés](catalogue-exercices-a2.md) · [Les 55 sous-thèmes et leurs corrigés](exercices-a2-par-sous-theme.md)

[Progression de vocabulaire A2](vocabulaire-a2.md) · [Plan de grammaire A2](exercices-fle-a2.md)

[Banque de compréhension orale A1 et A2, transcriptions et enregistrement](transcriptions-co.md)

## Ordre actuel du générateur

Les 24 leçons [A1](#fle-a1--24-thèmes) et les 24 leçons [A2](#fle-a2--24-thèmes) suivent l’ordre du menu. Les clés des banques restent stables. Pour retrouver une leçon, utiliser son titre et son numéro dans le [suivi](taches-refonte-fle.md) ou le [sommaire interactif](programme-fle-guides.pdf).

## Générer les fiches par sous-thème

**Référence pour chaque nouvelle leçon** — [Procédure de refonte, progression, médias et contrôles avant publication](dossiers-fle.md).

Dans le générateur, choisir le sous-thème puis **Générer**. Pour **A1.1**, les dossiers **L’identité**, **Les nationalités** et **Les métiers** ont chacun leur propre guide, leurs mots, leurs exercices et leur bilan. La carte illustrée de la Suisse et de ses cinq voisins appartient aux nationalités. En **A1.2**, choisir la famille, la situation familiale ou la famille élargie. Les portraits sont en **A1.3**, les dates, les saisons et l’heure en **A1.4**, les invitations et le buffet en **A1.5**. Les vêtements et les accessoires sont en **A1.12**. Les activités Santé sur le corps et le visage sont en **A1.15**.

Le dossier commence par le guide pédagogique. Il enchaîne le lexique modifiable, les exercices de vocabulaire, la théorie ou les expressions à retenir, les exercices de grammaire puis les quatre compétences. Il se termine par une synthèse et une autoévaluation. **Niveau de l’écrit** règle ensemble la compréhension et la production écrites. **Modifier les mots à apprendre** donne accès à la banque et à la galerie. Une nouvelle génération conserve les modifications apportées au dossier en cours.

**A1.11** — Les outils du bureau, les collègues et la découverte de l’entreprise ont chacun un dossier et un dialogue de douze répliques.

**A1.12 à A1.24** — [Les dossiers par sous-thème](dossiers-fle.md) sont accessibles dans le menu Vocabulaire. Choisir une situation, par exemple **Essayer un vêtement** ou **Choisir un cadeau**, puis ouvrir les cartes, la fiche ou les exercices. **Générer** reprend la situation choisie dans les quatre compétences. Les scènes illustrées des écoutes et les cartes de vocabulaire sont au format WebP.

## Utiliser les activités individuelles

Cette révision prolonge les six documents du commit `c2d82983f`. Elle couvre **24 leçons A1**, **24 leçons A2** et [15 leçons B1](programme-b1.md). Les deux sommaires fournis comptent 4 et 5 pages. Les plages 11–16, 17–22 et suivantes désignent les pages annoncées du livre. Seuls les sommaires ont été fournis pour le programme. Les dialogues, exemples, distracteurs et fiches de classe sont des créations pédagogiques.

Dans le champ **Domaine**, choisir **FLE A1**, **FLE A2** ou **FLE B1**. En A1 et A2, choisir la leçon dans **Thème** puis la **Partie**. La première partie est Vocabulaire, suivie de Grammaire puis Communication. Une leçon peut contenir plusieurs notions grammaticales. Chaque notion dispose d’une théorie, de choix en images et en texte, de phrases à écrire et d’un entraînement dans le générateur. Les 16 séries créées pour les notions sans banque adaptée apportent 800 QCM avec explication, en complément des 90 banques retenues. La validation en classe est à faire.

Le bouton **Guide et dossier de la leçon** ouvre le parcours imprimable. Pour créer une fiche, choisir directement le niveau FLE. Les anciennes fiches de Grammaire conservent leurs identifiants. Les exercices du programme suisse de 5H à 9H sont accessibles dans **Soutien FR**, sous les trois thèmes HarmoS.

Le guide présente le but de l’action et le message à lire à voix haute. Choisir une partie, parcourir les fiches avec les flèches ou imprimer directement la fiche, son corrigé ou le dossier élève. L’impression « dossier élève » de cette bibliothèque exclut le guide, le script d’écoute et les corrigés. Le bouton « Générer » du générateur suit le parcours par sous-thème décrit plus haut. On peut faire travailler isolément une des quatre compétences. Les enregistrements proposés dans la banque ont leurs propres questions. Le script du guide permet aussi à l’enseignant de lire le message à voix haute.

### Passer d’une leçon à une activité du générateur

- **Vocabulaire** ouvre les quinze cartes modifiables du sous-thème. Le QR du titre lit la sélection dans l’ordre de la fiche. Le bouton des paramètres télécharge le même MP3. Voir les [règles de composition](#écoutes-groupées-des-dossiers-a1-et-a2).
- **Grammaire → Entraînement** propose des séries [rattachées aux notions](../../src/grammaire/theory/fle/entrainements.json). Les [compléments](../../src/fle/grammar-paths.json) s’ouvrent dans la partie et la leçon concernées. Pour travailler les pronoms, choisir par exemple **FLE A1 → 1. Faire connaissance → Grammaire → Pronoms sujet → Remplacer le sujet par un pronom**.
- **Communication → Supports de la leçon** ouvre les [sélections par leçon](../../src/grammaire/theory/fle/supports.json). La sélection varie selon la leçon et la compétence. Les situations proches servent au réemploi. Par exemple, en A1.20, les documents de voyage et les bagages prolongent le travail sur l’aéroport. Les écoutes ne remplacent pas mot pour mot les dialogues du guide.
- **Tous les thèmes du niveau** donne accès à la recherche dans la compétence choisie. Les supports A0–A1 se trouvent en A1. Les supports A1–A2 se trouvent aux deux niveaux. Le choix d’une écoute permet aussi le format vrai ou faux lorsque des affirmations sont disponibles. **FLE B1** donne accès aux 42 écoutes, 200 lectures, 480 productions orales et 800 productions écrites du niveau, réparties entre les 15 leçons.
- **Utiliser dans la fiche** remplace l’activité sélectionnée. Écouter, lire l’aperçu ou fermer le cours laisse la fiche intacte. Le réglage du nombre de questions, les sauts de page et l’édition se font dans le générateur. Les dossiers PDF n’incluent pas ces prolongements.

Les contrôles automatiques vérifient les clés des supports, les niveaux, les compétences, l’existence des médias et la sélection dans le générateur. Il reste à écouter les enregistrements avec leur corrigé et à valider en classe la difficulté de chaque prolongement.

- [Classeur modifiable et suivi des leçons](programme-fle-modifiable.xlsx) · [Guides détaillés](programme-fle-guides.pdf) · [Situations courtes](fiches-fle-eleves.pdf)
- [Tri des exercices de Grammaire](bilan-exercices-fle.csv) · [Apports des trois autres domaines](rattachements-fle.csv)
- [Données des cours](../../src/grammaire/theory/fle/cours.json) · [Théories et exercices A1](../../src/grammaire/theory/fle/a1.json) · [Théories et exercices A2](../../src/grammaire/theory/fle/a2.json)

Le générateur affiche la première leçon sous le titre **1. Faire connaissance**. Elle correspond à « Enchanté ! » dans le sommaire d’origine. Le code `a1-l01` conserve le lien avec les ressources déjà enregistrées.

### Dossiers prêts à imprimer

Les signets des PDF permettent de choisir directement une leçon. Chaque dossier élève commence par le vocabulaire. Il alterne ensuite théorie et exercices, avant la mise en situation. Les guides enseignants regroupent les messages à lire et les corrigés dans le même ordre.

| Niveau | Fiches élèves | Guides et corrigés |
|---|---|---|
| A1 | [24 leçons · 282 pages](cours-fle/eleve-a1.pdf) | [236 pages](cours-fle/enseignant-a1.pdf) |
| A2 | [24 leçons · 228 pages](cours-fle/eleve-a2.pdf) | [186 pages](cours-fle/enseignant-a2.pdf) |

[Les 55 fiches de théorie · 110 pages](cours-fle/theorie.pdf) permettent de revoir une notion sans activité. Pour la première séance, imprimer le [parcours élève de 75 minutes](cours-fle/faire-connaissance-eleve.pdf) et le [guide avec corrigé](cours-fle/faire-connaissance-enseignant.pdf). Les prolongements de la leçon 1 occupent les pages 1 à 33 du dossier élève et 1 à 35 du dossier enseignant, parcours inclus.

### Enseigner une notion sur deux pages

Dans **FLE A1** ou **FLE A2**, choisir la leçon, puis **Grammaire → Théorie**. Le générateur crée les deux pages ensemble. Le même contenu est accessible par **Guide et dossier de la leçon**. Les 31 notions A1 et les 24 notions A2 utilisent les cadres des fiches de maths. La démarche reprend les exemples résolus de Logistique en mode FALC.

1. **Objectif et Mots** annoncent une action concrète et expliquent deux mots utiles.
2. **Je découvre** montre une scène et un échange. Lire les répliques à deux. Faire montrer dans l’image ce que les personnes disent.
3. **Je comprends** décompose la phrase en trois décisions. Chaque numéro est aligné sur la première ligne. Le texte souligné en bleu signale un indice. Le mot étudié apparaît en gras dans la couleur du thème. Ces deux signes restent distincts sur une copie en noir et blanc.
4. **Je forme** donne les formes utiles avec des exemples. Les conjugaisons présentent le sujet, le verbe et une phrase complète. Pour les autres notions, les colonnes relient la situation à la formulation.
5. **J’utilise** présente deux ou trois exemples illustrés. Montrer la personne qui exerce un métier ou accomplit un geste. Pour un lieu, vérifier la présence des repères nécessaires à la taille imprimée.
6. **Je vérifie** montre un cas résolu et explique pourquoi la forme convient. **Attention !** cible une difficulté. **Je retiens** conclut avec la règle ou un modèle court.

Dans **Guide et dossier de la leçon**, choisir **Grammaire**, puis **Présenter pas à pas**. Utiliser les flèches pour faire apparaître les trois décisions, le tableau et les questions illustrées. Laisser le groupe répondre, puis révéler les réponses et leur explication. **Voir la fiche entière** rétablit les deux pages. L’impression inclut toujours le contenu complet.

| Notion | Repère à montrer | Pages du recueil de théorie |
|---|---|---|
| A1 · 1 · Être | Sara coud un vêtement. Karim attend sur le quai entre le train et la gare. Sara sourit. | 1–2 |
| A1 · 1 · Avoir | Faire montrer le stylo de Karim, puis compter les badges de Sara et de Karim. | 3–4 |
| A1 · 2 · Les possessifs | Noé présente sa famille. Faire dire « mon grand-père » puis « ma grand-mère ». | 5–6 |
| A1 · 3 · Les adjectifs du portrait | Je décris la taille et le visage. | 7–8 |
| A1 · 4 · Dire la date | Je lis une date sur un calendrier. | 9–10 |
| A1 · 4 · Lire l’heure sur un cadran | Je lis les heures et les minutes. | 11–12 |
| A1 · 5 · Les verbes en -er | Un voisin apporte du pain. Deux voisines apportent un gâteau. Jouer les deux réponses avec « je » puis « nous ». | 13–14 |
| A1 · 5 · La négation | Repérer la main levée de Lina. Demander pourquoi elle refuse le repas du soir. | 15–16 |
| A1 · 6 · Les articles | Repérer un ascenseur, puis dire où se trouve l’ascenseur. Refaire le dialogue avec la cuisine et le balcon. | 17–18 |
| A1 · 7 · Venir | Repérer les clés et les outils du serrurier. Demander quand il vient et comment on peut venir. | 19–20 |
| A1 · 7 · Pouvoir | Lina est devant une porte fermée. Jouer la demande d’aide, puis répondre en nommant l’action. | 21–22 |
| A1 · 7 · Prendre | Comparer « prendre rendez-vous », « prendre une clé » et « prendre un stylo ». Montrer ce qui change le sens. | 23–24 |
| A1 · 8 · L’impératif | Faire donner trois consignes à partir du vélo, de l’ascenseur et de la poubelle. | 25–26 |
| A1 · 9 · Poser une question | Demander où se trouve le secrétariat. Montrer l’heure et le livre pour faire choisir « quand » ou « quoi ». | 27–28 |
| A1 · 10 · Les verbes pronominaux | Décrire le matin de Lina avec « elle se… ». Faire raconter son propre matin avec « je me… ». | 29–30 |
| A1 · 11 · Les adjectifs au féminin | Comparer deux personnes qui rangent des dossiers. À l’écrit, montrer le « e » de « organisée ». | 31–32 |
| A1 · 12 · La demande polie | Jouer la scène du magasin avec la veste. Reprendre « je voudrais » avec la robe et le pantalon. | 33–34 |
| A1 · 13 · Du, de la, de l’ | Montrer le riz et la salade. Jouer la commande à la cantine. Ajouter une boisson pour faire dire « de l’eau ». | 35–36 |
| A1 · 13 · Pas de, pas d’ | Comparer les gestes de Karim quand il accepte puis refuse la soupe. Transformer « je prends de la soupe » en « je ne prends pas de soupe ». | 37–38 |
| A1 · 14 · Les quantités | Faire compter les parts de tarte. Jouer la commande en changeant la quantité. Lire le poids du pain sur la balance. | 39–40 |
| A1 · 15 · Un bras, deux bras | Je nomme les parties du corps. | 41–42 |
| A1 · 16 · La douleur | Montrer le genou, l’oreille et la main. Jouer une consultation et demander à l’autre personne de montrer où elle a mal. | 43–44 |
| A1 · 17 · Il faut et devoir | Faire distinguer le ticket bleu, l’ordonnance et la carte d’identité. À deux, dire ce qu’il faut apporter puis ce que je dois montrer. | 45–46 |
| A1 · 18 · Aller | Repérer le numéro du bus. Choisir une destination et répondre à « Tu vas où ? ». Faire parler deux voyageurs avec « nous ». | 47–48 |
| A1 · 19 · Quel, quelle, quels, quelles | Nommer le train, la voiture et l’autocar. Poser une question pour chaque véhicule. Passer ensuite au pluriel avec « les places ». | 49–50 |
| A1 · 20 · Les pays | Nommer les trois pays à partir des drapeaux. Jouer le départ au guichet avec « en Italie », « au Canada » puis « en Suisse ». | 51–52 |
| A1 · 21 · Situer un objet | Situer la porte par rapport à l’ascenseur. Faire placer un sac devant une porte puis à côté d’une chaise. | 53–54 |
| A1 · 22 · Quel temps fait-il ? | Je dis le temps qu’il fait. | 55–56 |
| A1 · 23 · Le verbe faire | Nommer le sport de chaque personne. Poser la même question à une personne puis à un groupe. Écouter la différence entre « je fais » et « ils font ». | 57–58 |
| A1 · 23 · Les sports | Choisir une activité selon la météo. Répondre avec « du vélo », « de la gym » ou « de la natation ». | 59–60 |
| A1 · 24 · Ce, cet, cette, ces | Montrer le spectacle, la chanteuse et les billets. Demander deux places au guichet. Faire désigner les deux billets avec « ces ». | 61–62 |
| A2 · 7 · Y | Je vais à la médiathèque → J’y vais. | 75–76 |
| A2 · 11 · Les repères de temps | À midi, situer 11 h 55 et 12 h 20 sur la ligne du temps. | 83–84 |
| A2 · 18 · Comparer | Lire les durées de deux trajets. Inverser leur ordre. Comparer deux durées identiques. | 97–98 |

### Suivi des illustrations de théorie

Les **24 leçons A1** couvrent 31 notions sur 62 pages. Chaque notion présente une situation dans « Je découvre » puis deux ou trois exemples dans « J’utilise ». Les 26 notions initiales comptent 79 illustrations individuelles sur fond transparent. Les cinq nouvelles notions réutilisent 15 images distinctes de la banque, pour un total de 94 illustrations en A1. Les répliques restent dans la fiche. Pour faire parler le groupe, masquer les réponses lors de la présentation et demander quel détail de l’image aide à choisir les mots.

Le [registre des illustrations](illustrations-fle.json) conserve une empreinte SHA-256 par PNG original. Pour chaque réemploi, le registre indique le chemin du WebP de la banque et son empreinte SHA-256. Le nom du fichier commence par l’identifiant de la notion. Le suffixe `-decouverte` correspond à **Je découvre** et `-usage-1`, `-usage-2` ou `-usage-3` indique l’ordre des exemples de **J’utilise**. Le [contenu des fiches A1](../../src/grammaire/theory/fle/a1.json) associe chaque WebP à sa description et à la phrase étudiée.

Les [24 leçons A2](../../src/grammaire/theory/fle/a2.json) couvrent 24 notions sur 48 pages, de la page 63 à la page 110 du recueil. Chaque leçon comporte une scène de découverte et deux exemples. Les **72 illustrations** suivent la [règle de génération individuelle](cahier-des-charges-theorie-falc.md#4-illustrations-utiles-et-personnages-variés). Une scène montre l’action complète, même quand il y a plusieurs objets.

Pour vérifier la compréhension, cacher la réponse et inviter le groupe à décrire ce qu’il voit. Dans la leçon 2, le bus s’éloigne de l’arrêt. Que vient-il de faire ? Dans la leçon 10, Sara tend deux livres à un bénévole. Que veut-elle donner ? Dans la leçon 15, quelle heure indique la carte de rendez-vous de Sara ?

La validation en classe avec des lecteurs débutants reste à faire.

## Cahier des charges des audios et dialogues FLE

Ces exigences concernent tous les niveaux FLE, les messages de compréhension orale, les dialogues modèles et les échanges proposés dans les fiches. Elles s’appliquent aux nouvelles productions et à la révision des anciennes banques.

### Des scènes de la vie en Suisse

- Situer en priorité les échanges en Valais. Varier les lieux et les interlocuteurs selon le thème. À Sion, une nouvelle élève épelle son nom au secrétariat. À Martigny, deux voisins conviennent d’un rendez-vous à la gare. À Monthey, une cliente précise sa commande à la boulangerie. À Sierre, un apprenti présente son équipe.
- Pour élargir les situations, choisir d’autres villes suisses connues, par exemple Lausanne, Genève, Fribourg, Berne ou Zurich. Faire vivre le lieu par une action utile. Éviter de plaquer un nom de ville sur chaque phrase.
- Employer les usages locaux quand ils sont pertinents, notamment les francs et centimes, le car postal, les CFF, « septante » et « nonante ». En Valais, privilégier « huitante ». Vérifier les trajets et les indications géographiques. Ne pas présenter un horaire fictif comme un horaire officiel.
- Dans chaque thème, changer le but, la relation et le déroulement de l’échange. Pour « Faire connaissance », alterner une première rencontre entre élèves, la correction d’un badge et la présentation d’un proche. Changer uniquement les prénoms ou les chiffres ne constitue pas un nouveau dialogue.

### De vrais dialogues du quotidien dans l’esprit de fide

Chaque dialogue modèle met les personnes en situation d’agir en Suisse. En A1, prévoir **10 à 16 répliques par dialogue modèle**. Une réplique correspond à un tour de parole, même si la personne prononce plusieurs phrases. Alterner les deux rôles et présenter chaque réplique sur une ligne distincte dans le corrigé. En A2 et B1, prolonger l’échange si la tâche le demande. Cette longueur est un repère pédagogique interne. Les échanges courts des QCM restent utiles pour préparer le jeu de rôle.

Partir d’un besoin concret, laisser l’autre personne réagir, puis aboutir à une décision ou à une action vérifiable. Varier les imprévus et les stratégies de communication. On peut faire répéter un nom à la pharmacie, corriger un malentendu au téléphone ou convenir d’un lieu précis à la gare. Garder des phrases courtes en A1, des marques d’écoute et des tournures orales comme « Ah, d’accord », « Pardon, quel étage ? » ou « Ça te va ? ». Adapter le tutoiement et le vouvoiement à la relation.

Chaque rôle apporte une information utile. L’élève peut ensuite rejouer la scène avec une contrainte différente. Vérifier ensemble les cartes de rôle, le script, la durée de l’audio et la place du dialogue dans le corrigé imprimé avant de valider la fiche.

### Connexion à ElevenLabs

Le SDK officiel est installé par `npm ci`. Dans les secrets de l’environnement cloud, associer `ELEVENLABS_API_KEY` au seul domaine `api.elevenlabs.io`. Garder cette clé hors du dépôt, des variables publiques `VITE_*` et des fiches. Avec Node 24.5 ou plus récent, lancer `npm run elevenlabs:check` pour vérifier la connexion. La commande demande uniquement la liste des modèles par `GET /v1/models`. Le droit de lecture des modèles suffit pour ce contrôle. Aucun texte à prononcer n’est transmis.

### Voix de référence pour les mots de vocabulaire

Employer **une seule voix féminine adulte francophone** pour tous les mots, avec une diction claire et naturelle. Conserver la même voix pour les niveaux A1 et A2, y compris pour les mots masculins. Lire le mot avec son article quand il apparaît sur la carte. Pour les doublets homophones comme « marié / mariée », prononcer le mot une seule fois. Les dialogues et les écoutes TCF sont hors de ce lot.

Le [script de vocabulaire](../../scripts/elevenlabs-vocabulaire.mjs) utilise exclusivement Caroline – Top France avec le modèle ElevenLabs V4 en français, y compris pour la première prise. Avant la première prise, vérifier les modèles, les voix et le solde de crédits. La clé doit permettre la lecture des modèles et des voix ainsi que la synthèse vocale. Après la première prise, [l’index](../../src/fle/vocabulaire/voix.json) conserve les identifiants exacts de la voix et du modèle. S’ils deviennent indisponibles, le lot s’arrête. Conserver les pistes existantes pendant la transition.

Sur les cartes A1 et A2, écrire **un** ou **une** pour un nom que l’on peut compter, et **des** au pluriel. Garder l’article usuel des pays et des matières. Ne pas ajouter d’article aux verbes ou aux adjectifs. Utiliser le même libellé dans le sélecteur, les exercices de vocabulaire, le corrigé et la demande de synthèse. Conserver la forme adaptée au contexte dans les phrases complètes.

Ralentir la prise originale **une seule fois** dans le MP3, avec le filtre Rubber Band de FFmpeg à 70 % de la vitesse initiale. Garder la hauteur de la voix, ajouter 180 ms avant le mot et 320 ms après. La lecture à vitesse normale du fichier exporté suffit. Le genre ID3 et le filtre du catalogue **v4 Caroline lent** identifient les prises de Caroline enregistrées avec ce réglage. Le tag **Lent** désigne les copies provisoires de la banque, qui peuvent prononcer le nom seul. Le registre conserve les prises antérieures dans `archives`. Les originaux partagés restent utilisables dans les autres domaines.

La voix retenue est **Caroline – Top France** (`kwhMCf63M8O3rCfnQ3oQ`), en français standard. Une prise par libellé suffit pour toutes ses occurrences. Rechercher « Caroline » dans le catalogue pour écouter les prises déjà remplacées. Dans **Catalogue des audios**, choisir le type **v4** ou cliquer sur le bouton **v4** d’une piste pour retrouver les nouvelles prises. On peut ensuite filtrer par niveau. Le filtre **À remplacer** isole les prises provisoires réellement utilisées. Les fichiers Jessica conservent **V4 Jessica** et le champ ID3 `status`. Lorsqu’une nouvelle prise de Caroline est disponible pour le libellé exact, la fiche la sélectionne automatiquement. Le catalogue classe alors l’ancienne prise sous **Ancienne piste**.

1. Recenser tous les mots des banques A1 et A2, y compris les cartes optionnelles, avec `npm run elevenlabs:vocabulaire -- --all`. Pour une leçon, utiliser par exemple `--lesson a2-l01`. Ajouter `--list` pour obtenir en JSON les libellés à enregistrer, le texte à prononcer et toutes les fiches qui réutilisent ces mots.
2. Pour remplacer les anciennes pistes, garder le mode par défaut. L’option `--missing` limite le lot aux cartes sans fichier audio accessible. Après vérification du coût, ajouter `--generate` à la commande de la leçon. Les libellés communs sont enregistrés une seule fois. La reprise vérifie le texte, la voix, le modèle `eleven_v4`, le tag `v4`, la vitesse de 0,7 et l’empreinte SHA256 de la piste. Un ancien MP3 sans tag reste à enregistrer.
3. Le script vérifie le décodage, la durée et les métadonnées avec FFmpeg et FFprobe. Il inscrit la version dans les métadonnées ID3 du MP3, le suffixe `-v4.mp3` et le registre. La prise d’origine est conservée. Les identifiants de génération et les crédits de la prise retenue figurent dans le registre quand ils sont disponibles.
4. Écouter chaque nouvelle piste et vérifier l’article, la clarté, l’accent, le volume et la correspondance entre le mot et le fichier archivé. Dans une copie complète, lancer `npm run audio:index`. Dans une copie partielle, conserver les notices des fichiers absents. Contrôler les liens avec `node --test scripts/test-elevenlabs-vocabulaire.mjs` et les fiches avec `node tests/grammar/fle-parcours-a1.mjs` et `node tests/grammar/fle-parcours-a2.mjs`. Publier ensemble les MP3 du thème, l’index et le catalogue mis à jour.

### Écoutes groupées des dossiers A1 et A2

- Dans [les banques](../../src/fle/dossier/banques.json), attribuer chaque mot à un seul sous-thème par niveau, même parmi les options. Vérifier le nom sans article, sans tenir compte des accents et de la casse. Un mot peut être repris au niveau suivant. Les quinze premières entrées forment la sélection initiale. Prévoir une illustration WebP, une définition, deux exemples avec une lacune et une piste pour chaque ajout.
- Attribuer un code court unique et permanent à chaque carte du sous-thème. Garder les codes existants après tout déplacement, sans les réattribuer. Le QR de la première page contient la liste ordonnée de ces codes. Changer l’illustration conserve la prononciation. Un mot libre sans piste dans la banque est signalé dans les paramètres et omis du MP3.
- Le montage de vocabulaire annonce « Vocabulaire », le sous-thème puis chaque mot sélectionné. Laisser deux secondes entre les mots. Les paramètres permettent une préécoute individuelle et le téléchargement d’un seul fichier. Sur papier, ne mettre qu’un QR dans le titre du lexique.
- Pour chaque document de compréhension orale, conserver le fichier source, la transcription et l’identifiant de la banque. Dans [les titres](../../src/fle/dossier/titres-ecoutes.json), associer au chemin un code permanent et un titre court tiré de la situation. Éviter les numéros de piste et les titres qui donnent la réponse.
- En A1 et A2, les [quatre annonces communes](../../src/fle/vocabulaire/annonces.json) utilisent Caroline française V4. Les MP3 sont déjà ralentis à 70 %. Garder la vitesse de lecture normale dans le lecteur et dans le téléchargement.
- Le montage commence par « Compréhension orale », le titre s’il est enregistré, puis « Lisez les questions. Écoutez le document, puis répondez. » Il enchaîne « Écoute numéro un », sonnerie TCF, document, « Écoute numéro deux », sonnerie TCF, même document. Séparer les blocs par deux secondes de silence. Conserver les documents et la sonnerie d’origine. Un titre sans enregistrement reste affiché.
- Les [annonces](../../src/fle/vocabulaire/annonces.ts) ont un registre distinct de celui des mots. Vérifier le coût avec `npm run elevenlabs:vocabulaire -- --co` pour les quatre blocs communs, `--titres-co` pour les titres des documents ou `--titres-vocabulaire` pour les annonces de vocabulaire. Un seul lot par commande. `--list` détaille les prises manquantes. Une fois le budget validé, `--generate` produit uniquement les prises restantes. En cas de solde inclus insuffisant, le lot d’annonces s’arrête avant la synthèse.
- Régénérer le catalogue avec `npm run audio:index`. Lancer `node --test scripts/test-fle-audios.cjs scripts/test-elevenlabs-vocabulaire.mjs scripts/test-fle-selection.cjs`, puis les contrôles de parcours A1 et A2. Sur la fiche, vérifier le clic, la pause, le téléchargement, la lecture du QR sur téléphone et le lien PDF. Le lien contient la sélection, jamais un jeton, un chemin de fichier arbitraire ou le texte saisi par l’enseignant.

### Interprétation et génération avec ElevenLabs V4

- Générer les pistes avec **ElevenLabs V4**. Choisir une voix francophone distincte par rôle et conserver la même voix pour un personnage récurrent. Alterner les duos, âges, timbres et accents au fil des fiches. Privilégier les voix romandes disponibles et intelligibles, sans accent forcé.
- Donner à chaque réplique une intention précise. Une invitation laisse entendre un sourire, une demande de précision marque une hésitation, une confirmation rassure. Utiliser les indications expressives de V4 avec mesure. Aucune indication technique ni aucun nom de rôle ne doit être lu.
- Enregistrer chaque réplique entière. Conserver les liaisons, les respirations, l’accentuation des groupes de mots et les variations de rythme. En A1, choisir un débit posé et des phrases courtes. Aux niveaux suivants, rapprocher progressivement le rythme d’une conversation spontanée.
- Estimer les crédits avant le lot, réutiliser les prises validées et suivre la consommation réelle. Reprendre à la première réplique manquante après une interruption.

### Contrôle avant publication

Écouter le dialogue assemblé sans regarder le texte. Vérifier que les rôles se distinguent, que les pauses paraissent naturelles et que le volume reste régulier. Réécouter avec le script pour contrôler les noms de lieux, les lettres épelées, les âges, les prix et les heures. Vérifier que les réponses attendues figurent dans la bonne piste.

Associer chaque piste à sa situation. Après un changement de fiche ou un tirage aléatoire, contrôler la concordance entre l’audio, les questions et le corrigé. Distinguer le message à comprendre du dialogue modèle pour éviter de dévoiler les réponses. Identifier la lecture de secours par l’appareil séparément des enregistrements V4.

## Progression des exercices

| Ordre | Support et action | Ce que l’enseignant vérifie |
|---|---|---|
| 1 · Besoin | Montrer le document ou jouer la situation. Définir une réussite observable. | La personne sait ce qu’elle veut obtenir et auprès de qui. |
| 2 · Vocabulaire | Montrer trois images et leurs mots. Cacher les mots, puis choisir entre les trois images. | Identifier l’objet sans devoir écrire une phrase. |
| 3 · Théorie | Une notion sur deux pages. Observer la scène, comprendre la construction, la retrouver dans le tableau, puis la réutiliser. | L’élève peut montrer l’indice, formuler sa réponse puis expliquer son choix avec « Je vérifie ». |
| 4 · QCM images | Comprendre la phrase en contexte. Choisir l’illustration de l’objet ou de l’action. | Vérifier le sens global. Ce choix seul ne prouve pas la maîtrise de la conjugaison. |
| 5 · QCM texte | Trois phrases par notion. Choisir entre trois formes. | Une seule réponse convient, sans ambiguïté de personne, de temps ou d’accord. |
| 6 · Écrire en situation | Compléter deux nouvelles phrases, transformer une phrase dans une situation concrète puis écrire sa propre réponse. | Le corrigé souligne le point de langue. Le dernier modèle est un exemple. Accepter toute réponse naturelle qui remplit la tâche. |
| 7 · Dialogue | Choisir la réplique pertinente, puis jouer la scène à deux. | Chaque distracteur peut être correct dans une autre situation. Le contexte rend le choix unique. |
| 8 · Communication | Compréhension orale, compréhension écrite, production orale et production écrite. | Distinguer les informations imposées, les réponses possibles et le résultat attendu. Relire le modèle seulement après l’essai. |

Les formats reprennent [les conventions du TCF](../../src/tcf/catalog.ts) pour les choix texte, les choix en images et les lignes de réponse. Le choix de répliques complète la progression. Mélanger les choix change leur place sur la fiche et sur le corrigé ensemble. La fiche ouverte ne doit pas remplacer les questions par celles d’un autre niveau. Une leçon peut contenir plusieurs notions. La leçon A1.7 enchaîne venir, pouvoir et prendre, puis réunit les trois dans le même échange.

**Comment utiliser les 55 ateliers**

Les banques enrichies proposent 50 phrases par notion. Dans ces dossiers, le QCM en sélectionne trois et l’atelier en propose deux autres. En A2, ces cinq phrases utilisent cinq constructions et cinq éléments de contexte différents. Les 2 500 phrases comprennent des variations de vocabulaire et de sujet. Il y a une [situation d’écriture par notion](../../src/fle/ateliers.ts). Renouveler les phrases garde cette situation pour permettre un second essai.

1. **Repérer**. Faire lire les deux phrases. Laisser l’élève repérer le sujet, le lieu ou l’indice de temps avant de lire l’aide.
2. **Transformer**. Jouer la situation à l’oral. En A1.7, la clé ne tourne plus. L’élève transforme « Tu peux ouvrir la porte ? » en une demande avec « vous ».
3. **Agir**. L’élève demande une autre aide à son voisin. Accepter « Vous pouvez appeler le serrurier ? » ou toute autre demande pertinente avec *pouvoir*.
4. **Vérifier**. Lire le modèle après la production. Demander à l’élève de montrer le mot qu’il a changé. Rejouer la scène avec un autre interlocuteur. En A2.22, changer la cause du retard et faire choisir entre « parce que » et « à cause de ».

Une réponse est réussie si elle correspond à la situation et utilise la forme travaillée. Si l’action est comprise mais la forme reste difficile, proposer une série ciblée puis reprendre la demande à l’oral. Laisser inventer les renseignements personnels.

**Adapter le niveau** — En A1, laisser d’abord montrer une image, isoler une donnée et proposer un modèle oral. En A2, demander une précision, confronter une annonce à un changement, comparer deux possibilités ou justifier une décision. Pour un démarrage direct en A2, reprendre les mots utiles avant la règle. Le niveau oral et la vitesse de lecture s’observent séparément.

**Fiches obsolètes** — Si un exercice de grammaire nécessaire est indisponible, afficher « Cette ancienne fiche n’est plus utilisable car un exercice de grammaire n’est plus disponible. Elle doit être supprimée. » La suppression reste manuelle. Une fiche encore lisible ne porte pas cet avertissement. Le projet n’exige pas de recréer d’anciens exercices pour sauver leurs fiches.

## Organisation du catalogue

**Domaine → Thème → Partie → Type d’exercice**

Dès l’ouverture du thème, la présentation situe le besoin. Le premier élément est le **Guide pédagogique** de la leçon. Il précède les trois parties et reste hors des fiches élèves.

Les contenus de **Sciences et santé**, **Société suisse** et **Vie scolaire** restent proposés dans les niveaux FLE. Leur provenance reste disponible dans les documents de migration.

Une leçon correspond à un seul thème. On choisit d’abord le domaine, puis la leçon numérotée. Le thème choisi reste affiché quand on passe de **Vocabulaire** à **Grammaire**, puis à **Communication**. Chaque partie donne directement accès à ses types d’exercices. Les variantes et les supports se choisissent ensuite, si le type en propose.

| Domaine | Thèmes proposés | Parties dans chaque thème |
|---|---|---|
| FLE A1 | 24 thèmes, de « 1. Faire connaissance » à « 24. On va voir ce spectacle ? » | Vocabulaire, Grammaire, Communication |
| FLE A2 | 24 thèmes, de « 1. Je préfère acheter un lave-linge d’occasion. » à « 24. Je te souhaite la bienvenue dans l’entreprise ! » | Vocabulaire, Grammaire, Communication |
| FLE B1 | [15 leçons et une bibliothèque](programme-b1.md). | Guide pédagogique, vocabulaire, grammaire et communication avec les quatre compétences. |

### Exemple de menu pour le premier thème

```text
FLE A1
  1. Faire connaissance
    Présentation du thème
    Guide pédagogique
    Vocabulaire
      Épeler un prénom et retrouver sa carte
      Relier un âge à un nombre
      Associer un métier à une image
      Compléter une fiche d’identité avec la nationalité
      Nommer la Suisse et ses voisins sur une carte
    Grammaire
      Associer un sujet à la forme correcte du verbe être ou avoir
      Compléter une présentation
      Corriger une erreur de conjugaison
    Communication
      Associer une salutation à sa réponse
      Remettre une rencontre dans l’ordre
      Poser la question qui manque sur l’identité
      Demander le pays d’origine et la langue parlée
      Compréhension orale
      Compréhension écrite
      Production orale
      Production écrite
  2. Parler de sa famille
    Présentation du thème
    Guide pédagogique
    Vocabulaire
    Grammaire
    Communication
  3. Décrire une personne
    Présentation du thème
    Guide pédagogique
    Vocabulaire
    Grammaire
    Communication
  …
  24. On va voir ce spectacle ?
```

### Lecture des fiches de thème

- **Thème** — Le titre du sommaire apparaît une seule fois dans le menu du domaine. Le thème du guide est affiché en second.
- **Contenus** — Les trois colonnes des sommaires fournissent les mots, règles et objectifs. Les formulations sont parfois raccourcies. Les colonnes Phonétique et Culture sont écartées. L’alphabet figure en A1.1 car il apparaît en Vocabulaire.
- **Types d’exercices** — Chaque ligne présente des exemples de tâches à proposer directement dans la partie. Les mots et règles précisent le contenu des exercices sans ajouter un menu intermédiaire. Les propositions regroupent les objectifs des sommaires et les apports des trois domaines. Vérifier l’[inventaire de Grammaire](inventaire-migration-fle.csv) et les [rattachements des trois autres domaines](rattachements-fle.csv) avant de créer une activité.
- **Communication** — Dans chaque thème, les activités de dialogue et de mise en situation sont suivies de quatre types fixes. Pour chacun, une tâche précise comment utiliser les supports du thème. Une même ressource peut être associée à plusieurs thèmes en gardant son identifiant.

## Guide pédagogique au début de chaque thème

Dans le thème, une présentation de quelques lignes pose la situation. **Guide pédagogique** est le premier élément proposé juste après cette présentation, avant les exercices. Il est lié à la leçon et réservé à l’enseignant. Depuis ce guide, l’enseignant peut préparer le cours, choisir son point de départ et ouvrir les exercices utiles. Les trois parties restent disponibles directement. L’élève reçoit uniquement les documents, les activités et les aides choisies. Le script d’écoute, le modèle et les observations restent sur la version enseignant.

**Trame proposée, inspirée de l’approche fide en Suisse.** Une situation donne lieu à plusieurs actions. Partir des besoins exprimés par les apprenants et de leurs expériences. Faire choisir un lieu, un interlocuteur ou une contrainte qui leur sera utile. Construire les étapes avec le groupe, essayer la démarche, observer les difficultés, travailler les mots et les formes nécessaires, puis réessayer. Le guide fournit un exemple complet et modifiable. Le groupe peut aussi remplacer la situation. Ne demander ni parcours d’asile, ni statut, ni récit de santé personnel. Utiliser des personnages et des données fictives.

| Repère de la séance | Choix pédagogique |
|---|---|
| Objectif et diagnostic | Dire « Je peux… ». Montrer un objet ou une image. Demander ce que les élèves savent déjà faire, ce qu’ils souhaitent savoir demander et comment ils sauraient que la démarche a réussi. |
| Action et compétences | Donner un but concret et un destinataire. Relier compréhension écrite, compréhension orale, interaction et production orale, production écrite. Faire reformuler pour une autre personne. Le déroulement suit la situation, même si l’ordre des quatre entrées du menu reste stable. |
| Accompagnement | Une consigne par étape, un exemple, des gestes et des pictogrammes légendés. Accepter d’abord le pointage ou une production dictée à un pair. Faire apparaître progressivement les mots et la phrase. Distinguer la réussite orale du niveau de lecture et d’écriture. |
| Durée et organisation | Proposition de 75 minutes, modulable. Sur deux jours, faire la découverte et l’entraînement jusqu’à la minute 39, puis l’action et le transfert pendant 36 minutes. En 45 minutes, prévoir 5 min pour le besoin, 10 min pour le document et l’écoute, 8 min pour la langue, 15 min pour l’action et 7 min pour le bilan. |
| Évaluation formative | Observer ce que l’interlocuteur a compris, les informations utilisées et la vérification finale. Pour chaque critère, noter « seul », « avec aide » ou « à reprendre ». Distinguer le résultat de l’action d’une correction grammaticale ciblée. Une formulation différente est valable si le message passe. |
| Trace et transfert | L’élève conserve un exemple daté dans son dossier d’apprentissage. Il indique l’aide utile et choisit une prochaine action. Refaire la démarche dans un autre lieu ou avec un imprévu. Au cours suivant, essayer sans le modèle et comparer les deux traces. |

Les 48 guides sont des propositions pédagogiques originales. Les mini-documents et les messages oraux sont des supports de simulation. Les messages sont à lire par l’enseignant. Onze guides signalent également un parcours du catalogue réutilisable avec ses propres documents et ses propres enregistrements. Utiliser la version complète du parcours ou le scénario court ci-dessous, en gardant leurs données cohérentes. Pour un document réel, contrôler la date, le canton et l’organisme. Les exemples de tarifs, de démarches et d’horaires ne valent pas information administrative ou médicale.

**Repères de conception** — [Parcours existants](implementation/parcours-situations.md), [Sciences et santé](../sciences-sante/cahier-des-charges.md), [Vie scolaire](../vie-scolaire/cahier-des-charges.md), [Société suisse](../societe/cahier-des-charges.md). Le [portail fide](https://fide-info.ch/fr) est un repère pour la vérification externe. L’accès en ligne a échoué pendant cette préparation. Ces guides n’ont pas de validation officielle fide.

### Sciences et santé dans les leçons

Les [179 types d’exercice](sante-179-exercices.xlsx) sont accessibles dans dix leçons. Chaque type a un emplacement principal. Les rappels et les banques communes permettent de le retrouver à un autre niveau ou dans une autre leçon. Le premier onglet du classeur indique les emplacements, le deuxième les 179 types distincts et le troisième tous les accès.

| Leçon | Vocabulaire | Grammaire | Communication | Types à cet endroit |
|---|---:|---:|---:|---:|
| A1.10 · Je me couche tôt. | 0 | 0 | 5 | 5 |
| A1.13 · Je suis végétarien ! | 0 | 0 | 6 | 6 |
| A1.15 · Mon corps | 13 | 12 | 8 | 33 |
| A1.16 · Chez le médecin | 14 | 12 | 31 | 57 |
| A1.17 · À la pharmacie | 3 | 0 | 6 | 9 |
| A1.23 · Les activités sportives | 0 | 0 | 1 | 1 |
| A2.11 · On y mange quels types de plats ? | 0 | 0 | 3 | 3 |
| A2.15 · Expliquer un souci de santé | 17 | 7 | 32 | 56 |
| A2.17 · Il ne faut pas manger trop d’aliments gras. | 0 | 0 | 10 | 10 |
| A2.19 · Prendre soin de soi | 0 | 0 | 36 | 36 |

Ce tableau compte uniquement les activités issues de Sciences et santé. Les autres activités de la leçon restent disponibles. Pour chaque groupe, choisir **Sous-thème** en Vocabulaire et en Communication, ou **Notion** en Grammaire. Depuis le guide, le sélecteur **Exercices de santé** permet aussi de remplacer l’exercice actif dans la fiche.

Les quatre parcours de 75 minutes concernent A1.16, A1.17, A2.15 et A2.19. Imprimer les [7 pages élève par séance](cours-fle/sante-eleve.pdf) et les [guides et corrigés](cours-fle/sante-enseignant.pdf). Le guide donne le matériel, la durée de chaque étape, un message à lire deux fois, les critères d’observation et un réemploi. Le dossier complet propose des exercices supplémentaires. Le numéro imprimé correspond à la leçon du menu. Les identifiants des fiches restent inchangés.

En A2, 18 pistes B1 sont réutilisées avec deux questions ciblées par écoute. Trois ateliers préparent à demander un entretien, à expliquer un besoin et à préparer un oral. En B1, les originaux restent dans Communication avec les autres supports de ce niveau. La difficulté des enregistrements reste à vérifier avec les élèves.

### Progression pour expliquer un souci de santé

1. **A1.15 · Mon corps** — Montrer puis nommer les parties du corps et du visage sur une silhouette.
2. **A1.16 · Chez le médecin** — Travailler « au bras », « à la tête », « à l’oreille » et « aux dents ». Décrire la douleur, reconnaître un symptôme et prendre rendez-vous.

3. **A1.17 · À la pharmacie** — Identifier le document ou le produit demandé et faire répéter une consigne.
4. **A2.15 · Expliquer un souci de santé** — Commencer par un rappel visuel dans Vocabulaire, accessible même à un élève qui débute directement en A2. Réutiliser le schéma A1 sans sa légende. Introduire ensuite les organes, les symptômes et les maladies. Dans Grammaire, préciser où et depuis quand avant de travailler « il faut que ». Dans Communication, jouer la consultation puis demander une explication sur un document.
5. **A2.17 et A2.19** — Réinvestir les mots des repas, de l’hygiène, du sommeil, du stress et des émotions. Pour les sujets personnels, donner un personnage et une situation fictive.

**Exemple de passage entre les trois parties** — L’élève repère le genou sur le schéma. Il complète « J’ai mal au genou depuis hier ». Il explique ensuite la situation dans un échange avec le cabinet. Le corrigé distingue le mot, la construction de la phrase et la clarté de l’explication.

## FLE A1 · 24 thèmes

Source des contenus — *GRAM FLE A1.pdf*, sommaire, pages imprimées 4 à 7. Les numéros suivent le menu du générateur. Les clés entre accents graves identifient les banques et les pages du livre renvoient au sommaire original.

### 1. Faire connaissance

**FLE A1** · `a1-l01` · Sommaire A1 p. 1, « Enchanté ! », p. 11–16 du manuel · [Guide, p. 3–5](programme-fle-guides.pdf#page=3) · [Situation, p. 1](fiches-fle-eleves.pdf#page=1)

#### Dossier de vocabulaire · À l’accueil du cours

Dans **FLE A1 → 1. Faire connaissance → 1. L’identité → Vocabulaire**, choisir la rubrique à préparer.

- **10 pages de vocabulaire** — Alphabet et signes, nombres en Suisse romande, identité, coordonnées, documents, matériel du cours, dates, Suisse et pays voisins, nationalités et langues, métiers.
- **5 fiches** — Épeler un prénom, donner son âge et son numéro, lire un formulaire, parler de son pays et de ses langues, présenter son métier.
- **12 exercices** — Corriger des badges, écrire des numéros, remplir un formulaire, préparer le dossier, trouver une date, distinguer pays et langue, associer métier et action, présenter un camarade. Quatre activités d’inscription reprennent les badges, les âges, la carte des pays voisins et les métiers selon le lieu choisi.

Les [six scènes de travail](implementation/metiers-identite-a1.json) accompagnent les mêmes personnages dans le lexique et les activités. La nationalité et les langues figurent dans leurs présentations. Pour l’exercice d’écoute du badge, lire le prénom épelé dans le corrigé.

Depuis **Guide et dossier de la leçon → Vocabulaire**, imprimer une rubrique, le dossier élève de 27 pages ou les 17 corrigés. Le parcours de 75 minutes et les prolongements sur les accords restent disponibles séparément.

#### Guide pédagogique · Se présenter à l’accueil du cours

**Situation de départ** — Un prénom manque sur un badge. La personne qui arrive doit se faire comprendre pour recevoir le bon badge. Le groupe décide des informations à vérifier.

**Objectif** — Je peux dire qui je suis, faire vérifier mon prénom et remplir une fiche de cours.

Le parcours reprend la démarche par scénarios de fide. On part d’un besoin dans un lieu de la vie courante en Suisse. On observe, on prépare les mots, on joue les deux rôles, puis on transfère la demande dans un autre lieu. Les élèves peuvent choisir un prénom fictif. Ce parcours est un support de classe indépendant.

Dans **Guide et dossier de la leçon**, choisir **Lieu du cours**. Le lieu détermine le message, le document à lire, les cartes de rôle et le corrigé. Sion propose Sara, Sierre propose Noé, Martigny propose Lina, Lausanne propose Sami, Fribourg propose Mila et Bulle propose Alex. L’entraînement utilise d’autres prénoms. Les situations antérieures restent dans **Communication → Les quatre compétences → Situation de départ**.

| Temps | Parcours élève | Intervention de l’enseignant | Ce que l’élève réalise |
|---|---|---|---|
| 0–5 min | Découvrir | Montrer un badge sans prénom. Faire décrire le problème en mots ou en gestes. | Indiquer ce qui manque. |
| 5–13 min | 1 · Épeler | Montrer l’alphabet. Lire les lettres du prénom mystère du guide. | Entourer le badge exact et vérifier son orthographe à deux. |
| 13–23 min | 2 · Être et avoir | Mimer un métier, puis montrer un âge. Faire comparer les deux modèles. | Compléter les verbes, corriger deux erreurs et présenter une personne. |
| 23–30 min | 3 · Saluer | Jouer deux rencontres, à l’accueil et entre amis. | Choisir entre « tu » et « vous » et remettre un échange dans l’ordre. |
| 30–38 min | 4 · Compréhension orale | Lire deux fois le message de la page 2 du guide. Garder le texte hors de vue. | Retrouver le prénom, l’âge et le pays. |
| 38–45 min | 5 · Compréhension écrite | Distribuer la fiche du cours. Faire montrer les indices. | Lire le nom, le métier et la langue, puis reconnaître le bon portrait. |
| 45–56 min | 6 · Production orale | Plier la feuille pour séparer les rôles. Changer de rôle et de prénom au deuxième passage. | Demander le badge, faire épeler et contrôler la réponse. |
| 56–66 min | 7 · Production écrite | Rendre la carte A et faire vérifier le formulaire à deux. | Écrire les données au bon endroit et rédiger une présentation. |
| 66–75 min | 8 · Transfert | Présenter une carte de bibliothèque erronée. Observer avant de proposer une aide. | Signaler l’erreur, demander une correction et évaluer son autonomie. |

**À préparer** — Un badge vierge, des stylos et les huit fiches par personne. Distribuer une page à la fois. À Sion, lire « N, O, É » page 1. Pour la page 4, lire « Bonjour ! Je m’appelle Sara. Mon prénom s’écrit S, A, R, A. J’ai vingt-quatre ans. Je viens d’Italie. Il manque mon prénom sur le badge. »

**Aide** — Proposer des lettres mobiles et accepter une réponse pointée ou dictée. Passer ensuite à la copie. Dissocier l’écoute et l’écriture pour identifier l’obstacle. Répartir la séance sur deux cours si nécessaire.

**Évaluation formative** — Noter « seul », « avec aide » ou « à revoir » pour les quatre gestes du guide. Le prénom épelé doit correspondre au badge. Le nom, la langue et le métier doivent correspondre au document. Les formulations polies équivalentes sont acceptées. Rejouer une seule étape difficile avec un nouveau personnage.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le verbe être au présent | Ma photo est sur ma carte d’identité. | Je … Sara Ali. → **suis** | Présente Sara et son métier. |
| Le verbe avoir au présent | J’ai ma carte d’identité. | J’… 24 ans. → **ai** | Donne un âge à ton personnage. |

**Dialogue** — Sara, quel est votre métier ? · Une réponse possible est « Je suis couturière. »

**Anciennes ressources à examiner** — Vocabulaire · 3 directs / Grammaire · 8 directs · 7 appuis · 5 renvois / Communication guidée · 7 directs · 9 appuis · 3 renvois. Voir `a1-l01` dans l’inventaire.

**Réemploi** — L’activité « Je choisis entre être et avoir » suit les deux notions. Les accords des métiers et des nationalités sont des prolongements. Choisir les exercices selon les besoins observés. Le test en classe doit encore confirmer la durée et la lisibilité des supports.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Alphabet · Nombres · Identité · Nationalités · Professions | Épeler un prénom et retrouver sa carte<br>Relier un âge à un nombre<br>Associer un métier à une image<br>Compléter une fiche d’identité avec la nationalité<br>Nommer la Suisse et ses voisins sur une carte |
| **Grammaire** | Être et avoir au présent | Associer un sujet à la forme correcte du verbe être ou avoir<br>Compléter une présentation<br>Corriger une erreur de conjugaison |
| **Communication** | Saluer et répondre à une salutation · Se présenter · Répondre aux questions sur l’identité · S’informer sur une personne et répondre à une demande d’information | Associer une salutation à sa réponse<br>Remettre une rencontre dans l’ordre<br>Poser la question qui manque sur l’identité<br>Demander le pays d’origine et la langue parlée<br>**Compréhension orale** — Retrouver le prénom et l’âge entendus<br>**Compréhension écrite** — Associer un portrait à une fiche de cours<br>**Production orale** — Se présenter et demander son badge<br>**Production écrite** — Remplir un formulaire d’inscription |

### 2. Parler de sa famille

**La famille** · `a1-l02` · Sommaire A1 p. 1 (imprimée 4) · Leçon annoncée p. 17–22 · [Guide, p. 6–8](programme-fle-guides.pdf#page=6) · [Situation, p. 2](fiches-fle-eleves.pdf#page=2)

**Présentation** — Un camarade cherche la sœur de Noé sur un dessin de famille.

#### Dossier de vocabulaire · La famille de Mila

Dans **FLE A1 → 2. Parler de sa famille → Vocabulaire**, présenter ses proches, préciser la situation familiale et retrouver les liens de parenté sur l’arbre de Mila. Les [illustrations de la famille](implementation/portraits-famille-a1.json) sont communes aux différentes activités.

Pour décrire une personne, ouvrir A1.3. Pour décrire sa tenue, choisir A1.12. Les exercices sur les parties du visage sont regroupés avec le corps en A1.15.

#### Guide pédagogique · Présenter un proche sur une photo

**Objectif de la leçon** — Je peux présenter un proche sur une photo.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Trois portraits, un arbre et des étiquettes du visage
- **Document à donner** — Famille de Noé • Lina, ma sœur • Luc, mon frère
- **Questions sur le document** — Qui sont Lina et Luc pour Noé ?
- **Message à lire à voix haute, enseignant uniquement** — Ma sœur porte des lunettes. Elle a les cheveux courts. Mon frère a les cheveux longs.
- **Questions après écoute** — Comment reconnais-tu Lina sur le dessin ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Présenter un proche sur une photo. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La sœur, le frère, les lunettes, les cheveux. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Relier les prénoms à Noé sur l’arbre. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Reconnaître Lina grâce aux deux indices. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Voici ma sœur. Elle porte ses lunettes. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Noé décrit sa sœur. Le camarade montre le portrait et vérifie le lien familial. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Légender le portrait de Lina. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Échanger les portraits et faire retrouver le frère sans dire son prénom. |

- **Aide ciblée** — Masquer un portrait et proposer « Voici ma… ».
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le partenaire identifie Lina et comprend son lien avec Noé.
- **Trace possible, à montrer après le premier essai** — Lina est ma sœur. Elle porte des lunettes.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Mon, ma, mes et les autres formes | Voici mon grand-père. | Voici … sœur Lina. → **ma** | Présente une personne de ta famille imaginaire. |

**Dialogue** — Noé, qui est Lina pour toi ? · Une réponse possible est « C’est ma sœur. »

**Anciennes ressources à examiner** — Vocabulaire · 3 directs / Grammaire · 5 directs · 5 appuis · 6 renvois / Communication guidée · 1 direct · 1 appui. Voir `a1-l02` dans l’inventaire.

**Suite de la relecture** — Varier la personne qui parle sur un même portrait. Vérifier chaque lien de parenté.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Membres de la famille · Description physique · Situation de famille | Compléter un arbre généalogique<br>Associer une description à un portrait<br>Légender le visage sur un portrait |
| **Grammaire** | Adjectifs possessifs au singulier et au pluriel | Choisir entre « mon », « ma » et « mes »<br>Changer la personne qui parle et adapter les possessifs<br>Choisir l’article des parties du visage |
| **Communication** | Présenter sa famille · Décrire simplement une personne · Demander et donner des informations sur les relations familiales | Relier des questions aux réponses sur la famille<br>Présenter deux personnes et préciser leur lien<br>Décrire un visage pour retrouver la personne<br>**Compréhension orale** — Repérer qui est la sœur de la personne qui parle<br>**Compréhension écrite** — Retrouver une famille à partir d’un court texte<br>**Production orale** — Décrire un membre d’une famille fictive<br>**Production écrite** — Légender une photo de famille |

### 3. Décrire une personne

**Le portrait physique** · `a1-l21` · [Guide, p. 9–11](programme-fle-guides.pdf#page=9) · [Situation, p. 3](fiches-fle-eleves.pdf#page=3)

**Présentation** — À la gare, tu cherches une personne que tu ne connais pas.

**Dossiers dans le générateur** — Le portrait physique

#### Guide pédagogique · Décrire une personne

**Objectif de la leçon** — Je peux décrire une personne pour la reconnaître.

- **Matériel à préparer** — Des portraits et des photos en pied
- **Mots utiles** — grand, petite, mince, les épaules larges, les cheveux courts ou longs
- **Exemple** — Elle est grande. Elle a les cheveux longs.
- **Document à donner** — Inès est grande. Elle a les cheveux longs et bouclés. Léo est petit. Il a les cheveux courts.
- **Question sur le document** — Qui a les cheveux courts ?
- **Réponse attendue** — Léo.
- **Message à lire à voix haute, enseignant uniquement** — Marc est grand. Il a les épaules larges. Il a une barbe grise.
- **Question après écoute** — Comment est la barbe de Marc ?
- **Réponse attendue** — Elle est grise.
- **Production orale** — Décrire une personne. Faire retrouver son portrait.
- **Production écrite** — Décris Inès avec deux indices.
- **Exemple de réponse** — Elle est grande. Elle a les cheveux longs.
- **Aide** — Montrer la taille avec la main, puis les épaules et les cheveux.
- **Critère de réussite** — Le partenaire retrouve le bon portrait.
- **Réemploi** — Décrire un personnage imaginaire pour le faire dessiner.

#### Grammaire

- **Les adjectifs du portrait** — Je décris la taille et le visage.

### 4. Le temps

**Le calendrier et l’heure** · `a1-l22` · [Guide, p. 12–14](programme-fle-guides.pdf#page=12) · [Situation, p. 4](fiches-fle-eleves.pdf#page=4)

**Présentation** — Tu notes la date et l’heure du prochain cours.

**Dossiers dans le générateur** — Les jours, les mois et les années · Les quatre saisons · Lire l’heure sur un cadran

#### Guide pédagogique · Le temps

**Objectif de la leçon** — Je peux lire une date et une heure.

- **Matériel à préparer** — Un calendrier et une horloge à aiguilles
- **Mots utiles** — le jour, la semaine, le mois, l’année, la saison, l’heure, la minute
- **Exemple** — Le cours commence le lundi 8 juin à 8 h 15.
- **Document à donner** — Cours de français • lundi 8 juin 2026 • de 8 h 15 à 10 h
- **Question sur le document** — Quel jour commence le cours ?
- **Réponse attendue** — Le lundi 8 juin 2026.
- **Message à lire à voix haute, enseignant uniquement** — Le cours commence à huit heures et quart. La pause est à neuf heures et demie.
- **Question après écoute** — À quelle heure est la pause ?
- **Réponse attendue** — À 9 h 30.
- **Production orale** — Demander la date, puis montrer l’heure sur un cadran.
- **Production écrite** — Note la date et l’heure du cours.
- **Exemple de réponse** — Lundi 8 juin 2026 à 8 h 15.
- **Aide** — Lire le dernier chiffre passé par la petite aiguille. Compter les minutes de cinq en cinq.
- **Critère de réussite** — La date et les deux aiguilles correspondent au rendez-vous.
- **Réemploi** — Retrouver la saison et l’heure de son prochain cours.

#### Grammaire

- **Dire la date** — Je lis une date sur un calendrier.
- **Lire l’heure sur un cadran** — Je lis les heures et les minutes.

### 5. Les invitations

**Dossiers dans le générateur** — [Les invitations et le buffet](dossiers-fle.md). Partir d’une fête de classe. Reprendre la date et l’heure vues en A1.4, répartir les plats et confirmer les présences.

**Les invitations** · `a1-l03` · Sommaire A1 p. 1 (imprimée 4) · Leçon annoncée p. 23–28 · [Guide, p. 15–17](programme-fle-guides.pdf#page=15) · [Situation, p. 5](fiches-fle-eleves.pdf#page=5)

**Présentation** — Une voisine organise un buffet. La salle ferme plus tôt que prévu.

#### Guide pédagogique · Confirmer sa participation à un repas

**Objectif de la leçon** — Je peux confirmer ma participation à un repas.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Un calendrier, une horloge et trois aliments illustrés
- **Document à donner** — Repas des voisins • samedi 12 avril • 19 h • salle du quartier
- **Questions sur le document** — Quand et où a lieu le repas ?
- **Message à lire à voix haute, enseignant uniquement** — Bonjour ! On commence à 18 h samedi. Tu peux apporter du pain ? Nous avons déjà du jus.
- **Questions après écoute** — À quelle heure commence le repas ? Que faut-il apporter ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Confirmer sa participation à un repas. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | L’heure, le buffet, apporter, le pain. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer la date et le lieu du repas. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Corriger l’heure et identifier ce qui manque. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | J’apporte du pain. Je n’apporte pas de jus. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | L’hôte vérifie l’heure. L’invité accepte ou refuse et précise sa contribution. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Répondre à la voisine par un court message. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Choisir une autre date et décliner poliment l’invitation. |

- **Aide ciblée** — Déplacer l’aiguille de 19 h à 18 h pendant la deuxième écoute.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le message indique samedi à 18 h et précise qui apporte le pain.
- **Trace possible, à montrer après le premier essai** — Merci ! Je viens samedi à 18 h. J’apporte le pain.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Les verbes en -er au présent | J’apporte le gâteau. | Tu … du pain pour samedi ? → **apportes** | Dis ce que tu apportes au buffet. |
| Dire non avec ne… pas | Je ne mange pas de gâteau. | Je … au repas. → **ne viens pas** | Refuse le repas avec « ne… pas ». |

**Dialogue** — Qu’est-ce que tu apportes au buffet ? · Une réponse possible est « J’apporte du pain. »

**Anciennes ressources à examiner** — Vocabulaire · 1 direct · 1 appui / Grammaire · 10 directs · 3 appuis / Communication guidée · 4 directs · 9 renvois. Voir `a1-l03` dans l’inventaire.

**Suite de la relecture** — Distinguer l’heure écrite et l’heure annoncée. Ajouter une acceptation et un refus avec une raison.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Jours de la semaine et date · Heure · Buffet · Invitation | Placer les jours sur un calendrier<br>Relier une heure à une horloge<br>Classer les aliments d’un buffet<br>Classer les mois et relier les dates aux jours |
| **Grammaire** | Verbes en -er au présent, dont apporter, inviter, travailler et partager · Négation | Conjuguer les verbes en -er d’une invitation<br>Transformer une réponse affirmative en réponse négative |
| **Communication** | Inviter · Accepter ou refuser poliment · Comprendre et dire l’heure et la date · Proposer de participer à l’organisation d’un repas | Reconstituer une invitation<br>Choisir une formule pour accepter ou refuser<br>Répartir les préparatifs<br>Indiquer l’heure d’un cours et prévenir d’un retard<br>**Compréhension orale** — Noter le jour et l’heure du repas<br>**Compréhension écrite** — Trouver l’adresse sur un carton d’invitation<br>**Production orale** — Inviter une personne et lui proposer d’apporter un plat<br>**Production écrite** — Répondre à une invitation par un message court |

### 6. J’habite dans un appartement.

**Dossiers dans le générateur** — [L’adresse, les types de logement, les pièces et l’extérieur](dossiers-fle.md). Chaque dossier propose deux écoutes au choix, deux niveaux d’écrit et une tâche pratique. Faire manipuler une enveloppe, comparer les loyers ou suivre le plan avant le jeu de rôles.

**Le logement et l’adresse** · `a1-l04` · Sommaire A1 p. 2 (imprimée 5) · Leçon annoncée p. 29–34 · [Guide, p. 18–20](programme-fle-guides.pdf#page=18) · [Situation, p. 6](fiches-fle-eleves.pdf#page=6)

**Présentation** — Le livreur ne trouve pas le bon appartement. La boîte porte deux noms.

#### Guide pédagogique · Indiquer où livrer un colis

**Objectif de la leçon** — Je peux indiquer où livrer un colis.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Une enveloppe, un plan d’étage et deux noms fictifs
- **Document à donner** — M. Rey • rue du Lac 8 • 1000 Lausanne • bâtiment B
- **Questions sur le document** — Quelle est l’adresse ? Quel est le bâtiment ?
- **Message à lire à voix haute, enseignant uniquement** — Je suis au deuxième étage. Prenez la porte à gauche. Le nom sur la porte est Rey.
- **Questions après écoute** — À quel étage faut-il aller ? Quelle porte faut-il prendre ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Indiquer où livrer un colis. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La rue, l’étage, le bâtiment, la porte. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Retrouver rue, numéro et bâtiment. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Tracer le chemin du palier à la porte. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Il y a un ascenseur. L’ascenseur est à droite. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le livreur répète l’adresse. Le locataire précise l’étage et corrige une erreur. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Laisser une note de livraison. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Remplacer la livraison par la visite d’un voisin et changer d’étage. |

- **Aide ciblée** — Tracer le trajet au doigt avant de donner les indications.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le livreur trouve le bâtiment B, le deuxième étage et la porte de gauche.
- **Trace possible, à montrer après le premier essai** — Bâtiment B, 2e étage, porte de gauche, chez M. Rey.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Un, une, des puis le, la, les | Il y a un balcon. | Je vois … porte à gauche. → **une** | Présente une pièce. Décris-la ensuite. |

**Dialogue** — Quelle est la porte de M. Rey ? · Une réponse possible est « C’est la porte de gauche. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 7 directs · 1 appui · 7 renvois / Communication guidée · À rechercher. Voir `a1-l04` dans l’inventaire.

**Suite de la relecture** — Passer d’un premier repérage à une seconde mention. Inclure les articles au pluriel sur un plan.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Adresse · Types de logements · Pièces et extérieur | Nommer les pièces sur un plan<br>Remettre les éléments d’une adresse dans l’ordre<br>Reconnaître la commune, le canton et le code postal |
| **Grammaire** | Articles définis et indéfinis au singulier et au pluriel | Compléter avec « un », « une » ou « des »<br>Reprendre le même nom avec un article défini |
| **Communication** | Dire où on habite · Décrire son logement · Demander des renseignements simples sur le logement | Associer une question à une description de logement<br>Compléter un dialogue sur l’adresse<br>Demander dans quelle langue le service peut répondre<br>**Compréhension orale** — Repérer le numéro et le nom de la rue<br>**Compréhension écrite** — Associer une petite annonce à un plan<br>**Production orale** — Présenter son logement à partir d’un dessin<br>**Production écrite** — Écrire une adresse sur une enveloppe |

### 7. Ça ne marche pas !

**Dossiers dans le générateur** — [Les appareils de la maison, les réparateurs, les pannes et les problèmes domestiques](dossiers-fle.md). Faire décrire un appareil, consulter un planning, puis convenir d’une visite avec la régie. Utiliser une adresse fictive.

**Les pannes à la maison** · `a1-l05` · Sommaire A1 p. 2 (imprimée 5) · Leçon annoncée p. 35–40 · [Guide, p. 21–23](programme-fle-guides.pdf#page=21) · [Situation, p. 7](fiches-fle-eleves.pdf#page=7)

**Présentation** — La porte reste bloquée. La personne attend dehors sans savoir où aller.

#### Guide pédagogique · Faire venir un serrurier

**Objectif de la leçon** — Je peux faire venir un serrurier.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Une clé, un dessin de serrure et un plan du hall
- **Document à donner** — Porte bloquée ? Appelez Répare Serrure. Attente possible à la loge. Adresse de jeu • rue du Parc 6.
- **Questions sur le document** — Qui peux-tu appeler ? Quelle adresse donnes-tu ?
- **Message à lire à voix haute, enseignant uniquement** — Bonjour, je peux venir à 14 h. Donnez-moi le numéro de l’immeuble et attendez près de la loge.
- **Questions après écoute** — À quelle heure vient le serrurier ? Où faut-il attendre ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Faire venir un serrurier. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La serrure, le serrurier, la loge, attendre. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Choisir le service et relever l’adresse. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Noter l’heure et le lieu d’attente. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Le serrurier peut venir. Je prends ma clé. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La personne décrit la panne. Le serrurier vérifie l’adresse et confirme le rendez-vous. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Envoyer au serrurier le lieu et l’heure. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | La porte fonctionne, mais le chauffage est en panne. Choisir un autre professionnel. |

- **Aide ciblée** — Utiliser les cartes « problème », « adresse » et « heure ».
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le partenaire sait où venir à 14 h et quelle panne est signalée.
- **Trace possible, à montrer après le premier essai** — Ma porte est bloquée. Je vous attends à 14 h près de la loge, rue du Parc 6.
- **Parcours complémentaire existant** — Demander de l’aide pour une porte bloquée (`gram-parcours-serrure-en-panne-a1`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le verbe venir au présent | Je viens réparer la serrure. | Je … à 14 h. → **viens** | Annonce l’heure de ta visite. |
| Le verbe pouvoir au présent | On peut changer la serrure. | Je … attendre près de la loge. → **peux** | Demande de l’aide pour la porte. |
| Le verbe prendre au présent | Il prend une serrure neuve. | Je … ma clé dans mon sac. → **prends** | Dis comment tu prends rendez-vous. |

**Dialogue** — À quelle heure venez-vous réparer la porte ? · Une réponse possible est « Je viens à 14 h. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 2 directs · 8 appuis / Communication guidée · 1 direct · 1 appui · 2 renvois. Voir `a1-l05` dans l’inventaire.

**Suite de la relecture** — Distinguer la personne qui appelle de celle qui intervient. Enchaîner panne, disponibilité et adresse.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Équipement et appareils de la maison · Réparateurs · Pannes et problèmes domestiques | Associer un appareil à sa panne<br>Choisir le professionnel à contacter |
| **Grammaire** | Venir, pouvoir et prendre au présent | Choisir entre « venir », « pouvoir » et « prendre »<br>Conjuguer le verbe dans un échange téléphonique |
| **Communication** | Expliquer un problème domestique · Prendre rendez-vous et donner son adresse | Mettre en ordre un appel de dépannage<br>Proposer et confirmer un rendez-vous<br>**Compréhension orale** — Repérer l’heure de passage du réparateur<br>**Compréhension écrite** — Identifier la panne dans un message<br>**Production orale** — Appeler pour signaler une fuite et donner son adresse<br>**Production écrite** — Confirmer la date du rendez-vous |

### 8. Respectons notre immeuble !

**Les règles à l’école et dans l’immeuble** · `a1-l06` · Sommaire A1 p. 2 (imprimée 5) · Leçon annoncée p. 41–46 · [Guide, p. 24–26](programme-fle-guides.pdf#page=24) · [Situation, p. 8](fiches-fle-eleves.pdf#page=8)

**Dossiers disponibles** — L’immeuble, les qualités des voisins, les règles de voisinage, les animaux domestiques et les règles de la classe. Les [cinq parcours](dossiers-fle.md) proposent chacun un lexique illustré modifiable, une mise en situation et deux niveaux d’écrit. Le travail sur la buanderie fait partie des règles de voisinage.

**Présentation** — Une nouvelle voisine arrive à vélo. Elle demande où le ranger et comment recevoir son courrier.

#### Guide pédagogique · Accueillir une voisine et expliquer les règles

**Objectif de la leçon** — Je peux accueillir une voisine et expliquer les règles.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Un plan de l’immeuble et deux pictogrammes de consigne
- **Document à donner** — Bienvenue ! Local à vélos dans la cour. Boîtes aux lettres à l’entrée.
- **Questions sur le document** — Où sont le local à vélos et les boîtes aux lettres ?
- **Message à lire à voix haute, enseignant uniquement** — Mettez votre nom sur la boîte aux lettres. Après 22 h, évitez le bruit.
- **Questions après écoute** — Que faut-il écrire ? À partir de quelle heure faut-il éviter le bruit ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Accueillir une voisine et expliquer les règles. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La cour, ranger, la boîte aux lettres, le bruit. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Montrer la cour et l’entrée. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Retenir l’action pour le courrier et l’heure du calme. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Rangez le vélo dans la cour. Mettez votre nom ici. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La voisine pose deux questions. Le résident explique les gestes et vérifie la compréhension. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Écrire un mot d’accueil avec deux consignes. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Rejouer l’accueil en classe avec un sac à ranger et une règle à expliquer. |

- **Aide ciblée** — Mimer « rangez » et « mettez » avant de produire les phrases.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — La voisine sait où ranger son vélo et quoi écrire sur sa boîte.
- **Trace possible, à montrer après le premier essai** — Bienvenue ! Rangez votre vélo dans la cour. Mettez votre nom sur la boîte.
- **Parcours complémentaire existant** — Accueillir une voisine dans l’immeuble (`gram-parcours-reglement-immeuble-a1`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| L’impératif pour donner une consigne | Prenez l’ascenseur. | … ton vélo dans le local. → **Range** | Donne une consigne pour le hall. |

**Dialogue** — Où dois-je ranger mon vélo ? · Une réponse possible est « Rangez votre vélo dans le local de la cour. »

**Anciennes ressources à examiner** — Vocabulaire · 1 renvoi / Grammaire · 2 directs · 1 appui / Communication guidée · 1 direct · 1 renvoi. Voir `a1-l06` dans l’inventaire.

**Suite de la relecture** — Faire alterner tu, vous et nous avec des panneaux de l’immeuble. Relire les consignes négatives.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Immeuble · Qualité · Animaux domestiques | Légender les parties d’un immeuble<br>Relier les animaux et les objets aux panneaux correspondants<br>Reconnaître les panneaux de la classe et de l’immeuble |
| **Grammaire** | Impératif pour donner un conseil ou un ordre | Transformer un conseil en consigne de classe à l’impératif<br>Adapter la consigne à « tu » ou « vous » |
| **Communication** | S’informer sur un fonctionnement · Comprendre et donner des instructions simples · Échanger sur un règlement | Associer un pictogramme à une règle<br>Demander comment utiliser la buanderie<br>Expliquer une règle de classe à un nouvel élève<br>**Compréhension orale** — Identifier la consigne donnée par le concierge<br>**Compréhension écrite** — Repérer les horaires autorisés dans un règlement<br>**Production orale** — Expliquer une règle à un nouveau voisin<br>**Production écrite** — Rédiger une consigne pour le hall |

### 9. Le cours commence à quelle heure ?

**L’école et l’université** · `a1-l07` · Sommaire A1 p. 2 (imprimée 5) · Leçon annoncée p. 47–52 · [Guide, p. 27–29](programme-fle-guides.pdf#page=27) · [Situation, p. 9](fiches-fle-eleves.pdf#page=9)

**Dossiers disponibles** — Les cours et les horaires, se repérer dans l’école, le matériel et les consignes, les devoirs et les examens, l’inscription et la carte d’étudiant. Dans ces [cinq parcours](dossiers-fle.md), les réponses donnent des indices de lieu, d’heure, de personne ou de quantité pour construire une question.

**Présentation** — Un nouvel élève se perd entre l’accueil et le secrétariat. Il n’a pas de stylo.

#### Guide pédagogique · Retirer sa carte d’élève

**Objectif de la leçon** — Je peux retirer ma carte d’élève.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Un plan, une carte vierge, un formulaire et un stylo
- **Document à donner** — Carte gratuite • prendre le formulaire à l’accueil • le remplir • le déposer au secrétariat
- **Questions sur le document** — Où prends-tu le formulaire ? Où le déposes-tu ?
- **Message à lire à voix haute, enseignant uniquement** — Votre carte sera prête demain à 11 h. Le secrétariat se trouve en salle 4.
- **Questions après écoute** — Quand et dans quelle salle peux-tu retirer ta carte ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Retirer sa carte d’élève. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | L’accueil, le formulaire, le secrétariat, la salle. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Ordonner les trois actions écrites. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier l’heure et le numéro de salle. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Où est le secrétariat ? Quand puis-je venir ? Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Confirmer le retrait de la carte. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | L’élève emprunte un stylo, puis demande sa carte. L’accueil vérifie le formulaire et l’oriente. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Chercher la bibliothèque et demander où rendre un livre. |

- **Aide ciblée** — Numéroter les étapes sur le plan de l’école.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le message précise demain, 11 h et salle 4. L’élève sait où déposer le formulaire.
- **Trace possible, à montrer après le premier essai** — Bonjour, je viens demain à 11 h en salle 4 pour ma carte. Merci.
- **Parcours complémentaire existant** — Retirer sa carte à l’université (`gram-parcours-carte-etudiant-a1`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Les mots pour poser une question | Qui est le nouvel étudiant ? | … est le secrétariat ? En salle 4. → **Où** | Demande où se trouve la salle 4. |

**Dialogue** — La réponse est « Demain à 11 h. » · Une réponse possible est « Quand ma carte sera-t-elle prête ? »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui · 1 renvoi / Grammaire · 3 directs · 4 appuis · 5 renvois / Communication guidée · 1 direct · 1 appui · 1 renvoi. Voir `a1-l07` dans l’inventaire.

**Suite de la relecture** — Relier chaque question à un indice de lieu, d’heure, de personne ou de quantité.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Études · Temps · Université | Légender un plan du campus<br>Associer un cours à son horaire<br>Nommer le matériel, les salles et les verbes de consigne |
| **Grammaire** | Mots interrogatifs qui, quoi, où, quelle, quand, combien, comment | Choisir le mot interrogatif adapté<br>Construire une question à partir de sa réponse |
| **Communication** | Demander des explications simples · S’orienter et orienter quelqu’un dans un lieu d’études · Comprendre et expliquer l’organisation de ses études | Compléter un échange au secrétariat<br>Guider une personne jusqu’à sa salle<br>Emprunter un objet ou demander de l’aide pour un devoir<br>**Compréhension orale** — Retrouver le numéro de la salle annoncée<br>**Compréhension écrite** — Repérer une salle et un cours sur un emploi du temps<br>**Production orale** — Demander le lieu et l’heure d’un cours<br>**Production écrite** — Écrire une question au secrétariat |

### 10. Je me couche tôt.

**[Cinq dossiers de vocabulaire](dossiers-fle.md)** — Les moments de la journée, les habitudes du matin et du soir, la toilette et les vêtements, les trois repas et les activités du quotidien. Pour préparer le partage de la salle de bains, commencer par remettre les gestes dans l’ordre, puis comparer les horaires et jouer la demande d’un objet manquant.

**La journée et les habitudes** · `a1-l08` · Sommaire A1 p. 2 (imprimée 5) · Leçon annoncée p. 53–58 · [Guide, p. 30–32](programme-fle-guides.pdf#page=30) · [Situation, p. 10](fiches-fle-eleves.pdf#page=10)

**Présentation** — Deux personnes partagent la salle de bains. Elles doivent convenir d’un ordre de passage.

#### Guide pédagogique · Organiser le matin avant les cours

**Objectif de la leçon** — Je peux organiser le matin avant les cours.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Des images de gestes d’hygiène et une frise de la matinée
- **Document à donner** — Lina • bus à 7 h 30. Yan • départ à 8 h. Salle de bains libre à 7 h.
- **Questions sur le document** — Qui part en premier ? À quelle heure ?
- **Message à lire à voix haute, enseignant uniquement** — Je suis Yan. Je peux attendre. Lina, passe d’abord. Je me prépare à 7 h 15.
- **Questions après écoute** — Qui passe en premier ? À quelle heure passe Yan ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Organiser le matin avant les cours. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Se laver, se préparer, attendre, partir. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Identifier qui doit partir en premier. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Placer les deux passages sur la frise. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je me lave. Tu te prépares après moi. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Chacun explique sa routine. Le binôme se met d’accord sur deux horaires compatibles. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Compléter le planning partagé. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Organiser le soir avec une autre tâche domestique à partager. |

- **Aide ciblée** — Poser les deux prénoms sous les horloges de 7 h et 7 h 15.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Lina passe avant Yan. Les deux peuvent partir à temps.
- **Trace possible, à montrer après le premier essai** — Lina se prépare à 7 h. Yan se prépare à 7 h 15.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Les verbes pronominaux du matin | Je me lève quand le réveil sonne. | Je … à 7 h. → **me prépare** | Raconte une action du matin. |

**Dialogue** — Lina se prépare à 7 h et Yan 15 minutes après. · Une réponse possible est « Yan se prépare à 7 h 15. »

**Anciennes ressources à examiner** — Vocabulaire · 5 appuis / Grammaire · 5 directs · 3 appuis / Communication guidée · 2 appuis. Voir `a1-l08` dans l’inventaire.

**Suite de la relecture** — Remettre une matinée en ordre. Écarter les doublons des deux séries sur les gestes du quotidien.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Organisation du temps · Rituels du matin et du soir · Se préparer · Trois repas · Activités du quotidien | Ordonner les images d’une journée<br>Associer les repas aux moments de la journée<br>Nommer les objets de toilette et les tâches de la maison |
| **Grammaire** | Verbes pronominaux, dont se préparer et s’habiller | Relier chaque sujet au bon pronom réfléchi<br>Compléter une routine avec des verbes pronominaux<br>Conjuguer « se laver » et « se brosser les dents » |
| **Communication** | Parler de sa journée · Demander et donner des informations sur ses habitudes · Demander et donner des conseils sur l’organisation du temps | Reconstituer un échange sur les habitudes<br>Donner un conseil pour arriver à l’heure<br>Expliquer sa routine avant et après l’école<br>**Compréhension orale** — Repérer l’ordre des activités du matin<br>**Compréhension écrite** — Comparer deux emplois du temps simples<br>**Production orale** — Raconter sa matinée avec trois images<br>**Production écrite** — Écrire trois phrases sur sa journée |

### 11. C’est une collègue sérieuse.

**Le travail et les collègues** · `a1-l09` · Sommaire A1 p. 2 (imprimée 5) · Leçon annoncée p. 59–64 · [Guide, p. 33–35](programme-fle-guides.pdf#page=33) · [Situation, p. 11](fiches-fle-eleves.pdf#page=11)

**Présentation** — Le bureau accueille Maya. L’équipe doit lui montrer son poste.

#### Guide pédagogique · Présenter une nouvelle collègue

**Objectif de la leçon** — Je peux présenter une nouvelle collègue.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Deux portraits, une étiquette de poste et des objets de bureau
- **Document à donner** — Maya • secrétaire • bureau 3 • début lundi
- **Questions sur le document** — Quel est le métier de Maya ? Où travaille-t-elle ?
- **Message à lire à voix haute, enseignant uniquement** — Maya est organisée et attentive. Elle accueille les visiteurs le matin.
- **Questions après écoute** — Comment est Maya ? Que fait-elle le matin ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Présenter une nouvelle collègue. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le bureau, la secrétaire, accueillir, attentive. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Retrouver la fonction et le numéro du bureau. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Associer Maya à une qualité et à une tâche. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Il est organisé. Elle est organisée. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Un collègue présente Maya. La personne à l’accueil demande où elle travaille et ce qu’elle fait. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Rédiger une étiquette de présentation. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Présenter un autre membre de l’équipe à partir d’une nouvelle carte. |

- **Aide ciblée** — Associer une carte « elle » à deux adjectifs au féminin.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le visiteur sait qui accueille le matin et où trouver Maya.
- **Trace possible, à montrer après le premier essai** — Maya est secrétaire au bureau 3. Elle est attentive.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Les adjectifs au féminin | Mon agrafeuse est neuve. | Maya est … au bureau. → **organisée** | Décris une qualité de Maya. |

**Dialogue** — Comment est Maya au travail ? · Une réponse possible est « Elle est organisée et attentive. »

**Anciennes ressources à examiner** — Vocabulaire · 3 renvois / Grammaire · 3 directs · 5 appuis · 8 renvois / Communication guidée · À rechercher. Voir `a1-l09` dans l’inventaire.

**Suite de la relecture** — Faire décrire deux collègues. Varier les accords sans associer une qualité à un genre.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Outils de bureau · Collègues · Entreprise | Légender un bureau<br>Associer un outil à une tâche professionnelle |
| **Grammaire** | Accord des adjectifs au féminin | Passer un adjectif au féminin<br>Corriger l’accord dans un portrait de collègue |
| **Communication** | Comprendre une annonce d’emploi · Parler de soi et de ses collègues · Parler de son travail et de son environnement professionnel | Associer un profil à un poste<br>Compléter un dialogue d’accueil au travail<br>**Compréhension orale** — Identifier la fonction d’une collègue<br>**Compréhension écrite** — Trouver le lieu de travail dans une annonce<br>**Production orale** — Présenter une collègue à l’équipe<br>**Production écrite** — Décrire un poste de travail en deux phrases |

### 12. Ça me plaît !

**Les achats en magasin** · `a1-l10` · Sommaire A1 p. 3 (imprimée 6) · Leçon annoncée p. 65–70 · [Guide, p. 36–38](programme-fle-guides.pdf#page=36) · [Situation, p. 12](fiches-fle-eleves.pdf#page=12)

**Présentation** — La veste de la vitrine est trop petite. Le client dispose de 40 francs.

#### Guide pédagogique · Demander une autre taille en magasin

**Objectif de la leçon** — Je peux demander une autre taille en magasin.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Deux étiquettes de prix et des cartes de tailles et de couleurs
- **Document à donner** — Veste bleue • coton • taille S • 35 CHF. Veste verte • taille M • 42 CHF.
- **Questions sur le document** — Quelle veste coûte moins de 40 francs ?
- **Message à lire à voix haute, enseignant uniquement** — Il reste une veste bleue en taille M au même prix. Vous pouvez l’essayer.
- **Questions après écoute** — Quelle autre taille est disponible ? À quel prix ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Demander une autre taille en magasin. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La taille, essayer, la couleur, le prix. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Comparer les deux prix au budget. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier la nouvelle taille disponible. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je voudrais la taille M. Pourriez-vous me la montrer ? Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le client demande un essayage. Le vendeur confirme taille, couleur et prix. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Noter l’article retenu sur un bon. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Transposer à la papeterie avec un format de cahier et une réduction. |

- **Aide ciblée** — Faire éliminer une étiquette à la fois, d’abord le prix puis la taille.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — La veste est bleue, en taille M et dans le budget de 40 CHF.
- **Trace possible, à montrer après le premier essai** — Veste bleue, taille M, 35 CHF.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le conditionnel pour une demande polie | Je voudrais essayer cette robe. | Je … la taille M, s’il vous plaît. → **voudrais** | Demande poliment une veste en taille M. |

**Dialogue** — Tu veux la veste bleue en M. Tu as 40 francs. · Une réponse possible est « Je voudrais la veste bleue en M à 35 francs. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui · 2 renvois / Grammaire · 3 renvois / Communication guidée · 6 appuis · 5 renvois. Voir `a1-l10` dans l’inventaire.

**Suite de la relecture** — Distinguer une demande polie de l’expression d’un souhait au présent. Ajouter les tailles et pointures.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Couleurs · Matières · Vêtements · Accessoires | Associer une couleur et une matière à un vêtement<br>Classer les accessoires<br>Comparer les prix indiqués sur des étiquettes |
| **Grammaire** | Politesse avec le conditionnel | Repérer une demande polie<br>Reformuler une demande avec « je voudrais » ou « pourriez-vous » |
| **Communication** | S’informer sur un article · Demander et dire la taille ou la pointure · Formuler une demande polie · Exprimer son appréciation | Choisir une réponse sur la taille ou la pointure<br>Reconstituer un échange en boutique<br>Repérer une réduction en magasin ou en papeterie<br>**Compréhension orale** — Identifier l’article et la taille demandés<br>**Compréhension écrite** — Lire le prix et la matière sur une étiquette<br>**Production orale** — Demander à essayer un vêtement et donner son avis<br>**Production écrite** — Demander si une taille est disponible |

### 13. Je suis végétarien !

**Commander au restaurant** · `a1-l11` · Sommaire A1 p. 3 (imprimée 6) · Leçon annoncée p. 71–76 · [Guide, p. 39–41](programme-fle-guides.pdf#page=39) · [Situation, p. 13](fiches-fle-eleves.pdf#page=13)

**Présentation** — La personne veut un repas sans viande et une boisson. Un plat est épuisé.

#### Guide pédagogique · Commander à la cantine

**Objectif de la leçon** — Je peux commander à la cantine.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Un menu illustré et des cartes de boissons
- **Document à donner** — Menu du jour • poulet et riz • soupe de légumes • salade sans viande • eau ou jus
- **Questions sur le document** — Quels sont les deux plats sans viande ?
- **Message à lire à voix haute, enseignant uniquement** — Il n’y a plus de soupe. La salade est encore disponible. Vous voulez de l’eau ?
- **Questions après écoute** — Quel plat reste disponible ? Quelle boisson propose-t-on ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Commander à la cantine. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le plat, la viande, la salade, commander. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Trouver deux choix sans viande sur le menu. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Écarter le plat qui manque et repérer la boisson proposée. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je prends de la salade et de l’eau. Pas de poulet, merci. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La personne commande. Le serveur propose un autre plat et vérifie la commande. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Écrire le bon de commande. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Le jus manque. Modifier la commande et demander l’addition. |

- **Aide ciblée** — Retourner l’image de la soupe au moment de l’annonce.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — La commande est disponible, sans viande et avec une boisson.
- **Trace possible, à montrer après le premier essai** — Une salade et de l’eau, sans viande, merci.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Du, de la, de l’ | Je voudrais de la carotte râpée. | Je prends … riz. → **du** | Commande une boisson avec ton repas. |
| Pas de, pas d’ | Je ne mange pas de carottes. | Je ne prends … viande. → **pas de** | Dis ce que ton personnage refuse. |

**Dialogue** — Tu veux de la salade et de l’eau. Que dis-tu à la cantine ? · Une réponse possible est « Je voudrais de la salade et de l’eau, s’il vous plaît. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 3 directs · 9 renvois / Communication guidée · 4 renvois. Voir `a1-l11` dans l’inventaire.

**Suite de la relecture** — Comparer commande et refus. Séparer la quantité indéfinie de la négation avec de ou d’.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Légumes et fruits · Menu · Boissons | Classer les aliments et les boissons<br>Associer une photo au plat du menu<br>Identifier les aliments du plateau de la cantine |
| **Grammaire** | Articles partitifs du, de la, de l’ · Négation avec pas de | Choisir « du », « de la » ou « de l’ »<br>Transformer une commande avec « pas de » |
| **Communication** | Commander à manger et à boire · Demander l’addition et le prix d’un repas · Donner son appréciation | Remettre les étapes du service dans l’ordre<br>Compléter une commande et demander l’addition<br>Indiquer ses jours de cantine et signaler une allergie fictive<br>**Compréhension orale** — Identifier les plats commandés<br>**Compréhension écrite** — Retrouver le prix d’un repas sur la carte<br>**Production orale** — Commander une boisson et un plat<br>**Production écrite** — Écrire un avis simple sur le repas |

### 14. Une tarte pour combien ?

**À la boulangerie** · `a1-l12` · Sommaire A1 p. 3 (imprimée 6) · Leçon annoncée p. 77–82 · [Guide, p. 42–44](programme-fle-guides.pdf#page=42) · [Situation, p. 14](fiches-fle-eleves.pdf#page=14)

**Présentation** — Le groupe partage un goûter. Une personne supplémentaire arrive.

#### Guide pédagogique · Commander pour une fête à la boulangerie

**Objectif de la leçon** — Je peux commander pour une fête à la boulangerie.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Des images de pains, de parts de gâteau et un bon de commande
- **Document à donner** — Goûter pour 4 • 1 pain • 4 parts de tarte • retrait à 16 h
- **Questions sur le document** — Que faut-il acheter ? À quelle heure ?
- **Message à lire à voix haute, enseignant uniquement** — Nous serons finalement cinq. Ajoute une part de tarte, mais garde un seul pain.
- **Questions après écoute** — Qu’est-ce qui change dans la commande ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Commander pour une fête à la boulangerie. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le pain, la part, la tarte, le retrait. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer les produits et l’heure du retrait. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Mettre à jour une quantité sans changer l’autre. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je voudrais cinq parts de tarte et un pain. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La cliente commande. Le boulanger annonce les quantités et demande l’heure de retrait. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Compléter le bon du boulanger. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Commander des sandwichs pour trois personnes avec une liste illustrée. |

- **Aide ciblée** — Ajouter un jeton à quatre parts dessinées.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le bon comporte un pain, cinq parts et l’heure de 16 h.
- **Trace possible, à montrer après le premier essai** — Un pain et cinq parts de tarte à 16 h.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Les quantités à la boulangerie | Je prends une demi-baguette. | Je voudrais deux …, s’il vous plaît. → **baguettes** | Commande une part à la boulangerie. |

**Dialogue** — Vous êtes cinq. Il faut un seul pain pour tous et une part de tarte par personne. Que commandes-tu ? · Une réponse possible est « Je voudrais un pain et cinq parts de tarte. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 3 directs · 4 renvois / Communication guidée · 1 appui · 2 renvois. Voir `a1-l12` dans l’inventaire.

**Suite de la relecture** — Modifier le nombre de personnes. Vérifier le nombre de parts sans modifier la quantité de pain.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Pain et sandwichs · Viennoiseries · Pâtisserie et gâteaux · Recette et quantités | Relier les produits aux images de la vitrine<br>Associer les ingrédients à leurs unités |
| **Grammaire** | Expression de la quantité | Compléter avec une expression de quantité<br>Reformuler avec « un kilo de » ou « un peu de » |
| **Communication** | Échanger à la boulangerie · Comprendre et exprimer des quantités · Comprendre une recette simple | Associer chaque demande à sa quantité<br>Remettre une recette simple dans l’ordre<br>**Compréhension orale** — Noter le nombre de pains demandés<br>**Compréhension écrite** — Repérer les ingrédients dans une recette<br>**Production orale** — Commander un gâteau pour plusieurs personnes<br>**Production écrite** — Préparer une liste de courses avec les quantités |

### 15. Mon corps

**Le corps, le visage et les gestes** · `a1-l23` · [Guide, p. 45–47](programme-fle-guides.pdf#page=45) · [Situation, p. 15](fiches-fle-eleves.pdf#page=15)

**Présentation** — Au début du cours, le groupe fait quelques gestes simples.

**Dossiers dans le générateur** — Les parties du corps · Les parties du visage

#### Guide pédagogique · Mon corps

**Objectif de la leçon** — Je peux nommer les parties du corps et du visage.

- **Matériel à préparer** — Une silhouette, un visage et des étiquettes
- **Mots utiles** — les bras, les jambes, les mains, les pieds, les yeux, le nez, la bouche
- **Exemple** — Je lève les bras. Je ferme les yeux.
- **Document à donner** — Je lève une main. Je touche mon nez. Je baisse la main.
- **Question sur le document** — Que touche la personne ?
- **Réponse attendue** — Son nez.
- **Message à lire à voix haute, enseignant uniquement** — Ferme les yeux. Ouvre les yeux. Lève les deux bras.
- **Question après écoute** — Que faut-il lever ?
- **Réponse attendue** — Les deux bras.
- **Production orale** — Nommer une partie du corps. Le partenaire la montre sur un dessin.
- **Production écrite** — Écris deux gestes simples.
- **Exemple de réponse** — Je lève la main. Je plie les genoux.
- **Aide** — Montrer les gestes sur soi ou sur une silhouette.
- **Critère de réussite** — Le partenaire montre les bonnes parties du corps.
- **Réemploi** — Préparer un petit échauffement à deux.

#### Grammaire

- **Un bras, deux bras** — Je nomme les parties du corps.

### 16. Chez le médecin

**Chez le médecin** · `a1-l13` · Sommaire A1 p. 3 (imprimée 6) · Leçon annoncée p. 83–88 · [Guide, p. 48–50](programme-fle-guides.pdf#page=48) · [Situation, p. 16](fiches-fle-eleves.pdf#page=16)

**Présentation** — Un personnage a mal au genou. Il peut venir au cabinet uniquement le matin.

#### Guide pédagogique · Dire où on a mal et obtenir un rendez-vous

**Objectif de la leçon** — Je peux dire où j’ai mal et obtenir un rendez-vous.

- **Point de départ** — Montrer le corps et le visage sur une silhouette. Au besoin, reprendre les images de la leçon A1.15.
- **Matériel à préparer** — Une silhouette, une carte de douleur et un agenda de jeu
- **Document à donner** — Cabinet du Parc • consultation sur rendez-vous • téléphone le matin
- **Questions sur le document** — Où va le personnage ? Comment prendre rendez-vous ?
- **Message à lire à voix haute, enseignant uniquement** — Bonjour. Nous avons une place mardi à 9 h ou jeudi à 15 h. Où avez-vous mal ?
- **Questions après écoute** — Quelle heure convient au personnage ? Que demande le cabinet ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Dire où on a mal et obtenir un rendez-vous. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le genou, la dent, avoir mal, le rendez-vous. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Identifier le lieu et le mode de prise de rendez-vous. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Choisir le créneau du matin et reconnaître la question. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | J’ai mal au genou. Elle a mal à l’oreille. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le patient montre la zone et la nomme. L’accueil propose les créneaux puis fait répéter le choix. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Noter le rendez-vous et le motif sur une carte. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Une autre carte montre les dents. Appeler le cabinet dentaire et changer d’horaire. |

- **Aide ciblée** — Montrer d’abord la zone, puis choisir entre « au » et « aux ».
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le partenaire comprend « au genou » et retient mardi à 9 h.
- **Trace possible, à montrer après le premier essai** — Cabinet du Parc • mardi à 9 h • douleur au genou.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| J’ai mal au genou | Le personnage a mal au genou. | J’ai mal … genou. → **au** | Dis où le personnage a mal. |

**Dialogue** — Lina montre son genou. Le médecin demande où elle a mal. Que répond Lina ? · Une réponse possible est « J’ai mal au genou. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 6 appuis · 4 renvois / Communication guidée · À rechercher. Voir `a1-l13` dans l’inventaire.

**Suite de la relecture** — Adapter les banques sur les lieux au corps humain. Montrer au, aux, à la et à l’ sur une silhouette.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Problèmes de santé · Médecins · Centres de soins · Corps humain | Légender le corps et le visage sur une silhouette<br>Nommer une blessure, puis un symptôme illustré<br>Distinguer le cabinet, le médecin et le dentiste<br>Associer un professionnel à son lieu de travail |
| **Grammaire** | Articles contractés et formes avec à, au, à la, aux | Compléter « j’ai mal » avec « au », « à la », « à l’ » ou « aux »<br>Corriger les formes contractées<br>Distinguer « au cabinet » et « chez le médecin » |
| **Communication** | Expliquer un problème simple · Donner des informations sur son état de santé · Comprendre un conseil | Relier un symptôme à une réplique<br>Reconstituer une consultation<br>Dire « J’ai mal aux dents » puis répondre au dentiste<br>**Compréhension orale** — Repérer l’heure du rendez-vous au cabinet<br>**Compréhension écrite** — Identifier le lieu sur une confirmation de visite<br>**Production orale** — Dire où on a mal à partir d’un dessin<br>**Production écrite** — Écrire un message de demande de rendez-vous |

### 17. À la pharmacie

**À la pharmacie** · `a1-l14` · Sommaire A1 p. 3 (imprimée 6) · Leçon annoncée p. 89–94 · [Guide, p. 51–53](programme-fle-guides.pdf#page=51) · [Situation, p. 17](fiches-fle-eleves.pdf#page=17)

**Présentation** — Un message indique que le produit est prêt. La personne ignore ce qu’elle doit apporter.

#### Guide pédagogique · Retirer un produit à la pharmacie

**Objectif de la leçon** — Je peux retirer un produit à la pharmacie.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Une fausse ordonnance, un ticket de retrait et un sac
- **Document à donner** — Pharmacie du Centre • retrait au comptoir 2 • ouvert jusqu’à 18 h
- **Questions sur le document** — Où retirer le produit ? À quelle heure ferme la pharmacie ?
- **Message à lire à voix haute, enseignant uniquement** — Pour le retrait, apportez le ticket bleu et votre ordonnance. Pouvez-vous venir avant 18 h ?
- **Questions après écoute** — Que dois-tu apporter ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Retirer un produit à la pharmacie. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le comptoir, le ticket, l’ordonnance, apporter. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer le guichet et la fermeture. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Choisir les deux documents demandés. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Il faut prendre le ticket. Je dois apporter l’ordonnance. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La personne demande une répétition. L’employé nomme les documents et vérifie l’heure. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Faire une liste pour le retrait. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Un autre comptoir demande un seul document. Faire confirmer lequel. |

- **Aide ciblée** — Donner trois objets et faire écarter celui qui est inutile.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Deux documents sont nommés et le retrait a lieu au comptoir 2 avant 18 h.
- **Trace possible, à montrer après le premier essai** — Comptoir 2, avant 18 h. Prendre le ticket bleu et l’ordonnance.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Il faut et devoir | Je dois acheter un pansement. | Il faut … le ticket bleu. → **montrer** | Indique le document à apporter. |

**Dialogue** — À la pharmacie, on te dit « Il faut apporter le ticket bleu et l’ordonnance. » Que faut-il apporter ? · Une réponse possible est « Je dois apporter le ticket bleu et l’ordonnance. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 5 renvois / Communication guidée · 1 renvoi. Voir `a1-l14` dans l’inventaire.

**Suite de la relecture** — Réutiliser devoir. Ajouter il faut suivi d’un infinitif. Ne jamais transformer le titre en conseil de santé.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Pharmacie et documents · Médicaments et produits · Blessures | Distinguer une ordonnance et une carte d’assurance<br>Associer les produits aux images<br>Reconnaître une ordonnance et un produit illustré |
| **Grammaire** | Obligation avec il faut et devoir | Compléter avec « il faut » et un infinitif<br>Reformuler une obligation avec « devoir » |
| **Communication** | Comprendre une instruction · S’informer sur la manière de procéder · Demander des précisions | Mettre en ordre un dialogue à la pharmacie<br>Demander de répéter une instruction<br>Trouver la nouvelle adresse d’une pharmacie de garde<br>**Compréhension orale** — Identifier le document demandé au comptoir<br>**Compréhension écrite** — Repérer l’heure d’ouverture sur une affiche<br>**Production orale** — Demander une précision au pharmacien<br>**Production écrite** — Écrire une question sur une consigne |

### 18. Quel bus va à la mairie ?

**Se déplacer en ville** · `a1-l15` · Sommaire A1 p. 4 (imprimée 7) · Leçon annoncée p. 95–100 · [Guide, p. 54–56](programme-fle-guides.pdf#page=54) · [Situation, p. 18](fiches-fle-eleves.pdf#page=18)

**Dossiers disponibles** — Prendre le bon bus · Indiquer un chemin à pied · Les lieux en ville.

**Présentation** — Un rendez-vous approche. Le bus habituel ne passe pas aujourd’hui.

#### Guide pédagogique · Trouver le bus pour la commune

**Objectif de la leçon** — Je peux trouver le bus pour la commune.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Un plan de trois arrêts et deux numéros de bus
- **Document à donner** — De la gare à Hôtel de Ville • bus 4 • rendez-vous à la commune
- **Questions sur le document** — Où prends-tu le bus ? Où veux-tu aller ?
- **Message à lire à voix haute, enseignant uniquement** — Le bus 4 ne circule pas aujourd’hui. Prenez le bus 7 devant la gare et descendez à Hôtel de Ville.
- **Questions après écoute** — Quel bus prends-tu maintenant ? Où descends-tu ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Trouver le bus pour la commune. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La gare, l’arrêt, monter, descendre. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer le point de départ et la destination. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier le bus de remplacement et l’arrêt où descendre. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je vais à la commune. Vous allez à la gare ? Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le voyageur demande le chemin. Une personne indique le bus et fait montrer l’arrêt sur le plan. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Envoyer le nouvel itinéraire. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Demander le chemin pour rejoindre la bibliothèque à pied. |

- **Aide ciblée** — Barrer le 4 sur le plan et entourer le 7.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le destinataire peut prendre le 7 devant la gare et descendre à Hôtel de Ville.
- **Trace possible, à montrer après le premier essai** — Bus 7 devant la gare. Descendre à Hôtel de Ville.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Aller au présent | Je vais au cours en bus. | Je … à la gare. → **vais** | Indique ta destination en bus. |

**Dialogue** — Le bus 4 ne circule pas. Le bus 7 va à la mairie. Quel bus conseilles-tu pour la mairie ? · Une réponse possible est « Prends le bus 7 pour aller à la mairie. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 5 directs · 11 renvois / Communication guidée · À rechercher. Voir `a1-l15` dans l’inventaire.

**Suite de la relecture** — Distinguer destination et transport. Contrôler que le bus annoncé permet le trajet.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Transports publics · Directions · Lieux en ville | Placer les lieux sur un plan<br>Associer une flèche à une direction<br>Repérer les arrêts d’une nouvelle ligne de tram |
| **Grammaire** | Aller au présent | Compléter les formes du verbe « aller »<br>Changer le sujet dans une indication de trajet |
| **Communication** | Demander son chemin · Aborder quelqu’un pour demander de l’aide · S’orienter dans les transports publics | Choisir une formule pour aborder quelqu’un<br>Remettre les indications d’un trajet dans l’ordre<br>Expliquer où descendre à partir de l’annonce du tram<br>**Compréhension orale** — Reconnaître le prochain arrêt annoncé<br>**Compréhension écrite** — Suivre un itinéraire sur un plan de bus<br>**Production orale** — Demander son chemin vers la mairie<br>**Production écrite** — Envoyer deux indications pour rejoindre un lieu |

### 19. Tu vas où ?

**Les villes, les trajets et les horaires** · `a1-l16` · Sommaire A1 p. 4 (imprimée 7) · Leçon annoncée p. 101–106 · [Guide, p. 57–59](programme-fle-guides.pdf#page=57) · [Situation, p. 19](fiches-fle-eleves.pdf#page=19)

**Dossiers disponibles** — Lire un horaire de train · Acheter un titre de transport · Partager un trajet en voiture · Partir en car.

**Présentation** — Un proche attend à Fribourg avant 11 h. Un train est retardé.

#### Guide pédagogique · Choisir un train et prévenir un proche

**Objectif de la leçon** — Je peux choisir un train et prévenir un proche.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Une carte des cantons VD et FR, deux billets et une horloge
- **Document à donner** — De Lausanne à Fribourg • train A, arrivée 10 h 30 • train B, arrivée 10 h 50
- **Questions sur le document** — Où vas-tu ? À quelle heure arrivent les deux trains ?
- **Message à lire à voix haute, enseignant uniquement** — Le train A a 40 minutes de retard. Le train B est à l’heure. Il part de la voie 3.
- **Questions après écoute** — Quel train permet d’arriver avant 11 h ? Sur quelle voie ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Choisir un train et prévenir un proche. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La voie, le retard, l’arrivée, le canton. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Situer les deux villes et comparer les arrivées prévues. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Choisir le train qui arrive avant 11 h et préciser la voie. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Quel train arrive à temps ? Quelle voie faut-il prendre ? Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le voyageur vérifie l’horaire au guichet. L’agent demande le nom de la ville d’arrivée. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Prévenir le proche par SMS. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Renverser le trajet et modifier le retard sur les cartes. |

- **Aide ciblée** — Montrer 11 h 10 sur une horloge pour le train A après le retard.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le train B permet d’arriver à 10 h 50. Le voyageur retrouve la voie 3.
- **Trace possible, à montrer après le premier essai** — Je prends le train B. J’arrive à Fribourg à 10 h 50.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Quel, quelle, quels, quelles | Quel train prends-tu ? | Tu prends … train ? → **quel** | Demande le numéro de la voie avec « quelle ». |

**Dialogue** — Tu cherches le numéro de la voie pour ton train. Que demandes-tu ? · Une réponse possible est « Le train part de quelle voie ? »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui · 1 renvoi / Grammaire · 3 directs · 4 renvois / Communication guidée · 4 appuis. Voir `a1-l16` dans l’inventaire.

**Suite de la relecture** — Ajouter les 4 formes de quel avec un vrai choix de voie, d’heure, de train ou de places.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Train · Voiture · Car | Associer les moyens de transport aux images<br>Lire les heures de départ et d’arrivée<br>Relier cantons, sigles, écussons et chefs-lieux sur la carte suisse |
| **Grammaire** | Adjectif interrogatif quel, quelle, quels, quelles | Choisir « quel », « quelle », « quels » ou « quelles »<br>Reconstituer une question sur un trajet |
| **Communication** | Demander et indiquer des trajets et des horaires · S’informer sur les prix · Comparer les modes de transport | Associer chaque question au bon horaire<br>Comparer deux options au guichet<br>Montrer les villes de départ et d’arrivée sur une carte muette<br>**Compréhension orale** — Repérer la voie et l’heure de départ<br>**Compréhension écrite** — Comparer deux horaires et deux prix entre deux villes suisses<br>**Production orale** — Demander le tarif d’un billet<br>**Production écrite** — Indiquer son heure d’arrivée dans un message |

### 20. J’ai un vol pour Bruxelles.

**Prendre l’avion** · `a1-l17` · Sommaire A1 p. 4 (imprimée 7) · Leçon annoncée p. 107–112 · [Guide, p. 60–62](programme-fle-guides.pdf#page=60) · [Situation, p. 20](fiches-fle-eleves.pdf#page=20)

**Dossiers disponibles** — Vérifier un vol · Enregistrer et retrouver ses bagages · Préparer ses documents de voyage.

**Présentation** — Deux voyageurs vont en Italie. Le panneau ne correspond plus à l’annonce.

#### Guide pédagogique · Rejoindre la bonne porte d’embarquement

**Objectif de la leçon** — Je peux rejoindre la bonne porte d’embarquement.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Une carte des pays voisins, un billet fictif et deux panneaux
- **Document à donner** — De Genève à Rome • vol 218 • porte B4 • embarquement à 14 h
- **Questions sur le document** — Quel est le numéro du vol ? Où va l’avion ?
- **Message à lire à voix haute, enseignant uniquement** — Passagers du vol 218 pour Rome, allez à la porte B7. Gardez votre carte d’embarquement à la main.
- **Questions après écoute** — Quelle est la nouvelle porte ? Que faut-il garder en main ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Rejoindre la bonne porte d’embarquement. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La porte, le vol, embarquer, le billet. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Vérifier la destination et le numéro de vol. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Corriger la porte et sélectionner le document. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je vais en Italie. Nous allons au Portugal. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le voyageur demande confirmation. L’agent indique la porte et réclame le bon document. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Annoter la carte d’embarquement. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Changer de destination et guider une personne qui part au Canada. |

- **Aide ciblée** — Garder le numéro de vol visible et déplacer seulement la porte.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le voyageur rejoint B7 pour le vol 218 avec la carte demandée.
- **Trace possible, à montrer après le premier essai** — Vol 218 pour Rome, porte B7, à 14 h.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| En, au, aux devant un pays | Je vais en Italie en avion. | Je vais … Suisse. → **en** | Annonce le pays de destination. |

**Dialogue** — Sur ton billet, tu lis « Genève – Rome ». Rome est en Italie. Dans quel pays vas-tu ? · Une réponse possible est « Je vais en Italie. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 1 appui · 12 renvois / Communication guidée · 2 renvois. Voir `a1-l17` dans l’inventaire.

**Suite de la relecture** — Faire distinguer provenance et destination. Inclure en, au et aux devant des noms de pays.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Voyage et formalités · Objets du voyage · Aéroport | Identifier les documents de voyage<br>Relier les pictogrammes aux lieux de l’aéroport<br>Repérer les pays voisins de la Suisse sur un itinéraire |
| **Grammaire** | Prépositions de lieu avec les pays, en, au, aux | Classer les pays selon la préposition<br>Compléter un itinéraire avec « en », « au » ou « aux » |
| **Communication** | S’orienter dans l’aéroport · Suivre des instructions · Présenter les documents nécessaires · Se repérer dans une réservation en ligne | Ordonner les étapes de l’embarquement<br>Choisir le document à présenter<br>Vérifier une liste pour préparer sa valise<br>**Compréhension orale** — Repérer la porte d’embarquement annoncée<br>**Compréhension écrite** — Retrouver un vol sur une réservation<br>**Production orale** — Répondre aux questions à l’enregistrement<br>**Production écrite** — Compléter les champs d’une réservation |

### 21. On voudrait réserver pour 2 nuits.

**Réserver un hébergement** · `a1-l18` · Sommaire A1 p. 4 (imprimée 7) · Leçon annoncée p. 113–118 · [Guide, p. 63–65](programme-fle-guides.pdf#page=63) · [Situation, p. 21](fiches-fle-eleves.pdf#page=21)

**Dossiers disponibles** — Réserver une chambre · Choisir une formule de séjour · Décrire la chambre · Explorer les paysages suisses.

**Présentation** — Deux amis arrivent à l’hôtel le 12 juin. Il n’y a plus de chambre double.

#### Guide pédagogique · Réserver une nuit près d’un lac

**Objectif de la leçon** — Je peux réserver une nuit près d’un lac.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Deux photos de paysage, un calendrier et un plan de l’hôtel
- **Document à donner** — Arrivée le 12 juin • départ le 13 juin • deux personnes • hôtel près du lac
- **Questions sur le document** — Combien de nuits ? Combien de personnes ?
- **Message à lire à voix haute, enseignant uniquement** — Il reste deux chambres simples. Elles sont au même étage, juste à côté de l’ascenseur.
- **Questions après écoute** — Quelles chambres sont libres ? Où sont-elles ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Réserver une nuit près d’un lac. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La nuit, la chambre simple, le lac, à côté de. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Calculer la durée et repérer le nombre de personnes. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Retrouver la solution proposée et localiser les chambres. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Les chambres sont à côté de l’ascenseur. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Demander une confirmation de réservation. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Un ami demande la réservation. La réception vérifie les dates et explique où aller. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Choisir un camping près d’une rivière et demander deux nuits. |

- **Aide ciblée** — Placer deux personnages sur les deux lits d’un plan.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — La demande distingue une nuit, deux personnes et deux chambres simples.
- **Trace possible, à montrer après le premier essai** — Bonjour, je réserve deux chambres simples du 12 au 13 juin. Merci.
- **Parcours complémentaire existant** — Réserver une nuit à l’hôtel (`gram-parcours-reserver-hotel-a1`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Où est ma chambre ? | Je pose mon sac devant la tente. | J’attends … la porte de l’hôtel. → **devant** | Situe ta chambre par rapport à l’ascenseur. |

**Dialogue** — De gauche à droite, tu vois la chambre 1, l’ascenseur et la chambre 2. Où est l’ascenseur ? · Une réponse possible est « Il est entre les deux chambres. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 3 directs · 2 appuis / Communication guidée · 1 direct. Voir `a1-l18` dans l’inventaire.

**Suite de la relecture** — Vérifier chaque position sur le plan. Comparer devant et derrière avec les mêmes objets.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Hôtel et camping · Équipement d’une chambre · Paysage et nature | Associer les hébergements aux photos<br>Légender une chambre et ses équipements<br>Reconnaître le Jura, le Plateau et les Alpes<br>Nommer un lac ou un cours d’eau sur une carte |
| **Grammaire** | Prépositions de lieu devant, derrière, à côté de, entre, à gauche de, à droite de | Localiser des objets sur un plan<br>Compléter avec « devant », « derrière » ou « entre »<br>Situer un camping près d’un lac |
| **Communication** | Réserver par téléphone · Comprendre des informations sur les lieux d’un hôtel · Localiser un endroit | Reconstituer un appel de réservation<br>Indiquer un lieu dans l’hôtel<br>Choisir un hébergement à partir de deux paysages<br>**Compréhension orale** — Repérer le nombre de nuits et le tarif<br>**Compréhension écrite** — Vérifier les équipements sur une offre<br>**Production orale** — Réserver une chambre par téléphone<br>**Production écrite** — Écrire une demande de réservation |

### 22. La météo

**Le temps qu’il fait** · `a1-l24` · [Guide, p. 66–68](programme-fle-guides.pdf#page=66) · [Situation, p. 22](fiches-fle-eleves.pdf#page=22)

**Présentation** — Tu regardes la météo avant de sortir.

**Dossiers dans le générateur** — Quel temps fait-il ?

#### Guide pédagogique · La météo

**Objectif de la leçon** — Je peux dire quel temps il fait.

- **Matériel à préparer** — Trois images du ciel et un bulletin météo
- **Mots utiles** — le soleil, la pluie, le vent, la neige, chaud, froid
- **Exemple** — Il pleut. Il fait froid.
- **Document à donner** — À Sion, il y a du soleil le matin. L’après-midi, il pleut.
- **Question sur le document** — Quand pleut-il ?
- **Réponse attendue** — L’après-midi.
- **Message à lire à voix haute, enseignant uniquement** — Ce matin, il y a du brouillard à Lausanne. À midi, il y a du soleil.
- **Question après écoute** — Quel temps fait-il à midi ?
- **Réponse attendue** — Il y a du soleil.
- **Production orale** — Demander et donner la météo de deux villes.
- **Production écrite** — Écris la météo du matin.
- **Exemple de réponse** — Ce matin, il y a du brouillard.
- **Aide** — Associer une image du ciel à chaque phrase.
- **Critère de réussite** — Le partenaire choisit le bon bulletin.
- **Réemploi** — Dire le temps qu’il fait aujourd’hui.

#### Grammaire

- **Quel temps fait-il ?** — Je dis le temps qu’il fait.

### 23. Les activités sportives

**Les activités sportives** · `a1-l19` · Sommaire A1 p. 4 (imprimée 7) · Leçon annoncée p. 119–124 · [Guide, p. 69–71](programme-fle-guides.pdf#page=69) · [Situation, p. 23](fiches-fle-eleves.pdf#page=23)

**Dossiers disponibles** — Proposer une activité sportive · Adapter une sortie à la météo · Choisir une activité selon la saison.

**Présentation** — Le groupe prévoit du vélo, mais le temps change. Il reste une activité en salle.

#### Guide pédagogique · Adapter une activité sportive à la météo

**Objectif de la leçon** — Je peux adapter une activité sportive à la météo.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Des pictogrammes météo, une tenue de sport et deux horaires
- **Document à donner** — Samedi • vélo au parc à 10 h • gymnastique en salle à 11 h
- **Questions sur le document** — Quelles activités sont prévues ? À quelle heure ?
- **Message à lire à voix haute, enseignant uniquement** — Il va pleuvoir samedi matin. La sortie à vélo est annulée. Prenez vos chaussures de salle.
- **Questions après écoute** — Quelle activité est annulée ? Que faut-il apporter ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Adapter une activité sportive à la météo. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La pluie, la salle, les chaussures, faire du sport. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Comparer les lieux et les horaires des deux activités. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Éliminer l’activité annulée et choisir le matériel. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | On fait de la gymnastique. On ne fait pas de vélo. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Une personne propose une activité. L’autre donne son avis et vérifie le lieu. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Informer le groupe de la modification. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Par temps chaud, organiser une séance à la piscine et préparer le sac. |

- **Aide ciblée** — Associer le nuage à l’annulation et choisir une tenue entre deux images.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — Le groupe sait où se rendre à 11 h et quoi apporter.
- **Trace possible, à montrer après le premier essai** — Samedi, gymnastique en salle à 11 h. Prenez vos chaussures.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Faire au présent | Je fais du vélo. | Je … du vélo. → **fais** | Dis quel sport vous faites ensemble. |
| Faire du vélo, faire de la gym | Je fais du vélo en été. | Tu fais … vélo au parc ? → **du** | Indique un sport avec « de la ». |

**Dialogue** — La sortie à vélo est annulée. Ton groupe va à la gym à 11 h. Que faites-vous ? · Une réponse possible est « Nous faisons de la gym à 11 h. »

**Anciennes ressources à examiner** — Vocabulaire · 2 directs · 2 appuis · 5 renvois / Grammaire · 2 directs · 1 renvoi / Communication guidée · 1 direct. Voir `a1-l19` dans l’inventaire.

**Suite de la relecture** — Distinguer le temps qu’il fait et le sport pratiqué. Réutiliser les images après un changement de météo.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Sports · Météo · Saisons | Relier la météo aux pictogrammes<br>Associer les sports aux saisons<br>Classer les tenues et les affaires de sport par saison |
| **Grammaire** | Faire au présent avec du, de la, de l’ | Conjuguer « faire » au présent<br>Choisir le partitif qui convient à chaque sport<br>Choisir l’article des mots de la météo |
| **Communication** | Informer et s’informer sur le temps · Parler d’un sport qu’on pratique · Exprimer son désaccord | Associer une activité à une prévision<br>Choisir une réponse pour exprimer son désaccord<br>Suivre les consignes à la piscine ou au stade<br>**Compréhension orale** — Identifier le temps prévu pour samedi<br>**Compréhension écrite** — Choisir un créneau sur un bulletin météo<br>**Production orale** — Proposer un sport et réagir à une autre idée<br>**Production écrite** — Écrire un court message pour organiser une sortie |

### 24. On va voir ce spectacle ?

**Les sorties culturelles** · `a1-l20` · Sommaire A1 p. 4 (imprimée 7) · Leçon annoncée p. 125–130 · [Guide, p. 72–74](programme-fle-guides.pdf#page=72) · [Situation, p. 24](fiches-fle-eleves.pdf#page=24)

**Dossiers disponibles** — Inviter à un spectacle · Organiser une visite au musée · Trouver le lieu de la sortie · Rencontrer les artistes.

**Présentation** — Un groupe souhaite voir un spectacle. Une seule séance a encore des places.

#### Guide pédagogique · S’inscrire à une sortie culturelle

**Objectif de la leçon** — Je peux m’inscrire à une sortie culturelle.

- **Point de départ** — Pouvoir saluer et désigner une information avec des mots ou une image.
- **Matériel à préparer** — Une affiche, deux tickets et un formulaire court
- **Document à donner** — Théâtre du quartier • samedi à 15 h ou à 18 h • inscription au centre de loisirs
- **Questions sur le document** — Où faut-il s’inscrire ? Quelles séances sont proposées ?
- **Message à lire à voix haute, enseignant uniquement** — La séance de 15 h est complète. Pour 18 h, donnez votre prénom et le nombre de places.
- **Questions après écoute** — Quelle séance reste libre ? Que faut-il dire pour s’inscrire ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | S’inscrire à une sortie culturelle. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La séance, complet, la place, s’inscrire. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer le spectacle et le lieu d’inscription. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Choisir la séance disponible et retenir les renseignements demandés. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Ce spectacle me plaît. Je prends ces deux places. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Une personne invite son voisin. L’autre accepte puis inscrit les deux prénoms. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Inscrire deux personnes sur une fiche. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Utiliser une affiche de musée et choisir un autre créneau. |

- **Aide ciblée** — Masquer la séance complète et montrer les champs à remplir.
- **Différenciation** — Images et mots au choix. Autoriser une réponse montrée avant la phrase.
- **Critère de réussite** — La séance de 18 h est choisie avec deux prénoms et deux places.
- **Trace possible, à montrer après le premier essai** — Samira et Jules • samedi à 18 h • deux places.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Ce, cet, cette, ces | Cette danseuse est sur scène. | On va voir … spectacle ? → **ce** | Propose une sortie avec « ce ». |

**Dialogue** — La séance de 15 h est complète. Il reste deux places à 18 h. Tu veux les deux. Que dis-tu ? · Une réponse possible est « Je prends ces deux places pour la séance de 18 h. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 4 directs / Communication guidée · 7 renvois. Voir `a1-l20` dans l’inventaire.

**Suite de la relecture** — Comparer ce, cet, cette et ces au guichet. Modifier le nombre de places disponibles.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Lieux culturels · Activités culturelles · Artistes | Associer les artistes aux lieux de spectacle<br>Classer les sorties par activité<br>Reconnaître le lieu d’un club ou d’une sortie scolaire |
| **Grammaire** | Déterminants démonstratifs ce, cet, cette, ces | Compléter avec « ce », « cet », « cette » ou « ces »<br>Mettre un groupe nominal au pluriel |
| **Communication** | S’informer sur les spectacles, billets et horaires · Proposer une sortie · Exprimer son appréciation | Associer une demande à une information de billetterie<br>Choisir une sortie à deux<br>Lire une invitation et s’inscrire à une sortie de la commune<br>**Compréhension orale** — Identifier le titre et l’heure d’une séance<br>**Compréhension écrite** — Repérer les prix sur une affiche<br>**Production orale** — Proposer une sortie et dire pourquoi elle plaît<br>**Production écrite** — Inviter une personne à un spectacle |

## FLE A2 · 24 thèmes

Source des contenus — *GRAM FLE A2.pdf*, sommaire, pages imprimées 5 à 9.

### 1. Je préfère acheter un lave-linge d’occasion.

**Acheter, payer et retourner un produit** · `a2-l01` · Sommaire A2 p. 1 (imprimée 5) · Leçon annoncée p. 11–16 · [Guide, p. 75–77](programme-fle-guides.pdf#page=75) · [Situation, p. 25](fiches-fle-eleves.pdf#page=25)

**[Cinq dossiers de vocabulaire](dossiers-fle.md#a2--les-achats-les-transports-le-logement-et-les-démarches)** — Comparer deux offres, acheter en magasin, choisir un moyen de paiement, recevoir un colis et faire réparer ou retourner un achat.

**Mise en route** — Afficher un lave-linge à 150 francs et un autre à 190 francs. Donner un budget de 200 francs. Révéler ensuite les frais de livraison et faire reformuler le choix. Chaque binôme garde le ticket et s’en sert pour expliquer une erreur ou demander un échange.

**À rejouer** — Un voisin peut transporter la machine. Faire vérifier si le choix reste le même. Passer ensuite au téléphone de la situation de départ. Une personne lit le numéro de commande, l’autre le répète avec une erreur à corriger.

**Présentation** — Un téléphone neuf ne s’allume plus. Il faut identifier la commande et savoir comment le renvoyer.

#### Guide pédagogique · Obtenir un bon de retour

**Objectif de la leçon** — Je peux obtenir un bon de retour.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une facture fictive et une étiquette de colis
- **Document à donner** — Commande VF3367Y • téléphone noir • service après-vente par courriel
- **Questions sur le document** — Quelle est la référence ? À qui faut-il écrire ?
- **Message à lire à voix haute, enseignant uniquement** — Décrivez la panne et indiquez votre référence. Nous vous enverrons un bon de retour par courriel.
- **Questions après écoute** — Quelles informations faut-il donner ? Comment recevras-tu le bon ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Obtenir un bon de retour. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La panne, le bon de retour, la référence, renvoyer. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Distinguer la référence et le service à contacter. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier les deux informations attendues et le canal de retour. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Le nouveau téléphone noir ne fonctionne plus. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Demander un bon de retour par courriel. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le client décrit la panne. L’employée demande la référence et explique la suite. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Un cahier acheté en papeterie a le mauvais format. Comparer les tickets et négocier un échange. |

- **Aide ciblée** — Fournir trois amorces correspondant à la référence, la panne et la demande.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La référence est exacte. Le destinataire comprend la panne et la demande de bon.
- **Trace possible, à montrer après le premier essai** — Bonjour, mon nouveau téléphone noir ne s’allume plus. Commande VF3367Y. Pouvez-vous m’envoyer le bon de retour ? Merci.
- **Parcours complémentaire existant** — Retourner un téléphone en panne (`gram-parcours-retour-smartphone-a2`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| La place de l’adjectif | Le nouveau lave-linge est en panne. | J’ai acheté un … hier. → **téléphone noir** | Décris un objet du magasin avec deux adjectifs. |

**Dialogue** — Quel appareil est en panne ? · Une réponse possible est « C’est mon nouveau téléphone noir. »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 4 directs · 2 appuis / Communication guidée · 1 direct. Voir `a2-l01` dans l’inventaire.

**Suite de la relecture** — Repérer l’objet renvoyé sur le bon de retour. Opposer taille avant le nom et couleur après.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Comparer · Acheter · Payer · Recevoir · Réparer | Classer les étapes d’un achat<br>Associer les moyens de paiement aux situations<br>Comparer le format et le prix des articles de papeterie |
| **Grammaire** | Place de l’adjectif | Placer l’adjectif avant ou après le nom<br>Réécrire une description de produit |
| **Communication** | Comprendre les conditions d’achat, de vente et de retour · Comprendre des commentaires · Évaluer un produit · Demander des informations | Comparer deux offres à partir de commentaires<br>Reconstituer une demande de retour<br>Expliquer une erreur sur un ticket de caisse<br>**Compréhension orale** — Identifier la condition de remboursement annoncée<br>**Compréhension écrite** — Vérifier le délai de retour sur une facture<br>**Production orale** — Expliquer un défaut au vendeur<br>**Production écrite** — Rédiger un avis sur un produit |

### 2. C’est un ticket commun pour le parking et le tram ?

**Choisir un moyen de transport** · `a2-l02` · Sommaire A2 p. 1 (imprimée 5) · Leçon annoncée p. 17–22 · [Guide, p. 78–80](programme-fle-guides.pdf#page=78) · [Situation, p. 26](fiches-fle-eleves.pdf#page=26)

**[Trois dossiers de vocabulaire](dossiers-fle.md#a2--les-achats-les-transports-le-logement-et-les-démarches)** — Se déplacer en voiture, prendre les transports en commun et louer un véhicule.

**Mise en route** — Donner un billet à une personne et l’annonce d’une interruption à l’autre. La première demande où monter et si son billet reste valable. La seconde indique le changement avec « venir de » et donne le nouveau départ.

**À rejouer** — Changer l’heure du rendez-vous ou la taille du véhicule. Demander un message court avec la cause du changement, la solution choisie et l’heure d’arrivée. Le destinataire doit pouvoir agir sans autre renseignement.

**Présentation** — Une amie attend à la station Victor Hugo pour rejoindre un atelier. Des travaux changent le trajet.

#### Guide pédagogique · Modifier un trajet et prévenir une amie

**Objectif de la leçon** — Je peux modifier un trajet et prévenir une amie.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Un plan simplifié du métro et un ticket fictif
- **Document à donner** — Atelier à 14 h • rendez-vous à la station Victor Hugo • ligne 5
- **Questions sur le document** — Quand commence l’atelier ? Où ton amie t’attend-elle ?
- **Message à lire à voix haute, enseignant uniquement** — La station Victor Hugo est fermée pour travaux. Un bus la remplace à la sortie de droite. Le même ticket reste valable.
- **Questions après écoute** — Comment rejoindre le bus ? Ton ticket est-il encore valable ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Modifier un trajet et prévenir une amie. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Les travaux, le remplacement, la sortie, valable. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Identifier l’heure de l’atelier et le rendez-vous initial. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Repérer le remplacement, la sortie et la validité du ticket. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | La station vient de fermer. Le bus vient d’arriver. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Prévenir l’amie par SMS. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le voyageur demande à l’agent où prendre le bus et vérifie si son ticket convient. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Transposer à un tram suisse interrompu et convenir d’un autre lieu. |

- **Aide ciblée** — Suivre sur le plan l’ancien trajet puis le nouveau.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — L’amie peut rejoindre le bon arrêt et sait qu’elle conserve le ticket.
- **Trace possible, à montrer après le premier essai** — La station vient de fermer. Retrouvons-nous à l’arrêt du bus de remplacement, sortie de droite. Garde ton ticket.
- **Parcours complémentaire existant** — Adapter un trajet en métro (`gram-parcours-travaux-metro-a2`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le passé récent | Le tram vient de partir. | La station … de fermer. → **vient** | Annonce un changement qui vient de se produire. |

**Dialogue** — Le bus est arrivé à l’instant. Que dis-tu ? · Une réponse possible est « Le bus vient d’arriver. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 2 directs · 2 appuis · 2 renvois / Communication guidée · 1 direct · 2 appuis. Voir `a2-l02` dans l’inventaire.

**Suite de la relecture** — Faire reconnaître ce qui vient de changer. Tester un quai fermé et un nouveau point de départ.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Voiture · Transports en commun · Location de voiture | Associer les titres de transport aux trajets<br>Relier les mots de la location aux documents<br>Identifier la ligne, le quai et le retard annoncé |
| **Grammaire** | Passé récent | Construire « venir de » avec un infinitif<br>Transformer un départ en événement tout récent |
| **Communication** | Comprendre des informations de transport et des conditions de location · Demander des informations · Donner des conseils ou des explications | Comparer deux itinéraires<br>Proposer une solution en cas de travaux<br>Annoncer un retard et proposer un autre trajet<br>**Compréhension orale** — Repérer la ligne interrompue et la solution annoncée<br>**Compréhension écrite** — Vérifier les conditions de location d’une voiture<br>**Production orale** — Conseiller un trajet en expliquant son choix<br>**Production écrite** — Prévenir un ami d’un changement d’itinéraire |

### 3. Les nouveaux locataires vont emménager demain.

**Chercher un logement et déménager** · `a2-l03` · Sommaire A2 p. 1 (imprimée 5) · Leçon annoncée p. 23–28 · [Guide, p. 81–83](programme-fle-guides.pdf#page=81) · [Situation, p. 27](fiches-fle-eleves.pdf#page=27)

**[Trois dossiers de vocabulaire](dossiers-fle.md#a2--les-achats-les-transports-le-logement-et-les-démarches)** — Trouver une location, visiter un appartement et organiser un déménagement.

**Mise en route** — Partager les annonces. Une personne connaît le budget et ses horaires, l’autre connaît les charges et les dates de visite. Faire calculer le montant mensuel avant de choisir un logement. Lors de la visite, chaque élève doit vérifier deux besoins.

**À rejouer** — Annoncer que le camion arrive en retard. Distribuer les nouveaux horaires des amis et de l’ascenseur. Faire expliquer au futur proche qui va porter les meubles et ce que le groupe va reporter.

**Présentation** — Une personne cherche un studio. Elle travaille le matin et doit préparer son dossier.

#### Guide pédagogique · Confirmer la visite d’un appartement

**Objectif de la leçon** — Je peux confirmer la visite d’un appartement.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une annonce, un plan d’immeuble et deux créneaux
- **Document à donner** — Studio au rez-de-chaussée • contact Mme Norin • attendre devant l’entrée
- **Questions sur le document** — Qui contacter ? Où faut-il attendre ?
- **Message à lire à voix haute, enseignant uniquement** — Demain, vous pouvez visiter à 10 h ou à 16 h. Prenez votre dossier et téléphonez si vous êtes en retard.
- **Questions après écoute** — Quelle heure peux-tu choisir ? Que dois-tu apporter ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Confirmer la visite d’un appartement. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La visite, le dossier, le rez-de-chaussée, l’entrée. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Identifier le contact et le lieu exact de rencontre. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Retenir le créneau compatible et la pièce à apporter. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je vais visiter le studio. Je vais préparer mon dossier. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Confirmer la visite à la gardienne. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La candidate vérifie l’heure et demande où attendre. La gardienne indique le lieu et rappelle le dossier. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Après le déménagement, signaler une panne à la régie et convenir d’un passage. |

- **Aide ciblée** — Distinguer les cartes « je vais » et « je dois apporter ».
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La visite est confirmée demain à 16 h devant l’entrée. Le dossier est prévu.
- **Trace possible, à montrer après le premier essai** — Bonjour Madame Norin, je confirme la visite demain à 16 h. Je vais attendre devant l’entrée avec mon dossier.
- **Parcours complémentaire existant** — Préparer la visite d’un logement (`gram-parcours-visiter-studio-a2`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le futur proche | Je vais chercher la clé. | Demain, je … visiter un studio. → **vais** | Annonce ton prochain projet de déménagement. |

**Dialogue** — Tu travailles le matin. Visite à 10 h ou 16 h ? · Une réponse possible est « Je vais venir à 16 h. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 3 renvois / Communication guidée · 1 direct. Voir `a2-l03` dans l’inventaire.

**Suite de la relecture** — Isoler le futur proche des banques mixtes. Relier l’horaire de visite aux disponibilités.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Location · Appartement · Déménagement | Décoder les mots d’une annonce<br>Classer les objets à emballer par pièce<br>Associer les tâches domestiques aux pièces<br>Reconnaître les mots d’un avis de la régie |
| **Grammaire** | Futur proche | Associer une forme de « aller » à un infinitif<br>Transformer un projet au futur proche<br>Dire qui va faire chaque tâche |
| **Communication** | Comprendre une petite annonce · Se familiariser avec les formalités · Demander et donner des renseignements · Proposer et donner de l’aide pour un déménagement | Préparer la visite d’un studio<br>Répartir les tâches du déménagement<br>Signaler un problème à la régie et proposer une solution au voisin<br>**Compréhension orale** — Relever le loyer et la date de disponibilité<br>**Compréhension écrite** — Choisir une annonce selon trois critères<br>**Production orale** — Demander des renseignements et proposer son aide<br>**Production écrite** — Écrire au propriétaire pour fixer une visite |

### 4. Je voudrais renouveler mon titre de séjour.

**Les démarches administratives** · `a2-l04` · Sommaire A2 p. 1 (imprimée 5) · Leçon annoncée p. 29–34 · [Guide, p. 84–86](programme-fle-guides.pdf#page=84) · [Situation, p. 28](fiches-fle-eleves.pdf#page=28)

**[Quatre dossiers de vocabulaire](dossiers-fle.md#a2--les-achats-les-transports-le-logement-et-les-démarches)** — Annoncer son arrivée à la commune, renouveler un titre de séjour, ouvrir et utiliser un compte et choisir un abonnement de téléphone.

**Mise en route** — Donner une convocation fictive et des copies anonymes. Trier les pièces sous trois étiquettes intitulées « J’ai déjà envoyé », « Je dois encore préparer » et « Je garde chez moi ». Faire expliquer la différence entre la réception d’une demande et son acceptation. Situer le mot « préfecture » dans l’extrait français et rechercher le service compétent sur le courrier suisse.

**À rejouer** — L’agent signale qu’une copie est illisible. La personne indique ce qu’elle a envoyé et à quelle date, présente sa preuve et demande comment compléter son dossier. Réutiliser cette démarche avec une facture ou un relevé fictif. Les consignes des documents s’appliquent uniquement à l’exercice.

**Présentation** — La commune fictive demande un justificatif. La personne veut conserver une preuve de son envoi.

#### Guide pédagogique · Annoncer un changement d’adresse

**Objectif de la leçon** — Je peux annoncer un changement d’adresse.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Un avis communal, une enveloppe et un justificatif fictif
- **Document à donner** — Service de la population • envoyer une copie du bail à la commune avant vendredi
- **Questions sur le document** — Quel document faut-il envoyer ? À qui et avant quel jour ?
- **Message à lire à voix haute, enseignant uniquement** — Nous avons reçu le formulaire, mais la copie du bail manque. Vous pouvez la déposer au guichet ou l’envoyer par la poste.
- **Questions après écoute** — Qu’est-ce qui manque encore ? Comment le transmettre ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Annoncer un changement d’adresse. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La commune, le bail, la copie, la réception. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Distinguer le destinataire, le document et le délai. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Séparer ce qui est déjà reçu de ce qui manque. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | J’ai envoyé le formulaire. J’ai gardé une copie. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Demander une confirmation de réception. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | L’usager demande comment obtenir une preuve. L’agent de la poste explique les possibilités du jeu. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Remplacer le bail par une attestation de cours et retrouver le bon service. |

- **Aide ciblée** — Trier les papiers en deux piles, reçu et manquant.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La demande concerne la copie du bail et précise la preuve recherchée.
- **Trace possible, à montrer après le premier essai** — Bonjour, j’ai envoyé la copie du bail à la commune. Pouvez-vous me confirmer la réception ? Merci.
- **Parcours complémentaire existant** — Envoyer une lettre recommandée (`gram-parcours-lettre-recommandee-a2`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le passé composé avec avoir | J’ai retiré de l’argent au distributeur. | La commune … reçu le formulaire. → **a** | Indique quel document tu as envoyé. |

**Dialogue** — Tu veux savoir si ta lettre est arrivée. · Une réponse possible est « Avez-vous reçu ma lettre ? »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 1 appui · 1 renvoi / Communication guidée · 1 appui. Voir `a2-l04` dans l’inventaire.

**Suite de la relecture** — Isoler avoir comme auxiliaire. Vérifier le justificatif à joindre et les deux modes d’envoi.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Mairie · Préfecture · Banque · Abonnement téléphonique | Associer une démarche au bon service<br>Classer les documents à fournir<br>Distinguer commune, canton et Confédération<br>Associer les trois pouvoirs à des actions simples |
| **Grammaire** | Passé composé avec avoir | Choisir la forme de « avoir »<br>Compléter le récit d’une démarche au passé composé<br>Dire ce que l’on a déjà fait à la commune |
| **Communication** | Comprendre des règles et procédures · Comprendre ses droits · Formuler une demande simple · S’informer sur ses droits | Ordonner les étapes d’une demande<br>Formuler une question sur ses droits<br>Annoncer un changement d’adresse au bon guichet<br>**Compréhension orale** — Noter les pièces demandées au guichet<br>**Compréhension écrite** — Vérifier la procédure sur une notice<br>**Production orale** — Expliquer une démarche déjà effectuée<br>**Production écrite** — Demander une confirmation par courriel |

### 5. Tu regardes les infos sur quelle chaîne ?

**L’actualité et les repères historiques** · `a2-l05` · Sommaire A2 p. 1 (imprimée 5) · Leçon annoncée p. 35–40 · [Guide, p. 87–89](programme-fle-guides.pdf#page=87) · [Situation, p. 29](fiches-fle-eleves.pdf#page=29)

**Présentation** — Une classe prépare une sortie sur l’histoire suisse. Une ancienne annonce circule encore.

**Sous-thèmes du générateur** — Le reportage au marché · L’exposition déplacée

#### Guide pédagogique · Corriger une information sur une exposition

**Objectif de la leçon** — Je peux corriger une information sur une exposition.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une frise de deux dates, une affiche et un message rectificatif
- **Document à donner** — Exposition « La ville autrefois » • samedi à 10 h • ancienne gare • photos de 1900 et de 1950
- **Questions sur le document** — Quelles dates concernent les photos ? Quand est la visite ?
- **Message à lire à voix haute, enseignant uniquement** — L’exposition est arrivée à la bibliothèque. Elle est ouverte samedi dès 11 h. Les photos de la gare sont toujours présentées.
- **Questions après écoute** — Où et à quelle heure faut-il se retrouver maintenant ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Corriger une information sur une exposition. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La frise, autrefois, déplacer, l’exposition. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Distinguer les dates des photos de celle de la visite. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Relever le nouveau lieu et la nouvelle heure. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | L’exposition est arrivée à la bibliothèque. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Un élève explique ce qui a changé. Son partenaire vérifie le lieu puis ajoute un avis sur une photo. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Envoyer un rectificatif à la classe. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | À partir d’une autre frise, faire un bulletin sur une rue qui a changé. |

- **Aide ciblée** — Placer les photos sur la frise et la visite sur le calendrier.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La classe se rend à la bibliothèque samedi à 11 h. Les dates historiques restent distinctes.
- **Trace possible, à montrer après le premier essai** — L’exposition est arrivée à la bibliothèque. Rendez-vous samedi à 11 h, et non à la gare.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le passé composé avec être | La télécommande est tombée. | Le guide … arrivé à la bibliothèque. → **est** | Annonce l’arrivée de deux personnes. |

**Dialogue** — La visite passe de 10 h à 11 h. Préviens Léa. · Une réponse possible est « La visite commencera à 11 h. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 3 directs · 5 appuis / Communication guidée · 3 directs. Voir `a2-l05` dans l’inventaire.

**Suite de la relecture** — Faire varier le sujet pour l’accord. Comparer deux annonces sur l’exposition avant et après le changement.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Presse · Télévision · Radio · Internet | Classer les médias et leurs rubriques<br>Associer un titre à une image d’actualité<br>Lire les dates d’une frise de l’histoire suisse |
| **Grammaire** | Passé composé avec être | Conjuguer avec « être » au passé composé<br>Accorder le participe passé avec le sujet |
| **Communication** | Lire, écouter ou regarder les informations · Comprendre des informations générales · Rapporter et apprécier un fait divers · Commenter un article et dire si l’on est d’accord | Distinguer un fait et un avis<br>Ordonner les étapes d’un fait divers<br>Raconter un changement à partir de deux images datées<br>**Compréhension orale** — Retrouver le lieu et le moment d’un événement<br>**Compréhension écrite** — Associer un résumé à un article court<br>**Production orale** — Rapporter une information et donner son avis<br>**Production écrite** — Rédiger un commentaire de quelques lignes |

### 6. Ça te dit de venir pique-niquer ?

**Inviter et répondre à une invitation** · `a2-l06` · Sommaire A2 p. 2 (imprimée 6) · Leçon annoncée p. 41–46 · [Guide, p. 90–92](programme-fle-guides.pdf#page=90) · [Situation, p. 30](fiches-fle-eleves.pdf#page=30)

**Présentation** — Un voisin invite la classe à un pique-nique. L’élève ne peut arriver qu’à midi.

**Sous-thèmes du générateur** — Pique-nique entre amis · Répondre au comité

#### Guide pédagogique · Répondre à une invitation selon le destinataire

**Objectif de la leçon** — Je peux répondre à une invitation selon le destinataire.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une invitation amicale et une formule d’appel formelle
- **Document à donner** — Pique-nique dimanche à 11 h • parc du Lac • merci de confirmer au comité
- **Questions sur le document** — À qui répondre ? Quelle est l’heure proposée ?
- **Message à lire à voix haute, enseignant uniquement** — Nous déjeunons à midi. Si vous arrivez après 11 h, rejoignez-nous près du kiosque. Une boisson serait bienvenue.
- **Questions après écoute** — Où rejoindre le groupe à midi ? Que peux-tu apporter ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Répondre à une invitation selon le destinataire. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le comité, inviter, rejoindre, remercier. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Reconnaître l’organisateur et l’heure proposée. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier le lieu précis et ce que l’on peut apporter. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Tu viens à midi ? Pourriez-vous me dire où vous serez ? Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | L’invité demande à son voisin où aller, puis s’adresse au comité avec une formule adaptée. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Répondre au comité en précisant l’arrivée. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Refuser l’invitation à un ami et proposer une autre rencontre. |

- **Aide ciblée** — Utiliser une carte « tu » avec le voisin et « vous » avec le comité.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le message est poli et donne midi, le kiosque et la contribution.
- **Trace possible, à montrer après le premier essai** — Bonjour, merci pour l’invitation. Je ne pourrai venir qu’à midi. Puis-je vous retrouver au kiosque avec une boisson ?

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Questions formelles et informelles | Tu viens au pique-nique ? | Tu … au parc dimanche ? → **viens** | Invite un ami puis une responsable. |

**Dialogue** — Demande au comité si tu peux venir à midi. · Une réponse possible est « Puis-je vous rejoindre à midi ? »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · À rechercher / Communication guidée · À rechercher. Voir `a2-l06` dans l’inventaire.

**Suite de la relecture** — Réécrire la même invitation à un ami et à une responsable. Autoriser plusieurs formulations polies.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Inviter · Réagir à une invitation · Recevoir ses invités · Assister à un événement | Classer les formules selon le destinataire<br>Associer un événement aux préparatifs |
| **Grammaire** | Questions formelles et informelles | Passer d’une question familière à une question formelle<br>Reformuler avec « est-ce que » |
| **Communication** | Reconnaître le contexte formel ou informel · S’informer sur un usage comme le cadeau à offrir · Inviter et préciser l’heure ou l’adresse · Remercier, refuser et s’excuser | Choisir le ton d’une invitation<br>Compléter un refus avec une excuse<br>**Compréhension orale** — Identifier ce que les invités doivent apporter<br>**Compréhension écrite** — Comparer une invitation amicale et une invitation officielle<br>**Production orale** — Inviter quelqu’un et préciser le lieu<br>**Production écrite** — Remercier et décliner une invitation |

### 7. Aujourd’hui il y a une soirée salsa !

**Faire de nouvelles rencontres** · `a2-l07` · Sommaire A2 p. 2 (imprimée 6) · Leçon annoncée p. 47–52 · [Guide, p. 93–95](programme-fle-guides.pdf#page=93) · [Situation, p. 31](fiches-fle-eleves.pdf#page=31)

**Présentation** — Une personne veut pratiquer le français et cherche une rencontre ouverte aux débutants.

**Sous-thèmes du générateur** — Premiers pas de salsa · Le café des langues

#### Guide pédagogique · Rejoindre un groupe de conversation

**Objectif de la leçon** — Je peux rejoindre un groupe de conversation.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux annonces et des cartes de langues et de loisirs
- **Document à donner** — Café des langues • mardi 18 h • tous niveaux. Club de débat • jeudi 19 h • niveau avancé.
- **Questions sur le document** — Quel groupe convient à une personne qui débute ? Quand ?
- **Message à lire à voix haute, enseignant uniquement** — Le café a lieu à la médiathèque. L’entrée est gratuite. Venez avec une idée de loisir à partager.
- **Questions après écoute** — Où a lieu la rencontre ? Combien coûte-t-elle ? Que préparer ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Rejoindre un groupe de conversation. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le groupe, débuter, gratuit, la médiathèque. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Sélectionner le groupe compatible et son horaire. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Repérer le lieu, le coût et la préparation attendue. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je vais à la médiathèque. J’y vais mardi. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Une nouvelle personne se présente et demande si elle peut venir. L’animateur lui demande un loisir. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Rédiger une demande de participation. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | L’activité se déplace dans un centre de quartier. Reprendre le nouveau lieu avec « y ». |

- **Aide ciblée** — Souligner le lieu puis le remplacer par une carte « y ».
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le message propose le groupe du mardi et cite un loisir. Le partenaire comprend où « y » renvoie.
- **Trace possible, à montrer après le premier essai** — Bonjour, je voudrais rejoindre le café des langues. J’y viendrai mardi à 18 h. J’aime la randonnée.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le pronom y pour parler d’un lieu | Je vais au bal. J’y danse. | Tu vas à la médiathèque ? Oui, j’… vais. → **y** | Accepte une invitation en utilisant « y ». |

**Dialogue** — Tu débutes. Quel groupe te convient ? · Une réponse possible est « Je vais au café ouvert à tous les niveaux. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 4 directs · 1 renvoi / Communication guidée · À rechercher. Voir `a2-l07` dans l’inventaire.

**Suite de la relecture** — Séparer les reprises de lieu avec y des quantités avec en. Comparer débutant et avancé.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Rencontres · Loisirs · Réseaux sociaux | Relier les loisirs aux annonces<br>Repérer les rubriques d’un profil fictif<br>Identifier les langues parlées dans un groupe |
| **Grammaire** | Pronom y | Identifier le lieu repris par « y »<br>Remplacer un complément de lieu par « y » |
| **Communication** | Identifier le type d’annonce sur un réseau social · Repérer ce qui peut se dire selon le contexte · Parler de soi et s’informer sur les autres · S’inscrire sur une application de rencontres amicales | Choisir une question adaptée à une première rencontre<br>Associer un profil à une sortie<br>Présenter ses langues et poser la question à un interlocuteur<br>**Compréhension orale** — Repérer les intérêts communs de deux personnes<br>**Compréhension écrite** — Identifier le but d’une annonce de groupe<br>**Production orale** — Se présenter et poser deux questions à un participant<br>**Production écrite** — Compléter un profil fictif pour rejoindre une activité |

### 8. On mangera et on dansera dehors !

**Organiser une fête ou une sortie** · `a2-l08` · Sommaire A2 p. 2 (imprimée 6) · Leçon annoncée p. 53–58 · [Guide, p. 96–98](programme-fle-guides.pdf#page=96) · [Situation, p. 32](fiches-fle-eleves.pdf#page=32)

**Présentation** — La classe attend 24 personnes et dispose de 80 CHF. Il faut annoncer un choix réaliste.

**Sous-thèmes du générateur** — Préparer la fête · Réserver une salle

#### Guide pédagogique · Choisir une salle pour la fête de classe

**Objectif de la leçon** — Je peux choisir une salle pour la fête de classe.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux offres de salle, un calendrier et des cartes de rôles
- **Document à donner** — Salle A • 20 places • 50 CHF. Salle B • 30 places • 75 CHF. Vendredi dès 17 h.
- **Questions sur le document** — Quelle salle convient au groupe et au budget ?
- **Message à lire à voix haute, enseignant uniquement** — La salle B est disponible à partir de 18 h seulement. Vous devrez ranger les tables après la fête.
- **Questions après écoute** — À partir de quelle heure est-elle libre ? Que faire après la fête ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Choisir une salle pour la fête de classe. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La capacité, louer, le budget, ranger. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Comparer capacité et prix avec les contraintes. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Adapter l’heure et prévoir la tâche finale. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Nous arriverons à 18 h. Nous rangerons les tables. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le comité négocie avec la responsable de salle. Chacun confirme un élément du programme. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Annoncer au groupe la salle et le programme. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Comparer deux offres de sortie scolaire en tenant compte du prix et du nombre de places. |

- **Aide ciblée** — Placer 24 jetons et 80 CHF fictifs sur les offres pour tester le choix.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La salle B respecte la capacité et le prix. L’heure de 18 h est transmise.
- **Trace possible, à montrer après le premier essai** — La fête aura lieu vendredi à 18 h dans la salle B. Nous rangerons les tables ensemble.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le futur simple | Je préparerai le cadeau. | Vendredi, on … dans la salle B. → **dansera** | Annonce une tâche après la fête. |

**Dialogue** — Nous sommes 24. Quelle salle est assez grande ? · Une réponse possible est « Nous prendrons la salle B de 30 places. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 3 directs · 3 appuis / Communication guidée · À rechercher. Voir `a2-l08` dans l’inventaire.

**Suite de la relecture** — Coupler capacité, budget et disponibilité. Faire annoncer la décision au futur simple.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Événements · Lieux · Cadeaux | Associer les lieux aux événements<br>Classer les cadeaux selon les goûts<br>Lire les tarifs et les horaires d’une sortie scolaire |
| **Grammaire** | Futur simple | Relier les sujets aux formes du futur simple<br>Réécrire le programme au futur<br>Annoncer le programme de la sortie au futur |
| **Communication** | Parler d’un événement et donner des détails · Organiser son programme · Contacter un établissement et expliquer le but de la fête · Proposer d’organiser une fête | Remettre les préparatifs dans l’ordre<br>Compléter un appel de réservation de salle<br>Comparer deux offres et annoncer le choix de la classe<br>**Compréhension orale** — Relever la capacité et le prix d’une salle<br>**Compréhension écrite** — Comparer deux propositions de salle<br>**Production orale** — Présenter un programme et répartir les tâches<br>**Production écrite** — Envoyer les détails pratiques aux invités |

### 9. C’est une fête que nous organisons en fin d’année.

**Participer à la vie scolaire** · `a2-l09` · Sommaire A2 p. 2 (imprimée 6) · Leçon annoncée p. 59–64 · [Guide, p. 99–101](programme-fle-guides.pdf#page=99) · [Situation, p. 33](fiches-fle-eleves.pdf#page=33)

**Présentation** — Une personne accompagne un élève qui a besoin d’aide pour ses devoirs. Elle doit comprendre un avis de l’école.

**Sous-thèmes du générateur** — La vente de livres · L’aide aux devoirs

#### Guide pédagogique · Préparer une rencontre à l’école

**Objectif de la leçon** — Je peux préparer une rencontre à l’école.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Un agenda, une invitation et un formulaire fictif
- **Document à donner** — Rencontre des familles • mardi à 17 h • salle 6 • inscription à l’aide aux devoirs sur place
- **Questions sur le document** — À quoi sert la rencontre ? À quoi peut-on s’inscrire ?
- **Message à lire à voix haute, enseignant uniquement** — La salle 6 est fermée. Venez en salle 8 avec l’agenda. La personne qui organise les révisions sera là.
- **Questions après écoute** — Où faut-il aller ? Que faut-il apporter ? Qui sera là ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Préparer une rencontre à l’école. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | L’agenda, les révisions, le formulaire, la rencontre. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Identifier le but de la réunion et la possibilité d’inscription. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Corriger la salle, relever l’objet et le contact utiles. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Voici la personne qui aide. Voici le formulaire que je dois remplir. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | L’accompagnant demande comment s’inscrire. L’école explique une règle et vérifie la disponibilité. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Confirmer sa présence et demander un renseignement. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Lire une convocation d’examen et demander quand et où seront communiqués les résultats. |

- **Aide ciblée** — Relier « qui » à la personne et « que » au document de l’exemple.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le message actualise la salle, indique l’agenda et comporte une question utile.
- **Trace possible, à montrer après le premier essai** — Bonjour, je viendrai mardi à 17 h en salle 8 avec l’agenda. Qui organise les révisions ?

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Les pronoms relatifs qui et que | Voici le cartable que je cherche. | Voici la personne … organise les révisions. → **qui** | Décris la personne qui aide les élèves. |

**Dialogue** — Qui organise les révisions ? · Une réponse possible est « C’est la dame qui aide les élèves. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 4 directs · 5 appuis / Communication guidée · À rechercher. Voir `a2-l09` dans l’inventaire.

**Suite de la relecture** — Distinguer qui fait l’action et ce que l’on apporte avec deux phrases reliées.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | École · Administration · Lieux et activités autour de l’école · Personnes | Associer les personnes à leurs fonctions<br>Repérer les lieux sur un plan de l’école<br>Lire un agenda de révision et une convocation<br>Identifier les pièces d’une inscription et les résultats d’un examen |
| **Grammaire** | Pronoms relatifs qui et que | Choisir « qui » ou « que »<br>Réunir deux phrases sur une activité scolaire<br>Décrire la personne qui aide ou le document que l’on doit apporter |
| **Communication** | Comprendre les règles de vie et le rôle des parents · S’informer sur les activités après la classe · Intervenir comme parent d’élève | Relier une situation au bon interlocuteur<br>Poser une question sur une activité après la classe<br>Demander de l’aide pour un devoir et proposer une règle de respect<br>**Compréhension orale** — Noter les consignes d’une enseignante<br>**Compréhension écrite** — Identifier un résultat et la suite à donner sur un avis scolaire<br>**Production orale** — Demander une précision lors d’une réunion<br>**Production écrite** — Écrire un mot à l’école |

### 10. On voudrait se rendre utiles dans une association.

**S’engager dans une association** · `a2-l10` · Sommaire A2 p. 2 (imprimée 6) · Leçon annoncée p. 65–70 · [Guide, p. 102–104](programme-fle-guides.pdf#page=102) · [Situation, p. 34](fiches-fle-eleves.pdf#page=34)

**Présentation** — Une famille donne des objets. Le vélo a un pneu à changer et l’association refuse certains dons.

**Sous-thèmes du générateur** — Trier les vêtements · Proposer un don

#### Guide pédagogique · Organiser un don à une association

**Objectif de la leçon** — Je peux organiser un don à une association.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Des cartes d’objets et un horaire de collecte
- **Document à donner** — Collecte samedi de 10 h à midi • atelier du quartier • vélo, livres, deux chaises à proposer
- **Questions sur le document** — Où et quand peux-tu déposer les objets ?
- **Message à lire à voix haute, enseignant uniquement** — Nous prenons les vélos à réparer et les livres. Notre local est plein pour les meubles. Signalez toute réparation à l’arrivée.
- **Questions après écoute** — Quels objets peux-tu apporter ? Que faut-il signaler ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Organiser un don à une association. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La collecte, le don, le pneu, réparer. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer le lieu et l’intervalle de dépôt. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Trier les objets acceptés et noter le défaut à signaler. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je me suis renseignée. Nous nous sommes inscrits. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Annoncer le dépôt et l’état du vélo. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La donatrice explique sa démarche. Le bénévole vérifie les objets et demande l’état du vélo. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Lire l’invitation à une assemblée et expliquer comment participer à un vote fictif. |

- **Aide ciblée** — Faire trier trois cartes sous « accepté » et « refusé ».
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le dépôt respecte l’horaire, exclut les chaises et signale le pneu à changer.
- **Trace possible, à montrer après le premier essai** — Bonjour, je me suis renseignée. Je passerai samedi à 11 h avec les livres et le vélo. Un pneu est à changer.
- **Parcours complémentaire existant** — Donner des objets à une association (`gram-parcours-donner-objets-a2`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Se renseigner au passé composé | Je me suis inscrite à l’aide aux devoirs. | Paul … renseigné sur les dons. → **s’est** | Raconte ton inscription à une activité. |

**Dialogue** — Le vélo a un pneu usé. Que dois-tu signaler ? · Une réponse possible est « Il faut changer un pneu du vélo. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 5 directs · 1 appui / Communication guidée · 1 appui. Voir `a2-l10` dans l’inventaire.

**Suite de la relecture** — Raconter l’inscription et le don. Limiter l’accord aux exemples effectivement expliqués.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | S’engager · Motivation · Vie associative | Associer une cause à une association<br>Classer les actions de bénévolat<br>Distinguer adhésion, bénévolat, vote et participation |
| **Grammaire** | Passé composé avec les verbes pronominaux | Reconstituer un verbe pronominal au passé composé<br>Raconter une inscription au passé |
| **Communication** | Identifier des types d’associations · Comprendre les objectifs d’une mission · Exprimer son intérêt pour une cause ou un projet · Parler de son expérience | Relier une motivation à une mission<br>Préparer un échange avec une association<br>Comprendre une invitation à voter et exprimer un choix<br>**Compréhension orale** — Identifier les tâches confiées aux bénévoles<br>**Compréhension écrite** — Choisir une mission à partir de sa description<br>**Production orale** — Expliquer son intérêt et raconter une expérience<br>**Production écrite** — Proposer son aide pour une collecte |

### 11. On y mange quels types de plats ?

**Parler de cuisine et de restaurants** · `a2-l11` · Sommaire A2 p. 3 (imprimée 7) · Leçon annoncée p. 71–76 · [Guide, p. 105–107](programme-fle-guides.pdf#page=105) · [Situation, p. 35](fiches-fle-eleves.pdf#page=35)

**Présentation** — Un groupe sort à midi. Une participante doit repartir à 13 h et cherche un repas sans viande.

**Sous-thèmes du générateur** — Le menu végétarien · Déjeuner en une heure

#### Guide pédagogique · Conseiller un restaurant à un groupe

**Objectif de la leçon** — Je peux conseiller un restaurant à un groupe.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux menus, un horaire et une ligne du temps
- **Document à donner** — Café du Parc • plat végétarien • service dès 12 h. Auberge • buffet dès 13 h.
- **Questions sur le document** — Quel restaurant semble convenir au groupe ? Pourquoi ?
- **Message à lire à voix haute, enseignant uniquement** — Au Café du Parc, le plat végétarien est disponible depuis lundi. À midi, il sera prêt dans vingt minutes.
- **Questions après écoute** — Depuis quand le plat est-il proposé ? Combien de temps faut-il attendre ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Conseiller un restaurant à un groupe. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La commande, le délai, disponible, le service. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Éliminer l’offre incompatible avec l’heure de départ. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Distinguer la date de lancement et le délai d’attente. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Ce plat existe depuis lundi. Il sera prêt dans vingt minutes. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Un client demande quand le plat sera servi. Le serveur explique le délai, puis le client conseille le groupe. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Recommander un restaurant dans un message. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | La cuisine annonce un délai d’une heure. Renégocier la commande et proposer une solution. |

- **Aide ciblée** — Matérialiser le délai de vingt minutes à partir de midi.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La proposition tient compte du repas sans viande et du départ avant 13 h.
- **Trace possible, à montrer après le premier essai** — Je propose le Café du Parc. À midi, le plat sans viande sera prêt dans vingt minutes. Nous pourrons partir avant 13 h.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Depuis, pendant, il y a et dans | J’ai égoutté les pâtes il y a 2 minutes. | Ce plat est au menu … lundi. → **depuis** | Annonce dans combien de temps le plat sera prêt. |

**Dialogue** — Il est midi. Le plat sera prêt dans 20 minutes. · Une réponse possible est « On pourra manger à 12 h 20. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 3 directs · 2 appuis / Communication guidée · À rechercher. Voir `a2-l11` dans l’inventaire.

**Suite de la relecture** — Relier chaque durée à un début ou à un délai. Contrôler pendant, depuis, il y a et dans.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Spécialités · Commander · Choisir un produit · Préparer une recette | Associer les gestes de cuisine aux images<br>Relier les spécialités à leur description |
| **Grammaire** | Indicateurs pendant, depuis, il y a, dans | Placer des événements sur une ligne du temps<br>Choisir « pendant », « depuis », « il y a » ou « dans » |
| **Communication** | Comprendre des informations sur un restaurant et les conditions de commande · Comprendre et expliquer l’origine et la recette d’un plat · Présenter et conseiller un restaurant | Ordonner les étapes d’une préparation<br>Comparer les conditions de commande<br>**Compréhension orale** — Repérer le délai de livraison annoncé<br>**Compréhension écrite** — Identifier les ingrédients et l’origine d’un plat<br>**Production orale** — Conseiller un restaurant et expliquer son choix<br>**Production écrite** — Écrire une recette courte |

### 12. Je peux m’inscrire pour samedi prochain ?

**S’inscrire à une activité de loisir** · `a2-l12` · Sommaire A2 p. 3 (imprimée 7) · Leçon annoncée p. 77–82 · [Guide, p. 108–110](programme-fle-guides.pdf#page=108) · [Situation, p. 36](fiches-fle-eleves.pdf#page=36)

**Présentation** — Une élève souhaite essayer une activité après les cours sans acheter de matériel.

**Sous-thèmes du générateur** — Atelier de poterie · Essayer la peinture

#### Guide pédagogique · Demander une séance d’essai

**Objectif de la leçon** — Je peux demander une séance d’essai.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux offres de club et des cartes de matériel
- **Document à donner** — Peinture • mercredi 16 h • matériel prêté. Photo • jeudi 17 h • appareil personnel obligatoire.
- **Questions sur le document** — Quelle activité permet de ne pas acheter de matériel ?
- **Message à lire à voix haute, enseignant uniquement** — Il reste une place en peinture. Pour l’essai, réservez le matériel au secrétariat avant mardi.
- **Questions après écoute** — Où réserver le matériel et avant quel jour ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Demander une séance d’essai. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le prêt, la séance, le matériel, réserver. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer l’activité qui ne demande aucun achat. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier la place disponible et le délai de réservation. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je réserve le matériel. Je le réserve avant mardi. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | L’élève demande un essai. Le secrétariat demande quel matériel préparer et vérifie la date. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Demander une place et le prêt du matériel. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Le club ne prête plus de pinceaux. Les emprunter à une autre personne. |

- **Aide ciblée** — Remplacer « le matériel » par une étiquette mobile « le ».
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La demande vise la peinture du mercredi. Le prêt est demandé avant mardi.
- **Trace possible, à montrer après le premier essai** — Bonjour, je souhaite essayer la peinture mercredi à 16 h. Pouvez-vous me réserver le matériel ? Je le prendrai sur place.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Remplacer un nom par le, la, l’ ou les | Les échecs, je les découvre au club. | La place en peinture, je … réserve. → **la** | Reprends « les pinceaux » avec un pronom. |

**Dialogue** — Demande à emprunter les pinceaux mercredi. · Une réponse possible est « Pouvez-vous me les prêter mercredi ? »

**Anciennes ressources à examiner** — Vocabulaire · 1 appui / Grammaire · 4 directs · 1 renvoi / Communication guidée · 3 appuis. Voir `a2-l12` dans l’inventaire.

**Suite de la relecture** — Remplacer un objet défini par le, la, l’ ou les. Garder la personne qui prête visible.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Jeux · Compétences · Conditions de participation · Activités manuelles et artistiques | Associer les activités au matériel<br>Relier les compétences aux conditions de participation<br>Comparer les horaires et le matériel de deux clubs |
| **Grammaire** | Pronoms compléments d’objet direct (COD) | Retrouver le nom repris par un pronom<br>Remplacer un complément direct par « le », « la », « l’ » ou « les » |
| **Communication** | Comprendre les caractéristiques d’un jeu ou d’une activité et les conditions de participation · Comprendre une critique · Se renseigner · Exprimer son enthousiasme ou sa déception | Associer les avis aux ateliers<br>Compléter un dialogue d’inscription<br>Demander une séance d’essai après l’école<br>**Compréhension orale** — Noter les conditions annoncées pour participer<br>**Compréhension écrite** — Repérer les points positifs et négatifs d’une critique<br>**Production orale** — Se renseigner sur un atelier et réagir à la réponse<br>**Production écrite** — Écrire une demande d’inscription |

### 13. J’adore cuisiner ! Ça me détend.

**Les loisirs et le week-end** · `a2-l13` · Sommaire A2 p. 3 (imprimée 7) · Leçon annoncée p. 83–88 · [Guide, p. 111–113](programme-fle-guides.pdf#page=111) · [Situation, p. 37](fiches-fle-eleves.pdf#page=37)

**Présentation** — Une personne raconte une sortie et veut la proposer à un ami qui préfère les activités calmes.

**Sous-thèmes du générateur** — Cuisiner entre amis · Une sortie au calme

#### Guide pédagogique · Proposer une activité après le week-end

**Objectif de la leçon** — Je peux proposer une activité après le week-end.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux critiques courtes et des images de loisirs
- **Document à donner** — Film au cinéma • samedi soir • salle bruyante. Atelier dessin • dimanche matin • petit groupe.
- **Questions sur le document** — Que fait la personne samedi puis dimanche ?
- **Message à lire à voix haute, enseignant uniquement** — J’ai essayé les deux. À l’atelier, on peut dessiner à son rythme. Mon frère préfère le calme et il aimerait venir.
- **Questions après écoute** — Quelle activité convient au frère ? Pourquoi ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Proposer une activité après le week-end. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le loisir, l’atelier, le calme, proposer. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Remettre les deux activités dans l’ordre. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier la préférence du frère et l’activité compatible. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je propose l’atelier à mon frère. Je lui propose l’atelier. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Un ami raconte les deux sorties. L’autre pose une question et propose une activité au frère. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Recommander une sortie à un proche. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Inviter deux personnes avec des goûts différents et reprendre le complément avec « leur ». |

- **Aide ciblée** — Dessiner une flèche de « lui » vers le personnage concerné.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le destinataire comprend pour qui et pourquoi l’atelier est proposé.
- **Trace possible, à montrer après le premier essai** — Dimanche, j’ai aimé le dessin. Mon frère aime le calme. Je lui propose de venir à l’atelier.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| À qui ? Lui ou leur | Je lui prête ma guitare. | Mon frère aime rire. Je … propose un film. → **lui** | Propose un loisir à ton frère avec « lui ». |

**Dialogue** — Mon frère veut dessiner au calme. Que faire ? · Une réponse possible est « Je lui propose l’atelier de dessin au calme. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 5 directs · 1 renvoi / Communication guidée · À rechercher. Voir `a2-l13` dans l’inventaire.

**Suite de la relecture** — Contraster l’objet proposé et la personne destinataire. Faire varier lui et leur.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Pratiquer une activité · Exprimer son intérêt ou son désintérêt · Regarder un film ou une série | Classer les expressions de goût<br>Associer les loisirs aux compétences nécessaires<br>Classer les activités d’un week-end dans l’ordre |
| **Grammaire** | Pronoms compléments d’objet indirect (COI) | Repérer à qui on parle<br>Remplacer un complément indirect par « lui » ou « leur » |
| **Communication** | Comprendre les caractéristiques et un avis sur un livre, un film ou une série · Comprendre les compétences nécessaires · Décrire un loisir et des compétences · Proposer une activité | Associer un avis à une œuvre<br>Proposer une activité selon les goûts d’un ami<br>Raconter deux moments du week-end et relancer l’échange<br>**Compréhension orale** — Identifier le film préféré et la raison du choix<br>**Compréhension écrite** — Comparer deux avis sur une série<br>**Production orale** — Décrire un loisir et expliquer ce qu’il apporte<br>**Production écrite** — Recommander un livre ou un film à un proche |

### 14. Alors, tu passes de bonnes vacances ?

**Les vacances et les sorties** · `a2-l14` · Sommaire A2 p. 3 (imprimée 7) · Leçon annoncée p. 89–94 · [Guide, p. 114–116](programme-fle-guides.pdf#page=114) · [Situation, p. 38](fiches-fle-eleves.pdf#page=38)

**Présentation** — Une famille hésite entre la plage et un musée. Elle veut garder une solution en cas de mauvais temps.

**Sous-thèmes du générateur** — Du bateau au sentier · Vacances sous la pluie

#### Guide pédagogique · Préparer une sortie de vacances malgré la pluie

**Objectif de la leçon** — Je peux préparer une sortie de vacances malgré la pluie.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux cartes météo, un programme et un plan des lieux
- **Document à donner** — Plage • activité à 10 h. Musée • départ à 11 h • réservation avant 9 h.
- **Questions sur le document** — Quel est le programme ? Quand faut-il réserver le musée ?
- **Message à lire à voix haute, enseignant uniquement** — De fortes pluies sont annoncées pour toute la matinée. La visite du musée est maintenue. Il reste quatre places.
- **Questions après écoute** — Quel temps fera-t-il ? Combien de places reste-t-il ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Préparer une sortie de vacances malgré la pluie. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La réservation, la pluie, le départ, maintenir. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Identifier l’heure limite et les deux activités. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Repérer la météo et le nombre de places restantes. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | S’il pleut, nous irons au musée. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le groupe compare les possibilités. Une personne appelle pour réserver les trois places nécessaires. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Envoyer le programme et la condition. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Le soleil revient mais la plage est fermée. Prévoir une autre activité. |

- **Aide ciblée** — Aligner trois cartes, météo, réservation puis départ.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Les trois places sont demandées avant 9 h pour le départ de 11 h.
- **Trace possible, à montrer après le premier essai** — S’il pleut, nous irons au musée. Je réserve trois places avant 9 h. Départ à 11 h.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Si je change de programme | S’il fait chaud, je prendrai le parasol. | … pleut demain, on ira au musée. → **S’il** | Propose une autre activité en cas de pluie. |

**Dialogue** — Il pleut. Plage fermée et musée ouvert. Où aller ? · Une réponse possible est « S’il pleut, nous irons au musée. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 5 directs · 1 appui / Communication guidée · À rechercher. Voir `a2-l14` dans l’inventaire.

**Suite de la relecture** — Relier une condition réelle à une solution possible. Vérifier les heures d’inscription.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Tourisme · Plage · Activités sportives · Animations | Relier les activités aux équipements de plage<br>Classer les animations par lieu<br>Associer les activités de vacances aux prévisions météo |
| **Grammaire** | Condition | Associer une condition à sa conséquence<br>Compléter un projet de sortie avec « si » |
| **Communication** | Comprendre des informations touristiques et un récit simple · Se renseigner sur les activités et les visites · Raconter ses vacances | Choisir une visite selon la météo<br>Reconstituer un dialogue à l’office de tourisme<br>Présenter un programme de vacances et une autre possibilité<br>**Compréhension orale** — Repérer les changements dans le programme du jour<br>**Compréhension écrite** — Retrouver les étapes d’un récit de vacances<br>**Production orale** — Raconter une journée à la mer<br>**Production écrite** — Rédiger une carte postale |

### 15. Expliquer un souci de santé

**Expliquer un souci de santé** · `a2-l15` · Sommaire A2 p. 4 (imprimée 8) · Leçon annoncée p. 95–100 · [Guide, p. 117–119](programme-fle-guides.pdf#page=117) · [Situation, p. 39](fiches-fle-eleves.pdf#page=39)

**Présentation** — Nora a mal à une dent depuis hier. Son rendez-vous est annulé. Elle est disponible le matin.

**Sous-thèmes du générateur** — Le cabinet de garde · Chez le dentiste

#### Guide pédagogique · Décrire une douleur et déplacer un rendez-vous

**Objectif de la leçon** — Je peux décrire une douleur et déplacer un rendez-vous.

- **Point de départ** — Reprendre sans légende la silhouette A1.15 avant de nommer une douleur ou un symptôme.
- **Matériel à préparer** — Une silhouette, un schéma du visage, un agenda et une carte d’assurance fictive
- **Document à donner** — Cabinet dentaire • aujourd’hui à 15 h 30 • apporter la carte d’assurance • SMS si la ligne est occupée
- **Questions sur le document** — À quelle heure était la visite ? Que faut-il apporter ? Comment laisser un message ?
- **Message à lire à voix haute, enseignant uniquement** — Le rendez-vous d’aujourd’hui est annulé. Nous proposons jeudi 14 à 11 h 15 ou vendredi 15 à 15 h 30. Rappelez pour confirmer.
- **Questions après écoute** — Qu’est-ce qui change ? Quelle date et quelle heure conviennent à Nora ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Décrire une douleur et déplacer un rendez-vous. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La dent, la douleur, depuis, la carte d’assurance. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Identifier l’horaire initial, le document et la solution si la ligne est occupée. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Distinguer l’annulation du nouveau créneau et choisir le matin. |
| 29–39 min | Grammaire | Faire préciser la partie du corps et la durée, puis faire reprendre la phrase avec « il faut que ». | J’ai mal à une dent depuis hier. Il faut que je confirme l’heure. Changer la zone et la durée. |
| 39–50 min | Écrire • PE | La ligne est occupée. Faire écrire un SMS avec le prénom, le rendez-vous annulé et le choix du matin. | Demander le créneau du matin par SMS. Relire le jour et l’heure avant l’appel de confirmation. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Nora montre la zone sur le dessin puis appelle sans le dessin. Le secrétariat demande depuis quand et confirme le jeudi. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Passer au cabinet médical pour un genou douloureux. Seul le vendredi après-midi est possible. |

- **Aide ciblée** — Garder le schéma et une frise « hier puis aujourd’hui » pour le premier essai.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La douleur est localisée et datée. Le jeudi 14 à 11 h 15 est confirmé et la carte est prévue.
- **Trace possible, à montrer après le premier essai** — Bonjour, ici Nora. Mon rendez-vous de 15 h 30 est annulé. Puis-je venir jeudi 14 à 11 h 15 ? Merci.
- **Parcours complémentaire existant** — Rendez-vous au cabinet dentaire (`gram-parcours-cabinet-dentaire-a2`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Il faut que et le subjonctif | Il faut que je trouve le thermomètre. | Il faut que je … jeudi matin. → **vienne** | Indique une obligation avec « il faut que ». |

**Dialogue** — Nora vient jeudi 14 à 11 h 15. Que dit-elle ? · Une réponse possible est « Je confirme ma visite jeudi 14 à 11 h 15. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · À rechercher / Communication guidée · 1 appui. Voir `a2-l15` dans l’inventaire.

**Suite de la relecture** — Conserver quelques formes fréquentes après il faut que. Utiliser un rendez-vous fictif sans prescription.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Médecins · Lieux · Santé · Documents médicaux et analyses · Maladies et symptômes | Nommer les parties du corps et du visage sur un schéma numéroté<br>Nommer les organes et les tissus utiles à la situation<br>Distinguer une douleur, un symptôme et une maladie<br>Repérer le spécialiste, la carte d’assurance et le décompte |
| **Grammaire** | Subjonctif après il faut que | Reprendre « avoir mal » et préciser le lieu et la durée<br>Repérer les formes après « il faut que »<br>Reformuler une obligation au subjonctif |
| **Communication** | Comprendre un professionnel, un conseil médical ou un encouragement · Parler de sa santé · Exprimer une inquiétude | Raconter une chute ou une douleur et préciser depuis quand<br>Exprimer une inquiétude et faire reformuler un conseil<br>Demander une explication sur un décompte de caisse maladie<br>**Compréhension orale** — Noter la date et le lieu du prochain contrôle<br>**Compréhension écrite** — Identifier les documents à apporter à un rendez-vous<br>**Production orale** — Décrire une douleur sur un schéma et dire depuis quand elle dure<br>**Production écrite** — Écrire une demande de précision au cabinet |

### 16. Alors le parcours santé, c’était comment ?

**Faire du sport et donner son avis** · `a2-l16` · Sommaire A2 p. 4 (imprimée 8) · Leçon annoncée p. 101–106 · [Guide, p. 120–122](programme-fle-guides.pdf#page=120) · [Situation, p. 40](fiches-fle-eleves.pdf#page=40)

**Présentation** — Une personne allait au stade après le travail. Elle finit à 18 h et l’entraînement change.

**Sous-thèmes du générateur** — Courir dans le parc · Changer d’entraînement

#### Guide pédagogique · Prévenir son club après un changement d’horaire

**Objectif de la leçon** — Je peux prévenir mon club après un changement d’horaire.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une affiche sportive, un agenda et deux fiches de séance
- **Document à donner** — Course du jeudi • stade • départ habituel à 18 h 30. Second groupe le samedi à 10 h.
- **Questions sur le document** — Quand le groupe se retrouve-t-il habituellement ?
- **Message à lire à voix haute, enseignant uniquement** — Dès cette semaine, le jeudi commence à 17 h 30. Le groupe du samedi peut accueillir deux personnes de plus.
- **Questions après écoute** — Pourquoi le jeudi ne convient-il plus ? Quelle autre séance choisir ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Prévenir son club après un changement d’horaire. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La séance, l’entraînement, le groupe, prévenir. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer l’ancien horaire et le groupe de remplacement. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Constater le conflit et vérifier la possibilité du samedi. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Avant, je courais le jeudi. Je finissais mon travail à 18 h. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le membre explique son ancienne habitude et son avis. Le coach propose un autre groupe et attend une réponse. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Demander à changer de groupe. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | L’horaire reste le même, mais la séance se déroule dans une autre commune. Expliquer la difficulté. |

- **Aide ciblée** — Tracer deux lignes « avant » et « maintenant » sur le planning.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le coach comprend l’ancien horaire, le conflit et la demande du samedi.
- **Trace possible, à montrer après le premier essai** — Avant, je venais le jeudi. Je travaille jusqu’à 18 h. Puis-je rejoindre le groupe du samedi à 10 h ?

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| L’imparfait des habitudes | Avant, je courais dans ce stade. | Avant, je … le jeudi. → **courais** | Décris une ancienne habitude sportive. |

**Dialogue** — Quel jour courais-tu avant le changement ? · Une réponse possible est « Avant, je courais le jeudi. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 3 directs · 3 appuis / Communication guidée · À rechercher. Voir `a2-l16` dans l’inventaire.

**Suite de la relecture** — Faire distinguer l’ancienne habitude du nouvel horaire. Ajouter un commentaire oral sur le changement.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Activités sportives · Bouger · Lieux et événements · Personnes | Associer les mouvements aux images<br>Relier les sports aux lieux de pratique<br>Préparer le matériel d’une séance de sport |
| **Grammaire** | Imparfait | Choisir la terminaison de l’imparfait<br>Décrire une ancienne habitude à l’imparfait |
| **Communication** | Comprendre une affiche ou un commentaire sportif simple · Faire un commentaire positif ou négatif · S’informer sur une pratique | Classer les commentaires positifs et négatifs<br>Préparer des questions sur une séance<br>Prévenir l’enseignant de son absence à la séance<br>**Compréhension orale** — Identifier l’avis des participants après une séance<br>**Compréhension écrite** — Retrouver les informations utiles sur une affiche<br>**Production orale** — Décrire son ancienne pratique et donner son avis<br>**Production écrite** — Rédiger un commentaire sur un parcours sportif |

### 17. Il ne faut pas manger trop d’aliments gras.

**Manger équilibré** · `a2-l17` · Sommaire A2 p. 4 (imprimée 8) · Leçon annoncée p. 107–112 · [Guide, p. 123–125](programme-fle-guides.pdf#page=123) · [Situation, p. 41](fiches-fle-eleves.pdf#page=41)

**Présentation** — Un personnage doit éviter les noix. La liste des ingrédients d’un plat a changé. Il veut poser la question à la cantine.

**Sous-thèmes du générateur** — Les courses pour quatre · Vérifier les ingrédients

#### Guide pédagogique · Vérifier un menu à la cantine

**Objectif de la leçon** — Je peux vérifier un menu à la cantine.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux cartes de menus et une étiquette d’ingrédients fictive
- **Document à donner** — Menu A • salade et pain. Menu B • riz et légumes. Demander la liste des ingrédients au comptoir.
- **Questions sur le document** — Quels plats sont proposés ? Où trouver les informations ?
- **Message à lire à voix haute, enseignant uniquement** — Nous avons ajouté des noix à la salade. Pour le menu B, je vais chercher la fiche et vérifier avec la cuisine.
- **Questions après écoute** — Qu’est-ce qui a changé ? Quels ingrédients reste-t-il à vérifier ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Vérifier un menu à la cantine. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | La noix, la liste, l’ingrédient, vérifier. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Retrouver les deux options et la personne à interroger. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Repérer ce qui a changé et ce qui reste à vérifier. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | La salade contient des noix, donc je demande la fiche pour vérifier le menu B. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le client signale la contrainte. Le personnel reformule et propose de vérifier sans garantir le résultat. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Écrire une demande de vérification. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Changer l’ingrédient et demander une confirmation lors d’une sortie scolaire. |

- **Aide ciblée** — Distinguer les catégories « information connue » et « question à poser ».
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La présence des noix est signalée et le menu B reste à vérifier.
- **Trace possible, à montrer après le premier essai** — La salade contient des noix. Pourriez-vous vérifier les ingrédients du menu B avant ma commande ?

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Donc et pour | Je lis l’étiquette pour choisir mes céréales. | Je lis la fiche … vérifier le menu. → **pour** | Donne le but de ta demande au restaurant. |

**Dialogue** — Vous voulez savoir si le menu B contient des noix. · Une réponse possible est « Le menu B contient-il des noix ? »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 6 directs · 3 appuis · 2 renvois / Communication guidée · À rechercher. Voir `a2-l17` dans l’inventaire.

**Suite de la relecture** — Séparer le résultat avec donc et le but avec pour. Éviter toute déduction médicale sur un menu.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Mode de vie · Alimentation · Repas · Allergies | Classer les aliments par famille<br>Repérer les allergènes indiqués sur une étiquette<br>Repérer le petit-déjeuner et les repas à la cantine |
| **Grammaire** | Conséquence et but | Distinguer le but et la conséquence<br>Relier deux propositions avec « pour » ou « donc » |
| **Communication** | Comprendre des conseils et une annonce d’événement · Parler de ses habitudes alimentaires · Donner des conseils sur l’alimentation | Associer une habitude à une suggestion<br>Compléter un échange sur les repas<br>Comparer deux menus et expliquer son choix<br>**Compréhension orale** — Repérer le thème et l’heure d’un atelier<br>**Compréhension écrite** — Repérer les ingrédients mentionnés sur un menu<br>**Production orale** — Présenter ses habitudes et proposer un changement<br>**Production écrite** — Écrire une suggestion de repas et son objectif |

### 18. C’est aussi vert et calme qu’un village.

**Comparer la ville et la campagne** · `a2-l18` · Sommaire A2 p. 4 (imprimée 8) · Leçon annoncée p. 113–118 · [Guide, p. 126–128](programme-fle-guides.pdf#page=126) · [Situation, p. 42](fiches-fle-eleves.pdf#page=42)

**Présentation** — Une personne cherche un endroit calme avec un trajet de moins de 25 minutes. Une nouvelle liaison est annoncée.

**Sous-thèmes du générateur** — Comparer deux loyers · Le temps de trajet

#### Guide pédagogique · Choisir un quartier pour se loger

**Objectif de la leçon** — Je peux choisir un quartier pour me loger.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux plans de quartier et des cartes de temps de trajet
- **Document à donner** — Centre • trajet 10 min • rue bruyante. Village • calme • trajet actuel 35 min.
- **Questions sur le document** — Quel lieu est calme ? Quel trajet est le plus court aujourd’hui ?
- **Message à lire à voix haute, enseignant uniquement** — Dès lundi, un bus direct reliera le village au centre en 20 minutes. Le trajet depuis le centre ne change pas.
- **Questions après écoute** — Combien de temps prendra le trajet dès lundi ? Quel lieu choisir ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Choisir un quartier pour se loger. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le quartier, le bruit, la liaison, le trajet. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Comparer bruit et durée avant le changement. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Remplacer l’ancien temps de trajet par le nouveau et refaire le choix. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Le village est plus calme. Le trajet reste plus long. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Une personne défend son choix. L’autre vérifie les deux contraintes et suggère une amélioration. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Justifier son choix à un proche. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Le trajet maximal passe à 15 minutes. Revoir le choix et expliquer le compromis. |

- **Aide ciblée** — Utiliser deux colonnes avec un pictogramme du bruit et une horloge.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le choix tient compte du calme et du nouveau trajet de 20 minutes.
- **Trace possible, à montrer après le premier essai** — Je choisis le village dès lundi. Il est plus calme et le nouveau trajet dure 20 minutes.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Plus, moins ou aussi | Cet immeuble est plus haut que les autres. | 20 minutes, c’est … long que 10 minutes. → **plus** | Compare deux lieux avec « plus… que ». |

**Dialogue** — Le village est plus calme que le centre. Donc ? · Une réponse possible est « Le centre est moins calme que le village. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 6 directs · 3 appuis / Communication guidée · À rechercher. Voir `a2-l18` dans l’inventaire.

**Suite de la relecture** — Donner deux trajets avec des durées comparables. Exiger un choix expliqué en fonction du besoin.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Environnement · Infrastructures · Lieux de vie · Ville et campagne | Légender un plan de quartier<br>Classer les services et les espaces naturels |
| **Grammaire** | Comparaison | Comparer deux lieux avec « plus », « moins » ou « aussi »<br>Reformuler une comparaison en inversant les lieux |
| **Communication** | Lire une présentation de ville · Comprendre une publicité pour un écoquartier · Comparer les avantages et les inconvénients · Apprécier une situation et proposer des améliorations | Classer les avantages et les inconvénients<br>Choisir une amélioration pour son quartier<br>**Compréhension orale** — Identifier deux raisons de préférer un lieu de vie<br>**Compréhension écrite** — Comparer une fiche de ville et une publicité pour un écoquartier<br>**Production orale** — Défendre son choix entre deux logements<br>**Production écrite** — Proposer une amélioration à la commune |

### 19. Prendre soin de soi

**Prendre soin de soi** · `a2-l19` · Sommaire A2 p. 4 (imprimée 8) · Leçon annoncée p. 119–124 · [Guide, p. 129–131](programme-fle-guides.pdf#page=129) · [Situation, p. 43](fiches-fle-eleves.pdf#page=43)

**Présentation** — Un personnage se sent stressé avant un exposé fictif à 14 h. Il aimerait répéter à l’écart.

**Sous-thèmes du générateur** — Une pause avant de parler · Demander un lieu calme

#### Guide pédagogique · Demander un moment au calme avant un oral

**Objectif de la leçon** — Je peux demander un moment au calme avant un oral.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Des cartes d’émotions, deux lieux et un agenda
- **Document à donner** — Point d’écoute • bureau 5 • accueil avant ou après les cours • prise de rendez-vous conseillée
- **Questions sur le document** — Pourquoi aller au point d’écoute ? Où se trouve-t-il ?
- **Message à lire à voix haute, enseignant uniquement** — Il reste deux créneaux, à 13 h 15 et à 15 h. Vous pouvez utiliser une salle calme pour répéter.
- **Questions après écoute** — Quelle heure convient avant l’exposé ? Quelle aide est proposée ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Demander un moment au calme avant un oral. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le stress, le calme, la pause, répéter. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer la fonction du service et le numéro du bureau. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Choisir l’heure utile avant l’oral et préciser l’aide proposée. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | J’ai besoin de répéter. J’apprends à parler plus lentement. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | L’élève parle au nom du personnage. L’équipe propose une pause ou un essai, puis confirme le choix. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Demander un créneau au point d’écoute. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Proposer une pause au calme après une journée chargée. Le personnage peut refuser de préciser la raison. |

- **Aide ciblée** — Permettre de parler à la troisième personne avec une carte d’émotion.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le personnage demande une aide concrète avant 14 h et confirme le lieu.
- **Trace possible, à montrer après le premier essai** — Bonjour, j’ai besoin de répéter avant 14 h. Puis-je venir au bureau 5 à 13 h 15 ? Merci.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| À ou de avant un infinitif | J’ai besoin de changer d’oreiller. | J’apprends … parler lentement. → **à** | Explique ce que tu apprends à faire. |

**Dialogue** — Je veux répéter avant 14 h. Que demander ? · Une réponse possible est « Puis-je répéter au calme à 13 h 15 ? »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 2 directs · 1 appui / Communication guidée · À rechercher. Voir `a2-l19` dans l’inventaire.

**Suite de la relecture** — Entraîner les verbes puis les adjectifs avec à ou de. Utiliser un personnage fictif.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Prendre soin de soi · Sommeil · Produits d’hygiène et de beauté | Nommer les gestes d’hygiène et les produits de toilette<br>Associer les objets d’hygiène à leur usage<br>Classer les habitudes liées au sommeil<br>Relier stress, fatigue et bien-être à des scènes fictives |
| **Grammaire** | Verbes et adjectifs avec à ou de devant l’infinitif | Choisir « à » ou « de » devant l’infinitif<br>Compléter une phrase avec « apprendre à » ou « arrêter de » |
| **Communication** | Lire une publicité pour un séjour de bien-être · Comprendre un questionnaire · Parler de son mode de vie et de son stress · Discuter du choix d’un cadeau | Associer une situation à une activité de détente<br>Se mettre d’accord sur un cadeau<br>Demander une pause, un essai avant un oral ou un moment pour parler<br>**Compréhension orale** — Relever les activités comprises dans un séjour<br>**Compréhension écrite** — Retrouver les habitudes décrites dans un questionnaire<br>**Production orale** — Demander un moment pour parler dans un jeu de rôle<br>**Production écrite** — Écrire un message pour proposer un cadeau |

### 20. J’ai envie de changer de métier.

**Choisir une formation** · `a2-l20` · Sommaire A2 p. 5 (imprimée 9) · Leçon annoncée p. 125–130 · [Guide, p. 132–134](programme-fle-guides.pdf#page=132) · [Situation, p. 44](fiches-fle-eleves.pdf#page=44)

**Présentation** — Une personne souhaite suivre des cours du soir. Elle doit vérifier les horaires et le coût avant de s’inscrire.

**Sous-thèmes du générateur** — Changer de métier · Une formation du soir

#### Guide pédagogique · Se renseigner sur une formation

**Objectif de la leçon** — Je peux me renseigner sur une formation.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une invitation, deux horaires et une fiche d’inscription
- **Document à donner** — Centre de formation • séance sur le graphisme mardi à 18 h • trois cours par semaine
- **Questions sur le document** — Quand a lieu la séance ? Combien y a-t-il de cours par semaine ?
- **Message à lire à voix haute, enseignant uniquement** — Deux cours sont en soirée. Le troisième a lieu le samedi. Apportez vos questions sur le prix et les possibilités de financement.
- **Questions après écoute** — Quand ont lieu les cours ? À propos de quoi poser une question ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Se renseigner sur une formation. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le cours, la séance, les frais, le financement. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer la séance et le nombre total de cours. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Répartir les trois cours et préparer une question sur le coût. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Il y a trois cours. Il y en a deux le soir. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Confirmer la séance et poser deux questions. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La candidate présente son projet. Le conseiller lui demande ses disponibilités et précise les prochaines étapes. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Comparer une formation en journée et un apprentissage. Demander où déposer le dossier. |

- **Aide ciblée** — Distribuer trois jetons pour distinguer le total et les deux cours du soir.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le centre reçoit la confirmation du mardi et deux questions sur les horaires et le prix.
- **Trace possible, à montrer après le premier essai** — Bonjour, je confirme ma présence mardi à 18 h. Il y a trois cours. Combien y en a-t-il le soir ? Quel est le prix ?
- **Parcours complémentaire existant** — Se renseigner sur une formation (`gram-parcours-demander-formation-a2`).

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Le pronom en et les quantités | Des diplômes, j’en ai 2. | Des cours du soir, j’… 2. → **en ai** | Dis combien de cours tu suis avec « en ». |

**Dialogue** — 3 cours. 1 le samedi matin et 2 le lundi soir. · Une réponse possible est « Il y en a 2 le soir. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 1 appui · 4 renvois / Communication guidée · 1 direct. Voir `a2-l20` dans l’inventaire.

**Suite de la relecture** — Isoler les quantités avec en. Ajouter une reprise de « de cette formation » sans quantité.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Types de formations · Lieux · Diplômes · Personnes · Parler de sa formation | Associer formations et diplômes<br>Remettre les étapes d’un parcours dans l’ordre<br>Distinguer les documents d’inscription à l’école et à l’université |
| **Grammaire** | Pronom en | Repérer ce que reprend « en »<br>Remplacer une expression de quantité par « en » et garder le nombre |
| **Communication** | Comprendre un parcours de formation et différents certificats · Parler de son parcours scolaire · S’inscrire à une formation | Comparer des parcours de formation<br>Compléter un échange au bureau des inscriptions<br>Vérifier les pièces demandées avant de s’inscrire<br>**Compréhension orale** — Identifier les prérequis annoncés pour un cours<br>**Compréhension écrite** — Comparer deux certificats et leurs débouchés<br>**Production orale** — Présenter sa formation et demander conseil<br>**Production écrite** — Demander les modalités d’inscription par courriel |

### 21. Je voudrais m’inscrire à Pôle Emploi.

**Chercher un stage ou un emploi** · `a2-l21` · Sommaire A2 p. 5 (imprimée 9) · Leçon annoncée p. 131–136 · [Guide, p. 135–137](programme-fle-guides.pdf#page=135) · [Situation, p. 45](fiches-fle-eleves.pdf#page=45)

**Présentation** — Un candidat sans expérience peut travailler le matin. Une des deux offres vient de changer.

**Sous-thèmes du générateur** — Un stage en boulangerie · Une offre pour débuter

#### Guide pédagogique · Sélectionner un stage accessible

**Objectif de la leçon** — Je peux sélectionner un stage accessible.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Deux offres simplifiées et une fiche de disponibilités
- **Document à donner** — Stage A • expérience exigée • matin. Stage B • débutants acceptés • après-midi.
- **Questions sur le document** — Quels horaires et quelle expérience demande chaque stage ?
- **Message à lire à voix haute, enseignant uniquement** — La place B est maintenant ouverte le matin. Il n’y a plus de place l’après-midi. Écrivez avant jeudi.
- **Questions après écoute** — Qu’est-ce qui change ? Quelle offre choisir ? Quand écrire ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Sélectionner un stage accessible. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le stage, l’expérience, postuler, disponible. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Comparer les conditions et les besoins du candidat. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Repérer l’horaire modifié et la limite de réponse. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je n’ai jamais travaillé ici. Je ne suis pas libre l’après-midi. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le candidat appelle pour vérifier son profil. La responsable demande ses horaires et confirme le délai. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Rédiger une demande au responsable du stage. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Une offre exige un permis de conduire. Expliquer une contrainte et demander une autre place. |

- **Aide ciblée** — Placer les contraintes sur les offres avant de formuler la négation.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La candidature vise B, indique le matin et précise l’absence d’expérience.
- **Trace possible, à montrer après le premier essai** — Bonjour, je n’ai pas encore d’expérience. Je suis libre le matin. Puis-je postuler au stage B avant jeudi ?

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Ne… pas, ne… plus, ne… jamais | Je ne travaille plus comme serveuse. | Je … suis pas libre l’après-midi. → **ne** | Précise quand tu ne peux pas travailler. |

**Dialogue** — Premier stage. Je suis libre seulement le matin. · Une réponse possible est « Je cherche un premier stage le matin. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 5 directs · 5 appuis / Communication guidée · À rechercher. Voir `a2-l21` dans l’inventaire.

**Suite de la relecture** — Conserver le titre historique du sommaire. Utiliser l’office régional de placement en contexte suisse.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Recherche d’emploi · Apprentissage · Travail · Jobs d’été | Classer les offres par type de contrat<br>Relier les métiers aux tâches |
| **Grammaire** | Négation | Choisir entre « ne… pas », « ne… plus » et « ne… jamais »<br>Transformer des phrases sur l’expérience |
| **Communication** | Comprendre les caractéristiques d’un emploi, stage ou contrat en alternance · Identifier les aides et ressources · Parler des avantages et des inconvénients · Décrire son emploi idéal | Comparer deux possibilités de stage<br>Associer un besoin au service d’aide adapté<br>**Compréhension orale** — Relever la durée et les horaires d’un stage<br>**Compréhension écrite** — Identifier les obligations dans une offre en alternance<br>**Production orale** — Décrire son emploi idéal et justifier deux critères<br>**Production écrite** — Écrire à un conseiller pour préciser sa recherche |

### 22. Comment se passe ta recherche d’emploi ?

**Répondre à une offre d’emploi** · `a2-l22` · Sommaire A2 p. 5 (imprimée 9) · Leçon annoncée p. 137–142 · [Guide, p. 138–140](programme-fle-guides.pdf#page=138) · [Situation, p. 46](fiches-fle-eleves.pdf#page=46)

**Présentation** — Une personne a aidé à la bibliothèque. Elle cherche une place à l’accueil et doit choisir une expérience utile.

**Sous-thèmes du générateur** — Envoyer son CV · Postuler à l’accueil

#### Guide pédagogique · Envoyer une candidature ciblée

**Objectif de la leçon** — Je peux envoyer une candidature ciblée.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une offre fictive et trois rubriques de CV
- **Document à donner** — Accueil du centre • orienter les visiteurs • classer les dossiers • envoyer un CV
- **Questions sur le document** — Quelles sont les deux tâches ? Quel document faut-il envoyer ?
- **Message à lire à voix haute, enseignant uniquement** — Joignez aussi un court message. Donnez un exemple précis de contact avec le public et indiquez votre disponibilité.
- **Questions après écoute** — Que faut-il ajouter à la candidature ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Envoyer une candidature ciblée. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le CV, l’accueil, orienter, la disponibilité. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer deux tâches et le premier document demandé. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier les compléments à joindre à la candidature. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Je postule parce que j’aime accueillir les visiteurs. Rejouer la phrase avec une autre donnée. |
| 39–50 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Joindre un message court à un CV fictif. Vérifier les informations avec le document et le message. |
| 50–63 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | La candidate explique le lien avec son expérience. Le recruteur demande un exemple concret. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Choisir une autre offre et remplacer l’exemple par une expérience pertinente. |

- **Aide ciblée** — Faire choisir un exemple d’expérience parmi trois cartes illustrées.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — La candidature mentionne une expérience pertinente, une disponibilité et le CV.
- **Trace possible, à montrer après le premier essai** — Bonjour, je postule parce que j’aime orienter les visiteurs. À la bibliothèque, j’ai accueilli les lecteurs. Je suis disponible lundi. Voici mon CV.

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Parce que et à cause de | J’utilise l’ordinateur parce que je rédige mon CV. | Je postule … j’aime accueillir les gens. → **parce que** | Justifie ta candidature avec « parce que ». |

**Dialogue** — Pourquoi voulez-vous travailler à l’accueil ? · Une réponse possible est « Parce que j’aime guider les visiteurs. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 3 directs · 2 renvois / Communication guidée · À rechercher. Voir `a2-l22` dans l’inventaire.

**Suite de la relecture** — Lier la cause à une compétence précise. Faire rédiger un court message puis un CV fictif.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | CV · Compétences et qualités · Chercher, comprendre et répondre à une offre | Légender les rubriques d’un CV<br>Associer une compétence à une expérience |
| **Grammaire** | Cause | Associer une décision à sa cause<br>Justifier un choix avec « parce que » ou « à cause de » |
| **Communication** | Sélectionner une offre · Lire et comprendre une annonce · Présenter ses qualités et compétences · Rédiger un CV et une lettre de motivation simple | Sélectionner une offre adaptée à un profil<br>Ordonner les parties d’une candidature<br>**Compréhension orale** — Repérer les qualités demandées dans une annonce<br>**Compréhension écrite** — Comparer les exigences d’une offre avec un CV<br>**Production orale** — Présenter ses points forts avec un exemple<br>**Production écrite** — Compléter un CV et rédiger une courte lettre de motivation |

### 23. Parlez-moi de votre expérience.

**Passer un entretien** · `a2-l23` · Sommaire A2 p. 5 (imprimée 9) · Leçon annoncée p. 143–148 · [Guide, p. 141–143](programme-fle-guides.pdf#page=141) · [Situation, p. 47](fiches-fle-eleves.pdf#page=47)

**Présentation** — Une personne prépare un entretien. Elle confond le salaire annoncé et le montant versé sur une fiche fictive.

**Sous-thèmes du générateur** — Présenter une création · Comprendre son salaire

#### Guide pédagogique · Demander une précision sur le salaire

**Objectif de la leçon** — Je peux demander une précision sur le salaire.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une fiche de salaire fictive et trois cartes d’expérience
- **Document à donner** — Exemple du mois • salaire brut 4 200 CHF • retenues 500 CHF • net versé 3 700 CHF
- **Questions sur le document** — Quel est le salaire brut ? Quel est le net ? Quel montant est retenu ?
- **Message à lire à voix haute, enseignant uniquement** — Pendant l’entretien, présentez deux expériences dans l’ordre. Le salaire annoncé correspond au brut. Vous pouvez poser une question.
- **Questions après écoute** — Comment présenter tes expériences ? À quoi correspond le salaire annoncé ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Demander une précision sur le salaire. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le brut, le net, la retenue, le versement. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Distinguer le brut, le net et la ligne des retenues. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Identifier la consigne de présentation et le sens du montant annoncé. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | D’abord, j’ai fait un stage. Ensuite, j’ai travaillé à l’accueil. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Le candidat raconte deux expériences et demande une explication. Le recruteur montre les deux lignes à comparer. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Noter une question pour les ressources humaines. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Changer de fiche et demander si une indemnité figure déjà dans le montant indiqué. |

- **Aide ciblée** — Encadrer les deux montants avec les mots « avant » et « versé ».
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Le candidat distingue 4 200 CHF bruts et 3 700 CHF nets et interroge les retenues.
- **Trace possible, à montrer après le premier essai** — L’offre indique 4 200 CHF bruts. Le montant versé sur l’exemple est de 3 700 CHF. Que comprennent les retenues ?

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| D’abord, ensuite, enfin | D’abord, je passe un entretien. | Je commence mon récit. …, j’ai fait un stage. → **D’abord** | Présente deux expériences dans l’ordre. |

**Dialogue** — Stage en 2023, accueil en 2024. Dans quel ordre ? · Une réponse possible est « J’ai fait un stage, puis travaillé à l’accueil. »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 7 appuis / Communication guidée · À rechercher. Voir `a2-l23` dans l’inventaire.

**Suite de la relecture** — Retenir les connecteurs utiles pour l’entretien. Rejouer deux expériences dans l’ordre.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Caractéristiques du poste · Candidature · Parler de soi | Relier les mots du contrat à leur sens<br>Classer les informations sur un poste<br>Repérer le salaire brut et le salaire net sur une fiche suisse |
| **Grammaire** | Ordre du discours | Remettre un récit dans l’ordre<br>Structurer une réponse avec « d’abord », « ensuite » et « enfin » |
| **Communication** | Comprendre les questions du recruteur et les conditions de travail · Parler de son expérience · Échanger sur le salaire, le contrat et les avantages | Associer les questions du recruteur aux réponses<br>Préparer une question sur les conditions de travail<br>Poser une question sur une ligne de la fiche de salaire<br>**Compréhension orale** — Noter les horaires et les avantages annoncés<br>**Compréhension écrite** — Repérer les consignes dans une invitation à un entretien<br>**Production orale** — Simuler un entretien et raconter son expérience<br>**Production écrite** — Écrire un message pour confirmer sa présence |

### 24. Je te souhaite la bienvenue dans l’entreprise !

**S’intégrer dans une entreprise** · `a2-l24` · Sommaire A2 p. 5 (imprimée 9) · Leçon annoncée p. 149–154 · [Guide, p. 144–146](programme-fle-guides.pdf#page=144) · [Situation, p. 48](fiches-fle-eleves.pdf#page=48)

**Présentation** — Un nouveau collègue souhaite échanger son horaire du vendredi. Il doit obtenir un accord écrit.

**Sous-thèmes du générateur** — Premier jour au dépôt · Échanger un horaire

#### Guide pédagogique · Demander un changement de service

**Objectif de la leçon** — Je peux demander un changement de service.

- **Point de départ** — Comprendre une demande simple et demander de répéter un mot ou une donnée.
- **Matériel à préparer** — Une note de service, un planning et une fiche de contacts
- **Document à donner** — Vendredi • Alex le matin • Lou le soir. Échange possible avec accord de la responsable avant mercredi.
- **Questions sur le document** — Qui doit donner son accord ? Avant quel jour ?
- **Message à lire à voix haute, enseignant uniquement** — Lou est d’accord pour prendre le matin. La responsable vous demande de préciser les deux nouveaux horaires dans votre message.
- **Questions après écoute** — Qui a déjà accepté ? Que dois-tu préciser dans le message ?

| Temps | Action | Enseignant | Activité de l’élève et résultat attendu |
|---|---|---|---|
| 0–5 min | Découvrir | Présenter la situation. Demander « Qui a besoin de quoi ? » Laisser choisir une difficulté à travailler. | Demander un changement de service. Dire ou montrer la première action. |
| 5–13 min | Vocabulaire | Montrer les supports. Faire désigner puis nommer quatre repères. Garder les articles visibles. | Le service, l’échange, l’accord, confirmer. Associer les mots aux objets ou aux actions. |
| 13–21 min | Lire • CE | Distribuer le document seul. Faire entourer les indices utiles, puis comparer à deux. | Repérer la personne qui décide et le délai. |
| 21–29 min | Écouter • CO | Lire le message sans montrer le texte. Reprendre une fois pour vérifier ce qui change ou se précise. | Distinguer l’accord de Lou de l’autorisation qui manque. |
| 29–39 min | Grammaire | Faire observer le modèle, puis changer un élément. Accepter une autre formulation qui fonctionne. | Lou est d’accord, mais il faut votre confirmation. Rejouer la phrase avec une autre donnée. |
| 39–52 min | Interagir • PO | Donner à chaque partenaire son rôle. Introduire une demande de précision puis inverser les rôles. | Alex vérifie l’échange avec Lou. La responsable demande le nouveau planning puis annonce sa décision. |
| 52–63 min | Écrire • PE | Cacher le modèle. Faire produire une trace utile, puis demander à un pair de la relire. | Demander par écrit la validation du planning. Vérifier les informations avec le document et le message. |
| 63–75 min | Transférer | Changer une donnée. Retirer une aide si possible. Recueillir un exemple de réussite et un besoin. | Changer de service et demander aux ressources humaines à quoi correspond une cotisation de prévoyance. |

- **Aide ciblée** — Déplacer les étiquettes des deux prénoms sur le planning.
- **Différenciation** — Faire justifier le choix en une phrase puis demander une précision inattendue.
- **Critère de réussite** — Les deux créneaux sont indiqués et la validation reste à demander avant mercredi.
- **Trace possible, à montrer après le premier essai** — Bonjour, Lou est d’accord pour vendredi matin. Je prendrai le soir, mais nous attendons votre accord. Pouvez-vous confirmer ?

#### Parcours de grammaire disponible dans le cours

| Fiche | Phrase à relier à une image | Exemple de QCM et clé | Réemploi sans choix |
|---|---|---|---|
| Mais et en revanche | Je suis libre, mais la réunion est annulée. | Je peux venir le soir, … pas le matin. → **mais** | Exprime un désaccord sur les horaires. |

**Dialogue** — Lou accepte. Demandez l’accord de la responsable. · Une réponse possible est « Lou accepte, mais pouvez-vous confirmer ? »

**Anciennes ressources à examiner** — Vocabulaire · À rechercher / Grammaire · 2 directs · 1 appui · 7 renvois / Communication guidée · À rechercher. Voir `a2-l24` dans l’inventaire.

**Suite de la relecture** — Séparer une opposition d’une simple succession. Faire confirmer par écrit le changement d’horaire.

#### Exercices et prolongements du thème

| Partie | Contenus du sommaire | Types d’exercices proposés |
|---|---|---|
| **Vocabulaire** | Personnes et fonctions · Travailler · Se détendre | Associer les fonctions aux services<br>Classer les activités de travail et de pause<br>Relier les trois piliers de la prévoyance suisse à trois phrases simples |
| **Grammaire** | Opposition | Relier deux idées opposées avec « mais »<br>Reformuler une différence avec « en revanche » |
| **Communication** | Comprendre un règlement et une note de service · Rendre compte de son travail · Faire une demande professionnelle portant sur les congés ou les horaires | Choisir la bonne personne pour une demande<br>Compléter un compte rendu de travail<br>Demander une explication sur une cotisation<br>**Compréhension orale** — Repérer un changement d’horaire dans une annonce interne<br>**Compréhension écrite** — Identifier les règles de congé dans une note de service<br>**Production orale** — Expliquer une tâche terminée et une difficulté<br>**Production écrite** — Rédiger une demande de changement d’horaire |

## Intégration des trois domaines dans le FLE

Les intitulés A1.8, A1.9, A1.12, A1.19, A2.5, A2.8, A2.13 et A2.14 sont élargis pour rendre les nouveaux usages visibles. Les clés de banque restent stables. Le numéro affiché suit la position dans le catalogue.

Le relevé des [types et fiches](rattachements-fle.csv) propose une destination principale pour chacun des **428 types de menu**, dont 118 en Vocabulaire, 33 en Grammaire et 277 en Communication. Les 57 références supplémentaires du registre Santé sont marquées « Hors menu ». Elles restent récupérables pour les fiches sauvegardées. Conserver une activité par source et proposer ses formats comme variantes. Les thèmes d’origine de Santé et de Vie scolaire servent à grouper les choix dans chaque partie de la leçon. Les deux classeurs indiquent les intitulés du générateur.

| Catalogue source | Thèmes d’origine | Types au menu | Références hors menu recensées |
|---|---:|---:|---:|
| [Sciences et santé](../../src/sante/catalog.ts) | 14 | 179 | 57 |
| [Société suisse](../../src/societe/catalog.ts) | 15 | 100 | 0 |
| [Vie scolaire](../../src/vie-scolaire/catalog.ts) | 20 | 149 | 0 |
| **Total** | **49** | **428** | **57** |

### Classement des activités

- **Vocabulaire** — Illustrations, schémas, atlas, mots, définitions et textes à compléter lorsque l’élève cherche un mot. Préserver les cartes muettes et corrigées, les sigles, les écussons, les 26 chefs-lieux et les galeries. Réutiliser les images et les enregistrements de mots dans le rappel.
- **Grammaire** — Regrouper les activités qui travaillent une forme. Par exemple, « Choisir l’article » accepte plusieurs listes de mots selon la leçon. Genre, singulier et pluriel, ordre de la phrase, conjugaison et prépositions gardent les variantes existantes.
- **Communication** — Conserver les fiches d’action, les dialogues guidés et les mises en situation, puis les quatre compétences. Les écoutes portant sur la douleur rejoignent la compréhension orale. Une réaction écrite à une scène peut relever de la production écrite. Les supports se choisissent dans la compétence de la leçon.
- **Niveaux mixtes** — Le relevé des banques indexées donne 4 139 liens depuis les types visibles vers 4 137 identifiants distincts. Un identifiant peut pointer vers un média déjà utilisé ailleurs. Contrôler la source, le passage audio et la sélection de questions avant de fusionner. Les pratiques générées sans identifiant de support restent dans le relevé des types. Traiter séparément les 13 lectures A1 et les 12 lectures A2 du jeu du corps.
- **Sources B1** — Pour les 75 types de menu d’origine B1, préparer des parcours guidés A2. Isoler la tâche utile, raccourcir le texte, illustrer les mots nouveaux, donner un exemple et refaire le corrigé. Si une écoute reste trop difficile, prévoir une version adaptée. Conserver la source B1 et son niveau. Les versions adaptées nécessitent encore une validation pédagogique. Les activités des quatre compétences B1 gardent leur accès en FLE B1.
- **Contexte suisse** — Conserver les contenus sur la géographie, la vie civique et les démarches par des tâches concrètes. Identifier le pays dans les supports importés, notamment pour les administrations, les documents de salaire et les numéros d’urgence. Les colonnes Culture et Phonétique des sommaires restent exclues.

### Correspondances par thème d’origine

Les numéros indiquent les thèmes FLE recommandés. Un tiret indique qu’aucune destination principale n’est proposée à ce niveau. Les renvois et certains supports importés ont des destinations plus précises dans le relevé.

#### Sciences et santé

| Contenu source | A1 | A2, avec adaptation des ressources B1 |
|---|---|---|
| Parties du corps | **A1.15** — Légender le corps avant de dire où on a mal. | **A2.15** — Montrer la zone sur une silhouette et préciser le côté. |
| Parties du visage | **A1.15** — Nommer les parties du visage et décrire un portrait. | **A2.15** — Reprendre ces mots pour localiser une gêne au visage. |
| Blessures et douleurs | **A1.16** — Montrer une douleur et dire « J’ai mal au bras ». | **A2.15** — Raconter une chute et préciser depuis quand on a mal. |
| Maladies et symptômes | **A1.16** — Relier les symptômes aux images après le travail sur le corps. | **A2.15** — Distinguer le nom d’une maladie et un symptôme décrit. |
| Organes et tissus | — | **A2.15** — Placer des mots sur un schéma des organes et des tissus. |
| Spécialistes de la santé | **A1.16** — Distinguer le lieu et la personne avec « à » et « chez ». | **A2.15** — Identifier un spécialiste et trouver son service. |
| Chez le médecin | **A1.16** — Prendre ou déplacer un rendez-vous au cabinet. | **A2.15** — Décrire une situation et faire reformuler un conseil. |
| Chez le dentiste | **A1.16** — Dire quelle dent fait mal et répondre au dentiste. | **A2.15** — Expliquer le motif de la visite et confirmer un changement. |
| À la pharmacie | **A1.17** — Nommer les produits et comprendre une instruction. | **A2.15** — Reformuler un conseil reçu à la pharmacie. |
| Hygiène corporelle | **A1.10** — Ordonner les gestes de toilette du matin. | **A2.19** — Préparer une trousse et expliquer une habitude d’hygiène. |
| Habitudes alimentaires | **A1.13** — Lire un menu et commander à la cantine. | **A2.17** — Comparer deux menus et décrire ses habitudes alimentaires. |
| Santé mentale | — | **A2.19** — Demander à parler à quelqu’un dans une situation fictive. |
| Bien-être et mal-être | **A1.23** — Repérer les affaires à prendre pour faire du sport. | **A2.19** — Dire comment on se sent et proposer une pause. |
| Gestion du stress | — | **A2.19** — Reconnaître le stress avant un oral et demander un essai. |

#### Société suisse

| Contenu source | A1 | A2, avec adaptation des ressources B1 |
|---|---|---|
| La Suisse et ses voisins | **A1.1** — Montrer la Suisse et nommer les pays voisins. | **A2.2** — Comprendre une annonce de trajet vers la Suisse. |
| Cantons et villes | **A1.19** — Lire les sigles, écussons et chefs-lieux sur la carte des 26 cantons. | — |
| Les paysages suisses | **A1.21** — Reconnaître le Jura, le Plateau et les Alpes autour d’un hébergement. | — |
| Lacs et cours d’eau | **A1.21** — Situer un camping près d’un lac ou d’un cours d’eau. | — |
| Les langues et l’adresse | **A1.6** — Lire une adresse suisse et demander la langue du service. | **A2.7** — Dire quelles langues on parle lors d’une rencontre. |
| Quelques repères d’histoire | — | **A2.5** — Lire une frise suisse et raconter un changement dans le temps. |
| À la commune | **A1.24** — S’inscrire à une activité de loisirs proposée par la commune. | **A2.4** — Annoncer un déménagement à la commune. |
| Se déplacer | **A1.18** — Lire l’annonce d’un nouveau tram et repérer les arrêts. | **A2.2** — Comparer deux horaires et annoncer un retard. |
| Le logement et le voisinage | **A1.6** — Lire une adresse et compléter une demande de logement. | **A2.3** — Comprendre un avis de la régie et signaler un problème. |
| École et formation | **A1.9** — Repérer les modalités d’inscription à un cours de langue. | **A2.20** — Lire une invitation et se renseigner sur une formation. |
| La caisse maladie | — | **A2.15** — Repérer la date et le montant sur un décompte simplifié de la caisse maladie. |
| Les trois piliers | — | **A2.24** — Associer chaque pilier à une phrase simple sur la prévoyance en Suisse. |
| Les niveaux et les pouvoirs | — | **A2.4** — Distinguer commune, canton et Confédération, puis relier chaque pouvoir à une action. |
| Voter et participer | — | **A2.10** — Lire une invitation à voter et exprimer un choix en une phrase. |
| Travailler et lire sa fiche de salaire | — | **A2.23** — Repérer le brut et le net sur une fiche de salaire simplifiée. |

#### Vie scolaire

Le [guide à imprimer](vie-scolaire-guide.pdf) présente les 39 situations de départ et les parties correspondantes sur quatre pages.

Les [149 types d’exercice](vie-scolaire-149-exercices.xlsx) des 20 thèmes d’origine se trouvent dans **neuf leçons A1 et huit leçons A2**. Chaque type a une destination principale, avec 51 types en Vocabulaire, 3 en Grammaire et 95 en Communication. Les banques mixtes donnent 28 accès complémentaires en A1 et A2. Les 32 accès B1 conservent les activités d’origine.

Dans une leçon, choisir la partie, puis **Sous-thème** ou **Notion** en Grammaire. Dans le **Guide et dossier de la leçon**, choisir **Exercices de vie scolaire** pour lire la situation de départ et envoyer l’exercice dans la fiche. Le guide réunit les trois parties. Les autres pages proposent les exercices de la partie ouverte. Les quatre compétences de synthèse restent à la fin de chaque leçon.

Les 2 009 supports d’origine se répartissent entre 894 supports A1, 821 supports A2 et 294 supports B1. Les fiches enregistrées avant cette répartition conservent leur choix de support. Les nouveaux exercices utilisent le niveau du cours.

**Parcours guidés A2.** Les examens, la vie en classe et la sortie ont chacun une théorie, six mots illustrés, trois phrases à compléter et quatre tâches de communication. Les lectures, les dialogues et les messages à écrire partent de situations courtes. Pour ces trois parcours et la comparaison des rythmes de vie, une écoute guidée reprend un enregistrement B1 avec trois questions A2 ou trois affirmations à vérifier. Les quatre écoutes et les neuf autres situations ajoutent 13 supports guidés aux banques d’origine.

| Contenu source | A1 | A2, avec adaptation des ressources B1 |
|---|---|---|
| Règlement de l’école | **A1.8** — Associer une règle de classe à une image. | **A2.9** — Expliquer une règle et demander une précision. |
| Consignes de classe | **A1.9** — Relier les verbes de consigne aux gestes de classe. | **A2.9** — Reformuler les étapes d’une consigne avant un oral. |
| Matériel scolaire | **A1.9** — Nommer le matériel et demander à emprunter un objet. | **A2.9** — Proposer une solution après l’oubli d’un livre. |
| Lire et dire l’heure | **A1.4** — Lire une horloge et dire l’heure d’une invitation ou d’un cours. | **A2.9** — Distinguer horaire habituel et changement exceptionnel. |
| Se repérer dans l’école | **A1.9** — Se repérer dans l’école et demander où se trouve la salle. | **A2.9** — Guider un nouvel élève dans l’établissement. |
| Jours et mois | **A1.4** — Classer les jours et les mois, puis écrire une date sur une invitation. | — |
| Temps et saisons | **A1.22** — Associer une saison, une météo et une tenue. | **A2.14** — Adapter une sortie de vacances à la météo. |
| Une journée à la maison | **A1.10** — Décrire une journée à la maison, du réveil au coucher. | **A2.13** — Comparer deux journées et leurs temps de loisir. |
| Les devoirs et les révisions | **A1.9** — Demander une explication sur un devoir. | **A2.9** — Lire un agenda et organiser les révisions. |
| S’inscrire à l’école ou à l’université | **A1.9** — Repérer un lieu, une date ou un justificatif pour une inscription. | **A2.9** — Vérifier les documents pour une inscription scolaire ou universitaire. |
| À la papeterie | **A1.12** — Comprendre une réduction annoncée sur du matériel. | **A2.1** — Comparer les formats et les prix, puis contrôler le ticket. |
| Les tâches domestiques | **A1.10** — Nommer les tâches simples d’une journée à la maison. | **A2.3** — Répartir les tâches domestiques et proposer un échange. |
| Le règlement de l’immeuble | **A1.8** — Associer une règle d’immeuble à l’action attendue. | **A2.3** — Comprendre un avis et proposer une solution au voisin. |
| Les activités après l’école | **A1.24** — Repérer les informations d’une invitation à une activité. | **A2.12** — Comparer les clubs après l’école et demander un essai. |
| Faire du sport | **A1.23** — Suivre une consigne au stade ou à la piscine. | **A2.16** — Préparer une séance et prévenir en cas d’absence. |
| Raconter son week-end | **A1.10** — Distinguer les habitudes de la semaine et du week-end. | **A2.13** — Raconter son week-end dans l’ordre et poser une question. |
| Les vacances | **A1.20** — Préparer la valise et repérer la date du départ. | **A2.14** — Lire le programme de vacances et proposer un autre projet. |
| Examens et résultats | **A1.9** — Relever l’heure et la salle d’une épreuve. | **A2.9** — Lire une convocation courte et repérer le résultat annoncé. |
| Mieux vivre ensemble en classe | **A1.8** — Identifier une règle de vie en classe. | **A2.9** — Comparer deux avis courts et suggérer une règle commune. |
| Organiser une sortie | **A1.24** — Repérer le lieu et l’heure d’une sortie scolaire. | **A2.8** — Comparer deux offres courtes et annoncer la sortie retenue. |

### Réutilisation et contrôle des sources

Le même schéma du corps sert à la découverte en A1 et au rappel en A2. « Se brosser les dents le soir » relie hygiène et visite dentaire. « Trouver le cabinet dentaire » relie spécialistes et dentiste. Dans chaque cas, deux chemins peuvent mener à la même ressource. Les supports autonomes gardent leur version, leurs images, leur transcription et leurs corrigés. Le rapprochement par niveau et par famille d’activités doit être relu pour chaque support avant publication.

## Répartition des exercices existants de Grammaire

Le [bilan des exercices](bilan-exercices-fle.csv) reprend les **1 048 types** du catalogue, dont 16 séries créées pour le FLE après le premier inventaire. Un type peut concerner plusieurs publics. Le tableau compte donc **1 154 lignes**.

| Destination | Lignes | Décision |
|---|---:|---|
| A1 et A2, entraînement | 80 | Conserver les séries adaptées à la notion. Choisir les phrases dans la fiche. |
| A1 et A2, compléments | 71 | 41 exercices complémentaires, 17 imagiers, 11 scénarios et 2 fiches de référence. |
| Communication | 367 | 298 types accessibles par compétence, niveau et support, y compris les supports partagés. |
| Grammaire B1 | 68 | 55 banques et 13 fiches de référence réparties entre les 15 leçons. |
| Soutien FR | 314 | Conserver les 281 banques et 33 théories HarmoS par degré. |
| Retirées du menu des entraînements | 26 | Les mêmes phrases ou opérations revenaient dans plusieurs formats. Rouvrir une fiche qui demandait cette série conserve sa sélection. |
| En réserve | 228 | Garder la source pour les anciens documents. Ne pas ajouter de théorie en double, ni d’exercice trop éloigné de l’action de la leçon. |

**Exemples de tri.** En A1.9, transformer une phrase en question avec « est-ce que » apporte une étape utile. Reconstituer la même question avec des mots mélangés est écarté. En A2.7, travailler le lieu avec « y » avant d’introduire « en » pour les quantités en A2.20. Le bilan des pronoms arrive après les deux notions. Le travail sur l’accord des nationalités et des métiers se fait avec les images du premier thème.

### Historique du premier inventaire

L’[inventaire initial](inventaire-migration-fle.csv) couvrait **1 032 types** sur **1 138 lignes**. Les décisions et les comptes de cette section décrivent cet état antérieur. Le bilan ci-dessus fait foi pour le menu actuel.

### État des rapprochements

| Décision dans l’inventaire | Lignes | Usage |
|---|---:|---|
| Direct | 170 | L’objectif du type concorde avec une partie de la leçon. Relire les unités avant réemploi. |
| Appui | 146 | Isoler les unités pertinentes, limiter l’aide ou simplifier la formulation. Le niveau source reste visible. |
| Réserve | 73 | Aucun rattachement principal sûr. Les conserver hors du tirage automatique. |
| Banque | 365 | Types et niveaux des quatre compétences. Filtrer par support, au-delà du titre de la banque. |
| Transversal | 2 | Cinq scènes présentées de deux manières. Requalifier chaque situation avant utilisation. |
| B1 | 68 | 55 banques et 13 références, pour 22 notions. |
| Scolaire | 314 | 281 banques et 33 théories HarmoS. Ne pas déduire le niveau adulte de l’année scolaire. |

Une ligne par couple type et public. La colonne « Clé de leçon proposée » décrit le rattachement principal. Les renvois sont des pistes de révision ou des thèmes à examiner pour les banques. **À rechercher** signifie qu’aucun type hors compétences n’a été rattaché dans cette rubrique. Les autres domaines et les nouvelles fiches peuvent déjà la couvrir. Les 170 correspondances directes ne constituent pas 170 validations pédagogiques.

| Niveau de Grammaire | CO | CE | PO | PE | Sélections |
|---|---:|---:|---:|---:|---:|
| A1 | 254 | 708 | 2 394 | 1 060 | 4 416 |
| A2 | 164 | 481 | 1 765 | 890 | 3 300 |
| B1 | 42 | 200 | 480 | 800 | 1 522 |
| Public mixte | 0 | 0 | 10 | 0 | 10 |

Les **9 248 sélections** ne sont pas des médias distincts. La clé est le type, le niveau et l’identifiant du support. Conserver sa révision. Les 460 sélections audio mobilisent 519 chemins présents. Le contrôle d’existence ne remplace pas l’écoute. Sur 40 224 unités graduées, 1 192 reprises à contenu identique ont été repérées hors identifiant et source, dont 935 en HarmoS. Comparer les tâches et leurs corrigés avant de retirer un doublon. Cinquante identifiants d’unité appartiennent à deux types. Les 11 parcours ont chacun quatre étapes liées. Ne pas les compter de nouveau.

Les 485 références externes et les 4 139 liens indexés ont été rapprochés des catalogues. Parmi ces liens, 92 utilisent 86 chemins audio de Grammaire. Sur ces 92, 19 ont un nombre de questions différent et 5 un niveau différent. Les 42 correspondances supplémentaires par suffixe restent à vérifier. Une source commune peut servir deux objectifs distincts. Les 756 liens externes de niveau B1 restent en B1. L’indication A2 dans la proposition d’adaptation ne qualifie aucune version comme prête pour A2.

**Ordre des travaux** — Tester en classe A1.1 et A2.3. Traiter ensuite les leçons sans source grammaticale directe (A1.12, 13, 14 et 17, A2.3, 4, 6, 15, 20 et 23), puis avancer dans l’ordre des sommaires. Pour chaque thème, renseigner la révision et les unités retenues, vérifier les choix, les variantes et les visuels, contrôler la fiche élève et le corrigé, puis noter le commit dans le suivi. La relecture par le public cible reste à faire.

| Contenu existant | Règle de reprise | Premières correspondances |
|---|---|---|
| Cartes de vocabulaire et exercices de repérage | Classer selon les mots à apprendre. Garder ensemble la liste illustrée, l’association et le rappel actif. | A1.1 identité, nationalités et métiers · A1.2 famille et description · A1.12 vêtements · A1.13 restaurant · A1.14 boulangerie · A1.16–14 santé et pharmacie · A1.22 météo, saisons et sports |
| Fiches et séries grammaticales | Rattacher la règle à la leçon qui l’enseigne. Conserver les types de question et les variantes de la banque. Relier les formes déjà vues depuis une activité de révision. | A1.1 être et avoir · A1.2 possessifs · A1.5 verbes en -er et négation · A1.6 articles · A1.8 impératif · A1.10 pronominaux · A2.1 place de l’adjectif · A2.2 passé récent · A2.4–5 passé composé · A2.12–13 COD et COI |
| Modèles d’échange et parcours | Placer un dialogue guidé ou une simulation sous l’action travaillée. Un parcours garde son enchaînement même s’il mobilise plusieurs compétences. | Réserver une nuit à l’hôtel en A1.21 · Retourner un téléphone en panne en A2.1 · Adapter un trajet en métro en A2.2 · Préparer la visite d’un studio en A2.3 · S’informer sur une formation en A2.20 |
| Documents à lire, écoutes et productions autonomes | Associer les supports au domaine et au thème, puis les proposer à la fin de la partie Communication sous la compétence correspondante. | Portrait et formulaire en A1.1 · Invitation en A1.5 ou A2.6 selon le support · Candidature en A2.22 · Entretien d’embauche en A2.23 |
| Notions de l’ancien catalogue hors sommaire | Ajouter au thème en tant que rappel si elles en facilitent l’apprentissage. Garder le reste en fonds de ressources et conserver l’accès depuis les fiches existantes. | Le pronom sujet peut servir de rappel avec être en A1.1 · Les relatifs composés et le subjonctif passé restent dans le fonds de leur niveau en attendant une progression |
| Contenus scolaires HarmoS 5H–9H | Conserver le fonds et ses liens. Référencer un support depuis le FLE si son objectif et sa charge de lecture conviennent après relecture. | Des exercices de déterminants et d’adjectifs peuvent fournir de l’entraînement. Le niveau de lecture de ces banques décrit une difficulté de lecture. |

### Les quatre derniers types de la partie Communication de chaque thème

Après les échanges propres à la leçon, afficher **Compréhension orale → Compréhension écrite → Production orale → Production écrite**. Ouvrir par défaut les supports du thème et du niveau choisis. Ainsi, dans « FLE A1 → 3. Je vous invite. → Communication → Compréhension orale », l’élève écoute une invitation. Dans le sélecteur de supports, « Tous les thèmes » permet de consulter toute la banque du niveau en gardant la leçon sélectionnée.

| Type | Supports existants à conserver | Progression proposée |
|---|---|---|
| Compréhension orale | Pistes, extraits, questions, images, transcriptions et corrigés | A1 repère une information précise dans un échange court. A2 repère des conditions ou des étapes et relie plusieurs informations. |
| Compréhension écrite | Formulaires, messages, annonces, notices, textes et questions liées au document | A1 retrouve un nom, une heure ou une consigne. A2 repère une condition, explique un choix ou relève les éléments utiles à une démarche. |
| Production orale | Images, échanges guidés, jeux de rôle, critères et modèles de réponse | A1 se présente ou joue un échange bref. A2 explique, précise, reformule ou justifie son avis. |
| Production écrite | Formulaires, messages, consignes, modèles et espaces de rédaction | A1 renseigne un champ ou écrit un message court. A2 rédige un message adapté au destinataire, avec les informations et l’organisation attendues. |

Les activités restent classées d’après ce que l’élève doit faire. Une image à légender peut être du vocabulaire. Une scène à raconter relève de la production orale. Un dialogue à trous destiné à travailler *avoir* relève de la grammaire. Un jeu de rôle à l’accueil peut figurer parmi les actes de communication, avec un lien vers le même support si celui-ci convient aussi à la banque de production orale.

### FLE B1 · Programme en 15 leçons

- [Consulter les objectifs, les situations et la répartition détaillée des supports](programme-b1.md).
- Choisir **FLE B1** puis un thème. La première page présente le guide de la leçon. Les quatre compétences terminent la partie Communication.
- Chacun des 1 522 supports a une leçon de rattachement. Le programme regroupe 42 écoutes, 200 lectures, 480 productions orales et 800 productions écrites. La bibliothèque générale donne aussi accès aux anciens identifiants.
- Les supports étiquetés « A0–A1 » ou « A1–A2 » gardent leur niveau d’origine jusqu’à la relecture de la tâche et de ses exigences.

## Une trame FALC commune aux 48 leçons

| Étape fixe | Vocabulaire | Grammaire | Communication |
|---|---|---|---|
| **Mon objectif** | « Je reconnais et je nomme… » | Une action concrète comme « Je dis quel âge j’ai. » | Un but clair comme « J’invite quelqu’un et je précise l’heure. » |
| **Je regarde** | Une image par mot ou groupe de mots. Le mot est écrit sous l’image. | Une scène courte et deux exemples proches. Le mot à observer est repéré. | Un dialogue court avec des interlocuteurs identifiés. L’audio peut accompagner le modèle. |
| **Je comprends** | Des mots en petits groupes avec un exemple d’usage. | Une règle par bloc, un tableau court si utile et un exemple fait étape par étape. | Des phrases prêtes à employer et le contexte où elles servent. |
| **Je m’entraîne** | Associer, nommer, puis retrouver le mot avec moins d’aide. | Repérer, choisir, compléter, puis transformer ou écrire. | Choisir la bonne réponse, compléter, puis jouer une autre situation. |
| **J’utilise** | Réemployer les mots dans une phrase ou une image nouvelle. | Produire une phrase dans une situation de la leçon. | Réaliser une mini-tâche. Prévoir une solution possible et des critères simples. |
| **Je retiens** | Une sélection de mots à revoir. | La règle et une phrase modèle. | Deux ou trois phrases utiles et un moyen de vérifier qu’elles conviennent. |

La trame conserve ses repères de A1 à A2. La progression vient du nombre d’informations, de la longueur des échanges, des interlocuteurs et de l’aide que l’on retire progressivement. En A1, commencer par un modèle court et une action à la fois. En A2, garder des consignes courtes et proposer des tâches qui demandent de comparer, expliquer ou préciser.

| Repère visuel | Usage proposé |
|---|---|
| Bleu foncé #1D4E89 | Mot à apprendre. Ajouter le libellé « Mot » ou un pictogramme légendé. |
| Violet foncé #63378B | Forme grammaticale à repérer dans un exemple, en gras ou soulignée. |
| Vert foncé #166449 | Phrase modèle ou réponse possible, signalée par un libellé. |
| Fond pêche clair, texte foncé | Encadré « Attention » pour une difficulté précise. |
| Texte courant noir sur fond clair | Consignes et explications. Tester le contraste, l’impression en noir et blanc et la lisibilité sur téléphone. |

Les images montrent l’action utile à l’apprentissage. Un objet peut être détouré. Une demande polie peut être illustrée par deux personnes et deux bulles. Une préposition de lieu peut utiliser deux scènes presque identiques en déplaçant seulement l’objet. Les légendes et textes alternatifs conservent le sens. Pour une activité d’écoute, la transcription reste dans le corrigé ou dans un mode d’aide choisi. [Cahier des charges FALC](cahier-des-charges-theorie-falc.md) · [Modèle du verbe être](../../src/grammaire/theory/etre-model.ts)

### Deux leçons pilotes

| Pilote | Vocabulaire | Grammaire | Communication et lien vers les compétences |
|---|---|---|---|
| **A1.1 Faire connaissance** | Utiliser l’alphabet pour épeler. Employer les nombres pour l’âge ou un numéro. Repérer « prénom », « nom », « nationalité » et « profession » sur un formulaire. Associer des métiers à des images. | « Je suis Nora. » et « J’ai 22 ans. » Repérer les verbes, choisir la bonne forme, puis compléter une autre présentation. Réutiliser les séries Être et Avoir. | Travailler les quatre objectifs issus du PDF autour d’une rencontre à l’accueil. Relier une piste de présentation en CO, un portrait court en CE, une rencontre en PO et un formulaire en PE. |
| **A2.3 Chercher un logement et déménager** | Annonce, loyer, pièces, rendez-vous, cartons et déménagement. Associer une photo au terme, puis retrouver la description dans une annonce. | Repérer *aller + infinitif* puis annoncer ce qu’on va faire avant, pendant et après le déménagement. | Comparer deux annonces, poser une question au propriétaire et proposer de l’aide. Réutiliser le parcours de visite de studio, les écoutes sur le logement et un message de demande de visite. |

## Mise en œuvre et contrôles

1. **Créer la navigation.** Proposer les sélecteurs Domaine, Thème, Partie et Type d’exercice dans cet ordre. Lier chaque thème à son domaine par un identifiant stable, distinct du titre. Après le choix d’un domaine A1 ou A2, présenter ses thèmes numérotés. À l’ouverture d’un thème, montrer la présentation et son Guide pédagogique en premier. Afficher ensuite Vocabulaire, Grammaire et Communication. Un changement de partie conserve le thème et actualise les types disponibles. Un changement de domaine actualise les thèmes et écarte les choix incompatibles. Conserver l’objectif dans les données pédagogiques.
2. **Rattacher le catalogue existant.** Partir des deux CSV. Vérifier l’intitulé, le niveau, la consigne, le support et le corrigé. Choisir le thème principal par support quand une banque couvre plusieurs situations. Employer des liens pour les réemplois. Donner une destination de conservation aux entrées hors sommaire.
3. **Signaler les fiches obsolètes.** Tester une fiche utilisable, un exercice retiré et un exercice absent dans un bloc supplémentaire. En cas d’indisponibilité, afficher le motif et laisser la suppression à l’utilisateur. Aucun remplacement silencieux.
4. **Valider les deux pilotes.** Comparer les objectifs avec les colonnes des sommaires. Faire réaliser une tâche par un élève ou un relecteur du public cible. Tester « FLE A1 → 1. Faire connaissance → Grammaire → Corriger une erreur de conjugaison » puis passer à Communication. Vérifier que le thème reste « 1. Faire connaissance » et que seules les activités correspondantes apparaissent. Poursuivre jusqu’à l’impression et au corrigé.
5. **Déployer les autres leçons par lots.** Compléter les objectifs manquants avec des activités originales. Examiner notamment les lexiques à illustrer, les formulaires et les interactions spécialisées. Pour chaque gabarit, documenter l’objectif, la consigne, les variables, le corrigé ou les critères et le média. Faire varier les données qui peuvent changer en conservant une réponse cohérente.
6. **Évaluer la progression B1 en classe.** Vérifier les écoutes, les lectures et les critères de production des quinze leçons.
7. **Vérifier avant publication.** Contrôler les 24 thèmes A1 et les 24 thèmes A2. Chaque titre doit apparaître une seule fois dans son domaine. Pour chacun des 44 thèmes, vérifier que le guide du thème vient après la présentation, que le script et le corrigé restent hors des fiches élèves, puis contrôler les trois parties dans l’ordre, leurs types d’exercices et les quatre compétences en fin de Communication. Vérifier aussi le cas d’un support commun à plusieurs thèmes et le comportement du menu provisoire B1. Tester la génération, le corrigé, le mode Libre, la restauration d’une fiche, les audios et l’impression. Vérifier que tous les contenus ont une destination et que leur niveau est conservé.
8. **Retirer les anciennes entrées de menu.** Une fois les correspondances testées, retirer Sciences et santé, Société suisse et Vie scolaire des sélecteurs, des raccourcis et des choix de création. Appliquer la règle des fiches obsolètes lorsqu’un exercice nécessaire a disparu. Contrôler le titre imprimé, les droits d’accès, les variantes, le corrigé et la restauration. Vérifier que les 428 types ont un accès ou une variante équivalente et que les 57 références hors menu restent résolues.

Les fiches du module de cours sont disponibles dans la version de travail. La répartition fine des banques, la validation en classe et le remplacement des anciens menus restent à réaliser.
