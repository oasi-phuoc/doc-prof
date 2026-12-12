import rawBank from './co-bank.json'
import { normalizeEditorialBank } from '@/tcf/editorial-json.mjs'
import { bonjourListening } from './bonjour-listening'
import { communicationProgressiveListening } from './communication-progressive-listening'
import { mobileA2Listening } from './listening-collections'
import type { GrammarCoEntry } from './co-bank'

export const importedGrammarListening = normalizeEditorialBank(rawBank) as GrammarCoEntry[]
export const grammarListeningCollections = [
  ...bonjourListening, ...communicationProgressiveListening, ...mobileA2Listening,
]
