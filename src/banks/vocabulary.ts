import { ids, topics } from 'virtual:vocabulary-menu'
import { vocabulary } from './load'
import type { VocabTopicMeta } from '@/francais/vocab-registry'

// The shared picture and pronunciation indexes only use labels and paths.
// Sentences and definitions stay in the complete bank until a lesson needs them.
export const VOCAB_TOPIC_META = topics.map(topic => ({
  ...topic,
  get subgroups() {
    return vocabulary.ready()
      ? vocabulary.read().vocabBankForTopic(topic.id)!.subgroups
      : topic.subgroups
  },
}))
export const VOCAB_TOPIC_BANKS = ids.map(id => VOCAB_TOPIC_META.find(topic => topic.id === id)!)
export function vocabBankForTopic(id: string): VocabTopicMeta | undefined {
  if (!topics.some(topic => topic.id === id)) return undefined
  return vocabulary.read().vocabBankForTopic(id)
}
