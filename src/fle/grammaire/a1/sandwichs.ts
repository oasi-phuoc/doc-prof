import {makeBank,type ExerciseCase} from '../model'

// Un produit salé, une garniture donnée et une occasion précise.
const fournil=[
  'Je voudrais une baguette [au thon] pour midi.',
  'Tu prépares un sandwich [à la tomate] avec du basilic.',
  'La boulangère vend des pains [aux noix] le vendredi.',
  'Nous réservons deux flûtes [au fromage] pour la pause.',
  'Le client commande un petit pain [à la dinde] sans mayonnaise.',
  'On goûte le pain [aux graines] pendant la visite.',
  'Vous avez une tartine [au miel] pour le déjeuner ?',
  'Les apprentis coupent la miche [aux olives] en tranches.',
  'Mon voisin aime le pain [au seigle] du Valais.',
  'Elle préfère un toast [à la confiture] le matin.',
  'Le chef propose un sandwich [aux œufs] sur le menu.',
  'On emporte une baguette [au jambon] dans le train.',
  'Pour la soupe, nous choisissons les croûtons [à la ciboulette].',
  'Je cherche un pain [aux céréales] pour ma mère.',
  'La vendeuse prépare un panini [au poulet] à emporter.',
  'Les enfants réclament des tartines [à la pâte à tartiner].',
  'Tu prends un bretzel [au sel] après le cours.',
  'Il reste une fougasse [aux légumes] sur la plaque.',
  'Vous achetez des petits pains [à la courge] en automne.',
  'Elle ajoute un toast [au saumon] sur le plateau.',
  'Nous emballons les sandwichs [aux crudités] pour la sortie.',
  'Mon frère veut un pain [au maïs] bien cuit.',
  'Le marchand présente une galette [à la farine de riz].',
  'Vous servez des croques [au fromage de chèvre] le soir ?',
  'Je coupe un morceau de pain [aux figues] pour goûter.',
  'Les invités demandent des canapés [à la truite] au buffet.',
  'Le boulanger sort la baguette [au levain] du four.',
  'Tu partages le pain [aux noisettes] avec ton amie.',
  'Un touriste demande un sandwich [à la viande séchée].',
  'Je garde deux petits pains [au lait] pour demain.',
  'On propose des toasts [aux champignons] en entrée.',
  'Elle commande le sandwich [au tofu] pour sa fille.',
  'Le cuisinier grille une tartine [à la mozzarella] avec du poivre.',
  'Il nous faut six pains [aux carottes] pour le stand.',
  'Nous livrons les baguettes [au sésame] au restaurant.',
  'Vous préférez les tartines [à la crème de marrons] ?',
  'Le café vend des petits sandwichs [aux crevettes] en été.',
  'Je donne le pain [au chocolat] à mon voisin.',
  'Tu montres le sandwich [à la moutarde] derrière la vitre.',
  'Ils prennent un paquet de biscottes [aux fruits] pour la route.',
  'Le prix du sandwich [au rôti] augmente en juin.',
  'La classe prépare une tartine [à la banane] par élève.',
  'Le serveur apporte des pains [aux raisins secs] avec le fromage.',
  'Nous goûtons un pain [au curry] au marché de Noël.',
  'Elle range les baguettes [à la farine complète] dans le panier.',
  'Gardez une part de focaccia [aux tomates] pour moi.',
  'Je paie les sandwichs [au salami] avec ma carte.',
  'Le boulanger conseille le pain [à la bière] avec la fondue.',
  'Vos collègues choisissent les tartines [aux fines herbes] du jour.',
  'Vous voulez un sandwich [au beurre] avec votre soupe ?',
]
function garnir(phrase:string):ExerciseCase {
  const [,forme,produit]=phrase.match(/\[(au|à la|aux) (.+?)\]/)!
  const [fausse,autre]=['au','à la','aux'].filter(m=>m!==forme)
  const source=phrase.replace('['+forme+' '+produit+']','• '+produit)
  const article=forme==='au'?'le':forme==='à la'?'la':'les'
  return ['Au rayon du pain • '+source+' Quelle forme relie le produit à sa garniture ?',
    phrase.replace('['+forme+' '+produit+']','['+forme+'] '+produit),fausse,autre,source,
    'Précisez le goût ou la garniture avec au, à la ou aux.',article+' '+produit,
    'On dit « '+article+' '+produit+' ». Avec à, cela donne « '+forme+' '+produit+' ».']
}
export const sandwichs=makeBank('a1-l12',
  'Un sandwich au fromage, une tartine à la confiture, un pain aux noix.',
  'Précisez la garniture ou le goût du pain.',fournil.map(garnir),2)
