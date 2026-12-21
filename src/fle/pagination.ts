import type { WorksheetBlock } from '@/math/types'

/** Capacité commune au sujet et au corrigé, avec les explications et les illustrations.
 * Le premier feuillet réserve la place de l’en-tête et de la consigne. */
function grammarCapacity(block: WorksheetBlock, first: boolean, b1: boolean) {
  const units = block.items.map(item => item.grammar?.unit)
  const unit = units[0]
  if (!unit) return Infinity
  const illustrated = units.some(u => u?.imageSupports?.length)
  const contextual = units.some(u => u?.cue)
  switch (unit.kind) {
    case 'reading': return first ? 2 : 3
    case 'completion': {
      // Les énoncés B1 incluent souvent deux faits, trois choix et leur justification.
      if (b1 && block.items[0].grammar?.presentation === 'choice') return 2
      const detailed = block.instruction.includes('\n') || units.some(u => u?.prompt.includes('\n'))
      return illustrated ? 2 : contextual || detailed ? 3 : 6
    }
    case 'correct': return contextual ? 2 : 4
    case 'match':
    case 'transform':
    case 'order': return first || illustrated || contextual ? 2 : 3
    default: return Infinity
  }
}

/** Les sauts manuels restent prioritaires. Un support de lecture ne compte pas
 * comme question et sera repris au début des pages suivantes. */
export function fleGrammarCuts(block: WorksheetBlock, manual: number[], b1 = false) {
  if (!block.exerciseType.startsWith('gram-ex-') && !/^fle-a[12]-l\d+-(?:\d+-drill|ce)$/.test(block.exerciseType)) return manual
  const cuts: number[] = []
  const first = grammarCapacity(block, true, b1)
  const following = grammarCapacity(block, false, b1)
  let count = 0
  for (const [i, item] of block.items.entries()) {
    if (item.grammar?.readingPart?.kind === 'support') continue
    count++
    // Pour quatre questions restantes, préférer 2 + 2 à 3 + 1.
    const capacity = cuts.length ? following : first
    const remaining = block.items.length - i - 1
    const balance = capacity > 2 && count === capacity - 1 && remaining === 2
    if (manual.includes(i + 1) || (remaining && (count >= capacity || balance))) {
      cuts.push(i + 1)
      count = 0
    }
  }
  return cuts
}

/** Les indices de coupure sont ceux des questions, numérotées sur l’ensemble
 * des extraits. On conserve les cadres entiers quand ils tiennent sur une page. */
export function fleAudioCuts(block: WorksheetBlock) {
  const cuts = new Set(block.tcfQuestionPageBreakBefore)
  const illustrated = block.items.some(({ tcf }) => tcf?.kind === 'support' &&
    tcf.exercise.type_exercice === 'complet' && (tcf.exercise.support.image || tcf.exercise.support.images?.length))
  let free = illustrated ? 3 : 4
  for (const { tcf } of block.items) {
    if (tcf?.kind !== 'audio_cadre') continue
    const questions = tcf.questions
    for (const [i, q] of questions.entries()) {
      const id = q.formModeIndex
      if (!id) continue
      const space = q.kind === 'qcm' && q.mode === 'image' ? 2 : 1
      const newFrame = i === 0 && id > 1
      if (id > 1 && (cuts.has(id) || space > free || (newFrame && questions.length + 1 > free))) {
        cuts.add(id)
        free = 6
      } else if (newFrame) free--
      free -= space
    }
  }
  return cuts
}
