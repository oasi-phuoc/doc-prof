// L’ordre des quatre formes est commun à la théorie, aux exercices et à la correction.
export const persons=['Je','Tu','Il / Elle','Nous','Vous','Ils / Elles']
export const pronouns=[
  ['le mien','la mienne','les miens','les miennes'],
  ['le tien','la tienne','les tiens','les tiennes'],
  ['le sien','la sienne','les siens','les siennes'],
  ['le nôtre','la nôtre','les nôtres','les nôtres'],
  ['le vôtre','la vôtre','les vôtres','les vôtres'],
  ['le leur','la leur','les leurs','les leurs'],
]
export const owners=['moi','toi','lui','nous','vous','eux']
export const agreement=['masculin singulier','féminin singulier','masculin pluriel','féminin pluriel']

export const pronounModes={
  phrases:['Compléter les phrases','Complétez chaque phrase avec le bon pronom possessif.',8],
  choix:['Choisir le bon pronom','Entourez le bon pronom possessif.',6],
  indice:['Compléter avec un indice','Lisez l’indice entre crochets et complétez avec un pronom possessif.',8],
  images:['Observer les images et compléter','Observez chaque image. Lisez le pronom personnel et complétez la phrase.',6],
  relier:['Relier les éléments','Reliez chaque personne au pronom possessif qui correspond.',6],
  classer:['Classer les mots','Classez les mots selon le pronom qui peut les remplacer.',9],
  pluriel:['Mettre au pluriel','Mettez les pronoms possessifs au pluriel.',6],
  singulier:['Mettre au singulier','Mettez les pronoms possessifs au singulier. Le nom indique le genre.',6],
  personne:['Changer la personne','Réécrivez chaque phrase avec le pronom possessif de la personne indiquée.',5],
  remplacer:['Remplacer le groupe de mots','Remplacez le groupe souligné par un pronom possessif.',6],
  proprietaire:['Identifier le propriétaire','Observez les personnes et les objets. Complétez avec un pronom possessif.',6],
  erreurs:['Corriger les erreurs','Corrigez le pronom possessif et réécrivez la phrase.',6],
  voyelles:['Retrouver le genre du nom','Lisez le nom et la personne entre parenthèses. Complétez avec le pronom possessif qui convient.',8],
  texte:['Compléter un texte','Complétez le texte avec les pronoms possessifs qui conviennent.',1],
  tableau:['Compléter un tableau grammatical','Complétez chaque ligne avec les pronoms possessifs qui manquent.',6],
  intrus:['Barrer l’intrus','Barrez le pronom qui ne correspond pas à la personne indiquée.',6],
  accord:['Identifier le genre et le nombre','Cochez le genre et le nombre du nom. Écrivez le pronom possessif correspondant à « je ».',6],
  repondre:['Répondre aux questions','Répondez par oui avec un pronom possessif. La question s’adresse à vous.',5],
  question:['Poser la question','Posez la question à une autre personne. Utilisez « tu » ou « vous » selon la réponse.',5],
  possession:['Exprimer la possession','Remplacez « à moi », « à toi » ou les autres indications par un pronom possessif.',6],
  ordre:['Remettre les groupes dans l’ordre','Remettez les groupes dans l’ordre et écrivez la phrase.',5],
} as const
export type PronounMode=keyof typeof pronounModes

// Le singulier et le pluriel sont explicites, notamment pour les noms composés.
const pairs=[
  ['cousin','cousins'],['cousine','cousines'],['oncle','oncles'],['tante','tantes'],
  ['neveu','neveux'],['nièce','nièces'],['beau-frère','beaux-frères'],['belle-sœur','belles-sœurs'],
  ['beau-père','beaux-pères'],['belle-mère','belles-mères'],['gendre','gendres'],['belle-fille','belles-filles'],
  ['parrain','parrains'],['marraine','marraines'],['sac','sacs'],['veste','vestes'],
  ['livre','livres'],['valise','valises'],['stylo','stylos'],['clé','clés'],
  ['téléphone','téléphones'],['photo','photos'],['vélo','vélos'],['montre','montres'],
  ['parapluie','parapluies'],['robe','robes'],['cahier','cahiers'],['chaise','chaises'],
  ['billet','billets'],['voiture','voitures'],['manteau','manteaux'],['tablette','tablettes'],
  ['chapeau','chapeaux'],['écharpe','écharpes'],['passeport','passeports'],['enveloppe','enveloppes'],
  ['ordinateur','ordinateurs'],['trousse','trousses'],['cartable','cartables'],['maison','maisons'],
  ['appartement','appartements'],['école','écoles'],['album','albums'],['histoire','histoires'],
  ['ami','amis'],['amie','amies'],['arbre','arbres'],['horloge','horloges'],
  ['chien','chiens'],['famille','familles'],
]
export function demonstrative(noun:string,form:number) {
  return (form>=2?'Ces':form===1?'Cette':/^[aehiouyé]/i.test(noun)?'Cet':'Ce')+' '+noun
}
export const present=(many:boolean)=>many?'Ce sont':'C’est'
export const upper=(s:string)=>s[0].toUpperCase()+s.slice(1)

export function subject(index:number,person:number) {
  const feminine=(index+Math.floor(index/4))%2===1
  return feminine && person===2?'Elle':feminine && person===5?'Elles':persons[person].split(' / ')[0]
}
export function sample(index:number,person:number,plural:boolean) {
  const [one,many]=pairs[index]
  const form=index%2+(plural?2:0)
  const noun=plural?many:one
  const owner=subject(index,person)
  const who=owner==='Elle'?'elle':owner==='Elles'?'elles':owners[person]
  const answer=pronouns[person][form]
  const otherForms=pronouns[person]
  const choices=[otherForms[0],otherForms[1],otherForms[form===3?3:2]]
  const relative=(plural?'ses':form===1 && !/^[aehiouyé]/i.test(noun)?'sa':'son')+' '+noun
  const actions=[
    ['présente','je présente','tu présentes','Sam présente','nous présentons','vous présentez','les voisins présentent'],
    ['invite','j’invite','tu invites','Sam invite','nous invitons','vous invitez','les voisins invitent'],
    ['retrouve','je retrouve','tu retrouves','Sam retrouve','nous retrouvons','vous retrouvez','les voisins retrouvent'],
  ]
  const verbs=actions[index%actions.length]
  const label=demonstrative(noun,form)
  const be=plural?'sont':'est'
  const intro=index<14 || index===44 || index===45 || index===49
  const prompt=intro
    ? ['Léa','Ali','Eva','Tom'][index%4]+' '+verbs[0]+' '+relative+' et '+verbs[person+1]+' ….'
    : label+' '+be+' à '+who+', '+present(plural).toLowerCase()+' ….'
  return {one,many,form,noun,person,owner,who,answer,choices,label,be,prompt,plural}
}

// Chaque série de 50 exemples couvre les six personnes, les deux genres et les deux nombres.
export const examples=pairs.map((_,i)=>sample(i,(i+Math.floor(i/6))%6,i!==10 && i!==11 && Math.floor(i/2)%2===1))
