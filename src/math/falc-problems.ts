import { compileFixedProblem } from './fixed-problem-values'
import { additionalProblemTitles, illustratedProblemBank } from './illustrated-problems'
import { previousAdditionalTitlePrefix, previousProblemTitles } from './problem-wording'
import { int, shuffle, type Rng } from './rng'
import type { Difficulty, ExerciseType, MathItem } from './types'

type Problem = readonly [title: string, facts: string, question: string, calculation: string, response: string]

const addition: Problem[] = [
  ['Autocollants', 'Nora a 50 autocollants. Sami lui en donne 40.', 'Combien d’autocollants Nora a-t-elle maintenant ?', '50 + 40 = 90', 'Nora a 90 autocollants.'],
  ['À la récréation', 'Dix-neuf enfants jouent à la corde. Douze sont des garçons.', 'Combien de filles jouent à la corde ?', '19 − 12 = 7', 'Sept filles jouent à la corde.'],
  ['Billes à la pause', 'Lina a 13 billes. Amir lui donne 4 billes.', 'Combien de billes Lina a-t-elle maintenant ?', '13 + 4 = 17', 'Lina a 17 billes.'],
  ['Un match', 'Les deux équipes marquent 18 buts en tout. Les jaunes marquent 9 buts.', 'Combien de buts les verts marquent-ils ?', '18 − 9 = 9', 'Les verts marquent 9 buts.'],
  ['Petites voitures', 'Iris a 9 petites voitures rouges. Elle en a 12 bleues.', 'Combien Iris a-t-elle de petites voitures en tout ?', '9 + 12 = 21', 'Iris a 21 petites voitures.'],
  ['Une collation', 'Jade a 18 noisettes. Elle en mange 12.', 'Combien de noisettes reste-t-il ?', '18 − 12 = 6', 'Il reste 6 noisettes.'],
  ['Dans l’immeuble', 'Isaac habite au 14e étage. Il descend de 9 étages pour aller chez Zoé.', 'À quel étage Zoé habite-t-elle ?', '14 − 9 = 5', 'Zoé habite au 5e étage.'],
  ['À la course', 'Mila finit 107e. Noé finit 24 places après Mila.', 'À quelle place Noé finit-il ?', '107 + 24 = 131', 'Noé finit 131e.'],
  ['Deux lecteurs', 'Lou s’arrête à la page 107. Yanis lit le même livre. Il s’arrête 24 pages plus loin.', 'À quelle page Yanis s’arrête-t-il ?', '107 + 24 = 131', 'Yanis s’arrête à la page 131.'],
  ['Saut en longueur', 'Omar saute 107 cm. Emma saute 24 cm de plus.', 'Combien de centimètres Emma saute-t-elle ?', '107 + 24 = 131', 'Emma saute 131 cm.'],
  ['Un record à la corde', 'Maya fait 238 sauts. Noé fait 197 sauts.', 'Combien de sauts Maya fait-elle de plus que Noé ?', '238 − 197 = 41', 'Maya fait 41 sauts de plus.'],
  ['Deux économies', 'Karim a 284 francs. Élise a 310 francs.', 'Combien Élise a-t-elle de francs de plus ?', '310 − 284 = 26', 'Élise a 26 francs de plus.'],
  ['Les places du cinéma', 'La salle A a 184 places. Elle a 27 places de moins que la salle B.', 'Combien de places a la salle B ?', '184 + 27 = 211', 'La salle B a 211 places.'],
  ['Deux puzzles', 'Le puzzle de Lila a 450 pièces. Il a 240 pièces de plus que celui de Nino.', 'Combien de pièces a le puzzle de Nino ?', '450 − 240 = 210', 'Le puzzle de Nino a 210 pièces.'],
  ['Deux séries de sauts', 'Sofia fait 48 sauts. Après la pause, elle en fait encore 36.', 'Combien de sauts Sofia fait-elle en tout ?', '48 + 36 = 84', 'Sofia fait 84 sauts.'],
  ['Vignettes en double', 'Sam a 87 vignettes. Il donne 39 vignettes en double.', 'Combien lui reste-t-il de vignettes ?', '87 − 39 = 48', 'Il lui reste 48 vignettes.'],
  ['Dans l’ascenseur', 'Lina sort au 37e étage. Salim monte seul jusqu’au 53e étage.', 'Combien d’étages Salim monte-t-il seul ?', '53 − 37 = 16', 'Salim monte 16 étages seul.'],
  ['Jeu de plateau', 'Le pion vert est sur la case 72. Le pion rouge est sur la case 59.', 'Le pion vert est en avance de combien de cases ?', '72 − 59 = 13', 'Le pion vert a 13 cases d’avance.'],
  ['Mesurer sa taille', 'Lina mesure 145 cm. Elle mesure 22 cm de plus que Hugo.', 'Quelle est la taille de Hugo ?', '145 − 22 = 123', 'Hugo mesure 123 cm.'],
  ['Deux écoles', 'Dans la première école, il y a 330 élèves. Dans la deuxième, il y en a 409.', 'Combien la deuxième école a-t-elle d’élèves de plus ?', '409 − 330 = 79', 'La deuxième école a 79 élèves de plus.'],
  ['Matériel de sport', 'Les skis coûtent 275 francs. La planche de snowboard coûte 30 francs de moins.', 'Combien coûte la planche ?', '275 − 30 = 245', 'La planche coûte 245 francs.'],
  ['Une partie de bowling', 'Yara marque 87 points. Alix marque 119 points.', 'Qui gagne ? Avec combien de points d’avance ?', '119 − 87 = 32', 'Alix gagne avec 32 points d’avance.'],
  ['Deux arbres', 'L’érable mesure 350 cm. Le sapin mesure 227 cm.', 'De combien de centimètres l’érable dépasse-t-il le sapin ?', '350 − 227 = 123', 'L’érable dépasse le sapin de 123 cm.'],
  ['Un repas', 'Malik a 78 francs avant le repas. Après le repas, il lui reste 19 francs.', 'Combien le repas a-t-il coûté ?', '78 − 19 = 59', 'Le repas a coûté 59 francs.'],
  ['Une fête', 'Il y a 128 personnes dans la salle. Puis 67 personnes sortent.', 'Combien de personnes sont encore dans la salle ?', '128 − 67 = 61', 'Il reste 61 personnes dans la salle.'],
  ['Une vente de fleurs', 'Le groupe de Lou vend 97 fleurs. Le groupe de Nino en vend 19 de moins.', 'Combien de fleurs le groupe de Nino vend-il ?', '97 − 19 = 78', 'Le groupe de Nino vend 78 fleurs.'],
  ['La toise', 'À 4 ans, Mia mesurait 98 cm. À 9 ans, elle mesure 134 cm.', 'Combien de centimètres Mia a-t-elle gagnés ?', '134 − 98 = 36', 'Mia a grandi de 36 cm.'],
  ['Partir au musée', 'La salle peut accueillir 150 personnes. Il reste 38 places libres.', 'Combien de places sont prises ?', '150 − 38 = 112', '112 places sont prises.'],
  ['Lire chaque jour', 'Amina veut lire un roman de 204 pages. Le roman de son père a 48 pages de plus.', 'Combien de pages le roman du père a-t-il ?', '204 + 48 = 252', 'Le roman du père a 252 pages.'],
  ['Des glaces à la fête', 'Les élèves mangent 320 glaces à la fraise. Ils mangent 117 glaces à la vanille de moins.', 'Combien de glaces à la vanille mangent-ils ?', '320 − 117 = 203', 'Ils mangent 203 glaces à la vanille.'],
]

const multiplication: Problem[] = [
  ['Crayons à l’école', 'Il y a 23 élèves. Chaque élève reçoit 12 crayons.', 'Combien de crayons sont distribués ?', '23 × 12 = 276', '276 crayons sont distribués.'],
  ['Cartes de papillons', 'Inès achète 12 cartes. Sur chaque carte, il y a 23 autocollants.', 'Combien d’autocollants Inès peut-elle coller ?', '12 × 23 = 276', 'Inès peut coller 276 autocollants.'],
  ['Une sortie de classe', 'Il y a 23 élèves. La classe reçoit 12 francs pour chaque élève.', 'Combien d’argent la classe reçoit-elle ?', '23 × 12 = 276', 'La classe reçoit 276 francs.'],
  ['Dix sachets de ballons', 'Il y a 10 sachets. Chaque sachet contient 25 ballons.', 'Combien de ballons y a-t-il en tout ?', '10 × 25 = 250', 'Il y a 250 ballons.'],
  ['Dix paquets de pailles', 'Un paquet contient 100 pailles. La cantine achète 10 paquets.', 'Combien de pailles la cantine achète-t-elle ?', '10 × 100 = 1 000', 'La cantine achète 1 000 pailles.'],
  ['Une douzaine', 'Une douzaine, c’est 12. Une ferme prépare 10 douzaines d’œufs.', 'Combien d’œufs la ferme prépare-t-elle ?', '10 × 12 = 120', 'La ferme prépare 120 œufs.'],
  ['Deux commandes de bonbons', 'Léa achète 5 sachets de 40 bonbons. Max achète 4 sachets de 60 bonbons.', 'Qui a le plus de bonbons ? Combien ?', '5 × 40 = 200. 4 × 60 = 240.', 'Max a le plus de bonbons. Il en a 240.'],
  ['Un soir au cinéma', 'Un billet coûte 17 francs. Le cinéma vend 32 billets.', 'Combien d’argent le cinéma reçoit-il ?', '32 × 17 = 544', 'Le cinéma reçoit 544 francs.'],
  ['Le jardin', 'Le jardin a 6 rangées. Dans chaque rangée, il y a 45 choux.', 'Combien de choux poussent dans le jardin ?', '6 × 45 = 270', '270 choux poussent dans le jardin.'],
  ['Les bandes dessinées', 'La bibliothèque a 12 rayons. Chaque rayon contient 26 bandes dessinées.', 'Combien de bandes dessinées y a-t-il ?', '12 × 26 = 312', 'Il y a 312 bandes dessinées.'],
  ['Deux bouquets', 'La fleuriste prépare 26 bouquets. Elle met 5 roses dans chaque bouquet.', 'Combien de roses la fleuriste utilise-t-elle ?', '26 × 5 = 130', 'Elle utilise 130 roses.'],
  ['Parking à vélos', 'Il y a 18 rangées de 14 places.', 'Combien de vélos peut-on garer ?', '18 × 14 = 252', 'On peut garer 252 vélos.'],
  ['Le tournoi de handball', '32 équipes participent. Chaque équipe compte 7 enfants.', 'Combien d’enfants participent au tournoi ?', '32 × 7 = 224', '224 enfants participent au tournoi.'],
  ['Des fléchettes', 'Célia lance 6 fléchettes dans la zone à 30 points. Elle en lance 4 dans la zone à 80 points.', 'Combien de points Célia marque-t-elle ?', '6 × 30 + 4 × 80 = 500', 'Célia marque 500 points.'],
  ['Chauffer le salon', 'Amir brûle 5 bûches chaque soir, pendant 30 jours.', 'Combien de bûches Amir brûle-t-il ?', '30 × 5 = 150', 'Amir brûle 150 bûches.'],
  ['Albums de photos', 'L’album A a 16 pages de 4 photos. L’album B a 12 pages de 6 photos. L’album C a 8 pages de 8 photos.', 'Quel album a le plus de photos ?', '16 × 4 = 64. 12 × 6 = 72. 8 × 8 = 64.', 'L’album B a le plus de photos.'],
  ['Timbres à ranger', 'Un album a 10 pages. Il y a 5 rangées de 8 places par page.', 'Combien de timbres peut-on ranger dans l’album ?', '10 × 5 × 8 = 400', 'On peut ranger 400 timbres.'],
  ['Pièces de monnaie', 'Eli compte 24 pièces de 5 francs. Il a aussi 51 pièces de 2 francs et 32 pièces de 1 franc.', 'Combien Eli a-t-il d’argent ?', '24 × 5 + 51 × 2 + 32 = 254', 'Eli a 254 francs.'],
  ['Économies', 'Mila fait 6 piles de 10 pièces. Chaque pièce vaut 2 francs.', 'Combien valent toutes ces pièces ?', '6 × 10 × 2 = 120', 'Les pièces valent 120 francs.'],
  ['Sortie au zoo', 'Dix-neuf élèves vont au zoo. Une entrée coûte 7 francs. La classe a 150 francs.', 'La classe a-t-elle assez d’argent ? Combien reste-t-il ?', '19 × 7 = 133. 150 − 133 = 17.', 'Oui. Il reste 17 francs.'],
  ['Un petit verger', 'Le verger a 12 rangées de 16 arbres.', 'Combien d’arbres poussent dans le verger ?', '12 × 16 = 192', '192 arbres poussent dans le verger.'],
  ['Différentes tenues', 'Yara a 4 hauts et 3 pantalons. Une tenue comprend un haut et un pantalon.', 'Combien de tenues différentes peut-elle faire ?', '4 × 3 = 12', 'Yara peut faire 12 tenues différentes.'],
  ['Des fleurs en papier', 'La classe prépare 18 fleurs. Chaque fleur a 6 pétales en papier.', 'Combien faut-il de pétales ?', '18 × 6 = 108', 'Il faut 108 pétales.'],
  ['Commande de pains', 'Une boulangère pose 24 pains sur chaque plaque. Elle remplit 8 plaques.', 'Combien de pains prépare-t-elle ?', '8 × 24 = 192', 'Elle prépare 192 pains.'],
  ['Collations pour le tournoi', 'La cantine fait 36 paquets. Elle met 6 biscuits dans chaque paquet.', 'Combien de biscuits la cantine prépare-t-elle ?', '36 × 6 = 216', 'La cantine prépare 216 biscuits.'],
  ['Des rouleaux pour la salle', 'La salle a 17 rangées de 12 sièges.', 'Combien de personnes peuvent s’asseoir ?', '17 × 12 = 204', '204 personnes peuvent s’asseoir.'],
  ['Cours de natation', 'Un cours coûte 16 francs. Jules s’inscrit à 12 cours.', 'Combien Jules paie-t-il ?', '16 × 12 = 192', 'Jules paie 192 francs.'],
  ['Location de canoës', 'Un canoë transporte 3 personnes. Le club utilise 14 canoës pleins.', 'Combien de personnes sont sur l’eau ?', '14 × 3 = 42', '42 personnes sont sur l’eau.'],
  ['La recette', 'Pour un gâteau, il faut 120 g de farine. Maya prépare 4 gâteaux identiques.', 'Quelle masse de farine faut-il ?', '4 × 120 = 480', 'Il faut 480 g de farine.'],
  ['Dans l’entrepôt', 'Sept palettes portent chacune 18 cartons. Chaque carton contient 6 pièces.', 'Combien de pièces y a-t-il au total ?', '7 × 18 × 6 = 756', 'Il y a 756 pièces.'],
]

const steps: Problem[] = [
  ['Les chemins de l’étang', 'Lina fait 235 pas par le chemin A et 196 par le chemin B. L’aller par A et le retour par C font 434 pas.', 'Combien de pas fait-elle avec B à l’aller et C au retour ?', '434 − 235 = 199. 196 + 199 = 395.', 'Lina fait 395 pas.'],
  ['Compter les grenouilles', 'Mercredi, Malo compte 86 grenouilles vertes et 45 brunes. Samedi, il voit 17 vertes de plus et 5 brunes de moins.', 'Combien de grenouilles Malo compte-t-il samedi ?', '86 + 17 = 103. 45 − 5 = 40. 103 + 40 = 143.', 'Malo compte 143 grenouilles samedi.'],
  ['Des animaux sauvés', 'On a sauvé 345 animaux. Il y a 3 salamandres, 67 tritons et 145 grenouilles. Les autres sont des crapauds.', 'Combien de crapauds a-t-on sauvés ?', '345 − (3 + 67 + 145) = 130', 'On a sauvé 130 crapauds.'],
  ['Des barrières à l’étang', 'La barrière Nord mesure 152 m. La barrière Ouest mesure 108 m. La barrière Est mesure 36 m de plus que celle de l’Ouest.', 'Quelle barrière est la plus longue entre Nord et Est ? De combien ?', '108 + 36 = 144. 152 − 144 = 8.', 'La barrière Nord est plus longue de 8 m.'],
  ['Comparer des ordinateurs', 'Les quatre ordinateurs coûtent 380, 425, 510 et 465 francs.', 'Quelle est la différence entre le prix le plus bas et le prix le plus haut ?', '510 − 380 = 130', 'La différence est de 130 francs.'],
  ['Un livre parmi les achats', 'Sofia dépense 285 francs. Elle achète un pantalon à 39 francs, des courses à 145 francs et un jouet à 55 francs. Elle achète aussi deux peluches à 10 francs chacune et un livre.', 'Quel prix paie-t-elle pour le livre ?', '285 − (39 + 145 + 55 + 2 × 10) = 26', 'Le livre coûte 26 francs.'],
  ['Deux châteaux en briques', 'Rayan utilise 160, 55, 78 et 151 briques de quatre couleurs. Anna utilise 182, 109 et 233 briques de trois couleurs.', 'Combien de briques Anna utilise-t-elle de plus ?', '160 + 55 + 78 + 151 = 444. 182 + 109 + 233 = 524. 524 − 444 = 80.', 'Anna utilise 80 briques de plus.'],
  ['Au poulailler', 'L’éleveuse a 241 poules. Elle en vend 53 et en donne 8. Cinq poules s’échappent.', 'Combien lui reste-t-il de poules ?', '241 − 53 − 8 − 5 = 175', 'Il lui reste 175 poules.'],
  ['L’équipement de hockey', 'Salomé a 650 francs. Le casque coûte 91 francs, les patins 170 francs, les protections 327 francs, les crosses 180 francs et le sac 65 francs.', 'Combien de francs lui manquent pour tout acheter ?', '91 + 170 + 327 + 180 + 65 = 833. 833 − 650 = 183.', 'Il lui manque 183 francs.'],
  ['La réparation du vélo', 'La roue coûte 79 francs. Les freins coûtent 54 francs. La main-d’œuvre coûte 118 francs. Léon paie avec deux billets de 200 francs.', 'Combien doit-on lui rendre ?', '400 − (79 + 54 + 118) = 149', 'On doit lui rendre 149 francs.'],
  ['École et piscine', '70 élèves vont à la piscine. Le transport coûte 5 francs par élève et l’entrée 4 francs. La classe dispose de 575 francs.', 'L’argent suffit-il ? Combien manque-t-il ou reste-t-il ?', '70 × (5 + 4) = 630. 630 − 575 = 55.', 'Il manque 55 francs.'],
  ['Au musée et au goûter', 'Il y a 20 élèves. La commune donne 20 francs par élève. Le bus coûte 200 francs, et chaque entrée coûte 5 francs.', 'Après la visite, peut-on acheter une glace à 2 francs par élève ?', '400 − (200 + 20 × 5) = 100. 20 × 2 = 40.', 'Oui. Il reste 100 francs avant l’achat des glaces.'],
  ['De page en page', 'Romy lit 63 pages lundi et 48 mardi. Son livre a 208 pages.', 'Combien de pages lui reste-t-il à lire ?', '208 − (63 + 48) = 97', 'Il lui reste 97 pages.'],
  ['Un nouveau collier', 'Nina alterne des groupes de 4 perles bleues et 3 perles jaunes. Elle répète ce motif 18 fois.', 'Combien de perles utilise-t-elle en tout ?', '18 × (4 + 3) = 126', 'Nina utilise 126 perles.'],
  ['En montagne', 'Un groupe part à 890 m d’altitude. Il monte de 480 m, puis redescend de 125 m.', 'À quelle altitude le groupe arrive-t-il ?', '890 + 480 − 125 = 1 245', 'Le groupe arrive à 1 245 m.'],
  ['La course cycliste', 'Le parcours mesure 148 km. Les cyclistes parcourent 57 km, puis 39 km.', 'Combien de kilomètres leur reste-t-il ?', '148 − 57 − 39 = 52', 'Il leur reste 52 km.'],
  ['Au spectacle', 'Une salle a 18 rangées de 14 places. Pour le spectacle, 197 places sont déjà vendues.', 'Combien de places peut-on encore vendre ?', '18 × 14 − 197 = 55', 'On peut vendre encore 55 places.'],
  ['Des livres pour deux classes', 'Une classe commande 28 livres à 11 francs. Une autre classe commande 22 livres à 15 francs.', 'Combien coûte la commande entière ?', '28 × 11 + 22 × 15 = 638', 'La commande coûte 638 francs.'],
  ['Un album presque plein', 'Un album a 10 pages de 5 rangées. Chaque rangée contient 8 cases. Antonio a déjà rangé 232 timbres.', 'Combien de timbres manque-t-il ?', '10 × 5 × 8 − 232 = 168', 'Il manque 168 timbres.'],
  ['Des pommes pour la pause', 'Il y a 126 élèves. L’école reçoit 12 caisses de 14 pommes.', 'Si chaque élève prend une pomme, combien en reste-t-il ?', '12 × 14 − 126 = 42', 'Il reste 42 pommes.'],
  ['Table et chaises', 'Une table coûte 189 francs. Six chaises coûtent 36 francs chacune.', 'Quel est le prix de l’ensemble ?', '189 + 6 × 36 = 405', 'L’ensemble coûte 405 francs.'],
  ['Des billets de train', 'Une classe achète 21 billets à 9 francs et 2 billets à 18 francs.', 'Quel est le prix total ?', '21 × 9 + 2 × 18 = 225', 'Le prix total est de 225 francs.'],
  ['Petite vente solidaire', 'La classe vend 38 insignes à 4 francs. Les insignes ont coûté 85 francs.', 'Combien d’argent reste-t-il après avoir payé les insignes ?', '38 × 4 − 85 = 67', 'Il reste 67 francs.'],
  ['Répartir les places', 'Pour une sortie, 94 personnes montent dans des minibus. Chaque minibus peut prendre 12 personnes.', 'Combien faut-il de minibus au minimum ?', '7 × 12 = 84. 8 × 12 = 96.', 'Il faut 8 minibus au minimum.'],
  ['Les sauts du kangourou', 'Le kangourou fait 7 sauts de 3,5 m et 4 sauts de 2 m.', 'Quelle distance parcourt-il ?', '7 × 3,5 + 4 × 2 = 32,5', 'Il parcourt 32,5 m.'],
  ['Commande pour la cantine', 'La cantine a 210 bols. Elle commande 8 cartons de 24 bols. Ensuite, elle donne 35 bols.', 'Combien de bols reste-t-il ?', '210 + 8 × 24 − 35 = 367', 'Il reste 367 bols.'],
  ['Deux groupes au jardin', 'Le groupe A plante 7 rangées de 18 plants. Le groupe B plante 6 rangées de 19 plants.', 'Combien de plants le groupe A plante-t-il de plus ?', '7 × 18 − 6 × 19 = 12', 'Le groupe A plante 12 plants de plus.'],
  ['Peser des achats', 'Un sac contient 2,45 kg de pommes. On ajoute 1,75 kg de poires et on retire 0,6 kg de pommes.', 'Quelle masse le sac contient-il à la fin ?', '2,45 + 1,75 − 0,6 = 3,6', 'Le sac contient 3,6 kg de fruits.'],
]

const tennis: Problem[] = [
  ['Sachets de balles', 'Dina achète 8 sachets. Chaque sachet contient 12 balles de tennis de table.', 'Combien de balles Dina achète-t-elle ?', '8 × 12 = 96', 'Dina achète 96 balles.'],
  ['Les points du match', 'Colette marque 9 points. Rachel marque 5 fois le nombre de points de Colette.', 'Combien de points Rachel marque-t-elle ?', '9 × 5 = 45', 'Rachel marque 45 points.'],
  ['Des raquettes pour le club', 'Le club achète 16 raquettes. Une raquette coûte 39 francs.', 'Combien le club dépense-t-il ?', '16 × 39 = 624', 'Le club dépense 624 francs.'],
  ['Les trous du filet', 'Le filet a 6 rangées. Chaque rangée contient 28 trous.', 'Combien de trous a le filet ?', '6 × 28 = 168', 'Le filet a 168 trous.'],
  ['Le matériel de deux équipes', 'L’équipe de Liu amène 13 raquettes. L’autre équipe en amène 7 fois autant.', 'Combien de raquettes l’autre équipe amène-t-elle ?', '13 × 7 = 91', 'L’autre équipe amène 91 raquettes.'],
  ['Les joueurs du tournoi', '27 équipes jouent au tennis de table. Chaque équipe compte 6 joueurs.', 'Combien de joueurs participent ?', '27 × 6 = 162', '162 joueurs participent.'],
]

const party: Problem[] = [
  ['Plateau de cookies', 'Il y a 7 rangées de cookies sur le plateau. Chaque rangée contient 19 cookies.', 'Combien de cookies y a-t-il ?', '7 × 19 = 133', 'Il y a 133 cookies.'],
  ['Des bonbons pour les invités', 'Xia prépare un sachet pour chacun de ses 15 invités. Elle met 8 bonbons dans chaque sachet.', 'Combien de bonbons Xia distribue-t-elle ?', '15 × 8 = 120', 'Xia distribue 120 bonbons.'],
  ['Des verres pour le goûter', 'Les invités s’assoient à 6 tables. On pose 7 verres sur chaque table.', 'Combien de verres pose-t-on ?', '6 × 7 = 42', 'On pose 42 verres.'],
  ['Plaques de petits pains', 'Léo remplit 5 plaques de 16 petits pains. Il donne ensuite 13 petits pains.', 'Combien de petits pains lui reste-t-il ?', '5 × 16 − 13 = 67', 'Il lui reste 67 petits pains.'],
  ['Les invitations', 'Sami imprime 4 feuilles. Il y a 9 invitations sur chaque feuille. Sami en distribue 31.', 'Combien d’invitations lui reste-t-il ?', '4 × 9 − 31 = 5', 'Il lui reste 5 invitations.'],
]

const banks = {
  'problemes-falc-addition-soustraction': { label: 'Addition et soustraction · Énoncés FALC', rows: addition },
  'problemes-falc-multiplication': { label: 'Multiplication · Énoncés FALC', rows: multiplication },
  'problemes-falc-plusieurs-etapes': { label: 'Problèmes à plusieurs étapes · FALC', rows: steps },
  'problemes-tennis-table': { label: 'Tennis de table', rows: tennis },
  'problemes-gouter-anniversaire': { label: 'Goûter d’anniversaire', rows: party },
  'problemes-falc-groupes-et-partages': { label: 'Groupes, partages et prix · FALC', rows: [
    ['Pralines', 'Une boîte contient 126 pralines. Chaque rangée contient 9 pralines.', 'Combien y a-t-il de rangées ?', '126 ÷ 9 = 14', 'Il y a 14 rangées.'],
    ['Bracelets', 'Noa utilise ses 192 perles pour faire 12 bracelets identiques.', 'Combien de perles met-il dans chaque bracelet ?', '192 ÷ 12 = 16', 'Il met 16 perles dans chaque bracelet.'],
    ['Choisir un maillot', 'Un magasin vend un maillot en 8 tailles. Dans chaque taille, tu peux choisir parmi 12 couleurs.', 'Combien de maillots différents le magasin propose-t-il ?', '8 × 12 = 96', 'Le magasin propose 96 maillots différents.'],
    ['Un bouquet', 'Un bouquet de 6 tulipes coûte 15 francs. Toutes les tulipes ont le même prix.', 'Combien coûte un bouquet de 24 tulipes ?', '24 ÷ 6 = 4, puis 4 × 15 = 60', 'Le bouquet coûte 60 francs.'],
    ['Bandes dessinées', 'Trois BD à prix égal coûtent 48 francs.', 'Combien coûtent 7 BD au même prix ?', '48 ÷ 3 = 16, puis 7 × 16 = 112', 'Sept BD coûtent 112 francs.'],
    ['Emballer des biscuits', 'Une classe remplit 38 sachets. Elle met 7 biscuits dans chaque sachet. Il reste 4 biscuits.', 'Combien de biscuits la classe a-t-elle préparés ?', '38 × 7 + 4 = 270', 'La classe a préparé 270 biscuits.'],
    ['Trier les vignettes', 'Mina a 287 vignettes. Elle range 24 vignettes par page.', 'Combien de pages complètes peut-elle remplir ? Combien de vignettes restent ?', '287 = 11 × 24 + 23', 'Elle remplit 11 pages. Il reste 23 vignettes.'],
    ['Des places au théâtre', 'La salle accueille 1 254 personnes à chaque concert. Elle donne 16 concerts.', 'Combien de personnes assistent aux concerts en tout ?', '1 254 × 16 = 20 064', 'Il y a 20 064 entrées en tout.'],
    ['Une recette au chocolat', 'Une tablette de 240 g est partagée en 24 carrés de même masse.', 'Combien de carrés faut-il pour obtenir 70 g de chocolat ?', '240 ÷ 24 = 10, puis 70 ÷ 10 = 7', 'Il faut 7 carrés.'],
    ['Jus de fruits', 'Un pack de 4 bouteilles coûte 7 francs. Un pack de 6 bouteilles coûte 10 francs.', 'Peux-tu trouver le prix d’un pack de 12 bouteilles avec ces données ?', 'Trois packs de 4 coûtent 21 francs. Deux packs de 6 coûtent 20 francs.', 'Le prix du pack de 12 manque.'],
  ] satisfies Problem[] },
}

const wordType = 'problemes-mots-pour-calculer'
const sayType = 'problemes-mots-pour-le-dire'

export const falcProblemTypes: ExerciseType[] = [
  ...Object.entries(banks).map(([id, {label, rows}]) => ({
    id, topic: 'problemes', label, description: 'Énoncés courts, données organisées et réponse expliquée.',
    instruction: 'Écris ton calcul. Réponds avec une phrase.', visual: 'texte' as const,
    preferredColumns: 1, preferredCount: Math.min(rows.length, 3), maxCount: rows.length, supportsNumberRange: false as const,
  })),
  { id: wordType, topic: 'problemes', label: 'Des mots pour calculer', description: 'Associer les mots d’un problème à une opération.',
    instruction: 'Écris le calcul et son résultat.', visual: 'texte', preferredColumns: 1, preferredCount: 10, maxCount: 25, supportsNumberRange: false },
  { id: sayType, topic: 'problemes', label: 'Des mots pour le dire', description: 'Expliquer ce qu’un calcul veut dire.',
    instruction: 'Écris une phrase qui dit ce que représente le calcul.', visual: 'texte', preferredColumns: 1, preferredCount: 8, maxCount: 25, supportsNumberRange: false },
]

export function isFalcProblem(type: string): boolean {
  return isOperationWordProblem(type) || Object.hasOwn(banks, type)
}

export function isOperationWordProblem(type: string): boolean { return type === wordType || type === sayType }

function sayCalculations(count: number, difficulty: Difficulty, rng: Rng): MathItem[] {
  const max = difficulty === 'facile' ? 15 : difficulty === 'avance' ? 100 : 35
  const types = shuffle(rng, [0, 1, 2, 3, 4])
  return Array.from({ length: count }, (_, index) => {
    const a = int(rng, 8, max), b = int(rng, 2, 7)
    const examples = [
      [`${a} + ${b} = ${a + b}`, `La somme de ${a} et de ${b} est ${a + b}.`],
      [`${a} − ${b} = ${a - b}`, `La différence entre ${a} et ${b} est ${a - b}.`],
      [`${a} × ${b} = ${a * b}`, `Le produit de ${a} par ${b} est ${a * b}.`],
      [`${a * b} ÷ ${b} = ${a}`, `Si je partage ${a * b} en ${b} parts égales, chaque part vaut ${a}.`],
      [`2 × ${a} = ${2 * a}`, `Le double de ${a} est ${2 * a}.`],
    ]
    const [prompt, answer] = examples[types[index % types.length]!]!
    return { layout: 'text', prompt, answer: 'Exemple de réponse. ' + answer }
  })
}

function operationWords(count: number, difficulty: Difficulty, rng: Rng): MathItem[] {
  const top = difficulty === 'facile' ? 12 : difficulty === 'avance' ? 100 : 24
  const variants = shuffle(rng, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
  return Array.from({ length: count }, (_, index) => {
    const a = int(rng, 8, top)
    const b = int(rng, 3, a - 2)
    const factor = int(rng, 2, 7)
    const situations: readonly [string, string][] = [
      [`Jo a ${a} stylos. Léa en a ${b} de plus. Combien Léa a-t-elle de stylos ?`, `${a} + ${b} = ${a + b}`],
      [`Jo a ${a} stylos. Léa en a ${b} de moins. Combien Léa a-t-elle de stylos ?`, `${a} − ${b} = ${a - b}`],
      [`Jo a ${a} stylos. Léa en a le double. Combien Léa a-t-elle de stylos ?`, `2 × ${a} = ${2 * a}`],
      [`Jo a ${2 * a} stylos. Léa en a la moitié. Combien Léa a-t-elle de stylos ?`, `${2 * a} ÷ 2 = ${a}`],
      [`Jo a ${a} stylos. Léa en a ${factor} fois autant. Combien Léa a-t-elle de stylos ?`, `${a} × ${factor} = ${a * factor}`],
      [`Calcule la somme de ${a} et ${b}.`, `${a} + ${b} = ${a + b}`],
      [`Calcule la différence entre ${a} et ${b}.`, `${a} − ${b} = ${a - b}`],
      [`Calcule le produit de ${a} par ${factor}.`, `${a} × ${factor} = ${a * factor}`],
      [`Quel nombre a pour double ${2 * b} ?`, `${2 * b} ÷ 2 = ${b}`],
      [`Quel nombre a pour triple ${3 * b} ?`, `${3 * b} ÷ 3 = ${b}`],
    ]
    const [prompt, answer] = situations[variants[index % variants.length]!]!
    return { layout: 'text', prompt, answer }
  })
}

function writtenProblem([title, facts, question, calcAnswer, responseAnswer]: Problem): MathItem {
  return {
    layout: 'text', prompt: `${title}\n${facts.replace(/(?<=\.) (?=[A-ZÀ-Ö])/gu, '\n')}\n${question}`,
    answer: responseAnswer, calcAnswer, responseAnswer,
  }
}

const writtenProblems = Object.entries(banks).flatMap(([source, { rows }]) => rows.map((row, index) => {
  const id = `${source}-${index + 1}`
  const item = { ...writtenProblem(row), problemTemplateId: id }
  const model = compileFixedProblem(item, id)
  return { source, id, label: row[0], item: model?.original ?? item, model }
}))
const byId = new Map(writtenProblems.map(entry => [entry.id, entry.model]))
const byPrompt = new Map(writtenProblems.map(entry => [entry.item.prompt, entry.model]))
const writtenProblemTitles = new Set([
  ...writtenProblems.map(entry => entry.label),
  ...illustratedProblemBank.map(entry => entry.label),
  ...additionalProblemTitles,
  ...previousProblemTitles,
  'Sachets de ballons', 'Paquets de pailles',
])

export function withoutWrittenProblemTitle(prompt: string) {
  const end = prompt.indexOf('\n')
  if (end < 0) return prompt
  const title = prompt.slice(0, end).trim()
  return writtenProblemTitles.has(title) || title.startsWith(previousAdditionalTitlePrefix) ? prompt.slice(end + 1) : prompt
}

export function listFalcProblems() {
  return writtenProblems
}

export function fixedProblemModel(item: MathItem) {
  return byId.get(item.problemTemplateId ?? '') ?? byPrompt.get(item.prompt)
}

export function falcProblemItems(type: string, count: number, difficulty: Difficulty, rng: Rng): MathItem[] | undefined {
  if (type === wordType) return operationWords(Math.min(count, 25), difficulty, rng)
  if (type === sayType) return sayCalculations(Math.min(count, 25), difficulty, rng)
  if (!Object.hasOwn(banks, type)) return undefined
  const entries = writtenProblems.filter(entry => entry.source === type)
  return shuffle(rng, entries).slice(0, count).map(({ item }) => item)
}
