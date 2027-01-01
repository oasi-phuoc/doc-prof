import {lecon,liste,modele,distincts} from '../cahier/modele'
const gateaux=['la tarte','la tartelette','la gaufre','le macaron','le flan','le gâteau d’anniversaire','la crêpe',
  'la meringue','le mille-feuille','le tiramisu','la glace','le cookie','le nougat']
export const dessert=(mot:string)=>mot.replace(/^le /,'un ').replace(/^la /,'une ')
const votes=gateaux.flatMap((mot,i)=>[1,2,4,6].map(n=>[mot,gateaux[(i+n)%gateaux.length]]))
const paroles:Record<string,string>={
  Je:'préfère',Tu:'préfères',Il:'préfère',Elle:'préfère',Nous:'préférons',Vous:'préférez',Ils:'préfèrent',Elles:'préfèrent',
}
export const preferer=(s:string)=>paroles[s]
const pronoms=Object.keys(paroles)
const conversations=gateaux.flatMap((d,i)=>[
  [d,'Je','Vous','Elles'],[d,'Tu','Il','Nous'],[d,'Elle','Nous','Ils'],
  [d,i%2?'Vous':'Nous',i%2?'Elles':'Tu',i%2?'Tu':'Je'],
])
const sujet=(nom:string)=>liste(nom,pronoms)
const choix=(nom:string)=>liste(nom,gateaux)
export const patisserieA1={
  patisseries:lecon('patisseries',0,{
    id:'patisseries-preferer',title:'Dire ce qu’on préfère',
    scene:['Je [préfère] le flan.','Et vous, vous [préférez] la tarte ?'],
    rule:'« Préférer » indique ce que je choisis parmi plusieurs possibilités. Un achat pour une autre personne ne montre pas forcément ma préférence.',
    head:['Une personne','Plusieurs personnes'],
    rows:[['Je [préfère] la tarte.','Nous [préférons] la tarte.'],['Tu [préfères] le flan.','Vous [préférez] le flan.'],['Elle [préfère] la glace.','Elles [préfèrent] la glace.']],
    change:'Quand deux personnes sont d’accord',why:'Je réponds pour le groupe avec « nous ». Pour rapporter le choix des autres, je peux dire « ils » ou « elles ».',
    pairs:[['Lina et Léa aiment mieux la glace.','Elles [préfèrent] la glace.'],['Tom et moi aimons mieux le flan.','Nous [préférons] le flan.']],
    remember:'Je regarde les accents. Je préfère, elles préfèrent, nous préférons, vous préférez.',
  },{
    551:modele('Lire un vote','Entourez la préférence de Lina.',3,
      'Relevez le dessert du bulletin de vote. Le ticket indique un achat pour une autre personne.',
      [choix('Vote'),choix('Achat pour son frère')],votes,distincts),
    552:modele('Faire parler les clients','Conjuguez « préférer » au présent dans chaque bulle.',2,
      'Vérifiez les accents et les terminaisons. Après « nous », écrivez « préférons ». Après « vous », écrivez « préférez ».',
      [choix('Dessert'),sujet('Bulle 1'),sujet('Bulle 2'),sujet('Bulle 3')],conversations,
      ([,a,b,c])=>new Set([a,b,c]).size===3?undefined:'Choisissez trois sujets différents.'),
    553:modele('Réunir deux votes','Répondez ensemble avec « nous » et le verbe « préférer ».',3,
      'Les deux personnes sont du même avis. Gardez le dessert et écrivez « nous préférons ».',
      [choix('Dessert choisi')],gateaux.map(m=>[m])),
    554:modele('Proposer un dessert','Rapportez le vote de Lina et Léa avec « elles ». Proposez ensuite un dessert au groupe.',2,
      'Réponse possible. La première phrase rapporte le choix des deux personnes. Acceptez toute proposition cohérente de dessert.',
      [choix('Vote de Lina et Léa'),choix('Vote de Nora')],votes.map(([a,b])=>[b,a]),distincts),
  }),
}
