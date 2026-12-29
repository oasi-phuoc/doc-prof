import { TcfImage } from './TcfImage'

/** Les cadres conservent le format CSC quand des repères remplacent une série non illustrée. */
export function OralTimeline({frames,title,csc,cues=false}:{
  frames:readonly string[], title:string, csc:boolean, cues?:boolean
}) {
  return <ol className={`tcf-timeline${csc ? ' is-csc' : ''}`}>
    {frames.map((frame,i)=><li key={i} className="tcf-timeline-step">
      <span className="tcf-timeline-num">{i+1}</span>
      {cues ? <span className="tcf-image fd-speaking-cue">{frame}</span>
        : <TcfImage src={frame} alt={`${title} - ${i+1}`} className="tcf-image"/>}
    </li>)}
  </ol>
}
