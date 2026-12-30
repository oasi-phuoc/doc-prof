import type { Sheet } from './index'

export const onenote: Sheet[] = [
  ['notes', 'Ouvrir le bon carnet', 'OneNote rassemble tes notes, dessins et documents. Un bloc-notes est un classeur numérique.', [
    ['Compte de l’école', 'Connecte-toi à Microsoft 365 avec ton compte scolaire. Ouvre OneNote dans le navigateur pour consulter tes notes.'],
    ['Application', 'Sur ton PC, ouvre OneNote. Vérifie le compte affiché. L’application de bureau propose des outils supplémentaires.'],
    ['Fichier · Nouveau', 'Choisis OneDrive de l’école comme emplacement. Nomme le bloc-notes « Logistique » et clique sur Créer.'],
  ], ['Logistique', 'OneDrive de l’école'], 'Sur téléphone, ouvre le même carnet avec le même compte. Les commandes illustrées ici suivent OneNote de bureau sous Windows.'],
  ['notes', 'Ranger une page de réception', 'Une section est un intercalaire. Elle contient les pages d’un même sujet.', [
    ['Bloc-notes', 'Ouvre Logistique. Clique sur le signe + des sections. Donne le nom « Réception » à cette section.'],
    ['Ajouter une page', 'Clique sur Ajouter une page dans Réception. Saisis le titre « 15 avril – Lot B12 » en haut de la page.'],
    ['Sous-page', 'Ajoute une page « Photos » juste dessous. Fais un clic droit dessus et choisis Créer une sous-page si disponible.'],
  ], ['Logistique', '  Réception', '    15 avril – Lot B12'], 'Un clic droit sur la section permet de la renommer. Déplacer ou copier permet de ranger une page dans une autre section.'],
  ['notes', 'Écrire et joindre une preuve', 'Une note datée permet de retrouver le contrôle d’un colis.', [
    ['Page', 'Clique sous le titre. Note la quantité prévue, la quantité reçue et le nom du quai.'],
    ['Insertion · Images', 'Ouvre Images, puis sélectionne la photo autorisée du colis. Sous la photo, explique le défaut en une phrase.'],
    ['Pièce jointe', 'Dans Insertion, choisis Fichier joint et sélectionne le bon. Ouvre ensuite le fichier depuis la note pour le vérifier.'],
  ], ['Quai 2    Lot B12', '12 prévus    10 reçus', 'Le coin du carton est abîmé.'], 'Une pièce jointe peut être une copie. Utilise un lien vers le fichier partagé si tes collègues doivent voir les futures modifications.'],
  ['notes', 'Retrouver une observation', 'La recherche peut porter sur une page, une section ou plusieurs blocs-notes.', [
    ['Recherche', 'Clique sur la loupe. Écris le code précis « B12 ». Pour chercher dans la page ouverte, utilise Ctrl + F.'],
    ['Étendue', 'Dans le menu de recherche, choisis le bloc-notes Logistique. Regarde les titres des résultats.'],
    ['Résultat', 'Ouvre la page du 15 avril. Vérifie la section et le numéro du quai avant de reprendre une quantité.'],
  ], ['Réception', '15 avril – Lot B12', 'Quai 2'], 'Si rien ne s’affiche, élargis la recherche aux autres sections. Vérifie que le carnet a fini de se synchroniser.'],
  ['notes', 'Partager avec une collègue', 'La coédition permet à plusieurs personnes de modifier le même bloc-notes.', [
    ['Fichier · Partager', 'Ouvre le carnet enregistré sur OneDrive. Choisis Partager. Vérifie son nom et les autres sections du carnet.'],
    ['Autorisations', 'Entre l’adresse de la collègue. Choisis Peut afficher pour la lecture ou Peut modifier pour la coédition.'],
    ['Envoyer', 'Ajoute une courte explication et clique sur Envoyer. Ouvre Gérer l’accès pour vérifier ou retirer les droits.'],
  ], ['Logistique', 'Accès de lecture', 'Une personne invitée'], 'Le partage peut ouvrir tout le carnet. Pour envoyer une seule page, exporte cette page en PDF et contrôle le fichier.'],
  ['notes', 'Retrouver une ancienne version', 'Une autre personne a modifié la quantité. L’historique peut garder les versions précédentes.', [
    ['Synchroniser', 'Vérifie que les changements sont synchronisés. Ouvre la page correspondant au bon numéro de lot.'],
    ['Historique', 'Dans l’application Windows, ouvre Historique, puis Versions de page. Compare les dates et les auteurs.'],
    ['Restaurer', 'Ouvre la bonne version. Copie la valeur utile ou choisis Restaurer la version après accord des autres auteurs.'],
  ], ['15 avril – Lot B12', 'Ancienne version    10 reçus'], 'La durée de conservation dépend du service. Garde une copie de la note actuelle avant de restaurer une version plus ancienne.'],
  ['notes', 'Enregistrer une note vocale', 'Une note audio garde une explication orale avec la page du jour.', [
    ['Insertion', 'Demande l’accord des personnes présentes. Ouvre la bonne page. Choisis Enregistrer l’audio dans Insertion.'],
    ['Arrêter', 'Enregistre une phrase courte. Clique sur Arrêter. Une icône de son apparaît dans la page.'],
    ['Lecture', 'Clique sur l’icône pour écouter. Donne un nom clair au fichier avec le menu du clic droit si l’option existe.'],
  ], ['Contrôle du quai 2', 'Audio    00:15'], 'Les personnes qui ont accès au bloc-notes peuvent aussi écouter le son. Évite d’y enregistrer des données privées.'],
  ['notes', 'Marquer une action à suivre', 'Une balise signale une information à retrouver, par exemple une tâche en attente.', [
    ['Accueil · Balises', 'Place le curseur sur la ligne « Signaler les deux bacs manquants ». Choisis la balise À faire.'],
    ['Personnaliser', 'Dans Personnaliser mes balises, choisis Nouvelle balise. Donne-lui un nom et un symbole, puis valide.'],
    ['Rechercher', 'Clique sur Rechercher des indicateurs ou Rechercher des balises. Ouvre la ligne trouvée. Coche-la une fois terminée.'],
  ], ['☐ Signaler le manque', '☑ Photographier le carton'], 'Le nom et le symbole donnent le sens de la balise. La couleur seule peut disparaître à l’impression.'],
  ['notes', 'Préparer une page réutilisable', 'Un modèle garde les rubriques communes à plusieurs contrôles.', [
    ['Page modèle', 'Crée une page sans données personnelles. Écris les rubriques Date, Lot, Écart et Action. Laisse de la place sous chacune.'],
    ['Insertion', 'Ouvre Modèles de page si disponible. Choisis Enregistrer la page active comme modèle et donne-lui un nom.'],
    ['Nouvelle page', 'Crée une page depuis ce modèle. Sinon, fais un clic droit sur la page de référence, puis choisis Déplacer ou copier et Copier.'],
  ], ['Fiche de contrôle', 'Date    •    Lot', 'Écart    •    Action'], 'Pour différencier les pages, utilise Affichage puis Couleur de page. Un clic droit sur une section permet de changer sa couleur.'],
  ['notes', 'Annoter un plan à la main', 'L’onglet Dessin permet de signaler un emplacement sur le plan de l’entrepôt.', [
    ['Dessin', 'Insère le plan autorisé. Dans Dessin, choisis un stylet ou un surligneur et entoure le quai concerné.'],
    ['Sélection au lasso', 'Écris « Quai 2 » à côté du cercle. Avec le lasso, entoure seulement les lettres et le chiffre.'],
    ['Entrée manuscrite', 'Choisis la conversion en texte si elle est disponible. Relis le résultat et corrige les erreurs au clavier.'],
  ], ['Réception', 'Quai 2'], 'Vérifie toujours les chiffres après conversion. Si un outil manque, consulte l’aide de la version de OneNote que tu utilises.'],
]
