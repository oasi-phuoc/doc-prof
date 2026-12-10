# Audit de la banque de problèmes, 10 décembre 2026

La banque d’Algèbre contient **708 modèles**, dont **432 nouveaux**. Chaque modèle est accessible dans « Toutes les opérations ». Le filtre « Opération du problème » permet de choisir une opération seule, une paire de signes ou un problème qui utilise au moins trois opérations.

| Opération | Modèles | Combinaison | Modèles |
| --- | ---: | --- | ---: |
| Addition | 100 | + et − | 50 |
| Soustraction | 100 | + et × | 50 |
| Multiplication | 100 | + et ÷ | 50 |
| Division | 100 | − et × | 50 |
| | | − et ÷ | 50 |
| | | × et ÷ | 50 |
| | | Trois opérations ou plus | 8 |

## Comparaison des énoncés

L’audit a comparé **250 278 paires**. Il a ignoré la ponctuation, les accents et les valeurs numériques, puis a répété la comparaison en masquant les prénoms recensés. Un ancien doublon sur le prix d’un lot de pains et plusieurs énoncés très proches ont été réécrits. Il reste **zéro doublon détecté**.

Cinq paires ont mérité une dernière relecture. Quatre concernent des achats. Le contenu du panier, les données à combiner ou la question posée diffèrent. La cinquième oppose le nombre de cases cachées par une étiquette au nombre de cases sur une page quadrillée.

## Corrigés et illustrations

- Le tirage par opération peut parcourir chaque catégorie sans répéter un modèle.
- Les corrigés des 432 nouveaux modèles ont été vérifiés sur six tirages chacun. Une modification de quantité par modèle a également été vérifiée dans l’énoncé, le corrigé et l’illustration.
- Les 708 modèles ont un support visuel en mode Images. Un problème utilise le schéma du filet. Les autres utilisent des images dont les chemins ont été vérifiés.
- Les 31 nouvelles images à fond transparent comprennent 13 scènes d’action et 18 objets. Les illustrations réutilisables sont associées aux quantités de chaque énoncé. Les scènes qui montrent deux fois Iryna ou deux fois Farid conservent la même apparence d’une situation à l’autre.

Les [tests de la banque](../../tests/interactive/problem-bank.test.mjs) permettent de revérifier les quotas, les énoncés sans leurs valeurs numériques, les liens des images et les corrigés.
