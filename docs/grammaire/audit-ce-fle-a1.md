# Compréhension écrite FLE A1 · Audit des 85 sous-thèmes

## Résultat

Le générateur et Figaro proposent **9 218 textes distincts** dans **9 348 entrées**. Un même document peut convenir à plusieurs sous-thèmes. Chacun des dix formats compte au moins dix lectures par sous-thème.

| Évolution du catalogue | Entrées |
| --- | ---: |
| Catalogue examiné après mise à jour de `main` à `f86eb90f0` | 11 014 |
| Scénarios retirés des tirages de lecture | −800 |
| Associations retirées entre documents partagés et sous-thèmes | −936 |
| Nouvelles lectures rédigées avec quatre questions chacune | +70 |
| **Catalogue proposé après correction** | **9 348** |

## Les deux niveaux de lecture

| Niveau | Texte | Questions par défaut |
| --- | --- | --- |
| Facile · A1.1 | Le plus souvent trois à cinq phrases, parfois davantage pour les dialogues ou les informations nécessaires aux réponses | 5 |
| Difficile · A1.2 | Un seul document plus développé sur la même situation, avec des détails, des causes et des conséquences | 10 |

La sélection du niveau est disponible dans la composition de la fiche, les réglages de la lecture et la banque de compréhension écrite de Figaro. Les cinq premières questions et leurs réponses restent les mêmes. Les cinq suivantes exploitent les précisions du texte long, l’ordre des événements ou le sens d’une expression. Le niveau facile est proposé par défaut. Les fiches avec une sélection personnalisée conservent leurs questions quand le support et le niveau ne changent pas.

Les lectures qui possédaient déjà deux versions conservent leur progression. Pour les 87 documents partagés, une version courte a été rédigée et le document complet sert de version difficile. Pour les autres lectures, le programme choisit des passages et des questions réutilisables selon le titre, le sous-thème, le format ou les indices du texte. Les [ressources de lecture](../../src/fle/lectures/niveaux) comprennent également des questions propres à certains titres et des reformulations de vocabulaire. Un même passage peut donc revenir dans plusieurs fiches.

## Ce qui change pour les élèves

- Dans **Essayer un vêtement**, Samira demande si elle peut échanger le pantalon de son fils, trop petit, et propose de rapporter le ticket de caisse. L’élève identifie le destinataire du pantalon, le lieu de l’essayage, la taille demandée et le document à apporter.
- Dans **La description physique**, les annonces portent sur l’apparence d’une personne. L’avis de recherche d’un chien reste dans **Les animaux domestiques**.
- Dans **Les quatre saisons**, une sortie sur le lac sans indication de saison a été écartée. Dans **Les nationalités**, un concert permet de retrouver le pays d’origine de deux artistes.
- Dans **Les devoirs et les examens**, « d’choisir » devient « de choisir ». Dans **Les outils du bureau**, le texte distingue la lettre « e » et la touche « é ».

## Diagnostic et compatibilité

Dans 40 sous-thèmes, les vingt premières positions pouvaient fournir 723 textes construits à partir d’un modèle et 77 activités reprises de l’écoute. Le modèle d’annonce réutilisait l’objet de la leçon, y compris une carte d’assurance, des médicaments ou une carte d’embarquement. Le ticket de caisse apparaît dans le contexte d’achat A2 qui alimente ce même modèle. Le contrôle du catalogue A1 initial n’a pas retrouvé cette formulation exacte avec le ticket.

Les nouvelles sélections A1 utilisent uniquement des lectures rédigées. Sur les 1 153 associations initiales de documents partagés, 217 ont été conservées [par sous-thème](../../src/fle/documents/lectures/selection-a1.json). Les documents partagés écartés restent lisibles depuis les fiches qui les utilisaient. Les 800 positions génériques renvoient à des lectures du même sous-thème, chacune avec les deux niveaux de lecture. Les anciennes sélections de questions de ces scénarios ne sont pas transposées au nouveau texte. L’annonce commune aux autres activités utilise désormais un objet que l’on peut réellement donner.

## Contrôles et limites

La recherche sur l’ensemble du corpus a porté sur les modèles répétés, les dons invraisemblables, les formulations suspectes et les indices des réponses. La relecture manuelle a ciblé les cas signalés, le classement des documents partagés et les nouvelles lectures. Elle ne couvre pas chaque phrase des 9 218 textes.

- `node scripts/test-fle-ce-pertinence.cjs` contrôle la provenance et les tirages, les doublons dans un sous-thème, les formats et les questions. Il vérifie **46 740 questions** au niveau facile et **93 480** au niveau difficile, dont **46 740 supplémentaires**. Il contrôle également la conservation des cinq premières questions, la longueur relative des versions, les énoncés distincts, la présence d’une seule réponse marquée correcte et le tirage dans Figaro. Ces décomptes incluent les questions réutilisées. Une relecture humaine reste nécessaire pour juger le naturel de chaque enchaînement et les nuances de sens.
- `node scripts/test-fle-ce-formats.cjs` vérifie notamment les longueurs, les illustrations, les réponses et le rendu des nouveaux supports.
- `node scripts/test-fle-documents.cjs` vérifie les liens entre supports, exercices et corrigés.

## Détail par sous-thème

Les retraits concernent uniquement les nouveaux tirages. La colonne « Partagés retirés » compte les associations écartées. Les documents conservés sont inclus dans la dernière colonne.

| Sous-thème | Avant | Scénarios retirés | Partagés retirés | Ajouts | Après |
| --- | ---: | ---: | ---: | ---: | ---: |
| Les salutations | 100 | 0 | 5 | 5 | 100 |
| L’identité | 115 | 0 | 4 | 4 | 115 |
| Les nationalités | 115 | 0 | 8 | 8 | 115 |
| Les métiers | 115 | 0 | 6 | 6 | 115 |
| La famille | 115 | 0 | 0 | 0 | 115 |
| La situation familiale | 115 | 0 | 0 | 0 | 115 |
| La famille élargie | 115 | 0 | 0 | 0 | 115 |
| La description du lieu | 110 | 20 | 4 | 14 | 100 |
| La description physique | 115 | 0 | 6 | 6 | 115 |
| Le caractère | 110 | 20 | 8 | 18 | 100 |
| Le calendrier | 115 | 0 | 8 | 8 | 115 |
| Les mois | 139 | 20 | 13 | 0 | 106 |
| Les quatre saisons | 134 | 0 | 17 | 0 | 117 |
| Lire l’heure sur un cadran | 134 | 0 | 5 | 0 | 129 |
| Les invitations | 130 | 0 | 2 | 0 | 128 |
| Le buffet | 130 | 0 | 10 | 0 | 120 |
| L’adresse | 127 | 0 | 8 | 0 | 119 |
| Les types de logement | 127 | 0 | 8 | 0 | 119 |
| Les pièces et l’extérieur | 127 | 0 | 10 | 0 | 117 |
| Les appareils de la maison | 123 | 0 | 6 | 0 | 117 |
| Les réparateurs | 123 | 0 | 8 | 0 | 115 |
| Les pannes et les problèmes domestiques | 123 | 0 | 8 | 0 | 115 |
| L’immeuble | 130 | 0 | 12 | 0 | 118 |
| Les qualités des voisins | 130 | 0 | 15 | 0 | 115 |
| Les règles de voisinage | 130 | 0 | 12 | 0 | 118 |
| Les animaux domestiques | 130 | 0 | 14 | 0 | 116 |
| Les règles de la classe | 130 | 0 | 14 | 0 | 116 |
| Les cours et les horaires | 132 | 0 | 9 | 0 | 123 |
| Se repérer dans l’école | 132 | 0 | 12 | 0 | 120 |
| Le matériel et les consignes | 132 | 0 | 15 | 0 | 117 |
| Les devoirs et les examens | 132 | 0 | 15 | 0 | 117 |
| L’inscription et la carte d’étudiant | 132 | 0 | 13 | 0 | 119 |
| Les moments de la journée | 129 | 0 | 6 | 0 | 123 |
| Les habitudes du matin et du soir | 129 | 0 | 12 | 0 | 117 |
| La toilette et les vêtements | 129 | 0 | 14 | 0 | 115 |
| Les trois repas | 129 | 0 | 9 | 0 | 120 |
| Les activités du quotidien | 129 | 0 | 10 | 0 | 119 |
| Les outils du bureau | 126 | 0 | 9 | 0 | 117 |
| Les collègues | 126 | 0 | 8 | 0 | 118 |
| Dans l’entreprise | 126 | 0 | 6 | 0 | 120 |
| Essayer un vêtement | 129 | 0 | 13 | 1 | 117 |
| Choisir un cadeau | 129 | 0 | 13 | 0 | 116 |
| Choisir une couleur | 129 | 0 | 14 | 0 | 115 |
| Les accessoires | 129 | 0 | 14 | 0 | 115 |
| Les matières | 129 | 0 | 14 | 0 | 115 |
| Les vêtements et les accessoires | 129 | 0 | 12 | 0 | 117 |
| Commander un plat sans viande | 129 | 0 | 14 | 0 | 115 |
| Choisir une boisson | 129 | 0 | 12 | 0 | 117 |
| Les fruits et les légumes | 134 | 20 | 14 | 0 | 100 |
| Le pain et les sandwichs | 134 | 20 | 13 | 0 | 101 |
| Les viennoiseries | 134 | 20 | 13 | 0 | 101 |
| Les pâtisseries | 134 | 20 | 13 | 0 | 101 |
| Les recettes et les quantités | 134 | 20 | 12 | 0 | 102 |
| Les parties du corps | 130 | 20 | 10 | 0 | 100 |
| Les parties du visage | 130 | 20 | 10 | 0 | 100 |
| Dire où on a mal | 130 | 20 | 10 | 0 | 100 |
| Déplacer un rendez-vous médical | 130 | 20 | 10 | 0 | 100 |
| Les symptômes | 130 | 20 | 10 | 0 | 100 |
| Les professionnels de santé | 130 | 20 | 10 | 0 | 100 |
| Les centres de soins | 130 | 20 | 9 | 0 | 101 |
| Les documents de la pharmacie | 130 | 20 | 8 | 0 | 102 |
| Les médicaments | 130 | 20 | 9 | 0 | 101 |
| Les produits de soin et d’hygiène | 130 | 20 | 10 | 0 | 100 |
| Les blessures | 130 | 20 | 10 | 0 | 100 |
| Trouver la pharmacie de garde | 130 | 20 | 9 | 0 | 101 |
| Prendre le bon bus | 134 | 20 | 13 | 0 | 101 |
| Indiquer un chemin à pied | 134 | 20 | 12 | 0 | 102 |
| Les lieux en ville | 134 | 20 | 10 | 0 | 104 |
| Lire un horaire de train | 134 | 20 | 11 | 0 | 103 |
| Acheter un titre de transport | 134 | 20 | 12 | 0 | 102 |
| Partager un trajet en voiture | 134 | 20 | 14 | 0 | 100 |
| Partir en car | 134 | 20 | 14 | 0 | 100 |
| Vérifier un vol | 138 | 20 | 17 | 0 | 101 |
| Enregistrer et retrouver ses bagages | 138 | 20 | 16 | 0 | 102 |
| Préparer ses documents de voyage | 138 | 20 | 18 | 0 | 100 |
| Réserver une chambre | 138 | 20 | 14 | 0 | 104 |
| Choisir une formule de séjour | 138 | 20 | 16 | 0 | 102 |
| Décrire la chambre | 138 | 20 | 18 | 0 | 100 |
| Explorer les paysages suisses | 138 | 20 | 13 | 0 | 105 |
| Quel temps fait-il ? | 138 | 20 | 15 | 0 | 103 |
| Proposer une activité sportive | 144 | 20 | 24 | 0 | 100 |
| Inviter à un spectacle | 144 | 20 | 10 | 0 | 114 |
| Organiser une visite au musée | 144 | 20 | 20 | 0 | 104 |
| Trouver le lieu de la sortie | 144 | 20 | 16 | 0 | 108 |
| Rencontrer les artistes | 144 | 20 | 18 | 0 | 106 |
| **Total** | **11 014** | **800** | **936** | **70** | **9 348** |
