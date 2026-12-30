import type { Sheet } from './index'

export const powerpoint: Sheet[] = [
  ['slides', 'Préparer une présentation', 'Une diapositive est une page projetée. Prévois une idée principale par page.', [
    ['Fichier · Nouveau', 'Ouvre PowerPoint sur le PC. Choisis une nouvelle présentation ou un modèle. Écris « Du quai au stock ».'],
    ['Accueil', 'Clique sur Nouvelle diapositive. Choisis la disposition Titre et contenu pour présenter une étape.'],
    ['Miniatures', 'Crée une page pour la réception, une pour le rangement et une pour l’expédition. Fais glisser les miniatures pour les déplacer.'],
  ], ['1   Du quai au stock', '2   Réception', '3   Rangement    4   Expédition'], 'Pour partir d’une ancienne présentation, ouvre une copie et enregistre-la sous un autre nom avant de la modifier.'],
  ['slides', 'Retrouver les outils utiles', 'Le ruban contient les commandes. La barre Accès rapide garde tes commandes préférées à portée de main.', [
    ['Fichier · Options', 'Choisis Barre d’outils Accès rapide. Affiche-la si elle est masquée.'],
    ['Ajouter', 'Ajoute Enregistrer, Annuler, Rétablir et Commencer depuis le début. Clique sur OK.'],
    ['Affichage', 'Coche Règle, Quadrillage ou Repères. Aligne le bord de la photo sur un repère.'],
  ], ['Réception', 'Contrôle du lot'], 'Ctrl + Z annule la dernière action. Pour la rétablir, utilise Ctrl + Y. Les repères aident à placer les objets et restent invisibles pendant la projection.'],
  ['slides', 'Régler le modèle commun', 'Le masque fixe la présentation de plusieurs diapositives. Une disposition indique où placer le titre et les objets.', [
    ['Affichage', 'Clique sur Masque des diapositives. La grande vignette commande les dispositions placées dessous.'],
    ['Masque', 'Sélectionne la grande vignette. Modifie la police du titre. Place le nom du dépôt à l’endroit voulu.'],
    ['Fermer le masque', 'Ferme le mode Masque. Vérifie deux pages qui utilisent la même disposition. Dans Accueil, clique sur Réinitialiser si nécessaire.'],
  ], ['Dépôt du lac', 'Réception    •    Expédition'], 'Une modification faite directement sur une diapositive peut cacher le réglage du masque. Enregistre une copie avant de modifier toutes les pages.'],
  ['slides', 'Organiser les lignes d’une page', 'La disposition Titre et contenu propose une zone de texte prête pour les puces.', [
    ['Accueil · Disposition', 'Choisis Titre et contenu. Écris « Contrôle à la réception » en haut.'],
    ['Zone de texte', 'Clique dans la zone du bas. Écris « Compter », appuie sur Entrée, puis écris « Observer ».'],
    ['Retrait', 'Ajoute « Coins du carton ». Dans Accueil, augmente le retrait pour placer ce détail sous Observer.'],
  ], ['• Compter', '• Observer', '    – Coins du carton'], 'Avec Maj + Entrée, tu continues à la ligne sans nouvelle puce. Garde les explications longues dans les notes.'],
  ['slides', 'Montrer un petit tableau', 'Un tableau permet au public de comparer deux quantités précises.', [
    ['Insertion · Tableau', 'Choisis trois colonnes et deux lignes. En haut, indique Article, Prévu et Reçu.'],
    ['Disposition', 'Saisis « Bac », 12 et 10. Clique dans une case pour afficher les outils de tableau. Ajuste les largeurs.'],
    ['Création de tableau', 'Choisis une ligne d’en-tête visible. Dans Disposition, centre les nombres et ajoute une ligne si nécessaire.'],
  ], ['Article     Prévu     Reçu', 'Bac              12          10'], 'Pour réunir des cases, sélectionne-les et choisis Fusionner les cellules. Fractionner permet de séparer une case.'],
  ['slides', 'Présenter des quantités en image', 'Un graphique rend un écart visible. Son titre doit donner la période et l’unité.', [
    ['Insertion · Graphique', 'Choisis un histogramme en colonnes et clique sur OK. Une petite feuille de données s’ouvre.'],
    ['Données', 'Remplace les noms et valeurs d’exemple par « Bacs », 10, et « Caisses », 6. Retire les séries inutiles.'],
    ['Titre', 'Ferme la grille. Écris « Articles livrés en mai ». Compare chaque colonne à sa quantité.'],
  ], ['Bacs    10', 'Caisses    6'], 'Un graphique lié à Excel dépend du fichier source. Mets le lien à jour et vérifie les valeurs sur le poste de présentation.'],
  ['slides', 'Créer un organigramme', 'Un organigramme montre à qui chaque équipe s’adresse.', [
    ['Insertion · SmartArt', 'Ouvre SmartArt. Choisis Hiérarchie, puis Organigramme et valide.'],
    ['Volet Texte', 'Écris « Responsable » en haut. Ajoute « Réception » et « Expédition » sur deux lignes au niveau inférieur.'],
    ['Création SmartArt', 'Si une équipe manque, clique sur Ajouter une forme. Vérifie que chaque trait relie les bonnes personnes.'],
  ], ['Responsable', 'Réception    •    Expédition'], 'Pour montrer une suite d’actions dans le temps, choisis un schéma de type Processus.'],
  ['slides', 'Aligner des photos sur une page', 'Deux images de même taille permettent de comparer un carton intact et un carton abîmé.', [
    ['Insertion · Images', 'Insère les deux photos autorisées. Fais glisser les coins pour les redimensionner.'],
    ['Format de l’image', 'Clique sur la première photo. Maintiens Maj et clique sur la seconde. Choisis Aligner, puis Aligner en haut.'],
    ['Grouper', 'Choisis Grouper pour déplacer les deux photos ensemble. Ajoute une courte légende à chacune.'],
  ], ['Carton intact    •    Coin abîmé'], 'Ajoute un texte de remplacement à chaque image. Le menu Dissocier permet de modifier à nouveau les photos séparément.'],
  ['slides', 'Choisir la taille et le fond', 'Le format 16:9 convient à de nombreux écrans larges. Certains projecteurs utilisent le 4:3.', [
    ['Création', 'Avant de préparer les pages, ouvre Taille des diapositives dans l’onglet Création ou Conception.'],
    ['Grand écran', 'Choisis Grand écran pour du 16:9. Si tu changes un fichier existant, vérifie qu’aucune image ne déborde.'],
    ['Arrière-plan', 'Ouvre Mise en forme de l’arrière-plan. Choisis un fond uni clair et un texte foncé.'],
  ], ['Du quai au stock', 'Écran large    16:9'], 'Masquer les graphiques d’arrière-plan retire les éléments du masque sur la page choisie. Vérifie les autres pages avant d’appliquer partout.'],
  ['slides', 'Afficher la date et le numéro', 'Un numéro de page permet au public de retrouver une étape pendant les questions.', [
    ['Insertion', 'Ouvre En-tête et pied de page. Sélectionne l’onglet Diapositive.'],
    ['Pied de page', 'Coche Date et heure, Numéro de diapositive et Pied de page. Saisis le nom du dépôt.'],
    ['Appliquer partout', 'Coche la case qui masque ces informations sur le titre, puis clique sur Appliquer partout.'],
  ], ['Dépôt du lac    12.05.2026    2'], 'Si le numéro reste invisible, vérifie le pied de page dans la disposition du masque.'],
  ['slides', 'Insérer une vidéo', 'Une vidéo courte peut montrer le geste de fermeture d’un carton.', [
    ['Insertion · Vidéo', 'Choisis Cet appareil. Sélectionne un fichier autorisé, par exemple un MP4 compatible. Clique sur Insérer.'],
    ['Lecture', 'Clique sur la vidéo. Utilise Découper la vidéo pour garder le geste utile. Contrôle le début et la fin.'],
    ['Diaporama', 'Lance la présentation depuis cette page. Vérifie le son, la taille de la vidéo et le démarrage sur le poste prévu.'],
  ], ['Fermeture du carton', 'Lecture    00:12'], 'Une vidéo en ligne peut demander une connexion. Vérifie les droits de diffusion et prépare une explication si la connexion tombe.'],
  ['slides', 'Ajouter une explication sonore', 'Tu peux enregistrer ta propre voix pour accompagner une image.', [
    ['Insertion · Audio', 'Choisis Enregistrer l’audio. Donne un nom au son. Vérifie que le micro est disponible.'],
    ['Enregistrer', 'Lance l’enregistrement. Décris le geste en une phrase. Clique sur Arrêter. Écoute puis valide.'],
    ['Lecture', 'Clique sur le haut-parleur de la diapositive. Dans Lecture, règle le démarrage au clic et teste le volume.'],
  ], ['Contrôle du scellé', 'Audio    00:08'], 'Pour un son déjà enregistré, choisis Audio sur mon PC. Demande l’accord des personnes avant de les enregistrer.'],
  ['slides', 'Passer d’une diapositive à l’autre', 'Une transition est l’effet visible au passage vers la page suivante.', [
    ['Miniature', 'Clique sur la miniature de la page qui doit apparaître.'],
    ['Transitions', 'Choisis un effet sobre comme Fondu. Règle la durée et clique sur Aperçu.'],
    ['Au clic', 'Garde le passage au clic pour parler à ton rythme. Pour une borne automatique, règle le délai dans Après.'],
  ], ['Réception    →    Rangement'], 'Appliquer partout donne le même effet aux autres diapositives. Vérifie le minutage de chaque page si la lecture est automatique.'],
  ['slides', 'Faire apparaître un objet', 'Une animation concerne un élément sur une seule diapositive.', [
    ['Objet', 'Clique sur la flèche qui montre le défaut du carton. Sélectionne bien la flèche seule.'],
    ['Animations', 'Choisis une entrée comme Apparaître. Un petit numéro signale qu’un effet est présent.'],
    ['Volet Animation', 'Dans le Volet Animation, déplace l’effet à la bonne place. Choisis Au clic, règle la durée et teste l’aperçu.'],
  ], ['1    Photo du carton', '2    Flèche sur le défaut'], 'Une accentuation attire le regard. Une sortie cache l’objet. Une trajectoire le déplace. Avec la précédente lance deux effets ensemble.'],
  ['slides', 'Projeter et lire ses notes', 'Le mode Présentateur sépare les notes de l’écran visible par le public.', [
    ['Notes', 'Sous la page, ouvre Notes. Écris les points à expliquer à voix haute.'],
    ['Diaporama', 'Branche le second écran en mode étendu. Coche Utiliser le mode Présentateur. Vérifie quel écran montre les notes.'],
    ['F5', 'Appuie sur F5 pour commencer au début. Maj + F5 démarre à la page active. Échap termine la projection.'],
  ], ['Public    Diapositive', 'Présentateur    Notes'], 'Le diaporama personnalisé limite la projection à certaines pages. Le mode borne permet une boucle jusqu’à Échap.'],
  ['slides', 'Enregistrer et imprimer le support', 'Le fichier .pptx conserve les objets et leurs effets. Une feuille imprimée montre les pages sans mouvement.', [
    ['Enregistrer sous', 'Dans Fichier, choisis un dossier et un nom. Garde le format Présentation PowerPoint .pptx.'],
    ['Exporter', 'Pour une diffusion en vidéo, choisis Créer une vidéo si disponible. Vérifie le minutage, puis lis le MP4.'],
    ['Imprimer', 'Ouvre Fichier, puis Imprimer. Choisis les pages, les copies et Documents pour placer plusieurs diapositives sur une feuille.'],
  ], ['Réception.pptx', '3 diapositives par feuille'], 'Vérifie l’aperçu et le recto verso avant d’imprimer. Le format Pages de notes peut révéler tes commentaires.'],
]
