import { type createRng, shuffle } from '@/math/rng'
import type { Format } from './formats'

export type Detail={image:string,caption:string,hint:string,prompt:string,answer:string}
export type Card={title:string,center?:{image:string,caption:string},details:Detail[]}
export type Entry={
  prompt:string,answer:string,choices?:string[],image?:string,images?:string[],card?:Card
}

export type Source={rows:Entry[],words:string[],example:string,model:Card,followup:string}
export type Random=ReturnType<typeof createRng>

export function cardRows(cards:Card[],format:Format,rng:Random):Entry[]{
  return shuffle(rng,cards.slice(1)).slice(0,format==='carte'?1:cards.length).map(card=>({
    card,prompt:card.title+' · '+card.details.map(d=>d.caption).join(', '),
    answer:card.details.map(d=>d.prompt.replace('…',d.answer)).join('\n'),
  }))
}
