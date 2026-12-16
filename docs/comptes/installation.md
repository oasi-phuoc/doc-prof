# Comptes créés par l’administrateur

Les comptes personnels sont créés depuis **Catalogue → Comptes enseignants**, avec le compte administrateur existant. Son mot de passe reste inchangé. Il n’y a plus d’inscription publique, de confirmation par e-mail ni de dépendance à Resend. Aucun domaine d’expédition n’est nécessaire.

## Créer un compte

1. Ouvrir **Comptes enseignants** avec l’accès admin.
2. Saisir le prénom, le nom et l’adresse professionnelle `@admin.vs.ch` de la personne. Cette adresse sert d’identifiant ; l’application ne prétend pas en vérifier la propriété.
3. Choisir un mot de passe de 8 à 128 caractères avec au moins une majuscule, une minuscule, un chiffre et un caractère spécial. Le saisir une seconde fois.
4. Cocher chaque domaine à autoriser. Toutes les cases sont décochées au départ. Vous pouvez créer le compte sans domaine et lui en attribuer plus tard.
5. Cliquer sur **Créer le compte**. Le compte est actif immédiatement. Communiquer directement à la personne son adresse de connexion et le mot de passe choisi ; l’application n’envoie aucun e-mail.

La personne utilise ensuite **Mon compte** sur la page de connexion. Un compte sans domaine peut se connecter et voit un message qui l’invite à contacter l’administrateur. Avec des domaines attribués, la personne retrouve ses propres fiches dans les domaines autorisés, et le nom du profil sert de nom d’enregistrement. L’administrateur peut ajouter ou retirer chaque domaine. Les droits du serveur changent immédiatement et les domaines affichés dans le navigateur sont actualisés à la prochaine connexion.

Dans **Comptes enseignants → Accès aux fiches pour le compte Full**, cliquez sur **Afficher les fiches** puis sur **Donner l’accès Full** à côté de la fiche personnelle à partager. Le compte Full peut alors l’ouvrir dans le **Catalogue des fiches** si tous ses domaines sont autorisés. Le propriétaire garde la possibilité de modifier la fiche. L’administrateur peut retirer le partage au même endroit.

## Évaluations Logistique en ligne

Dans **Catalogue → Comptes enseignants et élèves**, l’administrateur choisit le rôle du compte enseignant et les droits de créer des fiches ou de gérer les comptes élèves. Le droit **Créer et gérer les comptes élèves** ouvre cette section aux enseignants autorisés. Les enseignants qui ont accès au domaine **Logistique Évaluation** peuvent publier et superviser les évaluations. Les administrateurs peuvent gérer les évaluations et les comptes.

Enregistrez une fiche dans **Logistique Évaluation**, puis ouvrez **Catalogue → Évaluations Logistique en ligne** pour la publier. Les élèves ouvrent **Connexion élève** et utilisent leur identifiant personnel. Ils disposent d’un seul passage par évaluation. Un changement de fenêtre ou d’onglet bloque la copie. L’enseignant peut la débloquer depuis **Voir les copies**. Après le rendu, le corrigé et la note s’affichent pour l’élève une fois la copie validée.

Avant de déployer le Worker, appliquez `0008_logistique_online.sql` à la base D1 `clairfle-fiches` avec `npm run db:apply` depuis `api/fiches`. La migration ajoute les droits des enseignants, les comptes et sessions élèves, les évaluations publiées et les copies. Après déploiement, vérifiez l’indicateur `logistiqueOnlineSchemaReady` sur `/health`.

Les mots de passe ne sont ni renvoyés par l’API ni enregistrés en clair : dérivation PBKDF2-SHA256 avec un sel aléatoire par utilisateur et 100 000 itérations. Les sessions durent sept jours et sont révocables à la déconnexion ; seuls leurs condensats sont stockés dans D1. Cinq échecs de connexion bloquent le compte quinze minutes. La création des comptes et la modification des accès exigent le rôle administrateur côté serveur.

## Activation du serveur

Le 26 novembre 2026, la recette en production a confirmé que l’API du Worker accepte la création par l’administrateur et rejette les demandes invalides, les doublons et les créations sans droits. Les deux comptes synthétiques ont pu se connecter et enregistrer leurs fiches. La lecture croisée a été refusée et les sessions ont été révoquées à la déconnexion. Les trois migrations D1 étaient appliquées. Les comptes et fiches synthétiques ont été supprimés après la vérification. Le [suivi de la refonte du mode Libre](../mode-libre/avancement.md) récapitule cette recette.

Un test Chrome sur le site de production a également vérifié la connexion administrateur, la création d’un compte depuis **Comptes enseignants** et la connexion de ce compte depuis **Mon compte**. Le compte de recette a été supprimé ensuite.

Dans **Workers & Pages → clairfle-fiches → Settings → Builds**, utiliser :

| Réglage | Valeur |
|---|---|
| Branche de production | `main` |
| Root directory | `api/fiches` |
| Build command | `npm ci` |
| Deploy command | `npm run deploy` |

Un build lancé depuis la racine avec `npm run build` construit l’interface du site. Le Worker des comptes doit exécuter `api/fiches/src/index.ts`, avec la liaison D1 `DB` définie dans `api/fiches/wrangler.toml`. La commande `npm run db:apply` applique les migrations générales. Le build Cloudflare de production tente également la migration ciblée des résultats.

Depuis `api/fiches`, avec un accès Cloudflare autorisé :

```sh
npm ci
npx wrangler login
npx wrangler d1 migrations list clairfle-fiches --remote
npm run db:apply
npm run deploy
```

Conserver les secrets existants `ACCESS_ADMIN`, `ACCESS_FULL` et `ACCESS_PARTIAL`. Aucun secret Resend n’est nécessaire. Le site conserve son URL d’API : `VITE_FICHES_API_URL=https://clairfle-fiches.phuoc-van.workers.dev`.

Ces secrets d’accès du Worker doivent correspondre aux mots de passe des accès existants du site : `ACCESS_ADMIN` à `VITE_ACCESS_ADMIN`, `ACCESS_FULL` à `VITE_ACCESS_FULL`, et `ACCESS_PARTIAL` à `VITE_ACCESS_PARTIAL`. Ils se règlent dans **Variables and Secrets**, de type **Secret**, sans en publier les valeurs. Le jeton de gestion `CLOUDFLARE_API_TOKEN` sert aux outils de déploiement ; ce n’est pas un mot de passe de l’application et il n’est pas requis dans les variables d’exécution du Worker.

**Attention à la section choisie :** Cloudflare n’injecte pas automatiquement les **Build variables** dans le Worker. Pour utiliser la variable `ACCESS_ADMIN` déjà configurée dans le build de ce projet, `npm run deploy` appelle désormais `api/fiches/deploy.mjs` : il transmet les valeurs de build non vides `ACCESS_ADMIN`, `ACCESS_FULL` et `ACCESS_PARTIAL` à `wrangler secret bulk`, puis déploie le Worker. Les valeurs passent par l’entrée standard JSON, sans être écrites dans un fichier ou les arguments de commande. Les messages du script n’affichent que les noms des variables. Le jeton de build doit autoriser la modification des secrets du Worker ; une synchronisation refusée interrompt le déploiement.

Seules les clés fournies sont mises à jour : les secrets absents des variables de build restent conservés, et aucun identifiant de gestion Cloudflare n’est copié dans les secrets de l’application. Les valeurs non vides contenant un espace en début ou fin font échouer la commande avec un message indiquant le nom de la variable à corriger. Une commande comportant des options, notamment `npm run deploy -- --dry-run`, transmet ces options à Wrangler et conserve les secrets distants, afin de ne pas modifier la production pendant une simulation ou un déploiement vers une autre cible.

L’autre possibilité reste d’ajouter le secret au Worker dans **Settings → Variables and Secrets**, en dehors de **Builds**. Si une variable de build du même nom est aussi présente, sa valeur sera remise dans le Worker au prochain déploiement sans options : choisir où gérer la valeur pour garder ces deux réglages cohérents. Les tests du script se lancent avec `node tests/interactive/fiches-deploy.test.mjs` ; ils couvrent neuf cas de transfert, conservation, échec, confidentialité et simulation.

### Activer Résultats TCF et TCM depuis un poste local

Dans **Résultats → Saisie des points**, les flèches déplacent le curseur entre les cases et Entrée descend d’une ligne. La note sur 6 se calcule quand tous les points sont saisis (`1 + 5 × points obtenus / points maximum`). Dans **Progression**, choisissez des sessions TCF ou TCM, puis filtrez la sélection par classe, niveau ou élève. Les écarts comparent des résultats complets d’une session sélectionnée à la précédente. Les listes de candidats s’importent et s’exportent en CSV ou Excel. Les comparaisons s’exportent en PDF, CSV ou Excel.

Depuis la racine du dépôt, sur la branche `main`, utilisez le compte Cloudflare qui gère le Worker `clairfle-fiches` et sa base D1 de production.

```bash
git pull --ff-only origin main
cd api/fiches
npm ci
npx wrangler login
npm run db:apply:resultats
npx wrangler deploy
curl -fsS https://clairfle-fiches.phuoc-van.workers.dev/health
```

La commande `npm run db:apply:resultats` applique la migration `0007_exam_results.sql` à la base D1 distante `clairfle-fiches`. Une relance conserve le dossier existant. Après le déploiement, vérifiez que `checks.examResultsSchemaReady` vaut `true`, puis ouvrez [Résultats](https://doc-prof.vercel.app/resultats) et connectez-vous avec un compte enseignant ou administrateur.

Le compte Full personnel retrouve le dossier Admin existant dans **Catalogue → Résultats**. Connectez-vous depuis **Mon compte** avec l’adresse professionnelle associée au rôle Full. Les comptes enseignants Partial retrouvent leur dossier personnel.

Dans **Saisie des points**, cliquez sur **À corriger** pour un élève ou sur **Confirmer les dépassements** pour plusieurs lignes. Vérifiez les valeurs, cliquez sur **Confirmer les points**, puis enregistrez. Le total conserve les points confirmés et la note reste sur 6.

### Contrôler la configuration du Worker

Après un déploiement réussi, ouvrir `https://clairfle-fiches.phuoc-van.workers.dev/health`. Ce contrôle public ne renvoie que des indicateurs et vérifie les colonnes par des requêtes `SELECT … LIMIT 0`, sans lire de données personnelles ni modifier de fiches.

| Indicateur de `checks` | Si la valeur est `false` |
|---|---|
| `adminAccessConfigured` | Le secret d’exécution `ACCESS_ADMIN` est absent ou vide sur ce Worker. |
| `databaseBound` | La liaison D1 `DB` manque. |
| `fichesSchemaReady` | La table des fiches ou une de ses colonnes nécessaires, dont `owner_id`, est indisponible. |
| `accountsSchemaReady` | Les tables des comptes ou sessions, ou leurs colonnes nécessaires, sont indisponibles. |
| `examResultsSchemaReady` | La migration des résultats doit être appliquée à la base D1 du Worker. |

La réponse porte `service: "clairfle-fiches"`. Le statut HTTP est 200 quand les contrôles des comptes et des fiches passent. Le champ `examResultsSchemaReady` confirme séparément l’activation des résultats. Une réponse 503 contenant ces indicateurs aide à diagnostiquer l’accès au Worker. Une réponse 404 indique que cette version de l’API n’est pas encore déployée à l’adresse consultée. Ces indicateurs ne vérifient pas la valeur du mot de passe, l’historique des migrations ni une création effective de compte : après un contrôle positif, poursuivre les vérifications de connexion et de sauvegarde décrites ci-dessous.

Lors d’une demande de gestion des comptes avec un mot de passe saisi, l’absence de `ACCESS_ADMIN` renvoie désormais une erreur de configuration explicite (503), au lieu de signaler un mauvais mot de passe. Un mot de passe incorrect reste refusé (401) ; aucune authentification n’est contournée.

La migration `0002_personal_accounts.sql` crée les utilisateurs, sessions et propriétaires des fiches. La migration `0003_admin_accounts.sql` retire uniquement la table des anciens liens de confirmation ; utilisateurs, sessions et fiches sont conservés. La colonne historique `verified_at` indique désormais l’activation lors de la création par l’administrateur. Les anciens comptes en attente ne sont pas activés automatiquement.

La migration `0005_fiche_access.sql` ajoute le partage Full en lecture. Pour activer le réglage sur D1, exécutez `npm run db:apply` depuis `api/fiches` avec un accès Cloudflare autorisé. Les fiches personnelles existantes sont privées par défaut.

Après déploiement : créer deux comptes depuis l’admin, vérifier leur connexion sans e-mail, enregistrer une fiche avec chacun, puis contrôler que chacun retrouve uniquement ses propres fiches. Vérifier aussi l’attribution et le retrait d’un domaine supplémentaire.

## Reprendre après un refus de mot de passe

Le message **« Le mot de passe n’est pas reconnu par la synchronisation »** correspond à un refus HTTP 401. Le navigateur efface alors le mot de passe de synchronisation refusé, tout en pouvant conserver l’accès administrateur à l’interface. Le message **« Saisissez votre mot de passe pour synchroniser les fiches »** indique que ce mot de passe n’est plus mémorisé ; il ne prouve pas une panne D1.

La page **Comptes enseignants** propose désormais **Confirmer l’accès administrateur** dans ces deux cas. Saisir le mot de passe administrateur puis cliquer sur **Accéder aux comptes** relance le chargement avec une vérification côté serveur. Si le refus intervient pendant une création, les champs restent saisis ; la création n’est pas rejouée automatiquement et exige un nouveau clic sur **Créer le compte**. Une autre solution reste de se déconnecter puis de revenir par **Admin / accès existant**.

Vérification de cette reprise : `node --test tests/interactive/accounts-auth-browser.mjs` couvre quatre scénarios navigateur (mot de passe absent, refus puis nouvelle saisie, création interrompue sans doublon, accès non administrateur refusé). Ce contrôle utilise une API simulée et ne remplace pas la vérification de production. Les comptes et sauvegardes ont également été vérifiés dans cette session avec un Worker et une D1 locaux isolés : 15 scénarios ont passé, dont la séparation des fiches, le retrait des droits et la persistance après redémarrage ; aucune donnée de production n’a été modifiée par ces tests.

Le SDK, le script de configuration et les variables Resend ont été retirés du projet. Si une clé avait été créée dans Resend, elle peut être révoquée ; aucun remplacement n’est nécessaire pour ce fonctionnement.
