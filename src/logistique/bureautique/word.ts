import type { Sheet } from './index'

export const word: Sheet[] = [
  ['word', 'Créer un rapport de réception', 'Word sert à écrire un document. Le ruban regroupe les commandes en haut de la fenêtre.', [
    ['Fichier', 'Ouvre Word sur le PC. Clique sur Fichier, puis sur Nouveau.'],
    ['Document vierge', 'Choisis Document vierge. Clique dans la page blanche et écris « Réception du lot B12 ».'],
    ['Enregistrer sous', 'Ouvre Fichier, puis Enregistrer sous. Choisis ton dossier et nomme le document.'],
  ], ['Réception du lot B12', 'Réception-B12.docx'], 'La barre d’état en bas indique la page et le nombre de mots. Enregistre encore après chaque modification.'],
  ['word', 'Passer à la ligne ou changer de page', 'Les marques de mise en forme montrent pourquoi un texte change de ligne.', [
    ['Accueil · ¶', 'Clique sur ¶ dans Accueil. Chaque fin de paragraphe porte ce signe.'],
    ['Entrée', 'Après le titre, appuie sur Entrée. Écris « Quai 2 ». Utilise Maj + Entrée pour aller à la ligne dans ce paragraphe.'],
    ['Ctrl + Entrée', 'Écris « Lot B12 ». Appuie sur Ctrl + Entrée pour commencer une autre page.'],
  ], ['Réception ¶', 'Quai 2 ↵', 'Lot B12 ¶'], 'Le bouton ¶ masque aussi les marques. Utilise Retour arrière pour effacer à gauche du curseur et Suppr pour effacer à droite.'],
  ['word', 'Rendre un mot plus visible', 'La police donne leur forme aux lettres. Le corps indique leur taille.', [
    ['Sélection', 'Double-clique sur « Fragile ». Le mot est sélectionné. Un triple-clic sélectionne le paragraphe.'],
    ['Accueil · Police', 'Choisis une police simple et une taille de 12 points. Clique sur G pour le gras.'],
    ['Couleur de police', 'Ouvre le menu du A souligné. Choisis une couleur foncée sur fond clair.'],
  ], ['Fragile', 'Garder le carton debout.'], 'I incline le texte et S le souligne. Effacer toute la mise en forme retire les effets ajoutés au texte.'],
  ['word', 'Écrire une unité de mesure', 'Dans m³, le 3 est plus haut que les autres caractères. On appelle cela un exposant.', [
    ['Sélection', 'Écris « Volume 2 m3 ». Sélectionne le chiffre 3 seul.'],
    ['Accueil · x²', 'Clique sur Exposant dans le groupe Police. Le chiffre monte. Le bouton x₂ le placerait en bas.'],
    ['Police · Avancé', 'Pour espacer les lettres, ouvre la petite flèche du groupe Police. Dans Paramètres avancés, choisis Espacement.'],
  ], ['Volume 2 m³', 'Masse 5 kg'], 'La fenêtre Police permet aussi de barrer ou de masquer du texte. Vérifie l’impression avant de remettre un fichier.'],
  ['word', 'Aligner et espacer des paragraphes', 'Un paragraphe commence après la marque ¶ précédente et se termine à la suivante.', [
    ['Affichage · Règle', 'Coche Règle. Clique dans le paragraphe. Les repères de la règle indiquent les retraits.'],
    ['Accueil · Paragraphe', 'Centre le titre. Aligne les lignes du rapport à gauche. Le bouton Justifier aligne les deux bords.'],
    ['Interligne', 'Ouvre Interligne et espacement de paragraphe. Choisis 1,5 pour aérer les lignes.'],
  ], ['Rapport du matin', 'Le camion arrive au quai 2.', 'Le lot est complet.'], 'Déplace le retrait avec la règle. Les espaces répétés se décalent si tu changes la police.'],
  ['word', 'Présenter les contrôles dans l’ordre', 'Les numéros donnent un ordre aux actions. Les puces servent à faire une liste sans ordre.', [
    ['Sélection', 'Écris chaque contrôle sur une ligne séparée avec Entrée. Sélectionne ces paragraphes.'],
    ['Numérotation', 'Dans Accueil, clique sur Numérotation. Chaque contrôle reçoit un numéro.'],
    ['Plusieurs niveaux', 'Pour créer une sous-partie, choisis Liste à plusieurs niveaux. Place le curseur sur le détail et augmente le retrait.'],
  ], ['1. Compter les colis', '2. Vérifier les cartons', '    a. Regarder les coins'], 'Diminue le retrait pour remonter au niveau principal. Deux pressions sur Entrée terminent une liste simple.'],
  ['word', 'Appliquer un style aux titres', 'Un style regroupe plusieurs réglages. Word reconnaît les titres grâce à leur niveau.', [
    ['Accueil', 'Clique dans le titre « Réception ». Ouvre la galerie Styles dans Accueil.'],
    ['Titre 1', 'Choisis Titre 1 pour le début de la partie. Fais pareil pour « Expédition ».'],
    ['Titre 2', 'Clique dans le sous-titre « Contrôle ». Applique Titre 2. Garde le style Normal pour le texte.'],
  ], ['Réception', '  Contrôle', 'Expédition'], 'Dans Affichage, coche Volet de navigation. La liste des titres permet de vérifier l’ordre du rapport.'],
  ['word', 'Créer et modifier un style', 'Un même style donne la même apparence à chaque remarque du rapport.', [
    ['Modèle', 'Écris une remarque. Sélectionne-la. Mets les caractères en bleu foncé et en gras.'],
    ['Créer un style', 'Dans Accueil, ouvre la galerie Styles. Choisis Créer un style et nomme-le « Remarque ».'],
    ['Modifier', 'Applique Remarque à une autre ligne. Fais un clic droit sur le style et choisis Modifier. Change la taille et valide.'],
  ], ['Remarque', 'Un carton est humide.', 'Isoler le lot B12.'], 'Le changement du style se répercute sur les paragraphes qui utilisent ce style. Vérifie deux pages du document.'],
  ['word', 'Ajouter une photo et la cadrer', 'Une photo montre où se trouve le défaut du carton.', [
    ['Insertion · Images', 'Place le curseur après la description. Choisis Images, puis Cet appareil. Sélectionne la photo et clique sur Insérer.'],
    ['Format de l’image', 'Clique sur la photo. Tire une poignée du coin pour changer sa taille en gardant les proportions.'],
    ['Rogner', 'Choisis Rogner. Rapproche les traits noirs du coin abîmé. Clique hors de la photo pour valider.'],
  ], ['Lot B12', 'Coin du carton écrasé'], 'Un clic droit permet d’ajouter un texte de remplacement. Décris le défaut. Retire toute information personnelle de la photo.'],
  ['word', 'Placer l’image à côté du texte', 'L’habillage indique comment le texte passe autour de la photo.', [
    ['Habillage du texte', 'Sélectionne la photo. Dans Format de l’image, ouvre Habillage du texte.'],
    ['Encadré', 'Choisis Encadré. Fais glisser la photo à droite. Le paragraphe reste lisible à gauche.'],
    ['Position', 'Ouvre Position pour placer l’image près de la marge. Vérifie l’aperçu et le retour du texte sous la photo.'],
  ], ['Rapport de réception', 'Un angle est enfoncé.', 'Le lot reste en attente.'], 'Aligné sur le texte place la photo comme une lettre. Haut et bas garde une ligne libre de chaque côté de l’image.'],
  ['word', 'Encadrer un avertissement', 'La bordure est le trait extérieur. La trame est le fond du paragraphe.', [
    ['Accueil · Bordures', 'Clique dans l’avertissement. Dans Paragraphe, ouvre la flèche du bouton Bordures.'],
    ['Bordure et trame', 'Choisis Encadrement. Indique le trait et sa largeur. Vérifie dans l’aperçu les côtés à encadrer.'],
    ['Trame de fond', 'Ouvre Trame de fond. Choisis un remplissage clair. Applique au paragraphe et valide avec OK.'],
  ], ['Attention', 'Lot B12 en attente'], 'Imprime un aperçu en gris. Le mot Attention doit rester lisible même si la couleur disparaît.'],
  ['word', 'Construire un tableau', 'Une colonne regroupe des données du même type. Une ligne décrit ici un article.', [
    ['Insertion · Tableau', 'Clique à l’endroit voulu. Ouvre Tableau dans Insertion. Sélectionne trois colonnes et trois lignes.'],
    ['Première ligne', 'Inscris Article, Prévu et Reçu. Utilise la touche Tab pour passer à la case suivante.'],
    ['Disposition', 'Complète les deux lignes. Dans Disposition du tableau, ajuste la largeur des colonnes et centre les quantités.'],
  ], ['Article     Prévu     Reçu', 'Bac              12          10', 'Caisse           6            6'], 'Pour changer la largeur d’une colonne, fais glisser sa limite. Vérifie que les mots restent entiers.'],
  ['word', 'Corriger les lignes du tableau', 'Les onglets du tableau apparaissent quand tu cliques dans une cellule.', [
    ['Insérer en dessous', 'Clique dans la dernière ligne. Dans Disposition du tableau, choisis Insérer en dessous. Ajoute un article.'],
    ['Supprimer', 'Pour retirer une ligne en double, clique dedans. Ouvre Supprimer, puis Supprimer les lignes.'],
    ['Bordures', 'Sélectionne les cases utiles. Dans Création de tableau, choisis Bordures, puis Toutes les bordures.'],
  ], ['Article     Prévu     Reçu', 'Caisse           6           6', 'Palette          2           2'], 'Le même menu permet de gérer les colonnes. La touche Suppr seule efface le contenu des cases sélectionnées.'],
  ['word', 'Réunir ou séparer des cellules', 'Une ligne de titre peut occuper toute la largeur du tableau.', [
    ['Sélection', 'Ajoute une ligne vide au-dessus du tableau. Fais glisser la souris sur ses trois cases.'],
    ['Fusionner', 'Dans Disposition du tableau, clique sur Fusionner les cellules. Écris « Quai 2 » et centre le titre.'],
    ['Fractionner', 'Pour retrouver trois cases, clique dans cette ligne. Choisis Fractionner les cellules, trois colonnes et une ligne.'],
  ], ['Quai 2', 'Article     Prévu     Reçu', 'Bac              12          10'], 'L’exemple montre le titre après la fusion. Conserve des colonnes séparées pour les quantités.'],
  ['word', 'Ajouter un numéro de page', 'L’en-tête est la zone du haut. Le pied de page se trouve en bas de la feuille.', [
    ['Insertion', 'Clique sur En-tête. Choisis un modèle simple. Écris le nom du rapport.'],
    ['Numéro de page', 'Choisis Numéro de page, puis Bas de page. Clique sur le modèle qui te convient.'],
    ['Première page', 'Pour laisser la couverture vide, coche Première page différente. Ferme l’en-tête et le pied de page.'],
  ], ['Réception • Quai 2', 'Contrôle des cartons', 'Page 2'], 'Masquer le numéro de la couverture conserve sa place dans le compte des pages.'],
  ['word', 'Créer le sommaire automatique', 'La table des matières donne la page de chaque titre du rapport.', [
    ['Styles', 'Applique Titre 1 aux parties et Titre 2 aux sous-parties. Vérifie leurs niveaux.'],
    ['Références', 'Clique à l’endroit où tu veux le sommaire. Ouvre Références, puis Table des matières.'],
    ['Table automatique', 'Choisis une table automatique. Pour limiter le nombre de niveaux, utilise Table des matières personnalisée.'],
  ], ['Réception …… 2', '  Contrôle …… 3', 'Expédition …… 4'], 'Un titre manque dans le sommaire ? Vérifie son style, puis mets à jour toute la table.'],
  ['word', 'Actualiser le sommaire', 'Après une modification, les pages ou les titres du sommaire peuvent être faux.', [
    ['Table des matières', 'Clique dans la table. Clique sur Mettre à jour la table.'],
    ['Table entière', 'Si un titre a changé, coche Mettre à jour toute la table. Pour un simple déplacement, actualise les numéros.'],
    ['OK', 'Valide avec OK. Compare le dernier numéro à la page du titre concerné.'],
  ], ['Réception …… 2', '  Contrôle …… 3', 'Expédition …… 5'], 'Pour retirer le sommaire, ouvre Références, puis Table des matières et Supprimer la table des matières.'],
  ['word', 'Citer une source dans le texte', 'Une citation indique d’où vient une information. La bibliographie rassemble les sources à la fin.', [
    ['Références', 'Clique après le passage cité. Dans Références, choisis le style de citation demandé.'],
    ['Insérer une citation', 'Choisis Ajouter une nouvelle source. Indique le type, l’auteur, le titre et l’année. Valide avec OK.'],
    ['Bibliographie', 'À la fin du rapport, clique sur Bibliographie. Choisis un modèle et contrôle la liste des sources.'],
  ], ['(Atelier du lac, 2026)', 'Atelier du lac. Guide du quai.', '2026'], 'Une note de bas de page explique un mot en bas de la feuille. Dans Références, clique sur Insérer une note de bas de page.'],
  ['word', 'Numéroter les photos', 'Une légende nomme chaque photo. Word peut ensuite dresser la liste des figures.', [
    ['Insérer une légende', 'Sélectionne la photo. Dans Références, choisis Insérer une légende.'],
    ['Figure', 'Choisis l’étiquette Figure. Ajoute « Coin écrasé » après le numéro. Valide avec OK.'],
    ['Table des illustrations', 'Place le curseur sous le sommaire. Clique sur Insérer une table des illustrations. Sélectionne Figure et valide.'],
  ], ['Figure 1 – Coin écrasé …… 3', 'Figure 2 – Emballage …… 4'], 'Laisse Word attribuer les numéros. Après un déplacement, fais un clic droit sur la liste et mets les champs à jour.'],
  ['word', 'Vérifier la copie à remettre', 'Le fichier Word reste modifiable. Le PDF garde la présentation prévue pour la lecture.', [
    ['Fichier · Imprimer', 'Ouvre l’aperçu avec Ctrl + P. Parcours toutes les pages. Vérifie les marges et les photos.'],
    ['Réglages', 'Choisis l’imprimante, le format A4, les pages et le nombre de copies. Contrôle le recto verso avant d’imprimer.'],
    ['Exporter', 'Pour une remise en ligne, retourne dans Fichier et choisis Exporter, puis Créer PDF/XPS. Ouvre le PDF obtenu.'],
  ], ['Réception-B12.docx', 'Réception-B12.pdf'], 'Garde les deux fichiers dans le dossier de la réception. Vérifie le format demandé avant l’envoi.'],
]
