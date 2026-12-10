// Une ligne par situation, avec les données a, b et c et le résultat r.
export const oneOperationProblems = `
A|Les plants du balcon partagé|arbre|Iryna a semé des haricots. {a} plants ont levé lundi. Le lendemain, {b} autres sont sortis de terre. Combien de plants ont levé en tout ?|{r} plants ont levé.
T|Les enregistrements du journal de classe|chronometre|Farid enregistre un entretien de {a} minutes et un reportage de {b} minutes. Quelle est la durée totale des deux enregistrements ?|Les enregistrements durent {r} minutes.
A|Collecte à l’atelier de réparation|velo|Le point de collecte a réceptionné {a} vélos avant midi. Une camionnette en dépose {b} l’après-midi. Combien de vélos le point de collecte a-t-il reçus ?|Le point de collecte a reçu {r} vélos.
T|Deux couleurs pour les costumes|q/bouton|Pour les costumes, le groupe utilise {a} boutons dorés sur les vestes et {b} boutons en bois sur les capes. Combien de boutons utilise-t-il ?|Le groupe utilise {r} boutons.
T|Deux sources pour le compost|regle|Oksana pèse {a} kg d’épluchures et {b} kg de feuilles sèches avant de les mélanger. Quelle masse va-t-elle verser dans le compost ?|Oksana verse {r} kg.
A|Le mur des messages|enveloppe|Au début de la fête, {a} messages sont accrochés au mur. Le public en ajoute {b} avant la fermeture. Combien y en a-t-il à la fermeture ?|Il y a {r} messages.
T|Les arrêts de la randonnée de Svitlana|regle|De l’auberge à la fontaine, le chemin fait {a} km. De la fontaine au refuge, il fait {b} km. Quelle distance sépare l’auberge du refuge par ce chemin ?|Le chemin mesure {r} km.
T|Cartes postales de bienvenue|enveloppe|Les élèves du centre préparent {a} cartes pour les personnes qui arrivent mardi et {b} pour celles de jeudi. Combien de cartes doivent-ils préparer ?|Les élèves doivent préparer {r} cartes.
A|Les balles de la cour|balle|La boîte contient {a} balles que Zahra a déjà ramassées. Hors de la boîte, elle en retrouve {b} derrière le banc et les range. Combien de balles sont maintenant dans la boîte ?|Il y a {r} balles dans la boîte.
T|Le parcours audio du musée|chronometre|Une visite comprend {a} minutes de commentaires et {b} minutes de pauses pour regarder les œuvres. Combien de temps dure la visite ?|La visite dure {r} minutes.
T|Une table pour tout le groupe|chaise|Maksym trouve {a} chaises dans la grande salle. Dans la réserve, il trouve {b} tabourets. Combien de places assises peut-il réunir ?|Maksym peut réunir {r} places assises.
A|Les dessins à la vitrine|o/carnet-croquis|La vitrine présente {a} dessins. Les élèves de l’atelier de dessin apportent {b} autres dessins pour la même vitrine. Combien de dessins vont y être présentés ?|La vitrine présentera {r} dessins.
T|Du jus de deux pressoirs|jus|Le pressoir du verger donne {a} litres de jus. Celui de la ferme voisine donne {b} litres. Quelle quantité de jus reçoit la buvette ?|La buvette reçoit {r} litres de jus.
A|Tasses pour la pause du mercredi|q/tasse|Laila sort {a} tasses de l’armoire. À la demande du public, elle apporte encore {b} tasses dans la salle. Combien de tasses a-t-elle apportées ?|Laila a apporté {r} tasses.
T|Les pages du carnet de terrain|q/livre|Andriy rédige {a} pages d’observations sur la rivière et {b} pages sur la forêt. Combien de pages a-t-il rédigées dans son carnet ?|Andriy a rédigé {r} pages.
A|Le vestiaire du terrain|q/ballon|Le vestiaire possède {a} ballons. Une autre équipe lui en prête {b} pour le tournoi. Combien de ballons sont disponibles pendant le tournoi ?|{r} ballons sont disponibles.
T|Les deux panneaux de mosaïque|carreau|Le panneau de l’entrée comprend {a} carreaux et celui de la cour en comprend {b}. Combien de carreaux ont servi pour les deux panneaux ?|Il a fallu {r} carreaux.
T|Pique-nique sans emballage|q/pomme|Danylo apporte {a} pommes et Samira apporte {b} poires. Combien de fruits peut-on mettre dans le panier du pique-nique ?|On peut y mettre {r} fruits.
A|La réserve de craies pour la rue|o/craie|Il reste {a} craies aux élèves qui participent au festival. Une librairie leur offre {b} craies pour finir les dessins. Combien de craies les élèves peuvent-ils utiliser ?|Les élèves peuvent utiliser {r} craies.
T|La recette de la buvette|franc|À la buvette, les ventes du matin rapportent {a} CHF. Le créneau de l’après-midi rapporte {b} CHF. Combien les deux créneaux rapportent-ils ensemble ?|Les ventes rapportent {r} CHF.
T|Une lampe et de quoi la fixer|franc|Au magasin de seconde main, Maryam paie {a} CHF pour une lampe et {b} CHF pour son crochet. Combien règle-t-elle à la caisse ?|Maryam règle {r} CHF.
A|Les photos d’animaux au refuge|appareil-photo|Le refuge a mis {a} photos d’animaux dans un album. Olena prend {b} nouvelles photos et les ajoute. Combien de photos y a-t-il dans l’album ?|L’album contient {r} photos.
T|Partage de partitions|feuilles|Une association reçoit {a} partitions manuscrites et {b} partitions imprimées. Combien de partitions entrent dans les archives ?|{r} partitions entrent dans les archives.
T|Deux créneaux de visite au moulin|ticket|Pour la visite du moulin, {a} entrées sont réservées à 10 heures et {b} à 15 heures. Combien d’entrées sont réservées pour la journée ?|{r} entrées sont réservées.
A|Lampions sur la terrasse|o/lanterne|Après le montage du matin, {a} lampions sont en place. Andrii en suspend {b} autres le long de la terrasse. Combien y a-t-il de lampions en place ?|{r} lampions sont en place.
T|Les rangements de l’atelier théâtre|boite|Le coffre des accessoires contient {a} masques. Une étagère en contient {b}. Combien de masques l’atelier peut-il distribuer ?|L’atelier peut distribuer {r} masques.
T|La longueur des deux guirlandes|corde|Pour traverser la salle, Nour relie une guirlande de {a} mètres à une autre de {b} mètres. Quelle est la longueur des guirlandes mises bout à bout ?|Elles mesurent {r} mètres.
A|Le présentoir des casquettes|bonnet|Le présentoir est garni de {a} casquettes avant l’ouverture. Amin en ajoute {b} lorsqu’il ouvre le dernier carton. Combien de casquettes y met-il en tout ?|Il y a {r} casquettes sur le présentoir.
T|Les radios du bivouac|boite|Le groupe utilise {a} radios dans les tentes et {b} pour circuler sur le sentier. Combien de radios doivent être chargées avant le départ ?|{r} radios doivent être chargées.
A|Le cahier des mots appris|q/cahier|Le carnet de Kateryna contient {a} mots. Après le cours, elle en note {b} qu’elle veut retenir. Combien de mots figurent dans le carnet ?|Le carnet contient {r} mots.
T|Les files au guichet municipal|personnes/enfants|Il y a {a} personnes en attente avec un rendez-vous et {b} qui viennent déposer un formulaire sans rendez-vous. Combien de personnes attendent ?|{r} personnes attendent.
T|Photos pour le jeu des différences|appareil-photo|Pour le jeu, Samir rassemble {a} photos anciennes et {b} photos récentes du quartier. Combien de photos peut-il exposer ?|Samir peut exposer {r} photos.
A|Une pile de planches à traiter|o/planche|La pile de planches pour le vernis contient {a} planches. Le groupe y ajoute {b} planches qui viennent d’être poncées. Combien devra-t-il en vernir ?|Le groupe devra vernir {r} planches.
T|Deux cartons à porter|regle|Un carton de brochures pèse {a} kg et un carton de cahiers pèse {b} kg. Quelle masse transporte le chariot ?|Le chariot transporte {r} kg.
T|Les bandes dessinées prêtées et lues sur place|bande-dessinee|Le samedi, {a} bandes dessinées sont empruntées et {b} autres sont lues sur place. Combien de bandes dessinées ont été consultées ?|{r} bandes dessinées ont été consultées.
A|La pause du service de nuit|q/croissant|La cuisine livre {a} croissants à l’accueil. À la fin du service, Yazdan apporte encore {b} croissants. Combien l’accueil en reçoit-il ?|L’accueil reçoit {r} croissants.
T|Les deux listes de traduction|o/carnet-croquis|Hanna doit traduire {a} mots pour des panneaux et {b} pour un plan du bâtiment. Combien de mots doit-elle traduire ?|Hanna doit traduire {r} mots.
T|La ronde du service vélos|regle|Le véhicule d’assistance parcourt {a} km avant la pause. Il parcourt {b} km sur son deuxième trajet. Combien de kilomètres a-t-il roulé ?|Le véhicule a parcouru {r} km.
A|Les sacs de farine disponibles|paquet|Au début du service, {a} sacs de farine sont prêts. Bahar vient de recevoir {b} sacs supplémentaires. Combien de sacs sont disponibles ?|{r} sacs sont disponibles.
T|Des coquillages pour le présentoir|fossile|Les membres du club déposent {a} coquillages trouvés à marée basse et {b} coquillages ramassés le lendemain. Combien de coquillages sont exposés ?|{r} coquillages sont exposés.
T|Le fil des deux fanions|corde|Ihor utilise {a} mètres de ficelle pour le fanion du départ et {b} mètres pour celui de l’arrivée. Combien de mètres ont été utilisés ?|Ihor a utilisé {r} mètres.
A|La jauge du petit théâtre|ticket|Il y a {a} places occupées au début de la séance. {b} personnes retardataires entrent et s’assoient sur des sièges libres. Combien de places sont occupées ?|{r} places sont occupées.
T|Les pièces du jeu en bois|q/cube|À l’atelier, les élèves préparent {a} pièces carrées et {b} pièces rondes. Combien de pièces vont-ils peindre ?|Les élèves peignent {r} pièces.
A|Des roses pour le jardin du centre|rose|Il y a {a} rosiers autour de la terrasse. Les élèves en plantent {b} le long de la clôture. Combien de rosiers y a-t-il désormais ?|Il y a {r} rosiers.
T|Le contenu de deux armoires à gobelets|verre|L’armoire du hall abrite {a} gobelets. Celle près de la cuisine en abrite {b}. Combien de gobelets sont rangés dans les armoires ?|Il y a {r} gobelets dans les armoires.
A|Miel pour le stand du marché|boite|Les personnes au stand ont {a} pots de miel. Parwana apporte {b} pots de son rucher. Combien de pots seront proposés au stand ?|Le stand proposera {r} pots.
T|Les jeux et leurs règles imprimées|feuilles|L’atelier imprime {a} affiches de règles et {b} fiches individuelles. Combien de feuilles a-t-il imprimées ?|L’atelier a imprimé {r} feuilles.
T|L’inventaire du refuge pour oiseaux|oiseau|On compte {a} oiseaux dans l’espace de soin et {b} dans la volière. Combien d’oiseaux le refuge accueille-t-il ?|Le refuge accueille {r} oiseaux.
A|Billets supplémentaires pour la sortie|ticket|La caisse a compté {a} billets pour la visite. Un nouveau groupe réserve {b} billets. Combien sont réservés au total ?|{r} billets sont réservés.
T|La peinture murale en couleurs|o/pot-peinture|Pour peindre la fresque, le groupe mélange {a} litres de peinture claire et {b} litres de peinture colorée. Combien de litres obtient-il ?|Le groupe obtient {r} litres.
T|Deux fichiers à réunir pour la projection|appareil-photo|La présentation de Sima contient {a} diapositives sur la Suisse et {b} sur les langues du quartier. Combien de diapositives sont prêtes ?|{r} diapositives sont prêtes.
T|La préparation des paniers solidaires|panier|Les bénévoles préparent {a} paniers de petit-déjeuner et {b} paniers de goûter. Combien de paniers seront remis ?|{r} paniers seront remis.
A|Inventaire des fournitures pour demain|q/gomme|Le bureau a {a} gommes en réserve. Nazar vient d’ouvrir un carton qui en contient {b}. Combien de gommes sont disponibles ?|{r} gommes sont disponibles.
T|Départ des deux navettes|bus|La première navette transporte {a} personnes. La suivante en transporte {b}. Combien de personnes partent dans ces deux navettes ?|{r} personnes partent.
D|Les gobelets après le repas|verre|La table compte {a} gobelets propres. Le groupe en emporte {b} à l’atelier. Combien en reste-t-il sur la table ?|Il reste {r} gobelets sur la table.
E|Le pont le plus long de la vallée|regle|Le pont de pierre mesure {a} mètres. La passerelle en bois mesure {b} mètres. De combien le pont est-il plus long ?|Le pont est plus long de {r} mètres.
D|Les affiches retirées de la vitrine|feuilles|L’accueil avait affiché {a} avis. Iryna retire les {b} avis dont la date est passée. Combien d’avis restent affichés ?|{r} avis restent affichés.
D|Le tiroir des cartes vierges|enveloppe|La boîte contenait {a} cartes vierges. Mahdi en utilise {b} pour répondre à des invitations. Combien de cartes vierges reste-t-il ?|Il reste {r} cartes vierges.
E|Deux musiques pour le spectacle|chronometre|Le premier morceau dure {a} secondes. Le second dure {b} secondes. Quelle est la différence entre leurs durées ?|La différence est de {r} secondes.
D|La réserve de vélos pour les prêts|velo|La réserve contenait {a} vélos. Le centre en prête {b} pour la journée. Combien de vélos sont encore à la réserve ?|Il y reste {r} vélos.
D|Le reste d’une bande de tissu|regle|Une bande mesure {a} mètres. Olha en découpe {b} mètres pour un costume. Quelle longueur reste-t-il ?|Il reste {r} mètres.
E|La cible du prochain tour|pion|Dans un jeu, Farid doit atteindre la case {a}. Pour l’instant, il est sur la case {b}. De combien de cases doit-il avancer ?|Il doit avancer de {r} cases.
D|Désistements à la visite du jardin|ticket|Il y avait {a} inscriptions à la visite. Le jour même, {b} personnes annulent. Combien d’inscriptions sont encore valables ?|{r} inscriptions restent valables.
E|Altitude au parking et au belvédère|montagne|Le belvédère est à {a} mètres d’altitude et le parking à {b} mètres. Quelle hauteur faut-il monter pour atteindre le belvédère ?|Il faut monter de {r} mètres.
D|L’argent des courses pour le goûter|franc|Nadia reçoit {a} CHF pour préparer le goûter. Elle dépense {b} CHF à la boulangerie. Quelle somme rend-elle ?|Nadia rend {r} CHF.
E|Poids de deux sacs de matériel|regle|Le sac de balles pèse {a} kg. Le sac de dossards pèse {b} kg. Quel est l’écart de masse entre les deux sacs ?|L’écart est de {r} kg.
D|Boîtes réservées pour un atelier|boite|À la réception, {a} boîtes sont disponibles. Les élèves en mettent {b} de côté pour la semaine suivante. Combien peuvent-ils en distribuer aujourd’hui ?|Ils peuvent en distribuer {r}.
E|La différence de prix au marché|franc|Un panier coûte {a} CHF au premier stand et {b} CHF au suivant. Combien économise-t-on en achetant au deuxième stand ?|On économise {r} CHF.
D|Les savons mis à sécher|boite|Sur une grille, {a} savons sont en train de sécher. Le groupe retire {b} savons déjà secs. Combien restent sur la grille ?|{r} savons restent sur la grille.
E|L’objectif du carnet de croquis|q/cahier|Tania prévoit de remplir {a} pages de son carnet. Elle a terminé {b} pages. Combien doit-elle encore en remplir ?|Tania doit remplir encore {r} pages.
D|La dernière livraison de pains|pain|Avant la distribution du soir, il y a {a} pains au stand. Les bénévoles en remettent {b} au foyer voisin. Combien de pains reste-t-il ?|Il reste {r} pains.
E|La collecte des deux immeubles|panier|Le premier immeuble a réuni {a} paniers, le second {b}. Combien le premier a-t-il préparé de paniers de plus ?|Le premier en a préparé {r} de plus.
D|Les pinceaux à nettoyer|stylo|Les élèves ont utilisé {a} pinceaux. Yuliia en lave {b} avant de partir. Combien de pinceaux restent à laver ?|{r} pinceaux restent à laver.
E|Écart de score au jeu d’adresse|pion|À la fin du jeu, Zohra obtient {a} points et Lev en obtient {b}. Combien de points les séparent ?|{r} points les séparent.
D|Une réserve d’eau après l’arrosage|q/bouteille-deau|Le réservoir contient {a} litres d’eau avant l’arrosage. On en prélève {b} litres. Combien de litres restent dans le réservoir ?|Il reste {r} litres.
E|Différence de longueur entre deux rubans|regle|Un ruban mesure {a} mètres. Un autre en mesure {b}. Quelle longueur dépasse si on aligne leurs deux extrémités de départ ?|Il dépasse {r} mètres.
D|Le jeu des quilles au dernier lancer|o/quille|Le groupe place {a} quilles. Lors du lancer, {b} quilles tombent. Combien restent debout ?|{r} quilles restent debout.
E|Deux livres en retour à la bibliothèque|q/livre|Un documentaire a {a} pages. Un recueil en a {b}. Combien de pages le documentaire a-t-il de plus ?|Le documentaire a {r} pages de plus.
D|Une salle vidée de ses tables|table|La salle contenait {a} tables. Pour faire une piste de danse, le personnel en sort {b}. Combien restent dans la salle ?|{r} tables restent.
D|Les perles du bracelet de vacances|perle|La boîte contenait {a} perles. Ava en enfile {b} pour faire son bracelet. Combien de perles demeurent dans la boîte ?|{r} perles demeurent dans la boîte.
E|L’avance du train régional|chronometre|Le trajet en voiture prend {a} minutes et celui en train {b}. Combien de minutes gagne-t-on en prenant le train ?|On gagne {r} minutes en train.
D|Le papier après le tirage des menus|feuilles|Il y a {a} feuilles dans le tiroir. Les élèves utilisent {b} feuilles pour imprimer les menus. Combien en reste-t-il ?|Il reste {r} feuilles.
E|La longueur des deux parcours à vélo|regle|Le parcours par les vignes fait {a} km. Le raccourci par la rivière fait {b} km. Combien de kilomètres évite le raccourci ?|Le raccourci évite {r} km.
D|Les petites annonces à corriger|feuilles|Le journal a reçu {a} annonces. Svitlana a déjà relu {b} annonces. Combien en reste-t-il à relire ?|Il reste {r} annonces à relire.
E|Les bouteilles à réunir pour le tri|q/bouteille-deau|La classe s’est fixé un objectif de {a} bouteilles à recycler. Elle en a collecté {b}. Combien lui en manque-t-il ?|Il lui manque {r} bouteilles.
D|Fin d’inventaire des tabliers|maillot|Le club avait {a} tabliers dans l’armoire. Il en remet {b} à la cuisine du foyer. Combien garde-t-il dans l’armoire ?|Il garde {r} tabliers dans l’armoire.
`

export const multiplicationProblems = `
M|Les brochettes du repas commun|q/tomate|Leïla prépare {a} brochettes. Elle met {b} tomates cerises sur chacune. Combien de tomates cerises utilise-t-elle ?|Leïla utilise {r} tomates cerises.
M|Numéros peints sur les casiers|autocollant|Farid prépare {a} armoires dans l’atelier. Chaque armoire contient {b} casiers à numéroter. Combien de numéros faut-il peindre ?|Il faut peindre {r} numéros.
M|Des affiches à chaque intersection|feuilles|Pour une marche, Oleh installe {a} panneaux fléchés. Il colle {b} autocollants réfléchissants sur chaque panneau. Combien utilise-t-il d’autocollants ?|Oleh utilise {r} autocollants.
M|Touches du clavier musical|v/musique/piano|Le clavier de l’atelier a {a} octaves complètes. Chaque octave compte {b} touches utilisées dans l’exercice. Combien de touches sont utilisées ?|{r} touches sont utilisées.
M|Graines pour les jardinières suspendues|arbre|Roya prépare {a} jardinières. Elle sème {b} graines dans chacune. Combien de graines sème-t-elle ?|Roya sème {r} graines.
M|Une balise pour chaque étape|drapeau|Le parcours de jeu comporte {a} étapes. Chaque étape est signalée par {b} drapeaux. De combien de drapeaux a-t-on besoin ?|Il faut {r} drapeaux.
M|Des serviettes dans les chambres|feuilles|À l’auberge, le personnel prépare {a} chambres. Il met {b} serviettes à disposition dans chaque chambre. Combien de serviettes faut-il sortir ?|Il faut sortir {r} serviettes.
M|Des places autour des tables de jeux|chaise|Le foyer a {a} tables pour les jeux de société. Chaque table accueille {b} personnes. Combien de personnes peuvent jouer en même temps ?|{r} personnes peuvent jouer.
M|Les lampes des cages d’escalier|o/ampoule|Le bâtiment comporte {a} cages d’escalier. Chacune utilise {b} ampoules. Combien d’ampoules le bâtiment utilise-t-il pour ces escaliers ?|Il utilise {r} ampoules.
M|Fabrication de pochettes recyclées|feuilles|Amina veut fabriquer {a} pochettes. Il faut {b} feuilles recyclées pour construire une pochette. Combien de feuilles faut-il préparer ?|Il faut {r} feuilles.
M|Le matériel des ateliers de peinture|o/pot-peinture|Le centre organise {a} ateliers. Les responsables mettent {b} pots de peinture à disposition dans chacun pour préparer les couleurs. Combien de pots de peinture sont nécessaires ?|Il faut {r} pots de peinture.
M|Les postes de secours du parcours|q/bouteille-deau|Sur le parcours, {a} postes de secours ont chacun {b} bouteilles d’eau. Combien y a-t-il de bouteilles en tout ?|Il y a {r} bouteilles.
M|L’emplacement des puzzles terminés|puzzle|Il y a {a} étagères d’exposition. Chacune peut présenter {b} puzzles terminés. Combien de puzzles peut-on exposer à la fois ?|On peut exposer {r} puzzles.
M|Photos pour les cartes de membre|appareil-photo|Komila photographie {a} personnes et fait {b} tirages par personne. Combien de tirages fait-elle ?|Komila fait {r} tirages.
M|Quantité de toile pour les cabas|regle|L’atelier commande de la toile pour {a} sacs. Il faut {b} mètres de toile par sac. Combien de mètres doit-il commander ?|Il doit commander {r} mètres.
M|Les gants à distribuer par sachet|o/gant|Le groupe distribue {a} sachets. Chaque sachet contient {b} gants de jardinage. Combien de gants sont distribués ?|{r} gants sont distribués.
M|Représentations de la même pièce|ticket|Le théâtre donne {a} représentations. À chaque représentation, {b} places de balcon sont occupées. Combien d’entrées au balcon compte-t-on ?|On compte {r} entrées.
M|Les repas préparés pendant le stage|sandwich|Pendant {a} jours, l’atelier prépare {b} sandwichs par jour pour les stagiaires. Combien de sandwichs auront été préparés à la fin ?|{r} sandwichs auront été préparés.
M|La chaleur dans les nichoirs|o/nichoir,o/vis|Pour le projet, Sacha assemble {a} nichoirs. Chaque nichoir est fixé avec {b} petites vis. Combien de vis lui faut-il ?|Il lui faut {r} vis.
M|Le sac de monnaie pour les stands|franc|Le comité donne {b} CHF de monnaie de départ à chacun des {a} stands. Quel montant doit-il préparer pour toutes les caisses ?|Le comité doit préparer {r} CHF.
M|Passages du tram pendant le festival|tram|Pendant {a} heures, il passe {b} trams par heure à l’arrêt du festival. Combien de trams passent pendant ce créneau ?|{r} trams passent.
M|Les rubans des fanions cousus|corde|Pour coudre {a} fanions, Soraya coupe {b} centimètres de ruban pour chaque fanion. Combien de centimètres coupe-t-elle ?|Soraya coupe {r} centimètres.
M|Les tables de multiplication en cartes|carte-a-jouer|La classe choisit {a} tables de multiplication à réviser. Elle prépare {b} cartes pour chaque table. Combien de cartes prépare-t-elle ?|La classe prépare {r} cartes.
M|Les casques de l’atelier vélo|boite,o/casque-velo|Pendant un contrôle, {a} groupes reçoivent chacun {b} casques. Combien de casques sont distribués ?|{r} casques sont distribués.
M|Les exemplaires en plusieurs langues|q/livre|Les élèves impriment la brochure en {a} langues et déposent {b} exemplaires de chaque version à l’accueil. Combien d’exemplaires y déposent-ils ?|Les élèves y déposent {r} exemplaires.
`
