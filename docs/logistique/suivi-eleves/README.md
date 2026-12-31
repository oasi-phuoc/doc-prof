# Suivi des élèves en logistique

**Attribuer une fiche, suivre les réponses et vérifier les acquis par module.** La maquette fonctionne avec une classe fictive sur un ordinateur. Les comptes scolaires, les données persistantes et les échanges entre appareils nécessitent encore le raccordement au service de l’école.

[Lire le cahier des charges](cahier-des-charges.md) · [PDF](Suivi-logistique.pdf) · [Word modifiable](Suivi-logistique.docx) · [Maquette HTML](maquette.html) · [Plan de livraison et 46 contrôles](recette.md)

![Suivi de six élèves sur une fiche du module 308](suivi.png)

## Essayer la maquette

Depuis GitHub, télécharger [maquette.html](maquette.html) avec le bouton de téléchargement du fichier brut. Ouvrir le fichier dans un navigateur. Tout est dans ce fichier. Utiliser uniquement des données fictives. L’actualisation de la page remet la simulation à zéro.

### Voir arriver les réponses

1. Dans le module **308**, sélectionner **Q2**. Cinq élèves ont répondu. Les choix détaillés concernent seulement les deux copies validées.
2. Fermer le détail. Choisir **Vue élève** puis **Mia E.** et **Commencer**.
3. Choisir **Suivi en direct**. Mettre les deux fenêtres côte à côte. Si le navigateur bloque la seconde fenêtre, utiliser **Vue enseignant** pour revenir au suivi.
4. Répondre aux six questions, rendre et confirmer. La classe passe de 24 à 30 réponses sur 36 et de 3 à 4 copies rendues sur 6.
5. Dans la première fenêtre, choisir **Vue enseignant**, puis **Corriger** sur la ligne de Mia. Écrire un retour, valider et le retrouver dans son espace élève.

### Vérifier un geste

Dans **Suivi de la fiche**, corriger la copie de Noé B. Ouvrir **Compétences**. Sélectionner **À observer** sur la ligne de Noé pour « Tarer une balance avant la pesée ». Simuler le geste réussi puis enregistrer. Seul cet objectif change. Le choix de l’outil reste à travailler.

### Préparer une reprise ou une nouvelle fiche

- Dans **Compétences**, choisir **Exercer à nouveau**. Vérifier les destinataires et les deux questions prévues. Une reprise validée reste dans l’historique avec la mention « Entraînement hors bilan ».
- Dans **Attribuer une fiche**, choisir le module **304** et le groupe A. Vérifier les trois destinataires puis confirmer. Lina reçoit la fiche. Mia, dans le groupe B, ne la reçoit pas.
- **Projeter** présente le total de la classe et ferme la fenêtre privée de la simulation. Les statistiques des groupes de moins de cinq élèves sont masquées.

La démonstration contient les modules 304, 307 et 308, neuf objectifs illustratifs et dix-huit questions. Les dates sont indicatives. L’évaluation simule le barème sur six. Les rôles, les réponses attendues et les corrections sont dans le fichier local pour les essais. Ne pas utiliser la maquette pour une évaluation réelle.

## Si le navigateur de l’école bloque les fichiers locaux

Sur un poste de développement disposant du dépôt et de Python, la maquette peut aussi être servie uniquement à cet ordinateur. À la racine du dépôt, lancer `python3 -m http.server 8080 --bind 127.0.0.1 --directory docs/logistique/suivi-eleves` puis ouvrir [la maquette locale](http://127.0.0.1:8080/maquette.html). Arrêter le serveur avec Ctrl+C après l’essai.

## Contrôles reproductibles

Depuis la racine du dépôt avec Playwright et Chromium disponibles, lancer `node docs/logistique/suivi-eleves/verifier.cjs`. L’option `--captures` renouvelle les quatre illustrations. Le test n’utilise ni compte ni serveur scolaire.

Les parcours de cette maquette et les [contrôles prévus sur la future application](recette.md) ont des périmètres différents. Les contrôles d’identité, de base de données, d’autorisations et de synchronisation entre appareils restent à exécuter sur une instance de test.
