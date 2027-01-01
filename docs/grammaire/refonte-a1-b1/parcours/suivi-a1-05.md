# A1.5 · Suivi des invitations et du buffet

[Programme](a1-05.md) · [Accès du générateur](../Acces-grammaire.csv)

Le chapitre `fle-a1-l03` conserve ses deux identifiants `a1-l03` et `buffet`. Les trois fiches de théorie et les onze ateliers travaillent la langue d’une fête de classe. La nouvelle série « La fête » reste en préparation, en dehors des 155 sous-thèmes. Les deux séries de cartes d’origine restent disponibles dans leurs unités actuelles.

## Trois fiches et onze ateliers

| Fiche et atelier | Ce que reçoit l’élève | Ce qui est vérifié | Au départ / maximum |
|---|---|---|---:|
| Qui invite qui ? · 171 | Deux messages signés et deux noms | La personne saluée reçoit le message. La signature indique qui invite. | 2 / 50 |
| 172 | Une invitation à réparer, puis des invitations sans les deux repères | « Par » pour la personne, « pour » pour l’occasion, même lorsque l’occasion vient en premier. | 4 / 50 |
| Accepter ou refuser · 173 | L’heure du rendez-vous et l’horaire de travail ou de disponibilité | La personne souhaite venir. Seule l’indisponibilité justifie « Je ne peux pas venir ». | 3 / 50 |
| 174 | Le message envoyé avant un changement de planning | Le nouveau message doit correspondre à la disponibilité actuelle. | 3 / 50 |
| 175 | Un rendez-vous à proposer à un ami, puis à la professeure | « Tu veux », puis « vous voulez », avec le même jour et la même heure. | 3 / 50 |
| 176 | Un message reçu, un jour de travail et deux jours libres | Remercier, refuser et proposer l’un des jours libres. Les deux dates sont recevables. | 2 / 50 |
| Apporter et partager · 191 | Deux scènes distinctes, une arrivée avec un saladier et une distribution de gâteau | « Apporte » quand le plat arrive, « partage » quand on en donne une part. | 2 / 2 |
| 192 | Deux inscriptions à transformer en messages | « J’apporte » ou « je partage », puis « nous apportons » ou « nous partageons ». | 3 / 50 |
| 193 | Une mission écrite avec « vous » | Conserver la tâche et le complément. Ajouter un e dans « nous partageons ». | 5 / 50 |
| 194 | Une personne absente et deux remplaçants | Réécrire les deux prénoms et mettre le verbe au pluriel. | 3 / 50 |
| 195 | Deux cartes à cacher à tour de rôle, deux objets et un plat commun | Poser deux questions, attribuer les deux objets et nommer le plat partagé. | 1 / 50 |

Les 50 occasions des [cartons](../../../../src/fle/grammaire/a1/cartons.ts) alimentent les six exercices de la première série. Les 50 [services](../../../../src/fle/grammaire/a1/repas.ts) donnent 50 plats différents et une répartition du matériel. Les nombres de lignes du tableau ne s’additionnent donc pas. Chaque activité a son exemple et ses données. Une erreur de planning n’empêche ni de lancer l’invitation suivante ni de remplir la liste du buffet.

Les deux scènes de l’atelier 191 proviennent des supports `fle/fide/atelier-buffet-5-1.webp` et `fle/fide/atelier-buffet-4-4.webp`. Elles illustrent deux personnes et deux occasions distinctes. Seul le prénom est modifiable, afin de garder le bon geste avec le plat. Dans les ateliers 192 à 195, le plat, les rôles ou les objets peuvent changer. Les formes des verbes suivent les choix. Les partitifs sont fournis.

## Anciens accès et contrôles

- Invitations, lot `bc0be26ca`. G024 conduit au repérage des deux personnes et à « par / pour ». G025 conduit aux horaires puis aux formulations du refus. L’ancien dossier et les formats 1 à 16 sont lisibles avec leur révision. Les 50 anciens cas négatifs restent disponibles à la réouverture.
- Buffet, lot `7dab6e2f7`. G026 correspond à la distinction des deux gestes, puis aux changements de personne. La révision 2 continue de servir les anciennes fiches, y compris les changements déjà saisis. Le nouveau parcours utilise les codes 191 à 195.
- Pour chaque unité, les cinq anciens accès individuels (cours, scènes, texte, écriture et entraînement) et les quatre clés de ressources des entraînements sont contrôlés dans l’audit des archives. On ne les propose plus comme exercices supplémentaires sur une fiche neuve.
- Le catalogue passe de 3 107 à 3 090, puis 3 072 accès. Il conserve 69 ressources actives et 269 archives. Les 191 objectifs d’origine sont répertoriés, dont 177 proposés dans le menu contextuel.
- Les épreuves PDF par défaut couvrent 28 pages avec les corrigés et les théories, sans dépassement détecté. L’essai de pagination en préparation couvre 554 pages, 233 coupures automatiques et 1 014 cas répartis sur plusieurs feuilles, sans perte ni dépassement détecté. Cette passe a mémorisé les mesures par tranche de questions. Le script standard mémorise le rendu HTML. Les mêmes identifiants et leur ordre sont vérifiés dans les deux versions. Les tests de personnalisation portent sur le modèle de données. Une relecture par un enseignant et un essai du panneau d’édition dans le navigateur restent à faire.

Commandes de contrôle depuis la racine du dépôt

```sh
node --test scripts/test-fle-invitations.cjs scripts/test-fle-buffet.cjs scripts/test-fle-contextes.cjs
node scripts/audit-fle-grammaire-historique.cjs --check
FLE_LEVEL=A1 FLE_LESSON=a1-l03 node scripts/audit-impression-fle.cjs --situations --parcours --pdf
FLE_LEVEL=A1 FLE_LESSON=a1-l03 node scripts/audit-impression-fle.cjs --situations --parcours
```

## La fête · relevé préalable des 27 cartes

Les images proposées sont à chercher dans `public/lib/images/`. Pour l’audio, le [relevé des 27 pistes](medias/fete/pistes.csv) indique les chemins relatifs à ce relevé et la durée. Les dix fichiers « v4 » viennent du catalogue. Les 17 autres ont été enregistrés avec Piper en français, à 70 % de la vitesse habituelle. Leurs métadonnées prévoient le remplacement par ElevenLabs V4. Les 27 pistes ont été écoutées. La prise « un ballon de baudruche » a été reprise pour distinguer le son « o ».

Les nouveaux fichiers restent séparés de la banque active jusqu’à l’intégration des cartes. Les noms des fichiers correspondent au texte à prononcer et permettent l’import avec `scripts/fle-voix.mjs`. Les libellés ne doivent pas perdre leur article.

| Carte principale | Image proposée ou besoin constaté | Audio |
|---|---|---|
| Une fête | `grammaire/fle/parcours/a2-mot-fete.webp` montre un anniversaire. Prévoir une fête collective sans bougies pour lever le doute. | v4 |
| Un anniversaire | `grammaire/fle/lexique/gateau-danniversaire.webp` montre des bougies allumées. Un autre gâteau, sans bougies, sert au nom « gâteau ». | v4 |
| Une soirée | Prévoir une scène du soir, avec des invités et une fenêtre sombre. | Provisoire |
| Un cadeau | `grammaire/fle/parcours/a2-mot-cadeau.webp`. Un paquet fermé prête à confusion avec l’option « paquet-cadeau ». Montrer l’objet déballé. | v4 |
| Un bouquet de fleurs | `grammaire/fle/parcours/a2-mot-bouquet.webp` | Provisoire |
| Une surprise | Prévoir l’arrivée d’une personne devant ses amis cachés. | Provisoire |
| Un gâteau | `grammaire/fle/parcours/a2-mot-gateau.webp` | v4 |
| Une bougie | `grammaire/fle/parcours/a2-mot-bougie.webp` montre une seule bougie. | v4 |
| Un ballon de baudruche | `vocabulaire/loisirs/ballonnet.webp` montre un ballon rouge. Le ballon de sport est écarté. | Provisoire |
| Une guirlande | `tcf/catalogue/quotidien/fetes/guirlande-de-fanion.webp`. Vérifier le fond avant intégration. | Provisoire |
| Des confettis | `tcf/catalogue/quotidien/fetes/confetti.webp`. Vérifier le fond avant intégration. | Provisoire |
| Un déguisement | Prévoir un costume complet. Un masque seul ne donne qu’un accessoire. | Provisoire |
| La musique | `grammaire/fle/parcours/a2-mot-musique.webp`, casque et notes | v4 |
| Chanter | `gattegno/verbe-chanter.webp`, une femme chante avec des musiciens | Provisoire |
| Danser | `gattegno/verbe-danser.webp`, deux adultes dansent | Provisoire |

| Carte facultative | Image proposée ou besoin constaté | Audio |
|---|---|---|
| Un paquet-cadeau | `tcf/qcm-audit/cfr/cadeau-emballe-058a.webp`, boîte avec ruban | Provisoire |
| Du papier cadeau | `tcf/qcm-audit/extension573-papier-cadeau.webp`, rouleau ouvert | Provisoire |
| Une carte de vœux | Prévoir une carte illustrée ouverte, sans texte à lire. | Provisoire |
| Une boîte de chocolats | `grammaire/fle/parcours/a2-mot-boite-de-chocolats.webp` | v4 |
| Un jeu de société | `grammaire/fle/parcours/a2-mot-jeu-de-societe.webp` | v4 |
| Un pique-nique | `grammaire/fle/parcours/a2-mot-pique-nique.webp` | v4 |
| Un barbecue | `grammaire/fle/parcours/a2-mot-barbecue.webp` | v4 |
| Une fête de quartier | Prévoir des voisins autour d’une table dans la rue. | Provisoire |
| Décorer | `gattegno/verbe-decorer.webp` montre un sapin. Pour ce chapitre, préférer la décoration d’une salle. | Provisoire |
| Offrir un cadeau | `gattegno/verbe-offrir.webp` montre une enveloppe. Prévoir le passage d’un cadeau entre deux personnes. | Provisoire |
| Souffler les bougies | `grammaire/fle/vocabulaire/anniversaire.webp` montre une personne en train de souffler. | Provisoire |
| Applaudir | `gattegno/verbe-applaudir.webp`, des spectateurs applaudissent | Provisoire |

**Avant de publier.** Les 27 pistes sont disponibles pour la relecture. Les images des objets et des actions doivent être comparées au format imprimé. Puis vérifier l’identifiant inédit, le programme de fête et ses verbes, la voix des articles, les exercices de vocabulaire et les affectations de chaque mot. Les cartes actuelles « le bonbon », « la bougie » et « la carte postale » demeurent dans les anciennes fiches. Au changement de série, tester leurs déplacements respectifs vers le buffet, la fête et les voyages. Les anciennes fiches du buffet doivent continuer à s’ouvrir sous `buffet`.
