import { SelectBox } from '@/components/generator/SelectBox'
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
  const readings = options.part === 'CE' ? readingBank(unit) : undefined
  const writings = options.part === 'PE' ? writingBank(unit) : undefined
  const current = readings ?? (options.writingRevision ? writings : undefined)
  const bank = current ?? scenarios(unit)
  const plan = readings && plannedIllustrations(unit)?.[options.scenario ?? 0]
  return <>
    {writings && !options.writingRevision && <button type="button"
      onClick={()=>update({...options, writingRevision:1, scenario:0, track:undefined})}>
      Utiliser les nouvelles productions écrites
    </button>}
    {bank.length > 0 && <SelectBox label="Situation" value={String(options.scenario ?? (oral ? 'original' : 0))}
      onChange={value=>{
        const scenario = value === 'original' ? undefined : Number(value)
        update({...options,scenario,track:scenario!=null && supports[unit]?.[scenario] ? scenario : undefined})
      }}>
      {oral && unit!=='salutations' && <option value="original">Jeu de rôles du sous-thème</option>}
      {bank.map(([title],i)=><option key={i} value={i}>{i+1}. {title}</option>)}
    </SelectBox>}
    {(options.part === 'CE' || options.part === 'PE') && <SelectBox label="Niveau de l’écrit"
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
