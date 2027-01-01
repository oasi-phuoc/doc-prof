# A1.6 · L’adresse, les logements et les pièces

[Programme](a1-06-14.md) · [Inventaire](../Acces-grammaire.csv)

La leçon technique `fle-a1-l04` propose trois fiches de théorie et douze ateliers. Sur le plan de la troisième fiche, le numéro 3 indique deux chambres, le numéro 4 un local de toilettes. Les deux pages s’ouvrent dans le même onglet. La première page explique les articles et la seconde le pluriel. Le plan reste identique.

| Atelier | Indice et décision attendue | Départ / maximum |
|---|---|---:|
| 201 · Suivre le facteur | Le numéro identifie le même envoi. Indiquer A ou B puis reprendre le nom avec le bon article. | 3 / 6 |
| 202 · Compléter le message | Le premier article est fourni. Répéter un nom déjà présenté avec le, la ou l’. | 5 / 50 |
| 203 · Rectifier un avis | Comparer les références du dépôt et de la livraison. Réécrire le message pour le même objet ou le nouvel objet. | 3 / 12 |
| 204 · Laisser un mot | Annoncer ce que l’on a reçu puis dire où on l’a posé. Garder le même nom. | 3 / 50 |
| 211 · Trier les annonces | Classer chaque groupe sous un, une ou des d’après le nom et le nombre. | 6 / 22 |
| 212 · Reconstituer la vitrine | Compter les images puis entourer une légende complète parmi trois. | 4 / 22 |
| 213 · Actualiser les annonces | L’une des deux offres est louée. Revenir au singulier pour écrire ce qui reste. | 4 / 11 |
| 214 · Dicter une offre | Cacher les lettres, décrire deux offres sur quatre et faire retrouver les deux biens par un partenaire. | 2 / 55 |
| 221 · Légender le plan | Écrire l’article de la pièce ou de l’espace numéroté. | 5 / 21 |
| 222 · Suivre la visite | Retrouver le plan d’après le nombre de pièces dans la phrase. | 4 / 18 |
| 223 · Comparer deux plans | Une cloison est créée ou retirée. Réécrire ensemble le nom et l’article. | 3 / 18 |
| 224 · Décrire les travaux | Annoncer les deux pièces à repeindre d’après les croix. Accepter les deux ordres. | 2 / 36 |

## Étendue des tirages

- **Adresse.** Six objets et deux situations par objet pour le contrôle des références. Les 50 messages de reprise comportent 15 repères d’adresse ou de distribution et 35 situations de courrier. Les 50 lieux des mots à rédiger s’appuient sur les mêmes envois. Les modifications de code de suivi ne créent aucune nouvelle entrée.
- **Logements.** Onze types d’offres au singulier et au pluriel. Le tri et la lecture de vitrine utilisent cette même série avec un départ décalé. La disparition d’une annonce donne onze cas. La dictée propose les 55 paires possibles de deux biens distincts. Les variations du nombre de biens et de l’ordre des images ne gonflent pas le décompte.
- **Pièces.** Douze légendes de base et neuf pluriels simples. Les deux comparaisons reprennent les neuf couples dans les deux sens. Les noms composés et les toilettes restent en dehors des transformations. La production combine les neuf pièces intérieures deux par deux, soit 36 choix. Le corrigé montre une réponse possible.
- **Archives.** G027 rejoint les envois, G028 les offres, G029 et G030 le plan, G031 les travaux. Les anciennes fiches, leur sélection par identifiant et leurs corrections restent disponibles à la réouverture. Les 66 accès actifs de la leçon, dont sept accès individuels et cinq objectifs en contexte, ont laissé place à 15 entrées. Le relevé distingue 20 archives pour cette leçon.

## Vérification et suite

Le contrôle des 32 pages A4 de départ ne signale aucun débordement. Les essais jusqu’aux limites de chaque série couvrent aussi les coupures automatiques. Les tests de logement couvrent le menu, les anciennes fiches, les images locales, les quantités, la modification et l’ordre des corrigés. Les tests de sélection vérifient notamment que les deux pages utilisent un seul onglet. Pour reproduire le contrôle de mise en page avec Chromium, utiliser les commandes suivantes.

```sh
node --test scripts/test-fle-logement.cjs
node scripts/audit-fle-grammaire-historique.cjs --check
FLE_LEVEL=A1 FLE_LESSON=a1-l04 node scripts/audit-impression-fle.cjs --situations --parcours
FLE_LEVEL=A1 FLE_LESSON=a1-l04 node scripts/audit-impression-fle.cjs --situations --parcours --pdf
```

Les supports existants servent aux ateliers. La répartition des cartes de vocabulaire entre choix initial et options reste à vérifier avec les enregistrements, les syllabes et les textes d’application. Prévoir aussi une lecture enseignante des réponses libres, un essai de dictée à deux et un contrôle des modifications en conditions réelles dans l’éditeur.
