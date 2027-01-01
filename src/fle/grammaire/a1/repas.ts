// Chaque service réunit un plat à partager et deux fournitures à apporter.
// Les trois personnes permettent d’attribuer la mission en cas de désistement.
export const services=`
Goûter de classe/les biscuits/le plateau/les serviettes/Léo/Ana/Sami
Pause du matin/les croissants/le panier/les tasses/Julie/Adèle/Luis
Apéritif des voisins/les chips/les bols/les verres/Amir/Gaël/Mona
Fin de trimestre/la pizza/les assiettes/le couteau/Inès/Lou/Nora
Déjeuner au parc/la salade de fruits/le saladier/les cuillères/Noé/Nina/Yanis
Anniversaire de Lina/les bonbons/la nappe/les petits sacs/Paul/Lina/Éric
Accueil des élèves/le jus de fruits/les gobelets/la carafe/Élodie/Ravi/Zoé
Repas de quartier/les tartes aux pommes/les plateaux/les fourchettes/David/Lila/Sam
Club de lecture/le gâteau au citron/les petites assiettes/les serviettes en papier/Ivan/Hana/Alba
Pique-nique au lac/les sandwichs/la couverture/le panier/Anne/Ali/Omar
Fête du sport/les oranges/les couteaux/les bouteilles d’eau/Marco/Jade/Mina
Dîner de Noël/la bûche de Noël/le grand plat/les fourchettes/Olga/Tom/Maria
Brunch du dimanche/la brioche/le couteau à pain/le beurre/Aya/Rita/Luc
Pause de la chorale/le thé froid/les glaçons/les verres/Selim/Iris/Alice
Jeux de société/les chocolats aux noix/les soucoupes/les gobelets/Nabil/Mia/Jean
Atelier de cuisine/la salade de tomates/le saladier/les couverts/Pierre/Adèle/Dina
Buffet au jardin/les fraises/les petites cuillères/les bols/Milo/Lola/Éva
Vente de livres/les muffins/le plateau/la nappe/Amélie/Alex/Anas
Repas des parents/la quiche au fromage/les assiettes/le plat/Luca/Inès/Nina
Soirée cinéma/le pop-corn/les bols en carton/les serviettes/Emma/Sara/Sami
Course du village/les bananes/les sacs en papier/les paniers/Marie/Léo/Noah
Fête des langues/le couscous/le grand plat/les cuillères/Fatima/Diego/Jade
Marché de printemps/le pain aux graines/les planches/les couteaux/Louise/Omar/Bruno
Réunion du club/la limonade/les verres/la carafe/Martin/Léna/Aya
Bal de l’école/les petits pains/le panier/les nappes/Irina/Carlo/Louis
Tournoi de cartes/les mandarines/les saladiers/les serviettes/Léa/Hugo/Samir
Buffet au chalet/le fromage/les couteaux/les planches en bois/Yara/Marc/Joël
Concert de jazz/les petits fours/le plateau/les pinces/Jules/Noé/Alice
Brocante de l’école/la soupe de légumes/les bols/les grandes cuillères/Rosa/Denis/Fanny
Tour en bateau/les raisins/le grand bol/les gobelets/Nadia/Eva/Luca
Remise des diplômes/le gâteau au chocolat/le couteau/les bougies/Amir/Manon/Paul
Repas végétarien/la salade de riz/le saladier/les assiettes/Mounia/Milo/Zoé
Petit déjeuner/le jus de pomme/les tasses/les bouteilles/Naïma/Émile/Lucie
Fête nationale/les petits pains au lait/le panier/la nappe rouge/Maxime/Nora/Anna
Pause de midi/les yaourts/les cuillères/la glacière/Luis/Ana/Éric
Carnaval/les beignets/les petites assiettes/les serviettes/Marc/Irina/Maya
Repas des bénévoles/le gratin de pommes de terre/les plats/les fourchettes/Hugo/Julie/Ben
Café de bienvenue/le café au lait/les tasses/les petites cuillères/Fanny/Noé/Malik
Soirée de danse/la grenadine/la carafe/les gobelets/Jean/Alba/Laura
Noël des enfants/les biscuits à la cannelle/les boîtes/le plateau/Léo/Anna/Amel
Rencontre au musée/la tarte aux noix/le couteau/les petites assiettes/Zoé/Sara/Rémi
Fête du quartier/le gâteau aux carottes/les fourchettes/le plateau/Sam/Adèle/Minh
Atelier de français/les barres de chocolat/les serviettes en papier/les paniers/Ali/Sonia/Yanis
Repas au travail/les pâtes à la tomate/les assiettes creuses/les fourchettes/Paul/Mona/Jules
Excursion en montagne/les pommes/le couteau/les gourdes/Lou/Martin/Alex
Invitation des anciens élèves/les glaces/la glacière/les cuillères/Hana/Diego/Selim
Barbecue au jardin/les légumes grillés/le plat/les pinces/Anna/David/Léa
Buffet du samedi/les crêpes/les assiettes/la confiture/Ravi/Dina/Amir
Fête de l’été/la pastèque/le grand couteau/les assiettes/Iris/Omar/Léo
Visite des correspondants/le pain au chocolat/le panier/les verres/Alba/Éric/Lina
`.trim().split('\n').map((ligne,i)=>{
  const [contexte,plat,objet,autre,absent,premier,second]=ligne.split('/')
  return {ref:i+1,contexte,plat,objet,autre,absent,premier,second}
})
