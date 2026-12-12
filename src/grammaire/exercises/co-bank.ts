import rawBank from './co-bank.json'
import { normalizeEditorialBank } from '@/tcf/editorial-json.mjs'
import { editoListeningSources } from '@/tcf/edito-listening'
import { bonjourListening } from './bonjour-listening'
import { communicationProgressiveListening } from './communication-progressive-listening'
import { mobileA2Listening } from './listening-collections'
import { GRAMMAR_CO_LEVELS, GRAMMAR_CO_THEMES, grammarCoThemeForType, type GrammarCoLevel, type GrammarCoThemeId } from './co-themes'
import type { TcfCoComplet } from '@/tcf/types'

export type GrammarCoEntry = {
  theme: GrammarCoThemeId
  level: GrammarCoLevel
  audioChecked: boolean
  status: 'audio-only' | 'transcribed' | 'complete'
  transcriptionReview?: { status: 'automatic_cross_check_and_text_review'; sourceSha256: string; reading: 'parakeet' | 'whisper_fr' | 'editorial'; humanListening: false }
  source: { uploadId: string; filename: string; sha256: string; start: number; end: number; collection?: string }
  exercise: TcfCoComplet
}
export const GRAMMAR_CO_BANK: GrammarCoEntry[] = [
  ...normalizeEditorialBank(rawBank) as GrammarCoEntry[],
  ...editoListeningSources.flatMap<GrammarCoEntry>(({ exercise, level, source, grammarTheme }) =>
    grammarTheme ? [{ theme: grammarTheme, level, status: 'complete', audioChecked: true, source, exercise }] : []),
  ...bonjourListening,
  ...communicationProgressiveListening,
  ...mobileA2Listening,
]
export function grammarCoEntries(theme: GrammarCoThemeId, level: GrammarCoLevel, bank: readonly GrammarCoEntry[] = GRAMMAR_CO_BANK) {
  return bank.filter(entry=>{
    const audio=entry.exercise.support.audio||entry.exercise.support.audios?.[0]
    return entry.theme===theme&&entry.level===level&&entry.audioChecked&&entry.source.end>entry.source.start&&Boolean(audio)
  })
}
export function hasGrammarCoTheme(theme: GrammarCoThemeId): boolean {
  return GRAMMAR_CO_LEVELS.some(level => grammarCoEntries(theme, level).length > 0)
}
export function defaultGrammarCoLevel(theme: GrammarCoThemeId, bank: readonly GrammarCoEntry[] = GRAMMAR_CO_BANK): GrammarCoLevel {
  return GRAMMAR_CO_LEVELS.find(level => grammarCoEntries(theme, level, bank).length > 0) ?? 'A1'
}
/** Audio-only lots are available immediately; transcripts/questions may be added later. */
export function grammarCoSubthemes() {
  return GRAMMAR_CO_THEMES.filter(theme=>!('existing' in theme)&&hasGrammarCoTheme(theme.id)).map(theme=>({
    id:theme.subId,label:theme.label,topic:theme.topic,theoryTypeIds:[] as string[],
  }))
}
export function isAudioOnlyGrammarCo(typeId: string, level?: GrammarCoLevel, audioId?: string): boolean {
  const theme=grammarCoThemeForType(typeId)
  if (!theme) return false
  const entries=grammarCoEntries(theme.id,level??defaultGrammarCoLevel(theme.id))
  const entry=entries.find(item=>item.exercise.id===audioId)??entries[0]
  return entry?.exercise.questions.length===0
}
