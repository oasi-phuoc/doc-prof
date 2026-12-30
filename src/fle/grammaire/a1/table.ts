import { lines, series, task, noun, part, place, join, vowel, cap } from './support'
import { conjugate } from './actions'

export const groceries = lines(`
m sucre*un paquet*pour la confiture|f farine*un kilo*pour le pain|m lait*un litre*pour le bébé|m miel*un pot*pour le thé|f crème*un peu*sur les fraises
f eau*une bouteille*pour la marche|f huile*un filet*sur la salade|m ail*une gousse*pour la soupe|m riz*un bol*avec le poisson|m café*une tasse*après le repas
p œufs*une boîte*pour le gâteau|q olives*un bocal*à l’apéritif|f avoine*un verre*au petit déjeuner|p épinards*un sachet*dans les raviolis|p abricots*un panier*sur ma tarte chaude
m jus*une carafe*à la pause|m thé*une pincée*avec les sablés|m pain*une tranche*avec le fromage|m sel*une cuillère*dans la pâte|m beurre*un morceau*sur les crêpes
q amandes*une poignée*sur le dessert|m origan*un brin*sur la pizza|f orange*une rondelle*dans le cocktail|m emmental*une part*entre deux tranches|p oignons*un filet*pour les grillades
q pâtes*une assiette*à midi|q fraises*une barquette*avec le yaourt|q carottes*une botte*pour le jus|m chocolat*une tablette*pour le goûter|q noix*un mélange*dans le muesli
m vinaigre*une goutte*dans la sauce|m poivre*un peu*sur la viande|f soupe*une louche*au dîner|m sirop*un fond*dans le verre|p glaçons*un bac*dans la glacière
m ananas*une tranche*avec le poulet|m avocat*un morceau*avec les petits pains|q herbes*un bouquet*pour le bouillon|q asperges*une botte*au marché|f eau gazeuse*un demi-litre*dans le sac
p champignons*une portion*dans la fondue|f salade*un peu*pour les invités|p biscuits*un paquet*avec le café|m maïs*une boîte*pour le pique-nique|m thon*une boîte*sur notre quiche
q pommes*une caisse*pour la compote|m raisin*une grappe*pour les enfants|q framboises*une poignée*sur le biscuit|q lentilles*un verre*avec les épices|m saumon*une tranche*sur le toast`)
const picnic = lines(`
des serviettes pour la table|la tarte avec nos voisins|un couteau pour le pain|le dernier morceau de gâteau|un plat de fraises
une bouteille d’eau pendant la marche|une salade de riz maison|une pizza entre amis|des chaises pour les invités|les frais du repas
une nappe à carreaux|des idées pour le menu|du bois pour le feu|un panier de fruits avec les enfants|les verres en carton
la carafe de jus|un thermos de thé|un sandwich dans le train|des couverts de la maison|le beurre et la confiture
des fleurs pour le buffet|une galette à la récréation|des oranges pour le jus|la fondue au chalet|un plateau de fromages
le repas avec une autre classe|la glacière du club|une recette de soupe|un gâteau pour la fête|les restes du pique-nique
de la vinaigrette dans un pot|le travail en cuisine|la soupière à table|le sirop avec les petits|des glaçons dans un sac
un ananas au dessert|du pain pour les grillades|la récolte du jardin|un taboulé sans oignons|une grande bouteille entre collègues
des brochettes de légumes|les tables avec les autres stands|des biscuits pour la pause|les achats entre familles|du thon pour la quiche
une caisse de pommes|du raisin du Valais|les photos de la fête|un saladier vide|un plateau de petits pains`)
const treats = lines(`
croissant*au beurre*pour le train|pain*aux noix*au petit déjeuner|chausson*aux pommes*à la pause|petit gâteau*au miel*pour le mariage|biscuit*à la cannelle*à Noël
beignet*au sucre*au carnaval|muffin*aux myrtilles*pour le goûter|carré*au chocolat*avec le café|flan*à la vanille*à la cantine|brioche*aux raisins*le dimanche
tartelette*aux fraises*en juin|roulé*à la crème*pour la classe|chou*au caramel*pour la fête|macaron*à la pistache*en cadeau|feuilleté*au fromage*à l’apéritif
sablé*au citron*pour le concours|chausson*aux poires*à la boulangerie|pain*aux graines*pour les sandwichs|croissant*aux amandes*à emporter|tresse*au lait*au marché
gaufre*au sirop*à la foire|pancake*au chocolat*pour le brunch|éclair*au café*en dessert|biscuit*à la noisette*chez mes parents|bouchée*à la noix de coco*pour la vente
petit pain*au maïs*avec la soupe|cracker*aux herbes*en randonnée|crêpe*à la confiture*après le ski|tarte*aux abricots*en Valais|bretzel*au sel*au stade
galette*au beurre*à la crèche|brioche*à la fleur d’oranger*en hiver|madeleine*au citron*pour la route|muffin*à la banane*sans sucre|gâteau*aux carottes*à partager
biscuit*aux épices*dans ma boîte|carré*aux dattes*après la course|roulé*à la framboise*pour les voisins|pain*aux olives*avec la salade|galette*au chocolat noir*le samedi
boule*à la crème*après le spectacle|pâté*à la viande*à midi|chausson*aux épinards*en réserve|tarte*à la rhubarbe*au printemps|bonbon*au miel*avant le départ
biscotte*au seigle*avec le thé|bâton*aux noisettes*pour l’examen|pâtisserie*au chocolat blanc*au salon de thé|sablé*aux fleurs*en vitrine|cornet*à la crème*à la kermesse`)
const drinks = lines(`
un café*du sucre|un thé*du lait|une limonade*des glaçons|un chocolat*de la crème|un jus de pomme*des glaçons
une tisane*du miel|un sirop*une paille|un verre d’eau*du citron|un espresso*un biscuit|un jus de fraise*de la menthe
une orange pressée*de la pulpe|un lait chaud*de la cannelle|un café glacé*de la glace|un thé froid*des fruits|un smoothie*du yaourt
une infusion*du gingembre|un cappuccino*du cacao|un bouillon*du sel|un jus de tomate*du poivre|une carafe*des verres
un thé vert*du jasmin|un jus de carotte*de l’orange|un café filtre*de la crème|un lait froid*du sirop|une eau pétillante*du citron vert
un cocktail*de l’alcool|un jus de raisin*des bulles|une tisane du soir*du sucre|un café au lait*de la mousse|un sirop de sureau*de la glace
un thé noir*de la bergamote|un lait de banane*du miel|un cacao*de la vanille|un café à emporter*un couvercle|un jus de poire*du jus de pomme
un thé à la menthe*des biscuits|une boisson chaude*des épices|une citronnade*du basilic|une soupe froide*du sel|un café long*une petite cuillère
un chocolat blanc*de la chantilly|une limonade maison*du concombre|un thé de Noël*des clous de girofle|un jus de pêche*de l’eau gazeuse|un café viennois*du chocolat
une eau fraîche*des framboises|un lait d’amande*du café|une boisson aux fruits*du lait|un jus d’ananas*de la noix de coco|un thé au citron*du sucre roux`)
const verbs = [
  'Je prends',
  'Tu choisis',
  'On prépare',
  'Nous commandons',
  'Elle demande',
  'Servez-moi',
  'Il propose',
  'Vous voulez',
  'Apportez-moi',
  'Elles préfèrent',
]
const quantity = (name: string) => (vowel(name) ? 'd’' : 'de')
function amount(s: string, i: number, recipe: boolean) {
  const [tag, measure, use] = s.split('*')
  const { name } = noun(tag)
  const a = quantity(name)
  const start =
    (recipe ? ['Ajoute', 'Il faut', 'Mets', 'Prépare', 'Prends'][i % 5] : verbs[i % 10]) + ' ' + measure
  const tail = name + ' ' + use + '.'
  return task(
    start + ' [' + a + ']' + (a === 'de' ? ' ' : '') + tail,
    [a === 'de' ? 'd’' : 'de', 'des'],
    start + ' • ' + tail,
    'Reliez la quantité et le produit avec de ou d’.',
    start + ' • ' + tail + (recipe ? ' Comment écrire cette étape de la recette ?' : ' Comment préciser la quantité au marché ?'),
  )
}
export const food = [
  series(
    'buffet',
    'J’apporte le pain. Nous partageons le gâteau. Regardez qui fait l’action.',
    'Dites ce que vous apportez ou partagez.',
    picnic,
    (item, i) => {
      return i % 2
        ? conjugate('partage partages partage partageons partagez partagent', 'partager', item, Math.floor(i / 2))
        : conjugate('apporte apportes apporte apportons apportez apportent', 'apporter', item, Math.floor(i / 2))
    },
  ),
  series(
    'a1-l11',
    'Je prends du pain. Je ne prends pas de pain. Avant une voyelle, écrivez d’.',
    'Refusez un produit avec ne … pas.',
    groceries,
    (s, i) => {
      const [tag, , use] = s.split('*')
      const { name, d } = noun(tag)
      const verb = [
        'Je prends',
        'Tu veux',
        'On prend',
        'Nous achetons',
        'Elle garde',
        'Vous prenez',
        'Il demande',
      ][i % 7]
      const [who, v] = verb.split(' ')
      const a = quantity(name)
      const tail = name + ' ' + use + '.'
      const source = verb + ' ' + join(part[d], tail)
      return task(
        who + ' ' + (vowel(v) ? 'n’' : 'ne ') + v + ' pas [' + a + ']' + (a === 'de' ? ' ' : '') + tail,
        [a === 'de' ? 'd’' : 'de', 'des'],
        source,
        'Dites le contraire avec ne … pas.',
        '« ' + source + ' » Comment refuser ce produit sans changer le sujet ?',
      )
    },
  ),
  series(
    'boissons',
    'Avec du lait devient sans lait. Retirez l’article devant le nom.',
    'Commandez une boisson sans cet ingrédient.',
    drinks,
    (s, i) => {
      const [drink, extra] = s.split('*')
      const start = verbs[i % 10] + ' ' + drink
      const bare = extra.replace(/^(du |des |un |une |de la |de l’)/, '')
      return task(
        start + ' [sans ' + bare + '].',
        ['sans ' + (vowel(bare) ? 'd’' : 'de ') + bare, 'sans ' + extra],
        start + ' avec ' + extra + '.',
        'Remplacez avec par sans.',
        'Commande • ' + drink + '. Comment refuser ' + extra + ' ?',
        'Sans',
      )
    },
  ),
  series(
    'marche',
    'Dites un kilo de tomates ou un kilo d’oranges.',
    'Reliez la quantité au produit dans une phrase.',
    groceries,
    (s, i) => amount(s, i, false),
  ),
  series(
    'recette',
    'Après la quantité, mettez de. Devant une voyelle, écrivez d’.',
    'Indiquez la quantité pour la recette.',
    groceries,
    (s, i) => amount(s, i, true),
  ),
  series(
    'a1-l12',
    'Dites au chocolat, à la crème et aux fruits.',
    'Précisez le goût de la pâtisserie.',
    treats,
    (s, i) => {
      const [cake, flavor, use] = s.split('*')
      const a = place.find((w) => flavor.startsWith(w + ' '))!
      const start = verbs[i % 10] + ' des ' + cake + 's '
      return task(
        start + '[' + a + ']' + flavor.slice(a.length) + ' ' + use + '.',
        place.slice(0, 3).filter((w) => w !== a),
        start + '• ' + flavor.slice(a.length + 1) + ' ' + use + '.',
        'Reliez le produit et son goût.',
        start + '• ' + flavor.slice(a.length + 1) + ' ' + use + '. Comment préciser le goût ?',
      )
    },
  ),
  series(
    'viennoiseries',
    'Je prends deux pains. J’en prends deux. Gardez la quantité.',
    'Utilisez en et gardez la quantité.',
    treats,
    (s, i) => {
      const [cake, flavor, use] = s.split('*')
      const [who, v] = [
        'Je garde',
        'Tu prends',
        'On achète',
        'Nous réservons',
        'Elle vend',
        'Vous goûtez',
        'Il reste',
        'Elles commandent',
        'Je prépare',
      ][i % 9].split(' ')
      const start = who === 'Je' ? 'J’' : who + ' '
      const n = ['deux', 'trois', 'quatre', 'cinq'][i % 4]
      const item = cake + 's ' + flavor
      const source = who + ' ' + v + ' ' + n + ' ' + item + ' ' + use + '.'
      return task(
        start + '[en ' + v + ' ' + n + '] ' + use + '.',
        ['en ' + n + ' ' + v, 'les ' + v + ' ' + n],
        source,
        'Remplacez « ' + item + ' » par en.',
        '« ' + source + ' » Comment éviter de répéter le nom du produit ?',
        cap(v) + ' • ' + n + ' • en',
      )
    },
  ),
  series(
    'patisseries',
    'Je préfère, nous préférons, ils préfèrent. Regardez la personne et l’accent.',
    'Expliquez votre choix à la pâtisserie.',
    treats,
    (s, i) => {
      const [cake, flavor, use] = s.split('*')
      return conjugate(
        'préfère préfères préfère préférons préférez préfèrent',
        'préférer',
        'les ' + cake + 's ' + flavor + ' ' + use,
        i,
      )
    },
  ),
]
