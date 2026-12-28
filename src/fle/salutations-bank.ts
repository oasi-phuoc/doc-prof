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
export const exchangeCapacity=8
export const roleImage=(key:string)=>'/lib/images/grammaire/fle/roles/'+key+'.webp'

type Dialogue = [title:string,image:string,turns:string[],questions:[string,string][]]
export const discussions:Dialogue[] = [
  ['Un premier cours','inscription',[
    'Bonjour, Monsieur. Je suis Lina. C’est mon premier cours de français.',
    'Bonjour, Madame. Bienvenue ! Vous avez votre carte ?',
    'Oui, la voici. Le cours commence à quelle heure ?',
    'À 9 heures, dans la salle 3.',
    'Merci. Comment vous appelez-vous ?',
    'Je m’appelle Paul. Je travaille à l’accueil.',
    'Merci pour votre aide. Bonne journée !',
    'Bonne journée à vous aussi !',
  ],[
    ['Qui vient pour la première fois au cours ?','Lina.'],
    ['Comment Lina salue-t-elle Paul ?','Bonjour, Monsieur.'],
    ['Quel document Paul demande-t-il ?','La carte de Lina.'],
    ['Où et quand commence le cours ?','Dans la salle 3, à 9 heures.'],
    ['Les deux personnes se tutoient ou se vouvoient ? Relève un exemple.','Elles se vouvoient. Exemple · « Vous avez votre carte ? »'],
    ['Que dit Lina avant de partir ?','Merci pour votre aide. Bonne journée !'],
  ]],
  ['Deux amies au parc','piqueNiqueA2',[
    'Coucou, Nora ! Comment tu vas ?',
    'Salut, Léa ! Je vais bien, merci. Et toi ?',
    'Très bien ! Tu veux du jus de pomme ?',
    'Oui, merci. Tu restes encore un peu ?',
    'Non, je vais au travail à 14 heures.',
    'D’accord. On se retrouve ici demain ?',
    'Oui, à midi. À demain, Nora !',
    'À demain ! Bon courage !',
  ],[
    ['Qui dit « Coucou » ?','Léa.'],
    ['Comment va Nora ?','Elle va bien.'],
    ['Quelle boisson propose Léa ?','Du jus de pomme.'],
    ['Pourquoi Léa doit-elle partir ?','Elle va travailler à 14 heures.'],
    ['Les amies se tutoient ou se vouvoient ? Relève un exemple.','Elles se tutoient. Exemple · « Tu restes encore un peu ? »'],
    ['Quand vont-elles se revoir ?','Demain à midi.'],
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
    ['Qui propose son aide ?','Le vendeur.'],
    ['Que cherche la cliente ?','Une veste pour samedi.'],
    ['Quelle est la couleur de la veste ?','Elle est bleue.'],
    ['Où est la cabine ?','À gauche.'],
    ['La cliente tutoie ou vouvoie le vendeur ? Relève un exemple.','Elle le vouvoie. Exemple · « Merci, à vous aussi. »'],
    ['Que souhaite le vendeur à la cliente ?','Un bon week-end.'],
  ]],
]

type Clip = { art:string, label:string, src:string }
function clip(code:string, art:string, label:string):Clip {
  const [track,part]=code.split('-')
  return {art:'bb-a11-'+code+'-'+art,label,
    src:'/lib/audio/grammaire/co/bonjour/a11/piste-'+track+'-extrait-'+part+'.mp3'}
}
const friends=clip('020-1','deux-amies-se-saluent-sur-un-trottoir','Deux amies se saluent.')
const greeting=clip('020-2','deux-adultes-se-saluent-dune-poignee-de-main','Deux adultes se disent bonjour.')
const goodbye=clip('020-5','deux-personnes-se-disent-au-revoir-dans-la-rue','Deux adultes se disent au revoir.')
const market=clip('107-1','une-cliente-fait-ses-achats-a-un-etal-de-fruits','Une cliente demande du raisin.')
const bakery=clip('107-2','un-pere-et-son-enfant-parlent-a-la-boulangere','Un père et son enfant achètent du pain.')
const distractors=['bb-a11-029-1-un-eleve-pose-une-question-a-son-professeur','bb-a12-030-1-une-patiente-parle-au-medecin-avant-lexamen']

export function listeningSet(seed=0) {
  const rng=createRng(seed)
  const clips=shuffle(rng,[friends,seed%2 ? goodbye : greeting,market,bakery])
  const pictures=shuffle(rng,[...clips.map(c=>c.art),...distractors])
  return {clips,pictures}
}
