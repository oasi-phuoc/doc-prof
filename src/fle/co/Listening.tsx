import type { Face, Options } from '../dossier/parcours'
import { FleQuestions } from '../comprehension/QuestionList'
import { GreetingListening } from '../GreetingListening'
import { listeningSet } from '../listening-set'
import { GroupDownload } from '../vocabulaire/AudioGroupe'
import { SelectBox } from '@/components/generator/SelectBox'
import { documentPool } from './document'
import { documentsFor,recording } from './media'

export function listeningCode(unit:string,options:Options) {
  return options.coMode==='document' ? 'document.'+recording(unit,options.track).code : listeningSet(options.draw,unit).selection
}

export function Listening({face,correction}:{face:Face,correction:boolean}) {
  const {options,unit}=face
  return <article className="fle-activity fle-dossier" data-step="CO" data-unit={unit} lang="fr">
    {options.coMode==='document' ? <>
      <p className="fle-instruction"><b>Écoutez</b> le document et répondez aux questions.</p>
      <FleQuestions pool={documentPool(unit,options.track,options.draw)} selection={options.questions} correction={correction}/>
    </> : <GreetingListening seed={options.draw} unit={unit} correction={correction}/>}
  </article>
}

export function ListeningFields({unit,options,update}:{unit:string,options:Options,update:(next:Options)=>void}) {
  const long=options.coMode==='document'
  const selection=listeningCode(unit,options)
  return <div className="fd-editor">
    {long && <SelectBox label="Document sonore" value={String(options.track ?? 0)}
      onChange={value=>update({...options,track:Number(value),questions:undefined})}>
      {documentsFor(unit).map(({title,code},i)=><option key={code} value={i}>{title}</option>)}
    </SelectBox>}
    <GroupDownload unit={unit} selection={selection}/>
    {long ? <audio aria-label="Préécoute du document" controls preload="none" style={{width:'100%'}} src={recording(unit,options.track).src}/>
      : listeningSet(options.draw,unit).clips.map((clip,i)=><section key={clip.src}>
        <p>Dialogue {i+1} · {clip.label}</p>
        <audio controls preload="none" src={clip.src} aria-label={'Dialogue '+(i+1)} style={{width:'100%'}}/>
      </section>)}
  </div>
}
