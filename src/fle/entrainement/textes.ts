import { contexts } from './contextes-mots'
import { createRng, shuffle } from '@/math/rng'
import { describe, type Card } from './lexique'
import { contextes } from '../scenarios/contextes'
import { familyStory } from './textes-famille'
import { identityStories, storyWithGaps } from './textes-identite'
import timeTexts from './textes-temps.json'
import descriptionTexts from './textes-description.json'
import { familyWords } from './famille'
import examples from './exemples-a1.json'
import targeted from './exemples-temps.json'
import descriptions from './exemples-description.json'
import complements from './complements.json'
import examplesA2 from './exemples-a2.json'

const alternatives = new Map<string,string[]>(Object.entries(examples))
for (const [word,phrases] of Object.entries(examplesA2)) {
  alternatives.set(word,[...(alternatives.get(word) ?? []),...phrases])
}
for (const [word, phrases] of Object.entries(complements)) {
  if (phrases.length > 2 && !alternatives.has(word)) alternatives.set(word, phrases.slice(2))
}
// Les anciens lexiques imprimés utilisaient la locution entière.
const descriptionPhrases:Record<string,string[]>={}
for(const w of ['courts','longs','bouclés','frisés']) descriptionPhrases['les cheveux '+w]=['Il a ~.','Tu as ~ ?','Elle a ~.','Nous avons ~.']

// Une carte littérale peut inclure son article, par exemple « les cheveux ».
// Choisir le contexte du sous-thème avant d’appliquer les règles générales.
const themed=new Map(Object.entries({ ...targeted, ...descriptions }))
export function phrases(c:Card):string[] {
  if ((familyWords.has(c.word) || c.word==='le couple') && c.phrase) return [c.phrase,...(alternatives.get(c.word) ?? [])]
  const examples=c.word==='gris' && !c.literal ? undefined : themed.get(c.word)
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
type Story = {title:string,opening:string,transition:string,ending:string,lines:Gap[],clocks?:Map<string,string>}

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

const descriptionStories=new Map(Object.entries(descriptionTexts))
const timeStories=new Map(Object.entries(timeTexts))
function thematicStory(unit:string,cards:Card[],variant:number,seed:number,quantity:number,revision:1|2) {
  const timed=revision===2 && timeStories.get(unit)?.[variant]
  if(timed) {
    const [title,source,ending]=timed
    // Les durées restent des secteurs colorés. Chaque heure du récit a son
    // propre cadran, y compris lorsque le professeur réduit le nombre de trous.
    const clocks=new Map<string,string>()
    const body=source.replace(/\{([^{}]+)@(\d{2}:\d{2})\}/g,(_,word:string,time:string)=>{
      clocks.set(word,time)
      return '{'+word+'}'
    })
    const story=storyWithGaps([title,'',body,ending],cards,seed,quantity)
    if(story) return {...story,clocks}
    // Une sélection libre peut se limiter aux cartes facultatives.
    const lines=shuffle(createRng(seed+variant*15817),cards).slice(0,quantity).map((card,i)=>({
      card,phrase:example(card,seed+i+variant),answer:card.bare,
    }))
    return {title:'Mes phrases sur le temps · '+(variant+1),opening:'',transition:'',ending:'',lines}
  }
  if(unit==='identite') return identityStories(cards,variant,seed,quantity)
  const story=descriptionStories.get(unit)?.[variant]
  if(story) {
    const [title,body,ending]=story
    return storyWithGaps([title,'',body,ending],cards,seed,quantity)
  }
  return familyStory(unit,cards,variant,seed,quantity,example)
}

// Lorsqu’une sélection personnalisée ne couvre pas un récit, le sélecteur
// doit annoncer le titre du texte de remplacement réellement imprimé.
export function clozeTitles(unit:string,cards:Card[],revision:1|2=2) {
  return frames.map(([title],i)=>thematicStory(unit,cards,i,0,8,revision)?.title ?? title)
}

export function cloze(unit:string,cards:Card[],seed:number,choice?:number,quantity=8,revision:1|2=2) {
  const variant = choice != null && frames[choice] ? choice : seed%frames.length
  const story:Story = thematicStory(unit,cards,variant,seed,quantity,revision) || classroom(unit,cards,seed,variant,quantity)
  const {title,opening,transition,ending,lines} = story
  const gaps = lines.map(({phrase,card},index)=>{
    const [before,after] = phrase.split('~')
    const clock=story.clocks?.get(card.bare)
    return {before,after,index,image:card.image,clock}
  })
  const answers = lines.map(l=>l.answer)
  const bank = shuffle(createRng(seed+319),lines.map(l=>l.card.label))
  let half = Math.ceil(gaps.length/2)
  if (!transition) {
    while (half < gaps.length && !/[.!?]$/.test(gaps[half-1].after)) half++
  }
  return {title,opening,transition,ending,labels:lines.map(l=>l.card.label),paragraphs:[gaps.slice(0,half),gaps.slice(half)].filter(p=>p.length),answers,bank}
}
