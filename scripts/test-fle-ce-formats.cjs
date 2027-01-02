const assert = require('node:assert/strict')
const fs = require('node:fs')
const { createElement } = require('react')
const { renderToStaticMarkup } = require('react-dom/server')
const { root, load } = require('./gattegno-loader.cjs')
const get = name => load(root + '/src/fle/' + name)
const { extraReading, labels, writtenChoices, readingIndices } = get('documents')
const { readingBank } = get('lectures/bank')
const { scenePool } = get('comprehension/scenarios')
const { noticeArt } = get('documents/notice-art')
const { ScenarioPage } = get('scenarios/ScenarioPage')
const { readingLevel } = get('documents/lectures/support')
let questionCount=0
const texts = new Set()
const firstIndex = {
  salutations:22, identite:34, nationalites:33, metiers:34,
  'a1-l02':25,
  etatCivil:25,
  parente:25,
  descriptionLieu:29, portrait:31, caractere:28,
  dateInvitation:44, mois:39, saisons:44, heureInvitation:44,
  'a1-l03':40, buffet:40,
  adresse:37, logements:37, 'a1-l04':37,
  'a1-l05':33, reparateurs:33, pannes:33,
  'a1-l06':40, qualites:40, voisinage:40, animaux:40,
  vieClasse:40,
  'a1-l07':42,
  campus:42,
  materiel:42,
  devoirs:42,
  inscription:42,
  tempsJournee:39,
  rituels:39,
  'a1-l08':39,
  troisRepas:39,
  quotidien:39,
  outilsBureau:36,
  'a1-l09':36,
  entreprise:36,
  'a1-l10':39,
  cadeaux:39,
  couleurs:39,
  accessoires:39,
  matieres:39,
  tenue:39,
  'a1-l11':39,
  boissons:39,
  marche:34,
  'a1-l12':34,
  viennoiseries:34,
  patisseries:34,
  recette:34,
  monCorps:30,
  monVisage:30,
  'a1-l13':30,
  consultation:30,
  symptomes:30,
  soignants:30,
  centres:30,
  'a1-l14':30,
  medicaments:30,
  soins:30,
  blessures:30,
  garde:30,
  'a1-l15':34,
  itineraire:34,
  lieuxVille:34,
  'a1-l16':34,
  billets:34,
  voiture:34,
  autocar:34,
  'a1-l17':38,
  bagages:38,
  formalites:38,
  'a1-l18':38,
  pension:38,
  chambre:38,
  paysages:38,
  meteo:38,
  'a1-l19':44,
  'a1-l20':44,
  musees:44,
  lieuxCulturels:44,
  artistes:44,
  'a2-l01':43,
  'achatA2':43,
  'paiementA2':43,
  'livraisonA2':43,
  'savA2':43,
  'autoA2':39,
  'a2-l02':39,
  'locationAutoA2':39,
  'a2-l03':38,
  'visiteA2':38,
  'demenagementA2':38,
  'a2-l04':41,
  'sejourA2':41,
  'banqueA2':41,
  'forfaitA2':41,
  'reportageA2':37,
  'a2-l05':37,
  'piqueNiqueA2':44,
  'a2-l06':44,
  'salsaA2':44,
  'a2-l07':44,
  'preparatifsA2':44,
  'a2-l08':44,
  'venteLivresA2':39,
  'a2-l09':39,
  'collecteA2':39,
  'a2-l10':39,
  'menuVegetarienA2':37,
  'a2-l11':37,
  'poterieA2':34,
  'a2-l12':34,
  'saladeA2':37,
  'a2-l13':38,
  'sentierA2':38,
  'a2-l14':38,
  'gardeA2':34,
  'a2-l15':34,
  'parcoursSanteA2':34,
  'a2-l16':34,
  'coursesA2':37,
  'a2-l17':37,
  'loyersA2':33,
  'a2-l18':34,
  'pauseA2':34,
  'a2-l19':34,
  'orientationA2':39,
  'a2-l20':39,
  'boulangerieA2':39,
  'a2-l21':39,
  'candidatureA2':39,
  'a2-l22':39,
  'creationA2':34,
  'depotA2':39,
  'a2-l23':39,
  'fle-b1-l01':28,
  'a2-l24':39,
  'fle-b1-l03':29,
  'fle-b1-l02':30,
  'fle-b1-l05':28,
  'fle-b1-l04':29,
  'fle-b1-l07':27,
  'fle-b1-l06':28,
  'fle-b1-l09':28,
  'fle-b1-l08':29,
  'fle-b1-l11':27,
  'fle-b1-l10':28,
  'fle-b1-l13':28,
  'fle-b1-l12':27,
  'fle-b1-l15':28,
  'fle-b1-l14':28,
}
const topics = {
  'fle-b1-l14':/bénévol|rivière|arbre|forêt|nature|jardin|planté|prairie|ruisseau|reboisement|parc|sentier|quartier/iu,
  'fle-b1-l15':/quartier|voisin|rue|trajet|bus|vélo|tram|piste|piéton|parc|jardin|déplacement|circulation|trottoir|place|train|route|commune|gare/iu,
  'fle-b1-l12':/appareil|invent|capteur|prototype|caméra|câble|écran|machine|système|technologie|bouton/iu,
  'fle-b1-l13':/information|média|article|photo|source|vidéo|nouvelle|presse|journal|message|réseau|site|rumeur|radio|vérifi|reportage/iu,
  'fle-b1-l10':/habitud|bien-être|pause|reposer|repos|sommeil|déconnect|détente|détendre|promenade|rituel|routine|fatigu/iu,
  'fle-b1-l11':/repas|cuisine|plat|menu|aliment|viande|poisson|légumes|déjeuner|dîner|goûter|manger|mange|restaurant|recette|allerg|boisson/iu,
  'fle-b1-l08':/projet|réunion|équipe|priorité|ordre du jour|compte rendu|tâche|comité|groupe/iu,
  'fle-b1-l09':/santé|aide|cabinet|médecin|rendez-vous|pharmacie|assurance|hôpital|infirm|patient|urgence|soins|symptôme|douleur|consultation|dentiste/iu,
  'fle-b1-l06':/emploi|travail|candidat|recrut|entretien|annonce|poste|cv|métier|embauche|postul/iu,
  'fle-b1-l07':/coloc|logement|appartement|immeuble|bail|locataire|propriétaire|loyer|chambre|voisin|régie|charges|studio/iu,
  'fle-b1-l04':/visite|expo|musée|château|patrimoine|sortie|guide|promenade|statue|monument/iu,
  'fle-b1-l05':/achet|achat|panne|devis|garantie|répar|reçu|ticket|magasin|facture|rembours|vend|prix|échang|défaut|atelier/iu,
  'fle-b1-l02':/formation|cours|diplôme|attestation|prérequis|inscri|parcours|études|examen|stage|apprenti|certificat/iu,
  'fle-b1-l03':/voyag|départ|retard|billet|train|bus|valise|quai|correspondance|trajet|gare|bagage|réservation|avion|hôtel|bateau|autocar/iu,
  'a2-l24':/horaire|service|planning|échang|remplac/iu,
  'fle-b1-l01':/souven|récit|photo|école|mémoire|fête|album|témoign|racon|ancien|veille/iu,
  'a2-l23':/salaire|paie|brut|prime/iu,
  'depotA2':/dépôt|entrepôt|quai|logistique|badge|vestiaire|gilet|colis|carton|camion/iu,
  'creationA2':/création|présent|projet|dessin|croquis|vêtement|couture|tissu|robe/iu,
  'a2-l22':/accueil|réception/iu,
  'candidatureA2':/CV|candidature|postuler|recrutement|lettre de motivation/iu,
  'a2-l21':/stage|stagiaire/iu,
  'boulangerieA2':/boulanger|fournil|croissant|baguette|pain|pâtiss|farine|viennoiserie|gâteau|brioche/iu,
  'a2-l20':/formation|cours|inscri|inscription|soir|aide|diplôme|atelier|facture/iu,
  'orientationA2':/métier|stage|formation|emploi|diplôme|orientation|apprenti|profession|travail|candidature/iu,
  'a2-l19':/calme|répét|répèt|présent|exposé|entretien|tranquille|bibliothèque|parler|silence|bureau/iu,
  'pauseA2':/pause|parl|parole|calme|concentr|répét|exposé|oral|voix|présentation|silence|phrase|réunion/iu,
  'a2-l18':/trajet|train|tram|bus|marche|vélo|gare|sentier|chemin|téléphérique|voiture|voyage/iu,
  'loyersA2':/loyer|location|logement|appartement|studio|maison|immeuble|chambre|régie|bail|locataire/iu,
  'a2-l17':/ingrédient|noix|recette|sésame|allerg|étiquette|composition|aliment|pâte|sirop|soupe/iu,
  'coursesA2':/courses|marché|panier|légume|fruit|repas|épicerie|magasin|caisse|achat|provisions/iu,
  'a2-l16':/entraîn|séance|sport|stade|club|piscine|tennis|patinoire|karaté|danse|hockey|rugby|boxe|yoga|basket|natation|patins|ski|kayak/iu,
  'parcoursSanteA2':/parc|course|courir|courait|courais|coureur|sentier|fontaine|entraînement|randonnée|sport/iu,
  'a2-l15':/dentiste|dentaire|dentifrice|dents?\b|cabinet|bouche|rendez-vous|assurance|radiographie/iu,
  'gardeA2':/cabinet|médecin|pharmacie|hôpital|garde|rendez-vous|salle d’attente|consultation/iu,
  'a2-l14':/pluie|pluvieu|pleut|pleuv|soleil|nuages?|grêle|tempête|neige|brouillard|orage|vent|météo|averses?|vacances|plage|musée|ciel|séjour|temps|camping|billet|réserv/iu,
  'sentierA2':/bateau|barque|ponton|port\b|sentier|lac\b|pont\b|marche|rivière|pêcheur|camping|traversée|île\b|chemin|cascade|randonnée|canoë|plage|rive\b/iu,
  'a2-l13':/dessin|cinéma|film|théâtre|concert|musique|piano|calme|promen|tranquille|silence|parc|livre|lire|lecture|visite|musée|exposition|danse|atelier|yoga|billard|jeu|échecs|puzzle|jardin|pein|tricot|violon|flûte|pêch|spectacle|bibliothèque|balade|natation|cartes|marcher|club|conte|spectateur/iu,
  'saladeA2':/salade|saladier|repas|déjeun|légume|tomate|cuisin|couteau|r[îi]z|recette|sauce|soupe|concombre|couvert|dîner|pain|marché|plat|prépar|invité|goûter|fourchette/iu,
  'a2-l12':/peint|essai|matériel|pinceau|photo|dessin|couleur|tableau|prêt|feuille|crayon|cours|papier|gomme|palette|atelier/iu,
  'poterieA2':/poterie|potière|vase|bol|four|cuisson|outil|assiette|pinceau|terre|inscri|tablier|tasse|peinture|atelier|cours|fiche|formulaire|retrait|pot |pots /iu,
  'a2-l11':/midi|déjeune|repas|déjeun|menu|attend|pause|service|plat|mang|salade|cantine|restaurant|comman|sandwich|pâtes|addition|poulet|café|pizz|cuisson|buffet|caisse|soupe|livraison/iu,
  'menuVegetarienA2':/menu|végétari|viande|repas|offre|soupe|légum|poisson|plat|cantine|restaurant|salade/iu,
  'a2-l10':/don|vélo|pneu|offr|propos|association|livr|foyer|vêtement|collecte|chaise|meuble|atelier|couverture|carton|répar|jouet|casserole|pain|village|pelle|recher|accepte|bibliothèque|outils/iu,
  'collecteA2':/collecte|vêtement|habit|tri|carton|pull|pantalon|don|paire|gants?|manteau|veste|dépôt|boîte|bénévol|camion|vestiaire|linge|tissu|couture|lavage|chemise|chariot|chaussures/iu,
  'a2-l09':/devoir|soutien|école|maître|leçon|lecture|agenda|aide|calcul|inscription|professeur|révis|classe|élève|exercice|travail|cahier|groupe|atelier|français|consigne|cartable/iu,
  'venteLivresA2':/livre|kermesse|vente|roman|album|caisse|bibliothèque|journal|magazine|stand|carton|monnaie|sortie|lecteur|affiche|acheter|paier|paiement|histoire/iu,
  'a2-l08':/salle|réserv|contrat|location|lou[ée]|tarif|accueil|prix|habitants|budget|places|clé|groupe|théâtre|cuisine|calendrier|horaire|meubles|associations?|boîte|devis/iu,
  'preparatifsA2':/fête|prépar|décor|table|jardin|guirlande|buffet|gâteau|repas|invit|spectacle|barbecue|organis|service|cadeau|concert/iu,
  'a2-l07':/langue|français|café|groupe|conversation|lecture|débat|rencontre|discussion|bibliothèque|lecteur|récit|livre|parl|jeu|guitariste|étudiant|carte|joueur|échange|médiathèque|débutant/iu,
  'salsaA2':/salsa|dans[ea]|bal|musique|studio|répétition|cours|spectacle|groupe|piste|chant|scène|musicien/iu,
  'a2-l06':/comité|invitation|invit[ée]|inscri|répon|confirm|prév[eé]|rencontre|association|fête|particip|repas|groupe|places?|parc|voisin|attendr|boisson|verres?|présence/iu,
  'piqueNiqueA2':/pique-niqu|repas|panier|parc|rivière|sandwich|bouteille|pain|boisson|boîte|barbecue|gâteau|salade|goûter|table|gril|gourde|pomme|jus|limonade|nappe|fromage|couverture|promenade|verre|déjeuner|plats?/iu,
  'a2-l05':/exposition|musée|statue|galerie|visite|guid[eé]|bibliothèque|photo|tableau|gare|spectacle|sculpture|portrait|artiste|dessin|collection|œuvre|portrait|affiche|salle/iu,
  'reportageA2':/marché|reportage|interview|journal|marchand|radio|vente|vendeu|producteur|filmer|caméra|tournage|télévision|stand|studio|micro|photo|enregistrement|panier|émission/iu,
  'forfaitA2':/téléphon|forfait|mobile|giga|internet|appel|réseau|abonnement|ligne|smartphone|boutique|facture|données|carte|chargeur|tarif|magasin/iu,
  'banqueA2':/banqu|carte|compte|facture|agence|relevé|retrait|distributeur|monnaie|francs|guichet|virement|espèces|paiement|reçu|formulaire|portefeuille|pay[ée]|billet/iu,
  'sejourA2':/séjour|permis|renouvel|passeport|photo|attestation|convocation|guichet|photocop|enveloppe|titre|visa|signature|rappel|dossier|preuve d’envoi/iu,
  'a2-l04':/commune|mairie|guichet|arrivée|adresse|habitants|formulaire|domicile|dossier|attestation|accueil|passeport|carte|photocopie|documents|papier|signature|convocation|contrôle|habiter|bureau|déménag|lettre|bail|enveloppe|emména/iu,
  'demenagementA2':/déménag|transport|carton|canapé|armoire|escalier|ascenseur|camion|miroir|commode|lit|tabouret|clé|table|fauteuil|chaise|emball|chargement|chariot|caisse|meuble|emménag/iu,
  'visiteA2':/logement|appartement|salon|cuisine|chambre|fenêtre|cave|garage|volet|escalier|immeuble|balcon|placard|plan(ch| )|radiateur|terrasse|clôture|portail|serrure|jardin|visite|pièce|maison|prise|régie|studio|porte/iu,
  'a2-l03':/logement|studio|chambre|maison|appartement|loyer|charges|locat|formulaire|dossier|annonce|immeuble|régie|bail|gérance|visite|attestation|signature|propriétaire|lou[eé]|candidat/iu,
  'locationAutoA2':/location|lou[eé]|guichet|voiture|camion|véhicule|agence|contrat|réserv|permis|clés?|minibus|facture|conduct|prix|pneu|siège|parking|garag|carte de crédit|assurance/iu,
  'a2-l02':/train|tram|métro|bus|autocar|ferry|ticket|gare|billet|wagon|navette|quai|départ|conducteur|automate|arrêt|ligne|abonnement|bateau|voie/iu,
  'autoA2':/voiture|auto|parking|conduct|volant|condui|gare[rz]|ceinture|pneu|garage|péage|route|pont|tunnel|piste cyclable|passage piéton|rond-point|camion|carburant|moto|station|mécanicien|véhicule|carrosserie|trajet|détour|feu|siège|coffre/iu,
  'savA2':/panne|cass|abîm|répar|retour|échange|remplac|problème|téléphone|écran|technicien|atelier|garantie|défaut|matériel|appareil|remboursem|rendre|facture|chargeur|câble|ordinateur|ticket|clavier|télécommande|casque|vendeur|magasin|devis|montre|boutique|rapporter|livreur|formulaire|mécanicien/iu,
  'livraisonA2':/livr(aison|eur|euse|é|ons|e |ent)|colis|paquet|avis|lettre|poste|carton|guichet|facteur|camion|enveloppe|envoi|command|retrait|casier|signature/iu,
  'paiementA2':/pay[éea]|paiement|facture|billet|carte|monnaie|caisse|franc|portefeuille|banque|virement|versement|espèces|règl|montant|reçu|retrait/iu,
  'achatA2':/magasin|vendeu|caisse|ticket|achat|prix|command|client|article|échange|achet|boutique|reçu|pay[éea]|v[ée]lo|veste|lampe|monnaie|portefeuille|bon |chaussures|dépôt/iu,
  'a2-l01':/appareil|bouilloire|aspirateur|écran|fer |machine|frigo|réfrigérateur|four|lave-|lavage|livraison|ventilateur|chauff|grille-pain|cafet|mixeur|sèche-linge|congél|télévision|transport|prix|achat|offre/iu,
  artistes:/artiste|musici|chante|piano|pianiste|violon|clown|danse|peint|dessin|spectacle|acteur|actrice|comédien|photo|réalisat|orchestre|chorale|guitar|cirque|théâtre|scène|jou[eé]/iu,
  lieuxCulturels:/spectacle|théâtre|film|scène|danse|orchestre|concert|cinéma|représentation|acteur|musicien|festival|bibliothèque|entrée|galerie|centre culturel|musée|médiathèque|salle|exposition|billet|guichet/iu,
  musees:/musée|visite|exposition|guide|portrait|tableau|sculpture|mosaïque|œuvre|aquarelle|salle des|dessin/iu,
  'a1-l20':/spectacle|théâtre|film|scène|danse|orchestre|concert|cinéma|représentation|acteur|musicien|festival|pièce|opéra|bal\b|invitation|cirque|ballet|guitare|chanteuse|chanson|musique|défilé|comédie|clown|billet/iu,
  'a1-l19':/vélo|tennis|sport|piscine|nager|natation|football|foot\b|randonnée|patin|glace|course|ballon|yoga|judo|escalade|ping-pong|badminton|balade|piste|club|raquette/iu,
  meteo:/pluie|pleuv|pleut|neig|vent|froid|givre|gel|grêl|nuage|orage|averse|chaleur|soleil|temps|couvert|température|degrés|chaud|météo|brouillard|tonnerre/iu,
  paysages:/lac|montagne|rivière|glac|sentier|chemin|forêt|bois|paysage|vallée|colline|cascade|étang|marais|prairie|sommet|ruisseau|vignes|Rhin|pâturage/iu,
  chambre:/chambre|dortoir|lit|fauteuil|bureau|lampe|oreiller|tiroir|miroir|armoire|couverture|rideau|matelas|table de nuit/iu,
  pension:/demi-pension|pension|formule|repas|restaura|déjeuner|cuisine|buffet|pique-nique|terrasse|menu|manger/iu,
  'a1-l18':/chambre|réserv|hôtel|auberge|nuit|refuge|dortoir|séjour|pension|accueil|logement|réception/iu,
  formalites:/passeport|identité|visa|formulaire|signature|guichet|embarquement|billet|réservation|document|papiers|carte|dossier|liste des passagers|train scolaire|lettre de stage/iu,
  bagages:/bagage|valise|soute|sac|tapis|douane|enregistrement|étiquette|cabine|poussette|souvenir|contrôle/iu,
  'a1-l17':/\bvols?\b|avion|aéroport|terminal|terminaux|escale|embarquement|décoll|compagnie aérienne/iu,
  autocar:/autocars?|\bcars?\b|soute|gare routière|conductrice|chauffeur/iu,
  voiture:/voiture|covoiturage|parking|passager|véhicule|conductrice|conducteur|station-service|trajet|rouler|ceinture|clignotant|pneu|garage|condui|carburant|essence|volant|camionnette/iu,
  billets:/billet|ticket|abonnement|cartes? de (?:bus|transport)|aller-retour|titre de transport|valideur|cartes? journalières?|tarif|tram|métro|zone|automate|carte de dix|carte pour le mois/iu,
  'a1-l16':/train|horaire|gare|voie|quai|wagon|départ|correspondance|contrôleur|arrivée/iu,
  lieuxVille:/gare|marché|mairie|parc|piscine|bibliothèque|restaurant|pharmacie|cinéma|théâtre|hôtel|magasin|école|musée|centre|poste|banque|hôpital|stade|librairie|patinoire|gymnase|marchand|épicerie|boulangerie|jardin municipal|maison de quartier|laverie|office de tourisme/iu,
  itineraire:/chemin|pied|rue|trottoir|avenue|passage|tourne|tourné|carrefour|rond-point|piéton|à gauche|à droite|tout droit|marche|sentier|direction|trajet|promenade|flèche|plan|longe|traverse|balade/iu,
  'a1-l15':/bus|transport|arrêt|trajet|tram|ligne|chauffeur|navette/iu,
  garde:/pharmac|garde|guichet|liste des gardes/iu,
  blessures:/bless|chute|tomb|cass|fracture|béquille|coup|accident|pansement|plâtre|bandage|mal au|mal à/iu,
  soins:/soin|hygiène|toilette|trousse|pansement|masque|savon|shampoing|dentifrice|brosse|thermomètre|crème solaire|serviette/iu,
  medicaments:/médicament|comprimé|gélule|sirop|pommade|pilulier|flacon|tube|pharmac/iu,
  'a1-l14':/pharmac|ordonnance|étiquette|assurance|caisse maladie|reçu|notice|ticket|bon de retrait|facture|quittance|carnet de vaccination|bulletin de livraison/iu,
  centres:/centre|maison de santé|hôpital|hospitali|maternité|soins|urgence|cabinet|clinique|pharmaci|dentiste|médecin|permanence|radiologie|laboratoire|médical|pédiatre|pédiatrie/iu,
  soignants:/soin|soignan|médecin|docteur|infirm|pédiatre|dentiste|dentaire|pharmaci|ambulanc|physiothérapeute|opticien|sages?-femmes?|orthophoni|diététic|ergothérapeute|laboratoire|logopédiste|médical|secourist|assistant|santé/iu,
  symptomes:/symptôme|fièvre|toux|touss|éternu|mouch|frisson|gorge|nausée|fatigu|mal\b|bouton|température|gonfl|gratt|rougeur|taches rouges|tête (qui )?tourn|voix|gencive|trembl|vertige|nez|yeux|rhume|vomir/iu,
  consultation:/rendez-vous|consultation|cabinet|médecin|médical|visite|contrôle|examen|dentiste|séance|soins|clinique|hôpital/iu,
  'a1-l13':/mal\b|douleur|douloureu|maux/iu,
  monVisage:/visage|œil|yeux|nez|bouche|joue|menton|oreille|front|dent|sourcil|lèvre|cheveu|moustache|barbe|lunette|cils?/iu,
  monCorps:/corps|pied|bras|main|coude|poignet|épaule|genou|cheville|dos|jambe|doigt|tête|ventre|orteil|pouce|cuisse|cou\b/iu,
  recette:/recette|gramme|litre|quantité|cuillère|portion|balance|cuisson|ingrédient|peser|poids|doseur|mesur|kilo|tasse|louche|bouteille|parts/iu,
  patisseries:/pâtiss|gâteau|biscuit|tarte|éclair|dessert|macaron|muffin|flan/iu,
  viennoiseries:/viennoiserie|croissant|brioche|pains? aux? (?:chocolat|lait|raisins)|chausson/iu,
  'a1-l12':/pain|baguette|sandwich|boulanger|fournil|tartine|tresse/iu,
  marche:/fruit|légume|pomme|poire|pêche|prune|raisin|orange|citron|banane|abricot|cerise|fraise|framboise|melon|kiwi|avocat|courgette|courge|salade|tomate|patate|poireau|carotte|épinard|chou|concombre|radis|oignon|poivron|brocoli|aubergine|champignon|pois|haricot/iu,
  boissons:/eau|café|jus|thé|infusion|tisane|boisson|sirop|chocolat|verre|lait|limonade|bouteille/iu,
  'a1-l11':/viande|végétarien|jambon|saucisse|steak|lardon|poulet/iu,
  tenue:/tenue|vêtement|habit|pantalon|jupe|robe|casquette|veste|chemise|chapeau|maillot|casque|chaussette|short|bonnet|gilet|manteau|sac|gants?|pyjama|pull|bouton|bottes?|foulard|lunettes?|chaussures?|blouse|sandales?|cravates?|costume|écharpe|baskets?|tablier|kimono|tee-shirt|jean|chaussure|badge/iu,
  matieres:/matière|laine|lin\b|toile|soie|cuir|coton|carton|tissu|papier|métal|verre|plastique|bois|velours|caoutchouc|feutre|polyester|daim/iu,
  accessoires:/gants?|lunettes|montre|bague|bonnet|foulard|cravate|sac|casque|portefeuille|parapluie|casquette|valise|accessoire|portemonnaie|porte-monnaie|panier|ceinture|écharpe|clé|boucle|bijou|collier|chaîne|barrette|élastique|pince|chapeau|bracelet|étui|lacet|bretelle|gourde|sangle|fermoir|broche|tour de cou|pochette/iu,
  couleurs:/couleur|bleu|rouge|orange|jaune|vert|gris|brun|violet|rose|blanc|noir|doré|clair|foncé|beige/iu,
  cadeaux:/cadeau|offr|offe|anniversaire|surprise|paquet|fête|bon |bons |participe|remerc|présent|coffret|retrait|souvenir|mariage|naissance|bouquet|départ|donne|carte|bijou|bague|choi|maîtresse|ruban|achat|achèt|acheté|vente|dessin|achete/iu,
  'a1-l10':/essai|essay|taille|cabine|pointure|vêtement|pantalon|chemise|bottes|chaussure|pull|robe|jupe|veste|manteau|blouse|ceinture|gant|bonnet|tee-shirt|t-shirt|costume|chapeau|short|casque|kimono|maillot|tenue|tablier|fermeture/iu,
  entreprise:/entreprise|bâtiment|usine|magasin|garage|travail|employé|réunion|bureau|chef|direction|équipe|service|atelier|formation|emploi|stage|stagiaire|livraison|fournisseur|réception|personnel|dépôt|responsable|client|stock|badge|cantine|caisse|commande|entretien|directrice/iu,
  'a1-l09':/collègue|travail|équipe|remplac|poste|responsable|caisse|chef|atelier|employé|service|bureau|vendeur|magasin|apprenti|accueil|formatrice|personnel|boutique|réunion|livraison|entreprise|nouvelle|dépôt|stagiaire/iu,
  outilsBureau:/ordinateur|bureau|écran|souris|clavier|câble|chargeur|tablette|téléphon|courriel|pièce jointe|imprim|photocop|trombone|casque|enveloppe|feutre|tableau|agenda|facture|calculatrice|papier|USB|fichier|dossier|stylo|classeur|crayon|copieur|prise|lampe|cartouche|touches|badge|affiche/iu,
  quotidien:/march|promen|téléphon|cours|devoir|aspirateur|lave-linge|lessive|ménage|rang|cuisin|boire|bois|mang|repas|dorm|dors|sommeil|couch|sieste|lit|journée|activité|guitare|aller à pied|linge/iu,
  troisRepas:/repas|petit déjeuner|déjeuner|tartine|dîn|souper|soupe|pain|riz|confiture|poisson|lait|mang|menu|café|cantine|dessert/iu,
  'a1-l08':/douche|savon|serviette|shampoing|cheveu|pantalon|chemise|pyjama|toilette|brosse|se lave|se coiffe|vêtement|peigne|miroir|manteau|chaussure|lavabo|coiffure|coiffeuse|rasoir|dentifrice/iu,
  rituels:/réveil|coucher|couch|soir|matin|nuit|lever|lit|pyjama|brosse|dentifrice|oreiller|couverture|endorm|toilette|lavabo|dorm|dort|chambre|chausson|se doucher|habitud/iu,
  tempsJournee:/journée|matin|midi|soir|nuit|semaine|week-end|lever du soleil|coucher du soleil|jour|heure|crépuscule|aurore|horloge/iu,
  inscription:/inscri|s’inscr|carte|badge|guichet|étudiant|formulaire|dossier|passeport|courriel|signature|inscription|place|attestation|pièce d’identité/iu,
  devoirs:/devoir|examen|exposé|test|révis|diplôme|épreuve|corrig|réponse|exercic|copie|apprend|dictée|apprenez|apprends|cahier|fiche|oral|résultat|prépar|note|convocation|lecture|professeur|consigne/iu,
  materiel:/matériel|consigne|gomme|feutr|crayon|agrafe|ciseaux|surligneur|feuill|papier|fiche|ca(?:rte|hier|rton)|livre|trousse|sac|stylo|colle|collez|classeur|règle|taille-crayon|équerre|pinceau|découp|tableau|compas|calculatrice|pochette|tablette|photocopie|imprimante|dossier|couverture|carnet|dictionnaire|correcteur|intercalaire|étiquette/iu,
  campus:/école|campus|classe|bureau|gymnase|cour|couloir|hall|collège|secrétariat|bibliothèque|cantine|université|bâtiment|étage|salle|escalier|professeur|élève|entr[ée]|laboratoire/iu,
  'a1-l07':/heure|h |h$|leçon|cours|semaine|agenda|soir|matin|horaire|calendrier|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|horloge|midi/iu,
  vieClasse:/classe|élève|prof|règle|cours|casier|tableau|cahier|chaise|école|bureau|livre|lecture|écrire|sonnerie|récréation|secrétariat|matériel|pédagogie|enseign|leçon|groupe|main|voisin|concierge|dictée|ardoise|stylo|consigne/iu,
  'a1-l06':/immeuble|étage|ascenseur|palier|façade|hall|cave|digicode|entrée|garage|escalier|boîte aux lettres|boîtes aux lettres|appartement|volet|parking|couloir|portail|balcon|cour|logement|bâtiment|studio|cage|interphone|concierge|clés/iu,
  qualites:/voisin|timide|timidité|sour|bonjour|patien|impatien|discr|calme|paix|silence|poli|génére|gentil|aide|bruit|merci|respect|colère|saluer|bavard|triste|réservé|solidaire|porte|salu/iu,
  voisinage:/voisin|poubelle|déchet|propre|nettoy|cour|balai|lessive|laver|buanderie|silence|bruit|immeuble|tri|ordure|couloir|ménag|règlement|balcon|cave|hall|résidence|locataire|commune|chiffon|brosse|recycl|lavage|seau|éponge|compost|verre/iu,
  animaux:/caneton|chien|chat|lapin|oiseau|hamster|tortue|souris|canard|poule|cheval|vache|niche|mouton|animal|animaux|vétérinaire|poisson|poney|chevaux|coq|chèvre|canari|hérisson|agneau|grenouille/iu,
  pannes:/panne|humidité|répar|cass|bloqu|coinc|fuite|froid|goutte|coupure|grince|clignote|s’arrête|l’arrêt|s’éteint|ne .{1,26} (?:pas|plus)|plus d’eau|abîm|n’a pas sonné|bruit|pluie|problème|bouge|tombe|retarde|revient à zéro|reste éteinte|garde votre argent|mouillées|entends rien/iu,
  reparateurs:/répar|dépann|technicien|plomb|électric|chauffagiste|serrur|menuis|peint|maçon|cordonn|vitri|couvr|artisan|ouvri|couturi|horlog|carreleur|mécanicien/iu,
  'a1-l05':/appareil|machine|lave-linge|sèche-linge|lave-vaisselle|ventilateur|écran|télé|radio|réveil|micro-ondes|four|fer à repasser|mixeur|chauffe-eau|cafetière|bouilloire|grille-pain|congélateur|réfrigérateur|frigo|aspirateur|lampe|imprimante|tablette|ordinateur|robot|enceinte/iu,
  'a1-l04':/salon|chambre|cuisine|bureau|escalier|buanderie|cave|salle|garage|hall|jardin|cour|entrée|toit|couloir|terrasse|véranda|balcon|fenêtre/iu,
  logements:/appart|résidence|chambre|maison|chalet|logement|loyer|villa|colocat|studio|immeuble|hôtel|dortoir|gîte|tour|ferme|camping|caravane|tente|auberge|foyer|refuge|cabane|duplex|château/iu,
  adresse:/adresse|rue|avenue|numéro|localité|code postal|guichet|route|chemin|place du|passage des|NPA|allée des|case postale|quai du|portail|nom de famille/iu,
  mois:/\b(?:janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\b/iu,
  heureInvitation:/\b(?:heures?|midi|minuit|h)\b/iu,
  'a1-l03':/invit|viens|venir|fête/iu,
  buffet:/\bbuffets?\b/iu,
  saisons:/(?<!\p{L})(?:printemps|été|automne|hiver)(?!\p{L})/iu,
}
// Même comparaison que pour les lectures A1 en deux versions.
// Les majuscules et les chiffres ne suffisent pas à distinguer deux scénarios.
const byTriple = new Map()
const previous = new Map()
function checkOriginality(key, text) {
  assert.ok(!previous.has(key), key)
  const words = text.replace(/\p{Lu}\p{L}*|\d+/gu, '#').toLowerCase().match(/[\p{L}#]+/gu)
  const triples = new Set(words.slice(2).map((_, i) => words.slice(i, i + 3).join(' ')))
  // Seuls les documents partageant au moins un triplet peuvent dépasser le seuil.
  // Chaque triplet distinct de la lecture courante compte au plus une fois.
  const common = new Map()
  for (const triple of triples) {
    if (!byTriple.has(triple)) byTriple.set(triple, [])
    const matches = byTriple.get(triple)
    for (const other of matches) common.set(other, (common.get(other) ?? 0) + 1)
    matches.push(key)
  }
  for (const [other, count] of common) {
    const similarity = 2 * count / (triples.size + previous.get(other))
    assert.ok(similarity < .45, other + ' / ' + key + ' · ' + similarity)
  }
  previous.set(key, triples.size)
}

// La première série conserve ses indices et précède les nouveaux supports.
for (const [unit, first] of Object.entries(firstIndex)) {
  const rows = writtenChoices(unit, 'CE')
  const active = readingIndices(unit).map(i => rows[i])
  const counts = Object.keys(labels).map(genre => active.filter(r => r.genre === genre).length)
  assert.ok(counts.every(n => n >= 10), unit + ' · ' + counts)
  assert.ok(!extraReading(unit, first - 1)?.source.id.startsWith('fle-ce/'))
  // Conserver toutes les situations originales des séries existantes.
  // Les textes partagés ne comptent pas dans les dix exemples par format.
  const topic = topics[unit]
  if (topic) {
    for (const genre of Object.keys(labels)) {
      // Les scènes génériques de secours ne remplacent pas une banque de situations dédiées.
      if (genre === 'situation' && readingBank(unit)) {
        assert.equal(rows.slice(0, first).filter(row => row.genre === genre).length, 25, unit)
        continue
      }
      assert.ok(rows.slice(first).filter(row => row.genre === genre).length >= 10, unit + '/' + genre)
    }
  }
  for (let scenario = first; scenario < rows.length; scenario++) {
    const { genre, source, title, image, from, to } = extraReading(unit, scenario)
    const key = unit + '/' + title
    assert.ok(source.id.startsWith('fle-ce/' + unit + '/'), key)
    assert.deepEqual(rows[scenario], { title, genre }, key)
    const text = source.support.texte
    assert.ok(!texts.has(text), key)
    texts.add(text)
    checkOriginality(key, text)
    const length = text.split(/\s+/).length
    const compact = genre === 'advert' || genre === 'sms'
    const [min, max] = unit.startsWith('fle-b1-') ? (compact ? [40, 70] : [55, 90]) : [30, 60]
    assert.ok(length >= min && length <= max, key + ' · ' + length)
    const pool = scenePool(unit, scenario, false)
    if (topic) {
      assert.match(text, topic, key)
      if (['mois', 'saisons', 'heureInvitation'].includes(unit)) {
        assert.ok(pool.questions.some(q => topic.test(q.answer)), key)
      }
    }
    const count=readingLevel(unit)==='fle-a1'?5:4
    questionCount+=count
    assert.deepEqual(pool.defaults, Array.from({length:count},(_,i)=>i), key)
    assert.equal(new Set(pool.questions.map(q => q.prompt)).size, count, key)
    for (const q of pool.questions) {
      assert.equal(new Set(q.choices.map(c => c.text)).size, 3, key)
      assert.equal(q.choices.filter(c => c.correct).length, 1, key)
      assert.ok(q.answer.trim(), key)
    }
    const face = { unit, part:'CE', options:{part:'CE', scenario}, index:0, count:1 }
    const render = correction => renderToStaticMarkup(createElement(ScenarioPage, {face, correction}))
    const student = render(false)
    assert.ok(student.includes('data-format="' + genre + '"'), key)
    assert.doesNotMatch(student, /fd-key|undefined|\[object Object\]/, key)
    assert.equal((render(true).match(/fd-key/g) || []).length, count, key)
    if (genre==='announcement') {
      assert.match(student,/fd-board/,key)
      assert.match(student,/fd-paper/,key)
    }
    if (genre==='advert' || genre==='notice') {
      assert.match(student,/fd-poster/,key)
      const art=image ?? noticeArt(title,text)
      assert.ok(art && fs.existsSync(root+'/public'+art[0]),key)
      assert.ok(student.includes(art[0]),key)
      // Le découpage en phrases conserve les données nécessaires aux réponses.
      const plain=student.replace(/<[^>]+>/g,'').replaceAll('&#x27;',"'").replaceAll('&amp;','&').replaceAll('&quot;','"').replace(/\s/g,'')
      assert.ok(plain.includes(text.replace(/\s/g,'')),key)
    }
    if (['advert', 'dialogue', 'situation'].includes(genre)) {
      assert.ok(image && image[1] && fs.existsSync(root + '/public' + image[0]), key)
      assert.ok(student.includes(image[0]), key)
    }
    if (unit === 'heureInvitation' && genre === 'advert') {
      const clock = image[0].match(/horloge-(\d+)h(\d{2})\.webp$/)
      assert.ok(clock, key)
      assert.ok(pool.questions.some(q => {
        const time = q.answer.match(/(\d+) h (\d{2})/)
        return time && Number(time[1]) % 12 === Number(clock[1]) % 12 && time[2] === clock[2]
      }), key)
    }
    if (genre === 'dialogue') {
      assert.match(student, /gs-speakers/, key)
      assert.ok(text.split('\n').every(line => /^.+ — .+$/.test(line)), key)
    }
    if (genre === 'sms') {
      assert.equal((student.match(/class="fd-bubble"/g) || []).length, text.split('\n').length, key)
      assert.match(student, /data-outgoing="true"/, key)
    }
    if (genre === 'mail' || genre === 'sent') {
      assert.ok(from && to && student.includes(from) && student.includes(to), key)
      assert.ok(student.includes(genre === 'sent' ? 'Messages envoyés' : 'Boîte de réception'), key)
    }
  }
  console.log(unit, first, '→', active.length, 'lectures ·', counts.join(' / '))
}
console.log(texts.size, 'textes inédits ·', questionCount, 'questions corrigées')
