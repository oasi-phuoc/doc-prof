import { extraReading, extraWriting, firstWriting, labels, writtenChoices, writingType } from '../documents'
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
  const index=options.scenario ?? 0
  const entries=oral || (writings && !options.writingRevision) ? [] : writtenChoices(unit,options.part)
  const twoTypes=options.part==='PE' && !unit.startsWith('fle-b1-')
  const formats={...labels,prompt:'Type 1 · Consigne seule',reply:'Type 2 · Message et consigne'}
  const keys=entries.map((item,i)=>twoTypes ? writingType(unit,i) : item.genre)
  const indices=entries.map((_,i)=>i)
  if (twoTypes) indices.sort((a,b)=>Number(!!entries[b].format)-Number(!!entries[a].format))
  const genres=[...new Set(indices.map(i=>keys[i]))]
  const genre=keys[index]
  const task=options.part==='PE' ? extraWriting(unit,index)?.row : undefined
  const fixed=options.part==='CE' ? !!extraReading(unit,index) : !!task && task[3]===task[5]
  const choose=(scenario:number|undefined)=>update({...options,scenario,...(twoTypes && scenario!=null && {writingMode:writingType(unit,scenario)}),questions:undefined,practice:undefined,
    track:scenario!=null && supportsFor(unit)?.[scenario] ? scenario : undefined})
  const plan = readings && plannedIllustrations(unit)?.[options.scenario ?? 0]
  return <>
    {writings && !options.writingRevision && <button type="button"
      onClick={()=>update({...options, writingRevision:1, writingMode:'prompt', scenario:firstWriting(unit), track:undefined, practice:undefined})}>
      Utiliser les nouvelles productions écrites
    </button>}
    {genres.length>1 && <SelectBox label={twoTypes ? "Type de production écrite" : "Format du document"} value={genre}
      onChange={value=>choose(indices.find(i=>keys[i]===value))}>
      {genres.map(key=><option key={key} value={key}>{formats[key]} ({keys.filter(k=>k===key).length})</option>)}
    </SelectBox>}
    {bank.length > 0 && <SelectBox label="Situation" value={String(options.scenario ?? (oral ? 'original' : 0))}
      onChange={value=>choose(value==='original' ? undefined : Number(value))}>
      {oral && unit!=='salutations' && <option value="original">Jeu de rôles du sous-thème</option>}
      {entries.length ? indices.filter(i=>keys[i]===genre).map((i,n)=><option key={i} value={i}>
        {twoTypes ? n+1 : i+1}. {twoTypes && entries[i].genre!=='situation' ? labels[entries[i].genre]+' · ' : ''}{entries[i].title}
      </option>) : bank.map(([title],i)=><option key={i} value={i}>{i+1}. {title}</option>)}
    </SelectBox>}
    {!fixed && (options.part === 'CE' || options.part === 'PE') && <SelectBox label="Niveau de l’écrit"
      value={options.advanced ? 'plus' : 'normal'} onChange={value=>update({...options,advanced:value === 'plus'})}>
      <option value="normal">{level} {current ? 'facile' : 'standard'}</option>
      <option value="plus">{level} {current ? 'avancé' : 'renforcé'}</option>
    </SelectBox>}
    {plan && <details className="fq-illustration-plan">
      <summary>Image à créer · Voir la description</summary>
      <p>{plan.description}</p>
      <small>Illustration individuelle sur fond transparent, sans texte. Cette description ne figure pas sur la fiche.</small>
    </details>}
  </>
}
