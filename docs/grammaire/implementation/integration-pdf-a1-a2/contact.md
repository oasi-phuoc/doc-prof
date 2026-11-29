# Lot 1 · Entrer en contact

Comparaison sur les p. 7–11 de la [partie 1](sources/Grammaire%20A1%20A2%20partie%201.pdf#page=3) et la p. 206 de la [partie 2](sources/Grammaire%20A1%20A2%20partie%202.pdf#page=102). Les p. 7–9 présentent des prérequis. Les classes et fonctions sont à rattacher aux lots Déterminer et décrire et Conjuguer au présent. Les pronoms sujets sont à rapprocher de la fiche `a2`. Les consonnes finales et la liaison relèvent ici de la prononciation.

| Proposition | Correspondance actuelle | Décision |
| --- | --- | --- |
| P. 10, première rencontre, demander des nouvelles et prendre congé | Théorie `b2`, `b2-a1-qcm-verbe-002` et `b2-a1-scenario-002` | Enrichir la théorie avec un échange complet en texte éditable. Réemployer `se-saluer-sous-la-pluie.webp` pour l’échange entre élèves et `saluer-le-soir.webp` pour l’arrivée au restaurant. Le geste du premier visuel indique la rencontre, le dialogue apporte le registre. |
| P. 11, ex. 1, repérer les huit expressions | `gram-ex-b2-curriculum-a`, dont `b2-a1-match-002` et `b2-a1-match-044`, et `gram-ex-b2-qcm-verbe` | Garder l’identification en contexte dans les banques. Rendre visibles les huit formules du jeu dans le tableau « arrivée / départ » pour permettre un repérage direct. |
| P. 11, ex. 2, compléter la graphie de formules | `gram-ex-b2-qcm-verbe` propose une lacune sur la formule entière | Intégrer la complétion guidée dans la pratique de théorie. Relier la graphie aux moments de rencontre et de départ. Le corrigé indique les mots entiers et leurs espaces. |
| P. 11, ex. 3, compléter le dialogue de présentation | `gram-ex-b2-curriculum-o`, `gram-ex-b2-ecrire`, `gram-ex-b2-curriculum-s` et activité `b2-a1-scenario-004` après une présentation | Enrichir la théorie avec un dialogue modèle. Le corrigé imprimé et la numérotation du dialogue divergent. Le modèle reformule la situation et les productions restent ouvertes aux répliques naturelles compatibles. Les questions de présentation systématiques appartiennent au lot suivant. |

La fiche `b1` montre déjà le tutoiement entre proches et le vouvoiement dans la rue. La fiche `b3` montre déjà un remerciement et sa réponse dans la même scène. Les deux sont reliées à des exercices A1 distincts.

## Vérifications

- `npm run test:grammar:contact` couvre les 19 offres et 800 unités actives.
- `node scripts/test-grammar-theory-falc.cjs` couvre les 98 fiches, leur génération A4 et double A5, les fichiers d’illustration et la réouverture en mode Libre.
- `npm run test:grammar:pagination` couvre 601 offres, le regroupement automatique et les coupures manuelles avec réouverture.
- Le parcours navigateur de pagination a expiré en attendant le sélecteur de niveau. Le résultat reste à confirmer dans le navigateur.

Un essai navigateur ciblé a ensuite chargé l’image de la fiche, vérifié le dialogue et les lacunes, puis généré six questions sur une page. Le clic après la troisième question a créé une deuxième page et l’annulation a rétabli la page unique, avec les mêmes questions dans le même ordre.

## Refonte des trois fiches

- **Tu et vous**, p. 9–10. Nora répète la même demande à une amie et à l’accueil. Les deux répliques mettent côte à côte « tu sais » et « vous savez ». Une troisième situation, dans la pratique, introduit « vous » pour deux amis. Les exemples de présentation montrent aussi « tu t’appelles » et « vous vous appelez ».
- **Les salutations**, p. 10–11. Le duo de scènes distingue l’arrivée du départ dans le même centre de cours. Le tableau reprend les formules de la source selon le moment et le registre. Le dialogue donne un exemple complet de première rencontre. La pratique permet de réécrire « bonjour », « bonsoir » et « bonne soirée ». Les choix et jeux de rôle de la banque A1 complètent la fiche.
- **Les remerciements**, p. 10. Le départ « bonne journée » et la réponse à « ça va ? » introduisent « merci » dans un échange. La fiche prolonge cet usage par un service rendu. Les deux scènes des cahiers sont réemployées pour leur continuité et la visibilité du geste.

Les quatre nouveaux visuels représentent le même centre de cours. Leur traitement s’appuie sur la référence TCF `co834-club-photo-dessine.webp`. Les fichiers `tu-parler-a-une-amie.webp`, `vous-demander-a-l-accueil.webp`, `salut-devant-le-centre.webp` et `au-revoir-en-quittant-le-centre.webp` sont autonomes, au ratio 4:3. Les répliques et les noms restent éditables dans la fiche. La scène de bibliothèque est écartée à la demande de l’utilisateur.
