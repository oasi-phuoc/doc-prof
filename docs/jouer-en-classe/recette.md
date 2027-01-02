# Recette du pilote Figaro

[Exigences et critères de réception](cahier-des-charges.md#validation) · [Suivi par lot et limites connues](suivi.md)

Ce document permet de reprendre les essais sur un autre poste. La réussite des tests locaux permet de préparer une séance encadrée. L’ouverture générale reste suspendue aux essais sur le matériel de classe et à la validation de l’API déployée.

## Rejouer les contrôles locaux

Depuis la racine du dépôt, utiliser Node 24 et les dépendances des deux projets. Sur une nouvelle copie, exécuter les deux commandes d’installation.

```sh
npm ci
npm ci --prefix api/fiches
```

Les tests de navigateur ouvrent Chromium depuis `/usr/bin/chromium`. Pour utiliser une autre installation, définir `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` avec le chemin de l’exécutable. Libérer les ports locaux 5191, 5194, 5220, 5221 et 5222. Aucune clé enseignant réelle n’est nécessaire.

```sh
git rev-parse HEAD
node tests/interactive/figaro-review.mjs
```

La commande lance les cinq groupes dans l’ordre et s’arrête au premier échec. Pour isoler un problème, passer un ou plusieurs noms de groupe, par exemple `node tests/interactive/figaro-review.mjs bibliotheque salle`. Les serveurs de test écoutent sur la boucle locale. Les fiches, les accès et les salles sont fictifs. La compilation du Worker en mode `--dry-run` et sa base SQLite temporaire restent locales.

| Groupe | Ce que le test rejoue | Point à contrôler en plus sur le terrain |
| --- | --- | --- |
| `moteur` | Catalogue autorisé, formats disponibles en FLE, copies, validation des réponses, tours, manches, sauvegardes, accès aux salles | Comparer les contenus avec les fiches utilisées pendant le cours |
| `classe` | Essai au clavier à 200 % de zoom CSS, quiz, Figaro, options, décomptes, documents, écoute, cartes A4, temps de réaction dans Chromium | Projection réelle, lisibilité à distance, son, impression à taille réelle |
| `bibliotheque` | Fiches simulées, copie de la fiche ouverte, absence de résultat, coupure du réseau à la reprise, stockage refusé, changement de version, sessions Logistique, perte des droits et retour vers les évaluations élèves | Utiliser deux comptes pilotes de droits différents et une vraie fiche en lecture seule |
| `salle` | Console, deux participants, invitation, reprise, défi local, Worker et saturation à 60 participants | Deux appareils physiques sur le réseau de l’école, API de préproduction et reconnexion |
| `retour` | Pilote désactivé dans Vite, jeu historique d’une fiche et boutons du générateur à 1 366 et 390 px | Répéter sur la version déployée de secours avec les droits réels |

Consigner la révision Git, la commande, les versions de Node et du navigateur et le premier échec éventuel. Ne pas joindre de jetons, d’adresse d’élève, de code actif ou de fiche privée au compte rendu. L’inventaire des supports FLE varie avec les ajouts des banques. Les absences sont à traiter dans la discipline correspondante.

## Essai encadré avant ouverture

[Grille interactive hors ligne](figaro/Essai-en-classe.html) · [Quatre pages A4 à imprimer](figaro/Essai-en-classe.pdf)

Télécharger la grille HTML et l’ouvrir dans le navigateur. Elle calcule les parcours autonomes et le 95ᵉ centile des vingt essais par appareil. Une ligne incomplète garde la décision en attente. Le navigateur n’envoie ni ne sauvegarde les relevés. Pour conserver les observations, imprimer ou enregistrer le PDF avant de fermer l’onglet. Sur papier, inscrire les mesures en millisecondes aux pages 2 et 3 et la décision à la page 4.

La commande `node tests/interactive/figaro-observation-browser.mjs --pdf` produit la grille vierge. Les observations simulées servent uniquement à tester les calculs. Ne pas les inscrire au compte rendu du pilote.

Utiliser une version de test réservée aux comptes pilotes. Tester les deux entrées du générateur avec les réglages par défaut. Le pilote est aussi accessible à un compte autorisé sur `/interactif/figaro`. L’indicateur de compilation contrôle les raccourcis du générateur et de la bibliothèque. Les droits du compte et les autorisations du serveur restent indispensables. Pour les téléphones, vérifier l’adresse de l’API Fiches, l’origine autorisée et la création d’une salle avec une clé enseignant de test.

### Contrôles bloquants

- [ ] **Droits.** Essayer un compte limité, un compte personnel, deux sessions Logistique et un élève déjà connecté à une évaluation. Tester le lien direct, une reprise après retrait de droits, la réouverture dans deux onglets et une fiche partagée en lecture seule. Seuls EVA et PQ sont proposés en logistique. Un compte sans autorisation ne voit ni le contenu ni sa correction.
- [ ] **Fidélité.** Comparer la fiche des salutations et un calcul personnalisé avant et après le jeu. Contrôler les valeurs, les choix, les supports et les corrections. Ajouter une question, annuler un nouveau tirage, passer du quiz à Figaro, reprendre et réviser. La fiche et son impression restent inchangées. Toute activité non jouée est signalée.
- [ ] **Enseignants.** Donner à cinq personnes découvrant le pilote la consigne « Lancez au tableau le quiz de votre fiche des salutations ». Ne pas aider. Noter la première action, les retours et la durée. Il faut au moins quatre réussites en moins d’une minute.
- [ ] **Apprenants.** Sur téléphone, proposer à cinq personnes de lancer l’essai, utiliser un indice, retrouver l’explication et rejouer la question. Au moins quatre terminent en autonomie. Demander ce que fera le dragon et ce que permettent deux énergies. Après correction, proposer une situation proche avec de nouvelles données. Distinguer l’apprentissage du résultat du combat.
- [ ] **Tableau et cartes.** Projeter en 1 366 × 768 et 1 920 × 1 080. Vérifier depuis le fond les lettres A à F, les formes et les figures. Tester une égalité, une question à revoir, le décompte manuel, le clavier et le contraste. Comparer les cartes imprimées à la palette choisie. Le bilan collectif ne donne aucun taux individuel.
- [ ] **Salle.** Connecter deux appareils par code et QR. Contrôler les réponses réseau et les descriptions accessibles avant chaque correction. Aucun corrigé futur, identifiant de source ou jeton enseignant ne doit être visible. Déconnecter puis reconnecter un participant après un vote accepté. Vérifier sa place et l’unicité du vote. Fermer la salle. Vérifier aussi le refus d’une création sans clé. Les QCM sont proposés par l’enseignant. Le serveur contrôle les références d’activités déclarées et les droits, sans certifier l’origine du texte reçu.
- [ ] **Incidents.** Couper le réseau au milieu d’une écoute préchargée, puis lors du chargement d’une nouvelle série. Tester pause, reprise, actualisation, double clic, nouvelle tentative et repli au tableau. Aucune question perdue, dépense doublée ou note inventée. Pour la séance à distance, vérifier aussi la restauration du service de test.
- [ ] **Fluidité.** Sur un poste de classe puis un téléphone d’entrée de gamme, faire vingt essais par appareil. Noter la connexion, le cache, le navigateur et les durées à froid et avec médias séparément. Une fois l’application chargée, trier les vingt résultats par durée croissante et prendre la 19ᵉ valeur. Viser moins de 2 s pour la première action, 150 ms pour le retour local et 500 ms pour la question préchargée suivante.

### Décision et retour

Pour chaque essai, renseigner une ligne. Laisser la décision en attente tant qu’une preuve manque.

| Révision et date | Matériel et réseau | Contrôle | Mesure ou observation | Décision et personne responsable |
| --- | --- | --- | --- | --- |
| À renseigner | | | | En attente |

En cas de fuite, d’accès indu, de modification de fiche, de tirage inattendu, de perte de question, de score doublé ou de commande inaccessible, arrêter l’essai. Noter les étapes puis ajouter un test de régression. Ne diffuser aucune nouvelle entrée jusqu’à correction et nouvel essai.

Pour retirer les raccourcis, reconstruire avec `VITE_FIGARO_PILOT=false`, puis vérifier les deux variantes du bouton et le parcours historique sur une fiche autorisée. Si le pilote direct ou le serveur est en cause, revenir aux versions applicatives et API validées avant l’essai. Conserver les données et les versions de sauvegardes. Vérifier l’ouverture d’une fiche et le refus d’une reprise incompatible sans écrasement. Consigner le résultat de ce retour avant toute ouverture progressive.
