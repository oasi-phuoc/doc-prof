import { PlayerAudio } from '@/components/tcf/PlayerAudio'
import type { MathItem } from '@/math/types'
import { collectCorrigeAudioSrcs } from '@/tcf/download-audios'

export function itemRecordings(item: MathItem): string[] {
  const support = item.societeSupport
  const health = item.santePractice
  const tcf = item.tcf
  const sources = collectCorrigeAudioSrcs([{ ...item, tcfExerciseId: undefined }])
  return [...new Set([
    ...sources, item.grammarWordVocab?.audioSrc,
    support?.kind === 'ecoute' ? support.audioSrc : undefined,
    ...(health?.kind === 'listening-table' ? health.rows.map(row => row.audio) : []),
    health?.kind === 'choice' ? health.audio : undefined,
    tcf && 'audioSrc' in tcf ? tcf.audioSrc : undefined,
    ...(tcf?.kind === 'association' ? tcf.situations.map(situation => situation.audioSrc) : []),
  ].filter((source): source is string => Boolean(source)))]
}

export function ActivityRecordings({ sources, label = 'Audio' }: { sources: readonly string[]; label?: string }) {
  if (!sources.length) return null
  return <details className="activity-recordings">
    <summary>{label}{sources.length > 1 ? ` (${sources.length})` : ''}</summary>
    {sources.map((source, index) => <PlayerAudio key={source} src={source}
      label={sources.length === 1 ? undefined : `Piste ${index + 1}`} showQr={false} />)}
  </details>
}
