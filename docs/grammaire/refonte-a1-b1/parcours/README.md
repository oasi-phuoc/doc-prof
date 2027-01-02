# Grammaire FLE · Cahier des charges de la refonte par sous-thème

**A1.1 et A1.2** gardent les exercices et les fiches de théorie d’origine. Pour ajouter une variante, ouvrez **Composer la fiche → Grammaire → Exercices complémentaires**. Dans l’éditeur individuel, cherchez **En plus** sous la notion correspondante. Les compléments sont décochés sur une nouvelle fiche.

**A1.3 à A1.24** suivent les 367 exercices des 79 rubriques du cahier. Sur 78 sous-thèmes du générateur, 75 proposent un exercice supplémentaire. A1.12.4, A1.13.1 et A1.14.1 reprennent les quinze formats de « La famille » pour travailler les démonstratifs, les partitifs et les garnitures avec « à ». La rubrique « La fête » est rattachée aux invitations. Les fiches enregistrées conservent leur banque et leur corrigé.

**[A2.1 à A2.24](a2.md)** propose 229 ateliers dans les 55 sous-thèmes. Les 1 231 cas comportent des corrigés et utilisent 24 formats. Pour comparer des offres, on travaille notamment sur deux annonces, des étiquettes et une photo de lot. Pour travailler les horaires, l’élève lit un cadran. Les 66 activités « Grammaire en contexte » restent accessibles. Les formats antérieurs sont disponibles dans « Exercices complémentaires » et conservent leur identifiant.

Pour vérifier les choix et leurs corrigés, lancez `node --test scripts/test-fle-cahier-a2.cjs`. La commande `node scripts/audit-impression-fle.cjs --situations --parcours-a2 --complet --pdf` contrôle la pagination de toutes les séries à leur capacité maximale.

[Suivi de la refonte et inventaire des cartes](Suivi-refonte.xlsx) · [Cahier imprimable](Cahier-refonte.pdf) · [Sources et références historiques](../README.md)

**[Cahier séparé FLE A1](../../cahier-a1/README.md)** · [PDF A1 de 94 pages](../../cahier-a1/Cahier-FLE-A1.pdf) · 24 thèmes, 86 rubriques dont « La fête » dans les invitations, 405 modèles avec corrigés.

## 1. Que doit apprendre l’élève ?

À la fin d’un sous-thème, l’élève doit pouvoir produire une phrase nouvelle qui répond à un besoin précis. Dans une même scène, il sait nommer un objet avec « C’est une banane » et annoncer sa présence avec « Il y a une banane à gauche de la pomme ». Au guichet, il sait demander le prix d’un billet. Dans un agenda, il sait distinguer le jour du cours habituel de celui d’une séance déplacée.

L’enseignant choisit **une notion**, consulte sa fiche, puis sélectionne les exercices utiles à son groupe. Chaque titre doit annoncer ce que l’élève fait. Un intitulé comme « Déplacer un rendez-vous » n’est recevable que si l’exercice permet de vérifier une forme précise, par exemple *Est-ce que je peux venir jeudi ?*.

| Programme | Unités actuellement proposées | Objet de la révision |
|---|---:|---|
| [A1.1 et A1.2](a1-01-02.md) | 7 | [Relecture des sept références](suivi-a1-01-02.md). Vérifier les points de vue et le partage des prépositions. |
| [A1.3 et A1.4](a1-03-04.md) | 7 | Sept fiches uniques, des usages distincts et une vérification de chaque carte. [Bilan des 39 ateliers](suivi-a1-03-04.md). |
| [A1.5](a1-05.md) | 2 | [Suivi des invitations, du buffet et des 27 cartes de La fête](suivi-a1-05.md). Les cinq ateliers de la fête sont accessibles en grammaire dans les invitations. Les 27 cartes restent en préparation. |
| [A1.6 à A1.14](a1-06-14.md) | 37 | [Le logement](suivi-a1-06.md), [les interventions à domicile](suivi-a1-07.md), [le voisinage](suivi-a1-08.md), [les cours](suivi-a1-09.md), [la journée](suivi-a1-10.md), [le travail](suivi-a1-11.md), [les achats](suivi-a1-12.md), [l’alimentation](suivi-a1-13.md) et [les quantités](suivi-a1-14.md). |
| [A1.15 à A1.24](a1-15-24.md) | 32 | [Le corps](suivi-a1-15.md), soins, trajets, séjour, météo, sport et culture. |
| [A2.1 à A2.24](a2.md) | 55 | Renforcer le raisonnement à partir de documents, de changements d’état et de situations de communication. |
| [B1.1 à B1.15](b1.md) | 15 | Répartir les 22 objectifs entre les 15 leçons. Garder une seule source par notion pour les accès transversaux. |

**Périmètre vérifié.** 85 sous-thèmes A1 et 55 A2, auxquels s’ajoutent les 15 leçons B1. La bibliothèque transversale B1 et les passerelles santé et école ne constituent pas des leçons supplémentaires. La rubrique *La fête* partage le sous-thème des invitations. Elle dispose de sa propre théorie et de ses exercices. Les autres domaines et les banques de compréhension, de production et de mise en situation conservent leurs fonctionnalités. Prévoir des renvois pour le réemploi des apprentissages.

## 2. Relevé avant la refonte

Les observations de cette section portent sur le commit `edb1cd181`. Pour contrôler le menu actuel, lancez `node --test scripts/test-fle-cahier-a1.cjs` depuis la racine du dépôt.

Le menu « Composer la fiche » donne 1 551 choix de grammaire en A1 et 1 056 en A2, théories comprises. Ce sont des entrées de menu. Parmi les 55 sous-thèmes A2, tous incluent « Choisir et réécrire la phrase », « Comparer deux phrases », « Transformer sans modèle » et « Réécrire de mémoire ». En A1, 73 sous-thèmes proposent « Comparer deux phrases ». Changer le titre ou permuter les mots d’une phrase ne résout pas cette répétition.

Les [3 110 accès relevés dans le dépôt](../Acces-grammaire.csv) comprennent aussi les accès directs, les renvois B1 et 34 compléments d’école et de santé. Les archives et les ressources annexes y sont recensées séparément. La [matrice d’origine](../Banques-grammaire.csv) porte 191 repères G001 à G191. Ces références servent à retrouver les anciens contenus, même lorsque plusieurs repères rejoignent une seule fiche.

| Constat à la lecture de la version reçue | Décision pour les nouvelles fiches |
|---|---|
| Les 7 fiches d’A1.3 et A1.4 sont déjà regroupées. Chaque menu reprend les mêmes 6 opérations. | Garder une notion par fiche et redistribuer les exercices selon le raisonnement attendu. Réutiliser les dessins de positions, portraits, calendriers et cadrans réellement utiles. |
| Le calendrier, les mois, les fêtes et la carte *l’heure* correspondent déjà aux ajustements demandés. | Les inscrire comme critères de non-régression. Contrôler les variantes, le corrigé et les médias à chaque tirage. |
| Les cartes du portrait sont déjà au nombre de 15 plus 5 options. Le dessin de *petit* renvoie à un enfant. | Mieux équilibrer la taille, les cheveux et les yeux. Changer l’indice visuel d’âge en repère de taille. |
| Les prépositions de la situation familiale sont surtout accessibles sous Famille élargie. Plusieurs exercices portent le même nom sous Situation familiale. | Répartir le statut du couple et les relations de parenté, puis réunir les deux dans un transfert. |
| Les quantités de cas sources regroupent des séries, des formats et des variantes. | Dédoublonner à partir de la décision linguistique et des faits. Vérifier les réponses avant de compter une banque comme terminée. |

## 3. Décider de la notion et des mots

**Une fiche par notion cohérente, plusieurs feuilles si nécessaire.** Un contraste enseigné ensemble reste dans un seul choix du menu. En A1.3.2, la description physique relie *être + adjectif* et *avoir + nom + adjectif*. Changer le mot qui commande l’accord explique les deux constructions. En A1.1.3, la provenance, la conjugaison d’*être* et l’adjectif de nationalité ont chacun leur fiche. Une simple seconde page ne crée jamais une deuxième notion.

**Procédure de tri lexical.** Partir de la liste par défaut et de la réserve. Demander pour chaque mot si l’élève peut l’utiliser dans l’action finale, si l’image montre le bon sens, si le mot convient au niveau et si un mot plus simple remplit déjà cette fonction. Conserver les mots utiles. Déplacer les détails spécialisés en option. Retirer les cartes superflues des tirages. Indiquer la destination de chaque transfert. Les noms d’appui peuvent être légendés dans une phrase sans devenir des cartes. Un jeu fermé, comme les douze mois, se suffit à lui-même.

1. Inscrire l’article, les formes féminines utiles, le pluriel, les élisions et le sens de chaque carte. Distinguer une paire de genre de deux cartes. Les sélections par défaut et les options figurent dans le classeur.
2. Donner au moins un mot local à chaque question, dans les éléments fournis, la phrase ou la réponse. Les mots de liaison, les noms propres et les acquis antérieurs restent disponibles. Exclure une variante qui dépend d’un mot facultatif non choisi, sauf si le support l’explique explicitement.
3. Si la sélection ne permet plus une question sans ambiguïté, proposer moins de questions distinctes avec un message clair ou désactiver cet atelier en expliquant le minimum requis. Ne jamais remplir artificiellement une banque.
4. Vérifier ensemble le mot écrit, l’image, le son, les syllabes, le corrigé et l’exemple de la théorie. Distinguer les personnes, leurs actions et les objets. Illustration individuelle lisible, adulte, cohérente avec la [charte d’images](../../charte-images-fle.md). Réutiliser un média seulement s’il montre exactement le sens visé.
5. Après modification, contrôler le choix des mots, leurs exercices de vocabulaire, le guide, l’objectif et le réemploi en communication. Un exemple de grammaire ne doit pas introduire une difficulté lexicale imprévue.

## 4. Construire un parcours différent dans chaque sous-thème

Le tableau décrit cinq niveaux de difficulté. Un atelier peut en couvrir deux. Le nombre et le format des activités dépendent de ce que l’élève doit réellement faire. Le minimum par notion est une reconnaissance, une manipulation écrite et un réemploi autonome.

| Degré | Question de conception | A1.3.2 · Portrait | A1.4.2 · Mois |
|---|---|---|---|
| 1 · Découverte | Quel indice rend la forme nécessaire ? | Repérer la personne ou ses cheveux. | Repérer la présence du numéro du jour. |
| 2 · Application | Quelle aide puis-je retirer au second essai ? | Relier *est* ou *a* au groupe qui convient. | Choisir entre *en* et *le*, puis écrire. |
| 3 · Consolidation | Comment isoler l’erreur probable ? | Corriger *les cheveux longues*. | Rectifier *en 12 mai* dans une annonce. |
| 4 · Transformation | Quelle information change pour de vrai ? | Remplacer un individu par un groupe. | Une date est précisée ou reportée. |
| 5 · Production | Que pourra faire le destinataire de la réponse ? | Reconnaître le bon portrait. | Inscrire l’événement au bon moment. |

**Test de pertinence.** Une personne relit deux sous-thèmes voisins. Elle masque leurs titres et tente d’échanger les questions. Si le changement de quelques noms suffit, retravailler l’indice, la tâche ou la production. Si la réponse reste possible en masquant la forme travaillée, reformuler l’activité. Écarter les répétitions d’une même phrase en dictée, copie et remise en ordre lorsque l’élève ne prend aucune décision nouvelle.

**Décision par format.** Choix en ligne quand deux formes sont réellement en concurrence. Appariement quand la solution est unique. Classement quand les catégories sont grammaticalement pertinentes. Transformation quand une donnée modifie la phrase. Gattegno quand l’ordre est l’enjeu. Texte suivi quand un lien dépend de la phrase précédente. Production libre quand plusieurs réponses remplissent la même fonction. Les ateliers du guide sont des intitulés de travail. L’enseignant voit un titre court à l’infinitif et l’élève une consigne à l’impératif.

## 5. Ce que chaque banque doit livrer

| Champ de rédaction | Donnée exigée avant intégration |
|---|---|
| Rattachement | Niveau, leçon, identifiant stable du sous-thème, fiche et opération travaillée, ancien accès remplacé. |
| Appui | Carte par défaut ou facultative, acquis nécessaires, indice textuel ou visuel, fichier du support et description de remplacement. |
| Question | Consigne autonome, modèle résolu distinct, données, réponse à écrire, choix ou mots à relier, type d’aide et difficulté. |
| Correction | Réponse unique avec justification, variantes admises, ou réponse possible et critères. Documenter la raison de chaque distracteur. |
| Génération | Identifiant de situation, famille de variantes, contraintes de tirage, mots requis, quantité initiale, largeur et groupe indivisible à l’impression. |
| Vérification | Cas difficile, risque de réponse multiple, essai après personnalisation, relecture par un enseignant et preuve du contrôle A4. |

**Volume.** Viser au moins 50 situations réellement distinctes par banque de phrases autonome, selon le seuil du projet. Une même banque peut alimenter la version guidée et la version sans aide. Exclure le simple changement de prénom, de valeur, de date ou d’ordre des réponses du décompte. Pour une série fermée, documenter le domaine complet, par exemple douze mois, six personnes ou dix arbres, et varier les opérations pertinentes. Ne jamais générer 50 copies d’un tableau de conjugaison.

**Variations.** Tirage reproductible par graine. Équilibrer personnes, genres, nombres, positions des bonnes réponses et situations. Quand le triplet a un ordre d’apprentissage comme *mon / ma / mes*, garder cet ordre et varier les réponses correctes. Le rafraîchissement renouvelle la série complète dans la limite de la réserve. Éviter les répétitions sur la même fiche et entre une activité guidée et sa reprise immédiate.

**Correction.** Une question fermée doit admettre une solution justifiable par le document. Vérifier l’unicité de chaque mise en relation. Pour une question ouverte, imprimer « Réponse possible », puis les critères de réussite. Accepter les variantes naturelles qui respectent la consigne. Réviser ensemble l’apostrophe, les contractions, les déterminants, les accords, le genre des personnages, les heures et les relations entre personnes. Ne demander aucun renseignement personnel sensible.

## 6. Fiche élève, corrigé et édition

Appliquer la [charte d’impression](../../impression-fle.md#charte-commune-des-exercices) et le [cahier de théorie FALC](../../cahier-des-charges-theorie-falc.md). Préserver les composants et la structure générale de l’application.

- Texte, exemples, consignes et corrections en 14 pt. Interligne de théorie d’au moins 1,5. En grammaire, seules les formes utiles ressortent en gras et dans la couleur du thème. Une formule apprise en bloc peut être mise en valeur en entier. Une deuxième indication doit rester lisible en noir et blanc.
- Consigne courte au vouvoiement. **Complétez**, **Reliez**, **Entourez**, **Écrivez**. Un modèle résolu lors d’une première rencontre. Numéros arabes suivis d’un point, depuis 1 à chaque exercice. Une page de suite reprend le prochain numéro.
- Deux colonnes équilibrées pour les phrases courtes si elles tiennent sur une ligne. Une colonne pour le texte, les dialogues ou les transformations longues. Images de même hauteur si elles doivent être comparées. Aucun cadre décoratif autour de la question. Réutiliser le tableau, les images ou les cartes nécessaires à la lecture.
- Traits continus de la couleur du thème sur la ligne de base. Un trait court pour une préposition, moyen pour un groupe et long pour une phrase. Après une transformation, aligner la réponse sous le texte. Aucun trait si l’élève doit seulement entourer un choix.
- Par défaut, 25 px après la consigne puis après la dernière ligne ou le dernier trait de chaque question, sans cumul. Réglage de 0 à 50 px. La remise en ordre utilise encore 22 px dans la version relevée. Prévoir l’harmonisation à 25 px et vérifier la capacité avant publication. Conserver les exceptions de pages jumelées explicitement réglées.
- Si la page est pleine, reporter le groupe entier sur la suivante. Ni disparition de questions ni coupure entre support et réponse. Répéter l’indice indispensable à une page de suite. Respecter les sauts manuels et leur annulation. Même ordre et même identité de question sur l’élève et le corrigé.
- « Composer la fiche » affiche les choix d’activités. Dans « Contenu », quantité, sélection, ordre, aperçu des dix premières questions et « Afficher plus ». Le crayon ouvre le panneau de droite. Modifier une question, ses choix et son corrigé, annuler, enregistrer, rouvrir puis régénérer l’exercice seul. Vérifier que les autres exercices restent identiques.

## 7. Conserver les exercices pertinents et compléter le parcours

**La notion et le vocabulaire du sous-thème guident le choix des exercices.** Utiliser les sept sous-thèmes A1.1 et A1.2 comme références et préserver leurs sélections initiales. Pour chaque nouveau support, vérifier si une tâche existante convient déjà. Si elle couvre le même objectif et le même geste, conserver une seule entrée. Si elle apporte une activité distincte, lui donner un titre explicite et sa propre banque.

1. Relever le menu d’origine avec [l’inventaire des accès](../Acces-grammaire.csv). Vérifier le lien entre la consigne, le support et la théorie. Pour les invitations, une réponse à corriger appartient à « Accepter ou refuser ».
2. Réutiliser les [composants de mise en page](../../../../src/fle/grammaire/supports) qui conviennent à la tâche. Un arbre, un cadran ou une carte de prix garde sa présentation spécifique. Garder les exercices complémentaires facultatifs et distinguer leurs identifiants des séries principales.
3. Contrôler la fiche élève et le corrigé après choix des questions, changement de quantité, impression et réouverture. Maintenir le lien entre chaque ancienne référence et sa banque de données, y compris pour les exercices retirés.

**Points d’intégration.** [Menu](../../../../src/fle/activity-menu.ts) et [composition](../../../../src/components/generator/fle-selection.ts) · [mots et sous-thèmes](../../../../src/fle/dossier/parcours.ts) · [théories](../../../../src/fle/theorie/index.ts) · [banques](../../../../src/fle/grammaire/banks.ts) · [rendu et correction](../../../../src/fle/dossier/Dossier.tsx) · [édition](../../../../src/fle/dossier/Reglages.tsx) · [espacements](../../../../src/fle/layout.ts) · [pagination](../../../../src/fle/pagination.ts). Respecter les identifiants techniques, notamment `fle-a1-l21` pour A1.3 et `fle-a1-l03` pour A1.5.

## 8. Ordre de réalisation et critères de sortie

| Priorité | Lot et dépendance | Preuve attendue |
|---|---|---|
| P0 | A1.3.1, puis A1.3.2 et A1.3.3. Reprendre les cartes et fiches de la révision 3. | La même image sert deux intentions différentes. Deux portraits éprouvent l’accord avec des noms différents. |
| P0 | A1.4.1 à A1.4.4. Contrôler calendrier et cadrans avant la rédaction des messages. | Une date réelle, une activité régulière et un horaire sont distingués. Les deux activités de lecture de l’heure restent en vocabulaire. |
| P1 | A1.5 après le temps. Vérifier le découpage proposé avant de publier les nouvelles cartes. | Un message, un programme de fête et une répartition du buffet font prendre trois décisions distinctes. |
| P1 | Relecture des sept références A1.1 et A1.2. | Éliminer doublons et cas ambigus, vérifier les dix arbres et le point de vue des proches. |
| P2 | A1.6 à A1.24, dans l’ordre des leçons. | Contrôler les notions proches entre unités voisines. Faire relire les consignes de santé et de transport sur leurs supports réels. |
| P3 | A2 puis B1, après les acquis correspondants du niveau précédent. | Vérifier les 66 puis 22 objectifs. Les compléments complexes ont des prérequis et des corrigés explicites. |

**Un sous-thème à la fois.** Suivre le cycle lexique → théorie → rédaction → intégration → impression et correction → publication. Avant de passer au suivant, enregistrer la liste de contrôle et le commit. Une publication de documentation ne vaut jamais validation en classe.

- Vérifier le choix par défaut et avec options. Essayer 1 question, la quantité proposée, une de plus que la capacité A4 et la banque entière. Contrôler les espacements 0, 25 et 50 px.
- Pour chaque banque, tester plusieurs graines, un cas de bord grammatical, un support facultatif absent et le rafraîchissement. Vérifier l’absence de réponse révélée sur la fiche élève.
- Contrôler après édition et réouverture les questions sélectionnées, les variantes acceptées, les pages de suite et les sauts manuels. Lire les deux PDF, dont une impression simulée en niveaux de gris.
- Faire essayer la consigne sans explication orale. Relever l’erreur observée, préciser ce qui relève de la lecture ou de la grammaire, corriger puis noter le résultat. Si l’essai reste à faire, le laisser visible dans le suivi.

Pour chaque lot, relancer l’audit du menu et les tests concernés. Après changement volontaire du menu, actualiser le relevé avec la commande d’audit sans l’option de contrôle, puis examiner son diff.

```sh
node scripts/audit-fle-grammaire-historique.cjs --check
node --test scripts/test-fle-selection.cjs scripts/test-fle-question-controls.cjs
node --test scripts/test-fle-grammaire-situations.cjs scripts/test-fle-contextes.cjs
node --test scripts/test-fle-temps-vocabulaire.cjs scripts/test-fle-description-audio.cjs
```

Le classeur est un instantané de travail. Ses colonnes d’état, de vérification, de destination et de commit sont à compléter au fil des lots. Garder les repères sources même après transfert. Les nouveaux identifiants d’activité sont à attribuer lors de l’intégration.

## 9. Utiliser le tableau de suivi

Dans **Pilotage**, filtrer sur P0 pour ouvrir le premier lot. **Lexique** juxtapose la sélection en vigueur, les options et les propositions de tri. **Parcours** associe les activités aux exemples. **Objectifs** rattache les 191 références historiques aux parcours cibles. **Accès** délimite les 3 110 entrées à traiter et les ressources inventoriées séparément. La destination indique le parcours pédagogique. L’identifiant précis de remplacement et la preuve de retrait sont à renseigner lors du développement.
