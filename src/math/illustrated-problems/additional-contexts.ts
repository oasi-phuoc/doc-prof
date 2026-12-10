// Lieu, objets, tâche et personnes décrivent la même situation.
const contexts = `
Goûter du refuge|Au refuge|croissants|préparer les croissants|Les participants
Prêt des chasubles|Au gymnase|maillots|trier les maillots|Les élèves
Étagère de la bibliothèque|À la bibliothèque|livres|ranger les livres|Les élèves
Lumières pour la place|Sur la place|lanternes|accrocher les lanternes|Les bénévoles
Marché du bord du lac|Au marché du bord du lac|poires|peser les poires|Les vendeurs
Répétition des jongleurs|Au local du cirque|balles|nettoyer les balles|Les élèves
Semis pour le jardin d’école|Au jardin de l’école|fleurs|planter les fleurs|Les élèves
Préparatifs de la kermesse|Dans la cour de l’école|ballons de baudruche|gonfler les ballons|Les élèves
Rangement de l’atelier de dessin|Dans l’atelier de dessin|crayons|tailler les crayons|Les élèves
Table du petit-déjeuner|À la cantine|tasses|disposer les tasses|Les élèves
Décor pour le cinéma|Au cinéma|feuilles pour les affiches|préparer les feuilles pour les affiches|Les participants
Réserve du club de couture|Au club de couture|boutons|trier les boutons|Les élèves
Concours de tir à la cible|Au stand de tir à la cible|fléchettes|préparer les fléchettes|Les participants
Pique-nique près du pont|Près du pont|sandwichs|préparer les sandwichs|Les jeunes
Cabane des observateurs|Au bord de l’étang|jumelles|vérifier les jumelles|Les élèves
Journée du vélo|Au départ de la randonnée|casques de vélo|régler les casques|Les cyclistes
Commande de la boulangerie|À la boulangerie|pains|préparer les pains|Les boulangers
Stand de l’atelier mosaïque|Au stand de mosaïque|carreaux|trier les carreaux|Les élèves
Envoi au club voisin|Au bureau du club|enveloppes|préparer les enveloppes|Les membres du club
Pâtisserie du tournoi|Dans la cuisine du tournoi|muffins|préparer les muffins|Les bénévoles
Abri pour les mésanges|Dans le verger|nichoirs|préparer les nichoirs|Les élèves
Jeux du centre de loisirs|Au centre de loisirs|toupies|trier les toupies|Les jeunes
Drapeaux pour le stade|Près de l’entrée du stade|drapeaux|fixer les drapeaux|Les bénévoles
Matériel du cours de poterie|Dans l’atelier de poterie|gobelets|disposer les gobelets|Les élèves
Récolte du jardin partagé|Au jardin partagé|carottes|laver les carottes|Les jardiniers
Cahiers pour la rentrée|Dans le couloir de l’école|cahiers|distribuer les cahiers|Les élèves
Préparation des jeux d’hiver|Au chalet|bonnets|trier les bonnets|Les jeunes
Armoire du club de tennis|Au club de tennis|raquettes|ranger les raquettes|Les membres du club
Ramassage dans le verger|Dans le verger des voisins|pommes|ramasser les pommes|Les jeunes
Découpe pour le défilé|À l’atelier du défilé|bâtonnets|préparer les bâtonnets|Les élèves
Boutique de la chocolaterie|À la chocolaterie|tablettes de chocolat|emballer les tablettes|Les chocolatiers
Collections de la salle de jeux|Dans la salle de jeux|cartes|trier les cartes|Les participants
Échange de timbres au foyer|Au foyer|timbres|classer les timbres|Les élèves
Préparation du repas en plein air|Près du terrain de jeu|bouteilles d’eau|remplir les bouteilles|Les jeunes
Badges du musée|À l’accueil du musée|autocollants|trier les autocollants|Les élèves
Rayon des bandes dessinées|Au rayon jeunesse|bandes dessinées|ranger les bandes dessinées|Les élèves
Marché des fleurs coupées|Au marché aux fleurs|roses|préparer les roses|Les fleuristes
Montage du théâtre de quartier|Sur la scène du théâtre|planches|mesurer les planches|Les participants
Gants pour la sortie en forêt|À l’entrée de la forêt|gants|trier les gants|Les jeunes
Course de la fête du village|Au départ de la course|médailles|préparer les médailles|Les bénévoles
Buvette des bénévoles|À la buvette|verres|laver les verres|Les bénévoles
Préparation du club de bowling|Au bowling|quilles|placer les quilles|Les membres du club
Travail au coin bricolage|Au coin bricolage|vis|trier les vis|Les élèves
Les boîtes du garde-manger|Dans le garde-manger|boîtes|ranger les boîtes|Les élèves
Les bonbons du goûter surprise|Au goûter d’anniversaire|bonbons|répartir les bonbons|Les jeunes
Tenues des coureurs|Dans le vestiaire du stade|chaussures|vérifier les chaussures|Les coureurs
Atelier des lanternes|Au local de la fête|ampoules|vérifier les ampoules|Les bénévoles
Service du restaurant d’école|Dans la salle de repas|assiettes|disposer les assiettes|Les élèves
Vente à la sortie de la ferme|À la ferme|œufs|trier les œufs|Les vendeurs
Préparation du circuit|Sur le circuit d’entraînement|cônes|placer les cônes|Les jeunes
Graines pour les oiseaux|À l’abri du jardin|bocaux|remplir les bocaux|Les élèves
Œuvres des élèves au vernissage|Au vernissage de l’école|carnets|présenter les carnets|Les élèves
Stock de la salle d’accueil|Dans la salle d’accueil|chaises|aligner les chaises|Les responsables
Préparatifs du parcours de skate|Au départ du parcours de skate|genouillères|régler les genouillères|Les jeunes
Peinture des panneaux du sentier|Dans l’atelier de peinture|pots de peinture|préparer les pots|Les élèves
Réserve du club de gymnastique|Dans la salle de gymnastique|cordes|enrouler les cordes|Les élèves
Épicerie du quartier|À l’épicerie|oranges|trier les oranges|Les vendeurs
Braderie des jouets|Près de la braderie|peluches|présenter les peluches|Les bénévoles
Cubes de la ludothèque|À la ludothèque|cubes|ranger les cubes|Les élèves
Stand de boissons du marché|Au stand de boissons|bouteilles de jus|remplir les bouteilles|Les vendeurs
Atelier des bijoux fantaisie|Au club de loisirs créatifs|perles|trier les perles|Les élèves
Réserve des jardiniers du village|Dans la serre du village|salades|planter les salades|Les jardiniers
Retour du matériel du camping|Près du camping|couvertures|plier les couvertures|Les campeurs
Sacs de sport sur les étagères|Dans le vestiaire de la piscine|sacs|ranger les sacs|Les élèves
Tournoi de jeu d’adresse|Au tournoi de billes|billes|répartir les billes|Les jeunes
Courrier des fêtes|Au bureau de poste|paquets|préparer les paquets|Les employés
Atelier d’assemblage de vélos|À l’atelier des vélos|boulons|vérifier les boulons|Les apprentis
Palettes du magasin de matériaux|Au magasin de matériaux|briques|empiler les briques|Les employés
Équipement des petits coureurs|Au club de sport|maillots|distribuer les maillots|Les jeunes
Décor du concert|Dans la salle du concert|fleurs|disposer les fleurs|Les bénévoles
Repas de la fête du port|Au port|pailles|préparer les pailles|Les bénévoles
Promenade guidée dans la ville|Au point de départ de la visite|cartes de la ville|plier les cartes|Les élèves
Matériel pour la fresque|Sur le parvis de l’école|craies|distribuer les craies|Les élèves
Lecture dans la salle d’attente|Dans la salle d’attente|livres|poser les livres sur les étagères|Les élèves
Fruits pour le jour du sport|Près du terrain de sport|bananes|préparer les bananes|Les élèves
Lot pour la tombola|Au stand de la tombola|puzzles|emballer les puzzles|Les bénévoles
Achat groupé au maraîcher|Chez le maraîcher|tomates|peser les tomates|Les vendeurs
Paniers de la coopérative|À la coopérative|paniers|préparer les paniers|Les membres de la coopérative
Trousse du cours du soir|Au cours du soir|stylos|vérifier les stylos|Les élèves
Billetterie du spectacle|À l’entrée du spectacle|tickets|préparer les tickets|Les bénévoles
Broches à l’exposition artisanale|À l’exposition artisanale|broches|disposer les broches|Les participants
Atelier de décorations du quartier|Dans l’atelier de décoration|feuilles de papier|découper les feuilles|Les élèves
Atelier des menus du jour|Dans la salle du restaurant|tables|préparer les tables|Les élèves
Préparatifs du jeu de stratégie|Au club de jeux de société|pions|trier les pions|Les membres du club
Repas au chalet communal|Au chalet communal|choux|laver les choux|Les bénévoles
Assemblage des vases de fête|Dans le hall de la fête|bouquets|disposer les bouquets|Les bénévoles
Préparation du parcours d’hiver|Au chalet des sports|ballons|vérifier les ballons|Les jeunes
Atelier de paquets cadeaux|Dans le magasin de cadeaux|boîtes|décorer les boîtes|Les employés
Gommes pour le concours|Au concours de lecture|gommes|répartir les gommes|Les élèves
Matériel du groupe de sciences|Au laboratoire de l’école|règles|vérifier les règles|Les élèves
Marché des agrumes|Au marché des producteurs|citrons|trier les citrons|Les vendeurs
Repas en famille au bord du lac|À l’aire de pique-nique|biscuits|préparer les biscuits|Les jeunes
Stock de bois du refuge|Dans l’abri du refuge|bûches|ranger les bûches|Les participants
Stand des plateaux gourmands|Au salon des saveurs|pralines|disposer les pralines|Les artisans
Stand de raisin de l’automne|À la fête des récoltes|grappes de raisin|préparer les grappes|Les vendeurs
Fournitures pour les ateliers|Dans la réserve de l’école|ciseaux|ranger les ciseaux|Les élèves
Bagages de la navette|Au départ de la navette|valises|charger les valises|Les voyageurs
Collection de la classe|Au coin nature de la classe|pierres|trier les pierres|Les élèves
Réserve du club photo|Dans le studio photo|appareils photo|vérifier les appareils photo|Les élèves
Chocolats pour la foire|Au stand de la foire|tablettes de chocolat|préparer les tablettes|Les bénévoles
`

export const additionalProblemContexts = contexts.trim().split('\n').map(line => {
  const [title, place, objects, task, people] = line.split('|') as [string, string, string, string, string]
  return { title, place, objects, task, people }
})
