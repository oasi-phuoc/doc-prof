import {makeBank,type ExerciseCase} from '../model'

type Personne='Je'|'Tu'|'Il'|'Elle'|'Nous'|'Vous'|'Ils'|'Elles'
type Patissier=[sujet:Personne,choix:string,raison:string]
const vitrine:Patissier[]=[
  ['Je','la tarte aux fraises','les fraises sont de saison'],
  ['Tu','les macarons','ils sont faciles à offrir'],
  ['Elle','un flan nature','elle aime les desserts simples'],
  ['Nous','le gâteau au citron','nos invités adorent le citron'],
  ['Vous','une tartelette aux pommes','la grande tarte est trop chère'],
  ['Ils','les gaufres chaudes','il fait froid dehors'],
  ['Je','le millefeuille','sa crème est légère'],
  ['Elles','la mousse au chocolat','elle fond dans la bouche'],
  ['Il','la tarte aux abricots','les fruits viennent du Valais'],
  ['Tu','un éclair au café','tu veux goûter une nouvelle saveur'],
  ['Nous','ces petits choux','ils sont jolis sur le buffet'],
  ['Je','les meringues','je cherche un dessert sans farine'],
  ['Vous','le gâteau aux carottes','vous voulez une spécialité suisse'],
  ['Elle','la crêpe au sucre','elle ne veut pas de chocolat'],
  ['Ils','une part de forêt-noire','ils aiment les cerises'],
  ['Tu','les madeleines au miel','elles vont bien avec le thé'],
  ['Je','la tarte à la rhubarbe','ma grand-mère la prépare chaque printemps'],
  ['Nous','le roulé à la confiture','il se coupe facilement'],
  ['Il','une tarte fine','il aime la pâte très mince'],
  ['Elles','les petits fours','elles veulent partager plusieurs desserts'],
  ['Vous','la glace à la vanille','vous avez chaud'],
  ['Je','le fondant au chocolat','son cœur est encore chaud'],
  ['Tu','la gaufre sans crème','tu veux une gaufre plus légère'],
  ['Elle','la tartelette aux poires','le chocolat lui donne soif'],
  ['Nous','les biscuits au beurre','ils se gardent longtemps'],
  ['Ils','le gâteau aux noix','leur voisin cultive des noix'],
  ['Vous','un chou à la crème','il coûte deux francs'],
  ['Il','la galette des rois','il espère trouver la fève'],
  ['Je','une petite part de cheesecake','je n’ai plus très faim'],
  ['Tu','les sablés au citron','ils sont moins sucrés'],
  ['Elles','la tarte aux myrtilles','les baies sont fraîches'],
  ['Nous','un assortiment de macarons','chacun peut choisir un parfum'],
  ['Vous','le gâteau rond','il entre dans la boîte'],
  ['Je','une part de clafoutis','il y a beaucoup de fruits'],
  ['Ils','la crème brûlée','ils aiment le caramel'],
  ['Elle','les tartelettes au chocolat noir','le chocolat blanc est trop doux'],
  ['Tu','un morceau de cake','tu pars en randonnée'],
  ['Nous','la tourte de Zoug','nous visitons la ville'],
  ['Il','les petits biscuits aux épices','ils lui rappellent Noël'],
  ['Je','la tarte au vin cuit','je découvre la cuisine vaudoise'],
  ['Elles','les crêpes aux bananes','elles ont envie de fruits'],
  ['Vous','une tranche de gâteau aux amandes','vous adorez les amandes'],
  ['Nous','le sorbet à la framboise','le repas est copieux'],
  ['Tu','les gaufres de la foire','elles sont encore tièdes'],
  ['Je','un éclair à la pistache','sa couleur verte me plaît'],
  ['Il','le flan au caramel','sa sœur prépare toujours ce dessert'],
  ['Elles','les chaussons aux pruneaux','elles connaissent la pâtissière'],
  ['Vous','les gâteaux individuels','vous partez dans dix minutes'],
  ['Nous','une tarte sans noix','un collègue est allergique aux noix'],
  ['Ils','les beignets','le carnaval commence demain'],
]
const formes:Record<Personne,string>={
  Je:'préfère',Tu:'préfères',Il:'préfère',Elle:'préfère',Nous:'préférons',Vous:'préférez',Ils:'préfèrent',Elles:'préfèrent',
}
function choisir([sujet,choix,raison]:Patissier):ExerciseCase {
  const correct=formes[sujet]
  const autres=[...new Set(Object.values(formes))].filter(m=>m!==correct)
  const accent=sujet==='Vous'||sujet==='Nous'?'é':'è'
  const source=sujet+' • préférer • '+choix+'.'
  return ['« '+raison[0].toUpperCase()+raison.slice(1)+'. » Choix • '+choix+'. Que dire avec « '+sujet+' » ?',
    sujet+' ['+correct+'] '+choix+'.',autres[0],autres[1],source,'Conjuguez préférer au présent.',raison[0].toUpperCase()+raison.slice(1)+'.',
    'Avec « '+sujet+' », écrivez « '+correct+' ». Le deuxième accent est « '+accent+' ».']
}
export const patisseries=makeBank('patisseries',
  'Je préfère une tarte. Nous préférons des biscuits. Ils préfèrent le chocolat.',
  'Exprimez ce choix au présent avec préférer.',vitrine.map(choisir),2)
