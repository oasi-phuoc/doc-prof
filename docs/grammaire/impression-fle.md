# Impression des fiches FLE A1 et A2 et de la grammaire B1

Le contrôle A1 et A2 porte sur les 24 leçons de chaque niveau et leurs 136 sous-thèmes. Le format de référence est l’A4 portrait avec les paramètres d’origine du générateur, l’en-tête institutionnel et le pied de page lorsqu’ils sont prévus. Les guides pédagogiques sont comptés une seule fois.

## Bilan du contrôle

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

Les tirages 27 et 83 comportent chacun 454 pages A4, soit 908 rendus avec les corrigés. Le contrôle des dimensions, des images, des débordements et du nombre de pages PDF ne signale aucune anomalie après correction. Ce résultat concerne les paramètres par défaut et les tirages contrôlés. Une vérification en classe reste nécessaire pour le confort de lecture.

## Refaire le contrôle du générateur

Utiliser une copie avec les images et polices locales, les dépendances du projet et Chromium pour Playwright. Pour utiliser le navigateur du système, définir par exemple `CHROMIUM_PATH=/usr/bin/chromium`.

```sh
# Une leçon avec vérification du nombre de pages PDF
FLE_LESSON=a1-l01 node scripts/audit-impression-fle.cjs --pdf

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

La graine de tirage par défaut vaut 27. La variable `FLE_SEED` permet de la changer. Un échec indique la leçon, le support, la page et la version concernée. Les PDF de contrôle sont produits en mémoire. Pour examiner une page, ouvrir la même activité dans le générateur et choisir l’aperçu avant impression. Le classeur s’imprime séparément depuis la leçon.
