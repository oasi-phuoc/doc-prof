# Avancement du cahier des charges Logistique CFC et AFP

**Mis à jour le 4 décembre 2026**

Référence de réalisation dans le [cahier des charges v2.16](cahier-des-charges.md). Révision Doc-Prof de départ `0a23f9287`. Révision EPCAS `ac2ceeae3ba7944fb4d24a7de103d41d3da98e1f`.

## Reprise du chantier

Repartir de `origin/main`. La publication active est `logistique-resumes-fico-v137`. Les fiches existantes conservent la révision qu’elles ont enregistrée. Les nouveaux lots passent dans le générateur commun et sont publiés après contrôle. [Publications de banque](../../src/logistique/approved-banks.ts)

| Chantier | État vérifié | Prochaine reprise |
|---|---|---|
| Illustrations du cours et des glossaires | Les 1 170 notions des neuf thèmes sont illustrées, avec 1 098 photos et 72 exemples pédagogiques. | Conserver les registres d’illustrations pour les prochaines mises à jour. [Détail des glossaires](#glossaires-illustrés) |
| Théorie illustrée par chapitre | Le passage sur les neuf thèmes ajoute 53 tableaux dans le cours complet et 51 dans le résumé, sur 49 modules selon leur diplôme. | Inclure les tableaux dans les contrôles de mise en page lors de la reprise des résumés. [Passages illustrés](#relecture-des-illustrations-par-chapitre) |
| Banque historique | Les 2 618 références du PDF sont couvertes. Le lot v116 traite les 52 dernières et réunit les questions liées dans les cas d’origine. La banque active contient 1 764 exercices indépendants et 43 études de cas. | Reporter les retours des essais manuels dans l’index. [Banque historique](preparation/banque-historique-v116.md) |
| Entraînements sur les thèmes de la banque historique | Le lot v114 propose 13 lectures de marquages et quatre cas originaux en réception, étude de marché et production. Les 15 sous-questions mêlent lecture de document, calcul, rédaction et choix. | Les activités sont disponibles dans le générateur commun. [Détail des entraînements](preparation/entrainements-reception-production-v114.md) |
| Restitution des connaissances | Les 6B du module 103 sont proposés sur six réponses numérotées, en deux colonnes, sur 3 points. Les prestations postales et les trois cas suivis ont les espaces de réponse adaptés. Le mode Libre permet d’ajuster les lignes et les colonnes. | Appliquer ces formats au fil de la reprise des banques. [Restitution des connaissances](cahier-des-charges.md#restitution-des-connaissances) · [Mise en page des trois cas](preparation/banque-historique-v096.md) |
| Bloom et barèmes | Les lots v117 et v118 couvrent 302 questions indépendantes et les 109 sous-questions historiques restantes. Les lots v119 à v124 complètent les 559 questions ouvertes des Fondations (85), de Service client (44), d’Approvisionnement (145), de Stockage et manutention (99), de Distribution et transports (144), de FICO (20) et d’ICT (22). | La reprise des questions ouvertes est terminée. Vérifier les niveaux, les critères, les points et les espaces de réponse dans les nouvelles publications. [Lots v117 et v118](preparation/baremes-historiques-v117-v118.md) · [Fondations](preparation/baremes-fondations-v119.md) · [Service client](preparation/baremes-service-client-v120.md) · [Approvisionnement](preparation/baremes-approvisionnement-v121.md) · [Stockage et manutention](preparation/baremes-stockage-manutention-v122.md) · [Distribution et transports](preparation/baremes-distribution-transports-v123.md) · [FICO et ICT](preparation/baremes-fico-ict-v124.md) |
| Français clair des exercices | La relecture est complète dans les neuf thèmes. La banque active contient 10 457 énoncés à deux formulations en CFC, dont 8 344 utilisables en AFP. | Relire les nouvelles entrées à chaque publication et vérifier les données, les notions techniques et les corrigés. [Détail des formulations](#reformulation-en-français-clair) |
| Activités visuelles et évaluations | Les associations et classements sont actifs. Les QCM à choix illustrés couvrent les modules 105, 306, 403, 405, 408 et 608. Le choix manuel et le tirage automatique sont disponibles pour les questions indépendantes et pour les 21 étapes des sept trames suivies. L’activité accepte plusieurs formats et les questions Libre acceptent des images importées. | Étendre la couverture des QCM illustrés dans la banque. [QCM de supports et de stockage](preparation/qcm-photos-v115.md) · [Lots L1c à L1f](#avancement-par-lot) |
| Théorie numérique | Le 804 couvre l’ENT et l’accès à Word. Les 805 à 809 appliquent le style pratique et illustré pour Word, Excel, PowerPoint, OneNote et le poste de contrôle. | Inclure ces modules dans les contrôles de non-régression de l’habillage lors d’une modification de la mise en page. [Relecture du guide et mise en page](#habillage-des-photos-dans-la-théorie). |
| Résumés du cours complet | 69 modules et 1 572 paragraphes repris. Fondations (329 paragraphes), Service client (235), Approvisionnement (293) et Stockage et manutention (249) sont terminés en AFP et CFC. Production (100) est terminé en CFC. Distribution et transports (274) et FICO (92) sont terminés selon les diplômes de chaque module. | Reprendre ICT (801 à 809), puis les deux modules Integrate (901 et 902). Il reste 11 modules du parcours CFC, dont 6 communs avec l’AFP. [Lot 100–104](preparation/resumes-fondations-100-104-v125.md) · [Lot 105–110](preparation/resumes-fondations-105-110-v126.md) · [Lot 201–205](preparation/resumes-service-client-201-205-v127.md) · [Lot 206–209](preparation/resumes-service-client-206-209-v128.md) · [Lot 301–306](preparation/resumes-approvisionnement-301-306-v129.md) · [Lot 307–312](preparation/resumes-approvisionnement-307-312-v130.md) · [Lot 401–405](preparation/resumes-stockage-manutention-401-405-v131.md) · [Lot 406–410](preparation/resumes-stockage-manutention-406-410-v132.md) · [Lot 501–506](preparation/resumes-production-501-506-v133.md) · [Lot 601–605](preparation/resumes-distribution-transports-601-605-v134.md) · [Lot 606–610](preparation/resumes-distribution-transports-606-610-v135.md) · [Lot 611–616](preparation/resumes-distribution-transports-611-616-v136.md) · [Lot 701–705](preparation/resumes-fico-701-705-v137.md) · [Exigence dans le cahier des charges](cahier-des-charges.md#131-dernière-tâche--refaire-les-résumés-de-théorie) |

Les compteurs se recalculent avec `node scripts/prepare-logistique-glossaire.mjs --audit` et `node scripts/report-logistique-exercise-coverage.mjs --wording`. Ajouter un thème ou des codes de module à la deuxième commande pour cibler un lot, par exemple `--wording 102 103`. Exécuter `npm run test:logistique` et contrôler dans Chromium les fiches concernées en A4 et en double A5. Reporter le résultat, la prochaine reprise et la révision dans ce suivi lors de chaque publication sur `origin/main`.

## Domaine Logistique Évaluation

Le mode Libre réunit les questions des modules sélectionnés dans une banque à cocher. Le formateur peut remplacer une question même lorsque le quota est rempli, appliquer plusieurs choix ensemble et tirer des questions jusqu’à un maximum de points. Les variantes d’histoire passent par la même banque. Le double A5 permet d’éditer chaque moitié séparément. Le Worker Fiches a validé en local la création, la mise à jour et la réouverture dans une session distincte, y compris après suppression de toutes les questions de droite. Le contrôle public de l’API de production passe. L’enregistrement avec une session Logistique de production reste à vérifier. [Plan et suivi de la refonte](plan-refonte-libre-evaluation.md)

Le domaine **Logistique Évaluation** reprend les banques AFP et CFC. Le sélecteur Diplôme détermine les modules et les questions disponibles pour toute la fiche. On y prépare des évaluations avec des questions indépendantes ou des histoires suivies, un barème et un corrigé. Les domaines Logistique AFP et Logistique CFC proposent les cours et les exercices. Les évaluations enregistrées avant ce changement conservent leur recette, leur tirage et leurs points.

Pour les **questions indépendantes**, le formateur peut combiner le tirage automatique et le choix manuel dans la même activité. En Libre, la banque affiche les modules sélectionnés et leurs places disponibles. Un remplacement manuel conserve la position et le barème. La question reste remplaçable jusqu’au verrouillage explicite. Le formateur peut renouveler une seule question ou toutes les questions tirées. Le tirage de l’activité conserve les choix manuels et les questions verrouillées ou retouchées, respecte les quotas par module et écarte les questions déjà utilisées dans les autres activités. Si le stock est insuffisant, la fiche garde son contenu. [Sélection mixte](../../src/logistique/libre.ts)

La trame **Du contrôle par pesage au rangement** enchaîne le comptage par pesage (308), le tri des emballages (106) et la préparation des emplacements (403). La trame **Du retour client à la remise en stock** associe l’accusé de réception (209), la conduite à tenir pour un dommage (307) et le calcul du stock disponible (312). Les deux trames proposent un QCM et un barème par étape. Les quantités modifiées recalculent les réponses liées et respectent les protections du mode Libre. Chromium a contrôlé 16 PDF en A4 et double A5, en AFP et en CFC, pour les fiches élève et les corrigés. [Trames et corrigés](../../src/logistique/receiving-stories.ts)

Deux trames supplémentaires sont disponibles en AFP et en CFC. **Du réapprovisionnement à la réception** couvre le calcul d’un besoin (311), la commande de cartons complets (302) et l’identification de la livraison (304). **De la préparation de commande au dépôt postal** relie le prélèvement (611), la répartition en colis (615) et le choix du dépôt (614). Chaque étape a sa variante, son corrigé et son barème. Les variantes choisies manuellement et les étapes verrouillées restent en place quand le formateur renouvelle les autres questions de la trame. [Nouvelles trames](../../src/logistique/supply-postal-stories.ts)

Pour les questions indépendantes, le réglage **Présentation des questions** accepte un format, plusieurs formats choisis ou tous les formats compatibles. Le tirage privilégie la variété des formats en respectant les places disponibles par module. Une question de banque occupe une seule place même si elle a plusieurs présentations. En Libre, le choix manuel d’un remplacement peut utiliser les autres formats sélectionnés. [Tirage et capacités](../../src/logistique/generate.ts)

Les 116 tests de génération couvrent notamment le choix manuel, les quotas, le tirage au barème, les recettes historiques et la réouverture des fiches avec images importées. Chromium a vérifié une activité mêlant deux formats, l’import de deux images, le rejet d’un fichier illisible et les PDF A4 et double A5 après réouverture. Le test de composition utilise le code du Worker Fiches avec une base SQLite de test. [Tests de génération](../../tests/logistique/generation.test.mjs) · [Test des médias](../../tests/logistique/mixed-media-browser.mjs) · [Test de synchronisation](../../tests/logistique/evaluation-composition-browser.mjs)

Sur l’écran de connexion, choisir « Accès logistique ». Le Worker Cloudflare valide le code avec son secret `ACCESS_LOG`. Le navigateur reçoit un jeton de session valable 12 heures et la liste des domaines autorisés par le Worker.

Appliquer la migration `0004_logistique_sessions.sql` avant de déployer l’API. Configurer `ACCESS_DOMAINS_LOG` sur le Worker pour restreindre l’accès aux domaines `logistique-afp`, `logistique-cfc` et `logistique-eva`. Supprimer les anciennes variables `VITE_ACCESS_LOG` et `VITE_ACCESS_DOMAINS_LOG` de Vercel. Si le code figurait dans un ancien site compilé, renouveler le secret sur Cloudflare.

## Décisions du responsable

- Conserver la structure des fiches, le gabarit A4 et le générateur existants.
- Partir du parcours standard après retrait de l’ancien écran Logistique.
- Relire et activer directement les contenus exploitables. Conserver le détail des corrections pour les révisions ultérieures.
- Placer Objectifs et aperçu avant Théorie, retirer les mentions de source de la fiche d’aperçu, traiter visuels et mise en page dans le même lot et enchaîner les questions sans saut automatique prématuré.

- Proposer Complet et Résumé à la place des colonnes pour la théorie. Reformuler les notions pour les 15–21 ans en conservant les termes techniques, les unités et les consignes.
- Reprendre tous les modules avec des photos, des schémas et des mises en scène en couleur. Placer chaque visuel auprès du passage traité et relire la mise en page des deux versions.
- Habiller les photos encadrées avec le texte du cours quand la place le permet. Conserver une largeur de lecture suffisante pour les schémas, tableaux et frises.

## Avancement par lot

| Lot | État | Preuves et reprise |
|---|---|---|
| L0 — Existant et inventaire | Réalisé | Les 9 thèmes et 80 modules CFC, les 7 thèmes et 63 modules AFP et les 715 types sont générés depuis la référence EPCAS. 540 déclarations source archivées, parmi lesquelles 149 références historiques exclues. L’[inventaire](inventaire-epcas.generated.json) repère 16 types sans déclaration en CFC et 7 en AFP. |
| L1 — Générateur commun | Pilote actif | Sélecteurs communs, feuille, activités, élève, corrigé, grille, titres, impression, Libre générique et recettes versionnées. Les contrôles de catalogue empêchent les recettes incompatibles avec le diplôme ou mélangeant les diplômes. |
| L1b — Sélection en Évaluation et Libre | Sélection active | Plusieurs sous-thèmes peuvent alimenter une activité en Évaluation. Le panneau Libre permet de rechercher des questions, consulter leurs corrigés, ajouter une sélection ou un lot et remplacer une question indépendante en conservant sa position et son barème. |
| L1c et L1d — Édition et formats | Formats mixtes et images privées actifs | Libre édite les textes à trous, les tableaux, les lignes, les QCM, les vrai/faux, les associations textuelles, les frises, les décisions, les cas mixtes, les processus, les graphiques et les questions sur photo. Une question ou une sous-question accepte jusqu’à quatre images. Reste à étendre la couverture éditoriale des activités visuelles. |
| L1e — Pagination et titres | Les 30 configurations des cas v116 respectent la réserve de 25 px. | En double A5, le tableau du cas précède les questions sur sa propre demi-feuille lorsque la première question manque de place. Les contrôles couvrent les fiches élève et les corrigés dans les deux formats, avec une réserve minimale de 29,31 px. Étendre la recette aux réglages et contenus libres atypiques. |
| V2.12 — Objectifs, aperçu et cours illustrés | Révision `logistique-references-v002` | 17 modules actifs préparés, avec 31 nouveaux schémas originaux en complément des 17 déjà publiés. Les anciens types et versions de banque restent accessibles aux recettes historiques. [Registre des figures et des introductions](preparation/references-illustrees-v002.json). |
| L1f — Évaluation | Sélection mixte et sept trames AFP et CFC | Réception et préparation (303, 312, 601), inventaire et FIFO (701, 406, 601), emballage et expédition (602, 603, 605), contrôle par pesage et rangement (308, 106, 403), retour client et remise en stock (209, 307, 312), réapprovisionnement et réception (311, 302, 304), préparation et dépôt postal (611, 615, 614). Le tirage respecte les choix manuels et les verrouillages. [Variantes par étape](../../src/logistique/alternatives-histoires.ts) |
| L4 — Module 100 | Révision `100-v001` active | Cours original de 17 blocs, schéma du parcours d’un colis, 13 termes, cinq problèmes CFC dont quatre AFP, six questions et quatre situations communes. [Cours](preparation/100-v001.md) et [préparation](preparation/100-v001.json). |
| L2 et L3 — Module 105 | Cours et résumé illustrés | Les puces illustrables sont réunies dans des tableaux. Les neuf pictogrammes SGH et leurs trois vérifications sont disponibles en CFC et AFP. Le glossaire comprend 45 termes. |
| L3 — Module 101 | Révision `101-v001` active | Cours de 42 blocs, schéma original, 16 termes, quatre problèmes CFC dont trois AFP, sept vérifications et quatre situations communes. Le détail des adaptations, dont le corrigé du tonnage de Hambourg, figure dans la [préparation du 101](preparation/101-v001.json). |
| L3 — Module 102 | Révision `102-v001` active | Cours de 73 blocs, schéma original, 25 termes, quatre problèmes CFC dont trois AFP, sept vérifications communes et six situations CFC dont cinq AFP. Le détail des choix et de la distinction entre chaîne logistique et SCM figure dans la [préparation du 102](preparation/102-v001.json). |
| L4 — Module 103 | Révision `103-v001` active | Cours de 36 blocs, schéma des 6B, 15 termes, sept problèmes CFC dont trois AFP, six vérifications et quatre situations communes. Les corrections de durée, de coût et de date figurent dans la [préparation du 103](preparation/103-v001.json). |
| L4 — Module 104 | Révision `104-v001` active | Cours de 48 blocs, schéma négoce et production, 20 termes, cinq problèmes CFC dont quatre AFP, six vérifications communes et cinq situations CFC dont quatre AFP. La [préparation du 104](preparation/104-v001.json) distingue le prix d’achat du coût total de la décision. |
| L4 — Module 106 | Révision `106-v001` active | Cours de 71 blocs, schéma d’orientation des déchets, 14 termes, cinq calculs CFC dont trois AFP, cinq vérifications et quatre situations CFC dont trois AFP. La [préparation du 106](preparation/106-v001.json) actualise les catégories et précise les consignes de tri. |
| L4 — Module 107 | Révision `107-v001` active | Cours de 67 blocs, schéma réduction–réemploi–recyclage, 15 termes, cinq calculs CFC dont trois AFP, cinq vérifications et quatre situations CFC dont trois AFP. La [préparation du 107](preparation/107-v001.json) distingue collecte et recyclage ainsi que recettes brutes et bénéfice. |
| L4 — Module 108 | Révision `108-v001` active | Cours de 50 blocs, schéma de suivi environnemental, 13 termes, cinq calculs CFC dont quatre AFP, cinq vérifications et quatre situations CFC dont trois AFP. La [préparation du 108](preparation/108-v001.json) distingue les cas d’exercice des statistiques de référence. |
| L4 — Module 109 | Révision `109-v001` active | Cours de 40 blocs, schéma de transmission, 15 termes, cinq calculs CFC dont quatre AFP, six vérifications et quatre situations communes. La [préparation du 109](preparation/109-v001.json) actualise la confidentialité, la protection des données et les règles d’accès. |
| L4 — Module 110 | Révision `110-v001` active | Cours de 62 blocs, schéma des mouvements, 16 termes, six calculs CFC dont quatre AFP, six vérifications CFC dont cinq AFP et cinq situations CFC dont quatre AFP. La [préparation du 110](preparation/110-v001.json) clarifie les données de base, le besoin net et les indicateurs. |
| L4 — Module 201 | Révision `201-v001` active | Cours de 29 blocs, schéma de traitement d’une demande, 14 termes, cinq calculs CFC dont trois AFP, six vérifications communes et cinq situations CFC dont quatre AFP. La [préparation du 201](preparation/201-v001.json) distingue acheteur, débiteur, destinataire, chiffre d’affaires et encaissement. |
| L4 — Module 202 | Révision `202-v001` active | Cours de 50 blocs, schéma de préparation d’un contact, 14 termes, cinq calculs CFC dont quatre AFP, six vérifications communes et cinq situations CFC dont quatre AFP. La [préparation du 202](preparation/202-v001.json) relie la tenue et l’hygiène aux tâches et aux consignes du poste. |
| L4 — Module 203 | Révision `203-v001` active | Cours de 46 blocs, fenêtre de Johari et schéma d’accord d’équipe, 14 termes. Sept calculs CFC dont cinq AFP, sept vérifications CFC dont six AFP et cinq situations CFC dont quatre AFP. [Préparation du 203](preparation/203-v001.json). |
| L4 — Module 204 | Révision `204-v001` active | Cours de 31 blocs, schéma de périmètre et matrice des structures de marché, 14 termes. Sept calculs CFC dont quatre AFP, sept vérifications CFC dont six AFP et cinq situations CFC dont quatre AFP. [Préparation du 204](preparation/204-v001.json). |
| L4 — Module 205 | Révision `205-v001` active | Cours de 52 blocs, courbes d’offre et de demande, schémas des quatre P et d’AIDA, 14 termes. Sept calculs CFC dont quatre AFP, sept vérifications CFC dont six AFP et cinq situations CFC dont quatre AFP. [Préparation du 205](preparation/205-v001.json). |
| L4 — Module 206 | Révision `206-v001` active | Cours de 67 blocs, trois schémas sur la transmission, l’écoute et les questions, 14 termes. Sept calculs CFC dont cinq AFP, sept vérifications CFC dont six AFP et cinq situations CFC dont quatre AFP. [Préparation du 206](preparation/206-v001.json). |
| L4 — Module 207 | Révision `207-v001` active | Cours de 22 blocs, deux schémas sur l’offre et la comparaison de fournisseurs, 14 termes. Sept calculs CFC dont cinq AFP, six vérifications CFC dont cinq AFP et cinq situations CFC dont quatre AFP. [Préparation du 207](preparation/207-v001.json). |
| L4 — Module 208 | Révision `208-v001` active | Cours de 69 blocs, trois schémas sur l’entretien, la promotion et les engagements du vendeur et de l’acheteur, 14 termes. Sept calculs CFC dont cinq AFP, sept vérifications CFC dont six AFP et cinq situations CFC dont quatre AFP. [Préparation du 208](preparation/208-v001.json). |
| L4 — Module 209 | Révision `209-v001` active | Cours de 40 blocs, trois schémas sur les réclamations, la garantie et le suivi client, 14 termes. Sept calculs CFC dont cinq AFP, sept vérifications CFC dont six AFP et cinq situations CFC dont quatre AFP. [Préparation du 209](preparation/209-v001.json). |
| L2 — Module 308 | Révision `308-v001` active | Cours de 51 blocs, schéma brut–tare–net et 25 termes. Cinq problèmes CFC dont quatre AFP, sept vérifications et six situations CFC dont quatre AFP. Les écarts sur le comptage par pesage et la métrologie suisse figurent dans la [préparation du 308](preparation/308-v001.json). |
| L2 — Module 613 | Révision `613-v001` active | Cours de 35 blocs, schéma des trois flux et 21 termes. Les catégories absentes du Git source sont renseignées par cinq calculs CFC dont quatre AFP et huit vérifications communes. Six situations CFC dont cinq AFP. Le catalogue conserve les années 3 CFC et 2 AFP. [Préparation du 613](preparation/613-v001.json). |
| L2 — Module 805 | Révision `805-v001` active en CFC | Cours de 163 blocs, schéma des styles et du sommaire, 23 termes, cinq calculs, sept vérifications et cinq situations. Cours autonome à l’écrit après exclusion des 85 références visuelles historiques. [Préparation du 805](preparation/805-v001.json). |
| L2 — Module 902 | Révision `902-v001` active en CFC | Cours original de 40 blocs, schéma de résolution, 22 termes, sept calculs, sept vérifications et six études de cas. Le [cours original](preparation/902-v001.md) et les [données éditoriales](preparation/902-v001.json) distinguent les créations de l’archive EPCAS vide. |
| L3c et V2.10 — Visuels | Pilote | Le schéma original du degré de transformation est rangé sous `public/assets/logistique/100/105/commun/`. Le [registre du visuel](pilote-105/visuels/registre.json) conserve l’empreinte, la révision et l’éligibilité. |
| L3d — Glossaires | Illustrations publiées | Les 80 modules CFC et 63 AFP disposent d’entrées illustrées. Les 171 associations terme–image ont été vérifiées dans les deux formats de fiche. |
| L4 et suivants — Généralisation | Six types actifs pour chaque module | La révision `logistique-901-v001` couvre les 480 types CFC et les 378 types AFP. Le tableau de couverture indique les unités disponibles et les cibles nominales à atteindre. |
| L4 — Module 301 | Révision `301-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4/3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 301](preparation/301-v001.json). |
| L4 — Module 302 | Révision `302-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4/3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 302](preparation/302-v001.json). |
| L4 — Module 303 | Révision `303-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 303](preparation/303-v001.json). |
| L4 — Module 304 | Révision `304-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4/3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 304](preparation/304-v001.json). |
| L4 — Module 305 | Révision `305-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4/3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 305](preparation/305-v001.json). |
| L4 — Module 306 | Révision `306-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 306](preparation/306-v001.json). |
| L4 — Module 307 | Révision `307-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4/3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 307](preparation/307-v001.json). |
| L4 — Module 309 | Révision `309-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4/3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 309](preparation/309-v001.json). |
| L4 — Module 310 | Révision `310-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 310](preparation/310-v001.json). |
| L4 — Module 311 | Révision `311-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4/3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 311](preparation/311-v001.json). |
| L4 — Module 312 | Révision `312-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 4 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 312](preparation/312-v001.json). |
| L4 — Module 401 | Révision `401-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 401](preparation/401-v001.json). |
| L4 — Module 402 | Révision `402-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 402](preparation/402-v001.json). |
| L4 — Module 403 | Révision `403-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 403](preparation/403-v001.json). |
| L4 — Module 404 | Révision `404-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 404](preparation/404-v001.json). |
| L4 — Module 405 | Révision `405-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 405](preparation/405-v001.json). |
| L4 — Module 406 | Révision `406-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 406](preparation/406-v001.json). |
| L4 — Module 407 | Révision `407-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 407](preparation/407-v001.json). |
| L4 — Module 408 | Révision `408-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 408](preparation/408-v001.json). |
| L4 — Module 409 | Révision `409-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 409](preparation/409-v001.json). |
| L4 — Module 410 | Révision `410-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 410](preparation/410-v001.json). |
| L4 — Module 501 | Révision `501-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 501](preparation/501-v001.json). |
| L4 — Module 502 | Révision `502-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 502](preparation/502-v001.json). |
| L4 — Module 503 | Révision `503-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 503](preparation/503-v001.json). |
| L4 — Module 504 | Révision `504-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 504](preparation/504-v001.json). |
| L4 — Module 505 | Révision `505-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 505](preparation/505-v001.json). |
| L4 — Module 506 | Révision `506-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 506](preparation/506-v001.json). |
| L4 — Module 601 | Révision `601-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 601](preparation/601-v001.json). |
| L4 — Module 602 | Révision `602-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 602](preparation/602-v001.json). |
| L4 — Module 603 | Révision `603-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 603](preparation/603-v001.json). |
| L4 — Module 604 | Révision `604-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 604](preparation/604-v001.json). |
| L4 — Module 605 | Révision `605-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 605](preparation/605-v001.json). |
| L4 — Module 606 | Révision `606-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 606](preparation/606-v001.json). |
| L4 — Module 607 | Révision `607-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 607](preparation/607-v001.json). |
| L4 — Module 608 | Révision `608-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 608](preparation/608-v001.json). |
| L4 — Module 609 | Révision `609-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 609](preparation/609-v001.json). |
| L4 — Module 610 | Révision `610-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 610](preparation/610-v001.json). |
| L4 — Module 611 | Révision `611-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 611](preparation/611-v001.json). |
| L4 — Module 612 | Révision `612-v001` active en CFC | 2 schémas, 12 termes, 5 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 612](preparation/612-v001.json). |
| L4 — Module 614 | Révision `614-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 614](preparation/614-v001.json). |
| L4 — Module 615 | Révision `615-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 615](preparation/615-v001.json). |
| L4 — Module 616 | Révision `616-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 616](preparation/616-v001.json). |
| L4 — Module 701 | Révision `701-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6/5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 701](preparation/701-v001.json). |
| L4 — Module 702 | Révision `702-v001` active en CFC | 2 schémas, 12 termes, 7 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 702](preparation/702-v001.json). |
| L4 — Module 703 | Révision `703-v001` active en CFC | 2 schémas, 12 termes, 6 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 703](preparation/703-v001.json). |
| L4 — Module 704 | Révision `704-v001` active en CFC | 2 schémas, 12 termes, 7 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 704](preparation/704-v001.json). |
| L4 — Module 705 | Révision `705-v001` active en CFC | 2 schémas, 12 termes, 7 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 705](preparation/705-v001.json). |
| L4 — Module 801 | Révision `801-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 6 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 801](preparation/801-v001.json). |
| L4 — Module 802 | Révision `802-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 802](preparation/802-v001.json). |
| L4 — Module 803 | Révision `803-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 803](preparation/803-v001.json). |
| L4 — Module 804 | Révision `804-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 804](preparation/804-v001.json). |
| L4 — Module 806 | Révision `806-v001` active en CFC | 2 schémas, 12 termes, 7 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 806](preparation/806-v001.json). |
| L4 — Module 807 | Révision `807-v001` active en CFC | 2 schémas, 12 termes, 6 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 807](preparation/807-v001.json). |
| L4 — Module 808 | Révision `808-v001` active en CFC et AFP | 2 schémas, 12 termes, 5/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 808](preparation/808-v001.json). |
| L4 — Module 809 | Révision `809-v001` active en CFC et AFP | 2 schémas, 12 termes, 6/4 calculs, 5 vérifications et 3 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 809](preparation/809-v001.json). |
| L4 — Module 901 | Révision `901-v001` active en CFC | 2 schémas, 12 termes, 7 calculs, 6 vérifications et 4 situations. Les paires donnent les quantités CFC puis AFP. [Préparation du 901](preparation/901-v001.json). |

## Reprise des théories illustrées

| Modules | État | Détail |
|---|---|---|
| 101, 306, 407 et 409 | Complet et Résumé actifs en CFC et AFP | Le 101 met en regard les deux chaînes d’activités avec des scènes en couleur. Le 306 compare les palettes EUR et CHEP, les autres formats et leurs circuits de retour. Les 407 et 409 montrent les organes et usages des engins. [101](preparation/101-v002.json), [306](preparation/306-v002.json), [407](preparation/407-v002.json), [409](preparation/409-v002.json). |
| 100 à 110 | Thème Fondations repris en CFC et AFP | Chaque cours et son résumé intègrent deux scènes en couleur ou plus. Les modules montrent entre autres la réception, le transbordement, le tri et les mouvements enregistrés. [Préparations](preparation/). |
| 201 à 209 | Thème Service client repris en CFC et AFP | Les mises en scène d’accueil, de conseil, de vente et de réclamation sont réparties dans les cours. La fenêtre de Johari et le graphique offre/demande sont des schémas en couleur avec une légende de lecture. [Préparations](preparation/). |
| 301 à 312 | Thème Approvisionnement repris en CFC et AFP | Les cours et résumés illustrent la commande, les contrôles et la mise en stock. Les photos montrent le quai, le déchargement, les dommages, le pesage et le pied à coulisse. [Préparations](preparation/). |
| 401 à 410 | Thème Stockage et manutention repris en CFC et AFP | Comparaison des rayonnages, réserve et maturation, circulation, accès et protection, FIFO et convoyage. [Préparations](preparation/). |
| 501 à 506 | Thème Production repris en CFC | La ligne de fabrication, le Two-Bin, la nomenclature et la traçabilité illustrent les étapes du travail. [Préparations](preparation/). |
| 601 à 616 | Thème Distribution et transports repris selon le diplôme | Les scènes montrent l’emballage, le chargement, la route, le rail, l’aérien, la navigation, le cross-docking et le tri postal. [Préparations](preparation/). |
| 701 à 705 | Thème FICO repris selon le diplôme | Les scènes relient l’inventaire, les coûts, les indicateurs et les seuils de stock au travail au dépôt. [Préparations](preparation/). |
| 801 à 809 | Thème ICT repris selon le diplôme | Les scènes relient la lecture des codes, la surveillance, les outils bureautiques et le poste de contrôle aux opérations du dépôt. Les schémas détaillent la pose d’une étiquette, l’ordre LIFO, les titres Word et la lecture d’un graphique. [Préparations](preparation/). |
| 901 et 902 | Thème Projets et études de cas repris en CFC | Le planning montre les dépendances et les tâches parallèles. Les études de cas placent la réception, le stock, le transport et l’arrimage dans des situations de travail. [901](preparation/901-v002.json) et [902](preparation/902-v002.json). |

Révision `logistique-theories-101-306-407-409-v002`. Les 17 insertions WebP en couleur et les textes associés ont été vérifiés dans les deux versions et les deux diplômes, soit 16 parcours A4. Les recettes antérieures conservent leur contenu. La révision `logistique-theories-fondations-v002` ajoute dix mises en scène originales et les réutilise pour expliquer 20 passages. Les deux versions des 14 modules repris ont été contrôlées en CFC et AFP, soit 56 parcours A4. La révision `logistique-theories-service-client-v002` ajoute neuf mises en scène et deux schémas, vérifiés sur 36 parcours A4. La révision `logistique-theories-approvisionnement-v002` ajoute sept scènes originales et couvre les onze autres modules du thème sur 44 parcours A4. La révision `logistique-theories-stockage-v002` ajoute huit mises en scène, dont les rayonnages à palettes et cantilever et une piste dynamique pour le FIFO. Les huit modules du lot ont été contrôlés sur 32 parcours A4. La révision `logistique-theories-production-v002` ajoute quatre mises en scène et couvre six modules CFC sur 12 parcours A4. La révision `logistique-theories-distribution-v002` ajoute neuf mises en scène. Les 16 modules CFC et 14 modules AFP ont été vérifiés sur 60 parcours A4. La révision `logistique-theories-fico-v002` ajoute trois mises en scène et les résumés du thème. Les cinq modules CFC et le module AFP ont été vérifiés sur 12 parcours A4 et PDF. La révision `logistique-theories-ict-v002` ajoute six scènes et quatre schémas, et couvre les neuf modules CFC et les six modules AFP sur 30 parcours A4 et PDF. La révision `logistique-theories-projets-v002` clôt la reprise des neuf thèmes après le contrôle des quatre parcours A4 et PDF des 901 et 902.

Les 80 modules CFC et 63 modules AFP ont chacun un cours **Complet** et un **Résumé**. Les dossiers éditoriaux `*-v002.json` recensent les titres d’ancrage, légendes et textes alternatifs des 176 insertions. Elles utilisent 73 mises en scène photoréalistes distinctes et sept schémas en couleur. Les contrôles Chromium couvrent 286 parcours A4 dans les deux versions, en tenant compte de l’éligibilité de chaque diplôme. Les 715 combinaisons des autres types conservent le contenu de la publication `logistique-901-v001`.

## Relecture des illustrations par chapitre

La révision `logistique-chapitres-100-400-illustres-v106` ajoute 24 tableaux au cours complet et 23 au résumé de 20 modules. Elle réemploie 55 visuels individuels des glossaires avec une légende et une courte explication propres au chapitre. Les tableaux distinguent notamment les fonctions TTS, les documents de commande, les deux modes de réception, le stock physique ou engagé et les moyens de levage et de transfert. Chaque tableau est rattaché au titre du passage correspondant. Le contrôle de la banque active vérifie les titres, les textes alternatifs, les fichiers image et la présence de tous les blocs des versions précédentes. [Tableaux des thèmes 100 à 400](../../src/logistique/banks/chapitres-100-400-illustres-v106.ts)

La révision `logistique-chapitres-500-900-illustres-v107` ajoute 29 tableaux aux cours complets et 28 aux résumés de 29 modules. Les 60 visuels individuels réemployés montrent notamment les types de fabrication, le Kanban, les unités de transport, les écarts d’inventaire et la lecture des codes. Le contrôle vérifie le rattachement aux chapitres, les fichiers WebP, les légendes et textes alternatifs, et la présence de chaque bloc des versions précédentes. Les deux lots utilisent le format de tableau illustré du 105. [Tableaux des thèmes 500 à 900](../../src/logistique/banks/chapitres-500-900-illustres-v107.ts)

La révision `logistique-fondations-chapitres-illustres-v078` ajoute 18 photos individuelles aux modules 100, 102 à 107 et 110. Les scènes montrent la réception d’une marchandise fragile, la circulation internationale des biens, les contrôles d’une commande, le stockage, les étapes de transformation, le tri des matières et la lecture d’une fiche article. Les figures sont placées près du texte correspondant. Dix d’entre elles figurent aussi dans le résumé. [Registre des 18 scènes](preparation/100-chapitres-illustres-v078.md)

Le thème 100 reprend 12 listes dans sept modules. Les photographies du glossaire et dix exemples pédagogiques montrent notamment les trois échelles de la logistique, le traitement des déchets, le suivi d’un objectif environnemental et le parcours des marchandises. Les 56 rendus AFP et CFC sur le cours et le résumé passent en A4 et en double A5, dont 14 PDF exportés. La réserve minimale est de 29,08 px. [Registre du thème 100](preparation/100-tableaux-illustres-v068.md)

Le thème 200 reprend 15 listes dans huit modules. Quatorze exemples originaux et les photos du glossaire illustrent notamment la tenue, la fenêtre de Johari, les formes de marché, les annonces, le modèle AIDA et le conseil au comptoir. Les 64 rendus AFP et CFC sur le cours et le résumé passent en A4 et en double A5, dont 16 PDF exportés. La réserve minimale est de 50,73 px. [Registre du thème 200](preparation/200-tableaux-illustres-v069.md)

Le thème 300 reprend 16 listes dans cinq modules. Sept scènes photographiques et dix exemples pédagogiques couvrent notamment les supports roulants, la mesure des volumes, les balances, les unités et les mouvements de stock. Les 40 rendus AFP et CFC sur le cours et le résumé passent en A4 et en double A5, dont 10 PDF exportés. La réserve minimale est de 50,73 px. [Registre du thème 300](preparation/300-tableaux-illustres-v070.md)

Le thème 400 reprend 11 listes dans sept modules. Six scènes photographiques et neuf exemples pédagogiques montrent les accès au stock, la localisation, les diagrammes de capacité, la charge au sol, les types de levée et les contrôles avant levage. Les exemples de capacité sont fictifs et renvoient au diagramme et à la notice du matériel utilisé. [Registre du thème 400](preparation/400-tableaux-illustres-v071.md)

Le recomptage a recensé 56 listes dans les thèmes 100 à 400, dont deux déjà dans des sections illustrées. Les 54 listes reprises couvrent 27 modules. Les 56 nouveaux WebP ont été vérifiés et indexés dans la galerie. Les paragraphes, les données de cours et les versions des anciennes fiches sont conservés.

Les 74 tests Logistique et les vérifications TypeScript passent. Chromium a contrôlé les 216 rendus du cours complet et du résumé pour les deux diplômes, en A4 et en double A5. Les exports comprennent 54 PDF A4 et quatre PDF double A5 représentatifs. La réserve minimale mesurée avant la fin de la zone de contenu est de 29,08 px.

Le passage de contrôle réexamine les chapitres du cours complet et du résumé pour ajouter des vues qui manquaient. Les tableaux d’images gardent les légendes et les dates en texte sous les images. Les scènes historiques sont des reconstitutions.

| Modules | Sujet illustré | Contrôle |
|---|---|---|
| 101 | Tableau Chasser, Transformer, Consommer. Ravitaillement napoléonien, Gizeh, ambre et soie. 14 repères historiques et trois étapes du registre papier au scan. | Révision `logistique-theorie-101-v003`. 25 insertions, dont 22 images originales supplémentaires. Cours complet et résumé vérifiés en A4 et PDF, CFC et AFP. [Préparation 101](preparation/101-v003.json). |
| 100, 102–110 et 201–209 | Suivi de l’humidité, traitement des déchets, contrôle documentaire, hygiène, part de marché et modèle AIDA. | Révision `logistique-illustrations-fondations-service-v003`. 20 insertions supplémentaires dans 19 modules. 76 parcours A4 et PDF vérifiés. |
| 301–312 et 401–410 | Supports de charge et défauts de palette, contrôle des stocks, rayonnages, engins, AutoStore et convoyage vertical. | Révision `logistique-illustrations-approvisionnement-stockage-v003`. 36 insertions supplémentaires dans 22 modules. 88 parcours A4 et PDF vérifiés. |
| 501–506 et 601–616 | Production en vrac, cycle PDCA, prélèvement assisté, feuillard et protection d’arête, fret et chaussée roulante. | Révision `logistique-illustrations-production-distribution-v003`. 22 insertions supplémentaires dans 22 modules. 72 parcours A4 et PDF vérifiés. |
| 701–705, 801–809 et 901–902 | Valeur d’un chariot, salaire brut et net, RFID, rapport de réception, références Excel, effets PowerPoint et organisation du bloc-notes. | Révision `logistique-illustrations-fico-ict-projets-v003`. 16 insertions supplémentaires dans 16 modules. 46 parcours A4 et PDF vérifiés. |

Le deuxième passage couvre les 80 modules CFC et les 63 modules AFP. Il porte le cours complet à 292 insertions, soit 116 de plus que le premier passage. Les deux versions utilisent 62 nouveaux visuels en couleur, dont 48 scènes photoréalistes et 14 schémas. Les 286 combinaisons de module, diplôme et version ont été vérifiées dans le gabarit A4 et exportées en PDF. Les 80 préparations `v003` reproduisent les contenus publiés avec leurs légendes et les empreintes des visuels.

## Théorie illustrée du 105 · Marchandises

La révision `logistique-marchandises-illustrees-v042` publie le cours et le résumé illustrés en CFC et AFP. Le tableau de classement présente côte à côte la dangerosité, la manutention et la périssabilité. Les autres tableaux montrent les caractéristiques, les états de la matière, les effets de la détérioration, les températures indicatives du cours et les méthodes de conservation. Les valeurs chiffrées restent en texte à côté des images. [Théorie du 105](../../src/logistique/banks/module-105-theorie-illustree-v042.ts)

Le cours utilise 61 visuels distincts, dont les neuf pictogrammes SGH et sept nouvelles reconstitutions photographiques individuelles en 4:3. Les nouveaux visuels montrent la viande et les produits laitiers en chambre froide, une antichambre, les dégâts du gel ou de l’air trop sec, la moisissure et un insecte dans un stock de grains. Les recettes existantes gardent leur révision de théorie. [Registre des nouvelles images](preparation/105-illustrations-v005.md)

Chromium a contrôlé les huit exports PDF du cours complet et du résumé en CFC et AFP, en A4 et en double A5. La réserve minimale avant le pied est de 29,08 px. Les tableaux des critères et des températures ont aussi été relus en niveaux de gris. Les 62 tests de génération passent.

Pour la suite, relire les chapitres un par un. Regrouper les photos en tableaux de deux ou trois colonnes quand les notions se comparent. Associer chaque photo à un repère court qui nomme le détail observable, sa cause ou la pratique correspondante. Placer les tableaux auprès du passage concerné dans Complet et reprendre les repères essentiels dans Résumé. Vérifier la lisibilité en A4 et en double A5. Le relevé de départ compte 126 listes en texte dans 44 des 80 cours complets. Chaque liste doit être relue pour déterminer quels points se prêtent à un visuel.

## Théorie illustrée du 405 · Dangers dans l’entrepôt

La révision `logistique-dangers-entrepot-illustres-v043` illustre le cours complet et le résumé en CFC et AFP. Le cours relie les risques à des situations visibles dans l’entrepôt. Les tableaux montrent la circulation, l’empilage, les charges au sol, les rayonnages, l’évacuation, le vol, le stockage des matières dangereuses et les nuisibles. [Théorie du 405](../../src/logistique/banks/module-405-theorie-illustree-v043.ts)

Le principe STOP présente quatre scènes distinctes dans l’ordre substitution, technique, organisation et protection personnelle. Un tableau à trois colonnes compare le détecteur, le sprinkler et l’extinction au CO₂. Les seuils cités dans le cours sont des exemples propres aux installations. Le cours utilise 27 visuels distincts, dont six nouvelles reconstitutions photographiques individuelles au format 4:3. [Registre des nouvelles images](preparation/405-illustrations-v006.md)

Chromium a contrôlé huit exports PDF du cours et du résumé en CFC et AFP, en A4 et en double A5. La réserve minimale avant le pied est de 62,48 px. Les 63 tests de génération passent.

## Théorie illustrée du 408 · Organisation de l’entrepôt

La révision `logistique-organisation-entrepot-illustree-v044` réunit 13 tableaux dans Complet et 8 dans Résumé. Les élèves comparent le stockage en blocs, en rangées et en épis, les charges statiques, ponctuelles et dynamiques, les largeurs d’allée et les surfaces globale, brute et nette. Les tableaux montrent aussi la réception, les emplacements, la préparation, l’expédition et l’état du stock. Les textes, calculs et tableaux de données du cours sont conservés. Les largeurs du cours restent des exemples. L’implantation se vérifie avec les données du constructeur et du site. [Théorie du 408](../../src/logistique/banks/module-408-theorie-illustree-v044.ts)

Les huit exports PDF du cours complet et du résumé en AFP et CFC passent en A4 et en double A5. La réserve minimale mesurée avant le pied de page est de 59,83 px.

## Habillage des photos dans la théorie

Dans les cours et résumés, les photos en couleur suivies d’un paragraphe suffisamment long s’affichent à droite dans un cadre qui contient aussi la légende. Le texte reprend toute la largeur sous le cadre. La pagination réunit la photo et le paragraphe sur la même feuille. Un saut manuel explicite ou une largeur de texte insuffisante donne une composition verticale. Les tableaux et les frises, dont ceux du 101, gardent leur disposition de lecture.

Chromium a contrôlé l’habillage et le pied de page sur les 286 parcours A4 des 80 modules CFC et 63 modules AFP. La réserve minimale mesurée était de 53,14 px. Les fichiers PDF des modules 101, 306 et 409 ont aussi été contrôlés dans les deux diplômes.

Le module 306 ajoute une mise en scène des supports spéciaux aux versions Complet et Résumé, en CFC et AFP. Le passage explique le choix entre une palette synthétique et une box-palette destinée au vrac et rappelle que la couleur seule ne permet pas d’identifier un support CHEP. La nouvelle figure et son paragraphe sont publiés dans la révision `logistique-theorie-306-v004`. Les quatre parcours A4 et PDF du 306 ont été vérifiés avec la nouvelle photo encadrée. [Préparation du 306](preparation/306-v004.json).

La révision `logistique-palettes-et-stockage-v005` met en regard les supports spéciaux du §6.6 et ajoute des vues distinctes aux formes de stockage. Le 306 présente huit nouveaux supports, dont la palette-réservoir de type Varitainer, le cadre grillagé, la palette à fûts, la palette INKA et la box à claire-voie. Le 403 montre notamment le bloc à plat, le compartimentage, les rayonnages à palettes, à double entrée et push-back, ainsi que les carrousels, navettes et transstockeurs. Le 404 compare les installations à ciel ouvert, couvertes et fermées. Les 23 nouvelles reconstitutions en couleur apparaissent dans les deux versions du cours. Les glossaires des trois modules reprennent les vues adaptées et ajoutent 18 définitions. Les 36 parcours cours, résumé et glossaire en CFC et AFP ont été exportés en PDF A4 et double A5. La réserve minimale mesurée était de 76,23 px en A4 et de 25,78 px en double A5. [Préparation du 306](preparation/306-v005.json), [du 403](preparation/403-v005.json) et [du 404](preparation/404-v005.json).

La révision `logistique-implantations-stockage-v006` illustre aussi le râtelier vertical pour panneaux et profilés au §3.1.6 du 403 et le stockage en épis au §8.4.3 du 408. Les visuels figurent dans le cours, le résumé et le glossaire CFC et AFP. Les photos montrent comment les séparations maintiennent les produits debout et comment les places en biais s’implantent par rapport à l’allée. Les 24 parcours et PDF ont été vérifiés en A4 et double A5. La réserve minimale était de 87,17 px en A4 et de 43,63 px en double A5. [Préparation du 403](preparation/403-v006.json) et [du 408](preparation/408-v005.json).

En double A5, les tableaux répètent leurs en-têtes et les listes reprennent à l’entrée suivante. Chaque ligne de tableau et chaque entrée de liste restent entières. La coupure de mise en page conserve le bloc original dans la fiche Libre et les sauts manuels s’appliquent après sa dernière partie. La grille de calcul comporte quatre lignes en double A5 pour réserver de la place à la réponse et au pied de page. La campagne de mesure après ajustement a couvert les 286 combinaisons de module, diplôme et version de théorie dans Chromium. Avec le réglage de texte de 16 px, les 3 038 demi-feuilles contrôlées ont conservé au moins 25,78 px avant le pied.

La révision `logistique-theorie-101-v004` compare l’approvisionnement, la production et la distribution dans un tableau à trois colonnes avec une photo distincte par étape. Deux cartes montrent des exemples de tracés de la route de la soie et de la route de l’ambre. Les paragraphes successifs peuvent suivre le contour d’une photo encadrée jusqu’au bas du cadre. Les 572 combinaisons de diplôme, module, version et format ont été contrôlées dans Chromium, et les huit fiches du 101 ont été exportées en PDF. [Préparation du 101](preparation/101-v004.json) · [Fond cartographique Natural Earth](https://www.naturalearthdata.com/downloads/50m-physical-vectors/50m-land/).

La révision `logistique-theorie-103-v004` insère le schéma en couleur des trois objectifs sous le titre du même nom, avant le passage sur les activités de la logistique. Chaque libellé tient dans la zone propre à son cercle. Les 6 B et les 2 B complémentaires sont illustrés par huit reconstitutions photographiques distinctes qui suivent une même commande de caisses. Les deux groupes sont nommés dans la fiche imprimée. [Préparation du 103](preparation/103-v004.json).

Les huit sorties du 103 ont été vérifiées dans Chromium et en PDF, en CFC et AFP, en Complet et Résumé, en A4 et double A5. Le schéma est centré dans les deux formats. En double A5, le texte qui le suit reprend sur la demi-feuille suivante. La réserve minimale mesurée était de 98,66 px en A4 et de 34,55 px en double A5.

### Retrait du SVG du catalogue logistique

Les 178 SVG logistiques des anciennes révisions ont été convertis en WebP sans perte à deux fois leur résolution de référence. Les préparations et les banques historiques référencent les archives WebP avec leurs empreintes actualisées. Les anciennes URL enregistrées dans les fiches et dans les choix d’illustration se résolvent vers ces archives. La galerie sélectionne les visuels pédagogiques publiés et écarte les archives. Les 178 fichiers SVG ont été retirés du dossier public logistique.

Chromium a ouvert les fiches historiques des modules 101, 105, 306, 409, 604 et 901, ainsi qu’une fiche Libre contenant une ancienne URL. Les 14 PDF ont chargé les WebP dans les deux formats. Le contrôle de compatibilité a aussi vérifié les remplacements d’images enregistrés avec l’ancienne et la nouvelle clé. [Résolution des archives](../../src/logistique/archive-images.ts).

### Pictogrammes de danger et placement des figures

La révision `logistique-pictogrammes-sgh-v033` ajoute les neuf pictogrammes normalisés au 105, avec leur nom et un repère bref. Le 405 reprend trois exemples en lien avec la lecture de l’étiquette et de la fiche de données de sécurité. Chaque pictogramme est fourni séparément en WebP et conserve les proportions et les couleurs du symbole. Les cours et résumés CFC et AFP ont été exportés en 16 PDF A4 et double A5, avec une réserve minimale de 55,31 px. [Préparation du 105](preparation/105-v004.json) · [du 405](preparation/405-v005.json) · [Source et licence](preparation/licence-pictogrammes-sgh.txt).

Le placement d’une figure encadrée peut être défini à gauche ou à droite dans la préparation d’un cours. Le paragraphe commence à côté de la figure et s’étend sur toute la largeur en dessous. Le saut manuel prévaut et les passages trop courts ou trop étroits gardent une composition verticale.

### Guide numérique et gestes pas à pas

La révision `logistique-guide-numerique-v034` intègre au 804 les parcours du guide numérique transmis par le responsable. Dix captures illustrent la connexion à l’ENT, le changement de mot de passe, le tableau de bord, les fichiers et devoirs dans Teams, l’accès à Microsoft 365, OneDrive, Outlook et la création de dossiers. L’accès à Word depuis le 804 est commun au CFC et à l’AFP. [Préparation du 804](preparation/804-v004.json).

Les modules 805 à 809 appliquent cette présentation à des tâches logistiques. Le 805 fait préparer et illustrer un rapport de réception dans Word. Le 806 fait comparer les quantités prévues et reçues dans Excel. Le 807 fait construire et relire un diaporama. Le 808 fait organiser les notes d’une réception dans OneNote. Le 809 fait vérifier puis transmettre un écart au poste de contrôle. Cinq photos individuelles en 4:3 montrent ces gestes. Chaque nouveau visuel est encadré avec une légende courte dans le cours et le résumé. [Word](preparation/805-v004.json) · [Excel](preparation/806-v004.json) · [PowerPoint](preparation/807-v004.json) · [OneNote](preparation/808-v004.json) · [poste de contrôle](preparation/809-v004.json).

Les 36 PDF en A4 et en double A5 ont contrôlé 88 placements des nouveaux visuels. Les lignes restent à côté du cadre, à gauche ou à droite selon la figure, puis reprennent toute la largeur en dessous lorsque le paragraphe se poursuit. La réserve minimale est de 51,77 px.

## Glossaires illustrés

La révision `logistique-glossaires-tableaux-v006` couvre les 1 170 entrées des 80 modules CFC et des 63 modules AFP qui en partagent le contenu. La fiche présente les colonnes Image, Notion et Explication / définition. Chaque notion dispose d’un fichier d’image distinct dans son glossaire, avec un texte alternatif. Le lot publie 967 schémas en couleur et neuf reconstitutions photographiques individuelles, dont cinq pour les supports du 306. Les définitions et leur ordre proviennent de la révision enregistrée. Les en-têtes sont répétés après chaque saut en A4 et en double A5. [Registre des visuels](../../src/logistique/banks/glossaires-visuels-v006.json).

### Remplacement des schémas par des photos

L’inventaire initial dénombre 193 entrées illustrées par une photo et 977 par un schéma WebP. Les remplacements utilisent une photo couleur par notion. Les notions abstraites sont illustrées par une situation de travail liée à leur définition. Chaque photo est vérifiée dans le registre avec son texte alternatif et son chemin dans la fiche.

| Étape | Avancement | Visuels concernés |
| --- | --- | --- |
| Premier lot | 262 entrées en photo sur 1 170 | 69 schémas dédiés retirés. Le 100 et le 101 sont entièrement en photos. Les nouvelles reconstitutions illustrent notamment la compétence, l’habilitation, la NLFA, la route de l’ambre et le juste-à-temps. |
| Objectifs, palettes et stockage | 296 entrées en photo sur 1 170 | 34 autres schémas dédiés retirés. Les glossaires 103, 306, 403 et 404 sont entièrement en photos, avec notamment des vues du capital immobilisé, de l’efficience, du marquage EPAL, de l’emprise et de la hauteur utile. Les six glossaires déjà terminés ont été contrôlés en CFC et AFP, en A4 et en double A5, soit 24 exports PDF. |
| Sources individuelles en 4:3 | 25 photos régénérées | Les visuels précédemment extraits de planches dans les 306, 403 et 404 ont été remplacés par autant de générations individuelles en 4:3 natif. Les nouvelles photos WebP font 1 280 × 960 px. Leur composition entière est conservée. Les photos occupent plus de place dans les tableaux A4 et double A5. |
| Module 102 | 313 entrées en photo sur 1 170 | Les 25 notions du 102 ont chacune une nouvelle reconstitution individuelle en 4:3 natif. Les 17 anciens schémas dédiés ont été retirés. Les nouveaux exemples couvrent notamment le dernier kilomètre, le transbordement, le flux de marchandises, le suivi de données et la coordination de la chaîne d’approvisionnement. Les quatre PDF CFC et AFP ont été vérifiés en A4 et en double A5. |
| Modules 104, 106 et 107 | 353 entrées en photo sur 1 170 | 40 schémas dédiés ont été retirés. 32 nouvelles scènes en 4:3 natif illustrent notamment le négoce, la surproduction, le mâchefer, la reprise des appareils et le taux de collecte. Huit associations reprennent une scène correspondant à la même notion. Les 12 PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 105 et 108 à 110 | 431 entrées en photo sur 1 170 | 78 schémas dédiés ont été retirés. Le lot ajoute 76 scènes individuelles en 4:3 natif et reprend deux photos pour des notions communes. Les exemples couvrent notamment la chaîne du froid, l’environnement, la protection des données et les calculs de stock. Les glossaires des 11 modules Fondations sont entièrement en photos. Les 16 PDF des quatre modules ont été contrôlés en CFC et AFP, en A4 et en double A5. |
| Modules 201 à 203 | 467 entrées en photo sur 1 170 | 36 notions ont été réillustrées. Le lot ajoute 33 photos individuelles en 4:3 natif et reprend trois photos de notions communes. Les scènes montrent notamment la fidélisation, l’entretien de vente et la fenêtre de Johari. 35 schémas dédiés ont été retirés. Les 12 PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 204 à 206 | 505 entrées en photo sur 1 170 | 38 notions ont été réillustrées par 36 nouvelles photos individuelles et deux photos de notions communes. Les scènes couvrent notamment les types de marchés, le marketing mix et les échanges au quai. 37 schémas dédiés ont été retirés. Les 12 PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 207 à 209 | 539 entrées en photo sur 1 170 | Les neuf glossaires du Service client sont entièrement en photos. Le dernier lot remplace 34 schémas dédiés par 33 nouvelles photos individuelles et une photo d’une notion commune. Les scènes montrent la comparaison d’offres, les conditions de vente et le traitement des réclamations. Les 12 PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 301 à 305 | 585 entrées en photo sur 1 170 | 46 notions ont été réillustrées avec 41 nouvelles photos individuelles et cinq photos de notions communes. Les scènes couvrent l’achat, le seuil de commande, la réception imprévue, le stock bloqué et les liaisons entre camion et quai. 45 schémas dédiés ont été retirés. Les 20 PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Module 307 | 594 entrées en photo sur 1 170 | Neuf photos individuelles remplacent les schémas dédiés. Elles montrent notamment le constat d’avarie, l’indicateur de choc, la conservation d’une preuve et le suremballage. Les quatre PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 308 et 309 | 625 entrées en photo sur 1 170 | 31 schémas dédiés ont été remplacés par 30 photos individuelles et la photo de la tare du 306. Les scènes montrent les unités de mesure, les instruments, l’étalonnage et le contrôle d’un lot par échantillon ou en entier. Les huit PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 409 et 410 | 661 entrées en photo sur 1 170 | 36 photos individuelles remplacent les schémas dédiés. Les scènes montrent les chariots spécialisés, les rallonges de fourches, le convoyeur en S, le palonnier et le portique porte-conteneurs. Les huit PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 310 à 312 | 689 entrées en photo sur 1 170 | Le thème 300 est entièrement illustré par des photos. Le lot remplace 28 schémas par 23 photos individuelles et cinq photos de notions communes. 26 anciens fichiers dédiés ont été retirés. Les exemples couvrent notamment les unités de livraison, les analyses ABC et XYZ et la sortie FEFO. Les 12 PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 401, 402 et 405 à 408 | 737 entrées en photo sur 1 170 | 48 schémas dédiés ont été remplacés par 35 photos individuelles et 13 associations avec des photos existantes. Les 401, 402 et 407 sont entièrement en photos. Il reste trois notions au 405, six au 406 et sept au 408. Les 24 PDF CFC et AFP ont été contrôlés en A4 et en double A5. |
| Modules 501 à 504 et 506 | 760 entrées en photo sur 1 170 | 23 schémas dédiés ont été remplacés par 15 photos individuelles et huit associations avec des photos existantes. Le 501 est entièrement en photos. Les nouvelles scènes montrent notamment le prototype, la valeur ajoutée, le déchet de production et la cadence. Les dix PDF CFC ont été contrôlés en A4 et en double A5. |
| Notions communes des thèmes 600 à 900 | 796 entrées en photo sur 1 170 | 36 schémas dédiés ont été remplacés par des photos individuelles en 4:3 déjà utilisées pour les mêmes notions. Les exemples couvrent le conditionnement, la preuve de livraison, les données de stock et les équipements de protection. Les 60 PDF des parcours CFC et AFP concernés ont été contrôlés en A4 et en double A5. |
| Modules 405, 406 et 408 | 812 entrées en photo sur 1 170 | Seize photos individuelles en couleur et au format 4:3 natif remplacent les derniers schémas dédiés du thème Stockage. Sept scènes sont aussi intégrées aux cours et résumés, dont le principe STOP, l’emplacement fixe, le HIFO, la charge ponctuelle et le calcul du taux d’occupation. Les 36 PDF en CFC et AFP couvrent les glossaires, cours et résumés en A4 et double A5. La réserve minimale est de 45,66 px. |
| Modules 502 à 506 | 848 entrées en photo sur 1 170 | 36 photos individuelles en couleur et au format 4:3 natif complètent les glossaires du thème Production. Le goulot d’étranglement, la carte Kanban et le Jidoka entrent aussi dans les cours et résumés des 503 et 504. Les 18 PDF CFC couvrent les deux formats, avec une réserve minimale de 71 px. |
| Modules 601 à 603 | 865 entrées en photo sur 1 170 | Les 17 nouvelles images individuelles montrent notamment la consolidation, la lecture d’un code-barres, le calage, le cerclage et la mesure de traction. Quatre photos complètent les cours et résumés. Les 36 PDF CFC et AFP couvrent l’A4 et le double A5 avec au moins 68,86 px avant le pied de page. |
| Module 604 | 875 entrées en photo sur 1 170 | Dix photos individuelles en couleur et au format 4:3 natif complètent le glossaire. La vente directe et la vente via un magasin montrent le parcours du même produit. Les six PDF CFC couvrent le glossaire, le cours et le résumé en A4 et en double A5, avec une réserve minimale de 71 px. |
| Module 605 | 885 entrées en photo sur 1 170 | Dix photos individuelles en couleur et au format 4:3 natif complètent le glossaire. Six illustrent le cours et quatre le résumé. Les douze PDF CFC et AFP couvrent le glossaire, le cours et le résumé dans les deux formats avec une réserve minimale de 64,17 px. |
| Module 606 | 894 entrées en photo sur 1 170 | Neuf photos individuelles en couleur au format 4:3 complètent le glossaire. Sept illustrent le cours et quatre le résumé. Les douze PDF CFC et AFP couvrent le glossaire, le cours et le résumé en A4 et en double A5, avec une réserve minimale de 71 px. |
| Module 607 | 903 entrées en photo sur 1 170 | Neuf photos individuelles en couleur au format 4:3 complètent le glossaire. Neuf illustrent le cours et six le résumé. Les douze PDF CFC et AFP couvrent le glossaire, le cours et le résumé en A4 et en double A5, avec une réserve minimale de 71 px. |

La révision `logistique-stockage-illustre-v020` inscrit les nouvelles scènes aux chapitres correspondants. [Préparation du 405](preparation/405-v004.json), [du 406](preparation/406-v004.json) et [du 408](preparation/408-v006.json).

La révision `logistique-production-illustree-v021` relie les nouvelles scènes aux principes de production. [Préparation du 503](preparation/503-v004.json) et [du 504](preparation/504-v004.json).

La révision `logistique-distribution-illustree-v022` complète la lecture d’une ligne de commande, le rôle du rembourrage et le choix du feuillard avec des exemples concrets. [Préparation du 601](preparation/601-v004.json), [du 602](preparation/602-v004.json) et [du 603](preparation/603-v004.json).

La révision `logistique-supports-4-3-v024` remplace 32 vues dans les 306, 403 et 404 par des scènes indépendantes en couleur de 1 280 × 960 px. Le cours complet et le résumé du 306 comparent la demi-palette et la palette industrielle dans deux cellules illustrées séparément, avec les dimensions écrites sous chaque photo. Le Varitainer, le cadre grillagé, les palettes à fûts, le drive-through et la navette ont chacun leur propre scène. Les illustrations concernées des glossaires utilisent aussi ces nouvelles photos. Les 36 PDF CFC et AFP incluent les deux formats et gardent au moins 45,66 px de réserve. [Préparation du 306](preparation/306-v006.json), [du 403](preparation/403-v007.json) et [du 404](preparation/404-v006.json).

La révision `logistique-canaux-illustres-v030` intègre cinq photos au cours et quatre au résumé. Les scènes illustrent la vente en ligne, la vente directe, l’intermédiaire, les tournées du dépôt régional et les Incoterms. Le résumé précise désormais les rôles du vendeur et de l’acheteur avec EXW et DDP. [Préparation du 604](preparation/604-v004.json).

La révision `logistique-envoi-postal-illustre-v032` montre l’adressage, le NPA, l’affranchissement, les formalités douanières, le tri et le suivi. Chaque légende relie la scène à l’action décrite. [Préparation du 605](preparation/605-v004.json).

La révision `logistique-transport-routier-illustre-v035` montre la desserte d’un quai, l’accélération, la force lors d’un freinage, la pesée, la répartition de la charge, un essieu et le calcul de la RPLP. Les figures encadrées occupent les deux côtés du texte et portent des légendes courtes. Les douze notions du glossaire sont illustrées. [Préparation du 606](preparation/606-v004.json).

La révision `logistique-transport-ferroviaire-illustre-v037` montre le fret, un axe alpin, une desserte locale, le triage, une manœuvre, le bogie, le conteneur, un contrôle RID et un terminal intermodal. Les figures encadrées sont intégrées aux passages correspondants avec des légendes courtes. Les douze notions du glossaire sont illustrées. [Préparation du 607](preparation/607-v004.json).

La révision `logistique-fret-aerien-illustre-v046` complète le glossaire du 608, « Le transport aérien ». Dix scènes photographiques individuelles montrent le fret, la correspondance, le hub, le vol et sa replanification, la sûreté, le dédouanement, la pesée, l’heure limite et la lettre de transport. Les photos originales au format 4:3 sont publiées sans recadrage. Les douze entrées ont chacune un visuel en AFP et CFC. Les dix nouvelles photos figurent aussi dans le cours complet et dans son résumé. Les anciennes recettes conservent leurs illustrations. [Registre des images](preparation/608-illustrations-v004.md)

Les douze PDF du module 608 couvrent Complet, Résumé et Glossaire en AFP et CFC, en A4 et en double A5. La réserve minimale mesurée avant le pied de page est de 39,16 px. Les 66 tests de génération et les vérifications TypeScript de l’application et du Worker passent.

La révision `logistique-navigation-illustree-v049` complète le glossaire du 609. Neuf photos montrent notamment une barge, une écluse, une cale, le roulis, le conteneur de vingt pieds et les trajets avant et après le transport principal. Le cours et le résumé regroupent ces notions en tableaux. Le glossaire comporte douze photos distinctes. Les anciens schémas restent accessibles dans les fiches enregistrées. [Registre des images](preparation/609-illustrations-v004.md)

Les douze PDF du 609 couvrent Complet, Résumé et Glossaire en AFP et CFC, en A4 et en double A5. La réserve minimale avant le pied de page est de 39,16 px.

La révision `logistique-glossaires-photos-partagees-v050` réutilise 17 photos pour la même notion dans un contexte compatible. Les rapprochements incluent le terminal intermodal, le hub, le NPA, la rupture de stock, l’ordre de fabrication et la cadence. Les dix glossaires concernés gardent leurs définitions et une image distincte par entrée. Les 68 tests de génération et l’audit des chemins, des droits par diplôme et des doublons passent. [Correspondances entre modules](../../src/logistique/banks/glossaires-photos-partagees-v050.ts)

La révision `logistique-transport-combine-illustre-v051` complète le 610. Sept photos au format 4:3 expliquent la caisse mobile, la correspondance, la desserte locale, l’envoi accompagné, l’intermodal, le transport combiné et l’UTI. Les douze notions du glossaire ont leur propre photo en AFP et CFC. Le cours et le résumé utilisent les nouvelles scènes dans quatre tableaux placés auprès des notions correspondantes. [Registre des images](preparation/610-illustrations-v004.md)

Les douze PDF du 610 couvrent Complet, Résumé et Glossaire dans les deux diplômes, en A4 et en double A5. La réserve minimale avant le pied de page est de 39,16 px.

La révision `logistique-preparation-tournees-illustrees-v052` complète la préparation de commandes (611) en AFP et CFC et la planification des transports (612) en CFC. Les seize nouvelles photos figurent dans les glossaires, les cours complets et les résumés. Les tableaux distinguent notamment le prélèvement par lots ou par zones, les temps de préparation, la cadence, le taux d’erreur, le délai de service et la marge de temps. [Registre du 611](preparation/611-illustrations-v004.md) et [registre du 612](preparation/612-illustrations-v004.md).

Les 18 PDF des 611 et 612 couvrent Complet, Résumé et Glossaire en A4 et en double A5. La réserve minimale mesurée est de 39,16 px.

La révision `logistique-service-depots-illustres-v053` complète les glossaires, les cours complets et les résumés des 613 et 614 en AFP et CFC. Les 27 photos montrent la qualité de service, les coûts et la marge, les catégories de prestations postales, les remises au guichet, les automates, l’enlèvement et la levée. [Registre du 613](preparation/613-illustrations-v004.md) et [registre du 614](preparation/614-illustrations-v004.md).

Les 24 rendus d’impression des 613 et 614 et leurs 12 exports PDF de contrôle couvrent les deux diplômes et les deux formats. La réserve minimale mesurée est de 29,08 px.

La révision `logistique-tri-distribution-illustres-v054` complète les 615 et 616 en AFP et CFC. Les seize photos expliquent notamment le format de tri, les contenants collectifs, l’identification des supports, le contrôle de sortie, le routage, le tri séquentiel et le vidéocodage. Les 201 notions de glossaire des seize modules du thème 600 ont chacune une photo. [Registre du 615](preparation/615-illustrations-v004.md) et [registre du 616](preparation/616-illustrations-v004.md).

Les 24 rendus d’impression des 615 et 616 et leurs 12 exports PDF de contrôle couvrent les deux diplômes et les deux formats. La réserve minimale mesurée est de 39,16 px.

La révision `logistique-distribution-tableaux-illustres-v055` relie chacune des 14 listes du cours Distribution à un tableau photographique dans sa section. Huit scènes inédites et des réemplois illustrent les modes de prélèvement, les emballages, les contraintes mécaniques, les points de transfert et la chaîne de tri. Les résumés montrent les mêmes notions avec des tableaux adaptés à leurs sections. [Registre des photos complémentaires](preparation/600-tableaux-illustres-v055.md)

La révision `logistique-inventaire-illustre-v056` complète le module 701 en AFP et CFC. Neuf photos montrent les méthodes de comptage, le relevé au terminal, l’écart entre stock physique et stock théorique et le traitement du justificatif. Le glossaire comporte douze photos. [Registre du 701](preparation/701-illustrations-v004.md)

Les douze rendus d’impression et six exports PDF du 701 couvrent AFP et CFC en A4 et en double A5. La réserve minimale est de 54,33 px. Les 71 tests de génération passent. Les 76 nouvelles photos des révisions v052 à v056 ont été contrôlées en WebP natif de 1 448 × 1 086 px et leurs empreintes correspondent aux registres.

La révision `logistique-couts-personnel-illustres-v057` complète les modules 702 et 703 en CFC. Les 22 photos sont utilisées dans les glossaires et les deux versions du cours. Les tableaux comparent les coûts fixes et variables, les valeurs d’un équipement, le salaire et la rémunération, ainsi que les trois piliers. [Registre du 702](preparation/702-illustrations-v004.md) et [registre du 703](preparation/703-illustrations-v004.md).

Les 12 PDF des 702 et 703 couvrent Complet, Résumé et Glossaire en A4 et en double A5. La réserve minimale mesurée est de 39,16 px.

La révision `logistique-indicateurs-rentabilite-illustres-v058` ajoute 16 photos aux 704 et 705 en CFC. Le cours complet, le résumé et les glossaires les utilisent pour expliquer notamment la rotation, la couverture, le taux d’erreur, le résultat, le seuil d’équilibre et le taux de possession. Les 60 notions des modules 701 à 705 ont une photo. [Registre du 704](preparation/704-illustrations-v004.md) et [registre du 705](preparation/705-illustrations-v004.md).

La révision `logistique-inventaire-finances-tableaux-v059` ajoute six scènes et réutilise des photos auprès des listes du thème 700. Les tableaux montrent notamment les relevés de stock, les dépenses fixes et variables, l’entretien, les pertes et le point de commande. [Registre des tableaux](preparation/700-tableaux-illustres-v059.md)

Les 24 PDF de la version finale des 702 à 705 couvrent Complet, Résumé et Glossaire en CFC, en A4 et en double A5. La réserve minimale avant le pied de page est de 39,16 px. Les 44 nouvelles photos ont été vérifiées en WebP de 1 448 × 1 086 px, avec leurs empreintes.

La révision `logistique-identification-exemples-v061` complète le module 801 en AFP et CFC avec neuf exemples en WebP au format 4:3. Les six codes imprimés se décodent dans les images finales. Le cours, le résumé et le glossaire montrent notamment les repères QR et Data Matrix, les longueurs GTIN et l’identifiant d’application du SSCC. Les 12 PDF ont été vérifiés dans les deux formats, avec une réserve minimale de 90,58 px. [Registre du 801](preparation/801-illustrations-v005.md)

La révision `logistique-transport-outils-numeriques-illustres-v062` ajoute 25 scènes photographiques de travail. Elles couvrent le suivi d’un transport, les fonctions du logiciel d’exploitation, les outils numériques et les incidents du poste de contrôle. [802](preparation/802-illustrations-v005.md), [803](preparation/803-illustrations-v005.md), [804](preparation/804-illustrations-v005.md) et [809](preparation/809-illustrations-v005.md)

Les révisions `logistique-bureautique-exemples-v063` et `logistique-informatique-tableaux-v064` ajoutent 56 exemples de bureautique au glossaire et 16 exemples supplémentaires pour les tableaux de théorie. Les 119 notions du thème sont illustrées et les 47 listes du cours ont un tableau dans leur section. Les nouveaux visuels sont individuels, en WebP 4:3. Les exemples expliquent entre autres les styles, les références absolues, les diapositives et les droits de partage. [805](preparation/805-illustrations-v005.md), [806](preparation/806-illustrations-v005.md), [807](preparation/807-illustrations-v005.md), [808](preparation/808-illustrations-v005.md) et [tableaux du thème 800](preparation/800-tableaux-illustres-v064.md)

Les dimensions de 1 448 × 1 086 px et les empreintes des 106 nouveaux visuels ont été vérifiées. Chromium a contrôlé 90 rendus d’impression des cours complets, résumés et glossaires sur les diplômes concernés en A4 et en double A5, dont 51 exports PDF. La réserve minimale mesurée est de 39,16 px.

La révision `logistique-projets-illustres-v067` ajoute 21 scènes photographiques et sept exemples pédagogiques aux modules 901 et 902 en CFC. Les exemples montrent le chemin critique, le calcul d’un écart budgétaire et d’un écart de réception, la projection de stock, le coût par colis et le taux de ponctualité. Les 34 notions des deux glossaires sont illustrées. Les quatre tableaux textuels du cours sont accompagnés de visuels dans leur section. [Registre du 901](preparation/901-illustrations-v005.md) et [registre du 902](preparation/902-illustrations-v005.md)

Les 28 nouveaux fichiers WebP individuels mesurent 1 448 × 1 086 px. Leurs empreintes et leur présence dans la galerie ont été vérifiées. Les 73 tests de génération passent. Les 12 PDF des cours complets, résumés et glossaires passent en A4 et en double A5, avec une réserve minimale de 39,16 px.

Les neuf thèmes atteignent 1 170 notions illustrées sur 1 170. L’audit compte séparément les photos et les exemples pédagogiques de la publication active.

La commande `node scripts/prepare-logistique-glossaire.mjs --audit` donne le détail par module et vérifie les chemins, les doublons et les textes alternatifs. Le [registre éditorial des photos](preparation/glossaires-photos-v006.txt) associe chaque nouvelle photo à sa notion exacte.

Pour chaque prochain remplacement, générer une photo source consacrée à une seule notion, en paysage 4:3. Exporter le cadre entier en WebP de 1 280 × 960 px, vérifier la correspondance avec la définition et inscrire la photo dans le registre avant de retirer l’ancien fichier dédié.

L’affichage agrandi a été contrôlé dans Chromium sur les 286 combinaisons de module, diplôme et format A4 ou double A5. Les 24 fiches des six glossaires intégralement en photo ont aussi été exportées en PDF. Les tableaux conservent une réserve d’au moins 42,44 px en A4 et de 17,17 px en double A5 avant le pied de page.

Chromium a contrôlé les 286 combinaisons de module, diplôme et format avec le réglage de 16 px, puis 22 combinaisons à 24 px. Les contrôles vérifient une image chargée par ligne, l’ordre des notions et la répétition des en-têtes. À 16 px, la réserve minimale au pied était de 27,34 px en A4 et de 14,17 px en double A5. Le saut manuel après la deuxième notion du 306 a aussi été vérifié dans le générateur et dans les PDF des deux formats.

La révision `logistique-glossaires-illustres-v003` associe une photo ou un schéma en couleur à 171 définitions. Elle couvre les 80 modules CFC et les 63 modules AFP. La photo est encadrée à côté de la définition. Les schémas disposent de la largeur nécessaire pour lire leurs indications. Le 306 compare notamment les palettes EUR, CHEP et synthétiques et les formats de palettes. Les 403, 407, 409 et 410 illustrent les rayonnages, moyens de transport, engins et convoyeurs. Chromium a contrôlé les 286 combinaisons de module, diplôme et format, et les PDF des 306, 409 et 806. La réserve minimale était de 92,38 px en A4 et 56,61 px en double A5. [Associations entre termes et illustrations](../../src/logistique/banks/glossaires-illustres-v003.ts).

La révision `logistique-glossaires-supports-manutention-v002` ajoute 54 définitions aux glossaires CFC et AFP. Le 306 compte 30 termes sur les formats, les supports spéciaux et les échanges. Le 407 en compte 22 sur le déplacement, le levage et la capacité. Les 409 et 410 comptent respectivement 27 et 23 termes sur les engins, leurs organes et le convoyage. Les huit sorties A4 et PDF ont été vérifiées. La réserve minimale mesurée était de 101,52 px. [Définitions ajoutées](../../src/logistique/banks/supports-glossaires-v002.ts).

## Enrichissement des exercices

### QCM à choix illustrés

La révision `logistique-qcm-photos-v047` ajoute cinq questions aux deux diplômes. Les élèves repèrent le pictogramme de corrosion, le détecteur de fumée, le stockage en épis, la pesée d’un colis et son contrôle de sûreté. Le générateur propose trois images et mélange leur ordre. Le corrigé coche une seule réponse. Le mode Libre permet de remplacer les images, de corriger leur description et de choisir la bonne photo. Les fiches enregistrées conservent l’ordre des images et le corrigé. Les questions existent en Normal et FALC. [Questions et supports](../../src/logistique/banks/qcm-photos-v047.ts)

Les 16 exports PDF passent en A4 et en double A5. La recette vérifie les exercices CFC et les évaluations AFP, ainsi que la mise à jour du corrigé en mode Libre. Les 67 tests de génération passent.

### Fondations — 100 à 110

La révision `logistique-exercices-fondations-v003` ajoute 154 exercices corrigés, dont 55 calculs, 55 vérifications et 44 situations. Le CFC peut tirer les 154 unités. L’AFP en partage 132. Les énoncés prennent en compte les situations du cours, dont le transbordement, les propriétés des marchandises, la remise des déchets et les données de stock. [Banque Fondations](../../src/logistique/banks/fondations-exercices-v003.ts).

| Module | Calculs CFC / AFP | Vérifications CFC / AFP | Situations CFC / AFP |
|---|---:|---:|---:|
| 100 | 10 / 8 | 11 / 11 | 8 / 7 |
| 101 | 9 / 7 | 12 / 12 | 8 / 7 |
| 102 | 9 / 7 | 12 / 12 | 10 / 8 |
| 103 | 12 / 7 | 11 / 11 | 8 / 7 |
| 104 | 10 / 8 | 11 / 11 | 9 / 7 |
| 105 | 9 / 6 | 9 / 7 | 6 / 5 |
| 106 | 10 / 7 | 10 / 10 | 8 / 6 |
| 107 | 10 / 7 | 10 / 10 | 8 / 6 |
| 108 | 10 / 8 | 10 / 10 | 8 / 6 |
| 109 | 10 / 8 | 11 / 11 | 8 / 7 |
| 110 | 11 / 8 | 11 / 10 | 9 / 7 |

Les 66 parcours A4 et PDF ont été vérifiés sur la banque complète de chaque type dans les deux diplômes. Le corrigé accompagne la fiche élève et les questions restent numérotées en continu. La réserve minimale au pied était de 38,73 px. La révision antérieure reste accessible aux recettes déjà enregistrées.

### Service client — 201 à 209

La révision `logistique-exercices-service-client-v003` ajoute 126 exercices corrigés. Elle comprend 45 calculs, 45 vérifications et 36 mises en situation. L’AFP dispose de 108 de ces nouvelles unités. [Banque Service client](../../src/logistique/banks/service-client-exercices-v003.ts).

| Module | Calculs CFC / AFP | Vérifications CFC / AFP | Situations CFC / AFP |
|---|---:|---:|---:|
| 201 | 10 / 7 | 11 / 11 | 9 / 7 |
| 202 | 10 / 8 | 11 / 11 | 9 / 7 |
| 203 | 12 / 9 | 12 / 11 | 9 / 7 |
| 204 | 12 / 8 | 12 / 11 | 9 / 7 |
| 205 | 12 / 8 | 12 / 11 | 9 / 7 |
| 206 | 12 / 9 | 12 / 11 | 9 / 7 |
| 207 | 12 / 9 | 11 / 10 | 9 / 7 |
| 208 | 12 / 9 | 12 / 11 | 9 / 7 |
| 209 | 12 / 9 | 12 / 11 | 9 / 7 |

Les 54 parcours A4 et PDF couvrent la capacité complète des trois types, avec corrigé et numérotation continue. La réserve minimale mesurée au pied était de 58,80 px.

### Relecture des mathématiques — thèmes 100 et 200

Les 100 problèmes ajoutés lors de l’enrichissement des deux thèmes ont été relus avec la théorie, l’énoncé, les unités et le calcul. Chaque problème est rattaché à un titre du cours. La révision `logistique-maths-fondations-service-v004` reformule ou remplace 35 problèmes. Les exercices de calendrier et de quantités du 101 renvoient aux routes commerciales et au ravitaillement. Le 201 distingue chiffre d’affaires et encaissement, le 202 applique les contrôles d’hygiène et le 205 calcule un passage à l’action dans le modèle AIDA. [Références et retouches par problème](../../src/logistique/banks/relecture-maths-v004.ts).

Les 40 parcours A4 et PDF de mathématiques ont été vérifiés sur la banque complète, dans les deux diplômes. La réserve minimale mesurée était de 39,95 px. Les recettes vers les révisions précédentes restent résolubles.

### Approvisionnement — 301 à 312

La révision `logistique-exercices-approvisionnement-v004` ajoute 180 exercices corrigés, dont 72 calculs, 60 vérifications et 48 mises en situation. L’AFP partage 156 de ces unités, dont 60 calculs. Chaque nouveau problème de mathématiques est lié à une section du cours. Les calculs portent notamment sur le coût complet et le besoin net, les écarts de réception, les formats de palettes, la tare, les tolérances, la formule d’Andler et le cycle de stock. [Banque Approvisionnement](../../src/logistique/banks/approvisionnement-exercices-v004.ts).

| Module | Calculs CFC / AFP | Vérifications CFC / AFP | Situations CFC / AFP |
|---|---:|---:|---:|
| 301 | 12 / 9 | 11 / 11 | 8 / 6 |
| 302 | 12 / 9 | 11 / 11 | 8 / 6 |
| 303 | 12 / 9 | 11 / 11 | 8 / 7 |
| 304 | 12 / 9 | 11 / 11 | 8 / 6 |
| 305 | 12 / 9 | 11 / 11 | 8 / 6 |
| 306 | 12 / 9 | 11 / 11 | 8 / 7 |
| 307 | 12 / 9 | 11 / 11 | 8 / 6 |
| 308 | 11 / 9 | 12 / 12 | 10 / 7 |
| 309 | 12 / 9 | 11 / 11 | 8 / 6 |
| 310 | 12 / 9 | 11 / 11 | 8 / 7 |
| 311 | 12 / 9 | 11 / 11 | 8 / 6 |
| 312 | 12 / 9 | 11 / 11 | 8 / 7 |

Les 72 parcours A4 et PDF couvrent les banques complètes de calculs, de vérifications et de situations en CFC et AFP, avec leurs corrigés et une numérotation continue. La réserve minimale au pied est de 39,95 px. Les tests de génération vérifient l’existence de chaque section citée et la conservation des tirages enregistrés.

### Banques aux cibles du cahier des charges

| Thème | Unités ajoutées | Couverture et contrôle |
|---|---:|---|
| 400 — Stockage | 880 | Les dix modules atteignent les trois cibles en CFC et AFP. Les calculs sont ancrés dans les chapitres sur la réserve, les formes de stockage, la capacité, la rotation et la manutention. Les 60 parcours A4 et PDF utilisent la capacité proposée par le sélecteur existant, avec une réserve minimale de 33,36 px. [Dossiers de stockage](preparation/dossiers-400-v005.txt). |
| 500 — Production | 522 | Les six modules CFC atteignent les trois cibles. Les calculs portent sur les nomenclatures, les stocks intermédiaires, les cadences, le Kanban, la PCP et les mesures qualité. 18 parcours A4 et PDF vérifiés, avec une réserve minimale de 41,95 px. [Dossiers de production](preparation/dossiers-500-v005.txt). |
| 600 — Distribution | 1 401 | Les 16 modules CFC et 14 modules AFP atteignent les trois cibles. Les calculs couvrent notamment emballages, délais, résistance à la traction, RPLP d’exercice et flux de tri. 90 parcours A4 et PDF vérifiés, avec une réserve minimale de 39,95 px. [Dossiers de distribution](preparation/dossiers-600-v005.txt). |
| 700 — Inventaire et finances | 429 | Les cinq modules CFC et le 701 AFP atteignent les trois cibles. Les problèmes appliquent la valorisation, les coûts du personnel et du stockage, l’amortissement et les KPI. 18 parcours A4 et PDF vérifiés, avec une réserve minimale de 60,80 px. [Dossiers de finance](preparation/dossiers-700-v005.txt). |
| 800 — Informatique | 781 | Les neuf modules CFC et six modules AFP atteignent les trois cibles. Les calculs couvrent notamment les clés GTIN, les relevés de transport, les formats numériques, les références Excel et les proportions des supports. 45 parcours A4 et PDF vérifiés, avec une réserve minimale de 41,95 px. [Dossiers](preparation/dossiers-800-v005.txt). |
| 900 — Projets | 163 | Les deux modules CFC atteignent les trois cibles. Les calculs mettent en pratique la faisabilité, la planification, le budget et le suivi du service. 6 parcours A4 et PDF vérifiés, avec une réserve minimale de 41,95 px. [Dossiers](preparation/dossiers-900-v005.txt). |
| 100 — Fondations | 831 | Les onze modules atteignent les trois cibles dans les deux diplômes. Les calculs appliquent notamment les flux, le suivi du stock, les propriétés des marchandises, le réemploi et les mesures environnementales. 66 parcours A4 et PDF vérifiés, avec une réserve minimale de 35,08 px. [Dossiers](preparation/dossiers-100-v005.txt). |
| 200 — Service client | 663 | Les neuf modules atteignent les trois cibles en CFC et AFP. Les calculs traitent notamment les encaissements, les contrôles d’hygiène, le marché, AIDA, le coût d’une offre et le suivi des demandes. 54 parcours A4 et PDF vérifiés, avec une réserve minimale de 39,95 px. [Dossiers](preparation/dossiers-200-v005.txt). |
| 300 — Approvisionnement | 882 | Les douze modules atteignent les trois cibles dans les deux diplômes. Les calculs approfondissent les achats, la réception, les palettes, les mesures, la qualité, la formule d’Andler et le cycle de stock. 72 parcours A4 et PDF vérifiés, avec une réserve minimale de 39,95 px. [Dossiers](preparation/dossiers-300-v005.txt). |

Les neuf lots ont ajouté 6 552 exercices corrigés. Les 448 dossiers décrivent les données de métier et les sections du cours qui les expliquent. Les problèmes portent sur des méthodes distinctes, dont le calcul direct, la comparaison, le calcul inverse et l’interprétation. Les cas accompagnent le travail de préparation, le traitement des écarts et le contrôle après changement. Les 429 parcours A4 et PDF couvrent les trois activités des 80 modules CFC et 63 modules AFP aux quantités proposées par le générateur. La réserve minimale mesurée est de 33,36 px.

### Vérification des acquis, mises en situation et calculs

La révision `logistique-exercices-acquis-v008` ajoute 286 exercices corrigés aux banques actives des neuf thèmes. Chaque module reçoit de nouvelles vérifications des acquis, mises en situation et questions de calcul. Les 63 modules AFP partagent 235 de ces exercices. Les questions partent de sections précises du cours. La relecture a comparé les nouveaux énoncés à la banque active et remplacé les formulations qui portaient sur un acquis déjà contrôlé de la même manière. Le 306 ajoute le choix des supports à fûts, à claire-voie et à réservoir. Le 403 distingue les accès et la rotation du drive-through et du push-back et applique le calcul à un magasin grande hauteur. [Banque des acquis](../../src/logistique/banks/acquis-v008.json).

| Thème | Vérifications | Situations | Calculs |
|---|---:|---:|---:|
| 100 | 22 | 22 | 11 |
| 200 | 18 | 18 | 9 |
| 300 | 14 | 13 | 12 |
| 400 | 12 | 11 | 10 |
| 500 | 6 | 6 | 6 |
| 600 | 16 | 16 | 16 |
| 700 | 5 | 5 | 5 |
| 800 | 9 | 9 | 9 |
| 900 | 2 | 2 | 2 |

Le nombre maximal proposé dans le générateur correspond à la capacité du module ou de la sélection, du diplôme, de la présentation et de la révision de banque. Le tirage du maximum utilise chaque identifiant une fois et la numérotation se poursuit sur les pages suivantes. Les recettes enregistrées gardent leur révision et leur tirage.

Les 429 parcours à capacité complète ont été contrôlés dans Chromium en A4, en fiche élève et en corrigé. La réserve minimale au pied était de 23,11 px pour la fiche élève et de 29,11 px pour le corrigé. Les six tirages au maximum du 105 ont aussi été vérifiés dans le générateur et en PDF, dans les deux diplômes.

## Reprise opérationnelle

Le titre automatique distingue « Théorie » et « Théorie résumée » pour chaque module dans les deux diplômes. Le champ Titre de la fiche affiche la valeur automatique en exemple. Une saisie personnalisée est enregistrée par le mécanisme commun. Effacer le champ rétablit le calcul automatique. Les 32 tests de génération passent.

La pagination des activités réserve davantage de place aux lignes du corrigé et aux retours à la ligne aux tailles élevées. En double A5, le texte des activités utilise une échelle limitée à 18 px pour garder la grille, la réponse et le pied de page lisibles. Chromium a vérifié 324 configurations aux réglages 16, 20 et 24 px sur onze modules, en A4 et en double A5, dans les deux vues. La réserve minimale mesurée est de 25,03 px et les questions restent numérotées en continu.

En Évaluation, le sélecteur Sous-thème permet de composer une activité de calcul, de vérification ou de mise en situation avec des modules de plusieurs thèmes. Le tirage utilise une quantité totale ou les quotas de chaque module. Une pénurie dans un module ne reporte pas son quota sur un autre. Le passage en Exercice rétablit le module principal et le retour en Évaluation rappelle la sélection. Les recettes enregistrent les codes, les quantités et la révision. Les questions conservent l’identifiant et le module de leur unité source.

Dans Libre, la banque utilise le type de l’activité, le diplôme et la révision de la fiche. Le formateur peut rechercher des énoncés dans un module, consulter leur corrigé, puis ajouter des questions cochées ou tirer un lot. Les ajouts écartent les questions déjà présentes dans la fiche. Le renouvellement du tirage conserve les ajouts et leurs retouches. L’édition des problèmes permet de reprendre séparément l’énoncé, le calcul du corrigé et la réponse.

Dans le panneau Libre, le formateur peut rédiger un problème de calcul, une question ouverte ou un QCM à réponse unique dans un module éligible. La création fonctionne aussi quand la banque filtrée est vide. L’énoncé et le corrigé ont des champs indépendants qui acceptent les retours à la ligne. Les problèmes gardent la grille et le trait de réponse pendant la rédaction. La question locale porte son propre identifiant et son code de module.

Chaque carte permet de monter, descendre, dupliquer, supprimer ou verrouiller la question. Une question de banque peut être restaurée depuis la révision de la fiche. Les changements de l’énoncé et des données signalent le corrigé à vérifier. Les 33 tests de génération passent et Chromium a contrôlé la création sans banque, la duplication, le réordre, la suppression, la sauvegarde et la réouverture en CFC et AFP.

La révision `logistique-textes-a-trous-v006` publie 15 exercices de vérification répartis entre les 101, 105, 306, 308 et 409 dans les deux diplômes. Le choix Avec liste ou Sans liste garde le même énoncé, les mêmes blancs et le même corrigé. Le matériel est rattaché aux sections correspondantes du cours. Chromium a vérifié les 20 parcours A4 et les quatre PDF du 306. La réserve minimale était de 102,44 px. En mode Libre, on peut modifier l’énoncé, les réponses dans l’ordre des blancs, les mots supplémentaires et l’affichage de la liste. L’aperçu conserve le dernier texte valide pendant la saisie. La recette Chromium a vérifié la sauvegarde, la réouverture et les réponses dans le PDF corrigé. [Exercices pilotes](../../src/logistique/banks/textes-a-trous-v006.ts).

La révision `logistique-tableaux-v007` ajoute 12 exercices pour les deux diplômes. En vérification des connaissances, le 306 fait compléter les formats, les supports et leurs accessoires. En mathématiques, le 308 fait calculer des écarts de réception, des masses et des quantités à partir de tableaux. Le 406 applique FIFO et LIFO aux dates d’entrée et de sortie, notamment au changement de mois ou d’année. Chaque exercice est rattaché à une section du cours. Les cases sont vides sur la fiche élève et remplies dans le corrigé. Le mode Libre permet de modifier les en-têtes, les données et les réponses. Les exercices sont accessibles avec le réglage Présentation des questions. [Exercices sur tableaux](../../src/logistique/banks/tableaux-v007.ts).

Chromium a contrôlé les 72 combinaisons de module, diplôme, format, vue et taille de texte (16, 18 et 24 px), ainsi que 24 PDF. La réserve minimale était de 40,42 px en A4 et de 31,28 px en double A5. En double A5, les activités sur tableaux utilisent au plus l’échelle du réglage 18 px. Dans les activités de calcul, la grille et la zone de réponse sont côte à côte sous le tableau.

La révision `logistique-reponses-v009` publie 31 exercices supplémentaires en CFC, dont 26 en AFP. La vérification propose des QCM à quatre choix, des lignes simples et des lignes numérotées selon la capacité du module. Des tableaux de comparaison, de classement et d’ordre sont disponibles en vérification et en mise en situation selon le module. L’éditeur Libre peut ajouter, retirer et déplacer les lignes et colonnes et transformer une cellule en réponse attendue. Chromium a contrôlé les six présentations dans les deux diplômes, en A4 et double A5, sur 48 PDF élève et corrigé. La réserve minimale est de 39,36 px. [Banque et annexes](../../src/logistique/banks/reponses-v009.ts).

La révision `logistique-choix-v011` ajoute 18 questions CFC sur neuf modules, dont 14 en AFP. Le réglage Présentation des questions propose QCM à réponses multiples et Vrai ou faux. Les QCM conservent leur ensemble de réponses correctes après le mélange des propositions. Les vrai/faux prévoient des lignes de rédaction quand la consigne demande une justification. Le corrigé coche les réponses et affiche la justification attendue. Libre permet de créer ces formats, de modifier leurs réponses et de restaurer les questions de la banque. Le contrôle d’impression couvre 384 configurations en A4 et double A5 aux réglages 16, 20 et 24 px, avec 48 PDF. La réserve minimale est de 56,38 px. [Questions et sections de cours](../../src/logistique/banks/choix-v011.ts).

La révision `logistique-documents-v012` active la lecture d’un document professionnel et le repérage d’erreurs sur quatre cas communs aux deux diplômes. Les modules 303 et 601 utilisent un relevé de réception et une liste de préparation. Les modules 406 et 701 font corriger un ordre FIFO et un relevé d’inventaire. Chaque cas contient trois sous-questions, chacune avec son corrigé. Libre permet de modifier le document et d’ajuster le cas entre trois et huit sous-questions. Quand une suite est nécessaire, elle reprend le document et poursuit le lettrage. La recette garde un seul cas dans les données de la fiche. Les 96 PDF de contrôle couvrent les quatre cas, les deux diplômes, les deux vues, les deux formats et les réglages de 16, 20 et 24 px. La réserve minimale est de 26,89 px en A4 et de 30,16 px en double A5. [Documents et corrigés](../../src/logistique/banks/documents-v012.ts).

La révision `logistique-associations-v013` publie huit associations textuelles communes au CFC et à l’AFP, dans les modules 103, 206, 306, 308, 406, 601, 701 et 803. Le tirage mélange les définitions. Le corrigé montre les lettres et les traits entre les bonnes paires. Libre permet de créer une association et de modifier, ajouter ou retirer des paires. Les associations longues passent en deux groupes en double A5, avec numérotation continue. Chromium a contrôlé les correspondances et la pagination sur 192 configurations, dont 48 imprimées en PDF. Les huit exercices publiés tiennent chacun sur une feuille, avec une réserve minimale de 59,38 px. [Associations et sections du cours](../../src/logistique/banks/associations-v013.ts).

La révision `logistique-associations-photos-v031` ajoute huit exercices communs au CFC et à l’AFP dans les modules 306, 403, 404, 409 et 603, avec les formats F13, F14 et F18. Les élèves relient une photo à un terme ou une définition, ou inscrivent la lettre de sa catégorie. Le tirage mélange les photos et les propositions, avec des liens stables dans le corrigé. Libre édite les photos, les descriptions alternatives, les propositions et les correspondances. En double A5, les photos individuelles occupent une rangée et les propositions disposent de la largeur de la fiche. La recette vérifie le changement Normal/FALC, la modification dans Libre et la réouverture. Elle couvre 128 configurations et 64 PDF avec une réserve minimale de 50,19 px. [Banque d’exercices visuels](../../src/logistique/banks/associations-photos-v031.ts).

La révision `logistique-exercices-sgh-v039` ajoute trois activités de vérification au 105 en CFC et AFP. La première demande le nom de trois pictogrammes, la deuxième la signification de trois autres et la troisième classe les trois derniers entre dangers pour la santé et pour le milieu aquatique. Chaque activité a ses formulations Normal et FALC et réutilise les images normalisées du cours. Les 48 configurations incluent 24 PDF élève et corrigé en A4 et en double A5, avec une réserve minimale de 48,45 px. [Exercices SGH](../../src/logistique/banks/pictogrammes-sgh-exercices-v039.ts).

La révision `logistique-complementaires-v015` active quatre frises et quatre décisions argumentées, dont six exercices communs aux deux diplômes. Les frises portent sur les transports et l’informatique du 101, la préparation d’un inventaire du 701 et la planification d’un projet du 901. Les décisions lient le choix du fournisseur du 207, les formes de stockage du 403, la préparation du 601 et la faisabilité du 901 à des contraintes chiffrées ou matérielles. Libre édite les repères, les réponses et les supports. Les suites imprimées répètent le document et regroupent les sous-questions quand la place le permet. Chromium a contrôlé 144 configurations aux réglages 16, 20 et 24 px, dont 48 PDF. La réserve minimale est de 32,30 px. [Frises et cas argumentés](../../src/logistique/banks/complementaires-v015.ts).

La révision `logistique-cas-mixtes-v016` ajoute quatre mises en situation CFC et AFP où un document commun alimente un QCM, un calcul et une rédaction. Les cas portent sur la pesée (308), le FIFO (406), le conditionnement (601) et le contrôle d’inventaire (701). Libre édite le document, les énoncés, les choix, les calculs, les réponses et les points des sous-questions. Le total suit leurs points et s’imprime en mode Évaluation. La pagination poursuit le lettrage et répète le document sur la suite. En double A5, les cas utilisent au plus l’échelle du réglage 16 px et une grille de calcul raccourcie. Le contrôle couvre 96 configurations, dont 48 PDF, avec une réserve minimale de 32,84 px. [Cas mixtes et corrigés](../../src/logistique/banks/cas-mixtes-v016.ts).

La révision `logistique-processus-v017` ajoute six processus à compléter en CFC et AFP. Les étapes numérotées et reliées par des flèches couvrent le recyclage (106), l’accès aux données (109), la comparaison des offres (207), la réception planifiée (303), le constat de dommage (307) et le Pick-and-Pack (601). Les actions attendues restent vides sur la fiche élève. Libre permet d’éditer, déplacer, ajouter ou retirer les étapes. Les suites poursuivent la numérotation. Les six exemples tiennent sur une feuille, avec un réglage plafonné à 16 px en double A5. Le contrôle couvre 144 configurations et 48 PDF. La réserve minimale est de 38,44 px. [Processus et corrigés](../../src/logistique/banks/processus-v017.ts).

La révision `logistique-graphiques-v018` ajoute deux lectures de graphique sur la préparation de commandes (601) et l’avancement d’un inventaire (701), ainsi que deux constructions de graphique sur le tri des déchets (107) et le suivi des lots FIFO (406). Les quatre exercices sont communs au CFC et à l’AFP. En lecture, la fiche élève présente les barres à interpréter. En construction, elle fournit les valeurs et les axes gradués à compléter, et le corrigé trace les barres. Libre édite les catégories et leurs valeurs. En double A5, le format utilise au plus le réglage 16 px et groupe les sous-questions selon la place disponible. Les 96 configurations contrôlées incluent 48 PDF élève et corrigé. La réserve minimale est de 31,16 px. [Graphiques et corrigés](../../src/logistique/banks/graphiques-v018.ts).

La révision `logistique-applications-v019` ajoute huit exercices sur les séries 300 à 600. Les processus portent sur la confirmation d’une commande (302), la protection d’un stock après une fuite (404) et le système Two-Bin (504). Les décisions portent sur le contrôle intégral d’un lot (309), le choix d’un réseau de stockage (402) et le calage d’une pièce fragile (602). Les cas mixtes relient le calcul à l’alimentation d’un poste (502) et au départ d’envois postaux (605). Les modules 502 et 504 relèvent du CFC. Les six autres exercices sont communs aux deux diplômes. Chaque exercice renvoie à sa section de théorie et conserve l’ordre de ses questions. Les 168 configurations contrôlées incluent 56 PDF élève et corrigé. La réserve minimale est de 32,84 px. [Applications et corrigés](../../src/logistique/banks/applications-v019.ts).

La révision `logistique-questions-photo-v023` ajoute sept exercices d’identification et de description sur photo. Les élèves s’appuient sur des scènes des modules 405, 406, 408, 503, 504 et 602. Les cinq exercices des modules communs sont disponibles en AFP et CFC. Libre permet d’ajuster le cadre, la légende et le nombre de lignes. Le support reste visible pour les élèves et pour le corrigé. Les 144 configurations incluent 48 PDF en A4 et double A5. La réserve minimale est de 60,31 px. [Questions et corrigés](../../src/logistique/banks/questions-photo-v023.ts).

Dans Évaluation, le pilote Histoire suivie associe la réception, le stock disponible et la préparation sur les modules 303, 312 et 601. Une modification des quantités recalcule les questions et les corrigés concernés. Les passages et questions protégés bloquent les modifications incompatibles. Une variante conserve les données cohérentes. Libre permet d’ajuster les points, le niveau de Bloom, la difficulté, l’objectif, la durée et les critères. Le total et la durée indicative apparaissent dans les paramètres. Le corrigé affiche les critères. La recette enregistre le tirage et permet de reprendre les mêmes questions, avec ou sans les passages de liaison. Les introductions longues se poursuivent sur des pages de contexte. Le double A5 de ce pilote plafonne l’échelle au réglage 16 px pour conserver de la place aux calculs et au corrigé. Le contrôle a produit 48 PDF élève et corrigé pour les deux diplômes, dont les variantes avec introduction longue. La réserve minimale est de 35,30 px. [Trame de réception](../../src/logistique/evaluation.ts).

La trame De l’inventaire à la préparation enchaîne l’écart d’inventaire du 701, la répartition du prélèvement selon FIFO du 406 et le suivi de commande du 601. Le stock théorique, la quantité comptée, le lot le plus ancien et la demande sont éditables. Une modification du lot le plus ancien recalcule le FIFO. Une modification du stock réel recalcule aussi l’inventaire et le bilan de commande. Les modules retenus suivent l’ordre du récit et produisent une question chacun. Les recettes historiques de réception conservent leurs calculs et leurs identifiants. La nouvelle trame a été contrôlée sur 24 PDF A4 et double A5 dans les deux diplômes, avec une réserve minimale de 35,30 px. [Trame d’inventaire](../../src/logistique/inventory-story.ts).

La trame De l’emballage à l’expédition (`evaluation-expedition-v036`) enchaîne les cartons nécessaires et préparés (602), les bandes de cerclage (603), puis l’affranchissement et les pièces qui restent à livrer (605). Les quantités et la capacité des cartons se règlent dans les paramètres existants. Le tarif et la quantité de bandes par carton sont des données de l’exercice. Les calculs tiennent compte d’un dernier carton partiel et d’un stock de cartons utilisables nul. Les changements respectent les protections et le tirage est enregistré avec la fiche. Les 72 configurations de contrôle comprennent 24 PDF élève et corrigé avec une réserve minimale de 41,89 px. [Trame d’expédition](../../src/logistique/dispatch-story.ts).

Le bilan d’une activité répartit les points modifiables à la demande pour atteindre le total visé. La répartition conserve les points verrouillés, prévoit au moins un demi-point par question modifiable et indique si la cible est impossible. L’estimation additionne les durées par question, une lecture commune et une marge de relecture. Les deux durées communes sont réglables et l’écart avec la durée visée s’affiche en direct. La recette conserve les points, les verrouillages et les durées saisies. [Calcul du barème et des durées](../../src/logistique/evaluation.ts).

Le bilan indique aussi les modules couverts, les objectifs renseignés et les sous-thèmes sélectionnés sans question dans le tirage en cours. Les répartitions affichent le nombre de questions et les points par format, difficulté et niveau de Bloom. Un cas mixte contribue une fois avec le total de ses sous-questions. Les métadonnées manquantes restent visibles pour le formateur. [Bilan d’activité](../../src/components/generator/LogistiqueEvaluationFields.tsx).

Dans Fiches enregistrées, Ouvrir restitue le tirage d’origine et Nouveau tirage prépare une nouvelle fiche à partir de la configuration de l’évaluation. Les questions indépendantes sont renouvelées par module et présentation, dans la révision de banque enregistrée, en conservant le nombre de questions, les points, les questions locales et les verrous. Le tirage conserve aussi les questions pour lesquelles aucun remplacement ne respecte les contraintes éditoriales et le signale. Pour une histoire suivie, les quantités sont recalculées selon les protections des passages et des questions. L’enregistrement du nouveau tirage crée une entrée de bibliothèque distincte. [Réutilisation des évaluations](../../src/logistique/model.ts).

Le dispositif commun de brouillons conserve aussi les changements de paramètres d’une évaluation logistique avec le panneau Libre fermé. Les réglages et les recalculs sont associés au compte et à la fiche. Le rechargement de la session de travail récupère le brouillon. Une nouvelle ouverture depuis la bibliothèque présente d’abord la fiche enregistrée et permet de reprendre ou d’abandonner le brouillon. Chromium a vérifié ce parcours avec une quantité de réception modifiée et son corrigé en CFC et AFP. [Récupération locale](../../src/components/generator/libre/useLibreDraft.ts).

Dans Libre, le choix d’une autre question indépendante utilise le diplôme, le module, la présentation et la révision de banque de la fiche. La liste signale les énoncés déjà utilisés. Le remplacement garde la position, la consigne de l’activité, le barème et la durée manuelle. En Évaluation, le choix manuel reste en place lors du tirage global jusqu’à l’action **Remettre au tirage**. Le verrouillage explicite protège aussi des remplacements. Les cas à sous-questions pondérées proposent des remplacements dont le barème total concorde. En histoire suivie, les exercices restent liés aux données de la trame. [Choix compatibles](../../src/logistique/libre.ts)

La carte Libre d’une question ou d’une sous-question permet d’importer des images JPG, PNG ou WebP et de les associer aux photos de la bibliothèque du module. Chaque question accepte jusqu’à quatre images. La fiche enregistre leur ordre, leur taille, leur placement, leur description, leur légende et leur visibilité. Le choix **Corrigé seulement** réserve l’image à cette version. Les fichiers importés sont redimensionnés en WebP et conservés dans la recette privée de la fiche. Le mécanisme commun de sauvegarde applique sa limite de taille. [Édition des images](../../src/components/generator/LogistiqueImageFields.tsx)

La publication des modules est terminée pour les deux diplômes. La publication `logistique-901-v001` a clôturé le premier passage sur le catalogue. La révision `logistique-illustrations-fico-ict-projets-v003` rassemble les cours et les résumés du deuxième passage illustré. Chaque recette conserve sa révision de banque.

| Diplôme | Modules | Types actifs | Problèmes de calcul | Questions de vérification | Situations |
|---|---:|---:|---:|---:|---:|
| CFC | 80 | 480 | 2617 | 4215 | 1787 |
| AFP | 63 | 378 | 1961 | 3326 | 1369 |

Les effectifs sont dédupliqués par identifiant dans chaque diplôme. La banque compte 8 619 unités d’exercice distinctes. Chaque module dépasse la cible du §5.1 dans son diplôme, avec au moins 31 calculs, 51 vérifications et 21 mises en situation. Les formats structurés et la conception avancée des évaluations figurent dans les lots L1c à L1f.

Pour un enrichissement ultérieur, partir des archives et du dossier éditorial du module, vérifier les droits par diplôme, les corrigés, la composition A4 et la continuité des recettes. Enregistrer chaque nouvelle révision et ses résultats dans ce suivi. [Archives par thème](sources-epcas/).

## Reformulation en français clair

La révision `logistique-formulations-v025` révise les formulations du stock, du planning, du coût unitaire et d’autres calculs fréquents, ainsi que des consignes de vérification et de mise en situation. Elle adapte aussi les questions sur photo et les sous-questions de quatre cas mixtes. Les deux formulations gardent les chiffres, les conditions, les documents, les réponses et les points. Les dossiers utilisent des modèles de phrase relus appliqués aux formulations reconnues. [Formulations et cas](../../src/logistique/banks/formulations-v025.ts).

Le CFC affiche le choix Normal ou FALC dans les paramètres des activités qui proposent une reformulation. L’AFP utilise par défaut la formulation FALC disponible. Le changement de formulation garde le tirage et préserve les énoncés saisis manuellement dans Libre. Les fiches de mise en situation avec des énoncés ouverts reformulés utilisent une échelle maximale correspondant au réglage 16 px en double A5 pour garder la place du corrigé. Chromium a vérifié le changement en CFC, la réouverture après sauvegarde, la reprise d’une question modifiée et l’affichage FALC automatique en AFP. Les 256 configurations contrôlées incluent 48 PDF, avec une réserve minimale de 25,03 px.

| Diplôme | Modules concernés | Problèmes de calcul reformulés | Vérifications reformulées | Situations reformulées | Total |
|---|---:|---:|---:|---:|---:|
| CFC | 80 | 600 | 2 547 | 1 239 | 4 386 |
| AFP | 63 | 475 | 1 974 | 956 | 3 405 |

La révision `logistique-calculs-formulations-v026` ajoute 793 reformulations de problèmes en CFC, dont 622 accessibles à l’AFP. Elle clarifie les contrôles et leurs taux d’écart, les durées et les marges de transport, les cadences, les coûts, les volumes et le taux d’occupation. Par exemple, « 124 contrôles contrôlés et 13 écarts » devient « Le relevé porte sur 124 contrôles. Il indique 13 écarts. » Les calculs FALC longs utilisent la mise en page compacte en double A5 lorsque l’estimation de la hauteur l’exige. La recette des modules 402, 408, 409, 602 et 604 a couvert 144 configurations et 40 PDF, avec une réserve minimale de 25,03 px. [Formulations des calculs](../../src/logistique/banks/calculs-formulations-v026.ts).

| Diplôme | Modules concernés | Problèmes de calcul reformulés | Vérifications reformulées | Situations reformulées | Total cumulé |
|---|---:|---:|---:|---:|---:|
| CFC | 80 | 1 393 | 2 547 | 1 239 | 5 179 |
| AFP | 63 | 1 097 | 1 974 | 956 | 4 027 |

La révision `logistique-verification-formulations-v027` termine la double formulation des questions de vérification des dossiers `v005`. Le lot reformule les 717 questions de définition et 148 applications, par exemple la lecture de la référence `$E$1` dans Excel ou la comparaison de deux taux en points de pourcentage. Les termes techniques et les réponses attendues sont conservés. Chromium a contrôlé 112 configurations des modules 401, 408, 506 et 602, dont 32 PDF, avec une réserve minimale de 71,63 px. [Formulations des vérifications](../../src/logistique/banks/verification-formulations-v027.ts).

| Diplôme | Modules concernés | Problèmes de calcul reformulés | Vérifications reformulées | Situations reformulées | Total cumulé |
|---|---:|---:|---:|---:|---:|
| CFC | 80 | 1 393 | 3 412 | 1 239 | 6 044 |
| AFP | 63 | 1 097 | 2 650 | 956 | 4 703 |

La révision `logistique-fondations-formulations-v028` termine la double formulation des modules 100 et 101. Elle reprend individuellement 79 énoncés, dont 73 accessibles en AFP. Les problèmes de la route de la soie, de la route de l’ambre, de Gizeh et du suivi numérique gardent les données et le contexte du cours. Les textes à trous conservent les mêmes mots attendus et les frises les mêmes repères. La recette couvre 256 configurations et 64 PDF en A4 et en double A5, avec une réserve minimale de 25,03 px. Un espace supplémentaire est prévu en A4 pour les corrigés des calculs FALC sur plusieurs lignes. [Formulations des modules 100 et 101](../../src/logistique/banks/fondations-formulations-v028.ts).

| Diplôme | Modules concernés | Problèmes de calcul reformulés | Vérifications reformulées | Situations reformulées | Total cumulé |
|---|---:|---:|---:|---:|---:|
| CFC | 80 | 1 420 | 3 444 | 1 259 | 6 123 |
| AFP | 63 | 1 120 | 2 682 | 974 | 4 776 |

La révision `logistique-capacites-formulations-v029` ajoute 346 problèmes reformulés en CFC, dont 292 accessibles en AFP. Elle couvre notamment la capacité d’une zone selon l’orientation, les limites de charge et de position d’un rayonnage, la masse nette, les stocks, les coûts fixes et variables, la facturation et la lecture de données. La recette des modules 402, 403, 408, 602 et 704 couvre 144 configurations et 40 PDF, avec une réserve minimale de 25,03 px. [Formulations des capacités et de la facturation](../../src/logistique/banks/capacites-formulations-v029.ts).

| Diplôme | Modules concernés | Problèmes de calcul reformulés | Vérifications reformulées | Situations reformulées | Total cumulé |
|---|---:|---:|---:|---:|---:|
| CFC | 80 | 1 766 | 3 444 | 1 259 | 6 469 |
| AFP | 63 | 1 412 | 2 682 | 974 | 5 068 |

Les huit nouveaux exercices sur photo proposent chacun une formulation normale et une formulation FALC. Le total atteint 6 477 exercices à deux formulations en CFC et 5 076 en AFP.

La révision `logistique-transport-numerique-formulations-v038` reformule 49 problèmes en CFC, dont 20 accessibles en AFP. Elle reprend les calculs de RPLP (606), la clé de contrôle GTIN-13 et le tirage d’étiquettes (801), les formats de dates, de nombres et de fichiers (804), les marges et l’impression dans Word (805), les formules Excel (806), le minutage et la mise en page des diapositives (807) et les ressources OneNote (808). Les données et corrigés sont identiques dans les deux formulations. Les 176 configurations de contrôle comprennent 88 PDF élève et corrigé. [Énoncés relus](../../src/logistique/banks/transport-numerique-formulations-v038.ts).

Avec les trois activités SGH du 105, le total atteint 6 529 exercices à deux formulations en CFC et 5 099 en AFP.

La révision `logistique-chaine-formulations-v040` termine la double formulation du module 102, « Structure de la logistique ». Elle reprend 40 énoncés, dont 36 pour l’AFP. Le lot couvre 14 calculs, 14 vérifications et 12 mises en situation. Les termes du cours, les valeurs, les réponses, les identifiants et les conditions d’accès sont conservés. Les recettes antérieures restent liées à leur publication. Les 61 tests de génération passent. Chromium a vérifié 18 exports PDF avec fiche élève et corrigé en A4 et en double A5, avec une réserve minimale de 29,9 px. [Formulations du module 102](../../src/logistique/banks/chaine-formulations-v040.ts)

La révision `logistique-objectifs-formulations-v041` termine la double formulation du module 103, « Tâches et objectifs ». Elle reprend 41 énoncés, dont 35 utilisables en AFP. Le lot couvre 15 calculs, 16 vérifications et 10 mises en situation. Il clarifie notamment la règle des 6B, les délais de livraison et la différence entre efficacité et efficience. Le QCM à réponses multiples, le vrai ou faux et l’association gardent leurs choix et leurs corrigés. Les anciennes recettes conservent leur révision. Les 61 tests de génération passent. Chromium a contrôlé 36 exports PDF élève et corrigé en A4 et en double A5. La réserve minimale mesurée avant le pied est de 29,9 px. [Formulations du module 103](../../src/logistique/banks/objectifs-formulations-v041.ts)

La révision `logistique-flux-formulations-v045` termine le module 104, « Chaîne de processus ». Elle ajoute une formulation FALC à 35 exercices, dont 31 utilisables en AFP. Les 11 calculs, 13 vérifications et 11 mises en situation conservent leur énoncé normal, leurs données et leur corrigé. Les formulations FALC clarifient notamment le prix d’achat, les étapes de la chaîne, les opérations TTS et la séparation des flux. [Formulations du module 104](../../src/logistique/banks/flux-formulations-v045.ts)

Les 18 PDF élève et corrigé du module 104 passent en AFP et CFC, en A4 et en double A5. La marge minimale avant le pied de page est de 29,92 px.

La révision `logistique-mesures-formulations-v048` ajoute 15 formulations FALC dans les deux diplômes. Elle clarifie le moment d’une force sur un levier, la force de rupture du feuillard, les frais de distribution et la valeur d’inventaire dans les modules 407, 603, 613 et 701. [Formulations des calculs](../../src/logistique/banks/mesures-formulations-v048.ts)

Les 16 PDF élève et corrigé passent en A4 et en double A5, avec une réserve minimale de 29,92 px. Les 67 tests de génération et les vérifications TypeScript passent.

La révision `logistique-inventaire-finances-formulations-v060` termine le thème 700. Elle ajoute une formulation FALC aux 130 derniers énoncés, dont 24 disponibles en AFP. Le lot couvre 70 calculs, 37 vérifications et 23 mises en situation. Il clarifie aussi six sous-questions sur la correction d’un relevé et la lecture d’un graphique d’inventaire. Les données, les droits par diplôme, les choix et les corrigés sont conservés. [Formulations du thème 700](../../src/logistique/banks/inventaire-finances-formulations-v060.ts)

Les 72 tests de génération et les vérifications TypeScript passent. Chromium valide le français clair proposé par défaut en AFP et le passage de Normal à FALC puis à Normal en CFC. Les 14 exports avec corrigé couvrent les cinq modules en A4 et en double A5, avec une réserve minimale de 48,77 px.

La révision `logistique-informatique-formulations-v065` termine la relecture du thème 800. Elle ajoute 168 formulations FALC, dont 102 utilisables en AFP. Le lot couvre 67 calculs, 63 vérifications et 38 mises en situation. Les formulations normales, les valeurs, les termes techniques, les choix, les corrigés et les droits par diplôme sont conservés. [Formulations du thème 800](../../src/logistique/banks/informatique-formulations-v065.ts)

Les 72 tests de génération et les vérifications TypeScript passent. Chromium a contrôlé le français clair par défaut en AFP et le passage de Normal à FALC puis à Normal en CFC. Les neuf modules ont été échantillonnés, avec 18 PDF de fiche élève et de corrigé en A4 et en double A5. La réserve minimale mesurée est de 67,61 px.

La révision `logistique-projets-formulations-v066` ajoute le FALC aux 50 derniers énoncés du thème 900 en CFC. Le lot couvre 16 calculs, 19 vérifications, 15 mises en situation et trois sous-questions du cas de décision du 901. Le 901 et le 902 conservent les valeurs, les choix, les tableaux et les corrigés. [Formulations du thème 900](../../src/logistique/banks/projets-formulations-v066.ts)

Chromium a vérifié le passage de Normal à FALC puis à Normal, ainsi que 12 exports avec corrigés en A4 et en double A5. Le cas le plus dense est la comparaison de trois offres de transport du 902. La réserve avant la fin de la zone de contenu mesure 6,39 px au minimum.

La révision `logistique-marchandises-formulations-v072` complète le module 105 avec 35 formulations FALC, dont 29 utilisables en AFP. Les 10 calculs, 17 vérifications et huit mises en situation couvrent notamment la fragilité, l’empilage, le stockage à température contrôlée et la masse volumique. Les mots à compléter et les données des tableaux sont conservés. Chromium a contrôlé huit exports élève et corrigé en A4 et en double A5. La réserve minimale est de 86,45 px. [Formulations du 105](../../src/logistique/banks/marchandises-formulations-v072.ts)

La révision `logistique-dechets-formulations-v073` complète les modules 106 et 107 avec 68 formulations FALC, dont 58 utilisables en AFP. Les 22 calculs, 25 vérifications et 21 mises en situation couvrent la collecte, le tri, le réemploi et les filières. Chromium a contrôlé huit exports élève et corrigé, dont le processus de tri du carton et le graphique des matières collectées. La réserve minimale est de 13,31 px en double A5. [Formulations des 106 et 107](../../src/logistique/banks/dechets-formulations-v073.ts)

La révision `logistique-environnement-donnees-stocks-formulations-v074` complète les modules 108 à 110 avec 118 formulations FALC, dont 105 utilisables en AFP. Les 48 calculs, 38 vérifications et 32 mises en situation couvrent notamment le bilan des déchets, les facteurs d’émission des exercices, la confidentialité des données et les indicateurs de stock. Chromium a contrôlé 12 exports élève et corrigé en A4 et en double A5, avec une réserve minimale de 48,41 px. [Formulations des 108 à 110](../../src/logistique/banks/environnement-donnees-stocks-formulations-v074.ts)

Les trois lots du thème 100 ajoutent 221 formulations FALC, dont 192 utilisables en AFP. Les contrôles portent sur 419 combinaisons d’exercice, de diplôme et de présentation. Ils incluent les deux présentations du texte à trous et vérifient le maintien des choix, tableaux, réponses et corrigés. Les 74 tests Logistique et les vérifications TypeScript passent. L’audit relève zéro énoncé à relire dans le thème 100.

La révision `logistique-relation-equipe-formulations-v075` complète les modules 201 à 203 avec 115 formulations FALC, dont 100 utilisables en AFP. Les 40 calculs, 42 vérifications et 33 mises en situation couvrent la relation client, la posture professionnelle et l’organisation de l’équipe. Chromium a contrôlé 12 exports élève et corrigé dans les deux formats. La réserve minimale est de 48,77 px. [Formulations des 201 à 203](../../src/logistique/banks/relation-et-equipe-formulations-v075.ts)

La révision `logistique-marche-marketing-communication-formulations-v076` complète les modules 204 à 206 avec 132 formulations FALC, dont 112 utilisables en AFP. Les 54 calculs, 45 vérifications et 33 mises en situation couvrent notamment l’étude de marché, le marketing mix, le taux de conversion et la confirmation d’une consigne. Les associations de textes et les vrai ou faux ont été vérifiés avec les autres formats sur 12 PDF A4 et double A5. La réserve minimale est de 40,83 px. [Formulations des 204 à 206](../../src/logistique/banks/marche-marketing-communication-formulations-v076.ts)

La révision `logistique-avant-vente-vente-sav-formulations-v077` complète les modules 207 à 209 avec 119 formulations FALC, dont 101 utilisables en AFP. Les 43 calculs, 42 vérifications et 34 mises en situation couvrent l’avant-vente, la vente et le service après-vente. Les trois sous-questions du choix d’une offre sont également relues. Chromium a contrôlé 12 PDF A4 et double A5. La réserve minimale est de 38,44 px. [Formulations des 207 à 209](../../src/logistique/banks/avant-vente-vente-sav-formulations-v077.ts)

Les trois lots du thème 200 ajoutent 366 formulations FALC, dont 313 utilisables en AFP. L’audit des 679 combinaisons exercice-diplôme retrouve l’énoncé original en mode Normal et les mêmes données, choix, tableaux et corrigés dans les deux modes. Les 36 PDF de contrôle couvrent les neuf modules en AFP et CFC. Aucun énoncé du thème 200 ne reste à relire.

La révision `logistique-approvisionnement-formulations-v102` termine le thème 300. Elle ajoute le FALC à 464 énoncés en CFC, dont 408 utilisables en AFP. Le lot comprend 181 calculs, 167 vérifications et 116 mises en situation. Six sous-questions sont aussi reformulées dans la lecture du bulletin au module 303 et la décision de contrôle au module 309. Les formulations expliquent entre autres le besoin net, les écarts à la réception, l’échange de palettes, les tolérances de mesure et le point de commande. Les énoncés relus gardent la précision de leurs valeurs sur la fiche imprimée. [Formulations des modules 301 à 312](../../src/logistique/banks/approvisionnement-formulations-v102.ts)

Les 99 tests de génération passent. Chromium a contrôlé 24 exports élève et corrigé, en A4 et en double A5. Le calcul des largeurs et des charges au quai (305) a été raccourci puis vérifié à nouveau. L’écart minimal entre le contenu et le pied de page est de 37,83 px dans les configurations retenues.

L’audit compte zéro énoncé restant dans le thème 300.

La révision `logistique-stockage-formulations-v103` termine le thème 400. Elle ajoute le FALC à 184 énoncés en CFC, dont 174 utilisables en AFP. Le lot comprend 64 calculs, 76 vérifications et 44 mises en situation. Neuf sous-questions sont aussi reformulées pour comparer les sites de stockage (402), choisir un rayonnage (403) et corriger un ordre de sortie FIFO (406). Les questions gardent les données de départ, notamment les dates, les unités et les seuils. [Formulations des modules 401 à 410](../../src/logistique/banks/stockage-formulations-v103.ts)

Les 99 tests de génération passent. Chromium a vérifié les fiches élève et les corrigés des dix modules en A4 et en double A5, en CFC et en AFP. La réserve minimale mesurée dans ces configurations est de 38,55 px avant le pied de page.

L’audit compte zéro énoncé restant dans le thème 400.

La révision `logistique-production-formulations-v104` termine les modules 501 à 506. Elle ajoute le FALC à 102 énoncés en CFC, dont 36 calculs, 41 vérifications et 25 mises en situation. Trois sous-questions portent sur l’alimentation du poste d’assemblage au module 502. [Formulations de Production](../../src/logistique/banks/production-formulations-v104.ts)

La révision `logistique-distribution-formulations-v105` termine les modules 601 à 616. Elle ajoute le FALC à 274 énoncés en CFC, dont 227 utilisables en AFP. Le lot comprend 96 calculs, 105 vérifications et 73 mises en situation. Quinze sous-questions sont aussi reformulées dans les cas de préparation de commandes, de choix d’un emballage et de départ postal. [Formulations de Distribution](../../src/logistique/banks/distribution-formulations-v105.ts)

Les 100 tests de génération passent. Chromium a contrôlé six PDF regroupant les fiches élève et corrigés des 22 modules en A4 et en double A5, avec une réserve minimale de 26,33 px avant le pied de page. En double A5, le bon de préparation du module 601 se poursuit entre deux sous-questions. Le tableau est répété et la numérotation se poursuit d’une demi-page à l’autre.

La v105 clôt la relecture FALC des neuf thèmes. La reprise de la banque historique en v108 ajoute 73 exercices avec les deux formulations dès leur publication. L’audit de la banque active compte toujours zéro énoncé à relire. Les deux formulations d’un exercice comptent pour une seule unité. [Lot historique v108](preparation/banque-historique-v108.md)

## Commandes

- `node scripts/import-logistique-epcas.mjs /chemin/vers/epcas` produit le catalogue et les archives à partir des objets Git de référence.
- `node scripts/prepare-logistique-module.mjs 101-v001` reconstitue la banque du 101 à partir de l’archive et de sa préparation éditoriale. La même commande accepte une révision de la [préparation éditoriale](preparation/), par exemple `104-v001`.
- `python scripts/draw-logistique-103.py` redessine le schéma des trois objectifs en WebP. `node scripts/prepare-logistique-module.mjs 103-v004` vérifie les empreintes des neuf visuels et reconstitue le cours et le résumé.
- `node scripts/prepare-logistique-glossaire.mjs` reconstitue les schémas WebP et le registre des images des glossaires à partir des [scènes](preparation/glossaires-scenes-v006.txt) et des [photos](preparation/glossaires-photos-v006.txt). La génération utilise Python, Pillow et DejaVu Sans.
- `node scripts/prepare-logistique-dossiers.mjs 400` vérifie les sections citées et reconstitue le complément d’exercices du thème 400. `node scripts/report-logistique-exercise-coverage.mjs` calcule la couverture du catalogue. Ajouter un ou plusieurs codes de thème à la commande pour limiter le relevé.
- `node scripts/prepare-logistique-105.mjs` reproduit la révision historique du 105.
- `node scripts/prepare-logistique-illustrated-publication.mjs` reconstitue les objectifs, aperçus et théories de la V2.12. Pour les nouveaux modules, le compilateur standard sépare ces contenus à partir des champs source ou des textes éditoriaux `objectives` et `overview`. Les illustrations se déclarent dans `visuals` avec leurs ancrages et empreintes.
- `npm run test:logistique` et `npm run test:logistique:browser` vérifient le catalogue, l’éligibilité, le gabarit et les recettes.

## Résultats de recette

### Thèmes 700 à 900 — Publications

- Modules 701 à 705, soit 36 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Modules 801 à 804, soit 48 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Modules 806 à 809, soit 36 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Module 901, soit 6 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Les modules 805 et 902, déjà actifs, ont été revérifiés en CFC sur leurs six types. Au total, 138 parcours A4 ont été contrôlés sur les thèmes 700, 800 et 900. La réserve au pied minimale était de 79,64 px.
- Ce lot ajoute 28 illustrations originales et 204 exercices corrigés. Les 28 fichiers d’illustration ont été contrôlés dans Chromium, y compris le placement du texte dans le cadre du visuel.

### Thèmes 300 à 600 — Publications

- Modules 301 à 303, soit 36 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.

- La recette du 302 a révélé que quatre problèmes courts pouvaient dépasser la réserve. Le calcul de pagination compte désormais la hauteur minimale du bloc de calcul. La suite de génération passe six tests.
- Modules 304 à 312, soit 96 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 53,14 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Modules 401 à 410, soit 120 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Modules 501 à 506, soit 36 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Modules 601 à 606, soit 66 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Modules 607 à 612, soit 66 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 79,64 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.
- Modules 614 à 616, soit 36 contextes module, diplôme et type vérifiés en Chromium A4. Réserve minimale au pied de 98,48 px. Les aperçus occupent une page, les cours illustrés produisent un PDF et les suites de calcul gardent les numéros.

- Les quatre thèmes comptent 44 modules distincts et 80 contextes par diplôme et module. Les 480 types correspondants sont générables. Les parcours Chromium couvrent les 480 types, y compris les 24 parcours des modules 308 et 613 déjà actifs. La réserve minimale au pied est de 39,95 px. La publication ajoute 42 modules, 84 schémas et 579 exercices distincts dans la banque canonique, dont 221 calculs, 221 questions de vérification et 137 mises en situation. Les 84 schémas ont été contrôlés dans Chromium.
- L’ensemble du catalogue atteint 396 types actifs sur 480 en CFC et 336 sur 378 en AFP. Les tirages contrôlés des banques précédentes restent identiques à ceux de leur publication. Les 14 tests de génération et d’accès aux fiches passent. TypeScript compile.
- Les quotas éditoriaux de la section 5.1 et les formats avancés restent des objectifs distincts du raccordement des six types. La recette d’impression consignée ici porte sur le format A4 et les réglages par défaut.

### Thème 200 — Déploiement du 27 novembre

- `logistique-203-204-v001` ajoute 24 contextes générables en comptant les deux diplômes et les six types. Couverture active de 114 types sur 480 en CFC et 102 sur 378 en AFP. Chromium a contrôlé les 24 parcours A4, les aperçus d’une page, les cours illustrés en PDF et les suites de calculs élève et corrigé numérotées dans l’ordre. Réserve minimale au pied de 79,64 px. `npm run test:logistique` donne 5 réussites.

- `logistique-205-206-v001` ajoute 24 contextes générables. Couverture active de 126 types sur 480 en CFC et 114 sur 378 en AFP. Chromium a vérifié les 24 parcours A4, dont les nouveaux schémas et la numérotation continue des calculs, avec une réserve minimale au pied de 79,64 px. Les 5 tests de génération passent.

- `logistique-207-208-209-v001` termine l’activation des six types du thème 200 dans les deux diplômes. Chromium a vérifié les 36 parcours du lot en A4, dont les objectifs et aperçus sur une page, les schémas intégrés au PDF de théorie et la numérotation des calculs. Réserve minimale de 58,80 px et 5 tests de génération réussis.
- Le thème 200 compte neuf modules actifs dans les deux diplômes. Les trois lots du jour ajoutent sept modules, 18 schémas et 84 parcours A4 vérifiés. Le relevé de génération confirme 144 types actifs sur 480 en CFC et 132 sur 378 en AFP. Les tirages de la publication `logistique-references-v002` sont reproductibles avec leur révision d’origine.

### Publication V2.12

- Chromium a imprimé les objectifs et aperçus sur une page pour les 32 couples module et diplôme actifs. Les théories ont conservé les figures et leurs légendes. Les 31 nouveaux schémas ont passé le contrôle de débordement des libellés.
- Les 96 combinaisons de module, diplôme et type d’exercice évaluées avec les réglages A4 par défaut ont conservé au moins 36,55 px avant le pied de page. Les modules 105 et 110 ont donné des suites de questions numérotées sans reprise à 1 dans la fiche élève et le corrigé. La suite de génération couvre aussi un saut manuel explicite.
- Le 110 reste lisible en A4 avec une taille de texte de 20 px. En double A5, le même exercice conserve le gabarit et tient à raison d’une question par demi-feuille. Le corrigé descend à 16,8 px de réserve dans ce cas. La cible de 25 px reste à vérifier sur le double A5.
- Le PDF du 105 obtenu à partir d’une fenêtre de 390 px mesure 594,96 × 841,92 pt. L’aperçu du module occupe une page et la théorie illustrée, 14 pages.
- `node --test tests/logistique/generation.test.mjs tests/interactive/fiches-access.test.mjs` donne 12 réussites. La recette Chromium de sauvegarde simulée et de réouverture passe. TypeScript, lint et build Vite passent avec avertissements.
- Couverture active de la V2.12. 102 types sur 480 en CFC et 90 sur 378 en AFP. Les cibles nominales et la recette de tous les réglages et contenus libres restent à poursuivre.

### Lots précédents

- Pilote actif 105 CFC et AFP en Chromium. La théorie restitue 98 blocs, le glossaire 45 entrées et les exercices et leurs corrigés occupent les mêmes rendus que les autres domaines.
- API de fiches avec Worker et D1 locaux. Enregistrement et lecture testés pour les deux diplômes et refus du module 902 en AFP et des recettes mixtes.
- Modules 106 à 108 en Chromium avec les réglages par défaut. Les 30 combinaisons de module, diplôme et type utilisent le gabarit A4. Grille et bascule vers le corrigé vérifiées en mathématiques, schémas et PDF en théorie. La réserve minimale mesurée au pied des pages élève est de 79,64 px. `npm run test:logistique` passe 3 tests sur 3.
- Modules 100, 109 et 110 en Chromium avec les réglages par défaut. Les 30 combinaisons de module, diplôme et type utilisent le gabarit A4. Grille et bascule vers le corrigé vérifiées en mathématiques, schémas et PDF en théorie. La réserve minimale mesurée au pied des pages élève est de 39,95 px. `npm run test:logistique` passe 3 tests sur 3 et la compilation TypeScript réussit.
- Modules 201 et 202 en Chromium avec les réglages par défaut. Les 20 combinaisons de module, diplôme et type utilisent le gabarit A4. Grille, bascule vers le corrigé, schémas et PDF vérifiés. La réserve minimale mesurée au pied des pages élève est de 79,64 px. `npm run test:logistique` passe 3 tests sur 3.
- Publication `logistique-201-202-v001`. Le tirage contrôlé sur les 715 types donne 85 types actifs sur 400 en CFC et 75 sur 315 en AFP. Les contenus tirés des anciens modules sont identiques à ceux de `logistique-109-110-v001` avec la même graine. Les recettes figées conservent leur publication.
- Suite interactive générale lancée pendant la reprise. 564 réussites sur 567. Les trois tests en échec échouent aussi sur la révision de départ. Ils concernent le pool « Nommer les formes », les transcriptions CO et les cotes des triangles.

- Modules 100 à 104, 106 à 110, 201, 202, 308, 613, 805 et 902. L’assemblage vérifie les corrections, l’empreinte des schémas et la présence de contenus dans les cinq types pour chaque diplôme éligible. Le relevé Chromium du pilote ci-dessus s’applique au 105.
