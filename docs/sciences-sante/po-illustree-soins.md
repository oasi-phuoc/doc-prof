# PO illustrée — Chez le médecin et à la pharmacie

Le format des fichiers, le prompt de génération et les critères de recette sont dans le [cahier des charges commun](../grammaire/implementation/po-illustree/cahier-des-charges.md). Le [suivi](../grammaire/implementation/po-illustree/suivi.md) donne l’état de production du lot.

En A1, chaque ligne donne quatre fichiers à produire ou à vérifier dans l’ordre. En A2, chaque ligne donne un cadre unique. La dernière colonne indique une piste de réemploi quand un rapprochement est établi.

Pour les scènes de rendez-vous, de consultation et d’accueil, comparez les quatre images avec la description du support TCF. Dans la série de rendez-vous actuelle, le cadrage reste chez la dame pendant l’appel, y compris quand elle note le créneau. Le modèle rédigé pour Sciences et santé décrit cette partie visible et le jeu de rôle fournit la voix du cabinet. Au comptoir et au cabinet, les visuels sont réutilisables avec un dialogue adapté à la nouvelle tâche linguistique.

<a id="rdv"></a>

## Prendre, déplacer ou annuler un rendez-vous

**Cible orale.** Je voudrais…, est-ce que…, à quelle heure, le mardi/à neuf heures.

**Existant.** `sante-soins-po-rendez-vous-a1`, `sante-soins-po-consultation-a2`. **Préparation.** A1 5 · A2 5.

| ID · niveau | Situation | Images à produire ou à reprendre | Action à jouer | Réemploi à vérifier |
| --- | --- | --- | --- | --- |
| `ss-po-rdv-01` · A1 | Appeler pour un contrôle | 1. Une dame décroche le téléphone du salon<br>2. Elle formule sa demande<br>3. Elle écrit le créneau proposé<br>4. Elle raccroche, carnet ouvert | Demandez un rendez-vous, donnez un nom fictif et répétez le créneau. | [TCF · tcf-a0a1-po-img-prendre-rendez-vous](../../src/tcf/content/a0-a1/po.json) |
| `ss-po-rdv-02` · A1 | Au guichet pour un contrôle de la vue | 1. Un homme entre dans le hall d’un centre de santé<br>2. Il salue l’assistante au guichet<br>3. Elle montre son agenda<br>4. Il range la carte de rendez-vous | Demandez le jour et l’heure du rendez-vous au guichet. | — |
| `ss-po-rdv-03` · A1 | Décaler le rendez-vous du matin | 1. Une étudiante compare ses cahiers et le calendrier<br>2. Elle appelle le cabinet<br>3. La secrétaire montre deux cases de l’après-midi dans son agenda<br>4. L’étudiante entoure le nouveau créneau | Dites que le matin est impossible et choisissez un horaire l’après-midi. | — |
| `ss-po-rdv-04` · A1 | Prévenir qu’on ne peut pas venir | 1. Un homme en tenue de travail ouvre son carnet<br>2. Il appelle depuis la salle de pause<br>3. L’assistante barre son créneau<br>4. Il enlève le rappel de son calendrier | Annulez le rendez-vous en donnant le nom, le jour et l’heure. | — |
| `ss-po-rdv-05` · A1 | Demander l’adresse du cabinet | 1. Une femme appelle avec une carte du quartier sur la table<br>2. L’employé regarde le plan affiché au cabinet<br>3. Elle montre l’arrêt du bus sur sa carte<br>4. Elle note le repère près du téléphone | Demandez l’adresse et vérifiez que vous avez bien compris le repère. | — |
| `ss-po-rdv-06` · A2 | Négocier un créneau au téléphone | Dans son salon, une dame tient le combiné et un stylo au-dessus de son carnet, près des lunettes | Refusez le mardi après-midi, demandez un matin et reformulez le jour et l’heure retenus. | [TCF · tcf-a1a2-po-img-rendez-vous](../../src/tcf/content/a1-a2/po.json) |
| `ss-po-rdv-07` · A2 | Rendez-vous sur deux sites possibles | À l’accueil du centre, une secrétaire montre un plan avec deux bâtiments et deux cartes à un usager | Comparez les deux sites, précisez le trajet possible et confirmez celui que vous choisissez. | — |
| `ss-po-rdv-08` · A2 | Demander un accueil accessible | Devant le comptoir, une personne en fauteuil parle avec l’assistant qui montre sur le plan une entrée avec rampe | Demandez par quelle entrée venir et vérifiez si le cabinet est au rez-de-chaussée. | — |
| `ss-po-rdv-09` · A2 | Appeler pour un proche qui est là | Un homme tient le téléphone près de sa tante, qui lui montre son carnet ouvert | Dites pour qui vous appelez, transmettez une préférence et demandez ce qu’il faut apporter. | — |
| `ss-po-rdv-10` · A2 | Confirmer après un message du cabinet | Une personne réécoute son téléphone, deux créneaux entourés sur un carnet | Rappelez pour vérifier lequel est confirmé et demandez un message de confirmation. | — |

**Images prêtes.** Dix sujets, vingt-cinq images dans l’ordre du cahier. [Registre des médias, provenance et descriptions](po-illustree-rdv-medias.json)

| Sujet | Images |
| --- | --- |
| Appeler pour un contrôle · A1 | [1](../../public/lib/images/tcf/po/a1/prendre-rendez-vous-1.webp) · [2](../../public/lib/images/tcf/po/a1/prendre-rendez-vous-2.webp) · [3](../../public/lib/images/tcf/po/a1/prendre-rendez-vous-3.webp) · [4](../../public/lib/images/tcf/po/a1/prendre-rendez-vous-4.webp) |
| Au guichet pour un contrôle de la vue · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-rdv-02-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-rdv-02-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-rdv-02-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-rdv-02-04.webp) |
| Décaler le rendez-vous du matin · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-rdv-03-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-rdv-03-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-rdv-03-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-rdv-03-04.webp) |
| Prévenir qu’on ne peut pas venir · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-rdv-04-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-rdv-04-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-rdv-04-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-rdv-04-04.webp) |
| Demander l’adresse du cabinet · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-rdv-05-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-rdv-05-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-rdv-05-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-rdv-05-04.webp) |
| Négocier un créneau au téléphone · A2 | [1](../../public/lib/images/tcf/po/a2/rendez-vous.webp) |
| Rendez-vous sur deux sites possibles · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-rdv-07.webp) |
| Demander un accueil accessible · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-rdv-08.webp) |
| Appeler pour un proche qui est là · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-rdv-09.webp) |
| Confirmer après un message du cabinet · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-rdv-10.webp) |

<a id="consultation"></a>

## Chez le médecin, décrire ce qui ne va pas

**Cible orale.** J’ai mal à/au/aux, depuis, quand, je peux/je ne peux pas.

**Existant.** `sante-soins-po-rendez-vous-a1`, `sante-soins-po-consultation-a2`. **Préparation.** A1 5 · A2 5.

| ID · niveau | Situation | Images à produire ou à reprendre | Action à jouer | Réemploi à vérifier |
| --- | --- | --- | --- | --- |
| `ss-po-consultation-01` · A1 | Mal à la tête | 1. Une jeune femme assise porte la main à la tempe<br>2. La médecin écoute sa réponse<br>3. La médecin lui remet une feuille<br>4. La patiente sourit en tenant la feuille | Dites où vous avez mal et depuis quand. Demandez de répéter si nécessaire. | [TCF · tcf-a0a1-po-img-chez-le-docteur](../../src/tcf/content/a0-a1/po.json) |
| `ss-po-consultation-02` · A1 | Le genou après le sport | 1. Une personne pose son sac de sport près du siège<br>2. Elle montre son genou au médecin<br>3. Elle indique un jour sur un calendrier de bureau<br>4. Elle reprend son sac après l’échange | Précisez le côté, le jour du début et le sport pratiqué. | — |
| `ss-po-consultation-03` · A1 | Mal à l’oreille | 1. Un patient est assis dans le cabinet<br>2. Il désigne son oreille droite<br>3. Le médecin lui montre le siège d’examen<br>4. Il s’assoit sur le siège indiqué | Nommez l’oreille et vérifiez ce que le médecin vous demande de faire. | — |
| `ss-po-consultation-04` · A1 | Mal au ventre depuis ce matin | 1. Une jeune personne s’installe devant la médecin<br>2. Elle pose la main sur son ventre<br>3. Elle montre le matin sur le support horaire de la fiche<br>4. La médecin prend une note | Expliquez le motif et situez le début dans la journée. | — |
| `ss-po-consultation-05` · A1 | Mal aux dents chez le dentiste | 1. Une femme arrive au fauteuil du dentiste<br>2. Elle touche sa joue gauche<br>3. Le dentiste montre un modèle de mâchoire<br>4. Elle désigne la zone correspondante | Dites que vous avez mal aux dents et montrez le côté. | — |
| `ss-po-consultation-06` · A2 | Mal de tête et fatigue | La médecin écoute une femme assise, les yeux fermés et la main à la tempe, devant le bureau | Décrivez deux symptômes, donnez leur durée et demandez quelles informations noter pour le suivi. | [TCF · tcf-a1a2-po-img-medecin](../../src/tcf/content/a1-a2/po.json) |
| `ss-po-consultation-07` · A2 | Douleur au dos au travail | Un magasinier assis désigne le bas de son dos. Son collègue a posé un petit carton près de la chaise | Expliquez quand le dos fait mal et quelle action devient difficile. | — |
| `ss-po-consultation-08` · A2 | Une épaule qui gêne pour s’habiller | Une femme tient sa veste sur une épaule. La médecin lui demande de montrer où elle a mal | Expliquez le mouvement gênant, comparez les deux côtés et posez une question de suivi. | — |
| `ss-po-consultation-09` · A2 | La gorge et la voix au cours | Une personne montre sa gorge et un cahier de cours sur le bureau du médecin | Dites depuis quand vous avez mal, ce qui change quand vous parlez et ce que vous souhaitez demander. | — |
| `ss-po-consultation-10` · A2 | Les yeux fatigués le soir | Chez l’ophtalmologue, une personne montre ses lunettes et désigne le côté de l’œil qui la gêne | Situez la gêne dans la journée et distinguez ce que vous voyez de ce que vous ressentez. | — |

**Images prêtes.** Dix sujets, vingt-cinq images dans l’ordre du cahier. [Registre des médias, provenance et descriptions](po-illustree-consultation-medias.json)

| Sujet | Images |
| --- | --- |
| Mal à la tête · A1 | [1](../../public/lib/images/tcf/po/a1/chez-le-docteur-1.webp) · [2](../../public/lib/images/tcf/po/a1/chez-le-docteur-2.webp) · [3](../../public/lib/images/tcf/po/a1/chez-le-docteur-3.webp) · [4](../../public/lib/images/tcf/po/a1/chez-le-docteur-4.webp) |
| Le genou après le sport · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-consultation-02-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-consultation-02-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-consultation-02-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-consultation-02-04.webp) |
| Mal à l’oreille · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-consultation-03-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-consultation-03-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-consultation-03-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-consultation-03-04.webp) |
| Mal au ventre depuis ce matin · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-consultation-04-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-consultation-04-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-consultation-04-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-consultation-04-04.webp) |
| Mal aux dents chez le dentiste · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-consultation-05-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-consultation-05-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-consultation-05-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-consultation-05-04.webp) |
| Mal de tête et fatigue · A2 | [1](../../public/lib/images/tcf/po/a2/medecin.webp) |
| Douleur au dos au travail · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-consultation-07.webp) |
| Une épaule qui gêne pour s’habiller · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-consultation-08.webp) |
| La gorge et la voix au cours · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-consultation-09.webp) |
| Les yeux fatigués le soir · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-consultation-10.webp) |

<a id="accueil"></a>

## À l’accueil du cabinet, inscrire et vérifier des informations

**Cible orale.** Épeler, donner une date, un numéro fictif, corriger une donnée, demander où attendre.

**Existant.** `sante-soins-po-rendez-vous-a1`, `sante-soins-po-consultation-a2`. **Préparation.** A1 5 · A2 5.

| ID · niveau | Situation | Images à produire ou à reprendre | Action à jouer | Réemploi à vérifier |
| --- | --- | --- | --- | --- |
| `ss-po-accueil-01` · A1 | Première inscription au cabinet | 1. Une personne arrive avec une pochette<br>2. L’assistante tend une fiche<br>3. La personne indique les lignes à remplir<br>4. Elle rend la fiche au guichet | Donnez le prénom, le nom et la date de naissance de la carte de rôle. | — |
| `ss-po-accueil-02` · A1 | Épeler son nom | 1. Un patient se présente devant un écran tourné vers l’employé<br>2. L’employé incline la tête pour demander de répéter<br>3. Le patient épelle lentement<br>4. L’employé confirme en pointant la fiche | Épelez le nom fictif et confirmez une lettre. | — |
| `ss-po-accueil-03` · A1 | Présenter la carte d’assurance | 1. Une femme ouvre son portefeuille à l’accueil<br>2. Elle montre une carte sans inscriptions<br>3. L’employée vérifie la carte<br>4. La femme la range | Dites pourquoi vous êtes là et présentez la carte quand on vous la demande. | — |
| `ss-po-accueil-04` · A1 | Dire qu’on a rendez-vous | 1. Une personne entre dans la salle d’accueil<br>2. Elle tend une carte de rendez-vous<br>3. La secrétaire montre l’horloge<br>4. Elle indique où s’asseoir | Annoncez le nom et l’heure du rendez-vous. Demandez où attendre. | — |
| `ss-po-accueil-05` · A1 | Laisser un numéro de téléphone | 1. Un homme arrive avec son portable<br>2. L’employé montre le champ du téléphone sur la fiche<br>3. L’homme dicte son numéro de rôle<br>4. Il confirme après la lecture de l’employé | Dictez un numéro fictif et confirmez les deux derniers chiffres. | — |
| `ss-po-accueil-06` · A2 | Corriger une adresse | Une patiente montre une ligne d’une fiche tournée vers elle. L’assistante tient un stylo | Expliquez que l’adresse a changé, donnez la nouvelle donnée fictive et faites-la répéter. | — |
| `ss-po-accueil-07` · A2 | Arriver avec un peu de retard | Un usager montre sa montre au guichet. La secrétaire consulte un agenda | Excusez-vous, donnez votre heure de rendez-vous et demandez si vous pouvez encore passer. | — |
| `ss-po-accueil-08` · A2 | Distinguer deux rendez-vous | Au comptoir, un employé pose deux cartes de forme identique devant un homme accompagné d’une proche | Précisez qui vient pour quel rendez-vous et demandez quelle personne est attendue d’abord. | — |
| `ss-po-accueil-09` · A2 | Demander de l’aide avec le formulaire | Une étudiante pointe deux cases d’une fiche sur le comptoir. L’employé se tourne vers le document | Demandez ce que veut dire un champ et reformulez l’explication. | — |
| `ss-po-accueil-10` · A2 | Trouver la bonne salle d’attente | Une personne montre sa carte de rendez-vous. L’assistante indique deux couloirs distincts sur un plan | Vérifiez le service et reformulez le chemin jusqu’à la salle d’attente. | — |

**Images prêtes.** Dix sujets, vingt-cinq images dans l’ordre du cahier. [Registre des médias, provenance et descriptions](po-illustree-accueil-medias.json)

| Sujet | Images |
| --- | --- |
| Première inscription au cabinet · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-accueil-01-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-accueil-01-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-accueil-01-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-accueil-01-04.webp) |
| Épeler son nom · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-accueil-02-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-accueil-02-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-accueil-02-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-accueil-02-04.webp) |
| Présenter la carte d’assurance · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-accueil-03-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-accueil-03-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-accueil-03-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-accueil-03-04.webp) |
| Dire qu’on a rendez-vous · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-accueil-04-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-accueil-04-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-accueil-04-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-accueil-04-04.webp) |
| Laisser un numéro de téléphone · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-accueil-05-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-accueil-05-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-accueil-05-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-accueil-05-04.webp) |
| Corriger une adresse · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-accueil-06.webp) |
| Arriver avec un peu de retard · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-accueil-07.webp) |
| Distinguer deux rendez-vous · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-accueil-08.webp) |
| Demander de l’aide avec le formulaire · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-accueil-09.webp) |
| Trouver la bonne salle d’attente · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-accueil-10.webp) |

<a id="urgences"></a>

## À l’accueil des urgences

**Cible orale.** Décrire un fait et une douleur, préciser l’heure ou le lieu, comprendre les indications de l’accueil.

**Existant.** `sante-soins-po-rendez-vous-a1`, `sante-soins-po-consultation-a2`. **Préparation.** A1 5 · A2 5.

| ID · niveau | Situation | Images à produire ou à reprendre | Action à jouer | Réemploi à vérifier |
| --- | --- | --- | --- | --- |
| `ss-po-urgences-01` · A1 | Arriver avec le bras en écharpe | 1. Un homme au bras en écharpe arrive devant une infirmière<br>2. Elle lui pose une question<br>3. Elle écrit sur une feuille<br>4. Elle lui indique une salle | Dites où vous avez mal et suivez l’indication de l’infirmière. | [TCF · tcf-a0a1-po-img-aux-urgences](../../src/tcf/content/a0-a1/po.json) |
| `ss-po-urgences-02` · A1 | Douleur à la cheville après une chute | 1. Une personne arrive avec une amie et pose doucement le pied<br>2. Elle indique sa cheville au guichet<br>3. L’agent lui demande son nom<br>4. Il lui montre un siège | Donnez le nom de rôle, le lieu de la douleur et le motif de venue. | — |
| `ss-po-urgences-03` · A1 | Accompagner son frère | 1. Deux jeunes arrivent à l’accueil<br>2. L’une indique son frère assis<br>3. Elle donne son nom à l’infirmier<br>4. Elle s’assoit près de lui | Présentez la personne accompagnée et donnez une information simple sur ce qui s’est passé. | — |
| `ss-po-urgences-04` · A1 | Demander quel accueil utiliser | 1. Une femme s’arrête devant deux couloirs à l’entrée<br>2. Elle montre son avant-bras tenu contre elle<br>3. Un agent indique le guichet<br>4. Elle arrive au comptoir | Demandez où se trouve l’accueil des urgences et répétez la direction. | — |
| `ss-po-urgences-05` · A1 | Redire l’heure de la chute | 1. Une personne avec un genou douloureux s’appuie au comptoir<br>2. L’infirmier pose une question et montre l’horloge<br>3. La personne indique l’heure sur sa carte de rôle<br>4. L’infirmier note sa réponse | Dites à quelle heure vous êtes tombé et demandez où attendre. | — |
| `ss-po-urgences-06` · A2 | Malaise raconté par un accompagnant | Un homme parle à l’infirmière au comptoir à côté d’une amie assise, consciente et calme | Rapportez deux faits donnés sur la carte de rôle et précisez quand ils se sont produits. | — |
| `ss-po-urgences-07` · A2 | Un poignet douloureux après l’entraînement | Une sportive soutient son poignet au comptoir, le sac d’entraînement au sol | Racontez le geste et l’heure de l’accident, puis répondez à la question sur le côté. | — |
| `ss-po-urgences-08` · A2 | Expliquer une gêne qui change | Une patiente assise désigne le bas de sa jambe. L’infirmier prend des notes au guichet | Distinguez ce que vous ressentiez au début et ce qui a changé ensuite. | — |
| `ss-po-urgences-09` · A2 | Comprendre le prochain déplacement | Un usager accompagné regarde un plan de l’accueil. L’agent pointe un second comptoir | Demandez où aller ensuite et à qui transmettre la fiche fictive. | — |
| `ss-po-urgences-10` · A2 | Dire quelle information manque | Un accompagnant cherche une carte dans une pochette ouverte pendant qu’un agent l’écoute | Indiquez ce que vous savez, signalez la donnée qui manque et demandez si vous pouvez la donner plus tard. | — |

**Images prêtes.** Dix sujets, vingt-cinq images dans l’ordre du cahier. [Registre des médias, provenance et descriptions](po-illustree-urgences-medias.json)

| Sujet | Images |
| --- | --- |
| Arriver avec le bras en écharpe · A1 | [1](../../public/lib/images/tcf/po/a1/aux-urgences-1.webp) · [2](../../public/lib/images/tcf/po/a1/aux-urgences-2.webp) · [3](../../public/lib/images/tcf/po/a1/aux-urgences-3.webp) · [4](../../public/lib/images/tcf/po/a1/aux-urgences-4.webp) |
| Douleur à la cheville après une chute · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-urgences-02-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-urgences-02-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-urgences-02-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-urgences-02-04.webp) |
| Accompagner son frère · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-urgences-03-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-urgences-03-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-urgences-03-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-urgences-03-04.webp) |
| Demander quel accueil utiliser · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-urgences-04-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-urgences-04-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-urgences-04-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-urgences-04-04.webp) |
| Redire l’heure de la chute · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-urgences-05-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-urgences-05-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-urgences-05-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-urgences-05-04.webp) |
| Malaise raconté par un accompagnant · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-urgences-06.webp) |
| Un poignet douloureux après l’entraînement · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-urgences-07.webp) |
| Expliquer une gêne qui change · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-urgences-08.webp) |
| Comprendre le prochain déplacement · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-urgences-09.webp) |
| Dire quelle information manque · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-urgences-10.webp) |

<a id="pharmacie-conseil"></a>

## À la pharmacie, demander un conseil

**Cible orale.** J’ai…, depuis…, pourriez-vous…, pouvez-vous répéter, que dois-je demander au médecin.

**Existant.** `sante-soins-po-rendez-vous-a1`, `sante-soins-po-consultation-a2`. **Préparation.** A1 5 · A2 5.

| ID · niveau | Situation | Images à produire ou à reprendre | Action à jouer | Réemploi à vérifier |
| --- | --- | --- | --- | --- |
| `ss-po-pharmacie-conseil-01` · A1 | Demander conseil pour la gorge | 1. Un adulte entre dans la pharmacie<br>2. Il indique sa gorge au comptoir<br>3. Le pharmacien lui pose une question<br>4. L’adulte écoute et remercie | Dites où vous avez mal, depuis quand et demandez conseil. | — |
| `ss-po-pharmacie-conseil-02` · A1 | Expliquer un rhume | 1. Une cliente arrive avec un paquet de mouchoirs<br>2. Elle parle avec la pharmacienne<br>3. La pharmacienne demande depuis quand<br>4. La cliente répond en montrant le jour sur sa carte de rôle | Nommez le symptôme et donnez un repère simple de temps. | — |
| `ss-po-pharmacie-conseil-03` · A1 | Demander où trouver un thermomètre | 1. Un usager regarde des rayons<br>2. Il aborde l’employée au comptoir<br>3. Elle montre l’étagère d’accessoires<br>4. Il tient un thermomètre emballé | Demandez où est le thermomètre et vérifiez le prix indiqué sur la fiche. | — |
| `ss-po-pharmacie-conseil-04` · A1 | Poser une question pour un proche | 1. Un adulte se présente au comptoir avec un carnet<br>2. Il montre une note de sa carte de rôle<br>3. Le pharmacien lui demande pour qui c’est<br>4. Il répond en désignant son proche à côté de lui | Dites pour qui vous venez et rapportez le symptôme donné. | — |
| `ss-po-pharmacie-conseil-05` · A1 | Demander de répéter | 1. Une femme parle au comptoir en tenant un mouchoir<br>2. Le pharmacien lui répond<br>3. Elle fait un geste pour lui demander de répéter<br>4. Elle répète le mot qu’elle a compris | Demandez une répétition polie puis vérifiez un mot entendu. | — |
| `ss-po-pharmacie-conseil-06` · A2 | Demander conseil pour un bébé | Au comptoir, un parent porte un bébé. La pharmacienne écoute avec une feuille et une boîte fermée devant elle | Expliquez le motif de la demande et posez une question sur le professionnel à contacter. | [TCF · tcf-a1a2-po-img-pharmacie](../../src/tcf/content/a1-a2/po.json) |
| `ss-po-pharmacie-conseil-07` · A2 | Décrire deux symptômes différents | Une patiente indique sa gorge et garde un mouchoir à la main, devant le pharmacien | Nommez deux symptômes, précisez depuis quand chacun est présent et demandez conseil. | — |
| `ss-po-pharmacie-conseil-08` · A2 | Signaler une allergie connue du rôle | Un client montre au pharmacien une carte fictive et une boîte fermée sur le comptoir | Mentionnez l’allergie inscrite sur la carte de rôle et demandez de vérifier avant de choisir. | — |
| `ss-po-pharmacie-conseil-09` · A2 | Comprendre une information du comptoir | Une personne et une pharmacienne regardent ensemble une petite notice. La personne montre un passage | Demandez le sens d’un mot puis reformulez l’information donnée dans le jeu. | — |
| `ss-po-pharmacie-conseil-10` · A2 | Distinguer conseil et orientation | Une personne approche du comptoir avec un carnet et un téléphone. Le pharmacien l’écoute | Décrivez ce qui a changé et demandez à quel professionnel vous adresser. | — |

**Images prêtes.** Dix sujets, vingt-cinq images dans l’ordre du cahier. [Registre des médias, provenance et descriptions](po-illustree-pharmacie-conseil-medias.json)

| Sujet | Images |
| --- | --- |
| Demander conseil pour la gorge · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-01-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-01-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-01-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-01-04.webp) |
| Expliquer un rhume · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-02-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-02-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-02-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-02-04.webp) |
| Demander où trouver un thermomètre · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-03-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-03-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-03-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-03-04.webp) |
| Poser une question pour un proche · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-04-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-04-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-04-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-04-04.webp) |
| Demander de répéter · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-05-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-05-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-05-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-conseil-05-04.webp) |
| Demander conseil pour un bébé · A2 | [1](../../public/lib/images/tcf/po/a2/pharmacie.webp) |
| Décrire deux symptômes différents · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-conseil-07.webp) |
| Signaler une allergie connue du rôle · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-conseil-08.webp) |
| Comprendre une information du comptoir · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-conseil-09.webp) |
| Distinguer conseil et orientation · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-conseil-10.webp) |

<a id="pharmacie-ordonnance"></a>

## À la pharmacie, venir avec une ordonnance

**Cible orale.** Voici…, je viens chercher…, il manque…, est-ce que je peux…, quand/pour qui.

**Existant.** `sante-soins-po-rendez-vous-a1`, `sante-soins-po-consultation-a2`. **Préparation.** A1 5 · A2 5.

| ID · niveau | Situation | Images à produire ou à reprendre | Action à jouer | Réemploi à vérifier |
| --- | --- | --- | --- | --- |
| `ss-po-pharmacie-ordonnance-01` · A1 | Remettre une ordonnance | 1. Une cliente entre avec une enveloppe<br>2. Elle tend la feuille au comptoir<br>3. La pharmacienne vérifie la feuille<br>4. Elle lui remet un sac fermé | Saluez, présentez l’ordonnance fictive et remerciez. | — |
| `ss-po-pharmacie-ordonnance-02` · A1 | Donner aussi la carte d’assurance | 1. Un client présente la feuille<br>2. Le pharmacien montre l’emplacement de la carte<br>3. Le client sort sa carte sans texte<br>4. Le pharmacien lui rend la carte | Comprenez la demande de carte et formulez « La voici ». | — |
| `ss-po-pharmacie-ordonnance-03` · A1 | Retirer une commande déjà préparée | 1. Un usager arrive avec une carte de retrait<br>2. Il donne son nom de rôle<br>3. La pharmacienne prend un petit sac derrière elle<br>4. Elle lui montre le sac au comptoir | Annoncez le retrait et confirmez le nom de la personne. | — |
| `ss-po-pharmacie-ordonnance-04` · A1 | Venir avec une ordonnance sur le téléphone | 1. Une jeune femme ouvre le document fictif sur son mobile<br>2. Elle le montre à l’employé<br>3. Il lui indique comment tenir l’écran<br>4. Elle présente à nouveau le téléphone | Dites où est l’ordonnance et demandez si le document est visible. | — |
| `ss-po-pharmacie-ordonnance-05` · A1 | Revenir pour une boîte manquante | 1. Un homme tend la feuille au comptoir<br>2. La pharmacienne montre une case vide dans le rayon<br>3. Elle montre son agenda<br>4. L’homme marque le jour de retour dans son carnet | Demandez quand revenir et répétez le jour. | — |
| `ss-po-pharmacie-ordonnance-06` · A2 | Présenter la feuille et demander une précision | Dans la pharmacie, une cliente tend la feuille à la pharmacienne derrière le comptoir, face à face | Demandez de préparer l’ordonnance et de préciser une information issue de la carte de rôle. | [TCF · tcf-a1a2-po-img-pharmacie-ordonnance](../../src/tcf/content/a1-a2/po.json) |
| `ss-po-pharmacie-ordonnance-07` · A2 | Boîte indisponible, organiser le retrait | Une cliente regarde une étagère avec une case vide pendant que le pharmacien consulte son écran | Demandez si une commande est possible, comment vous serez prévenu et quand revenir. | — |
| `ss-po-pharmacie-ordonnance-08` · A2 | Retirer pour une personne accompagnée | Une personne tend une enveloppe en présence de sa mère. La pharmacienne les écoute | Dites pour qui vous venez et demandez ce que vous devez présenter. | — |
| `ss-po-pharmacie-ordonnance-09` · A2 | Faire vérifier une différence entre deux boîtes | Le pharmacien et le client comparent deux boîtes fermées sur le comptoir, à côté de la feuille fictive | Signalez une différence et demandez à la personne du rôle de vérifier quel produit correspond à la feuille. | — |
| `ss-po-pharmacie-ordonnance-10` · A2 | Demander une consigne sous forme écrite | Une cliente sort un carnet pendant que la pharmacienne tient la notice fictive et un stylo | Demandez une explication simple puis demandez que l’information soit notée sur un papier. | — |

**Images prêtes.** Dix sujets, vingt-cinq images dans l’ordre du cahier. [Registre des médias, provenance et descriptions](po-illustree-pharmacie-ordonnance-medias.json)

| Sujet | Images |
| --- | --- |
| Remettre une ordonnance · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-01-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-01-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-01-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-01-04.webp) |
| Donner aussi la carte d’assurance · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-02-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-02-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-02-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-02-04.webp) |
| Retirer une commande déjà préparée · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-03-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-03-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-03-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-03-04.webp) |
| Venir avec une ordonnance sur le téléphone · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-04-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-04-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-04-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-04-04.webp) |
| Revenir pour une boîte manquante · A1 | [1](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-05-01.webp) · [2](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-05-02.webp) · [3](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-05-03.webp) · [4](../../public/lib/images/sante/po/a1/ss-po-pharmacie-ordonnance-05-04.webp) |
| Présenter la feuille et demander une précision · A2 | [1](../../public/lib/images/tcf/po/a2/pharmacie-ordonnance.webp) |
| Boîte indisponible, organiser le retrait · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-ordonnance-07.webp) |
| Retirer pour une personne accompagnée · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-ordonnance-08.webp) |
| Faire vérifier une différence entre deux boîtes · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-ordonnance-09.webp) |
| Demander une consigne sous forme écrite · A2 | [1](../../public/lib/images/sante/po/a2/ss-po-pharmacie-ordonnance-10.webp) |
