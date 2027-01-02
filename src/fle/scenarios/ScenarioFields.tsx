import { readingLevel } from '../documents/lectures/support'
import { ImageField } from '@/tcf/fields'
import { tcfImageSrc } from '@/tcf/media'
import { readingIndex, readingIndices, extraReading, extraWriting, messagePicture, writingIndices, labels, writtenChoices, writingType } from '../documents'
import { SelectBox } from '@/components/generator/SelectBox'
import { speakingStories } from './speakingStories'
import type { Options } from '../dossier/parcours'
import { writingBank, plannedIllustrations, readingBank } from '../ecrits'
import { scenarios } from './scenes'
import { supportsFor } from '../co/banque'

export function ScenarioFields({options,unit,level,update}:{
  options:Options,unit:string,level:string,update:(next:Options)=>void
}) {
  const oral = options.part === 'PO'
  if (oral && options.poMode==='scenes') {
    const stories=speakingStories(unit)
    return <SelectBox label="Scénario" value={String(options.scenario ?? 0)}
      onChange={value=>update({...options,scenario:Number(value)})}>
      {stories.map(({title,images},i)=><option key={i} value={i}>
        {i+1}. {title}{images ? '' : ' · à illustrer'}
      </option>)}
    </SelectBox>
  }
  const readings = options.part === 'CE' ? readingBank(unit) : undefined
  const writings = options.part === 'PE' ? writingBank(unit) : undefined
  const current = readings ?? (options.writingRevision ? writings : undefined)
  const bank = current ?? scenarios(unit)
  const index=options.part==='CE' ? readingIndex(unit,options.scenario ?? 0) : options.scenario ?? 0
  const entries=oral || (writings && !options.writingRevision) ? [] : writtenChoices(unit,options.part)
  const writing=options.part==='PE'
  const formats={...labels,prompt:'Type 1 · Consigne seule',sms:writing?'Type 2 · WhatsApp':labels.sms,email:'Type 3 · E-mail'}
  const keys=entries.map((item,i)=>writing ? writingType(unit,i) : item.genre)
  const indices=writing && entries.length ? writingIndices(unit) : options.part==='CE' ? [...readingIndices(unit)] : entries.map((_,i)=>i)
  if (entries[index] && !indices.includes(index)) indices.push(index)
  const genres=writing ? (['prompt','sms','email'] as const).filter(key=>keys.includes(key)) : [...new Set(indices.map(i=>keys[i]))]
  const genre=keys[index]
  const assignment=writing ? extraWriting(unit,index) : undefined
  const task=assignment?.row
  const graded=options.part==='CE' && readingLevel(unit)==='fle-a1'
  const fixed=options.part==='CE' ? !graded && !!extraReading(unit,index) : !!task && task[3]===task[5]
  const choose=(scenario:number|undefined)=>update({...options,scenario,writingPhoto:undefined,...(writing && scenario!=null && {writingMode:writingType(unit,scenario)}),questions:undefined,practice:undefined,
    track:scenario!=null && supportsFor(unit)?.[scenario] ? scenario : undefined})
  const plan = readings && plannedIllustrations(unit)?.[options.scenario ?? 0]
  return <>
    {writings && !options.writingRevision && <button type="button"
      onClick={()=>update({...options, writingRevision:1, writingMode:'prompt', writingPhoto:undefined, scenario:writingIndices(unit,'prompt')[0], track:undefined, practice:undefined})}>
      Utiliser les nouvelles productions écrites
    </button>}
    {genres.length>1 && <SelectBox label={writing ? "Type de production écrite" : "Format du document"} value={genre}
      onChange={value=>choose(indices.find(i=>keys[i]===value))}>
      {genres.map(key=><option key={key} value={key}>{formats[key]} ({indices.filter(i=>keys[i]===key).length})</option>)}
    </SelectBox>}
    {(bank.length > 0 || entries.length > 0) && <SelectBox label="Situation" value={String(oral ? options.scenario ?? 'original' : index)}
      onChange={value=>choose(value==='original' ? undefined : Number(value))}>
      {oral && unit!=='salutations' && <option value="original">Jeu de rôles du sous-thème</option>}
      {entries.length ? indices.filter(i=>keys[i]===genre).map((i,n)=><option key={i} value={i}>
        {writing ? n+1 : i+1}. {entries[i].title}{entries[i].photo ? ' · Avec image' : ''}
      </option>) : bank.map(([title],i)=><option key={i} value={i}>{i+1}. {title}</option>)}
    </SelectBox>}
    {assignment?.genre==='sms' && <>
      <ImageField key={unit+'-'+index} label="Image du message WhatsApp" durable removable
        value={messagePicture(assignment,options.writingPhoto)?.[0] ?? ''}
        onChange={src=>update({...options,writingPhoto:tcfImageSrc(src)})}/>
      {assignment.image && options.writingPhoto!==undefined && <button type="button"
        onClick={()=>update({...options,writingPhoto:undefined})}>Rétablir l’image du message</button>}
    </>}
    {!fixed && (options.part === 'CE' || options.part === 'PE') && <SelectBox label="Niveau de l’écrit"
      value={options.advanced ? 'plus' : 'normal'} onChange={value=>update({...options,advanced:value === 'plus',questions:undefined})}>
      <option value="normal">{graded ? 'Facile · A1.1 · 5 questions' : level+(current ? ' facile' : ' standard')}</option>
      <option value="plus">{graded ? 'Difficile · A1.2 · 10 questions' : level+(current ? ' avancé' : ' renforcé')}</option>
    </SelectBox>}
    {plan && <details className="fq-illustration-plan">
      <summary>Image à créer · Voir la description</summary>
      <p>{plan.description}</p>
      <small>Illustration individuelle sur fond transparent, sans texte. Cette description ne figure pas sur la fiche.</small>
    </details>}
  </>
}
