import type { LogistiqueUnit } from '../approved-banks'

type WordingById = Readonly<Partial<Record<string, readonly string[]>>>

const falcByModule: Readonly<Partial<Record<string, WordingById>>> = {
  '801': {
    'maths-fiche-1': [
      'Vous recevez 12 cartons du même article.',
      'Chaque carton contient 8 pièces.',
      'Combien de pièces contrôlez-vous en tout ?',
    ],
    'maths-fiche-2': [
      'Vous préparez 17 palettes.',
      'Vous placez deux étiquettes sur chaque palette.',
      'Les deux étiquettes portent le même SSCC pour cette palette.',
      'Combien d’étiquettes faut-il ?',
    ],
    'maths-fiche-3': [
      'Vous faites 150 lectures de test.',
      '144 réussissent dès la première lecture.',
      'Combien de lectures faut-il refaire ?',
    ],
    'maths-fiche-4': [
      'Dans cet exercice, le code doit rester à au moins 50 mm du bord.',
      'Il se trouve à 37 mm du bord.',
      'De combien de millimètres faut-il l’éloigner au minimum ?',
    ],
    'maths-fiche-5': [
      'La somme pondérée des douze premiers chiffres d’un GTIN-13 est de 84.',
      'Quel nombre faut-il ajouter pour atteindre le multiple de 10 suivant ?',
    ],
    'maths-fiche-6': [
      'Le lecteur contrôle 250 passages.',
      '240 lectures réussissent au premier essai.',
      'Calculez le taux de réussite au premier essai.',
    ],
    'verification-fiche-1': ['Deux palettes portent le même produit.', 'Qu’est-ce que leurs SSCC permettent de distinguer ?'],
    'verification-fiche-2': ['Vous devez rappeler des articles fabriqués ensemble.', 'Quelle donnée permet de les retrouver ?'],
    'verification-fiche-3': ['Vous connaissez seulement le GTIN d’un article.', 'Pouvez-vous en connaître le prix ? Expliquez.'],
    'verification-fiche-4': [
      'Vous observez un code Data Matrix et un code QR courant.',
      'Quelle forme ou quel repère permet de les distinguer ?',
    ],
    'verification-fiche-5': ['Vous venez de filmer une palette.', 'Pourquoi faut-il vérifier si son étiquette est encore lisible ?'],
    'verification-fiche-6': ['Vous utilisez un lecteur RFID.', 'Quelles données pouvez-vous lire ?'],
    'situation-fiche-1': [
      'Deux palettes sont identiques, mais elles partent chez deux clients différents.',
      'Elles portent le même SSCC.',
      'Que faites-vous ?',
    ],
    'situation-fiche-2': ['Le lecteur doit pouvoir lire le code de la palette sur deux faces.', 'Où placez-vous les étiquettes ?'],
    'situation-fiche-3': [
      'Le service qualité indique un problème sur le lot B4 uniquement.',
      'Comment retirer les articles concernés et garder les autres ?',
    ],
    'verification-acquis-v008-1': [
      'Vous voyez un code-barres EAN-13 sur un article.',
      'Quelle est la différence entre ce code-barres et le GTIN ?',
    ],
    'situation-acquis-v008-1': [
      'Vous venez de filmer une palette qui a deux étiquettes de transport.',
      'Une seule est visible. Elle est du côté du mur.',
      'Que faites-vous pour que le prochain contrôle puisse lire la palette ?',
    ],
    'maths-acquis-v008-1': [
      'Vous contrôlez 24 palettes.',
      'Un groupe de 18 palettes a deux étiquettes lisibles par palette.',
      'Il y a 4 palettes avec une seule étiquette et 2 sans étiquette.',
      'Combien d’étiquettes faut-il ajouter pour en avoir deux par palette ?',
    ],
  },
  '802': {
    'maths-fiche-1': ['La tournée comporte des trajets de 18, 22, 9 et 16 km.', 'Quelle distance faut-il prévoir en tout ?'],
    'maths-fiche-2': [
      'Vous partez à 08 h 20.',
      'Il faut 36 min de route pour arriver au premier arrêt.',
      'Le déchargement dure 14 min.',
      'À quelle heure repartez-vous de cet arrêt ?',
    ],
    'maths-fiche-3': [
      'Les trois unités pèsent 340, 265 et 290 kg.',
      'La charge utile maximale est de 950 kg dans l’exercice.',
      'Combien de kilogrammes peut-on encore ajouter ?',
    ],
    'maths-fiche-4': [
      'L’indicateur signale une température supérieure à 8 °C.',
      'Il a mesuré un maximum de 10,5 °C.',
      'De combien la température a-t-elle dépassé le seuil ?',
    ],
    'maths-fiche-5': [
      'Le site fait 80 livraisons.',
      'Pour 74 livraisons, le créneau est respecté.',
      'Calculez le taux de livraisons dans le créneau. Arrondissez au dixième de pour cent.',
    ],
    'maths-fiche-6': [
      'La tournée faisait 160 km.',
      'Après le changement, elle fait 136 km.',
      'Calculez la baisse en pourcentage de la distance initiale.',
    ],
    'verification-fiche-1': [
      'Vous comparez un indicateur à seuil et un enregistreur de données.',
      'En quoi leurs informations sont-elles différentes ?',
    ],
    'verification-fiche-2': ['Au moment du dépôt, vous recevez une quittance.', 'De quoi cette quittance sert-elle de preuve ?'],
    'verification-fiche-3': [
      'Vous voyez le dernier statut dans le suivi.',
      'Pourquoi ce statut ne donne-t-il pas toujours la position actuelle de l’envoi ?',
    ],
    'verification-fiche-4': [
      'Vous livrez d’abord A, puis B, puis C.',
      'Le véhicule a seulement un accès à l’arrière. Il n’y a pas d’autre contrainte.',
      'Dans quel ordre chargez-vous les colis ?',
    ],
    'verification-fiche-5': ['Vous allez valider une tournée.', 'Donnez deux contraintes à vérifier avant le départ.'],
    'situation-fiche-1': [
      'Un envoi réfrigéré arrive.',
      'Vous voyez que l’indicateur s’est déclenché.',
      'Décrivez les étapes à suivre.',
    ],
    'situation-fiche-2': [
      'Le suivi d’un colis s’arrête au tri de départ.',
      'Préparez la demande qui permettra de rechercher le colis.',
    ],
    'situation-fiche-3': [
      'Le premier client ne peut recevoir que pendant un créneau court.',
      'La charge la plus lourde va au dernier client.',
      'Que vérifiez-vous avant de partir ?',
    ],
    'verification-acquis-v008-1': [
      'Le suivi affiche le dernier scan du colis.',
      'Expliquez la différence entre ce scan et l’endroit où se trouve le colis maintenant.',
    ],
    'situation-acquis-v008-1': [
      'Le logiciel propose un trajet court.',
      'Avec ce trajet, vous arrivez après la fermeture d’un destinataire.',
      'Quel réglage de la tournée modifiez-vous avant de valider ?',
    ],
    'maths-acquis-v008-1': [
      'La première tournée faisait 126 km.',
      'Une contrainte ajoute 17 km.',
      'Le regroupement retire ensuite 23 km.',
      'Quelle distance devez-vous prévoir maintenant ?',
    ],
  },
  '803': {
    'maths-fiche-1': [
      'Dans l’ERP, le solde initial est de 48 pièces.',
      'Le stock reçoit 30 pièces et 17 pièces en sortent.',
      'Quel solde l’ERP affiche-t-il ?',
    ],
    'maths-fiche-2': ['Vous commandez 60 bacs.', 'Vous en avez déjà reçu 45.', 'Combien de bacs doivent encore être livrés ?'],
    'maths-fiche-3': [
      'La facture du fournisseur concerne 24 unités à 11,50 CHF par unité.',
      'Il n’y a pas de frais supplémentaires.',
      'Quel montant total devez-vous vérifier ?',
    ],
    'maths-fiche-4': ['L’atelier utilise 3 vis par produit.', 'L’ordre prévoit 40 produits.', 'Combien de vis faut-il prévoir ?'],
    'maths-fiche-5': [
      'Pour le lot, la préparation dure 25 min.',
      'L’exécution dure 40 min. L’attente dure 15 min.',
      'Quel est le temps de traversée du lot ?',
    ],
    'maths-fiche-6': [
      'L’équipe avait prévu 150 min.',
      'Le temps mesuré est de 165 min.',
      'Calculez l’écart en pourcentage du temps prévu.',
    ],
    'verification-fiche-1': [
      'L’achat et la gestion du stock utilisent une référence commune pour un article.',
      'À quoi sert cette référence commune ?',
    ],
    'verification-fiche-2': [
      'Vous cherchez les échanges passés avec un contact commercial.',
      'Dans quel module conservez-vous en général cet historique ?',
    ],
    'verification-fiche-3': ['La PCP prévoit la quantité à fabriquer.', 'Qu’est-ce qu’elle planifie aussi ?'],
    'verification-fiche-4': ['La facture d’achat est encore à payer.', 'Dans quelle partie de la comptabilité faut-il la suivre ?'],
    'verification-fiche-5': ['Vous utilisez le contrôle de gestion dans l’entrepôt.', 'Donnez un exemple de mesure à suivre.'],
    'situation-fiche-1': [
      'Vous attendez 50 unités en deux livraisons.',
      'La première livraison apporte 20 unités.',
      'Quelles données faut-il saisir et transmettre ?',
    ],
    'situation-fiche-2': [
      'La fiche article utilise la pièce comme unité.',
      'Un collègue a compté un carton comme une seule pièce.',
      'Que faites-vous pour traiter cette erreur ?',
    ],
    'situation-fiche-3': [
      'Il manque une pièce pour fabriquer le produit.',
      'L’ordre de fabrication est bloqué.',
      'Quels services faut-il associer pour résoudre le problème ?',
    ],
    'maths-v005-rh-1': [
      'Dans ce dossier fictif, le salaire brut mensuel est de 5100 CHF.',
      'Un avantage vaut 220 CHF par mois.',
      'Quelle rémunération totale retenez-vous pour un mois ?',
    ],
    'maths-v005-rh-2': [
      'La mission fictive dure 5 mois.',
      'Le salaire est de 5100 CHF par mois et l’avantage de 220 CHF par mois.',
      'Combien coûtent ces deux postes pour la mission ?',
    ],
    'maths-v005-rh-3': [
      'La mission fictive dure 5 mois.',
      'Au début, l’équipement coûte 780 CHF et la formation coûte 925 CHF.',
      'Quel est le coût moyen par mois pour ces deux postes ? Arrondissez au centime.',
    ],
    'maths-v005-rh-4': [
      'Une mission temporaire comparable coûte 5900 CHF par mois.',
      'L’autre solution coûte 5320 CHF par mois pour les mêmes postes.',
      'Quel est l’écart mensuel en CHF ?',
    ],
    'maths-v005-crm-5': [
      'Le CRM suit 169 demandes. Parmi elles, 18 restent non satisfaites.',
      'L’objectif est de satisfaire au moins 92 % des demandes.',
      'Trouvez le nombre minimum à satisfaire. Soustrayez le nombre déjà satisfait de ce minimum.',
      'Donnez l’écart en nombre de demandes avec son signe.',
    ],
    'verification-acquis-v008-1': ['Deux entreprises s’envoient régulièrement des commandes.', 'À quoi sert l’EDI dans cet échange ?'],
    'situation-acquis-v008-1': [
      'La gestion du matériel montre que la réception a eu lieu.',
      'La comptabilité n’a pas reçu le justificatif.',
      'Comment rapprochez-vous les deux dossiers ?',
    ],
    'maths-acquis-v008-1': [
      'L’import EDI contient 150 lignes.',
      'Au début, il rejette 9 lignes.',
      'Vous corrigez 4 de ces lignes et elles sont importées.',
      'Quel est le taux final de lignes importées ? Arrondissez à 0,1 %.',
    ],
    'qcm-v009': [
      'Le service client cherche le dernier échange au sujet d’une réclamation.',
      'Quelle fonction du CRM permet de le retrouver ?',
    ],
    'lignes-v009': [
      'Votre collègue reprend une réclamation.',
      'Indiquez deux informations à chercher dans le CRM.',
      'Une doit identifier le client. L’autre doit rappeler les échanges passés.',
    ],
    'classer-fonctions-v009': [
      'Lisez chaque demande interne.',
      'Associez chaque demande à une des trois fonctions suivantes : ERP, CRM ou comptabilité financière.',
    ],
    'choix-multiples-v011': [
      'La réception et la préparation consultent la même référence dans un ERP.',
      'Quelles données peuvent-elles utiliser en commun ?',
    ],
    'vrai-faux-v011': [
      'Deux services utilisent des écrans différents dans le même ERP.',
      'Ils peuvent quand même partager des données.',
    ],
    'associations-v013': ['Lisez le nom de chaque fonction du logiciel.', 'Reliez-le au besoin correspondant de l’entreprise.'],
  },
  '804': {
    'maths-fiche-1': [
      'Les fichiers prennent 8, 11 et 6 Mo.',
      'La limite de cet exercice est de 30 Mo en tout.',
      'Combien de mégaoctets restent libres sous cette limite ?',
    ],
    'maths-fiche-2': ['Vous devez envoyer le devoir à 15 h 15.', 'Il est 14 h 38.', 'Combien de minutes reste-t-il ?'],
    'maths-fiche-3': [
      'Le dossier contient 35 fichiers.',
      'Vous en déplacez 12 vers un autre dossier.',
      'Vous récupérez 2 fichiers supprimés dans le dossier de départ.',
      'Combien de fichiers contient le dossier de départ maintenant ?',
    ],
    'maths-fiche-4': [
      'Dans cet exercice, 1 Go = 1 000 Mo.',
      'Vous avez 1,5 Go de place libre.',
      'Vous ajoutez 420 Mo de fichiers.',
      'Combien de place reste-t-il ?',
    ],
    'maths-fiche-5': [
      'Vous avez 20 adresses de destinataires.',
      'Il y a 3 adresses répétées en trop.',
      'Combien de destinataires différents devez-vous vérifier ?',
    ],
    'maths-fiche-6': [
      'Le premier fichier occupe 180 Mo.',
      'Sa copie prend la même place dans un autre dossier.',
      'Combien de place occupent les deux fichiers ?',
    ],
    'verification-fiche-1': ['Un devoir vous a été donné dans Teams.', 'Où cherchez-vous les consignes et la date limite ?'],
    'verification-fiche-2': ['Vous pouvez envoyer un lien en lecture ou en modification.', 'Quels droits donne chacun de ces liens ?'],
    'verification-fiche-3': [
      'Vous terminez votre travail sur un ordinateur partagé.',
      'Que faites-vous avant de fermer votre session ?',
    ],
    'verification-fiche-4': [
      'Vous lisez la date 03/04.',
      'Pourquoi faut-il vérifier le format régional avant de comprendre cette date ?',
    ],
    'verification-fiche-5': [
      'Vous voulez réutiliser une photo dans un dossier partagé.',
      'Que devez-vous vérifier sur cette photo et ses conditions d’usage ?',
    ],
    'situation-fiche-1': [
      'Toute la classe a reçu un lien qui permet de modifier un fichier.',
      'Une seule personne doit pouvoir le modifier.',
      'Comment réglez-vous les droits ?',
    ],
    'situation-fiche-2': ['Vous avez ajouté le fichier du devoir.', 'Le statut reste « en attente ».', 'Que vérifiez-vous ?'],
    'situation-fiche-3': [
      'Vous travaillez sur un poste partagé.',
      'Une application se bloque.',
      'Que faites-vous pour perdre le moins de travail possible ?',
    ],
    'verification-acquis-v008-1': [
      'Vous trouvez une image sur Internet pour un rapport à distribuer.',
      'Est-elle libre par défaut ? Quel contrôle devez-vous faire ?',
    ],
    'situation-acquis-v008-1': [
      'Votre groupe a remplacé une bonne version du document dans le stockage partagé.',
      'Certaines retouches plus récentes sont utiles.',
      'Comment récupérer l’ancien contenu tout en gardant ces retouches ?',
    ],
    'maths-acquis-v008-1': [
      'Le fichier de réception utilise la virgule décimale.',
      'Il indique 2,75 kg, 1,50 kg et 0,80 kg.',
      'Quel total faut-il obtenir si les virgules sont bien lues à l’import ?',
    ],
  },
  '805': {
    'maths-source-1': [
      'Le rapport contient 3 500 mots.',
      'Vous tapez en moyenne 35 mots en une minute.',
      'Calculez le temps de saisie en minutes, puis en heures et minutes.',
    ],
    'maths-source-2': [
      'Le tableau a six lignes et cinq colonnes.',
      'Aucune cellule n’est fusionnée.',
      'Combien de cellules y a-t-il ?',
    ],
    'maths-source-3': [
      'Le tableau contient 30 cellules à remplir.',
      'Vous prenez en moyenne 1,5 minute pour une cellule.',
      'Combien de temps faut-il pour remplir le tableau ?',
    ],
    'maths-source-4': [
      'Le rapport a 24 pages.',
      'Vous imprimez 20 exemplaires.',
      'Une page imprimée coûte 0,12 CHF.',
      'Quel est le coût total ?',
    ],
    'maths-origine-1': [
      'La page mesure 210 mm de large.',
      'La marge gauche est de 20 mm. La marge droite est de 20 mm.',
      'Quelle largeur reste-t-il pour le tableau ?',
    ],
    'verification-source-1': [
      'Vous saisissez un texte dans Word.',
      'Que fait la touche Entrée ?',
      'Que fait la combinaison Maj + Entrée ?',
    ],
    'verification-source-2': [
      'Vous voulez une table des matières automatique.',
      'Expliquez comment la créer et comment la mettre à jour.',
    ],
    'verification-source-3': [
      'Vous insérez une illustration dans un texte.',
      'Comparez les habillages « Aligné sur le texte », « Encadré » et « Haut et bas ».',
    ],
    'verification-source-4': [
      'Plusieurs paragraphes utilisent le même style.',
      'Comment changer leur mise en forme en une seule fois ?',
    ],
    'verification-source-5': [
      'Le document utilise une note de bas de page et une note de fin.',
      'Où se trouve chacune de ces notes ?',
    ],
    'verification-origine-1': [
      'Votre rapport contient plusieurs figures.',
      'Pourquoi utiliser la commande de légende pour les nommer ?',
    ],
    'verification-origine-2': ['Vous ouvrez l’aperçu du rapport.', 'Que vérifiez-vous avant de lancer l’impression ?'],
    'situation-source-1': [
      'Le rapport de livraison a deux chapitres et trois sous-chapitres.',
      'Quels styles utilisez-vous pour les titres ?',
      'Que vérifiez-vous après avoir changé un titre ?',
    ],
    'situation-source-2': [
      'Le planning a une colonne Jour et quatre colonnes de tournée.',
      'Il doit couvrir cinq jours ouvrables.',
      'Ajoutez une ligne d’en-tête.',
      'Décrivez le tableau à créer.',
    ],
    'situation-source-3': [
      'Vous reprenez une idée d’un document de l’entreprise dans votre rapport.',
      'Quelles informations relevez-vous pour la citation ?',
      'Comment ajouter cette source à la bibliographie ?',
    ],
    'situation-source-4': [
      'La page de garde doit rester sans en-tête.',
      'Sur les pages suivantes, le nom du dépôt doit être en haut et le numéro en bas.',
      'Quels réglages choisissez-vous, puis que vérifiez-vous ?',
    ],
    'situation-origine-1': [
      'Le tableau de réception continue sur une deuxième page.',
      'Proposez deux moyens d’ajuster le tableau tout en gardant les données lisibles.',
      'Vérifiez le résultat sur cette deuxième page.',
    ],
    'verification-acquis-v008-1': [
      'Vous avez inséré des photos de contrôle dans Word.',
      'Qu’ajoutez-vous sous chaque photo pour créer une table des illustrations ?',
    ],
    'situation-acquis-v008-1': [
      'Dans le rapport, certains titres ont un style de titre. D’autres sont seulement en gras.',
      'Comment harmoniser les titres pour pouvoir créer une table des matières ?',
    ],
    'maths-acquis-v008-1': [
      'Le rapport a 17 pages.',
      'Vous imprimez en recto verso et vous n’ajoutez pas de page blanche.',
      'Combien de feuilles faut-il pour 6 exemplaires séparés ?',
    ],
  },
  '806': {
    'maths-fiche-1': [
      'La cellule B2 indique 36 pièces.',
      'La cellule C2 indique un prix unitaire de 7,50 CHF.',
      'Écrivez la formule qui calcule la valeur totale. Donnez le résultat.',
    ],
    'maths-fiche-2': [
      'La cellule B2 contient 8. B3 contient 16 et B4 contient 21.',
      'Quelle formule écrivez-vous dans Excel en français ?',
      'Donnez la somme.',
    ],
    'maths-fiche-3': [
      'Le taux en E1 est de 3 %.',
      'La cellule B2 contient 7 500 CHF.',
      'Écrivez une formule en C2 que vous pouvez recopier en C3.',
      'Quel est le résultat de C2 ?',
    ],
    'maths-fiche-4': ['Calculez =2*(3+4).', 'Calculez aussi =2*3+4.', 'Comparez les deux résultats.'],
    'maths-fiche-5': [
      'Un carton peut contenir 165 pièces.',
      'Vous devez expédier 710 pièces.',
      'Quel est le nombre minimum de cartons à prévoir ?',
    ],
    'maths-fiche-6': [
      'En B8, vous lisez la valeur 0,945.',
      'Choisissez le format pourcentage avec une décimale.',
      'Quel nombre la cellule affiche-t-elle ?',
    ],
    'maths-fiche-7': ['Vous avez les valeurs 26, 39, 41 et 34.', 'Quel résultat donne la fonction MOYENNE pour ces valeurs ?'],
    'verification-fiche-1': [
      'Vous copiez une formule qui utilise B1.',
      'Quelle référence fixe à la fois la colonne et la ligne pendant la recopie ?',
    ],
    'verification-fiche-2': [
      'Le code postal sert d’identifiant. Il commence par un zéro.',
      'Pourquoi faut-il le conserver au format Texte ?',
    ],
    'verification-fiche-3': ['Vous connaissez la référence exacte d’un article.', 'Comment chercher cet article dans le tableur ?'],
    'verification-fiche-4': ['Vous voulez montrer les changements d’un mois à l’autre.', 'Quel type de graphique choisissez-vous ?'],
    'verification-fiche-5': [
      'Vous préparez le fichier qui fournit les données au publipostage.',
      'Comment organisez-vous les colonnes ?',
    ],
    'situation-fiche-1': [
      'Les premières valeurs sont correctes.',
      'Après recopie, les autres lignes affichent 0.',
      'Le taux est toujours dans F1.',
      'Que vérifiez-vous dans les formules ?',
    ],
    'situation-fiche-2': [
      'Vous devez montrer les réceptions des six derniers mois.',
      'Comment préparez-vous vos données et leur présentation ?',
    ],
    'situation-fiche-3': [
      'Vous préparez des lettres par publipostage.',
      'Il manque des noms et les codes postaux ont perdu un caractère.',
      'Que faites-vous avant de créer les lettres ?',
    ],
    'verification-acquis-v008-1': [
      'Plusieurs formules utilisent le taux d’une même cellule.',
      'Pourquoi mettre les signes dollar dans sa référence ?',
    ],
    'situation-acquis-v008-1': [
      'Le classeur de transport indique les volumes de chaque semaine et la part des livraisons à l’heure.',
      'Quel graphique choisissez-vous pour montrer l’évolution de la ponctualité ?',
    ],
    'maths-acquis-v008-1': [
      'Dans Excel, B2 contient 7 pièces et B3 contient 11 pièces.',
      'E1 indique un prix de 3,20 CHF par pièce.',
      'Écrivez la formule à saisir en C2 pour la recopier en C3.',
      'Calculez le résultat en C3.',
    ],
  },
  '807': {
    'maths-fiche-1': [
      'L’exposé dure 8 min.',
      'L’ouverture prend 1 min et les questions 2 min.',
      'Combien de minutes restent pour le contenu principal ?',
    ],
    'maths-fiche-2': [
      'Vous devez imprimer 14 diapositives.',
      'Vous placez 3 diapositives sur une face.',
      'Combien de faces faut-il au minimum ?',
    ],
    'maths-fiche-3': [
      'La présentation automatique comporte 12 diapositives.',
      'Chaque diapositive reste visible 20 s. La transition est comprise dans ce temps.',
      'Combien de temps dure la présentation ?',
    ],
    'maths-fiche-4': ['Vous préparez un support au format 16:9.', 'La largeur est de 1 280 px.', 'Quelle hauteur faut-il choisir ?'],
    'maths-fiche-5': [
      'La vidéo dure 2 min 05 s.',
      'Vous enlevez 18 secondes au début et 12 secondes à la fin.',
      'Combien de temps dure la vidéo après ce montage ?',
    ],
    'maths-fiche-6': [
      'Le tableau comporte 70 lignes. Il y a 56 lignes conformes.',
      'Quel pourcentage de lignes conformes faut-il afficher ?',
    ],
    'verification-fiche-1': [
      'Vous voulez changer la mise en page des diapositives.',
      'Dans quel cas modifiez-vous le masque des diapositives ?',
    ],
    'verification-fiche-2': ['Votre présentation utilise une transition et une animation.', 'Expliquez où agit chacun de ces effets.'],
    'verification-fiche-3': [
      'Vous ajoutez une vidéo à une présentation. Elle peut être incorporée ou liée.',
      'Que devez-vous vérifier avant de présenter ?',
    ],
    'verification-fiche-4': [
      'Le public doit voir votre présentation pendant que vous lisez vos notes.',
      'Comment pouvez-vous faire ?',
    ],
    'verification-fiche-5': [
      'Vous voulez montrer une évolution.',
      'Pourquoi un graphique simple peut-il être plus facile à lire qu’un tableau chargé ?',
    ],
    'situation-fiche-1': [
      'Vous présentez les résultats de quatre semaines de réception.',
      'Proposez trois diapositives.',
      'Indiquez le rôle de chacune.',
    ],
    'situation-fiche-2': [
      'Votre vidéo en ligne fonctionne au bureau.',
      'Dans la salle, Internet n’est pas garanti.',
      'Comment préparez-vous l’exposé ?',
    ],
    'situation-fiche-3': [
      'Sur la feuille imprimée, les titres sont trop petits.',
      'Une série du graphique est difficile à reconnaître en gris.',
      'Que changez-vous pour que la feuille soit lisible ?',
    ],
    'verification-acquis-v008-1': [
      'Vous présentez un nouveau parcours de quai.',
      'Pourquoi séparer les notes pour parler du texte que voit le public ?',
    ],
    'situation-acquis-v008-1': [
      'Sur votre ordinateur, la vidéo de procédure fonctionne.',
      'Vous devez utiliser un autre ordinateur sans connexion pour la projection.',
      'Quel essai faites-vous avant l’exposé ?',
    ],
    'maths-acquis-v008-1': [
      'Vous disposez de 6 minutes en tout.',
      'Vous projetez 6 diapositives de 35 secondes et deux de 55 secondes.',
      'Combien de temps reste pour les échanges ?',
    ],
  },
  '808': {
    'maths-fiche-1': [
      'Vous créez 4 sections. Vous mettez 3 pages dans chaque section.',
      'Ensuite, vous ajoutez 2 pages au total.',
      'Combien de pages avez-vous maintenant ?',
    ],
    'maths-fiche-2': ['La section contient 12 actions.', 'Vous avez terminé 7 actions.', 'Combien d’actions restent-elles ouvertes ?'],
    'maths-fiche-3': [
      'La première note audio dure 3 min 50 s.',
      'La seconde dure 2 min 25 s.',
      'Combien de temps durent-elles ensemble ?',
    ],
    'maths-fiche-4': [
      'Vous avez quatre pages avec des fichiers joints.',
      'Elles occupent 6, 9, 12 et 8 Mo.',
      'Quelle place faut-il prévoir en tout ?',
    ],
    'maths-fiche-5': ['Le groupe avait 24 actions à faire.', 'Il en a terminé 18.', 'Quel pourcentage des actions a-t-il terminé ?'],
    'verification-fiche-1': [
      'Vous avez plusieurs pages de notes sur le même cours.',
      'À quel niveau du bloc-notes les regroupez-vous ?',
    ],
    'verification-fiche-2': ['Vous ajoutez une balise « à faire » à une note.', 'À quoi sert cette balise ?'],
    'verification-fiche-3': [
      'Vous voulez demander à la classe d’utiliser une commande de OneNote.',
      'Pourquoi vérifier la version du logiciel avant ?',
    ],
    'verification-fiche-4': [
      'Vous voulez enregistrer une discussion de groupe.',
      'Quelles informations et autorisations vérifiez-vous d’abord ?',
    ],
    'verification-fiche-5': ['Vous avez converti vos notes manuscrites en texte.', 'Que faites-vous après cette conversion ?'],
    'situation-fiche-1': [
      'Votre groupe relève des observations de stage.',
      'Comment classez-vous les pages ?',
      'Quelle règle choisissez-vous pour écrire leurs titres ?',
    ],
    'situation-fiche-2': [
      'Un nouveau collègue doit pouvoir lire les notes.',
      'Il ne doit pas pouvoir les modifier.',
      'Comment réglez-vous le partage ?',
    ],
    'situation-fiche-3': [
      'Une personne de l’équipe trouve la page vide sur son poste.',
      'Vous pensiez que la page contenait des notes.',
      'Que vérifiez-vous pour comprendre la situation ?',
    ],
    'verification-acquis-v008-1': [
      'Vous rédigez souvent des comptes rendus de quai.',
      'Pourquoi préparer et réutiliser une page modèle ?',
    ],
    'situation-acquis-v008-1': [
      'Dans le bloc-notes partagé, la couleur seule signale des contrôles importants.',
      'Quel autre repère ajoutez-vous pour que l’équipe les retrouve durablement ?',
    ],
    'maths-acquis-v008-1': [
      'Le carnet prévoit une page de prise de poste à chaque jour d’ouverture.',
      'Chaque vendredi, ajoutez une page de bilan.',
      'Combien de pages faut-il pour quatre semaines de cinq jours ?',
    ],
  },
  '809': {
    'maths-fiche-1': [
      'Vous avez prévu 56 lignes de picking.',
      'Vous avez terminé 41 lignes.',
      'Combien de lignes restent à préparer ?',
    ],
    'maths-fiche-2': [
      'Deux personnes préparent des commandes.',
      'Chacune traite 28 lignes par heure pendant 2 h.',
      'Combien de lignes traitent-elles en tout ?',
    ],
    'maths-fiche-3': [
      'Le poste de contrôle attend 35 livraisons.',
      'Le quai en a enregistré 27.',
      'Combien de livraisons restent à enregistrer ?',
    ],
    'maths-fiche-4': [
      'Au départ, 20 palettes attendent.',
      'Vous en traitez 6 et 4 nouvelles palettes arrivent.',
      'Combien de palettes restent dans la file ?',
    ],
    'maths-fiche-5': [
      'La cadence prévue est de 80 unités/h.',
      'La cadence mesurée est de 68 unités/h.',
      'Calculez l’écart en pourcentage de la cadence prévue.',
    ],
    'maths-fiche-6': [
      'Le quai a un retard de 42 colis au début.',
      'Il réduit ce retard de 12 colis/h, en tenant déjà compte des arrivées.',
      'Après combien d’heures le retard disparaît-il ?',
    ],
    'verification-fiche-1': ['L’intralogistique concerne des flux liés à l’entrepôt.', 'Quels flux entrent dans ce domaine ?'],
    'verification-fiche-2': ['Vous voyez un écart sur le tableau de suivi.', 'Quelles données le tableau a-t-il comparées ?'],
    'verification-fiche-3': ['Le poste affiche une alerte.', 'Pourquoi faut-il vérifier à quelle heure elle a été enregistrée ?'],
    'verification-fiche-4': [
      'Le poste de contrôle reçoit une recommandation et une décision.',
      'Qu’est-ce qui distingue ces deux messages ?',
    ],
    'verification-fiche-5': [
      'Un incident est résolu et vous fermez son dossier.',
      'Donnez une information à noter lors de la clôture.',
    ],
    'situation-fiche-1': [
      'Le tableau indique que le convoyeur est arrêté.',
      'Sur place, l’équipe le voit fonctionner.',
      'Que vérifiez-vous et que faites-vous ensuite ?',
    ],
    'situation-fiche-2': [
      'Deux ordres atteignent le même seuil d’urgence.',
      'Une seule personne peut s’en occuper.',
      'Comment décidez-vous lequel traiter en premier ?',
    ],
    'situation-fiche-3': [
      'Vous avez ajouté du personnel au quai.',
      'Le retard continue d’augmenter.',
      'Quelles informations suivez-vous pour comprendre le problème ?',
    ],
    'verification-acquis-v008-1': [
      'Le poste de contrôle réunit des données sur le travail.',
      'Comment ces données aident-elles à préparer le travail et à intervenir pendant le poste ?',
    ],
    'situation-acquis-v008-1': [
      'Le tableau indique une longue file d’attente à la préparation.',
      'L’équipe signale qu’un scanner envoie chaque événement deux fois.',
      'Que vérifiez-vous avant de changer la répartition du personnel ?',
    ],
    'maths-acquis-v008-1': [
      'En 4 heures, le poste termine 312 missions.',
      'L’objectif est de 85 missions par heure.',
      'Combien de missions manquent pour atteindre l’objectif sur toute la période ?',
    ],
  },
}

export function reviewLogistiqueComputingWording(units: readonly LogistiqueUnit[]): LogistiqueUnit[] {
  return units.map((unit) => {
    if (!('prompt' in unit) || unit.wording) return unit
    const lines = falcByModule[unit.module]?.[unit.id.slice(`log-${unit.module}-`.length)]
    return lines ? { ...unit, wording: { normal: unit.prompt, falc: lines.join('\n') } } : unit
  })
}
