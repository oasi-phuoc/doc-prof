# Audit des images TCF CSC, TCF CFR, TCF B1 et TPF

9 décembre 2026. Point de départ `b85197989` avec le lot PO CFR précédent déjà intégré localement. L’inventaire initial couvre **5 296 images distinctes**. Le contrôle après les changements couvre **5 280 images actives et 12 742 usages**. Les chemins pointent tous vers des fichiers présents. Les nombres ci-dessous sont dédupliqués par compétence et par domaine. Une image peut être commune à plusieurs compétences ou domaines.

| Domaine | CE | CO | PE | PO | Total distinct |
| --- | ---: | ---: | ---: | ---: | ---: |
| TCF CSC | 719 | 1798 | 323 | 415 | 2884 |
| TCF CFR | 1265 | 1340 | 0 | 212 | 2539 |
| TCF B1 | 88 | 718 | 0 | 0 | 797 |
| TPF | 1753 | 3118 | 323 | 517 | 5098 |

## Méthode

Le recensement utilise les banques chargées par l’application, les documents CE accessibles dans le format image, les illustrations d’énoncé et de réponse, les scènes d’association, les thèmes à tirer, les objets et le règlement CSC. Le contrôle technique couvre tous les fichiers de l’inventaire initial. Il relève le format, les dimensions, les doublons d’empreinte et les références. 3 735 fichiers avaient une empreinte concordante dans un registre antérieur. La revue visuelle de cette passe porte sur les séries CSC de l’ancienne génération, les écarts de format, les images B1 sans validation d’empreinte retrouvée dans les registres consultés et les usages partagés des images retirées.

## Corrections intégrées

- **PO CFR**. Les 28 reprises du premier lot font partie de cette livraison. Les scènes conservent les rôles et gestes du jeu de rôle. [Audit PO CFR](audit-images-po-cfr-20261209.md)
- **PO CSC et TPF**. La cafétéria, le magasin de chaussures et la visite à l’hôpital ont été recréés en séries de quatre étapes, avec les mêmes personnes d’une image à l’autre. Chaque description suit le geste visible.
- **Règlement CSC**. Les 50 scènes ont été recréées dans le style TCF et vérifiées par rapport à leur consigne. Le catalogue propose aussi 10 pictogrammes de signalétique.
- **CE B1**. L’invitée remet un cadeau à son hôte à la porte, comme dans la consigne d’illustration. La scène d’apéritif reste disponible sous un autre fichier pour ses usages de vocabulaire.
- **CE, CO et PO**. Les images du balcon et de la terrasse ont été harmonisées en distinguant balcon vitré, petit-déjeuner sur un balcon, terrasse de logement et terrasse de restaurant.
- **PE CSC**. La leçon de natation montre un vrai maillot de bain, des lunettes de natation et une douche. Le texte sur la pizza utilise une illustration de four dans le style TCF. La scène à la montagne conserve des lunettes de soleil.
- **Fichiers retirés**. 20 anciens chemins ont été supprimés du dépôt. Les références enregistrées sont redirigées. Les scènes redessinées au même chemin remplacent les anciens fichiers sans créer de copie publique supplémentaire.

Le relevé du 9 décembre signalait 256 illustrations CSC au format 3:2. Le contrôle du 14 décembre sur la branche main confirme que les 256 fichiers ont été remplacés depuis ce relevé. Chaque image est désormais en 4:3 (1 448 × 1 086 px) et son empreinte concorde avec le manifeste. Les 64 séquences restent accessibles par les mêmes chemins en TCF CSC et en TPF. [Référentiel graphique TCF](style-images.md) · [Manifeste des scènes](../../public/lib/images/tcf/po/illustrations-manifest.json)

## Harmonisation des 251 illustrations CSC

La revue du 14 décembre compare les images en séquences de quatre aux références TCF. Elle vérifie le rendu semi-réaliste, les gestes, les accessoires qui distinguent les étapes et la continuité des personnages. Les cinq scènes reprises le 13 décembre sont conservées.

| Lot | Images revues | Images redessinées | Images conservées |
| --- | ---: | ---: | ---: |
| 1 | 100 | 4 | 96 |
| 2 | 100 | 3 | 97 |
| 3 | 51 | 3 | 48 |

Les 251 images ont été revues. Les 64 séquences ont été contrôlées avec les cinq scènes reprises le 13 décembre.

## Contrôle des mains dans les 64 séquences CSC / TPF

Les 256 images de ces séquences ont été relues en suivant le bras jusqu’au poignet. La fiche de contrôle indique la main du geste principal, la face visible et le placement du pouce lorsque le cadrage le permet. Les parties cachées par un objet sont signalées. Parmi les scènes relues, 31 prises ou gestes ont été agrandis pour vérifier le contact et le sens de la main.

Les deux scènes signalées à la bibliothèque et au magasin de vêtements sont corrigées. Le contrôle complémentaire a entraîné 11 retouches sur les paiements par carte et la remise des papiers dans le train. Les séries gardent les mêmes personnages, actions et chemins. [Contrôle par image et empreintes](audit-mains-po-csc-20261214.csv)

## Audio et TPM

Les 1 498 pistes référencées par les banques ont été retrouvées. Les 58 redirections audio connues sont utilisées par la lecture et le téléchargement, avec contrôle des cinq formats de playlists. Trois fichiers, dont une annonce « Audio n° 1 », ont été décodés avec FFprobe.

Le TPM a été rendu et vérifié en impression A4 avec corrigés. Les suites des exercices 3, 8 et 14 présentent chaque question sur sa ligne. Les exercices 14, 17, 20, 23, 25, 28, 31, 33 et 35 ouvrent les pages prévues.

[Inventaire, empreintes et décisions par image](audit-images-tcf-tpf-20261209.csv)
