# Images des exercices de FLE

Cette charte concerne les trois parties **Vocabulaire, Grammaire et Communication** pour tous les niveaux. Conservez les illustrations actuelles de la théorie.

## Trois repères visuels

Les trois illustrations ci-dessous reprennent individuellement les références fournies pour la refonte. Elles sont aussi utilisées dans les activités A2.

| Lieu et repère | Action unique | Interaction |
| --- | --- | --- |
| ![Une voyageuse vérifie l’heure sur le quai.](../../public/lib/images/grammaire/fle/parcours/a2-l02-train.webp) | ![Une femme se déplace à vélo.](../../public/lib/images/grammaire/fle/parcours/a2-l02-velo.webp) | ![Deux personnes écoutent une chanteuse.](../../public/lib/images/grammaire/fle/parcours/a2-l07-concert.webp) |
| L’horloge, le train et la valise situent la scène. Le regard de la voyageuse conduit à l’horloge. | Les roues, les mains, les pédales et les pieds sont visibles. La silhouette entière reste lisible en petit. | Les regards relient le public à la scène. Le micro et les projecteurs suffisent à faire comprendre le concert. |

## Référence pour les métiers et les scènes de lecture

Pour les cartes de vocabulaire et les scènes de lecture A1, prenez comme modèles les six métiers de la leçon « Faire connaissance ». Utilisez le fichier individuel le plus proche du geste à illustrer pour chaque nouvelle génération.

| Travail à table | Geste technique | Échange au comptoir |
| --- | --- | --- |
| ![Couturière](../../public/lib/images/grammaire/fle/identite/sara.webp) | ![Mécanicien](../../public/lib/images/grammaire/fle/identite/noe.webp) | ![Vendeuse](../../public/lib/images/grammaire/fle/identite/lina.webp) |
| ![Boulanger](../../public/lib/images/grammaire/fle/identite/sami.webp) | ![Infirmière](../../public/lib/images/grammaire/fle/identite/mila.webp) | ![Jardinier](../../public/lib/images/grammaire/fle/identite/alex.webp) |

- Donnez la priorité au geste. Cadrez la personne, l’objet et juste assez du lieu pour comprendre son travail. Conservez le grain du dessin, les tons chauds et un vrai fond transparent.
- Examinez chaque main en grand. Suivez le bras jusqu’au poignet. Vérifiez le côté du pouce, le nombre de doigts visibles et les points de contact. Une main qui porte un carton le soutient par dessous. Une main posée sur un livre suit la surface de la couverture.
- Alignez la tête et le cou avec les épaules. Le regard se dirige vers la tâche ou vers la personne qui parle. Vérifiez ensuite la lisibilité à la taille de la carte imprimée.
- Générez chaque scène séparément. Conservez le PNG original et inscrivez son empreinte dans le registre. Exportez en WebP sans découper de planche.
- Pour réutiliser un dessin, vérifiez le sens, l’action, les accords et les indices de la phrase. Le [tableau de correspondances](../../src/fle/vocabulaire/dessins.json) relie le chemin précis de l’ancien visuel au dessin validé. Le mot « terminal » peut désigner un bâtiment de l’aéroport ou un appareil de paiement.

Quand plusieurs mots utilisent le même fichier, vérifiez le sens de chaque carte. Dans le [registre par mot](../../src/fle/vocabulaire/dessins-mots.json), associez le libellé exact et le chemin d’origine au nouveau dessin. Cette association corrige aussi les fiches enregistrées et conserve les images personnalisées. Par exemple, les crayons restent dans la trousse scolaire et la trousse de toilette contient des produits d’hygiène.

Pour les documents usuels, dessinez l’objet à la taille d’une carte. Le timbre et le paysage permettent de reconnaître une carte postale. Dans une annonce de location, le logement entouré dans le journal attire le regard. Gardez les captures de textes dans les exercices de compréhension écrite.

Dans le [registre des originaux](illustrations-fle.json), classez le dessin sous `vocabulaireA1` ou `vocabulaireA2` selon le premier niveau qui l’utilise. En cas de réemploi, conservez une seule empreinte. Lancez `node --test scripts/test-fle-dessins.cjs` pour vérifier les fichiers et les correspondances avec les fiches enregistrées.

## Dessin et couleurs

- Visez le réalisme d’une illustration éditoriale pour adultes. Dessinez des corps proportionnés, des visages expressifs et des gestes possibles. Préservez le grain fin du papier, les traits délicats, les matières et les ombres douces. Évitez les traits noirs épais, les yeux agrandis et les effets de figurine 3D.
- Privilégiez une lumière naturelle et chaude, avec de l’ocre, de la terre cuite, du beige, du bleu et du vert sourd. Gardez des carnations naturelles. Variez les personnes, les âges, les tenues et les rôles.
- Détourez les objets et les scènes sur un fond réellement transparent, y compris entre les bras et dans les ouvertures. Gardez uniquement les parties du décor nécessaires. Écartez les emblèmes nationaux, marques, textes intégrés et bordures.

## Mises en situation

Pour les parcours de la rubrique **Mise en situation**, gardez un décor complet comme dans Achats et Transport. Les autres illustrations conservent la règle de transparence. Montrez les gestes, les interlocuteurs et des indices de lieu qui permettent de remettre les étapes dans l’ordre. Le décor reste secondaire.

Générez quatre scènes paysage 4:3 séparément. Conservez personnages, tenues et accessoires d’une scène à l’autre. Excluez le texte intégré, les bulles et les numéros. Réutilisez la même scène pour l’écoute et les corrigés correspondants. Conservez l’empreinte du PNG original sous `situationsA1`, `situationsA2` ou `situationsB1` selon le niveau et exportez chaque scène en WebP dans `public/lib/images/fle/fide/`.

### Intégrer une mise en situation

Pour les nouvelles missions, utiliser comme repère de style la [clé au gymnase](../../public/lib/images/fle/fide/atelier-descriptionLieu-3-4.webp) et la [scène d’Ana et Marc](../../public/lib/images/fle/fide/canari-2.webp). Pour chaque histoire, commencer par la scène qui réunit les interlocuteurs. Se servir de cette image pour les autres scènes et les cartes A et B. Comparer les visages, les tenues, les objets et le décor. Vérifier chaque indice par rapport au dialogue et au corrigé.

Conserver les huit originaux dans un dossier hors du site. Les nommer avec l’identifiant suivi de `-1.png`, `-2.png`, `-3.png`, `-4.png`, `-a.png`, `-b.png`, `-c.png` et `-transfert.png`. Le script ci-dessous liste les missions encore en texte seul. Avec un identifiant et un dossier, il vérifie les formats et les doublons, produit les WebP avec ImageMagick et inscrit les empreintes par niveau avant d’activer la mission.

```sh
node scripts/import-fle-situation.cjs
node scripts/import-fle-situation.cjs canari /chemin/vers/les/originaux
node scripts/test-fle-menu-situations.cjs
```

## Selon l’exercice

- **Vocabulaire** — Illustrez un mot concret par un objet entier ou un geste facile à nommer. Donnez aux trois choix un cadrage et une importance comparables. Pour un métier, montrez la personne en train de travailler.
- **Grammaire** — Faites voir l’indice utile dans la phrase. Si deux images opposent un détail, gardez le même lieu, la même personne et le même point de vue. Changez seulement l’indice travaillé. Gardez la réponse dans le corrigé.
- **Communication** — Montrez qui agit, avec qui et où. Orientez les regards et les mains vers l’objet du dialogue. Réutilisez le même visuel pour les pages liées au même échange. Le texte précise les détails qui ne se voient pas.

## Compréhension écrite A1

[Voir les dix questions illustrées et leurs choix](illustrations-ce-a1.md). Dans une même série, gardez les personnages et les objets reconnaissables. Vérifiez chaque position du point de vue de la personne nommée dans la question. Dans le train, c’est Tom qui doit être derrière la dame pour illustrer « Derrière ».

## Cartes des dossiers A2

Les 24 dossiers de base proposent 72 cartes de vocabulaire. Parmi elles, 39 reprennent un dessin contrôlé de la banque de 438 mots. Les 33 autres ont leur propre illustration. Les deux libellés « le tram » et « le tramway » partagent un même dessin, tout comme « le smartphone » et « le téléphone portable ». Les 72 cartes ont chacune un enregistrement et un code QR. Vérifiez que le lecteur et le code QR renvoient au même fichier et que la voix prononce le mot avec son article.

Avant de reprendre une image de la banque, comparez-la aux trois repères visuels et vérifiez le geste ou l’objet à la taille de la carte. Si une ancienne image s’écarte de la charte, refaites-la individuellement et vérifiez toutes les cartes qui l’utilisent. Pour un même sens, utilisez le même fichier dans la banque et dans le dossier.

## Grammaire et communication A2

Chacune des 24 leçons utilise trois scènes distinctes. Dans les noms de fichiers, remplacez `NN` par le numéro de la leçon sur deux chiffres.

| Fichier dans `grammaire/fle/parcours` | Situation à illustrer | Exemple pour la leçon 15 |
| --- | --- | --- |
| `a2-lNN-grammaire.webp` | Un indice concret lié aux phrases du dossier | La patiente présente sa carte d’assurance au cabinet dentaire. |
| `a2-lNN-oral.webp` | Le dialogue et le jeu de rôles du dossier | Nora téléphone au cabinet dentaire en se tenant la joue. |
| `a2-lNN.webp` | La situation d’ouverture du parcours de communication | Lina montre au médecin qu’elle a mal à la gorge. |

Décrivez les deux scènes du dossier dans `src/fle/a2/dossier-images.json` et la scène d’ouverture dans `src/fle/a2/lessons.json`. Décrivez ce qui est visible sans donner la réponse. Quand un autre tirage change le contexte, utilisez l’image liée à cette nouvelle situation.

## QCM de lecture A1

Le [suivi des lectures](lectures-fle.md#a1) indique les banques qui proposent le QCM image. Chaque banque illustrée compte 25 lectures. Chaque lecture comporte cinq questions dans la version facile et deux questions supplémentaires dans la version avancée. Les 175 questions proposent chacune trois choix en WebP.

- Pour un objet, une personne ou un geste, préférez le dessin du lexique. Quand une seule caractéristique change, gardez les autres indices stables. Par exemple, la même violoniste joue assise, debout ou couchée. La télécommande se trouve sous le canapé, sur la table ou dans le sac.
- Pour les heures et les quantités, utilisez un cadran, un afficheur ou des points. Un afficheur sur 24 heures permet de distinguer midi et minuit. En CO A1.4, [les cadrans du vocabulaire](../../src/fle/co/temps.ts) illustrent les horaires. « Sept heures moins le quart » et « 18 h 45 » ont le même cadran. Si deux choix donnent les mêmes aiguilles, gardez le QCM texte.
- Quand l’élève doit comparer l’orthographe de prénoms, choisir un accord ou reconnaître une phrase, conservez le texte sur un badge, une étiquette ou dans une bulle.

En A1.1, les 25 lectures de chacun des trois sous-thèmes (identité, nationalités et métiers) ont chacune leur scène. La même scène accompagne la production écrite associée, les deux niveaux et leurs corrigés. Le titre du document relie le récit à son [dessin et à sa description](../../src/fle/lectures/a1/scenes.json). Les fichiers WebP se trouvent dans `public/lib/images/grammaire/fle/lectures/a1/scenes/`. Le champ `scenesA1` du [registre](illustrations-fle.json) conserve les empreintes des originaux générés séparément.

En A1.2, les 25 lectures de « La famille » suivent la même règle. Montrez les liens entre les personnes par une action commune. Par exemple, pour le dessin de famille, montrez un enfant qui ajoute le chat sous le regard de l’autre.

Pour « La situation familiale » et « La famille élargie », les 50 scènes accompagnent uniquement les lectures et leurs corrigés. Les productions écrites du même numéro racontent une autre histoire. Vérifiez en grand le raccord du poignet avec l’avant-bras, la position du pouce et le contact des doigts avec les objets. Pour Nina, une main ouverte vers le cadeau indique ce qu’elle regarde avec sa cousine.

En A1.3, chaque lecture du portrait physique possède une scène. Pour les QCM sur les cheveux, les 16 portraits de la série `coiffure` gardent le même personnage et le même haut vert. Associez les portraits au sens de la question. En compréhension orale, réutilisez les trios de [coiffures](../../src/fle/comprehension/coiffures.ts) en associant chaque dessin au libellé du choix, même après mélange. Réservez la scène complète à la lecture. Par exemple, « longs » peut aussi décrire des bras. Vérifiez les côtés du point de vue de la personne décrite et du lecteur.

Avant publication, comparez le dessin aux deux textes et à leurs corrigés. Vérifiez les quantités, les couleurs, les positions, les accessoires, les regards et les mains. Par exemple, la jongleuse doit avoir cinq balles rouges. Si un détail change selon la version, illustrez un moment commun aux deux récits. Pour Nino, montrez la petite voiture et laissez le lecteur retrouver son âge dans le texte.

À partir de la leçon A1.5, chaque nouvelle situation illustrée a aussi sa propre illustration WebP. Elle accompagne le texte facile, le texte avancé et les deux corrigés. Les correspondances et les descriptions accessibles figurent dans [readingScene.ts](../../src/fle/lectures/a1/readingScene.ts).

Pour chacune des 275 lectures des leçons A1.6 à A1.8, la première question propose trois illustrations, des repères visuels ou des panneaux de localité. Les autres questions peuvent aussi utiliser des supports écrits pour travailler la langue.

Pour les règles de voisinage, les animaux domestiques et les règles de la classe en A1.8, les 75 scènes sont répertoriées dans [scenes.json](../../src/fle/lectures/a1/scenes.json). Comparez chaque scène au texte et au corrigé. Par exemple, le hamster dort dans sa maison et le casque de Mina lui permet d’écouter le cours en ligne.

Les associations se trouvent dans [choices.ts](../../src/fle/lectures/a1/choices.ts). Gardez le même type de support pour les trois choix. L’ordre des réponses change lors de la composition de la fiche. Le champ `lecturesA1` du [registre des originaux](illustrations-fle.json) répertorie les dessins créés pour ces lectures. Chaque clé correspond au nom du WebP dans `public/lib/images/grammaire/fle/lectures/a1/`.

Après une modification des propositions, régénérez les supports graphiques et vérifiez les fiches et les corrigés. Les dessins originaux sont conservés.

```sh
CHROMIUM_PATH=/usr/bin/chromium node scripts/generate-fle-a1-visuals.cjs
node --test scripts/test-fle-ce-a1.cjs scripts/test-fle-lectures.cjs
```

## Compréhension écrite des dossiers et situations A1 et A2

Le bouton **QCM image** propose trois choix illustrés. Le format initial, le texte de la question et son corrigé restent disponibles. Les passages à remettre dans l’ordre restent à lire. Une question ouverte peut aussi proposer trois images quand la réponse se prête à ce format.

- Rattachez le dessin à son contexte dans [reperes.ts](../../src/fle/lectures/reperes.ts). Une fiche avec un point d’interrogation peut se trouver dans une boîte, dans une enveloppe ou sur la porte. Une légende sur la porte demande un autre dessin.
- Réutilisez les images du vocabulaire lorsque le sens correspond. Les originaux propres à ces dossiers figurent sous `lecturesCE` dans le [registre](illustrations-fle.json). Le répertoire `public/lib/images/grammaire/fle/lectures/ce/` contient les WebP.
- Pour distinguer 6 h et 18 h, préférez l’affichage sur 24 heures. Pour les noms, adresses et indications écrites, gardez le même type de badge, panneau ou étiquette pour les trois choix. Le générateur produit les supports graphiques et leur index [reperes.json](../../src/fle/lectures/reperes.json).
- Si un sous-thème reçoit sa propre banque de 25 lectures, les illustrations de cette banque ont priorité. Gardez les fichiers déjà publiés pour les fiches enregistrées.

```sh
CHROMIUM_PATH=/usr/bin/chromium node scripts/generate-fle-ce-visuals.cjs
node --test scripts/test-fle-ce-visuels.cjs scripts/test-fle-ce-a1.cjs scripts/test-fle-lectures.cjs
```

## Production et contrôle

1. Choisissez l’un des trois repères ci-dessus comme référence graphique. Décrivez l’action, le sujet et les objets nécessaires à la nouvelle scène.
2. Générez une illustration à la fois et conservez chaque original séparément. Toute planche à découper est exclue.
3. Vérifiez les bras, les mains, le sens du geste, les regards et les points de contact. Refaites individuellement une scène incorrecte.
4. Exportez un WebP avec transparence. Contrôlez le détourage sur fond clair et foncé, puis la lisibilité à la taille des trois choix sur la fiche et en niveaux de gris.
5. Associez le fichier à la notion, au mot ou au parcours. Vérifiez la légende, le son, les autres choix et le corrigé. Une correction dans la banque FLE doit rester locale aux exercices concernés.

### Cartes de rôle à découper

Chaque carte a son propre portrait, généré individuellement dans le décor de la situation. Le fichier `{parcours}-a.webp` représente la personne qui engage la démarche, `-b.webp` son interlocuteur et `-c.webp` la personne qui observe et note une phrase. Imprimer le portrait sur la carte correspondante, à côté de la consigne. Garder le haut du corps et les mains utiles au geste. L’imprévu reste sur une bande séparée.

- Achats (`retour`) · Aya avec la basket, le vendeur et l’observatrice.
- Transport (`vue`) · Sami, l’opticienne et l’observateur.
