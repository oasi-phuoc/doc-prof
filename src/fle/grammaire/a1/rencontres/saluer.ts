import { expressions, exchanges, expressionCount } from '../../../salutations-bank'
import { banque, cas, etiquette, personnes, pronom, role, salon, variantes, type Cas } from './principes'

// Les questions sont adressées à un seul interlocuteur. Pour un groupe
// d’amis, « vous » apparaît dans la série sans aide et sans colonne « formel ».
const dialogues=[
  ['Comment allez-vous ?','Comment vas-tu ?','Bien, merci.'],
  ['Vous allez bien ?','Tu vas bien ?','Oui, merci !'],
  ['Vous êtes en forme ?','Tu es en forme ?','Oui, très bien.'],
  ['Vous avez un moment ?','Tu as un moment ?','Oui, bien sûr.'],
  ['Vous venez au cours ?','Tu viens au cours ?','Oui, ce matin.'],
  ['Vous restez ici ?','Tu restes ici ?','Oui, encore un peu.'],
  ['Vous partez déjà ?','Tu pars déjà ?','Oui, à demain !'],
  ['Vous voulez un café ?','Tu veux un café ?','Non, merci.'],
  ['Vous prenez le bus ?','Tu prends le bus ?','Oui, à midi.'],
  ['Vous arrivez à huit heures ?','Tu arrives à huit heures ?','Non, à neuf heures.'],
  ['Vous travaillez demain ?','Tu travailles demain ?','Oui, le matin.'],
  ['Vous avez passé une bonne journée ?','Tu as passé une bonne journée ?','Très bonne, merci.'],
]
const inversions=[
  ['Comment vas-tu ?','rvp'],['Où vas-tu ?','rvp'],['Quand pars-tu ?','rvp'],
  ['Quand arrives-tu ?','rvp'],['Comment viens-tu ?','rvp'],['Où es-tu ?','rvp'],
  ['Quand reviens-tu ?','rvp'],['Où habites-tu ?','rvp'],['Où travailles-tu ?','rvp'],
  ['Quand rentres-tu ?','rvp'],['Comment dors-tu ?','rvp'],['Où déjeunes-tu ?','rvp'],
  ['Quand finis-tu ?','rvp'],['Quand commences-tu ?','rvp'],
]
// Même paire de portraits et même genre, y compris après déplacement.
const gestes=[
  'disent bonjour au voisin','saluent le professeur','disent bonsoir à la classe','entrent en classe',
  'disent au revoir','disent merci à la voisine','se présentent','saluent leurs amis','arrivent ce matin',
  'souhaitent une bonne journée','sourient à la voisine','partent ce soir','demandent des nouvelles',
  'répondent à la question','disent « à demain »','se disent bonjour','remercient le professeur',
  'se serrent la main','font un signe de la main','se retrouvent le matin','se parlent au téléphone',
  'saluent le groupe','se disent au revoir','disent « à bientôt »','souhaitent une bonne soirée',
]
const prises=[
  ['Moi','je','dis bonjour','salue la voisine','dis au revoir','dis merci','demande des nouvelles'],
  ['Je te parle','tu','vas bien','dis bonsoir','souris','remercies le professeur','dis « à demain »'],
  ['Lina et moi','nous','disons bonjour','entrons en classe','saluons Paul','disons merci','partons ce soir'],
  ['Je parle à deux amis','vous','allez bien','dites au revoir','arrivez le matin','saluez le groupe','partez ce soir'],
  ['Je parle à Madame Rey','vous','êtes en forme','dites bonjour','arrivez ce soir','allez au cours','saluez Léa'],
  ['Je parle de Léo (il)','il','dit bonjour','salue la classe','arrive ce matin','remercie Léa','dit « salut »'],
  ['Je parle de Nina (elle)','elle','dit bonsoir','salue un ami','donne des nouvelles','sourit','remercie Tom'],
  ['Tom (il) et Lou (elle)','ils','disent merci','partent ensemble','disent « à bientôt »','saluent Lina','arrivent à huit heures'],
  ['Lina (elle) et Sara (elle)','elles','disent bonjour','saluent Sam','vont bien','disent au revoir','entrent en classe'],
  ['Toi et moi','nous','disons bonsoir','remercions Sara','allons bien','disons au revoir','saluons la classe'],
]

export function saluer(id:number,seed:number):Cas[] {
  if(id===1001 || id===1003)return dialogues.map(([vous,tu,suite],i)=>{
    const a=exchanges[(i*2)%30], b=exchanges[(i*2+1)%30]
    if(id===1001)return cas(i,[i?'Avec une personne que je vouvoie':'Avec un professeur',vous,i?'Avec une personne que je tutoie':'Avec un ami',tu,suite],
      i?[role(a[0]),role(b[0])]:[salon('bonjour'),salon('salut')])
    const prof=personnes[i], ami=personnes[i+14]
    return cas(i,[prof.nom+' · '+(prof.pronom==='il'?'professeur':'professeure')+' (vous)',vous,
      ami.nom+' · '+(ami.pronom==='il'?'ami':'amie')+' (tu)',tu],[prof.image,ami.image])
  })
  if(id===1002){
    const lignes=expressions(seed,expressionCount)
    const debut=expressions(seed,6)
    return [...debut,...lignes.filter(l=>!debut.some(d=>d.line===l.line))].map(({line,key},i)=>cas(i,[line,key]))
  }
  if(id===1004)return inversions.map(([question,classes],i)=>cas(i,[question],[],classes))
  if(id===1005)return exchanges.slice(0,20).map(([file,titre,,,p],i)=>{
    const duo=[
      ['Tu vas bien ?','Vous allez bien ?','Oui, merci.'],
      ['Tu es en forme ?','Vous êtes en forme ?','Très en forme !'],
      ['Tu restes ici ?','Vous restez ici ?','Oui, une heure.'],
      ['Tu prends un café ?','Vous prenez un café ?','Non, merci.'],
      ['Tu as le temps ?','Vous avez le temps ?','Oui, un peu.'],
      ['Tu viens demain ?','Vous venez demain ?','Oui, le matin.'],
      ['Tu arrives à midi ?','Vous arrivez à midi ?','Non, à onze heures.'],
      ['Tu vas au cours ?','Vous allez au cours ?','Oui, ce soir.'],
      ['Tu pars déjà ?','Vous partez déjà ?','Oui, maintenant.'],
      ['Tu as une minute ?','Vous avez une minute ?','Oui, bien sûr.'],
    ][Math.floor(i/2)]
    return cas(i,[titre,p==='tu'?'toi':'vous',(p==='tu'?'Salut ! '+duo[0]:'Bonjour ! '+duo[1]),duo[2]+' Et … ?'],[role(file)])
  })
  if(id===1006)return [
    cas(30,['Vous vous adressez à deux amis.','Vous','Bonjour ! … allez bien ?','Oui, et toi ?'],[photoGroupe]),
    ...exchanges.map(([file,titre,texte,replique,p],i)=>cas(i,[titre,p,texte.replace('~','…'),replique],[role(file)])),
  ]
  if(id===1007)return banque(50,i=>{
    const [repere,p,...suite]=prises[i%10]
    const choix=variantes(seed+i*7169,p,['je','tu','il','elle','nous','vous','ils','elles'])
    return cas(i,[repere,p,'… '+suite[Math.floor(i/10)]+'.',...choix])
  })
  return banque(50,i=>{
    const a=personnes[i],b=personnes[(i+(i%2?3:4))%personnes.length]
    const elles=a.pronom==='elle' && b.pronom==='elle'
    if(id===1008)return cas(i,[a.nom+' ('+a.pronom+')',elles?'Elles':'Ils',b.nom+' ('+b.pronom+')','… '+gestes[Math.floor(i/2)]+'.'],[a.image,b.image])
    const seul=i%5===0
    const k=seul?i/5:i%2===0?i:i-1
    const j=k+(i%5===1 || i%5===3 ? 1:2)
    const suite=seul?prises[6-k%2][2+Math.floor(k/2)]:gestes[i%25]
    const sujet=seul?etiquette(k):etiquette(k)+' et '+etiquette(j)
    const reprise=seul?pronom(k)==='elle'?'Elle':'Il':j%2===0?'Elles':'Ils'
    return cas(i,[sujet+' '+suite+'.',reprise+' '+suite+'.'])
  })
}
const photoGroupe='/lib/images/grammaire/fle/famille/groupe-petits-enfants.png'
