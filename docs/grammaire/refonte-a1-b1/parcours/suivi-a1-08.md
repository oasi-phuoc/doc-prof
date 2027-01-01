# A1.8 · Respectons notre immeuble !

[Programme](a1-06-14.md) · [Inventaire des accès](../Acces-grammaire.csv) · [A1.7, lot 0fc0811fa](suivi-a1-07.md)

## L’immeuble et les qualités des voisins

Chaque sous-thème de la leçon `fle-a1-l06` commence par une fiche de cours illustrée. Le concierge donne une consigne à tous les habitants. Puis le locataire adapte ses conseils au nombre de personnes et à la relation entre voisins.

| Atelier | Ce que l’élève doit regarder ou décider | Départ / maximum |
|---|---|---:|
| 261 · Reconnaître une consigne | Distinguer « Vous fermez le portail. » et « Fermez le portail ». | 3 / 50 |
| 262 · Poser les affiches | Regarder le lieu ou l’objet sur la photo et choisir entre deux impératifs. | 3 / 7 |
| 263 · Raccourcir la note | Retirer « vous » et garder le verbe et son complément. Accepter le point et le point d’exclamation. | 4 / 50 |
| 264 · Rédiger deux affiches | Écrire deux messages distincts à partir de deux problèmes, par exemple la poussette qui encombre le hall et le portail ouvert. | 2 / 12 |
| 271 · Choisir le conseil | Lire le geste demandé à un ami avant de choisir entre deux qualités illustrées. | 3 / 50 |
| 272 · Repérer la personne | Choisir « sois » ou « soyez ». L’étiquette précise le tutoiement ou le vouvoiement au singulier. | 4 / 50 |
| 273 · Adapter le conseil | Passer de « Madame, soyez patiente » à « Mesdames, soyez patientes » ou faire le trajet inverse. | 4 / 24 |
| 274 · Apaiser un échange | Conseiller deux voisins ou deux voisines dans une situation d’attente. Accepter plusieurs solutions avec un accord adapté. | 3 / 12 |

La [banque des deux unités](../../../../src/fle/grammaire/a1/entreeImmeuble.ts) reprend 50 situations de l’immeuble et propose 50 gestes du quotidien. Les ateliers 261 et 263 partagent la première série, les ateliers 271 et 272 la seconde. Dans une séance par défaut, les cas déjà sollicités sont décalés. L’atelier 273 croise six adjectifs et quatre titres. Il s’agit de 24 formes de travail sur l’accord. Chaque paire d’affiches du 264 compte pour un seul cas.

Les 43 accès antérieurs laissent place à 10 entrées. Les 11 références d’archives des anciens parcours préservent les fiches, notamment les objectifs G036 et G037. Leurs remplaçants dans le menu sont les ateliers 261 et 271.

Le contrôle A4 porte sur 20 pages de cours et d’ateliers avec et sans correction. La vérification des séries longues ajoute 214 pages avec 75 coupures automatiques et 510 cas répartis, sans débordement.

```sh
node --test scripts/test-fle-residence.cjs
node scripts/audit-fle-grammaire-historique.cjs --check
FLE_LEVEL=A1 FLE_LESSON=a1-l06 node scripts/audit-impression-fle.cjs --situations --parcours --pdf
```

La nouvelle grammaire mobilise déjà « aimable », « discret » et « serviable ». Le tri des cartes de vocabulaire et la relecture en classe restent à faire. Les règles de voisinage, les animaux et les règles de la classe sont les étapes suivantes.
