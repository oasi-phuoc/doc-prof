import { PhraseOrderBlock } from '@/components/item-view/phrase'
import { phraseOrderItem } from '@/francais/phrase'
import { greetingPhrases } from '../salutations'
import { createRng } from '@/math/rng'
import type { PhraseCategory, PhraseToken } from '@/math/types'
import type { Training } from './catalogue'
import type { Card } from './lexique'
import patterns from './classes-mots.json'

export const classes:Record<string,PhraseCategory> = {
  p:'pronom',v:'verbe',n:'nom',d:'determinant',a:'adjectif',r:'adverbe',
  s:'preposition',c:'conjonction',x:'negation',i:'interjection',
}
const byWord = new Map(Object.entries(patterns))

// Une classe par mot dans chaque exemple, dans l’ordre des phrases de la banque.
// Séparer les élisions pour distinguer par exemple « j’ » et « écris ».
export function phraseTokens(word:string,sentence:string,seed:number) {
  const variants = byWord.get(word)
  const greeting = greetingPhrases[word]
  const pattern = greeting && greeting[0].replace('~',word.replace(/^le /,''))===sentence
    ? greeting[1] : variants?.[seed%variants.length] ?? ''
  const pieces = sentence.replace(/[.!?…]+$/,'').match(/[^\s’']+[’']?/gu) ?? []
  return pieces.filter(w=>/[\p{L}\p{N}@]/u.test(w)).map((text,i)=>({text,category:classes[pattern[i]] ?? 'nom'}))
}

export function SentenceOrder({sentence,card,seed,correction,proposals}:{
  sentence:string,card:Card,seed:number,correction:boolean,proposals:Training['proposals']
}) {
  if (proposals==='none') return <div className="va-write">{correction && <b className="fd-key">{sentence}</b>}</div>
  const tokens = phraseTokens(card.word,sentence,seed)
  return <OrderedSentence sentence={sentence} tokens={tokens} seed={seed} correction={correction} proposals={proposals}/>
}

export function OrderedSentence({sentence,tokens,seed,correction,proposals}:{
  sentence:string,tokens:PhraseToken[],seed:number,correction:boolean,proposals?:Training['proposals']
}) {
  const item = phraseOrderItem(createRng(seed),{sentence,tokens})
  return <PhraseOrderBlock item={item} colorTokens={proposals!=='plain'} mode={correction?'answers':'student'}/>
}
