# Suivi des élèves en logistique · Plan de livraison et recette

**Statut de conception.** Le cahier et la maquette préparent les travaux. Les lots techniques sont à faire. Les critères ci-dessous restent à vérifier sur l’application et son API.

## 1. Lots et conditions de passage

**P0** couvre le pilote encadré. **P1** prépare l’ouverture aux autres classes. **P2** désigne les options à décider après le pilote. Pour clore un lot, inscrire le commit, le rapport de tests et les éventuelles réserves. Les numéros de recette renvoient aux tableaux suivants.

| Lot | Priorité | Dépend de | Livrable et condition de sortie | État | Commit |
|---|---|---|---|---|---|
| 00 · Conception | P0 | — | Relire le cahier et jouer la maquette avec un enseignant et un élève. Consigner les décisions sur les droits, l’identité, les règles d’acquisition et les durées de conservation. | À relire | — |
| 01 · Identités et classes | P0 | 00 | Vérifier les comptes scolaires, les rattachements et les délégations sur deux classes. Contrôles A01–A05 réussis. | À faire | — |
| 02 · Données et reprise | P0 | 01 | Créer les versions, affectations, destinataires et tentatives. Simuler la reprise et le retour arrière sur une copie anonymisée. Contrôles M01–M05 réussis. | À faire | — |
| 03 · Fiches et objectifs | P0 | 02 | Comparer les versions en ligne aux fiches et corrigés. Chaque question suivie retrouve son module et son objectif. Contrôles F01–F05 réussis. | À faire | — |
| 04 · Affectation | P0 | 01–03 | Attribuer la même version à une classe, un groupe et un élève. Vérifier les destinataires et les dates des deux côtés. Contrôles D01–D05 réussis. | À faire | — |
| 05 · Travail élève | P0 | 04 | Distinguer entraînement et évaluation surveillée. Garantir sauvegarde, reprise et rendu unique. Contrôles E01–E06 réussis. | À faire | — |
| 06 · Supervision | P0 | 05 | Retrouver chaque destinataire et ses dernières réponses enregistrées selon les droits. Contrôles S01–S04 réussis. | À faire | — |
| 07 · Correction et acquis | P0 | 03, 05, 06 | Vérifier le barème, les preuves, l’observation pratique et le bilan par objectif. Contrôles C01–C09 réussis. | À faire | — |
| 08 · Pilote | P0 | 01–07 | Rejouer les deux parcours de bout en bout, les refus et la procédure de secours. Contrôles R01–R04 réussis. Recueillir les difficultés et décider de la suite. | À faire | — |
| 09 · Ouverture progressive | P1 | 08 | Étendre aux autres modules et classes autorisés. Mesurer la charge, vérifier la conservation et l’accessibilité. Contrôles R05–R07 réussis. | À faire | — |
| 10 · Extensions | P2 | 09 | Examiner les relances, les échanges avec un système scolaire et les analyses pluriannuelles. Spécifier droits, finalité et tests avant chaque ajout retenu. | À décider | — |

## 2. Jeu de données de recette

Créer uniquement des profils synthétiques dans un environnement de test. Simuler la vérification d’identité. Interdire l’envoi de messages à une adresse réelle pendant cette recette.

- Deux enseignants A et B, deux classes A et B. A encadre la classe A. B encadre la classe B. Ajouter puis retirer une délégation limitée à une tâche de A.
- La classe A comprend quatre élèves E1 à E4. Le groupe G réunit E1 et E2. E5 appartient à la classe B. Préparer aussi un profil inactif et une identité sans rattachement.
- La fiche V1 combine les modules 307 et 308. Q1 et Q2 relèvent du constat d’un dommage, Q3 et Q4 du contrôle d’une quantité. Chaque question vaut un point. Un geste pratique est exigé pour le premier objectif. Ces objectifs servent d’exemples pédagogiques pour les tests.
- La version V2 change une quantité et son corrigé. Une autre fiche comporte une double page A5, une question de tableau avec deux sous-questions et une image réservée au corrigé.
- Fixer l’horloge de test et les dates d’ouverture et d’échéance. Simuler deux appareils, un enregistrement retardé, une perte de réseau et une réponse du serveur perdue après le rendu.

## 3. Matrice d’acceptation

Pour chaque cas, vérifier l’écran et la réponse de l’API, puis contrôler l’état sauvegardé après rechargement. Conserver des preuves anonymisées. Statut initial de tous les cas **à exécuter**.

### Accès et périmètre

| ID | Action de recette | Résultat attendu |
|---|---|---|
| A01 | Présenter une identité scolaire vérifiée et déjà rattachée à E1. | L’élève retrouve ses travaux sous le même identifiant interne. Le fournisseur de connexion institutionnelle reste à confirmer. Un lien vérifié peut être utilisé si autorisé. |
| A02 | Essayer un autre domaine, un suffixe trompeur, une adresse non vérifiée et un compte scolaire sans rattachement. | Aucune inscription automatique, aucun travail visible. Le message indique comment demander l’accès sans divulguer le fichier des élèves. |
| A03 | Avec E5, tenter d’ouvrir, enregistrer, rendre et lire le corrigé d’une tâche réservée à A. | Chaque demande est refusée. La liste, les compteurs et les réponses ne révèlent aucune donnée de A. |
| A04 | Avec B, ouvrir directement le suivi de A et tenter de corriger. Recommencer avec délégation puis après retrait. | Les opérations autorisées correspondent à la tâche et aux droits délégués. Le retrait prend effet au prochain accès serveur. |
| A05 | Désactiver un compte pendant la séance. Déconnecter E1 sur un appareil partagé puis connecter E2. | La session désactivée cesse de donner accès aux tâches. E2 ne retrouve aucune réponse, donnée locale ou vue privée de E1. |

### Schéma, migration et bascule

| ID | Action de recette | Résultat attendu |
|---|---|---|
| M01 | Appliquer les migrations dans une base vide puis dans une base issue de `0008_logistique_online.sql`. | Les relations entre version, affectation, destinataire et tentative sont contrôlées. Le contrôle de santé distingue un schéma incomplet. |
| M02 | Reprendre une ancienne publication ouverte et une fermée avec copies à différents stades. Relancer la reprise. | Conserver questions, réponses, dates, états, points et commentaires. Compter les lignes avant et après. Aucune création en double. |
| M03 | Ouvrir les anciens liens avec un élève qui n’a jamais commencé. Tester aussi une publication dont le responsable est inconnu. | La publication globale ne vaut pas affectation. Aucune classe n’est déduite des noms. Isoler les cas sans responsable jusqu’à rattachement vérifié. |
| M04 | Après contrôle des rattachements, reprendre une copie historique autorisée et consulter un corrigé déjà validé. | L’élève retrouve son propre travail. Une ancienne note sans lien vérifié avec un objectif ne produit aucune preuve d’acquisition. |
| M05 | Simuler une interruption de bascule et revenir au dernier fonctionnement sûr. | Suspendre les nouvelles écritures pendant la réconciliation. Conserver les rendus confirmés et les journaux de reprise. Maintenir le filtrage des destinataires sur les anciens accès. |

### Préparation et attribution

| ID | Action de recette | Résultat attendu |
|---|---|---|
| F01 | Préparer la fiche V1 puis modifier le tirage et la valeur de la fiche source. | La version attribuée conserve ses quatre questions, leur ordre, les supports, les unités, les points et le corrigé. La nouvelle attribution peut employer V2. |
| F02 | Préparer successivement les moitiés gauche et droite du double A5. | Chaque aperçu correspond à la moitié choisie. Conserver les deux sous-questions de tableau. Compter une seule fois une question répartie sur deux pages. |
| F03 | Ajouter un corrigé à vérifier, un graphique incompatible, puis une section théorique. | Afficher les motifs et les actions possibles avant attribution. Les ressources de lecture restent identifiables et ne gonflent pas le nombre de réponses attendues. |
| F04 | Relier deux questions au module 307 et deux au 308. Modifier manuellement une question et ajouter une question libre. | Confirmer la correspondance de chaque item modifié. Une question sans objectif confirmé reste hors calcul des acquis. Chaque question garde une clé stable. |
| F05 | Vérifier les limites de la publication actuelle avec 0, 1, 80 et 81 questions, puis 3 000 et 3 001 caractères de réponse. | Respecter les limites du contrat, expliquer tout dépassement et préserver la saisie. Inspecter la vue élève et les données reçues pour exclure les corrigés privés. |
| D01 | Sélectionner A, G et E1 dans une même attribution. | L’aperçu et la liste finale comptent quatre destinataires uniques. Avant tout démarrage, quatre lignes sont visibles comme « À commencer ». |
| D02 | Attribuer V1 à G puis créer un travail individuel distinct pour E2 avec la même V1. | E2 voit deux travaux indépendants, E1 un seul. Aucun écrasement lié à l’ancien identifiant unique de fiche source. |
| D03 | Modifier la composition de G après publication. | Conserver la liste de diffusion confirmée. Toute extension ou révocation explicite affiche ses effets et conserve les travaux déjà reçus selon les droits. |
| D04 | Ouvrir avant la date prévue, à l’ouverture, à l’échéance et après une prolongation individuelle. | La règle horaire est appliquée côté serveur, affichée en heure suisse et vérifiée lors du changement d’heure. E2 seul bénéficie de sa prolongation. |
| D05 | Fermer aux nouveaux passages avec une copie déjà commencée, puis annuler une autre affectation. | Distinguer les deux actions avant confirmation. La fermeture respecte la règle de reprise annoncée. Les copies rendues restent traçables. |

### Travail élève et supervision

| ID | Action de recette | Résultat attendu |
|---|---|---|
| E01 | Commencer un entraînement, répondre à deux questions, changer d’onglet puis reprendre. | Les deux réponses confirmées restent disponibles. Une pause volontaire permet une reprise autonome. |
| E02 | Quitter la fenêtre d’une évaluation surveillée. Demander un déblocage puis reprendre. | La copie passe de `active` à `locked`, puis à `ready` après intervention autorisée. Reprendre la même tentative avec les réponses enregistrées. |
| E03 | Ouvrir la même évaluation surveillée sur deux appareils et laisser expirer le droit d’écriture de la première fenêtre. | Un seul appareil écrit à la fois. Les notifications tardives ne changent pas les réponses du nouvel éditeur. |
| E04 | Envoyer les séquences 7 puis 6, couper le réseau, revenir et sauvegarder. | Conserver la séquence la plus récente. Distinguer « Enregistrement en attente » et « Enregistré ». Le suivi ne compte que les données confirmées. |
| E05 | Laisser une réponse vide et demander le rendu. Confirmer deux fois après perte de la réponse réseau. | Afficher la question restante et la règle applicable. Pour un rendu autorisé, conserver un seul accusé et une seule copie rendue. |
| E06 | Autoriser un deuxième passage ciblé après correction. | Conserver le premier rendu et sa validation. La nouvelle tentative est reliée au travail initial. Les corrections antérieures restent soumises aux règles de consultation. |
| S01 | Observer A avec E1 sans démarrage, E2 à 2/4, E3 bloqué à 1/4 et E4 ayant rendu 4/4. | Quatre destinataires. Un travail à commencer, un en cours, un bloqué et un rendu. Trois travaux restent à rendre. Distinguer les réponses saisies, le rendu et les résultats. |
| S02 | Filtrer sur 308, puis revenir à tous les modules. Effacer une réponse précédemment enregistrée. | Le compteur de 308 ne porte que sur Q3 et Q4. Le total de la fiche retrouve les quatre questions. Un champ vide ou composé d’espaces ne compte plus comme réponse. |
| S03 | Comparer deux appareils après une réponse, une déconnexion et un rendu. | Afficher la dernière synchronisation et signaler les données périmées. Mesurer le délai jusqu’à la mise à jour et le comparer à la cible du cahier. |
| S04 | Activer une vue de projection devant la classe et revenir au détail enseignant. | La projection masque noms, comptes, notes et textes libres. Le détail reste privé et soumis aux droits. |

### Correction et preuves d’acquisition

La règle pilote est configurable. Les cas C02 à C06 utilisent deux questions distinctes par objectif et une correction validée. L’enseignant observe le geste du module 307. Le module 308 de cet exemple ne demande aucune observation.

| ID | Action de recette | Résultat attendu |
|---|---|---|
| C01 | Saisir des points et commentaires sans valider, puis valider. | Avant validation, aucune preuve ne compte et le corrigé reste privé. Ensuite, les résultats autorisés apparaissent pour le seul destinataire. |
| C02 | Valider 2/2 au module 308. | « Acquis ». La fiche d’objectif permet de retrouver les deux preuves et la date de validation. |
| C03 | Valider 2/2 au module 307, puis confirmer l’observation pratique. | « À observer » avant confirmation, puis « Acquis ». Conserver l’auteur et la date de l’observation. |
| C04 | Valider une réussite sur deux. | « En cours ». Proposer une nouvelle tâche liée à l’objectif concerné. |
| C05 | Valider deux échecs observés. | « À renforcer ». La reprise porte sur cette difficulté. |
| C06 | Enregistrer une seule preuve, deux envois de la même réponse ou une absence. | « Non évalué ». L’absence ou le doublon ne crée aucune deuxième preuve. |
| C07 | Valider Q1, Q2 et Q3 justes, Q4 fausse, sans observation pratique. | 3/4 points et note 4,75/6 selon le calcul actuel. Le 307 reste « À observer » et le 308 « En cours ». |
| C08 | Réviser une correction validée puis modifier les règles de calcul pour une prochaine série. | Conserver la version antérieure, la justification et l’auteur. Recalculer les preuves touchées sans doublon. Toute nouvelle règle possède une date d’effet. |
| C09 | Examiner la progression d’une classe avec des acquis, dossiers incomplets et dispenses. | Afficher les effectifs et le dénominateur de chaque indicateur. Ne pas imputer de zéro aux absents ou aux dispensés. Le détail justifie chaque total. |

### Non-régression et passage au pilote

| ID | Action de recette | Résultat attendu |
|---|---|---|
| R01 | Rejouer le parcours historique avec un responsable et un superviseur explicitement délégué. | Publication, démarrage autorisé, blocage, reprise, rendu, validation, lecture du corrigé et refus hors délégation fonctionnent ensemble. |
| R02 | Comparer les sorties imprimées, l’histoire multimodule, les images et les barèmes avant et après raccordement. | Le tirage et les documents source restent intacts. Les éléments réservés au corrigé restent privés. |
| R03 | Contrôler les catalogues de résultats TCF et TCM, les jeux anonymes et les ressources PQ protégées. | Aucun résultat scolaire n’est injecté dans une partie. Les droits et résultats des autres parcours sont conservés. |
| R04 | Rejouer l’attribution et le rendu au clavier puis sur téléphone et sur poste partagé. | Focus visible, textes compréhensibles, statuts lisibles sans couleur, erreurs récupérables et déconnexion complète. |
| R05 | Simuler une classe entière en travail simultané et plusieurs enseignants consultant le suivi. | Mesurer délais, débits et erreurs. Vérifier les totaux après reconnexion. Aucun rendu perdu ou compté deux fois. |
| R06 | Archiver une classe, appliquer les règles de conservation approuvées et vérifier une demande d’accès ou de rectification. | Les données et les exports suivent le périmètre autorisé. Les traitements sont traçables et les liens expirés restent inaccessibles. |
| R07 | Rejouer le parcours avec lecteur d’écran et zoom à 200 %, puis vérifier les états vides et les faibles débits. | Chaque action reste disponible et compréhensible, y compris les confirmations et le retour à la question concernée. |

## 4. Dossier de preuve

Pour chaque exécution, relever l’ID, le lot, le commit testé, la date, le profil fictif, le navigateur, le résultat attendu et observé, le statut, la preuve expurgée et la référence d’anomalie. Employer « Réussi », « Échec », « Bloqué » ou « À exécuter ». Une fuite de données, un rendu perdu, une preuve injustifiée ou un élargissement d’accès impose de suspendre l’ouverture et de rejouer la recette après correction.

Partir de `tests/logistique/online-browser.mjs` pour le serveur, la base SQLite de test et Chromium. Compléter `evaluation-composition-browser.mjs`, `story-variants-browser.mjs` et `mixed-media-browser.mjs` dans le même dossier. Vérifier les migrations sur une base D1 de test et garder la production hors des scénarios de recette.
