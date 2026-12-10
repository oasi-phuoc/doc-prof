// Lieu, objets et tâche décrivent la même situation. Les illustrations sont des détourages du catalogue.
const contexts = `
Goûter du refuge|Au refuge|croissants|q/croissant|préparer les croissants|q/tasse
Prêt des chasubles|Au gymnase|maillots|maillot|trier les maillots|q/ballon
Étagère de la bibliothèque|À la bibliothèque|livres|q/livre|ranger les livres|bande-dessinee
Lumières pour la place|Sur la place|lanternes|o/lanterne|accrocher les lanternes|o/ampoule
Marché du bord du lac|Au marché du bord du lac|poires|q/poire|peser les poires|panier
Répétition des jongleurs|Au local du cirque|balles|balle|nettoyer les balles
Semis pour le jardin d’école|Au jardin de l’école|fleurs|q/tulipe|planter les fleurs
Préparatifs de la kermesse|Dans la cour de l’école|ballons de baudruche|ballon|gonfler les ballons
Rangement de l’atelier de dessin|Dans l’atelier de dessin|crayons|q/crayon|tailler les crayons|o/carnet-croquis
Table du petit-déjeuner|À la cantine|tasses|q/tasse|disposer les tasses|q/croissant
Décor pour le cinéma|Au cinéma|feuilles pour les affiches|feuilles|préparer les feuilles pour les affiches
Réserve du club de couture|Au club de couture|boutons|q/bouton|trier les boutons
Concours de tir à la cible|Au stand de tir à la cible|fléchettes|flechette|préparer les fléchettes
Pique-nique près du pont|Près du pont|sandwichs|sandwich|préparer les sandwichs|q/bouteille-deau
Cabane des observateurs|Au bord de l’étang|jumelles|v/objets/jumelles|vérifier les jumelles
Journée du vélo|Au départ de la randonnée|casques de vélo|o/casque-velo|régler les casques|velo
Commande de la boulangerie|À la boulangerie|pains|pain|préparer les pains
Stand de l’atelier mosaïque|Au stand de mosaïque|carreaux|carreau|trier les carreaux
Envoi au club voisin|Au bureau du club|enveloppes|enveloppe|préparer les enveloppes
Pâtisserie du tournoi|Dans la cuisine du tournoi|muffins|q/muffin|préparer les muffins
Abri pour les mésanges|Dans le verger|nichoirs|o/nichoir|préparer les nichoirs
Jeux du centre de loisirs|Au centre de loisirs|toupies|q/toupie|trier les toupies
Drapeaux pour le stade|Près de l’entrée du stade|drapeaux|drapeau|fixer les drapeaux
Matériel du cours de poterie|Dans l’atelier de poterie|gobelets|verre|disposer les gobelets
Récolte du jardin partagé|Au jardin partagé|carottes|q/carotte|laver les carottes
Cahiers pour la rentrée|Dans le couloir de l’école|cahiers|q/cahier|distribuer les cahiers
Préparation des jeux d’hiver|Au chalet|bonnets|bonnet|trier les bonnets
Armoire du club de tennis|Au club de tennis|raquettes|raquette|ranger les raquettes
Ramassage dans le verger|Dans le verger des voisins|pommes|q/pomme|ramasser les pommes
Découpe pour le défilé|À l’atelier du défilé|bâtonnets|batonnet|préparer les bâtonnets
Boutique de la chocolaterie|À la chocolaterie|tablettes de chocolat|chocolat|emballer les tablettes
Collections de la salle de jeux|Dans la salle de jeux|cartes|carte-a-jouer|trier les cartes
Échange de timbres au foyer|Au foyer|timbres|timbre|classer les timbres
Préparation du repas en plein air|Près du terrain de jeu|bouteilles d’eau|q/bouteille-deau|remplir les bouteilles
Badges du musée|À l’accueil du musée|autocollants|autocollant|trier les autocollants
Rayon des bandes dessinées|Au rayon jeunesse|bandes dessinées|bande-dessinee|ranger les bandes dessinées
Marché des fleurs coupées|Au marché aux fleurs|roses|rose|préparer les roses
Montage du théâtre de quartier|Sur la scène du théâtre|planches|o/planche|mesurer les planches
Gants pour la sortie en forêt|À l’entrée de la forêt|gants|o/gant|trier les gants
Course de la fête du village|Au départ de la course|médailles|medaille|préparer les médailles
Buvette des bénévoles|À la buvette|verres|verre|laver les verres
Préparation du club de bowling|Au bowling|quilles|o/quille|placer les quilles
Travail au coin bricolage|Au coin bricolage|vis|o/vis|trier les vis
Les boîtes du garde-manger|Dans le garde-manger|boîtes|boite|ranger les boîtes
Les bonbons du goûter surprise|Au goûter d’anniversaire|bonbons|q/bonbon|répartir les bonbons
Tenues de l’équipe de course|Dans le vestiaire du stade|chaussures|chaussure|vérifier les chaussures
Atelier des lanternes|Au local de la fête|ampoules|o/ampoule|vérifier les ampoules
Service du restaurant d’école|Dans la salle de repas|assiettes|o/assiette|disposer les assiettes
Vente à la sortie de la ferme|À la ferme|œufs|q/œuf|trier les œufs
Préparation du circuit|Sur le circuit d’entraînement|cônes|o/cone|placer les cônes
Graines pour les oiseaux|À l’abri du jardin|bocaux|o/bocal|remplir les bocaux
Œuvres des élèves au vernissage|Au vernissage de l’école|carnets|o/carnet-croquis|présenter les carnets
Stock de la salle d’accueil|Dans la salle d’accueil|chaises|chaise|aligner les chaises
Préparatifs du parcours de skate|Au départ du parcours de skate|genouillères|o/genouilleres|régler les genouillères
Peinture des panneaux du sentier|Dans l’atelier de peinture|pots de peinture|o/pot-peinture|préparer les pots
Réserve du club de gymnastique|Dans la salle de gymnastique|cordes|corde|enrouler les cordes
Épicerie du quartier|À l’épicerie|oranges|q/orange|trier les oranges
Braderie des jouets|Près de la braderie|peluches|peluche|présenter les peluches
Cubes de la ludothèque|À la ludothèque|cubes|q/cube|ranger les cubes
Stand de boissons du marché|Au stand de boissons|bouteilles de jus|jus|remplir les bouteilles
Atelier des bijoux fantaisie|Au club de loisirs créatifs|perles|perle|trier les perles
Réserve des jardiniers du village|Dans la serre du village|salades|salade|planter les salades
Retour du matériel du camping|Près du camping|couvertures|o/couverture|plier les couvertures
Sacs de sport sur les étagères|Dans le vestiaire de la piscine|sacs|cartable|ranger les sacs
Tournoi de jeu d’adresse|Au tournoi de billes|billes|q/bille|répartir les billes
Courrier des fêtes|Au bureau de poste|paquets|paquet|préparer les paquets
Atelier d’assemblage de vélos|À l’atelier des vélos|boulons|o/boulon|vérifier les boulons
Palettes du magasin de matériaux|Au magasin de matériaux|briques|brique|empiler les briques
Équipement des petits coureurs|Au club de sport|maillots|maillot|distribuer les maillots|medaille
Décor du concert|Dans la salle du concert|fleurs|q/tulipe|disposer les fleurs|bouquet
Repas de la fête du port|Au port|pailles|paille|préparer les pailles
Promenade guidée dans la ville|Au point de départ de la visite|cartes de la ville|carte|plier les cartes
Matériel pour la fresque|Sur le parvis de l’école|craies|o/craie|distribuer les craies
Lecture dans la salle d’attente|Dans la salle d’attente|livres|q/livre|poser les livres sur les étagères|chaise
Fruits pour le jour du sport|Près du terrain de sport|bananes|banane|préparer les bananes
Lot pour la tombola|Au stand de la tombola|puzzles|puzzle|emballer les puzzles
Achat groupé au maraîcher|Chez le maraîcher|tomates|q/tomate|peser les tomates
Paniers de la coopérative|À la coopérative|paniers|panier|préparer les paniers
Trousse du cours du soir|Au cours du soir|stylos|stylo|vérifier les stylos
Billetterie du spectacle|À l’entrée du spectacle|tickets|ticket|préparer les tickets
Broches à l’exposition artisanale|À l’exposition artisanale|broches|broche|disposer les broches
Atelier de décorations du quartier|Dans l’atelier de décoration|feuilles de papier|feuilles|découper les feuilles
Atelier des menus du jour|Dans la salle du restaurant|tables|table|préparer les tables
Préparatifs du jeu de stratégie|Au club de jeux de société|pions|pion|trier les pions
Repas au chalet communal|Au chalet communal|choux|chou|laver les choux
Assemblage des vases de fête|Dans le hall de la fête|bouquets|bouquet|disposer les bouquets
Préparation du parcours d’hiver|Au chalet des sports|ballons|q/ballon|vérifier les ballons
Atelier de paquets cadeaux|Dans le magasin de cadeaux|boîtes|boite|décorer les boîtes|paquet
Gommes pour le concours|Au concours de lecture|gommes|q/gomme|répartir les gommes
Matériel du groupe de sciences|Au laboratoire de l’école|règles|regle|vérifier les règles
Marché des agrumes|Au marché des producteurs|citrons|citron|trier les citrons
Repas en famille au bord du lac|À l’aire de pique-nique|biscuits|q/biscuit|préparer les biscuits
Stock de bois du refuge|Dans l’abri du refuge|bûches|buche|ranger les bûches
Stand des plateaux gourmands|Au salon des saveurs|pralines|praline|disposer les pralines
Stand de raisin de l’automne|À la fête des récoltes|grappes de raisin|raisin|préparer les grappes
Fournitures pour les ateliers|Dans la réserve de l’école|ciseaux|o/ciseaux|ranger les ciseaux
Bagages de la navette|Au départ de la navette|valises|valise|charger les valises
Collection de la classe|Au coin nature de la classe|pierres|pierre|trier les pierres
Réserve du club photo|Dans le studio photo|appareils photo|appareil-photo|vérifier les appareils photo
Chocolats pour la foire|Au stand de la foire|tablettes de chocolat|chocolat|préparer les tablettes|praline
`

export const additionalProblemContexts = contexts.trim().split('\n').map(line => {
  const [title, place, objects, asset, task, setting] = line.split('|') as [string, string, string, string, string, string?]
  return { title, place, objects, asset, task, setting }
})
