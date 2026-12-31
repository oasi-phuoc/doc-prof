import {makeBank, type ExerciseCase} from '../model'

type Ligne=[produit:string,phrase:string]
// Les achats se lisent sur une liste. La quantité est entre crochets.
// Les commandes du marché portent uniquement sur les fruits et légumes.
const etals:Ligne[]=[
  ['pommes','Je voudrais [un kilo] pour une compote.'],
  ['asperges','Le vendeur pèse [deux bottes] sur la balance.'],
  ['carottes','Elle prend [un sachet] pour son lapin.'],
  ['tomates','Tu choisis [une caisse] bien mûres.'],
  ['fraises','Nous partageons [une barquette] au parc.'],
  ['oranges','On livre [un filet] à la cantine.'],
  ['raisins','Le marchand montre [un panier] du Valais.'],
  ['bananes','Je rapporte [un régime] du marché.'],
  ['poires','Vous mettez [un demi-kilo] dans mon sac.'],
  ['oignons','Ils achètent [une tresse] à la foire.'],
  ['courgettes','La cliente demande [trois kilos] pour le restaurant.'],
  ['framboises','Tu paies [deux barquettes] en espèces.'],
  ['épinards','Les voisins commandent [un sac] pour samedi.'],
  ['cerises','Je goûte [une poignée] avant de payer.'],
  ['pommes de terre','Nous portons [un grand sac] à la voiture.'],
  ['ail','Il me faut [deux têtes] pour le week-end.'],
  ['champignons','Vous avez encore [une livre] de Paris.'],
  ['pêches','Mon père réserve [une cagette] pour la confiture.'],
  ['concombres','Le commerçant propose [un lot] à trois francs.'],
  ['abricots','Elle vend [une caisse] à sa voisine.'],
  ['salade','On demande [deux têtes] au maraîcher.'],
  ['olives','Je remplis [un petit pot] vertes.'],
  ['poireaux','Les clients cherchent [une botte] bien frais.'],
  ['myrtilles','Le prix couvre [un panier] et la livraison.'],
  ['chou','Ma sœur choisit [une moitié] pour la soupe.'],
  ['radis','Tu offres [un bouquet] au voisin.'],
  ['aubergines','La cantine reçoit [cinq kilos] le lundi.'],
  ['citron','Le vendeur donne [une tranche] à goûter.'],
  ['haricots verts','Vous commandez [un kilo] pour la fête.'],
  ['mûres','Je garde [une barquette] pour la tarte.'],
  ['poivrons','Le cuisinier prend [un mélange] de trois couleurs.'],
  ['ananas','On achète [deux tranches] au stand de fruits.'],
  ['petits pois','Les enfants réclament [un cornet] à écosser.'],
  ['maïs','Nous ajoutons [quatre épis] à la commande.'],
  ['noix','Elle ouvre [un sachet] du pays.'],
  ['avocats','Le magasin reçoit [une caisse] par semaine.'],
  ['melon','Il choisit [un quartier] pour sa pause.'],
  ['endives','Je cherche [un paquet] pour la salade.'],
  ['persil','Vous donnez [un bouquet] avec les légumes.'],
  ['kiwis','Le client retourne [un plateau] trop durs.'],
  ['raisins secs','Ma tante vend [des sachets] au kiosque.'],
  ['brocoli','Tu emportes [une tête] dans ton cabas.'],
  ['mandarines','Les élèves se partagent [un filet] à la sortie.'],
  ['herbes','On prépare [un assortiment] pour le marché.'],
  ['courge','Le producteur coupe [un morceau] pour moi.'],
  ['prunes','Nous demandons [une deuxième caisse] pour le club.'],
  ['échalotes','La marchande pose [un filet] sur le comptoir.'],
  ['mangue','Je prends [une moitié] à manger maintenant.'],
  ['châtaignes','Un voisin paie [un cornet] à la gare.'],
  ['artichauts','La dernière cliente achète [un cageot] à midi.'],
]

type Mesure=[plat:string,instruction:string]
const cuisine:Mesure[]=[
  ['Crêpes','Verse [un demi-litre|lait] sur la farine.'],
  ['Gâteau au yogourt','Ajoute [un pot|sucre] dans le saladier.'],
  ['Pâte à pain','Le boulanger pèse [un kilo|farine] pour deux pains.'],
  ['Mousse au chocolat','Fais fondre [une tablette|chocolat] à feu doux.'],
  ['Salade de fruits','Je presse [un peu|orange] sur les pommes.'],
  ['Soupe de légumes','Nous chauffons [un litre|eau] dans la casserole.'],
  ['Tarte aux pommes','Il répartit [deux cuillères|compote] sur la pâte.'],
  ['Omelette','La cuisinière coupe [une tranche|fromage] en dés.'],
  ['Vinaigrette','Mélange [un filet|huile] avec le vinaigre.'],
  ['Risotto','Tu mesures [un verre|riz] par personne.'],
  ['Pain perdu','Utilisez [trois tranches|pain] de la veille.'],
  ['Biscuits','Nous battons [deux blancs|œufs] en neige.'],
  ['Rösti','Il faut [une noix|beurre] pour la poêle.'],
  ['Gâteau aux noix','Le pâtissier ajoute [une poignée|amandes] au mélange.'],
  ['Salade verte','Je hache [un bouquet|ciboulette] pour la sauce.'],
  ['Gratin','Répartissez [un verre|crème] sur les pommes de terre.'],
  ['Fondue','On frotte le caquelon avec [une gousse|ail].'],
  ['Sauce tomate','Elle épluche [un kilo|tomates] bien mûres.'],
  ['Crème à la vanille','Vous ouvrez [une gousse|vanille] en deux.'],
  ['Gaufres','Prends [un sachet|levure] pour la pâte.'],
  ['Pain aux olives','Égouttez [un bocal|olives] dans la passoire.'],
  ['Compote','On cuit [cinq cents grammes|pommes] sans la peau.'],
  ['Couscous','Je couvre [un bol|semoule] avec un linge.'],
  ['Pâtes au pesto','Écrasez [une poignée|feuilles de basilic] au mortier.'],
  ['Tiramisu','Trempe les biscuits dans [une tasse|café].'],
  ['Flan','Nous versons [une couche|caramel] dans le moule.'],
  ['Pizza','Ils ouvrent [une boîte|anchois] pour la garniture.'],
  ['Galette','Saupoudre [une pincée|sel] sur la galette.'],
  ['Meringues','Le chef sépare [trois blancs|œufs] des jaunes.'],
  ['Riz au lait','On incorpore [une pointe|cannelle] en fin de cuisson.'],
  ['Potage','Vous faites revenir [une poignée|oignons] à la poêle.'],
  ['Cake au citron','Tu râpes [un peu|zeste de citron] au-dessus du bol.'],
  ['Porridge','Les enfants mélangent [un bol|flocons d’avoine] au lait.'],
  ['Sandwich','Étalez [un peu|fromage frais] sur le pain complet.'],
  ['Quiche','Maman décongèle [un paquet|épinards] pour la quiche.'],
  ['Tresse','Je délaie [un cube|levure fraîche] dans le lait tiède.'],
  ['Petits choux','Garnis chaque chou avec [une cuillère|crème].'],
  ['Sablés','Il coupe [cent grammes|beurre] en morceaux.'],
  ['Granola','Ajoutez [une poignée|noisettes] après la cuisson.'],
  ['Bouillon','La recette demande [deux litres|eau] pour six bols.'],
  ['Tarte aux fraises','Dispose [une barquette|fraises] sur la crème.'],
  ['Cocktail de fruits','Tu mixes [une tranche|ananas] avec la banane.'],
  ['Pâte à biscuits','L’apprenti verse [une goutte|extrait de vanille] dans le bol.'],
  ['Cake salé','Râpez [deux cents grammes|emmental] avec la grosse râpe.'],
  ['Chocolat chaud','Je dépose [une cuillère|chantilly] sur le chocolat.'],
  ['Clafoutis','Vous lavez [une livre|cerises] avant la cuisson.'],
  ['Thé glacé','Mettez [trois rondelles|orange] dans la carafe.'],
  ['Sauce au curry','Elle délaye [une cuillère|curry] dans la crème.'],
  ['Tartines','Nous écrasons [un morceau|avocat] à la fourchette.'],
  ['Confiture','Tu prépares [deux kilos|abricots] pour cinq pots.'],
]
const liaison=(nom:string)=>/^[aeiouœé]|^h(erb|uile)/.test(nom)?'d’':'de '
function achat([produit,phrase]:Ligne):ExerciseCase {
  const mesure=phrase.match(/\[([^\]]+)\]/)![1]
  const lien=liaison(produit)
  const source=phrase.replace('['+mesure+']',mesure+' • '+produit)
  const hint=mesure+' • '+produit
  return ['Au marché • '+source+' Comment préciser la quantité de fruits ou de légumes ?',
    phrase.replace(mesure,mesure+' '+lien+produit),mesure+' '+produit,mesure+' des '+produit,
    source,'Reliez la mesure au produit.',hint,
    'Après « '+mesure+' », employez « '+lien.trim()+' » devant « '+produit+' ».']
}
function preparer([plat,instruction]:Mesure):ExerciseCase {
  const [,mesure,ingredient]=instruction.match(/\[([^|]+)\|([^\]]+)\]/)!
  const lien=liaison(ingredient)
  const ligne=instruction.replace(/\[.*\]/,mesure+' ['+lien+ingredient+']')
  const source=instruction.replace(/\[.*\]/,mesure+' • '+ingredient)
  return [plat+' • '+source+' Quelle instruction donnez-vous en cuisine ?',
    ligne,ingredient,'des '+ingredient,source,'Indiquez l’ingrédient après la quantité.',plat+' • '+ingredient,
    'Pour « '+plat+' », écrivez « '+mesure+' '+lien+ingredient+' ». '+(lien==='d’'?'Devant une voyelle, de devient d’.':'La quantité est suivie du mot « de ».')]
}
export const marche=makeBank('marche',
  'On dit une botte de carottes, un kilo d’abricots et une barquette de fraises.',
  'Complétez l’achat avec la quantité de fruits ou de légumes.',etals.map(achat),2)
export const recette=makeBank('recette',
  'Une cuillère de farine, un verre d’eau. Devant une voyelle ou un h muet, de devient d’.',
  'Rédigez la consigne en indiquant la quantité et l’ingrédient.',cuisine.map(preparer),2)
