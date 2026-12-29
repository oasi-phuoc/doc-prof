import { messages } from './lectures/messages'
import type { Lecture, Question } from './lectures/bank'
import type { Ecrit } from './ecriture/bank'
import { discussions, roleImage } from './salutations-bank'

type Support = {
  title:string, art:string, alt:string, turns:string[], extra:string[],
  questions:Question[],
  task:string, example:string, advanced:string, model:string
}
const texts:Support[]=[
  {
    title:'Un stylo avant le cours',art:'materiel',alt:'Un camarade tend un stylo à une élève.',
    turns:['Inès — Salut, Hugo ! Tu vas bien ?','Hugo — Oui, merci. Et toi ?','Inès — Ça va. Tu as un stylo pour moi ?','Hugo — Oui, tiens ! Le cours commence à 10 h.'],
    extra:['Inès — Merci ! Je te le rends à midi.','Hugo — D’accord. On mange ensemble après le cours ?','Inès — Oui, à la cantine !'],
    questions:[
      ['Qui dit « Salut » ?','~ dit « Salut ».','Inès','Hugo','Le professeur'],
      ['Comment va Hugo ?','Il va bien.','Bien','Mal','Il ne le dit pas'],
      ['Que demande Inès ?','Elle demande un stylo.','Un stylo','Une gomme','Un livre'],
      ['À quelle heure commence le cours ?','Il commence à 10 h.','À 10 h','À 11 h','À midi'],
      ['Quel mot montre que les amis se tutoient ?','Le mot « tu ».','Tu','Merci','Oui'],
      ['Quand Inès rend-elle le stylo ?','À midi.','À midi','À 9 h','À 14 h'],
      ['Où vont-ils manger ?','À la cantine.','À la cantine','Au café','À la maison'],
    ],
    task:'Écrivez à Hugo. Saluez-le, remerciez-le pour le stylo et dites-lui au revoir.',
    example:'Salut, Hugo ! Merci pour le stylo. À demain !',
    advanced:'Écrivez à Hugo. Saluez-le et remerciez-le. Indiquez quand vous lui rendez le stylo. Proposez un lieu pour manger ensemble. Terminez le message.',
    model:'Salut, Hugo ! Merci pour ton stylo. Je te le rends à midi. On mange à la cantine ? À tout à l’heure !',
  },{
    title:'Un appel au cabinet',art:'consultation',alt:'Un patient téléphone au cabinet médical.',
    turns:['Secrétaire — Cabinet du Parc, bonjour !','Alex — Bonjour, Madame. Je voudrais un rendez-vous.','Secrétaire — Mardi à 9 h, vous êtes libre ?','Alex — Oui, merci. Au revoir, Madame !'],
    extra:['Secrétaire — Un instant, Monsieur. Vous avez notre adresse ?','Alex — Non, je vous écoute.','Secrétaire — Rue du Lac, au numéro 6. Bonne journée !'],
    questions:[
      ['Qui répond au téléphone ?','La secrétaire répond.','La secrétaire','Le médecin','Un voisin'],
      ['Comment Alex salue-t-il la secrétaire ?','Il dit « Bonjour, Madame. »','Bonjour, Madame.','Salut, Léa !','Bonsoir, Monsieur.'],
      ['Comment Alex contacte-t-il le cabinet ?','Il téléphone au cabinet.','Par téléphone','Par courriel','Par lettre'],
      ['Quand Alex peut-il venir ?','Mardi à 9 h.','Mardi à 9 h','Mardi à 10 h','Lundi à 9 h'],
      ['Quel pronom la secrétaire utilise-t-elle pour Alex ?','Elle utilise « vous ».','Vous','Tu','Elles'],
      ['Quelle est l’adresse du cabinet ?','Rue du Lac 6.','Rue du Lac 6','Rue du Parc 6','Rue du Lac 9'],
      ['Que souhaite la secrétaire à Alex ?','Une bonne journée.','Une bonne journée','Un bon week-end','Une bonne soirée'],
    ],
    task:'Écrivez à la secrétaire. Saluez-la, confirmez le jour et l’heure. Terminez poliment.',
    example:'Bonjour, Madame. Je confirme mon rendez-vous de mardi à 9 h. Merci et bonne journée ! Alex',
    advanced:'Écrivez à la secrétaire. Saluez-la et confirmez le rendez-vous. Demandez de confirmer l’adresse, remerciez-la et signez.',
    model:'Bonjour, Madame. Je viens mardi à 9 h. Le cabinet est bien rue du Lac 6 ? Merci pour votre aide. Bonne journée ! Alex',
  },{
    title:'Une invitation au café',art:'a1-l03',alt:'Deux amis discutent autour d’une table.',
    turns:['Léo — Coucou, Sofia ! Comment ça va ?','Sofia — Bien, merci. Et toi ?','Léo — Très bien. Tu viens à mon anniversaire samedi ?','Sofia — Oui, avec plaisir. Merci, Léo !'],
    extra:['Léo — On se retrouve chez moi à 16 h.','Sofia — Je peux venir avec ma sœur ?','Léo — Oui, bien sûr ! À samedi !'],
    questions:[
      ['Quel mot Léo utilise-t-il pour saluer Sofia ?','Il dit « Coucou ».','Coucou','Bonjour, Madame','Bonsoir'],
      ['Comment va Sofia ?','Elle va bien.','Bien','Mal','Elle ne le dit pas'],
      ['À quoi Léo invite-t-il Sofia ?','Il l’invite à son anniversaire.','À son anniversaire','À un concert','Au cinéma'],
      ['Quel jour a lieu la fête ?','Samedi.','Samedi','Dimanche','Vendredi'],
      ['Quelle est la réponse de Sofia ?','Elle accepte.','Elle accepte','Elle refuse','Elle hésite'],
      ['Où est la fête ?','Chez Léo.','Chez Léo','Chez Sofia','Au parc'],
      ['Avec qui Sofia veut-elle venir ?','Avec sa sœur.','Sa sœur','Son frère','Son amie'],
    ],
    task:'Répondez à Léo par message. Saluez-le, acceptez son invitation et dites-lui à samedi.',
    example:'Coucou, Léo ! Merci pour ton invitation. Je viens avec plaisir. À samedi !',
    advanced:'Écrivez à Léo. Saluez-le et remerciez-le. Confirmez l’heure et le lieu. Précisez qui vient avec vous. Terminez le message.',
    model:'Salut, Léo ! Merci pour ton invitation. Je viens chez toi samedi à 16 h avec ma sœur. À samedi !',
  },{
    title:'Au guichet de la gare',art:'billets',alt:'Un voyageur demande un billet au guichet.',
    turns:['Voyageur — Bonjour, Madame. Un billet pour Sion, s’il vous plaît.','Employée — Bonjour, Monsieur. Un aller simple ?','Voyageur — Oui, merci. Le train part à quelle heure ?','Employée — À 11 h. Bon voyage !'],
    extra:['Voyageur — Merci. Vous pouvez me dire la voie ?','Employée — La voie 3, juste en face.','Voyageur — Merci beaucoup. Au revoir !'],
    questions:[
      ['Où se passe le dialogue ?','À la gare.','À la gare','À l’école','À la poste'],
      ['Comment le voyageur salue-t-il l’employée ?','Il dit « Bonjour, Madame. »','Bonjour, Madame.','Salut !','Bonsoir, Monsieur.'],
      ['Où va le voyageur ?','Il va à Sion.','À Sion','À Bex','À Genève'],
      ['À quelle heure part le train ?','À 11 h.','À 11 h','À midi','À 10 h'],
      ['Que souhaite l’employée au voyageur ?','Un bon voyage.','Un bon voyage','Une bonne nuit','Un bon repas'],
      ['De quelle voie part le train ?','De la voie 3.','Voie 3','Voie 2','Voie 4'],
      ['Quels mots terminent le dialogue ?','Au revoir !','Au revoir !','À demain !','À bientôt !'],
    ],
    task:'Écrivez un message au service de la gare. Saluez la personne, demandez un billet pour Sion et remerciez-la.',
    example:'Bonjour, Madame. Je voudrais un aller simple pour Sion, s’il vous plaît. Merci beaucoup !',
    advanced:'Écrivez au service de la gare. Saluez la personne, indiquez le trajet et l’heure. Demandez de confirmer la voie. Terminez poliment.',
    model:'Bonjour, Madame. Je vais à Sion avec le train de 11 h. Pouvez-vous confirmer la voie 3 ? Merci et bonne journée !',
  },
]
export const greetingReadings:Lecture[]=texts.map(({title,turns,extra,questions})=>
  [title,turns.join('\n'),[...turns,...extra].join('\n'),...questions])
export const firstDiscussion=greetingReadings.length
const speakers=[['Sara','Paul'],['Léa','Nora'],['Vendeur','Cliente']]
discussions.forEach(([title,,turns,questions],index)=>{
  const text=turns.map((line,i)=>speakers[index][i%2]+' — '+line).join('\n')
  greetingReadings.push([title,text,text,...questions.map(([prompt,answer,a,b,c]):Question=>[prompt,answer,a[0],b[0],c[0]])])
})
export const firstMessage=greetingReadings.length
greetingReadings.push(...messages)
const situations=[
  ['Vous êtes Inès. Avant le cours, votre ami Hugo vous prête un stylo. Vous le revoyez demain.',
    'Vous pouvez lui rendre le stylo à midi. Vous voulez manger avec lui à la cantine.'],
  ['Vous êtes Alex. La secrétaire du cabinet du Parc vous propose un rendez-vous mardi à 9 h. Vous êtes libre.',
    'Vous avez noté « rue du Lac 6 ». Vous voulez vérifier cette adresse.'],
  ['Votre ami Léo vous invite à prendre un café chez lui samedi. Vous êtes libre.',
    'Le rendez-vous est à 16 h. Votre sœur vient avec vous.'],
  ['Vous êtes à la gare. Vous voulez acheter un billet pour Sion. Vous faites seulement le trajet aller.',
    'Votre train part à 11 h. Vous voulez vérifier si le train part de la voie 3.'],
]
export const greetingWriting:Ecrit[]=texts.map(({title,task,example,advanced,model},i)=>{
  const [context,extra]=situations[i]
  return [title,context,context+' '+extra,task,example,advanced,model]
})
export function greetingArt(index:number):[string,string]|undefined {
  if(index>=firstMessage)return
  if (index>=firstDiscussion) {
    const [title,art]=discussions[index-firstDiscussion]
    return [roleImage(art),title]
  }
  const {art,alt}=texts[index]
  return [roleImage(art),alt]
}

// Les choix changent d’ordre à chaque tirage. Associer le dessin au libellé.
const lexicon='/lib/images/grammaire/fle/lexique/'
export const greetingPictures:Readonly<Record<string,string>> = {
  'Un stylo':lexicon+'stylo.webp', 'Une gomme':lexicon+'gomme.webp',
  'Un livre':'/lib/images/vocabulaire/ecole-bureau/livre.webp',
  'Par téléphone':lexicon+'telephone-portable.webp', 'Par courriel':lexicon+'courriel.webp',
  'Par lettre':'/lib/images/grammaire/fle/lectures/ce/lettre.webp',
  'À son anniversaire':'/lib/images/vocabulaire/desserts/gâteau-d-anniversaire.webp',
  'À un concert':lexicon+'concert.webp', 'Au cinéma':lexicon+'cinema.webp',
  'À la gare':lexicon+'gare.webp', 'À l’école':'/lib/images/vocabulaire/ville/école.webp',
  'À la poste':lexicon+'poste.webp',
}
