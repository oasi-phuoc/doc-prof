# ClairFLE · Suivi des élèves en logistique

**Cahier des charges · Version 1 · Proposition avant mise en service**

[Maquette interactive](maquette.html) · [PDF](Suivi-logistique.pdf) · [Word modifiable](Suivi-logistique.docx) · [Lots et tests d’acceptation](recette.md)

**Le professeur choisit une fiche, un module et des élèves.** Dès l’attribution, il voit qui doit la faire. Pendant le cours, il repère les élèves à aider. Après la correction, il sait quels objectifs reprendre en classe, en petit groupe ou en atelier.

![Suivi privé du module 308 dans la maquette. Six élèves ont reçu la fiche, trois l’ont rendue.](suivi.png)

**Lire cet écran.** Mia doit encore commencer. Sara a répondu à 4 questions sur 6. Noé a rendu sa fiche et attend le retour du professeur. Pour Elias, les questions 2 et 4 sont à reprendre. Ces quatre situations appellent quatre actions différentes.

Dans la maquette, ouvrez « Vue élève » puis « Suivi en direct ». Les deux fenêtres de simulation partagent les réponses sur le même ordinateur. L’accès institutionnel des élèves en **@edu.vs.ch**, la sauvegarde sur le serveur et le suivi entre plusieurs appareils font partie des travaux à réaliser. Aucune donnée scolaire réelle n’est nécessaire pour essayer la maquette.

## 1. Une entrée pour suivre sa classe

### Ce que le professeur doit pouvoir faire

Depuis **Logistique → Suivi des élèves**, le professeur retrouve sa dernière classe et son dernier module autorisés. Le sélecteur affiche le numéro et le nom du module. Une recherche accepte les deux. La formation, l’année et la période restent visibles. À la première visite, proposer « Choisir ma classe » et « Attribuer une fiche ».

| Vue | Question du professeur | Action directe |
|---|---|---|
| Suivi de la fiche | Qui travaille, qui a rendu, qui a besoin d’aide ? | Ouvrir une ligne, aider, débloquer ou corriger. |
| Compétences | Quel objectif pose encore problème ? | Lire les preuves, observer un geste ou préparer une reprise. |
| Attributions | Qu’ai-je donné à cette classe ? | Retrouver une fiche, prolonger, dupliquer ou archiver. |
| Mes classes | Qui a accès à quel module ? | Vérifier les comptes, les groupes et les rattachements. |

**Deux départs pour la même action.** Le bouton « Attribuer » du catalogue reprend la fiche choisie. Le bouton « Attribuer une fiche » du suivi reprend la classe et le module. Les deux ouvrent le même écran de vérification. Revenir à la liste conserve les filtres et la position.

### Ce que voit l’élève

L’élève ouvre **Mes fiches** avec son compte scolaire. Il retrouve les tâches de ses modules, la prochaine échéance et ses retours. Chaque fiche propose une action principale parmi « Commencer », « Continuer » et « Voir mon retour ». Le détail de « Mes progrès » indique un exemple réussi et la prochaine action utile.

### Pendant le cours et à la maison

En classe, le professeur suit les réponses qui arrivent et peut projeter la progression collective. À la maison, chacun avance dans son entraînement et reprend le travail enregistré. Le suivi nominatif reste réservé aux adultes chargés du groupe. Figaro et les jeux anonymes restent indépendants. Aucun score de partie ne valide une compétence scolaire.

**Critère de simplicité.** À partir d’une classe et d’une fiche existantes, un professeur doit réussir une attribution en moins d’une minute sans aide lors de l’essai pilote. Un élève doit retrouver sa prochaine fiche dès la connexion.

## 2. Ce que le projet permet déjà

L’application possède un espace d’évaluations en ligne. La refonte poursuit ce parcours et conserve les fiches, les questions, les calculs et les copies existantes. Les constats suivants se rapportent à la base examinée dans le dépôt, révision `2f3ff311e`.

| Élément actuel | Limite constatée | Évolution attendue |
|---|---|---|
| Catalogue et publication d’une fiche d’évaluation | Une seule publication par fiche source. | Séparer la version du document et chaque attribution à un public. |
| Espace élève et identifiants locaux | Le nom de connexion actuel exclut le signe @. | Relier le profil à une identité scolaire vérifiée. |
| Liste des évaluations publiées | La publication ouvre largement la liste aux élèves de l’espace. | Exiger une ligne de destinataire pour chaque accès. |
| Tableau du professeur | Les copies commencées apparaissent après actualisation. | Montrer tous les destinataires immédiatement et synchroniser les changements. |
| Une tentative par élève et évaluation | Une reprise risque de remplacer la première copie. | Numéroter les passages et conserver chaque rendu. |
| Validation et points | Le suivi perd des informations sur le module et l’objectif. | Garder le lien entre chaque réponse et le critère travaillé. |

### Où intervenir dans le dépôt

- Les écrans se trouvent dans `src/logistique-online/`. Reprendre TeacherPage, StudentsPanel, StudentPage et Question. Conserver les routes actuelles et les liens du catalogue.
- Examiner `prepare.ts` et `model.ts` avec les sources de `src/logistique/`. Le générateur possède déjà des identifiants, des révisions, des objectifs et des critères utilisables.
- Dans `api/fiches/src/`, revoir les accès de `logistique-online.ts` et `logistique-students.ts`. La migration `0008_logistique_online.sql` décrit les tables historiques. Ajouter une migration ultérieure.
- Vérifier les droits de création de fiches, de gestion des élèves et d’évaluation séparément. Les accès globaux historiques du personnel doivent être contrôlés aussi sur les anciennes routes.

### Limite du périmètre

La première livraison concerne la logistique AFP et CFC. Le catalogue imprimable doit continuer à fonctionner sans compte élève. Les résultats TCF et TCM, le jeu en classe et les banques des autres domaines ne changent pas.

## 3. Compte scolaire et autorisations

### Relier le bon élève à la bonne personne

1. Le responsable inscrit l’élève dans une classe avec son adresse scolaire. Le dossier reçoit un identifiant interne durable et le statut « Compte à confirmer ».
2. L’élève choisit « Mon compte scolaire ». Privilégier la connexion institutionnelle si l’établissement fournit un service autorisé. Confirmer avec le service informatique le fournisseur, les attributs fiables et les modalités de déconnexion.
3. Le serveur vérifie la réponse du fournisseur, son destinataire, sa validité et l’adresse certifiée. Accepter le domaine exact **edu.vs.ch**. Une adresse saisie à la main ou une simple terminaison de texte ne prouve aucune identité.
4. Relier une seule identité vérifiée à un seul dossier autorisé. Garder comme clé stable le fournisseur et l’identifiant de la personne. Tout conflit, changement de titulaire ou double dossier demande un contrôle humain.

Si la fédération est indisponible, prévoir un lien nominatif à usage unique et à durée courte seulement si l’établissement l’autorise. Sans moyen de vérification approuvé, rester sur des comptes de test. ClairFLE ne demande jamais le mot de passe de la messagerie scolaire.

| Profil | Droits proposés |
|---|---|
| Élève | Voir ses attributions, écrire dans sa tentative ouverte et lire ses retours publiés. |
| Professeur responsable | Agir sur ses classes et modules autorisés. Créer une attribution si la fiche lui est accessible. |
| Collègue délégué | Suivre, observer ou corriger selon une délégation explicite limitée dans le temps. |
| Gestionnaire des élèves | Inscrire et retirer des membres. La consultation des copies requiert un droit pédagogique distinct. |
| Administration technique | Gérer la configuration et les incidents. Tracer les accès exceptionnels dûment autorisés. |

### Contrôles permanents

Conserver la connexion du personnel distincte. Croiser le rôle, la classe, le module, l’attribution et l’action à chaque requête. Retirer un droit coupe l’accès dès le contrôle suivant, y compris pour les téléchargements et les flux ouverts. Le message « Accès indisponible. Demande à ton professeur de vérifier ton compte. » évite de révéler la liste des inscrits.

## 4. Classes, groupes et modules

### Préparer l’année

Créer une classe avec un nom court, une formation, une année scolaire et des professeurs responsables. Proposer les modules du programme de cette année. Le professeur peut filtrer, activer un module ou constituer un groupe d’atelier. Un élève peut suivre plusieurs modules et appartenir à plusieurs groupes.

| Niveau | Exemple fictif | Règle de participation |
|---|---|---|
| Classe | L1 · CFC · 1ʳᵉ année | Regroupe les élèves inscrits sur une période donnée. |
| Module | 308 · Les contrôles de quantités | Identifie le contenu étudié et les objectifs à suivre. |
| Groupe | Atelier A · 3 élèves | Sélection rapide au sein des effectifs autorisés. |
| Individu | Elias D. | Peut recevoir une reprise ou une prolongation personnelle. |

### Ajouter les élèves

**Saisie directe ou import contrôlé.** Accepter un fichier CSV avec prénom, nom, adresse scolaire et, si utile, groupe et code du module. La classe sélectionnée reste visible. Permettre de choisir les colonnes. Ne demander ni date de naissance, ni adresse privée, ni mot de passe.

1. Prévisualiser les ajouts, les inscriptions déjà présentes et les erreurs par numéro de ligne. Retirer les espaces parasites. Comparer les domaines sans tenir compte des majuscules.
2. Distinguer doublon exact, homonyme, adresse déjà liée et module inconnu. Proposer la correction ou l’exclusion de chaque ligne. Aucune fusion sur le seul prénom et nom.
3. Confirmer le total puis enregistrer une seule fois. Réimporter le même fichier conserve les dossiers. Montrer les comptes en attente avant toute attribution. Effacer le fichier temporaire après traitement.

### Quand l’effectif change

Un nouvel élève reçoit les travaux futurs choisis. Afficher les fiches en cours et proposer « Ajouter à ces fiches » avec une nouvelle échéance si nécessaire. Un départ suspend l’accès au groupe et aux nouvelles tâches. Pour les copies existantes, appliquer les droits de consultation et d’archivage décidés par l’école.

**Exemple.** Un professeur sélectionne L1, l’atelier A et Elias. Si tous appartiennent à L1, le récapitulatif annonce 6 destinataires uniques. Un changement de groupe le lendemain ne crée ni nouvelle copie ni suppression.

## 5. De la fiche à l’objectif de formation

### Reprendre le travail déjà préparé

Le professeur choisit une fiche enregistrée ou compose une fiche dans le générateur avant de revenir au suivi. Conserver le tirage, les valeurs, les unités, les photos, les tableaux, les consignes, les points et les variantes de réponse. Pour un double A5, faire choisir la moitié et afficher son aperçu. Une question répartie sur deux pages imprimées ne compte qu’une fois.

La première version accepte les fiches compatibles avec l’évaluation en ligne. Présenter avant diffusion le nombre de réponses attendues, les supports et chaque élément incompatible. Proposer « Modifier la fiche » ou « Garder comme support papier ». Aucune disparition silencieuse d’un exercice.

| Contenu | Préparation attendue |
|---|---|
| QCM, texte, calcul | Garder l’ordre des choix et les unités. Définir le barème et le type de correction. |
| Tableau et sous-questions | Partager le support et identifier chaque réponse séparément. Vérifier la somme des points. |
| Théorie ou document | Afficher comme ressource de lecture autorisée, sans point ni réponse à saisir. |
| Graphique non compatible, geste en atelier | Prévoir un support hors écran et une grille d’observation. Signaler les limites avant diffusion. |
| Question modifiée ou libre | Exiger la relecture du corrigé et la confirmation de l’objectif. |

### Conserver la trace de ce qui est évalué

Pour chaque question, garder les champs utiles de `logistiqueSource` et `logistiqueAssessment`, la révision, le module, le critère, l’objectif identifié et les éventuels supports privés. Une question sans correspondance confirmée peut compter dans la note si son barème est validé. Elle reste hors du bilan d’acquisition.

**Exemple multimodule.** Une même histoire demande de rapprocher un bon de livraison au 303, de calculer un stock au 312 et de préparer une commande au 601. Le professeur voit une fiche et trois contributions séparées. Une erreur de stock ne dégrade pas automatiquement les deux autres objectifs.

Le pilote conserve les limites du service actuel, soit **1 à 80 questions** et **3 000 caractères par réponse**. Signaler les limites avant publication et dans la zone de saisie. Pour les ressources protégées de la procédure de qualification, contrôler les droits sur chaque support.

### Figer la version

Au dernier aperçu, créer une version datée et immuable. Garder le corrigé côté serveur. Les mises à jour de la banque ou du catalogue s’appliquent aux futures versions. Si une erreur est découverte après distribution, documenter la rectification et relire les copies touchées.

## 6. Attribuer une fiche

1. **Choisir le travail.** Filtrer par module et fiche. Voir les objectifs couverts, les prérequis, le nombre de questions et le temps indicatif.
2. **Choisir les destinataires.** Classe entière, groupe ou sélection nominative. Pouvoir retirer un élève avant confirmation. Signaler les comptes non reliés.
3. **Vérifier et attribuer.** Afficher les noms, les dates, le mode, les éventuelles exceptions et l’aperçu élève. Confirmer une seule fois. Afficher le nombre de tâches créées et ouvrir le suivi.

![Maquette d’attribution. Le professeur vérifie le module, les objectifs et les destinataires avant de confirmer.](attribution.png)

### Choisir les conditions de travail

**Entraînement** par défaut. L’élève peut interrompre et reprendre. En **évaluation surveillée**, préciser avant le départ les conditions de sortie, l’aide autorisée et le nombre de passages. Une tentative par défaut. Les modalités de surveillance ne s’appliquent qu’à l’évaluation concernée.

Ouvrir immédiatement ou programmer. L’échéance est facultative. Proposer « Accepter avec mention en retard » ou « Fermer à l’heure prévue ». Les prolongations personnelles restent privées. Signaler les attributions identiques déjà actives.

**Confirmation.** Créer ensemble l’attribution et les destinataires. Un double clic retourne le même récapitulatif. L’élève voit la fiche dans son espace à l’ouverture. Aucune diffusion automatique par courriel dans le pilote.

## 7. Mes fiches sur téléphone et ordinateur

Afficher d’abord les tâches à poursuivre, puis les tâches à commencer par échéance. Regrouper les retours publiés dans « Corrigées ». Filtrer par module. Utiliser une phrase courte par consigne, des mots familiers et des boutons assez grands pour le téléphone.

![Vue mobile de Mia. Elle retrouve le module, la fiche reçue et l’action pour commencer.](eleve.png)

### Répondre sans perdre son travail

L’écran de travail affiche l’objectif, le support et le nombre de réponses enregistrées. Permettre de revenir à une question, d’agrandir une photo et de consulter le tableau sans perdre sa saisie. Distinguer « Enregistrement en attente », « Enregistré » et « Connexion interrompue ». Une réponse en attente ne rejoint pas le tableau du professeur.

### Rendre et retrouver le retour

« Rendre ma fiche » indique ce qui manque et ramène directement à la première réponse nécessaire. Demander confirmation puis afficher un reçu daté. Si le réseau coupe, consulter le reçu avant de réessayer. Après publication, montrer les points, la réponse de l’élève, l’explication, le retour du professeur et l’action suivante. Un bouton visible permet de se déconnecter du poste partagé.

## 8. États, échéance et reprise

**Distinguer trois choses.** L’attribution fixe la disponibilité du travail. Le destinataire indique qui est concerné. La tentative décrit ce que cette personne a réellement fait. Une ligne de destinataire existe avant la première ouverture de la fiche.

| État du travail | Déclencheur | Action possible |
|---|---|---|
| Programmé | L’heure d’ouverture est à venir. | Le professeur peut modifier la programmation. |
| À commencer | L’élève est destinataire sans tentative. | Commencer tant que l’accès est ouvert. |
| En cours | Une tentative a démarré. | Enregistrer, continuer ou rendre. |
| Bloqué | La surveillance suspend le droit d’écriture. | Demander de l’aide. Le professeur peut débloquer. |
| Prêt à reprendre | Une tentative bloquée a été autorisée à reprendre. | Rouvrir la même copie et ses réponses. |
| À corriger | Le serveur a confirmé le rendu. | Le professeur relit et prépare le retour. |
| Validée | La correction a été approuvée. | Publier maintenant ou à la date annoncée. |
| Dispensé ou retiré | Décision individuelle tracée. | Sortir des attendus et protéger l’historique. |

### Règles de temps

L’heure du serveur fait foi. Afficher les dates en heure suisse, zone **Europe/Zurich**. Stocker les instants en temps universel. Signaler les heures inexistantes ou ambiguës lors d’un changement d’heure. Autoriser le démarrage dès l’ouverture incluse. Accepter un rendu à l’instant de l’échéance inclus. Au-delà, appliquer l’exception de l’élève puis la règle de la fiche.

« En retard » complète l’état. Une copie rendue en retard reste rendue. À la fermeture stricte, conserver le brouillon et indiquer comment demander une prolongation. Aucun rendu automatique par défaut. « Fermer aux nouveaux départs » permet aux tentatives déjà commencées de continuer dans les délais. « Annuler » suspend tous les passages après confirmation et préserve les dépôts.

### Reprendre ou refaire

Une reprise après incident conserve le numéro de tentative. Refaire une évaluation crée un nouveau passage autorisé, sans écraser le rendu précédent. Une fiche de soutien constitue une nouvelle attribution reliée à l’objectif initial. Une dispense ou une absence ne génère jamais un zéro automatique.

## 9. Suivre les réponses en classe

### Un tableau qui aide à décider

Une ligne par destinataire, une colonne par question. Garder le nom et les en-têtes visibles au défilement. Afficher l’état, le nombre de réponses, les points validés et l’action utile. Une cellule comporte un signe et un texte accessible. Avant la correction, distinguer « Sans réponse » et « Enregistrée ». Après validation, distinguer aussi « Juste », « Partielle » et « À reprendre ».

Le professeur sélectionne le numéro d’une question en tête de colonne pour lire la question et son objectif. Il voit combien d’élèves ont répondu. Après correction, il peut comparer les choix, repérer une erreur fréquente et préparer une explication. Les réponses rédigées ne sont consultables que par le personnel habilité après la remise. Aucun classement public.

### Calculer des chiffres vérifiables

| Indicateur | Calcul dans le périmètre choisi | Exemple initial |
|---|---|---|
| Destinataires attendus | Personnes distinctes concernées, hors dispenses et retraits. | 6 élèves |
| Avancement | Réponses non vides confirmées sur les réponses attendues. | 24 sur 36 |
| Copies rendues | Personnes ayant un reçu, y compris les copies validées. | 3 sur 6 |
| À commencer | Destinataires sans tentative ouverte ni rendu. | 1 élève |
| À corriger | Copies rendues en attente de validation. | 1 copie |
| Restent à rendre | Attendus moins élèves ayant rendu. | 3 élèves |

Une réponse effacée réduit l’avancement. Un doublon de sauvegarde ne l’augmente pas. Un champ numérique à zéro constitue une réponse. Un champ vide ou composé d’espaces reste vide. Plusieurs passages ne multiplient pas le nombre de destinataires. Montrer à part les deuxièmes passages demandés.

Le filtre « En cours » réduit les lignes sans changer le total de la fiche. Un filtre de module recalcule les réponses sur les seules questions du module. Une fiche multimodule reste une remise unique. Afficher « Aucun travail attendu » si le dénominateur est nul.

### Projeter sans exposer les résultats

« Projeter » ouvre une vue collective séparée, limitée au nombre de fiches rendues et à une consigne. Masquer aussi ce total par défaut pour moins de 5 destinataires. Ne transmettre à cette vue aucun nom, compte, note, commentaire ni liste individuelle. Quitter la projection sur un écran neutre avant de réafficher le suivi privé.

## 10. Corriger et donner un retour utile

### Une file de copies à traiter

Ouvrir « À corriger » pour la classe ou le module. Afficher côte à côte l’énoncé, le support, la réponse, les éléments attendus et les points possibles. Sur téléphone, les empiler dans le même ordre. Enregistrer un brouillon de correction, passer à une autre copie et retrouver la première au même endroit.

| Réponse | Assistance du système | Décision du professeur |
|---|---|---|
| QCM à réponse unique | Comparer les identifiants de choix. | Vérifier l’énoncé et les éventuelles ambiguïtés. |
| Nombre et unité | Reconnaître les séparateurs décimaux et les conversions autorisées. | Fixer unité, tolérance et arrondi avant attribution. |
| Réponse ouverte | Présenter les critères et les exemples acceptables. | Accepter une formulation équivalente, justifier les points partiels. |
| Geste professionnel | Afficher les étapes observables de la grille. | Consigner l’observation, la date et ce qui reste à exercer. |

Une réponse incertaine rejoint la file de relecture. Les réponses modèles restent des exemples. Pour une question neutralisée, exiger un motif, recalculer le maximum de toutes les copies concernées et retirer la preuve correspondante. Conserver le détail d’origine.

### Points, note et publication

Afficher la somme des points obtenus et le maximum. Respecter le calcul existant de la note sur 6 pour une évaluation. **Note = 1 + 5 × points obtenus / maximum**, avec points compris entre zéro et le maximum. Pour 3 points sur 4, la note vaut 4,75 sur 6. Sans maximum positif, afficher « Sans note ». En entraînement, privilégier les points et le retour.

« Valider » vérifie chaque question, fige la correction et rend ses preuves utilisables. « Publier » donne accès au retour individuel. La publication peut suivre immédiatement la validation, comme dans la maquette, ou attendre la fin du groupe. Avant publication, aucun corrigé ne doit parvenir au navigateur élève.

### Exemple de retour

« Tu as bien compté les cartons. Pour mesurer le diamètre de la vis, choisis le pied à coulisse. Essaie les deux questions sur les outils. » Une correction modifiée crée une nouvelle version motivée et datée. Avertir l’élève dans son espace lorsque son retour change.

## 11. Vérifier les acquis par objectif

### Relier une compétence à des preuves

Une compétence regroupe des objectifs observables. Chaque objectif comporte un identifiant durable, un module, une version, un libellé compréhensible par l’élève, les critères de réussite et le type de preuve requis. Conserver le lien vers le référentiel de la formation quand il a été vérifié. Une proposition issue de la banque reste à confirmer par le responsable pédagogique.

![Bilan privé par objectif. Un clic sur un état montre les réponses qui le justifient et les gestes à observer.](competences.png)

### Règle proposée pour le pilote

Pour une même version d’objectif, retenir les deux questions distinctes prévues dans la dernière série admissible validée. Refaire la même question ne crée pas une deuxième preuve. Cette règle de départ doit être approuvée pour chaque objectif suivi.

| État | Condition | Action proposée |
|---|---|---|
| Non évalué | Moins de deux preuves exploitables. | Recueillir les preuves manquantes. |
| À renforcer | Aucune réponse juste sur les deux. | Réexpliquer avec un exemple. |
| En cours | Une réussite, ou geste observé à refaire. | Exercer le point précis. |
| À observer | Deux réussites, geste obligatoire encore inconnu. | Observer en atelier. |
| Acquis | Deux réussites et tout geste exigé confirmé. | Proposer une application différente. |

## 12. De la difficulté à la prochaine tâche

### Cas complet du module 308

La fiche « Compter, mesurer et peser » comprend six questions. Les deux premières portent sur les lots, les deux suivantes sur le choix de l’outil et les deux dernières sur la tare. Dans cet exemple, seul le troisième objectif requiert une observation pratique.

| Étape | Ce que voit le professeur | Décision |
|---|---|---|
| Noé rend sa fiche | 6 réponses enregistrées, correction en attente. | Relire les choix et commenter. |
| La copie est validée | 5 sur 6. Lots acquis, outils en cours, tare à observer. | Donner deux exercices sur le choix de l’outil. |
| Noé travaille en atelier | Il pose le bac vide, fait la tare et vérifie le zéro. | Enregistrer la réussite du geste. La tare passe à « Acquis ». |
| Noé réussit la reprise | 2 sur 2 en entraînement ciblé. | Garder le premier bilan. Préparer une vérification avec de nouvelles situations. |
| Nouvelle vérification | Deux choix d’outils corrects dans une série validée. | Mettre à jour cet objectif et conserver les autres. |

### Du suivi individuel au bilan de classe

Dans « Compétences », filtrer par élève, objectif ou état. Ouvrir une case pour lire la série retenue, les critères, les réponses, l’éventuelle observation et les essais antérieurs. Montrer ce qui a changé depuis la dernière validation. Un retour en arrière reste visible et peut donner lieu à une nouvelle observation.

**Exemple de lecture.** Sur 6 élèves attendus, 4 ont assez de preuves et 3 ont acquis l’objectif. Afficher « 4 sur 6 évalués » et « 3 sur 4 évalués ont réussi ». Les 2 autres restent à évaluer. Pour le module entier, afficher les objectifs acquis sur les objectifs requis et ceux encore sans preuve.

### Préparer une reprise

« Exercer à nouveau » présélectionne les élèves « En cours » et « À renforcer ». Le professeur vérifie les personnes, choisit des questions équivalentes et confirme. Pour « À observer », proposer une liste d’atelier. Pour « Non évalué », rechercher d’abord la cause. Une aide ciblée compte dans l’activité, sans remplacer le dernier bilan.

## 13. Règles de preuve et historique

### Définir une règle avant de donner le travail

Le responsable du module choisit les objectifs obligatoires, les critères indispensables, le nombre de questions et les observations requises. Pour une question à points partiels, préciser à partir de quel résultat le critère est satisfait. Une valeur non définie exige une appréciation explicite. Dater et conserver chaque version de la règle.

- Une série admissible est une vérification annoncée, avec objectifs et critères confirmés. Une fiche d’entraînement peut fournir un repère pédagogique annoncé comme tel. Une reprise guidée avec les mêmes réponses reste hors bilan.
- Compter une réponse validée une seule fois par objectif. Rattacher une question à un objectif principal et, si nécessaire, à des critères secondaires explicites. Ne jamais additionner plusieurs fois ses points.
- Si la nouvelle série est incomplète, afficher « Preuves à compléter » et conserver la dernière décision complète avec sa date. Sans décision antérieure, afficher « Non évalué ».
- Choisir la dernière série complète selon l’ordre de validation, même si les fiches ont été attribuées dans un autre ordre. En cas de correction révisée, remplacer les preuves concernées et recalculer dans l’ordre d’origine.

### Une compétence professionnelle demande parfois un geste

Une photo d’un engin permet de vérifier son identification. La conduite exige une observation spécifique. La grille précise le matériel, le geste attendu, le résultat observable, l’auteur et la date. Distinguer « Non observé », « Réussi » et « À refaire ». Un critère de sécurité obligatoire non satisfait empêche la validation de l’ensemble.

Pour un exercice pratique sans QCM, prévoir une règle propre à la grille. Chaque observation requise doit être enregistrée par un adulte habilité. La règle des deux questions du pilote concerne les objectifs écrits ou mixtes qui l’ont adoptée.

### Décision du professeur

Une compétence est proposée comme acquise lorsque tous ses objectifs obligatoires et tous ses critères critiques sont satisfaits. Afficher les éléments manquants. Le professeur confirme ou motive une révision. Distinguer l’indication pédagogique et toute certification officielle. Une nouvelle version de référentiel ne transforme pas rétroactivement les acquis. Une correspondance entre versions doit être approuvée.

## 14. Bilans, confidentialité et conservation

### Trois sorties pour trois usages

| Document | Contenu attendu | Accès |
|---|---|---|
| Bilan individuel PDF | Module, période, travaux rendus, objectifs, exemple de réussite, prochaine étape et date de révision. | Élève concerné et personnel habilité après publication. |
| Tableau de classe CSV | Une ligne par élève, module et objectif. État, nombre de preuves, dernière validation, observation en attente et reprise prévue. | Professeur autorisé, dans les limites de sa classe et de ses modules. |
| Synthèse de séance | Avancement collectif, notions à reprendre, liste des questions à expliquer. | Vue privée du professeur. Pour la projection, limiter au total autorisé. |

Indiquer les filtres, la date de génération, les définitions et les effectifs. Une case vide ne signifie pas zéro. Retirer par défaut les adresses, les commentaires et les textes libres de l’export de classe. Protéger les cellules susceptibles d’être interprétées comme formules par le tableur. Vérifier l’accès au téléchargement, imposer une expiration et journaliser l’export.

### Conserver le strict nécessaire

Garder séparément identité scolaire, inscriptions, réponses, décisions et journaux techniques. Aucun mot de passe scolaire, contenu de frappe intermédiaire, suivi publicitaire, capture d’écran du poste ou enregistrement vidéo. Une perte de connexion n’est pas une preuve de fraude. Limiter les journaux aux événements nécessaires au fonctionnement et à la justification des décisions.

**Proposition à confirmer avec l’établissement.** Supprimer le fichier d’import après traitement. Fermer les sessions des appareils partagés à la déconnexion. Purger les liens temporaires après utilisation ou expiration. Archiver les classes à la fin de l’année. Définir avec les responsables les durées distinctes des brouillons, copies, notes, observations, sauvegardes et traces.

### Avant toute classe réelle

Faire valider les finalités, les informations remises aux élèves, les droits d’accès et de rectification, l’hébergement, les prestataires, les transferts éventuels et les durées applicables en Valais. Prévoir une personne de contact et la procédure de traitement des incidents. Une correction d’identité doit préserver les bonnes copies. Une demande de rectification d’un résultat passe par la procédure de révision tracée.

## 15. Données et synchronisation

### Objets à ajouter au service existant

| Ensemble | Relations et garanties principales |
|---|---|
| Identités et effectifs | Un profil durable, identités vérifiées uniques, inscriptions datées, modules et délégations avec périmètre. |
| Versions et questions | Une fiche source donne plusieurs versions. Chaque question garde une clé stable dans sa version, son support et sa correspondance pédagogique. |
| Attributions | Une version peut être attribuée plusieurs fois. Unicité du couple attribution et élève. Conserver les exceptions individuelles. |
| Tentatives et réponses | Unicité par destinataire et numéro de passage. Réponse liée à une question de la bonne version. Numéro de révision et reçu unique. |
| Corrections et preuves | Versions de correction, critères, observations et auteur. Relier chaque décision à sa règle, ses preuves et sa date. |
| Journal et reprise | Identifiant d’opération, auteur, cible, instant, résultat et motif si requis. Séparer les données sensibles des traces techniques. |

### Contrats attendus

Étendre le service `/logistique-en-ligne`. Séparer les réponses envoyées au professeur et à l’élève. Le serveur déduit l’identité de la session. Une requête élève ne peut jamais choisir le dossier d’une autre personne. Réserver au personnel les opérations d’attribution, de déblocage, de correction et de publication.

1. Prévisualiser puis créer une attribution avec une clé d’opération unique. Contrôler à nouveau les droits, les destinataires et la version avant écriture.
2. Commencer ou reprendre. Sauvegarder les réponses avec une révision croissante. Refuser une écriture périmée et proposer de relire la dernière version. Un envoi répété du même rendu renvoie son reçu.
3. Lire le tableau initial puis seulement les modifications depuis la dernière révision connue. Si une révision manque, recharger le périmètre concerné. Afficher l’heure de synchronisation.
4. Valider une copie et enregistrer ses preuves de façon cohérente. Recalculer uniquement les objectifs concernés. La publication décide de la visibilité du corrigé.

**Cibles du pilote.** Pour 30 élèves et 2 professeurs simultanés, viser 95 % des sauvegardes confirmées en 2 secondes et 95 % des mises à jour visibles en 5 secondes. Mesurer sur le réseau scolaire. Au-delà de 15 secondes sans actualisation, signaler un suivi potentiellement périmé et proposer « Actualiser ».

## 16. Passage au pilote et critères de décision

### Préserver les anciennes copies

1. Sur une base de test anonymisée, relever les comptes, fiches, rendus, corrections et états. Créer les nouvelles tables sans modifier la migration historique. Ajouter un contrôle de santé spécifique au schéma et aux autorisations.
2. Reproduire chaque publication historique en version et attribution. Reprendre les tentatives existantes et leurs destinataires vérifiés. Mettre à part les dossiers ambigus. Ne déduire aucun destinataire de l’ancienne visibilité globale.
3. Rapprocher les totaux et les contenus, relancer la migration et vérifier l’absence de doublons. Un ancien résultat sans correspondance vérifiée reste consultable selon les droits et hors du calcul des acquis.
4. Filtrer les anciennes routes avant l’ouverture. Activer par classe. En cas d’incident, suspendre les nouvelles écritures, rapprocher les reçus et revenir au dernier état sûr en conservant le filtrage et les rendus confirmés.

### Organiser deux essais

**Essai 1 · Travail de classe.** Attribuer le module 308 à six profils fictifs. Passer sur téléphone, enregistrer, interrompre, rendre, corriger, observer puis cibler la reprise. Vérifier les trois vues avec l’élève et le professeur.

**Essai 2 · Évaluation surveillée.** Utiliser deux classes séparées et une fiche 307 et 308. Tester un refus d’accès, une déconnexion, un déblocage, une prolongation, un incident réseau, la publication différée et une rectification. Comparer résultats, preuves et impressions.

### Autoriser l’ouverture

Le plan de recette associé décrit **11 lots et 46 contrôles**. Pour ouvrir le pilote, exiger la validation des droits scolaires, du périmètre des données et des règles pédagogiques, la réussite des contrôles prioritaires et une procédure de secours testée. Prévoir une alternative imprimée et la possibilité de reprendre une copie bloquée.

**Motifs de suspension immédiate.** Accès à la copie d’un autre élève, fuite d’un corrigé, rendu perdu ou compté deux fois, compétence déclarée acquise sans preuves suffisantes. Corriger et rejouer les scénarios touchés avant réouverture.

La maquette couvre les décisions de navigation et des exemples de calcul sur un seul appareil. Le service d’identité, les sessions réelles, les droits côté serveur, la migration et la charge doivent être vérifiés séparément.
