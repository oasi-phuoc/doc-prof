import { SelectBox } from '@/components/generator/SelectBox'
import type { Options } from '../dossier/parcours'
import { readingBank } from '../lectures/bank'
import { scenarios } from './scenes'
import { tracks } from '../dossier/ecoutes'

export function ScenarioFields({options,unit,level,update}:{
  options:Options,unit:string,level:string,update:(next:Options)=>void
}) {
  const readings = options.part === 'CE' ? readingBank(unit) : undefined
  const bank = readings ?? scenarios(unit)
  return <>
    {bank.length > 0 && <SelectBox label="Situation" value={String(options.scenario ?? 0)}
      onChange={value=>update({...options,scenario:Number(value),track:tracks[unit]?.[Number(value)] ? Number(value) : undefined})}>
      {bank.map(([title],i)=><option key={i} value={i}>{i+1}. {title}</option>)}
    </SelectBox>}
    {(options.part === 'CE' || options.part === 'PE') && <SelectBox label="Niveau de l’écrit"
      value={options.advanced ? 'plus' : 'normal'} onChange={value=>update({...options,advanced:value === 'plus'})}>
      <option value="normal">{level} {readings ? 'facile' : 'standard'}</option>
      <option value="plus">{level} {readings ? 'avancé' : 'renforcé'}</option>
    </SelectBox>}
  </>
}
