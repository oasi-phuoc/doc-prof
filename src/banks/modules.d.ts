declare module '*?complete'
declare module 'virtual:fle-revisions' {
  const revisions: ReadonlyMap<string, 1 | 2 | 3>
  export default revisions
}
declare module 'virtual:grammar-menu' {
  import type { GrammarBank } from '@/grammaire/curriculum/types'
  export const rows: (Omit<GrammarBank, 'units'> & { openScenario: boolean; count: number })[]
  export const types: import('@/math/types').ExerciseType[]
}
declare module 'virtual:acm-menu' {
  export const types: import('@/math/types').ExerciseType[]
  export const topics: import('@/math/types').Topic[]
}
declare module 'virtual:shared-extracts' {
  const extracts: import('@/tcf/types').TcfExercise[]
  export default extracts
}
declare module 'virtual:vocabulary-menu' {
  import type { VocabTopicMeta, VocabSubgroup } from '@/francais/vocab-registry'
  import type { VocabLearnWord } from '@/francais/vocab-learn'
  export const ids: string[]
  export const topics: (Omit<VocabTopicMeta, 'subgroups'> & {
    subgroups: (Omit<VocabSubgroup, 'words'> & { words: VocabLearnWord[] })[]
  })[]
}
