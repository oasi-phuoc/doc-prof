# A1.1 et A1.2 · Relecture des sept références

[Attendus](a1-01-02.md) · [Accès relevés](../Acces-grammaire.csv)

## Parcours de référence

Les sept sous-thèmes retrouvent leurs 144 entrées de grammaire dans l’ordre d’origine, théories comprises. Les deux lectures de l’arbre restent avant la théorie. Les indicateurs temporels et les prépositions ont leurs propres exercices. Les pronoms possessifs retirés restent accessibles dans les anciennes fiches.

Parmi les 70 modèles du [cahier A1](../../cahier-a1/Cahier-FLE-A1.pdf), 21 reprennent les titres de la série sur les déterminants possessifs. Le menu garde les entrées originales. Six variantes de cette série ont leur propre accès, dont les portraits et les questions à poser à un ami. Les 49 exercices des six autres sous-thèmes et deux fiches de théorie supplémentaires apparaissent aussi dans **Exercices complémentaires**. Ces 57 accès restent facultatifs.

Le test `node --test scripts/test-fle-cahier-rencontres.cjs` vérifie les clés d’origine, les nouveaux supports, la réouverture après export et la conservation des questions personnalisées. Le test `scripts/test-fle-cahier-a1.cjs` contrôle aussi les liens entre les 405 modèles du cahier et les exercices proposés.

## Comparaison avec l’ancien catalogue

Relevé sur le catalogue après `7dab6e2f7`. Les accès individuels et les entrées du dossier sont comptés une seule fois chacun, hors archives et ressources annexes. Les 144 accès se répartissent entre les quatre sous-thèmes de présentation et les trois sous-thèmes de famille. Ce relevé laisse les exercices inchangés.

| Sous-thème | Accès | Point contrôlé | Écart à vérifier ou décision à préserver |
|---|---:|---|---|
| Les salutations | 12 | Deux règles distinctes pour le registre et les pronoms. Vingt dialogues à compléter. Douze mots actifs. | Les douze cartes suivent l’ordre prévu. Les quatre ajouts facultatifs du cahier restent à examiner. |
| L’identité | 9 | Le menu distingue les questions et les réponses. Le nom et l’âge sont traités ensemble. | Le menu contient « Trouver la question » et « Trouver la question · identité ». Comparer le dossier au contexte G004 sur le champ réellement manquant. Les cartes A et B à échanger ne constituent pas une étape autonome du menu. |
| Les nationalités | 22 | Trois rubriques distinguent provenance, être et accord. Les contrôles couvrent 48 pays, les douze portraits de provenance et les réponses après modification. | Préserver le pays écrit à côté du drapeau et les données des personnages. La première activité d’accord présente un tableau de formes. |
| Les métiers | 19 | Deux rubriques distinguent le nom du métier et avoir. Le premier exercice d’accord utilise des articles. Les exercices de portrait exploitent les données du travail. | Garder les noms et les objets dans l’énoncé. Éviter de faire deviner un métier d’après l’apparence. |
| La famille | 22 | Deux lectures d’arbre avant la fiche des déterminants. Dix arbres testés dans les deux sens, sans question sur une personne déjà entourée. | Conserver les arbres et les possessifs. Les vingt formats de la réserve restent proposés. La sélection de départ doit être distinguée de la liste de ces formats. |
| La situation familiale | 34 | Les indicateurs temporels ont leur propre série. « Nous sommes en couple depuis six mois » y traite une durée. | Six rubriques existent, dont « Ton, ta et tes » et « Son, sa et ses ». Le regroupement en une fiche demandé dans le cahier n’est pas réalisé. Ne pas retirer les fiches déjà enregistrées. |
| La famille élargie | 26 | Dix autres arbres et les deux modes de lecture. Sur les cartes complètes, 44 questions de prénoms et 48 questions de liens par arbre. Le côté de la famille change selon l’arbre. | Les statuts et les liens coexistent dans « Les prépositions et la famille ». Le partage entre les deux sous-thèmes demeure à travailler. La banque écarte « marié avec » des erreurs imposées. |

## Contrôles

Les 17 tests des trois scripts passent ensemble. La vérification des arbres parcourt les vingt familles, contrôle les données de chaque corrigé et refuse les questions identiques à l’intérieur d’un même tirage. Elle vérifie en particulier le gendre et la belle-fille du point de vue du grand-parent indiqué. Une revue humaine de chaque formulation reste nécessaire.

Le contrôle des salutations utilisait encore l’ancienne fiche de cinq questions comme modèle du premier exercice d’accord des nationalités et des métiers. Le test vérifie désormais le tableau et les articles actifs, puis rouvre explicitement la révision enregistrée pour contrôler ses cinq réponses, leur ordre et le modèle de production.

```sh
node --test --test-concurrency=2 scripts/test-fle-salutations.cjs scripts/test-fle-famille.cjs scripts/test-fle-nationalites.cjs
node scripts/audit-fle-grammaire-historique.cjs --check
```
