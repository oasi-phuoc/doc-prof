import { createRng, shuffle } from '@/math/rng'
import { series } from '../comprehension/practice'
import type { Options } from '../dossier/parcours'

export const clockTitles = {
  time:'Demander et indiquer l’heure',
  meeting:'Fixer l’heure d’un rendez-vous',
}
export type ClockReading = keyof typeof clockTitles

const hours = ['minuit','une heure','deux heures','trois heures','quatre heures','cinq heures',
  'six heures','sept heures','huit heures','neuf heures','dix heures','onze heures','midi']

function read(hour:number,minute:number) {
  if (minute===45) return hours[hour%12+1]+' moins le quart'
  const suffix = minute===30 ? (hour%12 ? ' et demie' : ' et demi')
    : minute===15 ? ' et quart' : minute===5 ? ' cinq' : minute===10 ? ' dix' : minute===20 ? ' vingt' : ''
  return hours[hour]+suffix
}

// Chaque ligne donne le lieu ou le motif et un exemple d’échange possible.
const dialogues = {
  time:[
    ['Dans le bus','Quelle heure est-il, s’il vous plaît ?'],
    ['Avec un ami','Tu as l’heure ?'],
    ['Au bureau','Vous avez l’heure ?'],
    ['À la maison','Il est quelle heure ?'],
    ['Dans la rue','Excusez-moi, quelle heure est-il ?'],
    ['Au café','Pardon, vous avez l’heure ?'],
    ['Avec une amie','Tu sais quelle heure il est ?'],
    ['À la gare','Quelle heure est-il ?'],
  ],
  meeting:[
    ['Devant le cinéma','On se retrouve à quelle heure ?','On se retrouve'],
    ['Un café avec Léa','On se voit à quelle heure ?','On se voit'],
    ['Chez le médecin','Mon rendez-vous est à quelle heure ?','Votre rendez-vous est'],
    ['À la gare','À quelle heure on se retrouve ?','On se retrouve'],
    ['Une visite chez un ami','Je passe à quelle heure ?','Tu peux passer'],
    ['Chez le coiffeur','À quelle heure puis-je venir ?','Vous pouvez venir'],
    ['Un appel avec Marc','Je t’appelle à quelle heure ?','Appelle-moi'],
    ['Une sortie à vélo','On part à quelle heure ?','On part'],
    ['Une visite au garage','Je viens à quelle heure ?','Venez'],
    ['Un rendez-vous au parc','À quelle heure on se voit ?','On se voit'],
  ],
}

// Pour chaque personne, deux créneaux. Un seul horaire est commun.
// Une demi-heure d’écart au maximum, sans passer de midi à minuit.
function disponibilites(clock:string,index:number) {
  const [h,m]=clock.split(':').map(Number)
  const minutes=(h<8?h+12:h)*60+m
  const format=(t:number)=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')
  const avant=format(minutes-15)
  const apres=format(minutes+15)
  const duo=(autre:string,first:boolean)=>first?[format(minutes),autre]:[autre,format(minutes)]
  return [duo(avant,index%2===0),duo(apres,index%4<2)]
}

export function clockPractice(options:Options) {
  const {clockReading:mode='time',draw=0,practiceQuantity=5}=options
  const rng=createRng(draw)
  const scenes=shuffle(rng,dialogues[mode])
  // Commencer par cinq lectures différentes, puis changer d’heure à chaque série.
  const minutes=shuffle(rng,[5,10,20])
  const groups=[0,15,30,45,-1].map((m,i)=>shuffle(rng,hours.flatMap((_,h)=>{
    if (mode==='meeting' && (h===0 || h===5)) return []
    const minute=m===-1 ? minutes[h%3] : m
    const clock=String(h).padStart(2,'0')+':'+String(minute).padStart(2,'0')
    const time=read(h,minute)
    const [scene,question,start]=scenes[(h+i)%scenes.length]
    const context=h===0 ? 'La nuit, à la maison' : scene+((h===11 && minute===45 || h===12) ? ' · Le jour' : '')
    return [{clock,context,question:h===0?'Quelle heure est-il ?':question,
      answer:mode==='time' ? 'Il est '+time+'.' : start+' à '+time+'.'}]
  })))
  const comparer=mode==='meeting' && options.compareClocks
  const ordre=shuffle(rng,[0,1,2,3])
  const rows=groups[0].flatMap((_,i)=>groups.map(group=>group[i])).map((r,i)=>({
    ...r,slots:comparer?disponibilites(r.clock,ordre[i%4]):undefined,
  }))
  const bank=series((comparer?'disponibilites/':'cadrans/')+mode+'/'+draw,rows,Math.max(1,practiceQuantity),
    ['Situation','Question','Réponse'],r=>[r.context,r.question,r.answer],
    (r,[context,question,answer])=>({...r,context,question,answer}))
  bank.pool.preview=([context,question,answer],i)=>[rows[i].slots?.map(d=>d.join(' ou ')).join(' / ')??rows[i].clock,context,question,answer].join(' · ')
  return bank
}
