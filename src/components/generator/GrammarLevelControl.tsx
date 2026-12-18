import { NumberEntry } from '@/components/generator/NumberEntry'
import { grammarOrderHasSentenceFilters, isNegativeGrammarOrder } from '@/grammaire/curriculum/types'
import type { ExerciseBlock } from '@/math/types'
import { grammarBanksForType, grammarUsesGradedDefault } from '@/grammaire/curriculum/registry'
import { clearLibreContentFreeze } from './page-helpers'
import { SelectBox } from './SelectBox'

export function GrammarLevelControl({block,readingQuestionCount,onChange,fixedLevel}:{
  fixedLevel?: boolean
  block: ExerciseBlock
  readingQuestionCount?: number
  onChange: (patch: Partial<ExerciseBlock>) => void
}) {
  const banks=grammarBanksForType(block.exerciseType)
  if (!banks.length) return null
  const bank=banks.find(b=>b.level===block.grammarLevel)
  const orderUnits=bank?.units.filter(u=>u.kind==='order')??[]
  const negativeCount=orderUnits.filter(isNegativeGrammarOrder).length
  const change=(patch:Partial<ExerciseBlock>)=>{
    if ((block.libreItems?.length || block.grammarSnapshot?.editedInLibre) &&
      !window.confirm('Ce changement remplacera les modifications manuelles de cet exercice. Continuer ?')) return
    onChange({...clearLibreContentFreeze(),grammarSnapshot:undefined,grammarPageBreakAfterQuestionIds:undefined,...patch})
  }
  const newOnly=grammarUsesGradedDefault(block.exerciseType)
  return <>
    {!fixedLevel && (!newOnly || banks.length>1) && <SelectBox label="Niveau de grammaire" value={block.grammarLevel??'legacy'} onChange={value=>{
      const next=banks.find(b=>b.level===value)
      change(next?{grammarLevel:next.level,grammarActivityId:next.activityId,grammarBankRevision:next.revision,
        grammarSupportId:undefined,
        grammarPresentation:next.presentations.includes(block.grammarPresentation!)?block.grammarPresentation:next.presentations[0],
        grammarPreview:undefined,columns:1,tcfExercise:undefined,tcfFormModes:undefined,tcfPageBreakAfter:undefined,
        grammarDocumentCount:next.presentations.includes('document-set')?block.grammarDocumentCount??1:undefined,
        count:block.grammarLevel?Math.min(50,block.count):next.presentations.some(p=>p==='open-written'||p==='open-oral')?1:Math.min(4,block.count)}:
        {grammarLevel:undefined,grammarActivityId:undefined,grammarPresentation:undefined,grammarBankRevision:undefined,grammarSupportId:undefined,grammarPreview:undefined,grammarDocumentCount:undefined})
    }}>
      {!newOnly?<option value="legacy">Banque actuelle</option>:null}
      {banks.map(b=><option key={b.level} value={b.level}>{b.level}</option>)}
    </SelectBox>}
    {bank?<>
      {block.grammarPresentation==='document-set'?<>
        {!block.grammarSupportId && bank.units.length > 1 && <label className="select-shell">
          <span>Nombre de textes</span>
          <NumberEntry className="pill-input" min={1} max={Math.min(20,bank.units.length)} step={1} value={block.grammarDocumentCount??1}
            onChange={event=>{
              const count = Math.max(1, Math.min(20, bank.units.length, Math.trunc(event.currentTarget.valueAsNumber) || 1))
              if (count !== block.grammarDocumentCount) onChange({grammarDocumentCount:count})
            }}/>
        </label>}
        {readingQuestionCount != null && <small className="grammar-level-note" role="status">
          {readingQuestionCount} {readingQuestionCount === 1 ? 'question' : 'questions'}
        </small>}
      </>:null}
      {bank.presentations.includes('choice')&&bank.presentations.includes('gap')?<div className="mode-toggle-block">
        <b>Réponse</b><div className="mode-toggle" role="group" aria-label="Réponse grammaticale">
          {(['choice','gap'] as const).map(p=><button type="button" key={p} aria-pressed={block.grammarPresentation===p} className={block.grammarPresentation===p?'active':''} onClick={()=>change({grammarPresentation:p,tcfFormModes:undefined})}>{p==='choice'?'QCM':'Lacune'}</button>)}
        </div>
      </div>:null}
      <small className="grammar-level-note">{bank.objective}</small>
      {block.grammarPresentation==='order' && grammarOrderHasSentenceFilters(orderUnits)?<small className="grammar-level-note">Phrases disponibles : {orderUnits.length-negativeCount} positives, {negativeCount} négatives. Les autres filtres peuvent réduire ces nombres.</small>:null}
      {block.grammarBankRevision!==bank.revision?<button type="button" className="button secondary" onClick={()=>change({grammarBankRevision:bank.revision})}>Utiliser la banque actuelle</button>:null}
    </>:null}
  </>
}
