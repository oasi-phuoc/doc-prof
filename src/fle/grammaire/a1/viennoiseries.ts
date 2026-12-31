import {makeBank,type ExerciseCase} from '../model'

// Une commande entendue, un verbe à reprendre et une quantité à conserver.
// Le vendeur peut ainsi vérifier ce qui a été réservé, préparé ou livré.
type Commande=[sujet:string,verbe:string,nombre:string,produit:string,repere:string]
const carnet:Commande[]=[
  ['Je','prends','deux','croissants','pour le train'],
  ['Nous','commandons','six','pains au chocolat','pour le bureau'],
  ['Tu','achètes','une','brioche','à la gare'],
  ['Le boulanger','prépare','dix','tresses','chaque vendredi'],
  ['On','garde','trois','chaussons aux pommes','pour la maîtresse'],
  ['Les clients','veulent','quatre','pains aux raisins','dans le sac'],
  ['Vous','réservez','huit','croissants au beurre','pour demain'],
  ['Il','reste','un','escargot aux raisins','sur la grille'],
  ['Je','vends','douze','pains au lait','avant midi'],
  ['Ma voisine','offre','deux','brioches','aux enfants'],
  ['Tu','commandes','cinq','croissants aux amandes','pour ton anniversaire'],
  ['La boulangerie','livre','vingt','petits pains','à la crèche'],
  ['Nous','partageons','une','tresse','après le cours'],
  ['Elles','emballent','neuf','pains au chocolat','ensemble'],
  ['Le patron','apporte','sept','croissants','au travail'],
  ['Je','réserve','trois','brioches au sucre','pour samedi'],
  ['Vous','coupez','deux','chaussons aux abricots','en quatre'],
  ['Mon frère','mange','un','pain aux raisins','à la pause'],
  ['On','vend','quinze','tresses au beurre','chaque dimanche'],
  ['Les touristes','emportent','six','croissants','en montagne'],
  ['Tu','reçois','un','petit pain au lait','avec le café'],
  ['Elle','dépose','quatre','brioches rondes','dans le panier'],
  ['Nous','cherchons','dix','pains au lait','pour le goûter'],
  ['La vendeuse','compte','onze','pains au chocolat','dans la boîte'],
  ['Je','voudrais','une','brioche aux raisins','sans sucre dessus'],
  ['Mes amis','achètent','cinq','chaussons aux poires','au marché'],
  ['Il','manque','deux','croissants','dans la commande'],
  ['Vous','livrez','trente','mini-brioches','au collège'],
  ['On','met','huit','roulés à la cannelle','sur la plaque'],
  ['Tu','paies','trois','pains au chocolat','par carte'],
  ['La cliente','choisit','une','tresse du jour','pour sa famille'],
  ['Je','garde','un','croissant','pour mon fils'],
  ['Les apprentis','rangent','seize','brioches','dans la vitrine'],
  ['Le livreur','transporte','douze','sachets de croissants','à vélo'],
  ['Nous','demandons','deux','pains aux raisins','avec une serviette'],
  ['Ma sœur','prépare','cinq','escargots à la vanille','pour ses amis'],
  ['Vous','donnez','quatre','petits pains','à la voisine'],
  ['On','réserve','vingt','croissants','pour le brunch'],
  ['Elle','pose','une','brioche au miel','sur mon plateau'],
  ['Ils','prennent','trois','pains au lait','en sortant'],
  ['Tu','rapportes','deux','croissants','de la boulangerie'],
  ['Le stagiaire','sort','dix','chaussons aux pommes','du four'],
  ['Je','congèle','six','brioches','pour la semaine'],
  ['Nous','payons','sept','croissants','avec le bon'],
  ['Un couple','achète','une','tresse','au kiosque'],
  ['Vous','proposez','trois','pains aux noix','en remplacement'],
  ['Les serveurs','distribuent','dix-huit','croissants','pendant la réunion'],
  ['On','ajoute','un','pain au chocolat','à la livraison'],
  ['Je','range','quatre','brioches','dans mon sac'],
  ['Il','reste','cinq','petits pains au lait','après la fête'],
]
function reprendre([sujet,verbe,nombre,produit,repere]:Commande):ExerciseCase {
  const debut=sujet==='Je'?'J’':sujet+' '
  const source=sujet+' '+verbe+' '+nombre+' '+produit+' '+repere+'.'
  const reponse='en '+verbe+' '+nombre
  return ['« '+source+' » Comment vérifier la quantité sans répéter « '+produit+' » ?',
    debut+'['+reponse+'] '+repere+'.','en '+nombre+' '+verbe,verbe+' en '+nombre,source,
    'Remplacez « '+produit+' » par en. Gardez la quantité.',verbe+' • '+nombre+' • en',
    'En remplace « '+produit+' » avant le verbe. Gardez « '+nombre+' » après « '+verbe+' ».']
}
export const viennoiseries=makeBank('viennoiseries',
  'Je veux deux croissants. J’en veux deux. Elle réserve une brioche. Elle en réserve une.',
  'Confirmez le nombre de viennoiseries avec le pronom en.',carnet.map(reprendre),2)
