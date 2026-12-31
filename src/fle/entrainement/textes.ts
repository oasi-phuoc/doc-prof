import { contexts } from './contextes-mots'
import { createRng, shuffle } from '@/math/rng'
import { describe, type Card } from './lexique'
import { contextes } from '../scenarios/contextes'
import { familyStory } from './textes-famille'
import { identityStories } from './textes-identite'
import { familyWords } from './famille'
import examples from './exemples-a1.json'
import targeted from './exemples-temps.json'
import complements from './complements.json'
import examplesA2 from './exemples-a2.json'

const alternatives = new Map<string,string[]>(Object.entries(examples))
for (const [word,phrases] of Object.entries(examplesA2)) {
  alternatives.set(word,[...(alternatives.get(word) ?? []),...phrases])
}
for (const [word, phrases] of Object.entries(complements)) {
  if (phrases.length > 2 && !alternatives.has(word)) alternatives.set(word, phrases.slice(2))
}
const descriptionPhrases:Record<string,string[]>={
  'à gauche de':['La porte est ~ la fenêtre.','Assieds-toi ~ Lina.','Le café est ~ la poste.','Sa photo est ~ mon nom.'],
  'à droite de':['La lampe est ~ mon lit.','Paul marche ~ Nora.','La clé est ~ la tasse.','Je travaille ~ Léa.'],
  'dans':['Je range le sac ~ le coffre.','Le lait est ~ le frigo.','Sami entre ~ le bus.','Mes clés sont ~ ma poche.'],
  'sur':['Il pose son verre ~ la table.','Le chat dort ~ le lit.','Ma veste est ~ la chaise.','Tu écris ~ la feuille.'],
  'sous':['Le chien dort ~ le banc.','Je cherche ~ la table.','La balle roule ~ le lit.','Il attend ~ un arbre.'],
  'au-dessus de':['Le miroir est ~ la table.','Un avion passe ~ la ville.','La lampe est ~ mon bureau.','Le titre est ~ la photo.'],
  'au-dessous de':['Le nom est ~ la photo.','La date est ~ ma signature.','La ligne est ~ mon nom.','Le magasin est ~ mon appartement.'],
  devant:['Nora attend ~ la gare.','Je suis ~ la porte.','Mon bus passe ~ la poste.','Tu marches ~ moi.'],
  derrière:['La cour est ~ la maison.','Le chat dort ~ le rideau.','Il arrive ~ moi.','Je regarde ~ la porte.'],
  entre:['Je marche ~ mes amis.','Le parc est ~ deux rues.','La clé tombe ~ les sièges.','Lina est ~ Paul et Noé.'],
  'à côté de':['Elle habite ~ la gare.','Il marche ~ son frère.','Le banc est ~ la fontaine.','Mon sac est ~ la porte.'],
  'en haut':['Je dors ~.','Le titre est ~.','Tu signes ~.','Sa chambre est ~.'],
  'en bas':['Je reste ~.','Le bureau est ~.','Tu écris ~.','Il attend ~.'],
  ici:['Je travaille ~.','Tu habites ~ ?','Lina est ~.','Pose ton sac ~.'],
  'là-bas':['Je vais ~.','Regarde ~.','Mon frère travaille ~.','Le marché est ~.'],
}
for(const w of ['mince','doux','souriant']) descriptionPhrases[w]=['Mon ami est ~.','Il est très ~.','Son frère est ~.','Cet homme est ~.']
for(const w of ['courts','longs','bouclés','frisés']) descriptionPhrases['les cheveux '+w]=['Il a ~.','Tu as ~ ?','Elle a ~.','Nous avons ~.']

// Une carte littérale peut inclure son article, par exemple « les cheveux ».
// Choisir le contexte du sous-thème avant d’appliquer les règles générales.
const themed=new Map(Object.entries(targeted))
export function phrases(c:Card):string[] {
  if (familyWords.has(c.word) && c.phrase) return [c.phrase,...(alternatives.get(c.word) ?? [])]
  const examples=themed.get(c.word)
  if (examples) return examples
  if (c.example) {
    const extra=descriptionPhrases[c.word]
    if (extra) return [c.example,...extra]
    // Même adjectif que dans une autre leçon, même banque et mêmes couleurs.
    const known=describe({word:c.word})
    if(known.phrase) return phrases(known)
  }
  if (c.literal && c.phrase) return [c.phrase]
  return [...new Set([c.phrase,...(alternatives.get(c.word) ?? []),...contexts(c)])].filter((x):x is string=>!!x && x.includes('~'))
}

export function example(c:Card,seed:number) {
  const pool = phrases(c)
  return pool[seed%pool.length] ?? ''
}

// Une situation de classe par texte. Chaque support comporte deux prises de
// parole qui utilisent les cartes du sous-thème, puis une action à réaliser.
export const frames = [
  ['Le message vocal','Je prépare une sortie %lieu. J’écoute le début du message de ma classe.','La voix de ma camarade continue.','Je rappelle le groupe pour confirmer ma venue.'],
  ['Le carnet de sortie','Nous sommes %lieu. Je note ce que je vois et ce que j’entends.','Je tourne la page et je continue.','Ce soir, je colle une photo à côté de mes notes.'],
  ['La radio de la classe','Notre émission commence. Le premier groupe lit ses exemples.','Le deuxième groupe prend le micro.','À la fin, les auditeurs posent leurs questions.'],
  ['Les bulles de la bande dessinée','Nous dessinons une histoire. Voici les paroles du premier personnage.','Dans la dernière case, un autre personnage répond.','Je dessine les deux personnages dans mon cahier.'],
  ['Le jeu de mime','Nous jouons en équipes. Une personne mime ces phrases.','Nous changeons de rôle. Voici les nouvelles phrases.','Un point par mot trouvé. Nous comptons les points.'],
  ['Une visite en images','Notre groupe prend des photos %lieu. Voici les premières légendes.','Nous ajoutons les légendes des autres photos.','Nous envoyons notre album à une autre classe.'],
  ['Le premier jour','Je dois %action. Je demande des exemples à une amie.','Elle m’envoie la suite par message.','Maintenant, je peux essayer sans son aide.'],
  ['Un film sans le son','Nous regardons un film en classe. Je lis les premiers sous-titres.','Après une pause, je lis la suite.','Le professeur remet le son. Je vérifie les mots.'],
  ['La chasse aux mots','Dans la cour, je trouve une enveloppe bleue. Elle contient quatre indices.','Sous un banc, une enveloppe jaune donne la suite.','Avec les réponses, je peux ouvrir le coffre du jeu.'],
  ['Une répétition au théâtre','Sur scène, un élève lit son rôle.','Derrière le rideau, une autre élève répète ses phrases.','Le rideau se lève. Le spectacle commence.'],
  ['Avant le rendez-vous','Demain, je vais %lieu. Je relis les exemples de mon cours.','Pour me préparer, je répète aussi ces phrases.','Je range mon carnet dans mon sac pour demain.'],
  ['Les cartes de révision','Je prépare des cartes pour ma voisine. Sur les cartes vertes, j’écris des exemples.','Sur les cartes orange, je note les autres phrases.','Ma voisine lit les cartes et me pose des questions.'],
  ['Le journal de la semaine','Notre journal présente les mots de la semaine. Voici les exemples du lundi.','Le vendredi, nous ajoutons une deuxième série.','Nous imprimons la page et la distribuons aux familles.'],
  ['Une séance de dessin','Je travaille à deux. Je lis les phrases et mon voisin dessine.','Cette fois, je dessine et mon voisin lit.','Nous comparons les dessins avec les phrases.'],
  ['Les deux affiches','Pour la journée portes ouvertes, notre classe prépare une affiche.','Une autre classe apporte sa propre affiche.','Nous plaçons les deux affiches à l’entrée.'],
  ['Le défi de mémoire','Je lis ces phrases pendant une minute.','Je cache la feuille. Mon partenaire lit la suite.','Combien de mots puis-je écrire de mémoire ?'],
  ['Le cours à distance','Je suis à la maison. Je lis les messages du professeur sur mon écran.','Dans le groupe, un élève ajoute ses exemples.','Je réponds avec un message vocal.'],
  ['La boîte à histoires','À la bibliothèque, je tire quatre papiers dans une boîte. Je lis les phrases.','Mon amie tire quatre autres papiers.','Nous inventons une petite histoire avec ces mots.'],
  ['Une aide pour la classe','Nous apprenons à %action. Je prépare une fiche avec des exemples.','Ma voisine complète la fiche.','Nous la donnons à un élève qui a manqué le cours.'],
  ['Le dernier atelier','Nous passons à la première table. Une élève nous lit ses phrases.','À la deuxième table, un élève nous donne la suite.','Avant de partir, je choisis trois mots à revoir.'],
] as const

type Gap = {card:Card, phrase:string, answer:string}

function classroom(unit:string,cards:Card[],seed:number,variant:number,quantity:number) {
  const [where,action] = unit==='salutations' ? ['en classe','saluer une personne'] : unit==='identite' ? ['au secrétariat','me présenter'] :
    contextes[unit as keyof typeof contextes]
  const fill = (s:string)=>s.replace('%lieu',where).replace('%action',action)
  const [title,opening,transition,ending] = frames[variant].map(fill)
  const selected = shuffle(createRng(seed+variant*15817),cards).slice(0,quantity)
  const lines:Gap[] = selected.map((card,i)=>{
    const pool = alternatives.get(card.word)?.filter(s=>s.includes('#') && card.plural)
    const plural = pool?.length && (i+variant)%3===0
    return plural ? {card,phrase:pool[(seed+i)%pool.length].replace('#','~'),answer:card.plural.slice(4)}
      : {card,phrase:example(card,seed+i+variant),answer:card.bare}
  })
  return {title,opening,transition,ending,lines}
}

// Lorsqu’une sélection personnalisée ne couvre pas un récit, le sélecteur
// doit annoncer le titre du texte de remplacement réellement imprimé.
export function clozeTitles(unit:string,cards:Card[]) {
  return frames.map(([title],i)=>unit==='identite' ? identityStories(cards,i,0)?.title ?? title : familyStory(unit,cards,i,0,8,example)?.title ?? title)
}

export function cloze(unit:string,cards:Card[],seed:number,choice?:number,quantity=8) {
  const variant = choice != null && frames[choice] ? choice : seed%frames.length
  const story = (unit==='identite' && identityStories(cards,variant,seed,quantity)) ||
    familyStory(unit,cards,variant,seed,quantity,example) || classroom(unit,cards,seed,variant,quantity)
  const {title,opening,transition,ending,lines} = story
  const gaps = lines.map(({phrase,card},index)=>{
    const [before,after] = phrase.split('~')
    return {before,after,index,image:card.image}
  })
  const answers = lines.map(l=>l.answer)
  const bank = shuffle(createRng(seed+319),lines.map(l=>l.card.label))
  let half = Math.ceil(gaps.length/2)
  if (!transition) {
    while (half < gaps.length && !/[.!?]$/.test(gaps[half-1].after)) half++
  }
  return {title,opening,transition,ending,labels:lines.map(l=>l.card.label),paragraphs:[gaps.slice(0,half),gaps.slice(half)].filter(p=>p.length),answers,bank}
}
