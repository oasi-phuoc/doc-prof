# Impression des fiches FLE A1 et A2

Le contrôle porte sur les 24 leçons de chaque niveau et leurs 136 sous-thèmes. Le format de référence est l’A4 portrait avec les paramètres d’origine du générateur, l’en-tête institutionnel et le pied de page lorsqu’ils sont prévus. Les guides pédagogiques sont comptés une seule fois.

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

## Refaire le contrôle du générateur

Utiliser une copie avec les images et polices locales, les dépendances du projet et Chromium pour Playwright. Pour utiliser le navigateur du système, définir par exemple `CHROMIUM_PATH=/usr/bin/chromium`.

```sh
# Une leçon avec vérification du nombre de pages PDF
FLE_LESSON=a1-l01 node scripts/audit-impression-fle.cjs --pdf

# Tous les types de fiches et dossiers A1 et A2
node scripts/audit-impression-fle.cjs

# Inclure les supports, situations, niveaux, formats de lecture et pistes
node scripts/audit-impression-fle.cjs --complet --pdf

# Vérifier la pagination et les points après une coupure
node --test --test-name-pattern='^Impression FLE' scripts/test-grammar-fle.cjs
```

La graine de tirage par défaut vaut 27. La variable `FLE_SEED` permet de la changer. Un échec indique la leçon, le support, la page et la version concernée. Les PDF de contrôle sont produits en mémoire. Pour examiner une page, ouvrir la même activité dans le générateur et choisir l’aperçu avant impression. Le classeur s’imprime séparément depuis la leçon.
