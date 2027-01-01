# Impression des fiches FLE A1 et A2 et de la grammaire B1

Le premier contrôle A1 et A2 a porté sur les 24 leçons de chaque niveau et leurs 136 sous-thèmes. Le format de référence est l’A4 portrait avec les paramètres d’origine du générateur, l’en-tête institutionnel et le pied de page lorsqu’ils sont prévus. Les guides pédagogiques sont comptés une seule fois.

## Bilan du premier contrôle

Le premier passage a produit 111 395 rendus en mode impression dans Chromium. Le tableau compte des pages affichées, y compris les corrigés et les répétitions d’une même fiche par plusieurs entrées du menu.

| Parcours testé | Rendus |
| --- | ---: |
| Fiches individuelles, dossiers et entraînements | 27 286 |
| Sélections du menu, dont vocabulaire et jeux de rôles | 23 860 |
| Ressources complémentaires et activités associées | 5 446 |
| Situations de communication, dont les deux niveaux de lecture | 27 652 |
| Supports des banques de leçons et parcours des quatre compétences | 24 984 |
| Classeur des leçons, avec les corrigés | 2 167 |

Les gabarits touchés ont été contrôlés de nouveau après correction. Le contrôle automatisé mesure les bords du contenu, les hauteurs disponibles, les images chargées et la position des cartes recto verso. La comparaison visuelle de PDF représentatifs complète ces mesures, en particulier pour les pages les plus remplies. Les contrôles portent sur les tirages testés. Les réglages personnalisés, les liens, la lecture des audios et la sortie sur imprimante physique restent à vérifier séparément.

## Grammaire B1

Le contrôle couvre les 22 fiches **La règle en situation** et les 75 présentations des 55 banques, avec les corrigés. Le générateur réservait trop peu de place pour les explications. Les sauts de page automatiques conservent désormais les mêmes questions sur chaque page de la fiche et du corrigé. Les QCM B1 occupent au plus deux questions par page. Les sauts manuels restent prioritaires.

Les tirages 27 et 83 comportent chacun 454 pages A4, soit 908 rendus avec les corrigés. Le contrôle des dimensions, des images, des débordements et du nombre de pages PDF ne signale aucune anomalie après correction. Ce résultat concerne les paramètres par défaut et les tirages contrôlés. Le confort de lecture en classe n’a pas été évalué lors de ce contrôle.

## Grammaire A1 à B1 après la correction des coupures

La séance peut réunir deux exercices. Si le second ne tient plus sur la page, il passe à la suivante. Un exercice long peut ensuite être réparti sur plusieurs pages. Le titre, les aides et les réponses doivent rester associés aux bons numéros. Vérifier la fiche élève et le corrigé avec le même tirage.

Au contrôle de la révision `7157b68a9` portant sur la pagination, les 63 leçons ont produit 10 702 rendus A4 et 969 coupures automatiques. Aucune anomalie n’a été détectée sur les sélecteurs contrôlés, dont ceux du texte à 14 pt. Ce passage vérifiait le rendu en mode impression dans Chromium. Le comptage des pages PDF demande une exécution avec `--pdf`.

Lorsqu’une fiche de grammaire est trop longue, le contrôle compare les identifiants `data-case` des ateliers avant et après la répartition sur les feuilles. Il vérifie que les questions restent dans le même ordre et que les réponses correspondantes figurent sur chaque page du corrigé. Le compteur « cas identifiés répartis » porte uniquement sur ces ateliers lorsque la fiche a été coupée. Les autres formats passent les contrôles géométriques et le décompte des pages PDF.

Pour contrôler une nouvelle banque, vérifier aussi un deuxième tirage, la correspondance des corrigés et la réouverture des fiches enregistrées avant la modification. Utiliser l’identifiant technique de la leçon, qui peut différer du numéro affiché. Par exemple, « Le temps » porte le numéro A1.4 dans le menu et l’identifiant `a1-l22` dans le générateur.

## Refaire le contrôle du générateur

Utiliser une copie avec les images et polices locales, les dépendances du projet et Chromium pour Playwright. Pour utiliser le navigateur du système, définir par exemple `CHROMIUM_PATH=/usr/bin/chromium`.

```sh
# Une leçon avec vérification du nombre de pages PDF
FLE_LESSON=a1-l01 node scripts/audit-impression-fle.cjs --pdf

# La grammaire des trois niveaux, puis les PDF de la leçon « Le temps »
node scripts/audit-impression-fle.cjs --situations
FLE_LEVEL=A1 FLE_LESSON=a1-l22 node scripts/audit-impression-fle.cjs --situations --pdf
FLE_LEVEL=A1 FLE_LESSON=a1-l22 FLE_SEED=83 node scripts/audit-impression-fle.cjs --situations --pdf

# Les 191 objectifs « Grammaire en contexte » avec les dix cas de chaque banque
node scripts/audit-impression-fle.cjs --contextes --pdf
FLE_LESSON=a1-l01 node scripts/audit-impression-fle.cjs --contextes --pdf

# Les règles et les entraînements de grammaire B1
FLE_LEVEL=B1 node scripts/audit-impression-fle.cjs --situations --pdf
FLE_LEVEL=B1 FLE_SEED=83 node scripts/audit-impression-fle.cjs --situations --pdf

# Tous les types de fiches et dossiers A1 et A2
node scripts/audit-impression-fle.cjs

# Inclure les supports, situations, niveaux, formats de lecture et pistes
node scripts/audit-impression-fle.cjs --complet --pdf

# Vérifier la pagination et les points après une coupure
node --test --test-name-pattern='^Impression FLE' scripts/test-grammar-fle.cjs
```

La graine de tirage par défaut vaut 27. La variable `FLE_SEED` permet de la changer. Un échec indique la leçon, le support, la page et la version concernée. Par défaut, les PDF de contrôle sont produits en mémoire. Pour examiner une page, ouvrir la même activité dans le générateur et choisir l’aperçu avant impression. Le classeur s’imprime séparément depuis la leçon.

L’option `--contextes` ouvre les objectifs disponibles dans le menu et recharge les archives à partir de leur identifiant. Chaque banque est essayée en entier. Le contrôle mesure les deux faces à taille normale avant de répartir les questions. Il vérifie le format A4, les images, la taille minimale de 14 pt pour les titres de questions, consignes et paragraphes de réponse, puis l’ordre des cas sur chaque couple de feuilles. Les petites légendes et les indications destinées à l’enseignant ont leur propre style. Le [relevé des banques en contexte](refonte-a1-b1/parcours/suivi-contextes.md) distingue les résultats d’impression de la relecture pédagogique.

## Constituer un dossier de fiches témoins

Pour une relecture rapide des trois niveaux, l’option `--temoins` sélectionne 21 exercices dans les menus de 14 leçons. On trouve entre autres les dialogues des salutations, les deux exercices de provenance, la lecture de l’heure, les comparaisons et les relatives. Chaque page élève est suivie de son corrigé.

```sh
# Conserver les épreuves dans un dossier neuf
export FLE_DOSSIER_PDF="$(mktemp -d)"
node scripts/audit-impression-fle.cjs --situations --pdf --temoins
FLE_SEED=83 node scripts/audit-impression-fle.cjs --situations --pdf --temoins
# En option, conversion en niveaux de gris avec Ghostscript (commande gs)
node scripts/audit-impression-fle.cjs --situations --pdf --temoins --monochrome
unset FLE_DOSSIER_PDF
```

Le nom du PDF contient la leçon, le tirage, le mode d’impression et le numéro de sa première page dans le contrôle. Le fichier texte associé indique pour chaque page le sous-thème, l’exercice et la face. L’export refuse d’écraser une épreuve existante. Utiliser un dossier neuf pour répéter les mêmes tirages. Les deux options d’export fonctionnent aussi sur une leçon complète en retirant `--temoins`.

Relire les images et les indices en niveaux de gris. Par exemple, les échantillons de tissu restent identifiables grâce au mot de couleur imprimé à côté. Vérifier sur un exemplaire papier que les traits de réponse et les repères restent perceptibles.

## Charte commune des exercices

À vérifier pour chaque exercice créé ou modifié en FLE A1, A2 et B1, dans la fiche élève et le corrigé.

- Conserver la famille de caractères de la fiche et le corps commun de **14 pt** pour les consignes, les exemples, le texte des dialogues, les propositions et les réponses. Utiliser les styles communs de [fle-page.css](../../src/grammaire/theory/fle/fle-page.css). Réserver les corps plus grands aux titres.
- Dans les cadres de théorie, garder un interligne d’au moins 1,5. Le gras et la couleur du thème repèrent uniquement la forme étudiée. Une formule à mémoriser en entier peut être mise en évidence intégralement.
- Mesurer les espacements avec [flePadding](../../src/fle/layout.ts). Laisser le blanc en bas de page. Les exercices de remise en ordre commencent avec sept phrases, 22 px avant la première et entre les questions. Utiliser le composant commun de remise en ordre et les classes grammaticales Gattegno.
- Utiliser [AnswerBox](../../src/fle/AnswerBox.tsx) sous le texte ou l’image. Dans les QCM de compréhension, la lettre précède la case. Respecter la hauteur de 28 mm des images du TCF.
- Dans **Contenu**, vérifier l’ordre des questions, le total visible et la banque. Le crayon ouvre l’éditeur de la question dans le panneau à droite. Tester le changement de format, l’enregistrement, l’annulation et le rétablissement.
- Contrôler une page avec en-tête puis une page courante. Augmenter la quantité et l’espacement pour vérifier l’avertissement. Réduire l’espacement et vérifier que les questions réapparaissent dans le même ordre.
