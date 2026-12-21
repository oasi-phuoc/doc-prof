import { flePicture } from '../vocabulaire/dessins'
import { question, type Question } from '../comprehension/questions'
import cards from './reperes.json'
import { visual } from './visual'

const folder = '/lib/images/grammaire/fle/lectures/ce/'
const vocabulary = '/lib/images/vocabulaire/'
const lexicon = '/lib/images/grammaire/fle/lexique/'
const parcours = '/lib/images/grammaire/fle/parcours/a2-mot-'

// Les associations sont locales à la CE. Une même préposition peut désigner
// des objets très différents suivant le document lu.
const locations:Record<string,string> = {
  'dans la boîte':'question-boite', 'dans une enveloppe':'question-enveloppe', 'sur la porte':'question-porte',
}
const captions:Record<string,string> = {
  'sous la photo':'legende-photo', 'au dos du livre':'legende-livre', 'sur une porte':'legende-porte',
}
const drawings:Record<string,string> = {
  'roux':lexicon+'roux', 'blonds':lexicon+'blond', 'bruns':lexicon+'brun',
  'très impatient':lexicon+'impatient', 'très poli':lexicon+'poli', 'très timide':lexicon+'timide',
  'l’hiver':'temps-calendrier/hiver', 'l’automne':'temps-calendrier/automne', 'l’été':'temps-calendrier/été',
  'le printemps':'temps-calendrier/printemps', 'au printemps':'temps-calendrier/printemps',
  'en barquettes':folder+'tomates-barquette', 'au kilo':folder+'tomates-kilo', 'à la pièce':folder+'tomates-piece',
  'tousser':folder+'tousser', 'éternuer':folder+'eternuer', 'bâiller':folder+'bailler',
  'au groupe du matin':lexicon+'matin', 'au groupe du soir':lexicon+'soir', 'au groupe de l’après-midi':lexicon+'apres-midi',
  'à allumer la lumière':'maison/lumière', 'à ouvrir la porte':'maison/porte', 'à fermer les rideaux':parcours+'rideau',
  'une entreprise':'/lib/images/grammaire/fle/roles/entreprise', 'une classe':lexicon+'salle-de-classe',
  'une famille':'famille-personnes/famille', 'à la bibliothèque':'ville/bibliotheque',
  'celui du clown':'metiers/clown', 'celui du magicien':'metiers/magicien', 'celui du violoniste':'metiers/violoniste',

  'de l’aide':folder+'aide', 'à un échange':folder+'echange', 'le centre':folder+'centre',
  'une lettre':folder+'lettre', 'un plan':folder+'plan-quartier', 'un plan de quartier':folder+'plan-quartier',
  'un plan de ville':folder+'plan-quartier', 'un plan de la ville':folder+'plan-quartier',
  'une liste de courses':folder+'liste-courses', 'une photo':parcours+'photo',
  'un gâteau':'desserts/gâteau', 'une salade':'aliments/salade-composée', 'une soupe':'aliments/soupe',
  'un peigne':lexicon+'peigne', 'une écharpe':parcours+'echarpe', 'un chapeau':'vetements/chapeau',
  'livre':parcours+'livre', 'examen':lexicon+'examen', 'cahier':parcours+'cahier',
  'une tarte':lexicon+'tarte', 'une pomme':lexicon+'pomme', 'une brioche':lexicon+'brioche',
  'les croissants':lexicon+'croissant', 'les tartes':lexicon+'tarte', 'les macarons':'desserts/macaron',
  'les cheveux':'corps/cheveux', 'le menton':'corps/menton', 'les oreilles':'corps/oreille',
  'un cabinet médical':lexicon+'medecin', 'une pharmacie':lexicon+'pharmacie', 'une école':'ville/école',
  'à la porte':'maison/porte', 'sur le site internet':'technologie/internet', 'au comptoir':'ville/comptoir',
  'un bracelet':'accessoires/bracelet', 'un plâtre':lexicon+'platre', 'une montre':lexicon+'montre',
  'sur un bateau':parcours+'bateau', 'sur la colline':parcours+'colline', 'sur un toit':'maison/toit',
  'devant l’immeuble':lexicon+'immeuble', 'à la gare':'ville/gare', 'dans le studio':lexicon+'studio',
  'le pain':lexicon+'pain', 'la viande':'aliments/viande', 'le fromage':parcours+'fromage',
  'un jardin':'maison/jardin', 'un lac':lexicon+'lac', 'un parking':lexicon+'parking',
  'des comprimés':lexicon+'comprime', 'du sirop':lexicon+'sirop', 'du savon':parcours+'savon',
  'le savon':parcours+'savon', 'le dentifrice':lexicon+'dentifrice', 'les brosses à dents':lexicon+'brosse-a-dents',
  'le matin':lexicon+'matin', 'l’après-midi':lexicon+'apres-midi', 'le soir':lexicon+'soir', 'la nuit':lexicon+'nuit',
  'un message':'technologie/sms', 'un colis':'argent-administration/colis', 'une facture':parcours+'facture',
  'à une facture':parcours+'facture', 'à un trajet en bus':'transports/bus',
  'la mairie':lexicon+'mairie', 'le club sportif':parcours+'salle-de-sport', 'le journal du quartier':'objets/journal',
  'la poste':parcours+'poste', 'le musée':parcours+'musee', 'un prix':parcours+'prix', 'un billet':parcours+'billet',
  'à la réception':'voyage/reception', 'au parking':lexicon+'parking', 'au restaurant':lexicon+'restaurant',
  'le guide':'/lib/images/tcf/catalogue/metiers/guide-touristique', 'un enfant':'famille-personnes/enfant',
  'le chauffeur':'metiers/chauffeur', 'téléphoner':'actions/telephoner', 'écrire une lettre':'actions/ecrire',
  'prendre le train':lexicon+'train', 'une enveloppe':parcours+'enveloppe', 'un saladier':parcours+'saladier',
  'un calendrier':parcours+'calendrier', 'un réveil':lexicon+'reveil', 'un panier de courses':parcours+'panier',
  'un téléphone':parcours+'telephone', 'une carte de débit':parcours+'carte-bancaire',
  'à la maison':'maison/maison', 'au magasin':'ville/magasin', 'à l’école':'ville/école',
  'à la poste':parcours+'poste', 'à la pharmacie':lexicon+'pharmacie', 'au musée':parcours+'musee',
  'à la piscine':lexicon+'piscine', 'au bureau':lexicon+'bureau', 'dans la cuisine':lexicon+'cuisine',
  'à la commune':lexicon+'mairie', 'à la salle de sport':parcours+'salle-de-sport',
}

export const readingKey = (text:string) => text.toLowerCase().replace(/\.$/,'')
const labels:Record<string,string>[] = Object.values(cards)
const counts:Record<string,string> = {
  'une':'1','un':'1','deux':'2','trois':'3','quatre':'4','cinq':'5',
  'une autre boisson':'1','deux autres boissons':'2','trois autres boissons':'3',
  'une seule fois':'1','deux fois':'2','trois fois':'3',
}

export function readingPictures(q:Question) {
  const files=q.choices.map(choice=>{
    const key=readingKey(choice.text)
    if(q.prompt==='Où reste la question ?' && locations[key]) return folder+locations[key]+'.webp'
    if(q.prompt==='Où doit se trouver la légende ?' && captions[key]) return folder+captions[key]+'.webp'
    const stem=drawings[key]
    if(stem) return flePicture((stem.startsWith('/')?stem:vocabulary+stem)+'.webp')
    if(counts[key] && /^Combien/.test(q.prompt)) return visual(counts[key])
    // Les heures se lisent sur 24 heures pour distinguer matin et soir.
    if (/\d+\s*h\b/.test(key)) return
    return choice.image ?? visual(key)
  })
  if(files.every(Boolean) && new Set(files).size===3) return files
}

// Ces lectures ont des questions ouvertes et un repérage de passages.
// Un choix illustré facultatif conserve la réponse rédigée et le format initial.
const alternatives:Record<string,[string,string,string]> = {
  'Combien de boissons faut-il encore apporter ?':['Une autre boisson.','Deux autres boissons.','Trois autres boissons.'],
  'Quel bâtiment accueille le sport ?':['Le bâtiment B.','Le bâtiment A.','Le bâtiment C.'],
  'Combien y a-t-il d’invités ?':['Douze.','Dix.','Quatorze.'],
  'De quelle ville vient le vol ?':['De Tunis.','De Genève.','De Paris.'],
  'Quel spectacle est annulé ?':['Celui du clown.','Celui du magicien.','Celui du violoniste.'],
  'Quel défaut est déjà noté ?':['Une rayure à gauche.','Une bosse à droite.','Une vitre cassée.'],
  'Quand a lieu le film ?':['Samedi soir.','Samedi matin.','Dimanche soir.'],
  'Où la personne a-t-elle déjà aidé ?':['À la bibliothèque.','À la pharmacie.','À la gare.'],
}

export function readingOptions(q:Question) {
  const options=alternatives[q.prompt]
  if(q.choices.length || !options || options[0]!==q.answer) return q
  return {...q,choices:question([q.prompt,...options],'').choices}
}

export function illustrateReading(q:Question):Question {
  if(q.images) return q
  const candidate=readingOptions(q)
  if(candidate.choices.length!==3) return q
  const keys=candidate.choices.map(c=>readingKey(c.text))
  const group=labels.find(entries=>keys.every(key=>Object.hasOwn(entries,key)))
  const files=readingPictures(candidate) ?? (group && keys.map(key=>group[key]))
  if(!files || new Set(files).size!==3) return q
  return {...q,images:candidate.choices.map((choice,i)=>({...choice,image:files[i]}))}
}
