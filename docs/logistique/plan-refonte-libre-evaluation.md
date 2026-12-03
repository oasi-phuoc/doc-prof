# Refonte du mode Libre de Logistique Évaluation

**Statut au 3 décembre 2026** — Refonte intégrée au générateur. La banque s’ouvre depuis une activité complète ou depuis une place précise. La sélection à cocher et le tirage au barème sont accessibles dans le mode Libre.

Le formateur ouvre le mode Libre, voit les questions de son activité et peut les choisir dans la banque du module. Il peut partir du tirage existant, remplacer quelques questions ou composer toute l’activité. L’aperçu s’actualise à chaque choix appliqué. Les sept histoires suivies utilisent le même parcours, avec des variantes liées à chaque étape. [Cahier des charges de Logistique](cahier-des-charges.md#311-conception-intuitive-des-évaluations-afp-et-cfc-v29)

## Diagnostic

- La banque principale est repliée. Ses cases servent à ajouter des questions et deviennent indisponibles lorsque toutes les places du module sont occupées.
- Le remplacement se trouve au bas de chaque carte, après l’énoncé, le corrigé et les réglages. Il ouvre un menu d’énoncés sans recherche ni aperçu du corrigé. Le choix manuel protège la question lors du prochain tirage. Cette protection peut aussi rendre le bouton de remplacement indisponible jusqu’au déverrouillage.
- Sur un tirage de trois questions en vérification des connaissances, module 306, le quota affichait zéro place libre, alors que le moteur trouvait 87 remplacements pour chacune des trois questions. Le résultat a été observé pour l’AFP et le CFC avec la banque active et la graine 42.
- Le remplacement interroge la banque avec le format de la question actuelle, sauf en mode formats mixtes. La banque principale utilise le filtre de l’activité. Il faut harmoniser les deux parcours et expliquer les cas où le format, le barème d’un cas ou la révision enregistrée limitent les choix. [Banque](../../src/components/generator/LogistiqueLibreBank.tsx) · [Actions par question](../../src/components/generator/GenericLibreEditor.tsx) · [Règles de remplacement](../../src/logistique/libre.ts)

## Interface proposée

| Zone | Affichage et actions |
|---|---|
| Haut du mode Libre | Diplôme, activité et module, puis « 3 questions sur 3 » et total des points. Boutons visibles **Choisir mes questions**, **Tirer les places libres** si la fiche en contient, et **Annuler** ou **Rétablir** lorsque l’historique le permet. |
| Questions de l’activité | Une ligne par emplacement avec numéro, début de l’énoncé, format, points et état du tirage. **Choisir** sur une place vide, **Remplacer** et **Modifier** sur une place occupée. Une question choisie est signalée par **Choisie à la main**. Les commandes de déplacement et de suppression sont accessibles sur la ligne. |
| Banque de questions | Une liste à cocher réunit les questions des modules et formats sélectionnés. La fiche indique les questions déjà utilisées et la destination proposée pour chaque choix. Une recherche, des filtres et **Voir le corrigé** accompagnent la liste. |
| Détail d’une question | Ouvrir **Modifier** pour retrouver l’énoncé, les choix, le corrigé et les réglages propres au format. Regrouper les images et le barème détaillé dans des sections repliables. Réutiliser les éditeurs existants pour les tableaux, les cas, les associations et les visuels. |

Avec un seul module, son code et son nom s’affichent directement. Avec plusieurs modules, le formateur filtre la banque par module. Sur ordinateur, la liste et le panneau de choix restent dans le générateur. Sur téléphone, le panneau de choix prend la largeur disponible, avec un retour à la sélection qui conserve la recherche et le défilement.

La banque s’ouvre avec le focus dans le champ de recherche. Le clavier permet de sélectionner une question, de consulter son corrigé et de revenir à l’emplacement. Les états de tirage, les erreurs et les confirmations utilisent des libellés lisibles en plus de la couleur. Chaque mise à jour annonce la place et le module concernés.

## Parcours de choix et de tirage

### Choisir dans un seul module

1. Ouvrir **Mode Libre**, puis **Choisir mes questions**. La banque du module actif s’ouvre directement.
2. Filtrer par mot-clé ou par format, consulter l’énoncé et son corrigé, puis choisir une question.
3. Une place libre reçoit la question. Si le quota est rempli, le panneau propose les emplacements remplaçables avec leur numéro et leur énoncé. Depuis **Remplacer** sur une ligne, cette destination est déjà sélectionnée.
4. Appliquer le choix. La nouvelle question prend la place et le barème prévu. La fiche et le corrigé se mettent à jour. Une action **Annuler** permet de retrouver le contenu précédent et ses réglages.

### Composer plusieurs places

Le formateur peut remplir plusieurs places depuis la même banque. Le panneau montre quelles questions vont entrer et quels emplacements seront remplacés avant l’application d’un lot. Pour un module au quota rempli, il est possible de recomposer toutes les places modifiables en une seule opération. Une annulation ferme la sélection en cours et garde la fiche telle qu’elle était avant l’ouverture du panneau.

La recherche accepte les mots avec ou sans accents. Les compteurs indiquent les places libres et les questions réellement disponibles. Les messages distinguent une recherche sans résultat, un format sans question disponible, une place protégée et un stock épuisé. Lorsque le quota est atteint, le bouton proposé est **Remplacer une question**.

### Combiner choix manuel et tirage

- **Tirer les places libres** complète la fiche à partir du stock compatible et des quotas. **Renouveler les questions tirées** renouvelle les questions encore automatiques.
- Les choix manuels et les retouches du formateur sont conservés au tirage. Une action **Remettre au tirage** permet de rendre une place à nouveau automatique.
- Un choix manuel peut être remplacé de nouveau depuis la même ligne. Le verrouillage explicite est réservé aux emplacements que le formateur veut protéger des remplacements. Les fiches déjà enregistrées avec un verrou affichent l’action de déverrouillage à côté de la question.
- Une question supprimée libère une place dans le quota prévu. La modification du nombre total reste un réglage distinct.
- Pour un quota par module, la liste et les places libres restent rattachées à leur module. Un module en manque de questions affiche le nombre manquant et les choix possibles pour ajuster la sélection. Le tirage garde les places occupées si le complément est impossible.

### Tirer jusqu’à un maximum de points

Dans **Tirer au barème**, le formateur saisit un maximum par demi-point et lance le tirage. Le calcul part des points des questions choisies, retouchées ou verrouillées et tient compte du barème réel de chaque question de la banque, y compris des points internes d’un cas. Il cherche une combinaison aléatoire qui atteint le maximum. Si aucune combinaison ne l’atteint, il affiche le meilleur total disponible sous le maximum. Les quotas par module servent de limites lorsqu’ils sont définis. Sans quota par module, le nombre de questions de l’activité suit le résultat du tirage. Une fiche dont les questions protégées dépassent déjà le maximum reste dans son état initial.

### Choisir les variantes d’une histoire

La liste suit les étapes de la trame. **Choisir une variante** ouvre le même panneau avec les énoncés, les formats et les corrigés compatibles avec les données de l’étape. Les choix manuels et les étapes verrouillées sont protégés lors du tirage des autres variantes.

Un changement de quantité affiche les étapes touchées. Les réponses et les calculs liés sont recalculés ensemble. Si une étape protégée ou retouchée devient incompatible, le panneau indique laquelle et demande une décision avant d’appliquer le changement.

## Règles pour la fiche et la banque

- La composition utilise les questions approuvées pour le diplôme, les modules retenus et la version de banque de la fiche. Les formats sélectionnés déterminent les choix autorisés. En formats mixtes, le formateur peut remplacer par un autre format compatible.
- Un emplacement peut changer de question lorsque le quota est rempli. Le quota compte les places. Le dédoublonnage compte les questions de banque déjà utilisées, y compris dans les autres activités et sur les pages de continuation. Deux présentations d’une même question occupent une seule place.
- Le remplacement conserve l’identité de l’emplacement, sa position, les points attribués et sa durée personnalisée si elle existe. L’énoncé, la réponse et les supports de la nouvelle question sont repris ensemble. Un cas au barème interne incompatible explique la différence avant tout changement. Les supports ajoutés manuellement à la question précédente restent récupérables par **Annuler**.
- Les révisions, les questions locales, les images privées et leur visibilité, les critères de correction, les verrous et les données de trame sont restitués à la réouverture. Une copie reçoit sa propre identité. Une modification d’une moitié A5 reste attachée à cette moitié quand elle est éditée séparément. [Recettes Logistique](../../src/logistique/recipe.ts) · [Suivi des images et des trames](avancement-cahier-des-charges-20261126.md#domaine-logistique-évaluation)

## Lots et suivi

| Lot | Travaux | Résultat attendu | État |
|---|---|---|---|
| Diagnostic | Isoler le cas d’un quota rempli sur un seul module et examiner le parcours de remplacement. | Cas vérifié dans les deux diplômes sur le module 306. | Vérifié |
| 1. Choix dans un seul module | Unifier l’ajout et le remplacement dans la banque. Afficher le module directement et rendre **Remplacer** accessible depuis la banque et la liste. Séparer choix manuel et verrou explicite. | Avec trois places occupées, le formateur choisit et remplace une question depuis le panneau principal. | Intégré |
| 2. Composition et ergonomie | Afficher les cases à cocher, la recherche, la sélection groupée et l’édition par question. Distinguer le quota, les places remplies et le maximum de points du tirage. | Le formateur applique plusieurs choix en une action et peut annuler l’opération complète. | Intégré |
| 3. Plusieurs modules et histoires | Afficher tous les modules sélectionnés et leurs filtres. Utiliser la même banque pour les variantes des sept trames. | Les choix manuels et les verrouillages correspondent aux mêmes états dans l’aperçu et dans la banque. | Intégré |
| 4. Enregistrement et impression | Réutiliser les recettes, les brouillons et les images privées. Ajouter l’édition indépendante des moitiés A5. | La réouverture restitue la composition et les documents s’impriment correctement. | Création, mise à jour, réouverture et PDF vérifiés avec le code du Worker Fiches et une base SQLite de test. |

Mettre à jour cet état à la livraison de chaque lot et reporter les limites observées avec la fiche, le diplôme, le module et le format concernés.

Le contrôle en ligne du 3 décembre 2026 confirme que ClairFLE sert la banque à cocher et le tirage au barème. Le point de contrôle du Worker Fiches répond en HTTP 200 et signale que la base et les schémas attendus sont prêts. Le parcours authentifié en production reste à vérifier avec une session Logistique active. [Contrôle du Worker en production](https://clairfle-fiches.phuoc-van.workers.dev/health)

## Recette de validation

| Situation | Résultat attendu |
|---|---|
| Module 306 seul, AFP puis CFC, trois places sur trois occupées | La banque s’ouvre au premier clic sur **Choisir mes questions**. Tester un remplacement depuis la banque, puis un second depuis la ligne. La quantité, la position et les points sont préservés. |
| Module 308 seul, calcul et filtrage | La recherche trouve des questions du module. Le corrigé est consultable avant le choix. Le remplacement conserve l’espace de calcul et la réponse imprimable. |
| Module 105 seul, formes mixtes, puis recherche sans correspondance | Mélanger QCM et lignes simples selon les formats retenus. Vérifier le changement de format d’un emplacement, les états vides et la capacité réelle de la banque. |
| Choix manuel, retouche et verrou explicite | Tirer les places libres, renouveler les questions automatiques, remettre une place au tirage et déverrouiller une ancienne fiche. Vérifier les résultats après annulation et rétablissement. |
| Activités de plusieurs modules | Respecter les quotas et écarter les doublons entre activités. Vérifier qu’un module indisponible en AFP est absent des candidats. Le stock insuffisant est signalé à la bonne place. |
| Tirage au barème | Avec un maximum de 6 points, vérifier le choix d’une combinaison à 6 points lorsque les poids le permettent. Avec des questions à 2 points et un maximum de 9, vérifier un résultat de 8 points. Si les questions protégées dépassent déjà la cible, conserver la fiche. |
| Histoires suivies | Vérifier les variantes des sept trames. Tester un choix manuel, un tirage sur les autres étapes et un changement de données partagé suivi d’une correction cohérente. |
| Fiche enregistrée et brouillon | Rouvrir une ancienne recette et une nouvelle fiche dans une session distincte. Vérifier l’ordre, les points, les choix, les verrous et les images privées. Le test de synchronisation vérifie aussi qu’une moitié droite vidée reste vide après une mise à jour suivie d’une réouverture. [Test Chromium et Worker](../../tests/logistique/evaluation-composition-browser.mjs) |
| Impression et accessibilité | Contrôler les versions élève et corrigé en A4 et double A5, un cas qui se poursuit sur une autre page, une image réservée au corrigé et une activité avec une moitié A5 éditée séparément. Refaire le choix et le remplacement au clavier et sur téléphone. |

Le premier lot est validé lorsque le formateur réussit le remplacement en mono-module depuis le panneau principal, avec le quota déjà rempli, sur une fiche AFP et une fiche CFC. La refonte est terminée lorsque les parcours de composition, de sauvegarde et d’impression ci-dessus passent dans le générateur commun. [Tests Logistique existants](../../tests/logistique/)
