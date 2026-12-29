import { classes } from './entrainement/word-classes'
import { greetingPhrases, type GreetingPage } from './salutations'
import type { Pool } from './comprehension/questions'
import { createRng, shuffle } from '@/math/rng'
import type { PhraseCategory } from '@/math/types'

export const registers = [
  {title:'Avec un professeur', register:'Formel', image:'bonjour', hello:'Bonjour, Monsieur !',
    question:'Comment allez-vous ?', answer:'Bien, merci.', reply:'Et vous ?', goodbye:'Au revoir, Monsieur !'},
  {title:'Avec un ami', register:'Informel', image:'salut', hello:'Salut, Sami !',
    question:'Comment vas-tu ?', answer:'Très bien, merci.', reply:'Et toi ?', goodbye:'À bientôt, Sami !'},
]

const formal = ['Bonjour, Monsieur !','Et vous ?','Comment allez-vous ?','Bonsoir, Madame !','Vous allez bien ?',
  'Je vous remercie.','Excusez-moi, Monsieur.','Au revoir, Madame !','Bonne journée, Monsieur !']
const informal = ['Salut !','Et toi ?','Comment vas-tu ?','Coucou !','Tu vas bien ?',
  'Je te remercie.','Excuse-moi.','À plus !','Bonne soirée à toi !']
const both = ['Au revoir !','À demain !','Bonne journée !','Merci !','À bientôt !','Bonne soirée !']

export const expressionCount=formal.length+informal.length+both.length

// Deux interlocuteurs au singulier. Une formule neutre admet les deux réponses.
export function expressions(seed:number, quantity?:number) {
  const rng=createRng(seed)
  const take=quantity ?? 5
  const rows=(text:string[],key:string)=>shuffle(rng,text).map(line=>({line,key}))
  const a=rows(formal,'A'), b=rows(informal,'B'), ab=rows(both,'AB')
  const pairs=a.flatMap((item,i)=>[item,b[i]])
  return shuffle(rng, quantity==null ? [...pairs.slice(0,4),ab[0]] :
    [...pairs.slice(0,4),ab[0],...shuffle(rng,[...pairs.slice(4),...ab.slice(1)])].slice(0,take))
}

export type Completion = [title:string, image:string, lines:string[], answers:[string,string]]
// Deux répliques à compléter. Les interlocuteurs et les indices permettent de choisir le registre.
const polite:Completion[] = [
  ['À la réception de l’hôtel','a1-l17',[
    '~ J’ai réservé une chambre.',
    'Bonsoir, Madame. Votre nom, s’il vous plaît ?',
    'Lina Rey.',
    'Voici votre clé. Bonne nuit !',
    '~',
  ],['Bonsoir, Monsieur.','Merci, à vous aussi !']],
  ['Au marché','marche',[
    'Bonjour, Monsieur. Que voulez-vous ?',
    '~ Trois pommes, s’il vous plaît.',
    'Les voici. Bonne journée !',
    '~',
  ],['Bonjour, Madame.','Merci, bonne journée à vous !']],
  ['Au téléphone','consultation',[
    'Cabinet du Parc, bonjour.',
    '~ Je voudrais parler au docteur.',
    'Il vous rappelle ce soir.',
    'Merci, Madame. ~',
  ],['Bonjour, Madame.','Au revoir !']],
  ['Chez le mécanicien','metiers',[
    '~ Mon vélo est prêt ?',
    'Bonjour, Madame. Je le termine lundi.',
    'D’accord, je reviens lundi. Bon week-end !',
    'Merci, à vous aussi. ~',
  ],['Bonjour, Monsieur.','À lundi, Madame !']],
  ['Une nouvelle collègue','entreprise',[
    'Bonjour. Je suis Paul, votre collègue.',
    '~ Je m’appelle Sara.',
    'Bienvenue dans notre équipe !',
    '~',
  ],['Enchantée, Paul.','Je vous remercie.']],
  ['À la gare','billets',[
    'Bonjour, Monsieur. Où allez-vous ?',
    '~ Un billet pour Sion, s’il vous plaît.',
    'Voici votre billet. Bon voyage !',
    'Merci, Madame. ~',
  ],['Bonjour, Madame.','Au revoir et bonne journée !']],
  ['Une livraison','adresse',[
    'Allô ? ~ Je suis le livreur.',
    'Bonjour, Monsieur. Vous êtes devant la porte ?',
    'Oui. Je laisse le colis ici ?',
    'Oui, merci. ~',
  ],['Bonjour, Madame.','Bonne route, Monsieur !']],
  ['À la pharmacie','a1-l14',[
    'Bonjour, Madame. ~',
    'Bonjour. Je vais mieux, merci.',
    'Voici vos médicaments. Bon rétablissement !',
    '~ Au revoir, Monsieur.',
  ],['Comment allez-vous ?','Merci beaucoup.']],
  ['Une carte de cours','inscription',[
    '~ Je viens chercher ma carte.',
    'Bonjour, Madame. Voici votre carte.',
    'Merci. À demain, Monsieur !',
    '~',
  ],['Bonjour, Monsieur.','À demain, Madame !']],
  ['Un formulaire à signer','etatCivil',[
    '~ Je signe ici ?',
    'Oui, Madame. Merci.',
    'Je peux partir ?',
    'Oui. ~',
    'Merci, à vous aussi !',
  ],['Excusez-moi, Monsieur.','Bonne journée, Madame !']],
]
const friendly:Completion[] = [
  ['Avant le cours','vieClasse',[
    '~ Je peux m’asseoir ici ?',
    'Salut, Tom ! Oui. Ça va ?',
    '~ Et toi ?',
    'Très bien. Le cours commence !',
  ],['Coucou, Léa !','Ça va, merci.']],
  ['Un appel entre amis','a1-l07',[
    'Allô ? ~ Tu es encore à l’école ?',
    'Salut, Nina ! Oui, je sors dans cinq minutes.',
    'Je t’attends devant la gare.',
    'D’accord. ~',
  ],['Salut, Léo !','À tout de suite, Nina !']],
  ['Avant les vacances','saisons',[
    'Tu pars déjà, Tom ?',
    'Oui, je pars à la mer.',
    '~',
    'Merci ! On se revoit en septembre.',
    '~',
  ],['Bonnes vacances !','À la rentrée !']],
  ['Au cours de danse','salsaA2',[
    'Merci pour la danse, Inès !',
    '~ Tu reviens demain ?',
    'Oui, à la même heure.',
    '~',
  ],['De rien !','À demain alors !']],
  ['Un repas entre amis','troisRepas',[
    '~ Tu as faim ?',
    'Salut, Ali ! Oui. Ça sent bon !',
    'Voici les pâtes. ~',
    'Merci, toi aussi !',
  ],['Salut, Paul !','Bon appétit !']],
  ['Une amie en ville','itineraire',[
    '~ Tu vas où ?',
    'Coucou, Nora ! Je vais à la poste.',
    'C’est juste à droite.',
    '~ À ce soir !',
  ],['Coucou, Lila !','Merci, tu es gentille !']],
  ['Un devoir à deux','devoirs',[
    'Salut, Noé ! ~',
    'Bien, merci. Et toi ?',
    'Ça va. Tu peux m’aider ?',
    '~ Montre-moi ton livre.',
  ],['Comment vas-tu ?','Oui, bien sûr !']],
  ['Un cadeau','cadeaux',[
    '~ Voilà ton cadeau, Léa !',
    'Oh, une montre ! ~',
    'Elle te plaît ?',
    'Oui, elle est très belle !',
  ],['Joyeux anniversaire !','Merci, tu es adorable !']],
  ['Devant l’école','campus',[
    'Salut, Lina ! ~',
    'Très bien, merci. Tu viens au café ?',
    'Je dois partir. On se voit ce soir ?',
    'Oui, chez moi. ~',
  ],['Tu vas bien ?','À ce soir !']],
  ['À la maison','quotidien',[
    '~ Je pars au travail.',
    'Salut, Emma ! Tu rentres à midi ?',
    'Oui. On mange ensemble ?',
    'Avec plaisir ! ~',
  ],['Salut, Jules !','À midi, Emma !']],
]
export function completionPair(seed:number) {
  // Les deux textes changent à chaque tirage. Sur un cycle, chaque paire est possible.
  const n=Math.abs(seed)
  const pair=[polite[n%polite.length],friendly[(3*n+Math.floor(n/polite.length))%friendly.length]]
  return n%2 ? pair.reverse() : pair
}

type Token = [text:string,category:PhraseCategory,joinBefore?:'-']
export const sentences:[string,Token[]][] = [
  ['Bonjour, Monsieur !',[['Bonjour','interjection'],['Monsieur','nom']]],
  ['Comment allez-vous ?',[['Comment','adverbe'],['allez','verbe'],['vous','pronom','-']]],
  ['Je vais bien.',[['Je','pronom'],['vais','verbe'],['bien','adverbe']]],
  ['Et vous ?',[['Et','conjonction'],['vous','pronom']]],
  ['Comment vas-tu ?',[['Comment','adverbe'],['vas','verbe'],['tu','pronom','-']]],
  ['Et toi ?',[['Et','conjonction'],['toi','pronom']]],
  ['Merci, Madame !',[['Merci','interjection'],['Madame','nom']]],
]
// Les exemples du lexique partagent la même banque. Matin et soir reprennent
// déjà les exemples de bonjour et bonsoir.
for (const [word,[pattern,codes]] of Object.entries(greetingPhrases)) {
  const sentence=pattern.replace('~',word.replace(/^le /,''))
  if (sentences.some(([s])=>s===sentence)) continue
  const words=sentence.match(/[\p{L}]+/gu)!
  sentences.push([sentence,words.map((w,i)=>[w,classes[codes[i]]])])
}

// Chaque illustration représente une seule scène de la banque de cartes FLE.
// La réplique et la réponse donnent la relation, même sans voir les détails de l’image.
type Exchange = [picture:string, situation:string, cue:string, reply:string, key:'tu'|'vous']
export const exchanges:Exchange[] = [
  ['a1-l10','Dans un magasin de vêtements','Bonjour, ~ pouvez m’aider, s’il vous plaît ?','Bien sûr, Madame. Vous cherchez une veste ?','vous'],
  ['materiel','Entre amis en classe','Salut, ~ as un stylo ?','Oui, je te le prête.','tu'],
  ['identite','Au guichet','Bonjour, ~ pouvez vérifier ma carte ?','Oui, Madame. Je regarde votre nom.','vous'],
  ['a1-l02','Un album en famille','Regarde, ~ reconnais cette photo ?','Oui, c’est toi et moi !','tu'],
  ['metiers','Chez le mécanicien','Bonjour, ~ réparez les vélos ?','Oui, Madame. Montrez-moi le vôtre.','vous'],
  ['dateInvitation','Une fête entre amis','Salut, ~ viens à ma fête ?','Oui, merci pour ton invitation !','tu'],
  ['adresse','Un appel du livreur','Bonjour, ~ habitez au numéro 8 ?','Oui, Monsieur. Je vous ouvre.','vous'],
  ['heureInvitation','Deux amis avant le train','Salut, ~ sais quelle heure il est ?','Oui, regarde ta montre !','tu'],
  ['animaux','À l’entrée du parc','Excusez-moi, ~ acceptez les chiens ici ?','Non, Madame. Regardez le panneau.','vous'],
  ['devoirs','Deux camarades','Salut, ~ comprends cet exercice ?','Oui, je peux te montrer.','tu'],
  ['inscription','Au secrétariat','Bonjour, ~ avez une pièce d’identité ?','Oui, Monsieur. Voici ma carte.','vous'],
  ['troisRepas','Un repas entre amis','Salut, ~ veux des pâtes ?','Oui, merci ! Et toi ?','tu'],
  ['a1-l08','À l’accueil du foyer','Bonjour, ~ avez une serviette pour moi ?','Oui, Monsieur. Voilà votre serviette.','vous'],
  ['quotidien','Entre colocataires','Dis, ~ fais le ménage ce soir ?','Oui. Et toi, tu cuisines ?','tu'],
  ['tenue','Au magasin de sport','Bonjour, ~ cherchez un sac ?','Oui, Madame. Je voudrais un sac bleu.','vous'],
  ['campus','Deux amis devant l’école','Salut, ~ vas en cours ?','Oui. Je marche avec toi !','tu'],
  ['marche','Au marché','Bonjour, ~ voulez des pommes ?','Oui, Madame. Un kilo, s’il vous plaît.','vous'],
  ['a1-l07','Deux amis au téléphone','Allô, ~ es encore à l’école ?','Oui, je t’attends devant la classe.','tu'],
  ['consultation','Au téléphone avec le cabinet','Bonjour, ~ avez une place demain ?','Oui, Monsieur. Vous êtes libre à 9 h ?','vous'],
  ['saisons','Deux amis en voyage','Dis, ~ prends la carte avec toi ?','Oui, et toi, tu prends le guide ?','tu'],
  ['a1-l14','À la pharmacie','Bonjour, ~ pouvez me conseiller ?','Bien sûr, Madame. Je vous écoute.','vous'],
  ['a1-l03','Au café avec une amie','Salut, ~ es libre samedi ?','Oui, on se retrouve chez toi ?','tu'],
  ['billets','Au guichet de la gare','Bonjour, ~ voulez un aller simple ?','Oui, Madame. Pour Sion, s’il vous plaît.','vous'],
  ['itineraire','Deux amies en ville','Coucou, ~ connais le chemin ?','Oui, viens, je te montre.','tu'],
  ['a1-l17','À la réception de l’hôtel','Bonjour, ~ avez réservé une chambre ?','Oui, Monsieur. Voici mon nom.','vous'],
  ['piqueNiqueA2','Deux amies au parc','Salut, ~ veux du jus ?','Oui, merci. À ta santé !','tu'],
  ['chambre','Un appel à la réception','Bonsoir, ~ pouvez m’apporter une couverture ?','Oui, Madame. Je vous en apporte une.','vous'],
  ['salsaA2','Deux amis à la danse','Salut, ~ danses avec moi ?','Oui, je danse avec toi !','tu'],
  ['etatCivil','Au bureau de la commune','Bonjour, ~ pouvez signer ici ?','Oui, Monsieur. Je vous rends le formulaire.','vous'],
  ['vieClasse','Entre camarades','Salut, ~ gardes cette place pour moi ?','Oui, je te garde la chaise.','tu'],
]
export const subjectChoices = [
  ['Je me présente.', 'suis Nina.', 'Je'],
  ['Je parle de moi.', 'habite à Sion.', 'J’'],
  ['Je tutoie Sami.', 'vas bien ?', 'Tu'],
  ['Je parle de Léo.', 'arrive demain.', 'Il'],
  ['Je parle de Léa.', 'dit bonjour.', 'Elle'],
  ['Mes amis et moi, à l’oral.', 'est en classe.', 'On'],
  ['Lina et moi', 'sommes ici.', 'Nous'],
  ['Je salue deux amis.', 'allez bien ?', 'Vous'],
  ['Sami et Zoé', 'parlent français.', 'Ils'],
  ['Nina et Léa', 'rentrent ensemble.', 'Elles'],
]
export const subjectReplacements = [
  ['Sami','salue son ami.','Il'], ['Mia','arrive en classe.','Elle'],
  ['Lina et moi','disons bonjour.','Nous'], ['Sami et toi','êtes en avance.','Vous'],
  ['Paul et Ali','se présentent.','Ils'], ['Lina et Sara','vont au cours.','Elles'],
  ['Sara et Paul','parlent ensemble.','Ils'], ['Le professeur','dit au revoir.','Il'],
  ['La voisine','sourit.','Elle'], ['Mes sœurs','saluent la classe.','Elles'],
]

export const exchangeCapacity=8

// La paire d’origine reste en tête. Les autres dialogues alternent les
// registres et n’apparaissent qu’une fois, quelle que soit la quantité.
export function completionSet(seed:number,quantity=3) {
  const first=completionPair(seed)
  const rng=createRng(seed)
  const banks=seed%2 ? [friendly,polite] : [polite,friendly]
  const [a,b]=banks.map((list,i)=>[first[i],...shuffle(rng,list.filter(d=>d!==first[i]))])
  const used=new Set(first.flatMap(d=>d[3]))
  const third=a.findIndex(d=>d[3].every(word=>!used.has(word)))
  if (third>1) [a[1],a[third]]=[a[third],a[1]]
  return a.flatMap((row,i)=>[row,b[i]]).slice(0,quantity)
}

const ranges:Partial<Record<GreetingPage,[number,number]>> = {
  observer:[5,expressionCount],relier:[10,expressionCount],ordre:[7,sentences.length],
  completer:[3,polite.length+friendly.length],pronom:[exchangeCapacity,exchanges.length],
  choisirSujet:[subjectChoices.length,subjectChoices.length],ecrireSujet:[subjectChoices.length,subjectChoices.length],remplacerSujet:[7,subjectReplacements.length],
}
export function greetingRange(page:GreetingPage,quantity?:number) {
  const range=ranges[page]
  if (!range) return
  const [initial,max]=range
  const min=page==='relier'?2:1
  return {min,max,value:Math.min(max,Math.max(min,Math.round(quantity || initial)))}
}

export const roleImage=(key:string)=>'/lib/images/grammaire/fle/roles/'+key+'.webp'

type Alternative = [label:string, picture:string]
type ReadingQuestion = [prompt:string, answer:string, correct:Alternative, other:Alternative, last:Alternative]
type Dialogue = [title:string,image:string,turns:string[],questions:ReadingQuestion[]]

const hello:Alternative=['Elle dit bonjour.','salutations/bonjour']
const goodbye:Alternative=['Elle dit au revoir.','salutations/revoir']
const thanks:Alternative=['Elle dit merci pour un cadeau.','salutations/merci']
const register:ReadingQuestion=[
  'Dans quel autre échange dit-on « vous » à une personne ?',
  'Une cliente dit « vous » à un vendeur qu’elle ne connaît pas.',
  ['Une cliente et un vendeur inconnu','roles/tenue'],['Un frère et sa sœur','roles/a1-l02'],['Deux amies au parc','roles/piqueNiqueA2'],
]
export const discussions:Dialogue[] = [
  ['Un premier cours','inscription',[
    'Bonjour, Monsieur. Je suis Sara. C’est mon premier cours.',
    'Bienvenue ! Vous avez votre carte de cours ?',
    'Oui. Le cours commence à quelle heure ?',
    'À 8 h 15, dans la salle 3.',
    'Merci. Comment vous appelez-vous ?',
    'Je m’appelle Paul. Je travaille à l’accueil.',
    'Merci pour votre aide. Au revoir !',
    'Au revoir, bonne journée !',
  ],[
    ['Qui Sara salue-t-elle en arrivant ?','Elle salue un monsieur.',
      ['Un monsieur','salutations/monsieur'],['Une dame','salutations/madame'],['Un garçon','vocabulaire/garcon']],
    ['Quel document Paul demande-t-il ?','Il demande la carte de cours de Sara.',
      ['Une carte de cours','identite/carte-sara'],['Un passeport','passeport'],['Une carte postale','vocabulaire/carte-postale']],
    ['À quelle heure commence le cours ?','Le cours commence à 8 h 15.',
      ['À 8 h 15','supports/horloge-8h15'],['À 9 h 45','supports/horloge-9h45'],['À 5 h 10','supports/horloge-5h10']],
    ['Où travaille Paul ?','Paul travaille à l’accueil.',
      ['À l’accueil','vocabulaire/bureau-information'],['À la pharmacie','pharmacie'],['Au guichet de la gare','guichet-de-gare']],
    register,
    ['Que fait Sara en partant ?','Elle dit au revoir.',goodbye,hello,['Elle lit un livre.','lire']],
  ]],
  ['Deux amies au parc','piqueNiqueA2',[
    'Coucou, Nora ! Comment tu vas ?',
    'Salut, Léa ! Je vais bien, merci. Et toi ?',
    'Très bien ! Tu veux du jus d’orange ?',
    'Oui, merci. Tu restes encore un peu ?',
    'Non, je vais au travail à 14 h.',
    'D’accord. On se retrouve demain ?',
    'Oui, à 14 h 30. J’apporte des pommes.',
    'Merci, Léa. À demain !',
  ],[
    ['Que font les amies au début ?','Elles se disent bonjour.',
      ['Elles se saluent.','/lib/images/tcf/co/scenes/ecoutes-a1/bb-a11-020-1-deux-amies-se-saluent-sur-un-trottoir.webp'],['Elles dansent.','roles/salsaA2'],['Elles font leurs devoirs.','roles/devoirs']],
    ['Comment va Nora ?','Nora va bien.',
      ['Elle va bien.','joyeux'],['Elle a mal à la tête.','douleur'],['Elle a de la fièvre.','fievre']],
    ['Quelle boisson propose Léa ?','Léa propose du jus d’orange.',
      ['Du jus d’orange','jus-dorange'],['Du lait','lait'],['Du café au lait','cafe-au-lait']],
    ['À quel moment Léa part-elle travailler ?','Elle part l’après-midi, à 14 h.',
      ['L’après-midi','apres-midi'],['Le matin','matin'],['La nuit','nuit']],
    ['À quelle heure vont-elles se revoir demain ?','Elles vont se revoir à 14 h 30.',
      ['À 14 h 30','supports/horloge-2h30'],['À 8 h 15','supports/horloge-8h15'],['À 9 h 45','supports/horloge-9h45']],
    ['Quels fruits Léa apporte-t-elle demain ?','Elle apporte des pommes.',
      ['Des pommes','pomme'],['Des poires','poire'],['Des bananes','banane']],
  ]],
  ['Une veste pour samedi','a1-l10',[
    'Bonjour, Madame. Je peux vous aider ?',
    'Bonjour, Monsieur. Je cherche une veste pour samedi.',
    'Vous aimez cette veste bleue ?',
    'Oui. Je peux l’essayer ?',
    'Bien sûr. La cabine est à gauche.',
    'Merci. Elle me va bien. Je la prends.',
    'Très bien. Merci et bon week-end !',
    'Merci, à vous aussi. Au revoir !',
  ],[
    ['Que fait la cliente en arrivant ?','Elle dit bonjour au vendeur.',hello,goodbye,thanks],
    ['Que cherche la cliente ?','Elle cherche une veste.',
      ['Une veste','famille/veste'],['Un pantalon','pantalon'],['Des chaussures','chaussures']],
    ['De quelle couleur est la veste ?','La veste est bleue.',
      ['Bleue','couleur-bleue'],['Rouge','rouge'],['Jaune','jaune']],
    ['Où la cliente peut-elle essayer la veste ?','Elle peut l’essayer dans la cabine.',
      ['Dans la cabine','cabine-essayage'],['Dans le couloir','couloir'],['Dans la salle d’attente','salle-dattente']],
    register,
    ['Que fait la cliente à la fin ?','Elle dit au revoir.',goodbye,hello,['Elle lit un livre.','lire']],
  ]],
]

export function conversationPool(seed=0):Pool {
  const index=Math.abs(seed)%discussions.length
  const rng=createRng(seed)
  const formats=['qcm_texte','qcm_image','lignes'] as const
  const questions=discussions[index][3].map(([prompt,answer,...options],i)=>{
    const images=shuffle(rng,options.map(([text,file],j)=>({
      text,correct:j===0,image:file.startsWith('/') ? file : '/lib/images/grammaire/fle/'+(file.includes('/') ? file : 'lexique/'+file)+'.webp',
    })))
    return {prompt,answer,initial:formats[i%3],images,choices:images.map(({text,correct})=>({text,correct}))}
  })
  return {key:'salutations-dialogue-'+index,questions,defaults:questions.map((_,i)=>i)}
}

type Clip = { art:string, label:string, src:string }
function clip(code:string, art:string, label:string):Clip {
  const [track,part]=code.split('-')
  return {art:'bb-a11-'+code+'-'+art,label,
    src:'/lib/audio/grammaire/co/bonjour/a11/piste-'+track+'-extrait-'+part+'.mp3'}
}
const friends=clip('020-1','deux-amies-se-saluent-sur-un-trottoir','Deux amies se saluent.')
const greeting=clip('020-2','deux-adultes-se-saluent-dune-poignee-de-main','Deux adultes se disent bonjour.')
const goodbyeClip=clip('020-5','deux-personnes-se-disent-au-revoir-dans-la-rue','Deux adultes se disent au revoir.')
const market=clip('107-1','une-cliente-fait-ses-achats-a-un-etal-de-fruits','Une cliente demande du raisin.')
const bakery=clip('107-2','un-pere-et-son-enfant-parlent-a-la-boulangere','Un père et son enfant achètent du pain.')
const distractors=['bb-a11-029-1-un-eleve-pose-une-question-a-son-professeur','bb-a12-030-1-une-patiente-parle-au-medecin-avant-lexamen']

export function listeningSet(seed=0) {
  const rng=createRng(seed)
  const clips=shuffle(rng,[friends,seed%2 ? goodbyeClip : greeting,market,bakery])
  const pictures=shuffle(rng,[...clips.map(c=>c.art),...distractors])
  return {clips,pictures}
}
