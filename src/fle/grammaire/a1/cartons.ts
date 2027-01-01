// Cartes de la classe. Les deux dernières colonnes sont des solutions de
// remplacement proposées par la personne qui reçoit l’invitation.
export const cartons=`
Nora/Paul/la fête de classe/à l’école/mardi/18/jeudi/samedi
Paul/Inès/le repas des bénévoles/au foyer/samedi/12/dimanche/lundi
Sami/Julie/la fête des voisins/dans la cour/vendredi/19/samedi/dimanche
Julia/Marco/le tournoi de cartes/au café/dimanche/15/lundi/mercredi
Hugo/Lina/la sortie au musée/devant la gare/jeudi/14/vendredi/dimanche
Lina/Amir/le dîner de fin de cours/au restaurant/mercredi/12/jeudi/vendredi
Léo/Nina/le cours de danse/à la salle bleue/lundi/17/mardi/vendredi
Ana/Bruno/le spectacle des élèves/au théâtre/jeudi/20/vendredi/samedi
Amin/Lou/le marché de Noël/devant la mairie/samedi/16/dimanche/mercredi
Sara/Mehdi/la visite de l’école/à l’accueil/mardi/10/mercredi/jeudi
Milo/Claire/le brunch du club/au jardin/dimanche/11/mardi/jeudi
Fanny/Ivan/la fête de la musique/sur la place/vendredi/18/samedi/lundi
Mia/Éric/le départ de Sophie/à la cafétéria/jeudi/16/vendredi/dimanche
Luca/Alba/le match de basket/au gymnase/mercredi/19/vendredi/samedi
Éva/Marc/la pause café/au bureau/lundi/10/mardi/mercredi
Benoît/Ola/le repas de quartier/au parc/dimanche/12/lundi/mercredi
Alice/Ravi/le mariage de Lise/à la mairie/samedi/11/mardi/jeudi
Nabil/Minh/le film en français/au cinéma/vendredi/20/samedi/dimanche
Rosa/Diego/la réunion des parents/en salle 5/mardi/19/mercredi/jeudi
Léa/Alex/le goûter du club/à la piscine/mercredi/16/jeudi/vendredi
Fatima/Rémi/la promenade au bord du lac/au port/samedi/14/dimanche/lundi
Carlo/Aya/le pique-nique du groupe/au bord du lac/dimanche/13/mercredi/samedi
Louise/Pablo/la fête d’été/au camping/vendredi/17/samedi/dimanche
Omar/Valérie/le concert de jazz/à la place du Marché/mercredi/20/jeudi/samedi
Maya/Jean/le repas de bienvenue/chez moi/lundi/19/mardi/mercredi
Dina/André/la soirée jeux/à la bibliothèque/jeudi/18/vendredi/lundi
Louis/Ali/la balade à vélo/devant la poste/samedi/10/dimanche/mardi
Zoé/Emma/le gâteau d’anniversaire/à la maison/mardi/16/mercredi/vendredi
Anas/Iris/la lecture de contes/à la librairie/dimanche/15/mardi/mercredi
Maryam/François/la course du quartier/devant le stade/samedi/9/dimanche/jeudi
Émile/Maria/l’atelier de cuisine/à la ferme/mercredi/10/vendredi/samedi
Irina/Sacha/le vernissage de Rosa/à la galerie/jeudi/19/vendredi/dimanche
Pierre/Lucie/le café des langues/au centre de loisirs/mardi/17/mercredi/jeudi
Noé/Hana/la sortie en bateau/au débarcadère/samedi/13/dimanche/mercredi
Laura/Yanis/le tournoi de pétanque/au terrain de sport/vendredi/15/samedi/lundi
Tom/Anna/la fête de printemps/sous la tente/dimanche/14/mardi/samedi
Pauline/Mouna/le concours de photos/au centre culturel/lundi/18/mercredi/vendredi
Denis/Yara/le barbecue de l’équipe/au terrain de foot/vendredi/19/dimanche/lundi
Malik/Jade/l’ouverture du magasin/devant la boutique/jeudi/9/vendredi/samedi
Aline/Luis/le cours d’essai/au studio/mardi/11/mercredi/samedi
Amélie/Maxime/le défilé de carnaval/devant l’hôtel/samedi/15/dimanche/mercredi
Elsa/Martin/la dégustation de fromages/au marché/mercredi/11/jeudi/vendredi
Rita/Selim/le bal du village/à la grande salle/samedi/20/dimanche/mardi
Adèle/Joël/le spectacle de magie/au cirque/vendredi/14/samedi/dimanche
Gaël/Nadia/la remise des diplômes/à l’école/jeudi/17/vendredi/samedi
Samia/Noah/le petit déjeuner de l’équipe/à la boulangerie/mercredi/9/jeudi/vendredi
Emil/Olga/le tour de la ville/devant l’office de tourisme/dimanche/10/mercredi/jeudi
Elena/Denis/le repas de Noël/au chalet/mardi/12/jeudi/samedi
Nina/David/la soirée karaoké/au local du club/vendredi/20/samedi/dimanche
Luc/Marina/l’apéritif de l’association/au bord de la rivière/lundi/18/mardi/jeudi
`.trim().split('\n').map((ligne,i)=>{
  const [auteur,destinataire,occasion,lieu,jour,heure,autre,encore]=ligne.split('/')
  return {ref:i+1,auteur,destinataire,occasion,lieu,jour,h:Number(heure),autre,encore}
})
