import { shuffle } from '@/math/rng'
import { positions } from '../../../vocabulaire/description'
import { objets, dessin, vues, type Objet } from '../lieux'
import { cardRows, type Card, type Random, type Source } from './cards'
import type { Format } from './formats'

const cap=(s:string)=>s[0].toUpperCase()+s.slice(1)
function article(obj:Objet){
  const [a,...parts]=obj[1].split(' ')
  const nom=parts.join(' ')
  return (/^[aâeéèêiîoôuûh]/.test(nom)?'l’':a==='une'?'la ':'le ')+nom
}
const of=(obj:Objet)=>('de '+article(obj)).replace(/^de le /,'du ')
const scenes=[
  ['Le bureau','table','chaise','sac-a-dos','lampe'],
  ['La chambre','armoire','lit','chaise','horloge'],
  ['La cuisine','assiette','tasse','bol','pomme'],
  ['La classe','tableau-blanc','armoire','table','horloge'],
  ['Le salon','table','canape','lampe','tapis'],
  ['Le marché','salade','tomate','courgette','carotte'],
  ['La trousse','gomme','crayon','stylo','regle'],
  ['Le goûter','tasse','biscuit','poire','assiette'],
  ['Le panier','banane','pomme','citron','fraise'],
  ['Le secrétariat','imprimante','ordinateur','telephone-fixe','classeur'],
  ['La bibliothèque','lampe','livre','carnet','enveloppe'],
  ['Le magasin','chaise','table','banc','ballon'],
  ['La salle de dessin','feuille-de-papier','pinceau','gomme','crayon'],
]
function plan([title,id,...others]:string[],index:number):Card{
  const center=objets[id]
  const hints=['à gauche','à droite',index%2?'au-dessous':'au-dessus']
  return {title,center:{image:dessin(center),caption:article(center)},details:others.map((key,i)=>{
    const obj=objets[key]
    return {image:dessin(obj),caption:article(obj),hint:hints[i],answer:hints[i],
      prompt:cap(article(obj))+' est … '+of(center)+'.'}
  })}
}
const plans=scenes.map(plan)
const clues=[
  ['dans','à l’intérieur','Le livre','le sac','La clé','la poche'],
  ['sur','posé dessus','Le verre','la table','Le livre','la chaise'],
  ['sous','en dessous','Le chat','la table','Le ballon','le banc'],
  ['devant','du côté de la façade','Le vélo','la maison','La voiture','le garage'],
  ['derrière','caché de l’autre côté','Le vélo','le mur','Le chien','la porte'],
  ['entre','au milieu des deux','Le banc','les deux arbres','La lampe','les deux lits'],
  ['à gauche de','du côté gauche','Le lit','la fenêtre','Le cahier','la trousse'],
  ['à droite de','du côté droit','Le sac','la chaise','La gomme','la règle'],
  ['au-dessus de','plus haut, sans contact','La lampe','la table','Le tableau','la porte'],
  ['à côté de','tout près, sur le côté','Le bol','la tasse','La chaise','la table'],
]
const pictures=clues.map(([word])=>positions.find(p=>p.word===word)!)
const words=pictures.map(p=>p.word)
const end=(word:string)=>word==='entre'?'deux cages':'la cage'
const full=(word:string)=>'Le canari est '+word+' '+end(word)+'.'
const lateral=['à gauche de','à droite de','à côté de']
function alternatives(word:string){
  return words.filter(w=>w!==word && !(lateral.includes(word)&&lateral.includes(w)) && w!=='entre' && !(word==='sur'&&w==='au-dessus de'))
}

export function placeRows(format:Format,rng:Random):Source{
  const base={words,example:'La table est à gauche du lit. → Le lit est à droite de la table.',
    model:plans[0],followup:'Complétez le plan avec le nom des trois objets de la fiche.'}
  const photos=shuffle(rng,pictures)
  if(format==='choix'||format==='aide'){
    const rows=photos.map(({image,word})=>({
      image,prompt:'Le canari est … '+end(word)+'.'+(format==='aide'&&word==='à côté de'?' (tout près)':''),answer:word,
      choices:format==='choix'?shuffle(rng,[word,...shuffle(rng,alternatives(word)).slice(0,2)]):undefined
    }))
    const extra=shuffle(rng,clues).map(([answer,hint,a,b])=>({prompt:a+' est … '+b+'. ('+hint+')',answer}))
    return {...base,rows:format==='choix'?rows:[...rows,...extra]}
  }
  if(format==='seul'||format==='ordre'){
    const groups=clues.map(([word,hint,a,b,c,d])=>shuffle(rng,[[a,b],[c,d]]).map(([subject,object])=>{
      const text=subject+' est '+word+' '+object+'.'
      return format==='ordre'?{prompt:text,answer:text}:{prompt:subject+' est … '+object+'. ('+hint+')',answer:word}
    }))
    return {...base,rows:[0,1].flatMap(k=>shuffle(rng,groups.map(g=>g[k])))}
  }
  if(format==='relier')return {...base,rows:photos.filter(p=>p.word!=='à côté de').map(({word,image},i)=>({
    image,prompt:'Dessin '+(i+1),answer:full(word)
  }))}
  if(format==='intrus')return {...base,rows:photos.map((p,i)=>{
    const trio=shuffle(rng,[p,photos[(i+3)%10],photos[(i+6)%10]])
    const bad=shuffle(rng,alternatives(p.word).filter(w=>!trio.some(t=>t.word===w)))[0]
    const label=(word:string)=>word+' '+end(word)
    return {prompt:'Groupe '+(i+1),images:trio.map(t=>t.image),
      choices:trio.map(t=>label(t===p?bad:t.word)),answer:label(bad)}
  })}
  if(format==='inverse')return {...base,rows:shuffle(rng,vues).map(({cible,repere,cote})=>({
    prompt:cap(article(cible))+' est à '+cote+' '+of(repere)+'.',
    answer:cap(article(repere))+' est à '+(cote==='gauche'?'droite':'gauche')+' '+of(cible)+'.'
  }))}
  return {...base,rows:cardRows(plans,format,rng)}
}
