import type { Sheet } from './index'

export const bases: Sheet[] = [
  ['windows', 'Démarrer le poste de travail', 'Windows est le système qui permet d’ouvrir les applications et les fichiers. Les écrans de ce guide sont simplifiés.', [
    ['Marche', 'Allume le PC. Attends que Windows ait vérifié les appareils et chargé le système. La page de connexion apparaît.'],
    ['Connexion', 'Choisis ton compte. Tape ton mot de passe à l’abri des regards puis appuie sur Entrée.'],
    ['Bureau', 'Quand le bureau apparaît, repère les icônes et la barre des tâches. Vérifie que tu utilises le bon compte.'],
  ], ['Session de l’école', 'Documents    •    Applications'], 'Attends la fin du démarrage avant de brancher un support autorisé. Ne partage jamais ton mot de passe.'],
  ['windows', 'Utiliser la souris', 'Le petit pointeur suit la souris. Le clic se fait avec le bouton gauche, sauf indication contraire.', [
    ['Clic gauche', 'Clique une fois sur un dossier. Il change de couleur. Il est sélectionné.'],
    ['Double-clic', 'Clique deux fois rapidement sur le dossier pour l’ouvrir. Fais un clic droit pour afficher les commandes possibles.'],
    ['Glisser-déposer', 'Pour déplacer une icône sur le bureau, garde le bouton gauche enfoncé. Déplace la souris, puis relâche.'],
  ], ['Dossier sélectionné', 'Dossier ouvert'], 'Un clic droit ouvre un menu lié à l’objet. Appuie sur Échap pour le refermer sans faire de changement.'],
  ['windows', 'Retrouver un outil sur le bureau', 'La barre des tâches se trouve en bas de l’écran. Elle montre les applications ouvertes.', [
    ['Démarrer', 'Clique sur le logo Windows. Dans Rechercher, écris Word. Ouvre l’application trouvée.'],
    ['Épingler', 'Fais un clic droit sur son icône dans la barre des tâches et choisis Épingler à la barre des tâches.'],
    ['Notifications', 'À droite de la barre, repère le réseau, le son, la batterie et l’heure. Clique sur le son pour régler le volume.'],
  ], ['Démarrer    •    Word', 'Wi-Fi    •    Volume    •    Heure'], 'Un clic droit sur la barre donne accès à ses paramètres. Selon le poste, tu peux aussi afficher le clavier tactile et changer la langue de saisie.'],
  ['files', 'Ranger les documents du cours', 'Un dossier contient des fichiers ou d’autres dossiers. Le chemin indique l’emplacement du fichier.', [
    ['Explorateur', 'Appuie sur Windows + E. Ouvre Documents dans la colonne de gauche. Regarde le chemin en haut.'],
    ['Nouveau · Dossier', 'Choisis Nouveau, puis Dossier. Tape Logistique et valide avec Entrée. Ouvre-le et crée le sous-dossier 804.'],
    ['Renommer', 'Place le fichier dans 804. Sélectionne-le, appuie sur F2 et donne-lui un nom précis. Garde son extension.'],
  ], ['Documents  ›  Logistique  ›  804', 'Rapport-B12.docx'], 'Le suffixe .docx indique un fichier Word. Évite les barres obliques, les points d’interrogation et les étoiles dans un nom de fichier.'],
  ['files', 'Récupérer un fichier effacé', 'La Corbeille garde temporairement de nombreux fichiers supprimés depuis le PC.', [
    ['Corbeille', 'Sur le bureau, double-clique sur Corbeille. Cherche le nom du fichier.'],
    ['Emplacement', 'Vérifie le nom, la date de suppression et le dossier d’origine. Fais un clic droit sur le fichier.'],
    ['Restaurer', 'Choisis Restaurer. Retourne dans le dossier d’origine. Ouvre le fichier et vérifie son contenu.'],
  ], ['Rapport-B12.docx', 'Retour dans le dossier 804'], 'Vider la Corbeille supprime son contenu. Un fichier d’un lecteur réseau ou d’une clé USB peut disparaître sans passer par cette corbeille.'],
  ['windows', 'Adapter le bureau', 'Un raccourci ouvre un fichier depuis un autre endroit. Une petite flèche apparaît sur l’icône.', [
    ['Personnaliser', 'Fais un clic droit dans un espace vide du bureau. Choisis Personnaliser, puis Arrière-plan.'],
    ['Ajuster', 'Choisis une image autorisée. Ajuster montre l’image entière. Remplir peut couper les bords. Centrer garde sa taille.'],
    ['Envoyer vers', 'Dans l’Explorateur, fais un clic droit sur un dossier. Choisis Afficher plus d’options, puis Envoyer vers et Bureau pour créer un raccourci.'],
  ], ['Bureau', '↗  Logistique'], 'Supprimer le raccourci laisse le dossier en place. Si le poste est géré par l’école, certaines commandes peuvent être bloquées.'],
  ['windows', 'Faire une capture utile', 'Une capture d’écran est une image d’une partie de ton écran. Elle aide à expliquer un problème.', [
    ['Préparer', 'Ferme les fenêtres privées. Laisse le message utile à l’écran. Masque les noms et adresses.'],
    ['Windows + Maj + S', 'Appuie ensemble sur les trois touches. Choisis la forme rectangulaire. Entoure la zone en faisant glisser le pointeur.'],
    ['Coller', 'Ouvre ta note. Appuie sur Ctrl + V. Relis la capture avant de partager le document.'],
  ], ['Imprimante indisponible', 'Vérifier le papier'], 'Le contenu copié reste dans le presse-papiers. Vérifie qu’aucun code d’accès ni aucune donnée de client ne figure dans la capture.'],
  ['windows', 'Vérifier la date et les nombres', 'Une même date peut être écrite différemment selon le pays. Le séparateur des décimales peut aussi changer.', [
    ['Paramètres', 'Ouvre Démarrer, puis Paramètres. Choisis Heure et langue.'],
    ['Langue et région', 'Vérifie le format régional. Sur un poste suisse francophone, cherche Français (Suisse).'],
    ['Formats', 'Repère l’ordre du jour, du mois et de l’année. Dans Excel, vérifie comment s’affiche un demi en tapant =1/2.'],
  ], ['15.04.2026', 'Un demi    0.5 ou 0,5'], 'Ne change pas les paramètres d’un poste partagé sans accord. Vérifie aussi la langue du clavier près de l’heure.'],
  ['windows', 'Fermer sa session en sécurité', 'Verrouiller protège ta place pendant une courte pause. Se déconnecter ferme ta session.', [
    ['Enregistrer', 'Enregistre tes fichiers et attends la synchronisation. Ferme les applications et les comptes ouverts sur le Web.'],
    ['Windows + L', 'Pour une pause, verrouille l’écran avec Windows + L. À ton retour, reconnecte-toi.'],
    ['Se déconnecter', 'À la fin du cours, ouvre Démarrer et ton profil. Clique sur Se déconnecter. Attends l’écran de connexion.'],
  ], ['Session fermée', 'Le prochain utilisateur peut se connecter.'], 'Dans Marche/Arrêt, Veille garde les applications ouvertes. Redémarrer relance Windows. Arrêter éteint le PC.'],
  ['windows', 'Réagir si une application se bloque', 'Un programme peut afficher « Ne répond pas » pendant un long calcul. Attends d’abord un instant.', [
    ['Vérifier', 'Regarde si une petite fenêtre demande une confirmation. Enregistre le travail dans les autres applications.'],
    ['Ctrl + Alt + Suppr', 'Si l’application reste bloquée, appuie sur ces trois touches et choisis Gestionnaire des tâches.'],
    ['Fin de tâche', 'Repère ton application bloquée. Sélectionne uniquement cette application. Utilise Fin de tâche en dernier recours.'],
  ], ['Application fermée', 'Rouvrir la dernière copie'], 'Tu peux perdre les dernières modifications. Si le problème revient, demande de l’aide au support de l’école.'],
  ['portal', 'Entrer dans l’espace de l’école', 'L’ENT est l’environnement numérique de travail. Il réunit les outils de ton école.', [
    ['ent.vs.ch', 'Ouvre ton navigateur. Pour l’école du Valais, tape ent.vs.ch dans la barre d’adresse. Vérifie l’adresse avant de continuer.'],
    ['Connexion', 'Clique sur Connexion. Utilise ton adresse scolaire et ton mot de passe. Suis la vérification proposée par l’école.'],
    ['Tableau de bord', 'Vérifie le nom du compte. Repère les outils du cours. Clique sur Accès sous l’application voulue.'],
  ], ['Teams    •    Outlook', 'OneDrive    •    Microsoft 365'], 'Sur un poste partagé, refuse de rester connecté. Si ton établissement utilise un autre portail, suis son adresse officielle.'],
  ['portal', 'Changer le mot de passe', 'Le portail peut te demander de remplacer le mot de passe de départ.', [
    ['Compte', 'Ouvre la page de ton compte depuis le portail officiel. Choisis le changement de mot de passe si cette commande est disponible.'],
    ['Nouveau mot de passe', 'Indique le mot de passe actuel. Choisis un mot de passe unique qui respecte les règles affichées à l’écran.'],
    ['Confirmer', 'Saisis une seconde fois le nouveau mot de passe. Valide le changement. Attends le message de confirmation.'],
  ], ['Modification enregistrée', 'Compte scolaire'], 'Si tu perds ton accès, utilise la récupération officielle ou demande l’aide de l’école. Ne transmets ton mot de passe à personne.'],
  ['portal', 'Ouvrir Microsoft 365', 'Le navigateur permet de travailler en ligne. La version de bureau s’installe sur un ordinateur autorisé.', [
    ['Microsoft 365', 'Depuis l’ENT, ouvre Microsoft 365 avec ton compte scolaire. Choisis Word, Excel ou PowerPoint pour la version en ligne.'],
    ['Installer', 'Sur un PC personnel autorisé, vérifie la licence. Si le bouton est disponible, choisis Installer les applications.'],
    ['Téléchargements', 'Ouvre le fichier officiel dans Téléchargements. Suis les étapes avec Internet. Cherche Word dans Démarrer une fois l’installation finie.'],
  ], ['Applications de bureau', 'Word    •    Excel    •    PowerPoint'], 'Pour un ordinateur de l’école, demande au service informatique. La suite du guide utilise les applications en français sur Windows.'],
  ['teams', 'Retrouver le document de la classe', 'Dans Teams, une équipe regroupe les personnes de la classe. Un canal correspond à un sujet.', [
    ['Équipes', 'Depuis l’ENT, ouvre Teams. Dans Équipes ou la liste des canaux, clique sur ta classe.'],
    ['Canal', 'Choisis le canal du module 804. Ouvre l’onglet Fichiers ou Partagé. Vérifie la date du document.'],
    ['Télécharger', 'Ouvre le menu du fichier avec les trois points. Choisis Télécharger. Déplace la copie de Téléchargements vers ton dossier 804.'],
  ], ['Classe    ›    Module 804', 'Guide du cours.pdf'], 'La copie téléchargée ne reçoit plus les changements faits en ligne. Pour consulter la dernière version, reviens au canal.'],
  ['teams', 'Écrire à une seule personne', 'La conversation privée sert à poser une question à une personne. Un message dans le canal est visible par le groupe.', [
    ['Conversation', 'Choisis Conversation, puis Nouveau message. Écris le nom de ta formatrice dans le champ du destinataire.'],
    ['Destinataire', 'Vérifie le nom et l’adresse. Écris une salutation et une phrase précise. Utilise Maj + Entrée pour passer à la ligne.'],
    ['Envoyer', 'Relis le message. Clique sur la flèche Envoyer. Vérifie que ton message apparaît dans la conversation.'],
  ], ['Bonjour Madame,', 'le cours a-t-il lieu au quai 2 ?', 'Merci et bonne journée.'], 'Pour répondre à toute la classe sur un sujet déjà ouvert, clique sur Répondre sous la publication du canal.'],
  ['teams', 'Remettre un fichier dans Teams', 'L’espace Devoirs indique la consigne, la date limite et le travail envoyé.', [
    ['Devoirs', 'Ouvre ta classe, puis Devoirs ou Affectations. Sélectionne le bon travail. Lis la date et ouvre les ressources jointes.'],
    ['Joindre', 'Prépare le fichier demandé et enregistre-le. Choisis Joindre ou Ajouter un travail. Ouvre le fichier joint pour le vérifier.'],
    ['Remettre', 'Clique sur Remettre. Attends la confirmation. Vérifie que la date de remise est affichée.'],
  ], ['Rapport-B12.pdf', 'Travail remis'], 'Une pièce jointe seule peut encore être un brouillon. Le statut de remise permet de vérifier que le travail a été transmis.'],
  ['drive', 'Déposer un fichier sur OneDrive', 'OneDrive conserve les documents en ligne. Tu peux les retrouver avec ton compte sur un autre appareil autorisé.', [
    ['Mes fichiers', 'Ouvre OneDrive de l’école. Dans Mes fichiers, clique sur Nouveau, puis Dossier. Nomme-le Logistique.'],
    ['Charger', 'Ouvre ce dossier. Clique sur Charger ou Ajouter, puis Fichiers. Choisis le rapport enregistré sur le PC.'],
    ['Ouvrir', 'Attends la fin du transfert. Clique sur le rapport dans OneDrive. Vérifie la dernière modification et le contenu.'],
  ], ['Logistique', 'Rapport-B12.docx'], 'Charger envoie une copie vers le service en ligne. Télécharger enregistre une copie sur ton ordinateur.'],
  ['drive', 'Donner un accès en lecture', 'Un lien de lecture permet de consulter le rapport. Un lien de modification permet aussi de le changer.', [
    ['Partager', 'Sélectionne le rapport dans OneDrive. Clique sur Partager. Choisis des personnes précises.'],
    ['Peut afficher', 'Règle le droit sur Peut afficher. Entre l’adresse scolaire du destinataire. Relis son nom et clique sur Envoyer.'],
    ['Gérer l’accès', 'Ouvre le menu du fichier. Dans Gérer l’accès, vérifie les personnes invitées. À la fin du projet, retire les accès inutiles.'],
  ], ['Rapport-B12.docx', 'Accès limité à la lecture'], 'Pour une rédaction à plusieurs, donne le droit de modification aux seuls auteurs. Un lien peut donner accès au contenu de tout un dossier.'],
  ['drive', 'Revenir à une version précédente', 'Un fichier modifié et un fichier supprimé se récupèrent à deux endroits différents.', [
    ['Mes fichiers', 'Cherche le fichier dans le bon dossier. S’il est encore présent, clique sur les trois points à côté du nom.'],
    ['Historique', 'Choisis Historique des versions. Ouvre la version à la bonne date. Vérifie son contenu avant de la restaurer.'],
    ['Corbeille', 'Si le fichier a disparu, ouvre plutôt Corbeille dans OneDrive. Sélectionne le bon fichier et choisis Restaurer.'],
  ], ['Rapport retrouvé', 'Dossier d’origine    Logistique'], 'Les délais de récupération dépendent du service. En cas de doute, conserve la version actuelle et demande de l’aide.'],
  ['mail', 'Lire un courriel et répondre', 'Un courriel est un message envoyé à une adresse électronique. L’objet résume le sujet.', [
    ['Boîte de réception', 'Ouvre Outlook depuis l’ENT. Dans la boîte de réception, vérifie l’adresse de l’expéditeur et l’objet. Lis le message.'],
    ['Répondre', 'Clique sur Répondre pour écrire à l’expéditeur. Garde le sujet. Écris ta réponse et signe avec ton prénom et ton nom.'],
    ['Envoyer', 'Relis les destinataires puis clique sur Envoyer. Cherche le message dans Éléments envoyés.'],
  ], ['Objet    Visite du quai', 'Bonjour, je confirme ma présence.', 'Merci et à demain.'], 'Répondre à tous inclut les autres destinataires. Utilise ce bouton seulement si chacun a besoin de la réponse.'],
  ['mail', 'Envoyer un rapport par courriel', 'Un message professionnel indique le sujet et ce que contient la pièce jointe.', [
    ['Nouveau message', 'Dans Outlook, clique sur Nouveau message. Renseigne À avec l’adresse du destinataire. Donne un objet précis.'],
    ['Joindre un fichier', 'Écris un bref message et ta signature. Clique sur le trombone. Choisis le rapport du bon lot.'],
    ['Envoyer', 'Ouvre la pièce jointe pour la contrôler. Relis l’adresse et l’objet. Envoie le courriel. Vérifie les éléments envoyés.'],
  ], ['Objet    Rapport du lot B12', 'Bonjour, voici le rapport demandé.', 'Merci et bonne journée.'], 'Brouillons contient les messages encore en préparation. Si tu envoies un lien OneDrive, vérifie les droits de lecture.'],
  ['mail', 'Répondre à une invitation', 'Une invitation Outlook précise une date, une heure et un lieu. Le calendrier montre tes autres rendez-vous.', [
    ['Invitation', 'Ouvre l’invitation de la formatrice. Vérifie le lieu, la date et l’heure de fin.'],
    ['Calendrier', 'Ouvre le calendrier pour regarder les autres rendez-vous du jour. Reviens à l’invitation.'],
    ['Réponse', 'Choisis Accepter si tu es libre. En cas d’empêchement, choisis Refuser et propose un autre moment dans ta réponse.'],
  ], ['Jeudi    14 h – 15 h', 'Visite du quai 2'], 'Une réponse provisoire indique que ta présence reste à confirmer. Vérifie que le rendez-vous accepté apparaît à la bonne date.'],
  ['portal', 'Vérifier la licence d’un logiciel', 'Une licence précise dans quelles conditions un logiciel peut être installé, utilisé, modifié ou distribué.', [
    ['Source officielle', 'Cherche la fiche de l’éditeur. Vérifie la version. Une version bêta est encore en phase de test.'],
    ['Licence', 'Lis les droits accordés. Un freeware est gratuit. Un shareware peut être limité à une période d’essai.'],
    ['Autorisation', 'Vérifie le nombre de postes et l’usage autorisé. Pour une installation au dépôt, demande l’accord de la personne responsable.'],
  ], ['Licence de l’école', 'Utilisateurs et postes autorisés'], 'Un logiciel libre permet certains usages selon sa licence. Une copie sans autorisation peut être illégale, même si elle est facile à télécharger.'],
  ['portal', 'Utiliser une image avec son auteur', 'En Suisse, le droit d’auteur protège notamment des textes, des images et des logiciels.', [
    ['Source', 'Ouvre la page d’origine. Identifie l’auteur, le titre de l’image, le lien et les conditions d’utilisation.'],
    ['Droits', 'Vérifie si tu peux inclure la photo dans le rapport et le diffuser au public prévu. Si nécessaire, demande une autorisation.'],
    ['Crédit', 'Sous la photo, indique son auteur, son titre, sa source et la licence. Place un passage copié entre guillemets et cite le texte.'],
  ], ['Quai de réception', 'Photo personnelle • mai 2026'], 'S’attribuer le travail d’une autre personne est du plagiat. Citer la source ne suffit pas toujours à obtenir le droit de diffusion.'],
]
