import banks from '../dossier/banques.json'

const drawing=(name:string)=>'/lib/images/grammaire/fle/temps/'+name+'.webp'
const days=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche']
const names=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']
const ordinals=['premier','deuxième','troisième','quatrième','cinquième','sixième','septième','huitième','neuvième','dixième','onzième','douzième']
const recorded=(c:{word:string,image:string})=>({...c,audio:''})
export const months=names.map((word,i)=>({
  word,literal:true,image:drawing('mois-'+(i+1)),
  audio:'/lib/audio/vocabulaire/'+(word==='mai'?'logement/':'journee/')+word.normalize('NFD').replace(/\p{M}/gu,'')+'.mp3',
  definition:'Le '+ordinals[i]+' mois de l’année.',
  example:'Après '+names[(i+11)%12]+', c’est ~.',
}))
const week=[
  // Les codes du lexique imprimé restent stables malgré le nouvel ordre.
  ...['A','F','E','B','C','D'].map(code=>recorded(banks.dateInvitation.find(card=>card.code===code)!)),
  ...days.map((word,i)=>({word,literal:true,image:drawing('jour-'+(i+1)),audio:'',
    definition:'Le '+ordinals[i]+' jour de la semaine.',example:'Après '+days[(i+6)%7]+', c’est ~.'})),
  ...[
    ['aujourd’hui','aujourdhui','Le jour où je parle.','Nous sommes jeudi 13. C’est ~.'],
    ['demain','demain','Le jour qui vient après aujourd’hui.','Nous sommes jeudi. Je viens ~, vendredi.'],
    ['hier','hier','Le jour qui vient avant aujourd’hui.','Nous sommes jeudi. Le cours a eu lieu ~, mercredi.'],
  ].map(([word,id,definition,example])=>({word,literal:true,optional:true,image:drawing(id),definition,example,audio:''})),
]
const seasons=[
  ...banks.saisons.slice(0,8).map(recorded),
  {word:'le carnaval',image:'/lib/images/tcf/catalogue/quotidien/fetes/masque-de-carnaval.webp',
    definition:'En hiver, on se déguise et on défile dans la rue.',example:'À Bâle, je regarde ~.'},
  {word:'la fête nationale suisse',image:drawing('fete'),
    definition:'Le 1er août, on fête la Suisse.',example:'En été, nous célébrons ~.'},
  {word:'Halloween',literal:true,image:'/lib/images/vocabulaire/loisirs/fantôme.webp',
    definition:'Le 31 octobre, des enfants se déguisent et demandent des bonbons.',example:'On fête ~ le 31 octobre.'},
  {word:'la Saint-Valentin',literal:true,image:'/lib/images/grammaire/fle/vocabulaire/amour.webp',
    definition:'La fête des amoureux a lieu le 14 février.',example:'Pour ~, je prépare un dîner à deux.'},
  {word:'la Toussaint',literal:true,optional:true,image:'/lib/images/vocabulaire/ville/cimetière.webp',
    definition:'Le 1er novembre, beaucoup de familles vont fleurir les tombes.',example:'Pour ~, nous apportons des fleurs.'},
  {word:'la Pentecôte',literal:true,optional:true,image:'/lib/images/vocabulaire/oiseaux/colombe.webp',
    definition:'Une fête chrétienne de mai ou juin, sept semaines après Pâques.',example:'Nous partons pour le week-end de ~.'},
].map(c=>({...c,audio:''}))
const clocks=[
  ['le cadran','cadran','Regardez les nombres de 1 à 12.','Les aiguilles tournent sur ~.'],
  ['la petite aiguille','heures','Elle indique les heures. Entre 4 et 5, il est encore 4 heures.','Pour lire les heures, regardez ~.'],
  ['la grande aiguille','minutes','Elle indique les minutes. Comptez de 5 en 5 à partir de 12.','Pour lire les minutes, regardez ~.'],
  ['l’heure','pile','Une heure dure 60 minutes. Ici, la grande aiguille est sur le 12 et la petite sur le 4. Il est quatre heures.','Je demande ~ à mon voisin.'],
  ['un quart d’heure','quart','Un quart de tour dure 15 minutes.','J’attends 15 minutes, soit ~.'],
  ['une demi-heure','demie','Un demi-tour dure 30 minutes.','Le cours dure 30 minutes, soit ~.'],
  ['trois quarts d’heure','trois-quarts','Trois quarts de tour durent 45 minutes.','Le trajet dure 45 minutes, soit ~.'],
  ['et quart','et-quart','Sur le 3, il est quatre heures et quart (4 h 15).','À 4 h 15, il est quatre heures ~.'],
  ['et demie','et-demie','Sur le 6, il est quatre heures et demie (4 h 30).','À 4 h 30, il est quatre heures ~.'],
  ['moins le quart','moins-quart','Sur le 9, il est cinq heures moins le quart (4 h 45).','À 4 h 45, il est cinq heures ~.'],
  ['midi','midi','Les deux aiguilles sont sur le 12. Il est 12 h, au milieu de la journée.','Je mange à ~.'],
  ['minuit','minuit','Les deux aiguilles sont sur le 12. Il est 0 h, au milieu de la nuit.','Un nouveau jour commence à ~.'],
].map(([word,id,definition,example])=>({word,literal:true,image:drawing(id),definition,example,audio:''}))

export const timeThemes={
  dateInvitation:{title:'Le calendrier',cards:week},
  mois:{title:'Les mois',cards:months},
  saisons:{title:'Les quatre saisons',cards:seasons},
  heureInvitation:{title:'Lire l’heure sur un cadran',cards:clocks},
}
