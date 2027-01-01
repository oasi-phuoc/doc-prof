export type ClockFace = { clock: string; digital?: boolean; highlight?: 'hour'|'minute' }

export function ReadingClock({clock,digital,highlight}:ClockFace) {
  const [hour,minute] = clock.split(':').map(Number)
  if (digital) return <time className="fd-reading-clock" dateTime={clock}>{clock}</time>
  return <svg className="fd-reading-clock" viewBox="0 0 120 120" role="img"
    aria-label={`Cadran à ${hour % 12 || 12} h ${minute.toString().padStart(2,'0')}`}>
    <circle cx="60" cy="60" r="58" fill="white" stroke="currentColor" strokeWidth="2"/>
    {Array.from({length:60},(_,i)=>
      <path key={i} d={i%5 ? 'M60 4v3' : 'M60 4v6'} stroke="currentColor"
        strokeWidth={i%5 ? 1 : 2} transform={`rotate(${i*6} 60 60)`}/>)}
    {Array.from({length:12},(_,i)=>{
      const angle = i*Math.PI/6
      return <text key={i} textAnchor="middle" fontSize="13" fill="currentColor"
        x={60+42*Math.sin(angle)} y={64.5-42*Math.cos(angle)}>{i || 12}</text>
    })}
    <path d="M60 60V32" stroke={highlight==='minute'?'#c5cbd1':'#185489'} strokeWidth="7" transform={`rotate(${hour%12*30+minute/2} 60 60)`}/>
    <path d="M60 60V10" stroke={highlight==='hour'?'#c5cbd1':'#c64c00'} strokeWidth={highlight==='minute'?5:3} transform={`rotate(${minute*6} 60 60)`}/>
    <circle cx="60" cy="60" r="4" fill="currentColor"/>
  </svg>
}
