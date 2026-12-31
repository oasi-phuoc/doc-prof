import {makeBank, type ExerciseCase} from '../model'

// Chaque réplique est la proposition du personnel, du cuisinier ou d’un convive.
// Le client corrige un choix précis sur la commande. Le plat reste dans la phrase.
type Plat = [question:string, sujet:string, verbe:string, produit:string, lieu:string]
const restaurant:Plat[]=[
  ['Pour les sandwichs, vous prenez du jambon ?','Je','prends','du jambon','dans mon sandwich'],
  ['On ajoute des lardons sur la salade ?','On','ajoute','des lardons','sur la salade'],
  ['Les enfants mangent de la viande à midi ?','Les enfants','mangent','de la viande','à midi'],
  ['Pour votre groupe, vous commandez des escalopes ?','Nous','commandons','des escalopes','pour notre groupe'],
  ['Et Madame, elle veut du poulet au curry ?','Elle','veut','du poulet','au curry'],
  ['Tu choisis de l’agneau pour ton couscous ?','Tu','choisis','de l’agneau','pour ton couscous'],
  ['Paul commande des saucisses avec ses frites ?','Paul','commande','des saucisses','avec ses frites'],
  ['Vous mettez de la crème dans cette soupe ?','Nous','mettons','de la crème','dans cette soupe'],
  ['Est-ce que j’apporte du thon pour les tartines ?','Vous','apportez','du thon','pour les tartines'],
  ['Tes amis demandent des œufs avec leurs épinards ?','Mes amis','demandent','des œufs','avec leurs épinards'],
  ['Votre assiette de pâtes, vous la voulez avec du bacon ?','Je','veux','du bacon','avec mes pâtes'],
  ['À la place des légumes, elle prend des ailes de poulet ?','Elle','prend','des ailes de poulet','à la place des légumes'],
  ['Vous servez de la dinde au repas de Noël ?','Nous','servons','de la dinde','au repas de Noël'],
  ['Il y a du bœuf dans la sauce ?','La sauce','contient','du bœuf','haché'],
  ['Sur la pizza des voisins, je mets des anchois ?','Vous','mettez','des anchois','sur leur pizza'],
  ['Pour les tacos, tu achètes du porc ?','Tu','achètes','du porc','pour les tacos'],
  ['On garde le salami dans le menu enfant ?','On','garde','du salami','dans le menu enfant'],
  ['Vous mangez du poisson le vendredi ?','Je','mange','du poisson','le vendredi'],
  ['Tes collègues veulent de la truite en entrée ?','Ils','veulent','de la truite','en entrée'],
  ['Vous avez encore de l’huile d’olive ?','Nous','avons','de l’huile d’olive','au menu'],
  ['On met du fromage de chèvre dans la quiche ?','On','met','du fromage de chèvre','dans la quiche'],
  ['Pour préparer les galettes, tu utilises des œufs ?','Tu','utilises','des œufs','pour les galettes'],
  ['Pardon, j’ajoute du chorizo sur votre tarte ?','Vous','ajoutez','du chorizo','sur ma tarte'],
  ['La garniture contient du crabe en morceaux ?','La garniture','contient','du crabe','en morceaux'],
  ['Il demande de la mayonnaise avec ses légumes ?','Il','demande','de la mayonnaise','avec ses légumes'],
  ['Tu commandes des crevettes en entrée ?','Je','commande','des crevettes','en entrée'],
  ['Vos hôtes mangent des raviolis à la viande ce soir ?','Nos hôtes','mangent','des raviolis à la viande','ce soir'],
  ['Vous préparez du rôti pour le buffet ?','Nous','préparons','du rôti','pour le buffet'],
  ['Pour moi, tu fais des omelettes au jambon ?','Tu','fais','des omelettes au jambon','pour moi'],
  ['Elle prend des nuggets avec son menu ?','Elle','prend','des nuggets','avec son menu'],
  ['Est-ce que je vous sers du canard avec le riz ?','Vous','servez','du canard','avec le riz'],
  ['On propose de la charcuterie à la fête du club ?','On','propose','de la charcuterie','à la fête du club'],
  ['Tu manges des brochettes de viande au barbecue ?','Je','mange','des brochettes de viande','au barbecue'],
  ['Vous achetez du saumon pour les toasts ?','Nous','achetons','du saumon','pour les toasts'],
  ['Ton neveu veut du bouillon de poulet dans son bol ?','Mon neveu','veut','du bouillon de poulet','dans son bol'],
  ['Vous prenez des huîtres avec le citron ?','Je','prends','des huîtres','avec le citron'],
  ['Les cuisiniers ajoutent du beurre à la purée ?','Les cuisiniers','ajoutent','du beurre','à la purée'],
  ['On commande de la fondue à la viande pour deux ?','On','commande','de la fondue à la viande','pour deux'],
  ['Des olives dans son plat, ça lui va ?','Il','veut','des olives','dans son plat'],
  ['Tu prépares des steaks de bœuf au chalet ?','Tu','prépares','des steaks de bœuf','au chalet'],
  ['Vous mangez des moules à la cantine ?','Nous','mangeons','des moules','à la cantine'],
  ['Je sers de la saucisse avec les lentilles ?','Vous','servez','de la saucisse','avec les lentilles'],
  ['On ajoute des oignons au plat végétarien ?','On','ajoute','des oignons','au plat végétarien'],
  ['Vous acceptez de la gélatine dans le dessert ?','Je','veux','de la gélatine','dans mon dessert'],
  ['Les deux clientes demandent des abats au serveur ?','Elles','demandent','des abats','au serveur'],
  ['Votre fille prend du lait dans ses céréales ?','Ma fille','prend','du lait','dans ses céréales'],
  ['Vous prévoyez des entrées au foie gras pour dimanche ?','Nous','prévoyons','des entrées au foie gras','pour dimanche'],
  ['Tu mets des épices dans la farce aux légumes ?','Tu','mets','des épices','dans la farce aux légumes'],
  ['Vous choisissez du lapin comme plat du jour ?','Je','choisis','du lapin','comme plat du jour'],
  ['On garde les œufs de poisson pour les petits fours ?','On','garde','des œufs de poisson','pour les petits fours'],
]
function refuser([question,sujet,verbe,produit,lieu]:Plat):ExerciseCase {
  const nom=produit.replace(/^(?:du |de la |des |de l’)/,'')
  const elision=/^[aàeéiouœ]|^h(uile|uître)/.test(nom)
  const debut=/^[aeiou]/.test(verbe)?'n’':'ne '
  const groupe=debut+verbe+' pas '
  const refus=(elision?'d’':'de ')+nom
  const source=sujet+' '+verbe+' '+produit+' '+lieu+'.'
  return ['« '+question+' » Commande à corriger • '+source+' Comment dire le contraire avec ne … pas ?',
    sujet+' ['+groupe+refus+'] '+lieu+'.',groupe+produit,debut+verbe+' '+refus+' pas',
    source,'Refusez le produit avec ne … pas. Gardez le même sujet.',verbe+' • '+produit,
    'Encadrez « '+verbe+' » avec '+debut.trim()+' … pas. '+(elision?'Devant « '+nom+' », de devient d’.':'Remplacez l’article par de.')]
}
export const carte=makeBank('a1-l11',
  'Je mange du jambon. Je ne mange pas de jambon. Nous ne prenons pas d’œufs.',
  'Rectifiez la commande avec ne … pas.',restaurant.map(refuser),2)
