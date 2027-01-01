import { PhraseOrderBlock } from '@/components/item-view/phrase'
import type { PhraseToken } from '@/math/types'
import { createRng, shuffle } from '@/math/rng'

export function Groupes({tokens,phrase,tirage,afficher}:{tokens:PhraseToken[],phrase:string,tirage:number,afficher:boolean}) {
  const ordre=shuffle(createRng(tirage),tokens)
  if(ordre.every((mot,i)=>mot===tokens[i]))ordre.push(ordre.shift()!)
  return <PhraseOrderBlock item={{layout:'phrase-order',answer:phrase}} tokens={ordre} mode={afficher?'answers':'student'}/>
}
