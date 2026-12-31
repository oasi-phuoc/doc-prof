import {makeBank, type ExerciseCase} from '../model'

// Les quantités du comptoir sont propres à la fiche courte de boulangerie.
// Le premier élément est l’unité à employer avec le produit demandé.
type Commande=[mesure:string,phrase:string]
const boulangerie:Commande[]=[
  ['une tranche','Je coupe [pain] pour la soupe.'],
  ['un paquet','Vous prenez [biscuits] pour la classe.'],
  ['deux parts','Nous partageons [tarte] au café.'],
  ['un morceau','Elle goûte [brioche] à la caisse.'],
  ['une boîte','Je voudrais [éclairs] pour dimanche.'],
  ['une douzaine','On commande [croissants] pour le bureau.'],
  ['une rondelle','Tu poses [œuf] sur le sandwich.'],
  ['un peu','La vendeuse ajoute [beurre] sur la baguette.'],
  ['une cuillère','On étale [miel] sur la tartine.'],
  ['un sachet','Le boulanger propose [amarettis] aux clients.'],
  ['un demi-kilo','Il pèse [pain de seigle] pour son voisin.'],
  ['une poignée','Nous ajoutons [olives] dans la pâte.'],
  ['trois tranches','Tu apportes [tresse] pour le déjeuner.'],
  ['un plateau','Ils préparent [sandwichs] pour la réunion.'],
  ['une barquette','Vous vendez [petits fours] au marché.'],
  ['une couche','Je mets [confiture] sur ma biscotte.'],
  ['un filet','Le cuisinier verse [huile] sur le pain grillé.'],
  ['un panier','Elles livrent [petits pains] à la crèche.'],
  ['une tasse','Pour accompagner la tarte, je demande [café].'],
  ['un verre','Il sert [eau] avec les pâtisseries.'],
  ['un assortiment','Nous choisissons [tartelettes] pour la fête.'],
  ['une portion','On réserve [quiche] pour le repas.'],
  ['un bol','Tu trempes ton croissant dans [lait].'],
  ['un pot','Je paie [confiture de fraises] avec mon pain.'],
  ['quatre morceaux','Vous coupez [baguette] pour le pique-nique.'],
  ['une pincée','La boulangère saupoudre la pâte avec [sel].'],
  ['deux rangées','On voit [chaussons aux pommes] en vitrine.'],
  ['une plaque','Les apprentis sortent [brioches] du four.'],
  ['un litre','Nous utilisons [eau] pour ces pains.'],
  ['un carré','Elle cache [chocolat] dans son petit pain.'],
  ['un kilo','Le boulanger mesure [farine] pour les miches.'],
  ['une louche','Il verse [pâte] dans le moule.'],
  ['un verre','Je prends [orange pressée] avec le croissant.'],
  ['une boule','Tu formes [pâte à pain] à la main.'],
  ['un nuage','Vous voulez [lait] dans le thé.'],
  ['une corbeille','Ils posent [pain complet] sur notre table.'],
  ['une dizaine','Elle emballe [sablés] pour le goûter.'],
  ['un bocal','Nous ouvrons [oignons] pour les sandwichs.'],
  ['deux feuilles','Tu ajoutes [salade] dans le pain au thon.'],
  ['une pointe','Le vendeur étale [moutarde] sur le pain de mie.'],
  ['un fond','Je garde [crème] pour la décoration.'],
  ['une fine tranche','Vous glissez [fromage] dans le sandwich chaud.'],
  ['une caisse','On livre [pains au chocolat] à la gare.'],
  ['une moitié','Il enveloppe [gâteau] pour sa cliente.'],
  ['une petite boîte','Nous emportons [amandines] dans le train.'],
  ['un rouleau','La pâtissière déroule [pâte feuilletée] sur la table.'],
  ['un grand sac','Elles achètent [farine de blé] au moulin.'],
  ['deux verres','Les clients boivent [jus de pomme] à midi.'],
  ['un panier','La serveuse apporte [viennoiseries] dans la salle.'],
  ['une part','Je réserve [opéra] pour mon anniversaire.'],
]
function quantite([mesure,phrase]:Commande):ExerciseCase {
  const produit=phrase.match(/\[([^\]]+)\]/)![1]
  const debut=/^[aeiouhéœ]/i.test(produit)?'d’':'de '
  const commande=mesure+' '+debut+produit
  const source=phrase.replace('['+produit+']',mesure+' • '+produit)
  return ['À la boulangerie • '+source+' Comment préciser la quantité ?',
    phrase.replace(produit,commande),mesure+' '+produit,mesure+' des '+produit,
    source,'Reliez la mesure au produit.',mesure+' • '+produit,
    'Après « '+mesure+' », utilisez « '+debut.trim()+' » devant « '+produit+' ».']
}
export const quantitesPain=makeBank('quantitesPain',
  'Une tranche de pain, un paquet de biscuits et une boîte d’éclairs.',
  'Indiquez la quantité et le produit dans une phrase.',boulangerie.map(quantite),2)
