import type { Question } from '../comprehension/questions'
import { flePicture } from '../vocabulaire/dessins'
import { timeThemes } from '../vocabulaire/temps'

const hours = ['midi','une','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze',
  'douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt','vingt et une','vingt-deux','vingt-trois']
const minutes = ['', 'cinq','dix','quinze','vingt','vingt-cinq','trente','trente-cinq',
  'quarante','quarante-cinq','cinquante','cinquante-cinq']
const dials = new Map<string,string>()
// Les mêmes aiguilles indiquent 6 h 45, 18 h 45 et « sept heures moins le quart ».
for (const [h,word] of hours.entries()) {
  const hour = h%12
  const base = hour===0 ? 'midi' : hours[hour] + (hour===1 ? '-heure' : '-heures')
  const label = h===0 ? 'midi' : word + (h===1 || h===21 ? ' heure' : ' heures')
  for (const [i,minute] of minutes.entries()) {
    const image = '/lib/images/vocabulaire/heure-horloge/' + base + (minute ? '-'+minute : '') + '.webp'
    dials.set(label + (minute ? ' '+minute : ''),image)
    if (h) {
      dials.set(h+' h '+String(i*5).padStart(2,'0'),image)
      if (!i) dials.set(h+' h',image)
    }
    if (i===3) dials.set(label+' et quart',image)
    if (i===6) dials.set(label+(h===0 ? ' et demi' : ' et demie'),image)
    if (i>=8) {
      const next = hour===11 ? 'midi' : hours[hour+1] + (hour===0 ? ' heure' : ' heures')
      dials.set(next+' moins '+(i===9 ? 'le quart' : minutes[12-i]),image)
    }
  }
}

const cards = new Map<string,string>()
// Reprendre les repères numérotés des fiches de vocabulaire pour les jours et les mois.
for (const {word,image} of [...timeThemes.dateInvitation.cards,...timeThemes.mois.cards]) {
  cards.set(word,image)
}
for (const [folder,words] of Object.entries({
  'temps-calendrier':['printemps','été','automne','hiver','matin','après-midi','soir','nuit'],
  sports:['basket','tennis','football'],
  fruits:['citron','fraise','pomme'],
})) {
  for (const word of words) cards.set(word,flePicture('/lib/images/vocabulaire/'+folder+'/'+word+'.webp'))
}

function timePicture(text:string) {
  const value=text.toLowerCase().replace(/^(?:au |en |le |la |l’|à |vers |après )/,'')
  return cards.get(value) ?? dials.get(value.replace(/(\d+) heures?\b/,'$1 h'))
}

export function timeChoices(q:Question):Question {
  if (q.images || q.choices.length!==3 || /combien de temps|durée/i.test(q.prompt)) return q
  const images=q.choices.map(c=>({...c,image:timePicture(c.text)}))
  if (images.some(c=>!c.image) || new Set(images.map(c=>c.image)).size!==3) return q
  return {...q,images}
}
