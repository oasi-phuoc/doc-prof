# Suivi des banques de compétences FLE

**Grammaire FLE · Nouvelle refonte** — [Cahier des charges et progression par sous-thème](../grammaire/refonte-a1-b1/parcours/README.md). Les exercices d’origine de « Faire connaissance » et « Parler de sa famille » servent de références. Les nouveaux ateliers et les variantes sont accessibles dans le générateur.

Le [cahier des charges des quatre compétences](cahier-des-charges-quatre-competences.md) décrit les formats attendus en CE, CO, PE et PO, la progression de A1 à B1 et les contrôles à effectuer pour chaque lot.

Le [tableau des quatre compétences](FLE-quatre-competences.xlsx) mesure les 85 sous-thèmes A1, les 55 sous-thèmes A2 et les 15 leçons B1. Le [suivi des missions](Suivi-FLE.xlsx) inclut aussi la bibliothèque transversale « Communication » de B1. Ce 156e accès sert à retrouver des supports existants et possède cinq missions propres. Il est exclu des quotas de documents par leçon.

Pour actualiser les deux classeurs avec le même relevé du générateur, exécuter cette commande à la racine du dépôt avec les dépendances Node du projet et Python 3 équipé d’openpyxl.

```sh
node scripts/bilan-competences-fle.cjs | python3 scripts/bilan-competences-fle.py docs/fle/FLE-quatre-competences.xlsx docs/fle/Suivi-FLE.xlsx
```

- Le déficit d’un format est la somme des écarts à dix dans chaque leçon, avec un minimum de zéro par leçon. Un surplus dans une autre leçon ne réduit pas cet écart.
- La compréhension orale type 1 compte les choix proposés après dédoublonnage du menu. Un document peut servir dans plusieurs leçons. Les nombres de chemins audio distincts sont calculés séparément, avec et sans la bibliothèque.
- Le type 2 combine quatre extraits et six images à partir d’un répertoire partagé. La colonne « Écoutes 2 · liens » compte les associations à ajouter pour proposer dix extraits prioritaires par leçon. Un dialogue peut convenir à plusieurs leçons. Le nombre de tirages ne mesure pas le nombre de scénarios originaux. Pour les 22 premiers sous-thèmes A1, du premier bonjour aux pannes domestiques, les nouveaux tirages utilisent les listes de [scènes et dialogues](../../src/fle/co/scenes-missions.ts). Au moins deux dialogues travaillent directement la notion et les six images proviennent du même ensemble thématique. Une fiche enregistrée conserve son tirage jusqu’à la demande explicite de nouvelles questions. Les codes des scènes figurent dans les QR imprimés et doivent rester stables.
- L’onglet « Correspondance » compte les sujets de production écrite rédigés pour la leçon. Une réponse reprise du TCF reste disponible dans le menu. Elle ne compte pas parmi les dix courriels ou les dix messages dédiés. Les deux niveaux d’un même sujet comptent une seule fois.
- Les illustrations de la production écrite sont vérifiées sur le rendu élève standard. Les pictogrammes ou adresses valides ne garantissent pas que la scène illustre précisément la demande.
- La production orale type 1 compte les scénarios numérotés de jeu de rôles. Le nombre d’objectifs distincts correspond au texte de la mission. La diversité des consignes et des rôles nécessite une relecture pédagogique.
- Le type 2 concerne les sous-thèmes A1. Seules les histoires dont les quatre fichiers existent sont comptées comme illustrées. Certaines reprennent des illustrations de missions. Les deux volumes de travail se recoupent.
