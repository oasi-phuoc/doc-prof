import { shuffle } from '@/math/rng'
import { cycle, fetes, programmes } from '../programmesSaisons'
import { cardRows, type Card, type Random, type Source } from './cards'
import type { Format } from './formats'

const times=[...cycle,...fetes]
const words=['au','en','à']
// Deux temps forts et une fête. Les images et les formes viennent des cartes du lexique.
const year=[
  ['Le quartier','printemps,jardiner,jardine','été,nager,nage','Noël,décorer la rue,décore la rue'],
  ['Le club de sport','printemps,courir,court','été,nager,nage','Pâques,marcher,marche'],
  ['Les sorties','printemps,visiter la ferme,visite la ferme','automne,ramasser des feuilles,ramasse des feuilles','Noël,voir un spectacle,voit un spectacle'],
  ['Les loisirs','printemps,faire du vélo,fait du vélo','hiver,skier,skie','le Nouvel An,danser,danse'],
  ['Le jardin','printemps,semer des fleurs,sème des fleurs','été,arroser,arrose','la Saint-Valentin,offrir des roses,offre des roses'],
  ['La cuisine','printemps,faire une salade,fait une salade','automne,cuisiner une soupe,cuisine une soupe','Noël,faire des biscuits,fait des biscuits'],
  ['Les vacances','printemps,aller à la campagne,va à la campagne','été,camper,campe','Pâques,voir les cousins,voit les cousins'],
  ['La musique','printemps,chanter,chante','hiver,jouer du piano,joue du piano','le Nouvel An,aller au bal,va au bal'],
  ['Le centre de loisirs','printemps,faire du sport,fait du sport','automne,peindre,peint','Pâques,chercher les œufs,cherche les œufs'],
  ['Les voyages','printemps,visiter Paris,visite Paris','été,aller à la mer,va à la mer','Noël,rentrer à la maison,rentre à la maison'],
  ['Les ateliers','printemps,dessiner,dessine','automne,prendre des photos,prend des photos','la Saint-Valentin,écrire une carte,écrit une carte'],
  ['En famille','printemps,faire un pique-nique,fait un pique-nique','hiver,faire de la luge,fait de la luge','Noël,ouvrir les cadeaux,ouvre les cadeaux'],
  ['La classe','printemps,visiter le zoo,visite le zoo','automne,lire des contes,lit des contes','Pâques,décorer des œufs,décore des œufs'],
]
function schedule([title,...events]:string[]):Card{
  return {title,details:events.map(event=>{
    const [name,hint,action]=event.split(',')
    const time=times.find(t=>t.nom===name)!
    return {image:time.image,caption:'word' in time?time.word:time.nom,hint,
      prompt:'On '+action+' ….',answer:time.quand}
  })}
}
const cards=year.map(schedule)
function sentence(action:string,time:string){
  const [answer,...rest]=time.split(' ')
  return {answer,prompt:action+' … '+rest.join(' ')+'.'}
}
const bank=programmes.flatMap(p=>[sentence(p.action,p.depart.quand),sentence(p.autre,p.carte.quand)])
function alternate(rng:Random){
  const groups=words.map(w=>shuffle(rng,bank.filter(r=>r.answer===w)))
  const rows=[]
  while(groups.some(g=>g.length)){
    for(const g of shuffle(rng,groups))if(g.length)rows.push(g.pop()!)
  }
  return rows
}
const actions=['On danse','On joue','On chante','On voyage','On marche','On cuisine']
export function seasonRows(format:Format,rng:Random):Source{
  const base={words,example:'La piscine ouvre en été. (le printemps) → La piscine ouvre au printemps.',
    model:cards[0],followup:'Complétez le calendrier avec le nom des deux saisons et de la fête.'}
  if(format==='relier')return {...base,rows:shuffle(rng,times).map(t=>({image:t.image,prompt:t.nom,answer:t.quand}))}
  if(format==='intrus'){
    const rows=shuffle(rng,bank)
    return {...base,rows:Array.from({length:Math.floor(rows.length/3)},(_,i)=>{
      const [a,b,c]=rows.slice(i*3,i*3+3)
      const answer=c.prompt.replace('…',shuffle(rng,words.filter(w=>w!==c.answer))[0])
      const choices=shuffle(rng,[a.prompt.replace('…',a.answer),b.prompt.replace('…',b.answer),answer])
      return {prompt:'Groupe '+(i+1),choices,answer}
    })}
  }
  if(format==='inverse')return {...base,rows:shuffle(rng,programmes).map(p=>({
    prompt:p.action+' '+p.depart.quand+'. ('+p.arrivee.word+')',answer:p.action+' '+p.arrivee.quand+'.'
  }))}
  if(format==='ordre'){
    const rows=times.flatMap((time,i)=>actions.filter((_,j)=>(i+j)%2===0).map(action=>{
      const text=action+' '+time.quand+'.'
      return {prompt:text,answer:text}
    }))
    return {...base,rows:shuffle(rng,rows)}
  }
  if(format==='choix'||format==='aide'||format==='seul')return {...base,rows:alternate(rng).map(row=>({
    ...row,choices:format==='choix'?shuffle(rng,words):undefined
  }))}
  return {...base,rows:cardRows(cards,format,rng)}
}
