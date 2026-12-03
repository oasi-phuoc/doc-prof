import type { GrammarCoLevel } from '@/grammaire/exercises/co-themes'

export function GrammarCoLevelControl({ value, levels, onChange }: {
  value: GrammarCoLevel
  levels: readonly GrammarCoLevel[]
  onChange: (level: GrammarCoLevel) => void
}) {
  if (levels.length < 2) return null
  return (
    <div className="mode-toggle-block">
      <b>Niveau</b>
      <div className="mode-toggle" role="group" aria-label="Niveau de compréhension orale">
        {levels.map(level=>(
          <button key={level} type="button" className={value===level?'active':''}
            aria-pressed={value===level}
            onClick={()=>{if(level!==value)onChange(level)}}>{level}</button>
        ))}
      </div>
    </div>
  )
}
