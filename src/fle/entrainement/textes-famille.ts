import { createRng, shuffle } from '@/math/rng'
import type { Card } from './lexique'
import stories from './textes-famille.json'

const collections = new Map(Object.entries(stories))
const extras = new Map([
  ['bébé','Sur une autre photo, je vois un {bébé} de trois mois.'],
  ['copain','Sam est un {copain} de classe.'],
  ['ami','Luc est un {ami} de ma famille.'],
  ['petit ami','Lina présente son {petit ami} Max.'],
])

// Les réponses suivent le texte, même quand on réduit le nombre de lacunes.
// Une carte non cochée ne peut jamais devenir une réponse.
export function familyStory(unit:string,cards:Card[],variant:number,seed:number,quantity:number,
  example:(card:Card,seed:number)=>string) {
  const story = collections.get(unit)?.[variant]
  if (!story) return
  const [title,body,ending] = story
  const count = Math.min(quantity,cards.length,8)
  const extra = cards.flatMap(c=>extras.get(c.bare) ?? [])
  const text = [body,...extra].join(' ')
  const slots = Array.from(text.matchAll(/\{([^}]+)\}/g)).flatMap(m=>{
    const card = cards.find(c=>c.bare===m[1])
    return card ? [{card,start:m.index!,end:m.index!+m[0].length}] : []
  })
  const rng = createRng(seed)
  if (slots.length<Math.min(8,cards.length)) {
    // Si la sélection ne couvre plus le récit, composer un tour de parole.
    const lines = shuffle(rng,cards).slice(0,count).map((card,i)=>({
      card,phrase:example(card,variant+seed+i),answer:card.bare,
    }))
    return {title:'Paroles de famille · '+(variant+1),opening:'En classe, chacun présente une personne ou une photo.',
      transition:'',ending:'Et vous, qui voulez-vous présenter ?',lines}
  }
  const active = shuffle(rng,slots).sort((a,b)=>Number(!!b.card.optional)-Number(!!a.card.optional))
    .slice(0,count).sort((a,b)=>a.start-b.start)
  const clean = (s:string)=>s.replace(/[{}]/g,'')
  let cursor=0
  const lines=active.map(({start,end,card},i)=>{
    const before=text.slice(cursor,start).trimStart()
    const rest=text.slice(end,active[i+1]?.start)
    const after=i===active.length-1 ? rest : rest.match(/^.*?[.!?](?: »)?(?= |$)|^,/)?.[0] ?? ''
    cursor=end+after.length
    return {card,phrase:clean(before+'~'+after),answer:card.bare}
  })
  return {title,opening:'',transition:'',ending,lines}
}
