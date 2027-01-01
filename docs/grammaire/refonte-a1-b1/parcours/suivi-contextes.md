# Grammaire en contexte · Relecture des 191 banques historiques

Les 191 objectifs ont chacun dix exercices accompagnés d’un corrigé. **100 objectifs sont dans le menu**, dont 12 en A1, 66 en A2 et 22 en B1. Les 91 autres restent accessibles en rouvrant les fiches A1 enregistrées. Les renvois de la bibliothèque B1 mènent aux mêmes 22 banques.

## Relecture du premier lot · Les 12 objectifs A1 du menu

Les 120 exercices ont été relus en comparant la tâche demandée, les données fournies, la réponse et le critère de correction. Les modifications portent sur 38 cas, soit huit exemples A, six exemples B et vingt-quatre variantes. Les codes et les positions des questions sont conservés. Les lettres et chiffres de la deuxième colonne désignent les cas à retrouver dans l’onglet **Exercices** du [classeur de répartition](../Repartition-grammaire-A1-B1.xlsx).

| Objectif | Cas modifiés | Point à observer en classe |
|---|---|---|
| G001 · Saluer | A, B, 6, 10 | Face à la professeure, « vous » marque la politesse. Face aux deux amis, il désigne le groupe. Vérifier la forme du verbe dans les deux situations. |
| G002 · Pronoms sujets | A, B, 3 à 5 | Les deux visiteuses répondent « Nous allons bien ». Un camarade parle ensuite d’elles en disant « Elles vont bien ». Le changement de point de vue est explicite. |
| G003 · Présenter une personne | 4, 5 | Pour Sami, le bracelet fournit un prénom et un âge. Une réponse avec « Il s’appelle » et « il a » suffit. |
| G004 · Demander une information | 3, 9 | Sur la fiche de Farah, seule la case du nom de famille est vide. Dans « Quelle est ton adresse ? », le féminin reste visible dans « quelle ». |
| G005 · Provenance | A, 3, 6 | Après l’exemple de la France, vérifier « du Maroc », « d’Italie » et « de Suisse ». Sur le billet, l’élève doit identifier le pays de départ. |
| G006 · Être au présent | B, 3, 7 | La réponse « Nous sommes allemands » appelle une question avec « vous êtes », puis une présentation avec « ils sont ». Accepter aussi l’interrogation par inversion. |
| G007 · Nationalités | A, B, 3 | Dans le passage d’« allemande » à « allemand », l’élève entoure la lettre sur la forme féminine. Pour « suisse », aucune lettre ne disparaît. |
| G008 · Prénom, provenance, nationalité | A, 8, 10 | La carte de Fatima donne le modèle. Celle de Luca permet d’écrire « Il s’appelle Luca. Il vient d’Italie. Il est italien. » Le pays de départ de Marta diffère de son pays de nationalité. |
| G009 · Métiers | A, B, 5, 6 | « C’est un boulanger » et « Il est boulanger » présentent le même homme. Dans le registre de la boulangerie, contrôler séparément le nombre et les marques du pluriel. |
| G010 · Avoir au présent | A, 8 | Les deux clés appartiennent aux deux mécaniciens. Avec les gants, le sujet change entre « vous avez » et « les mécaniciens ont ». |
| G011 · Être ou avoir | B, 7, 10 | L’élève distingue une qualité et un objet. « La vendeuse est très patiente » et « La vendeuse a des lunettes » utilisent les deux groupes proposés. |
| G014 · État civil | A, 3, 5, 10 | Sonia est fiancée aujourd’hui. « Je me marie en juin » a aussi un verbe au présent. L’élève identifie sa situation actuelle à partir du sens. |

**Reste à relire dans cette passe** · 66 objectifs A2 et 22 B1 du menu, puis 91 archives A1. Les 191 décisions « À relire » et les remarques du classeur sont conservées. Pour valider une banque en classe, relever le code du cas, les réponses également acceptables et les difficultés observées. Reporter la décision dans la feuille du niveau.

## Contrôle des feuilles élève et des corrigés

Le passage en couleur avec le tirage 27 a porté sur les 63 leçons. Chaque banque est ouverte avec ses dix cas. La feuille élève et son corrigé ont les mêmes numéros après chaque coupure. La mesure s’effectue à taille normale avant de répartir les cas sur les pages.

| Niveau | Objectifs | Exercices | Pages A4, deux versions comprises | Coupures automatiques |
|---|---:|---:|---:|---:|
| A1 | 103 | 1 030 | 830 | 312 |
| A2 | 66 | 660 | 542 | 205 |
| B1 | 22 | 220 | 194 | 75 |
| **Total** | **191** | **1 910** | **1 566** | **592** |

Aucune erreur de format, de débordement, de ressource ou d’ordre des cas n’a été signalée. Le contrôle visuel de G008-A a permis de remplacer l’âge par la nationalité sur les deux cartes de cet exercice. Les trois traits restent vides pour Luca sur la fiche élève. Le test des nationalités en contexte compare les trois phrases imprimées du corrigé à la réponse de la banque.

Pour reproduire le contrôle, voir les [réglages d’impression](../../impression-fle.md) et lancer ces commandes depuis la racine du dépôt.

```sh
python3 scripts/import-fle-contextes.py --check
python3 scripts/suivi-fle-contextes.py --check
node scripts/audit-fle-grammaire-historique.cjs --check
node --test scripts/test-fle-contextes.cjs scripts/test-fle-grammaire-variantes-a1.cjs
node scripts/audit-impression-fle.cjs --contextes --pdf
```
