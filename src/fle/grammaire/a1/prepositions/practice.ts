import { createRng } from '@/math/rng'
import { series } from '../../../comprehension/practice'
import { placeRows } from './places'
import { seasonRows } from './seasons'
import { lieux, saisons } from './formats'
import type { Format } from './formats'
import type { Entry } from './cards'

export function prepositionPractice(id:number,format:Format,draw:number,quantity?:number){
  const rng=createRng(draw+id*991)
  const [,,initial,max]=lieux[id]??saisons[id]
  const source=lieux[id]?placeRows(format,rng):seasonRows(format,rng)
  const rows=source.rows
  const minimum=format==='relier'?2:1
  const count=Math.max(minimum,Math.min(quantity||initial,max))
  const gap=['choix','aide','seul'].includes(format)
  const fields=format==='ordre'?['Phrase']:gap?['Énoncé','Réponse',...(format==='choix'?['Choix 1','Choix 2','Choix 3']:[])]:
    format==='inverse'?['Phrase','Transformation']:[]
  const bank=series<Entry>('prepositions/'+id+'/'+draw,rows,count,fields,
    row=>format==='ordre'?[row.prompt]:[row.prompt,row.answer,...(row.choices??[])],
    (row,[prompt,answer,...choices])=>fields.length?{...row,prompt,answer:answer??prompt,choices}:row,
    minimum,([prompt,answer,...choices])=>{
      if(gap && prompt.split('…').length!==2)return 'Gardez un seul espace à compléter « … ».'
      if(format==='choix' && (new Set(choices).size!==3 || !choices.includes(answer)))return 'Indiquez trois choix différents dont la réponse.'
    })
  bank.pool.preview=([prompt,answer,...choices])=>format==='intrus'?choices.join(' · '):gap?prompt.replace('…',answer):prompt
  return {...bank,words:source.words,example:source.example,model:source.model,followup:source.followup}
}
