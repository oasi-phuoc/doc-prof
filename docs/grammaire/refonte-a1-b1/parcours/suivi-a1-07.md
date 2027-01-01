# A1.7 · Ça ne marche pas !

[Programme](a1-06-14.md) · [Inventaire des accès](../Acces-grammaire.csv) · [A1.6, lot c3937f2e4](suivi-a1-06.md)

La leçon `fle-a1-l05` concerne trois situations successives. On explique ce qu’un appareil ne permet plus de faire, on annonce une visite, puis on confirme au concierge la démarche demandée. Chaque sous-thème comporte un cours et quatre ateliers. Les illustrations de vocabulaire permettent d’identifier l’appareil, l’état est précisé par écrit.

| Atelier | Ce que l’élève doit regarder ou décider | Départ / maximum |
|---|---|---:|
| 231 · Tester les appareils | En service, jamais utilisable ou en panne depuis ce matin. Pour ce dernier cas, choisir la forme la plus précise, « je ne peux plus ». | 3 / 14 |
| 232 · Repérer les deux verbes | Souligner seulement la forme de « pouvoir » et entourer l’infinitif. | 5 / 50 |
| 233 · Comparer avant et après | Une action était possible, un incident l’empêche maintenant. Imposer « ne … plus » dans la transformation. | 3 / 50 |
| 234 · Demander de l’aide | Poser une question avec « Vous pouvez » et l’aide indiquée. Accepter une formule de politesse. | 3 / 50 |
| 241 · Lire le planning | S’appuyer sur le sujet de la phrase. « L’équipe de deux serruriers vient » et « Deux serruriers viennent ». | 4 / 50 |
| 242 · Compléter les appels | Distinguer la personne qui accueille et celle qui se déplace. L’ordre des deux répliques change. | 3 / 50 |
| 243 · Expliquer le déplacement | Écarter le travail étranger à l’intervention, par exemple poser un évier pour une lampe cassée. | 3 / 50 |
| 244 · Prévenir les locataires | Annoncer qui vient, à quelle heure et pour quelle tâche. Garder l’infinitif, accepter les deux positions de l’heure. | 3 / 50 |
| 251 · Classer les messages | Distinguer les consignes qui demandent de fixer une visite, d’écrire une information ou de montrer une image. | 3 / 50 |
| 252 · Compléter la conversation | Le concierge vouvoie son interlocuteur. La réponse est au singulier ou au pluriel selon le rôle. | 3 / 50 |
| 253 · Corriger le journal des appels | Réunir deux locataires pour la même démarche. Changer le sujet et accorder le verbe. | 3 / 50 |
| 254 · Confirmer une démarche | Répondre au concierge pour soi ou pour deux personnes. Garder l’action précise. | 3 / 50 |

## Provenance et conservation

Les situations de `depannage.ts` ont servi de point de départ. La [banque du parcours](../../../../src/fle/grammaire/a1/interventionsDomicile.ts) réunit 50 couples panne et demande d’aide, 50 ordres de travail et 50 messages. Les changements de personne, l’ordre des répliques et les variantes d’heure ne créent aucun cas supplémentaire. Le premier atelier se limite à quatorze images d’appareils. Pour un tirage commun, chaque atelier commence après les situations déjà utilisées dans le même sous-thème.

L’ancien ensemble de 74 accès, dont 16 accès individuels et les quatre objectifs G032 à G035, fait place à 15 entrées. Les 29 lignes d’archives conservent les références des anciennes fiches et formats. Pour G033, le premier atelier reprend la possibilité. Le [réemploi sur la buanderie](suivi-a1-08.md) distingue permission, obligation et souhait à la fin de A1.8.3.

## Contrôles et suite

Le contrôle A4 des 30 pages élève et corrigé ne signale aucun débordement. La campagne de pagination sur les tirages longs a porté sur 462 pages, avec 183 coupures automatiques et 1 131 cas répartis. Les tests vérifient les identifiants, le tirage, la modification, le maintien de la correction et la réouverture des anciens exercices.

```sh
node --test scripts/test-fle-depannage.cjs
node scripts/audit-fle-grammaire-historique.cjs --check
FLE_LEVEL=A1 FLE_LESSON=a1-l05 node scripts/audit-impression-fle.cjs --situations --parcours --pdf
```

La grammaire intègre « allumer », les couples de métiers et « prendre rendez-vous / note / une photo ». Le tri des cartes de vocabulaire reste à faire avec validation des audios et des images. Les réponses libres et l’édition en classe restent à relire avec une personne enseignante.
