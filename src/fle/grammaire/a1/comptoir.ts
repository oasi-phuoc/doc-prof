import {makeBank, type ExerciseCase} from '../model'

// La commande précise ce qui change. Il faut pouvoir aussi rétablir
// le bon article devant le supplément, y compris devant une voyelle.
type Boisson=[situation:string,commande:string,ingredient:string]
const comptoir:Boisson[]=[
  ['Le client ne met jamais de sucre.','Il prend un café','-du sucre'],
  ['Tu trouves le thé trop fort. Ajoute du lait.','Tu veux ton thé','+du lait'],
  ['Vous gardez la limonade à température ambiante.','Nous préférons une limonade','-des glaçons'],
  ['Pour le goûter, la petite veut de la crème.','Elle demande un chocolat chaud','+de la crème'],
  ['Le jus a trop de morceaux.','Je choisis un jus d’orange','-de la pulpe'],
  ['Sur la terrasse, on réclame de la fraîcheur.','On sert une carafe d’eau','+des glaçons'],
  ['Un ami ne boit pas d’alcool.','Son cocktail est','-de l’alcool'],
  ['Pour adoucir la tisane, je demande du miel.','Je voudrais une tisane','+du miel'],
  ['La cliente apporte sa propre paille à la piscine.','Elle commande un sirop','-une paille'],
  ['Tu prends les verres pour le pique-nique.','Tu apportes une bouteille de thé froid','+des verres'],
  ['Plus de rondelles de citron au bar.','Le serveur apporte une eau gazeuse','-du citron'],
  ['Vous aimez la mousse sur le café au lait.','Nous préparons un café au lait','+de la mousse'],
  ['Tu ne digères pas le lait de vache.','Tu bois ton café du matin','-du lait'],
  ['L’enfant veut des fraises dans son lait.','Il choisit un milk-shake','+des fraises'],
  ['Ces clients demandent une version plus légère.','Ils prennent du chocolat blanc','-de la chantilly'],
  ['On presse une orange pour le mélange.','On prépare un jus de carotte','+de l’orange'],
  ['Je ne veux rien à manger après le repas.','Je prends mon espresso','-un biscuit'],
  ['Deux personnes demandent du citron vert.','Elles préfèrent leur eau plate','+du citron vert'],
  ['Votre voisin évite la caféine le soir.','Il boit une boisson chaude','-de la caféine'],
  ['Vous emportez le gobelet dans le bus.','Vous demandez un café long','+un couvercle'],
  ['Le jus de pomme vient de la ferme, sans ajout d’eau.','On vend ce jus de pomme','-de l’eau'],
  ['Je veux essayer la nouvelle recette à la menthe.','Je goûte une citronnade','+de la menthe'],
  ['La bouteille est déjà ouverte. Les bulles ont disparu.','Le jus de raisin est','-des bulles'],
  ['Avant la randonnée, tu remplis la gourde de sirop.','Tu prends de l’eau','+du sirop'],
  ['Certains clients ne veulent pas de sel.','Le bar propose du jus de tomate','-du sel'],
  ['Le barman décore le verre de fruits rouges.','Il sert la limonade maison','+des framboises'],
  ['Vous fixez le prix du café seul.','Nous proposons le café','-un croissant'],
  ['On veut une note de vanille dans la boisson.','La cuisinière chauffe du lait','+de la vanille'],
  ['Le poivre pique trop pour les enfants.','Les enfants boivent le jus de légumes','-du poivre'],
  ['On mélange deux jus pour le brunch.','Nous préparons du jus de poire','+du jus de pomme'],
  ['Tu veux un vrai jus de fruits, sans rien ajouter.','Tu choisis un nectar de pêche','-du sucre ajouté'],
  ['Après le ski, la cliente aime les épices.','Elle boit une infusion','+des épices'],
  ['Je n’aime pas la couche blanche sur mon lait.','Je préfère mon lait chaud','-de la mousse'],
  ['La nouvelle recette du bar contient du yaourt.','Ils préparent un smoothie','+du yaourt'],
  ['Nous avons notre propre tasse au bureau.','Nous achetons nos boissons','-un gobelet jetable'],
  ['On demande un peu de fraîcheur au buffet.','Le traiteur propose du thé vert','+des feuilles de menthe'],
  ['Il ne reste plus de petits verres.','Le serveur dépose la carafe','-des verres'],
  ['Les invités veulent chacun une tranche de gâteau.','Ils commandent leur thé','+une part de gâteau'],
  ['Les clients refusent les épices dans le thé.','Vous servez du thé noir','-des épices'],
  ['Pour le dessert, on ajoute une boule de glace.','On apporte un café glacé','+de la glace'],
  ['Je ne mélange pas les fruits et le lait.','Ma boisson à la banane est','-du lait'],
  ['La recette de Noël demande de la cannelle.','Nous faisons un jus de pomme chaud','+de la cannelle'],
  ['Le café doit rester nature.','Il veut son cappuccino','-du cacao'],
  ['Votre amie demande un supplément de gingembre.','Elle essaie un jus de citron','+du gingembre'],
  ['Tu retires les morceaux de fruits du thé.','Tu veux du thé aux fruits','-des morceaux'],
  ['Le patron offre des biscuits à ses clients.','Il offre le café filtre','+des biscuits'],
  ['Mes collègues apportent leurs propres cuillères.','Ils prennent du café soluble','-une cuillère'],
  ['Vous aimez les boissons pétillantes.','Vous buvez votre jus de pêche','+de l’eau gazeuse'],
  ['Il faut préparer une boisson pour une personne allergique aux amandes.','Nous choisissons une boisson végétale','-des amandes'],
  ['Le client aimerait goûter un chocolat aux noisettes.','Je sers du cacao','+des noisettes'],
]
function modifier([situation,commande,ingredient]:Boisson):ExerciseCase {
  const ajoute=ingredient[0]==='+'
  const article=ingredient.slice(1)
  const nom=article.replace(/^(?:du |des |une? |de la |de l’)/,'')
  const avec='avec '+article
  const sans='sans '+nom
  const demande=(ajoute?'Ajouter':'Retirer')+' • '+nom
  const source=commande+' '+(ajoute?sans:avec)+'.'
  const consigne=ajoute?'Employez avec et remettez le bon article.':'Employez sans et retirez l’article.'
  const cue=situation+' '+demande+'. Comment modifier « '+source+' » ?'
  return [cue,commande+' ['+(ajoute?avec:sans)+'].',
    ajoute?'avec '+nom:'sans '+article,
    ajoute?sans:avec,source,consigne,demande,
    ajoute?'Avec introduit le supplément. Gardez « '+article+' ».':'Après sans, écrivez « '+nom+' » sans article.']
}
export const boissons=makeBank('boissons',
  'Avec du sucre devient sans sucre. Sans glaçons devient avec des glaçons.',
  'Ajoutez ou retirez le supplément dans la commande.',comptoir.map(modifier),2)
