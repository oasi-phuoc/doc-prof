import type { Card } from './lexique'

export const nounTitle = 'Le genre et le nombre'
export const nounInstruction = 'Cochez deux cases par ligne. Indiquez le genre et le nombre du premier nom.'
export const nounFields = [
  'Nom',
  {label:'Genre',choices:['masculin','féminin']},
  {label:'Nombre',choices:['singulier','pluriel']},
]
type Noun = [string, 'masculin'|'féminin', 'singulier'|'pluriel']

// Pour une carte qui désigne une action, une position ou une qualité, on classe
// le nom de la scène. Le mot de vocabulaire d’origine reste inchangé ailleurs.
const supports = new Map<string,Noun>()
function examples(gender:Noun[1],number:Noun[2],words:Record<string,string>) {
  for (const [word,phrase] of Object.entries(words)) supports.set(word,[phrase,gender,number])
}
examples('masculin','singulier',{
  monsieur:'monsieur','le matin':'matin','le soir':'soir',bonjour:'un professeur',
  'l’enfant':'un enfant','l’élève':'un élève','l’urgentiste':'un urgentiste',
  'à gauche de':'oiseau à gauche',dans:'chat dans la cage',devant:'vélo devant la porte',ici:'bureau ici',
  gros:'gros monsieur',fort:'homme fort',corpulent:'homme corpulent',beau:'beau garçon',vieux:'vieux monsieur',
  grand:'grand frère',jeune:'jeune homme',petit:'petit garçon',gentil:'voisin gentil',calme:'garçon calme',poli:'homme poli',
  'le cadran':'cadran','un quart d’heure':'quart d’heure',midi:'midi',minuit:'minuit',
  'faire du vélo':'vélo','lire dans un fauteuil':'fauteuil',boire:'verre',dormir:'lit',
  bleu:'pull bleu',blanc:'chapeau blanc',gris:'manteau gris',violet:'bonnet violet',kaki:'pantalon kaki',
})
examples('féminin','singulier',{
  madame:'madame',bonsoir:'voisine','au revoir':'salutation','l’artiste':'une artiste',
  'à droite de':'cage à droite',sur:'pomme sur la table',derrière:'chaise derrière la porte','en haut':'fenêtre en haut',
  faible:'femme faible',svelte:'danseuse svelte',joli:'jolie femme',élégant:'femme élégante',
  mince:'femme mince',âgé:'dame âgée',musclé:'sportive musclée',timide:'fille timide',impatient:'cliente impatiente',serviable:'amie serviable',
  'la petite aiguille':'petite aiguille','la grande aiguille':'grande aiguille','l’heure':'heure','une demi-heure':'demi-heure',
  'aller à la bibliothèque':'bibliothèque','aller à la piscine':'piscine',cuisiner:'cuisine',marcher:'promenade',
  rouge:'robe rouge',vert:'veste verte',jaune:'jupe jaune',turquoise:'chemise turquoise',rose:'écharpe rose',
})
examples('masculin','pluriel',{
  salut:'amis',merci:'remerciements',sous:'livres sous la table','au-dessus de':'oiseaux au-dessus de la cage',entre:'ballons entre les chaises',
  lisses:'cheveux lisses',clairs:'yeux clairs',foncés:'yeux foncés',négligé:'hommes négligés',
  courts:'cheveux courts',blonds:'cheveux blonds',bleus:'yeux bleus',longs:'cheveux longs',bruns:'cheveux bruns',verts:'yeux verts',
  bouclés:'cheveux bouclés',roux:'cheveux roux',noirs:'yeux noirs',patient:'amis patients',joyeux:'voisins joyeux',bavard:'frères bavards',
  'trois quarts d’heure':'trois quarts d’heure','faire ses devoirs':'devoirs','aller en cours':'des cours',téléphoner:'appels',
  marron:'sacs marron',bordeaux:'gants bordeaux',
})
examples('féminin','pluriel',{
  's’il vous plaît':'demandes','excusez-moi':'excuses','en bas':'chaises en bas','à côté de':'tables à côté de la porte',
  'au-dessous de':'caisses au-dessous de la fenêtre','là-bas':'maisons là-bas',doux:'voix douces',souriant:'amies souriantes',
  attentif:'voisines attentives',nerveux:'clientes nerveuses',travailleur:'sœurs travailleuses',impoli:'filles impolies',
  écrire:'lettres',courir:'chaussures de sport',manger:'assiettes','rentrer à pied':'rues',
  noir:'chaussures noires',beige:'chaussettes beiges',azur:'robes bleu azur',
})
const months='janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' ')
for (const [i,month] of months.entries()) {
  const date=(/^[ao]/.test(month)?'d’':'de ')+month
  const groups:Noun[]=[['le mois '+date,'masculin','singulier'],['vacances '+date,'féminin','pluriel'],
    ['dimanches '+date,'masculin','pluriel'],['première semaine '+date,'féminin','singulier']]
  supports.set(month,groups[i%4])
}

export function nounValues(c:Card,index=0):Noun|undefined {
  if (!c.gender) return supports.get(c.word)
  const many=c.prefix==='les ' || c.prefix==='des '
  // Les deux formes d’un métier figurent sur la même carte.
  const job=c.word.startsWith('un ') && c.pair?.masculine===c.bare && c.pair.feminine!==c.bare && index%2===1
  const gender=job || c.gender==='féminin' ? 'féminin' : 'masculin'
  const bare=job ? c.pair!.feminine : c.bare
  // Conserver l’article des noms ambigus (un fils, un pays, un bus).
  const epicene=c.pair?.masculine===bare && c.pair.feminine===bare
  if (!many && (epicene || /^[^ ]*[sxz]( |$)/.test(bare))) return [c.label,gender,'singulier']
  if (!many && c.plural && index%3===1) {
    const plural=job ? bare.replace(/^([^ ]+)/,'$1s') : c.plural.slice(4)
    return [plural,gender,'pluriel']
  }
  return [bare,gender,many?'pluriel':'singulier']
}
