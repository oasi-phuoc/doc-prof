import { extraReading, extraWriting, labels, writtenChoices } from '../documents'
import { SelectBox } from '@/components/generator/SelectBox'
import { speakingStories } from './speakingStories'
import type { Options } from '../dossier/parcours'
import { writingBank } from '../ecriture/bank'
import { plannedIllustrations } from '../lectures/a1/index'
import { readingBank } from '../lectures/bank'
import { scenarios } from './scenes'
import { supports } from '../co/banque'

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
  const genres=[...new Set(entries.map(item=>item.genre))]
  const genre=entries[index]?.genre
  const task=options.part==='PE' ? extraWriting(unit,index)?.row : undefined
  const fixed=options.part==='CE' ? !!extraReading(unit,index) : !!task && task[3]===task[5]
  const choose=(scenario:number|undefined)=>update({...options,scenario,questions:undefined,practice:undefined,
    track:scenario!=null && supports[unit]?.[scenario] ? scenario : undefined})
  const plan = readings && plannedIllustrations(unit)?.[options.scenario ?? 0]
  return <>
    {writings && !options.writingRevision && <button type="button"
      onClick={()=>update({...options, writingRevision:1, scenario:0, track:undefined})}>
      Utiliser les nouvelles productions écrites
    </button>}
    {genres.length>1 && <SelectBox label="Format du document" value={genre}
      onChange={value=>choose(entries.findIndex(item=>item.genre===value))}>
      {genres.map(key=><option key={key} value={key}>{labels[key]} ({entries.filter(row=>row.genre===key).length})</option>)}
    </SelectBox>}
    {bank.length > 0 && <SelectBox label="Situation" value={String(options.scenario ?? (oral ? 'original' : 0))}
      onChange={value=>choose(value==='original' ? undefined : Number(value))}>
      {oral && unit!=='salutations' && <option value="original">Jeu de rôles du sous-thème</option>}
      {entries.length ? entries.map((item,i)=>item.genre===genre && <option key={i} value={i}>{i+1}. {item.title}</option>) : bank.map(([title],i)=><option key={i} value={i}>{i+1}. {title}</option>)}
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
