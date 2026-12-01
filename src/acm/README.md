# Activités créatives et manuelles (ACM)

Dans le générateur, choisir **ACM**, puis un **Thème** et une **Activité**. Le catalogue se trouve dans `activities.json`. Chaque fiche indique le matériel, le temps de travail et les consignes numérotées. Pour la pâte à sel et les activités peintes, prévoir le séchage en plus. Pour le papier mâché, la fiche sépare le temps de travail et les périodes de séchage grâce au champ `drying`.

Le catalogue compte **610 activités**. Le sélecteur **Simple / Avancé** filtre les fiches du thème choisi. Les thèmes Illusions optiques, Symétrie à compléter, Arts anciens, Arts contemporains, Créations en carton de récupération, Animation sur papier, Tissage et tressage, Bande dessinée sans paroles, Marionnettes articulées et Sculpture en papier mâché proposent chacun vingt activités simples et vingt avancées. Le quilling, le paper layering, les cartes pop-up, la pâte à sel, les créations saisonnières, la perspective, l’ombrage, la peinture et les paysages en papier déchiré ont chacun vingt activités. Le thème Peinture couvre la gouache, l’aquarelle, la peinture au tampon et les empreintes. Le catalogue propose aussi dix activités de dessin au crayon, dix de collage et dix d’origami.

Le [cahier des charges](../../docs/acm/cahier-des-charges.md) fixe le format des images et le comportement du sélecteur Simple / Avancé. Le [catalogue de préparation](../../docs/acm/catalogues/README.md) donne les 20 projets de chaque niveau par thème, avec une demande par image et l’état d’intégration.

## Photos d’étape

Chaque entrée de `stepImages` correspond à la consigne de même position dans `steps`. Les photos déjà intégrées restent en place. Les entrées avec un champ `brief` affichent **Photo à générer** avec la description du geste ou de l’état à photographier. Les pages gardent la numérotation des étapes et la liste du matériel figure sur la première page.

Les **610 fiches du catalogue** sont entièrement illustrées. Les **3'915 étapes** ont chacune un visuel. Les illustrations des illusions optiques et de la symétrie proviennent de tracés originaux à géométrie fixe. Les arts anciens et contemporains illustrent les gestes d’atelier. Les maquettes numériques du thème Créations en carton de récupération montrent les plis et les assemblages. En Animation sur papier, les dessins d’atelier conservent les repères entre les poses. En Tissage et tressage, les dessins montrent les passages dessus et dessous. Les maquettes du panier et du tissage en relief montrent le résultat de biais. En Bande dessinée sans paroles, les dessins originaux montrent les états du brouillon à la planche, avec des repères qui facilitent le passage d’une case à l’autre. En Marionnettes articulées, les maquettes montrent les pièces en carton et l’effet des commandes sur la pose. Pour la sculpture en papier mâché, les maquettes montrent les bandes humides, les passages libres, le démoulage et le résultat sec.

Les fiches qui décrivent le même geste de base peuvent afficher la même photo à cette étape. Les étapes propres à chaque réalisation ont leurs photos dédiées.

Pour une nouvelle série, choisir une lumière naturelle diffuse et garder le même matériel, les mêmes couleurs et les mêmes mains d’une étape à l’autre. Un fond mat ivoire convient quand le plan de travail aide à comprendre la prise de vue. Pour l’origami, les cartes pop-up et les autres réalisations qui se lisent seules, le fond peut être transparent. Centrer le pliage ou l’objet dans le cadre et laisser une marge pour voir les bords, les pointes et les rabats. Garder les mains ou le support dans le cadre quand ils expliquent le geste.

Privilégier la vue de dessus pour les tracés, découpes et plis. Passer à une vue oblique pour montrer l’épaisseur, un mécanisme ou une ombre portée. Garder le même type de fond et les mêmes repères au long d’une série. Montrer l’état exact décrit dans la fiche. La dernière vue présente le résultat de cette même série.

- Pour un geste d’atelier, utiliser des photos ou des images au rendu photographique. Pour un tracé ou une planche de bande dessinée, utiliser un dessin lisible une fois imprimé. Pour un fond transparent, conserver le canal alpha à l’export WebP.
- Pour l’origami et tout autre pliage, associer une image distincte à chaque geste. Montrer les coins à rabattre, l’orientation du papier, les ouvertures et les retournements dans l’ordre. Garder le même papier et le même cadrage dans toute la série. Pour l’éventail, prévoir une vue par pli successif.
- Quand le sens du pli est difficile à lire, superposer une flèche à la photo qui précède le geste. La flèche part du bord ou de la pointe à déplacer et indique où la ramener. Le repère « Pli suivant » indique que la photo montre l’état de départ. Dans `nextFold`, noter `from` et `to` en pourcentages depuis le coin supérieur gauche de la photo et `ratio` comme largeur divisée par hauteur. Revoir le tracé si le cadrage de la photo change.
- Pour la peinture, le collage et le dessin, montrer les gestes utiles et le résultat réel ou réaliste de la même réalisation. Utiliser les matériaux indiqués dans la fiche.
- Pour intégrer une photo validée, la placer en WebP sous `public/lib/images/acm` et remplacer le `brief` de l’étape par `src` et `alt`. Garder la photo à la même position. Créditer les photos externes et vérifier la licence de réutilisation. Tester l’aperçu et l’impression après intégration.

## Modèles élèves de symétrie

Pour **Symétrie à compléter**, le bouton **Télécharger le modèle élève (PDF)** ouvre le support à compléter, à imprimer en A4 à taille réelle. Les corrections restent dans les étapes de la fiche. Le champ `studentModelPdf` référence le PDF du modèle dans le même dossier que les visuels de l’activité. [Images et modèles](../../docs/acm/catalogues/symetrie-a-completer.md)

## Démonstrations vidéo

**Voir le geste en vidéo** apparaît lorsqu’une démonstration est disponible pour la fiche. Elle montre le matériel et les gestes dans l’ordre, avec une piste de sous-titres en français. Le lecteur permet de mettre en pause et de télécharger le fichier MP4. En mode Libre, la démonstration suit les étapes de la fiche d’origine.

Les démonstrations sont des animations originales au rendu peint semi-réaliste, inspiré des illustrations TCF. La lumière douce et les textures aident à distinguer les doigts, le papier et les outils pendant chaque geste.

- Dans les 40 illusions optiques, les mains tracent les motifs, déplacent les gabarits et vérifient les longueurs ou les superpositions. [Illusions optiques](../../docs/acm/catalogues/illusions-optiques.md#vidéos)
- Dans les 40 exercices de symétrie, les mains reportent les points de l’autre côté de l’axe, tracent la partie à compléter et comparent les deux côtés. [Symétrie à compléter](../../docs/acm/catalogues/symetrie-a-completer.md#vidéos)
- Dans les 40 activités d’arts anciens, les démonstrations montrent comment placer les tesselles, imprimer un motif ou peindre et assembler les matériaux. [Arts anciens](../../docs/acm/catalogues/arts-anciens.md#vidéos)
- Les doigts rabattent le papier et appuient le long du pli. [Tête de chien en origami](../../public/lib/videos/acm/tete-de-chien-en-origami.mp4)
- Le pinceau trace la branche, puis le coton-tige dépose les fleurs. [Branche en fleurs au coton-tige](../../public/lib/videos/acm/branche-en-fleurs-au-coton-tige.mp4)
- Les doigts lissent les deux couches croisées et démoulent la coque après séchage. [Petite coupelle décorative](../../public/lib/videos/acm/petite-coupelle-decorative.mp4)

Renseigner `tutorialVideo.src` et `tutorialVideo.captions` dans la fiche une fois le MP4 et la piste française validés. Les fichiers sont dans `public/lib/videos/acm`.

## Sources d’inspiration

- Pliages traditionnels et gobelet en papier. [Origami Guide](https://origami.guide/howto/origami-step-by-step/), [Japan Society](https://www.japansociety.org.uk/rsn/lessons/resources/RSN-Resources-OrigamiCup.pdf).
- Série de photos d’un avion en papier à comparer avec la fiche avant toute réutilisation. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Files_by_ABF/How_to_build_a_paper_airplane).
- Observation de la nature et techniques d’impression. [ASU Art Museum](https://asuartmuseum.org/wp-content/uploads/2022/09/asu_art_museum-art_artist_resources-stamping_with_nature.pdf), [Peabody Essex Museum](https://www.pem.org/virtual-art-activities).
- Composition avec des formes de papier découpées. [National Gallery of Art](https://www.nga.gov/educational-resources/art-tales-pre-k/art-tales-henri-matisse).
- Construction des valeurs, du volume et des ombres au crayon. [Getty](https://www.getty.edu/education/teachers/classroom_resources/tips_tools/downloads/exploring_value.pdf).
