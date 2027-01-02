import { extraWriting } from '../documents'
import { series } from '../comprehension/practice'
import type { Face } from '../dossier/parcours'
import { readingFocus } from '../lectures/a1/faire-connaissance'
import { writingBank, type Ecrit } from '../ecrits'
import { production, scenarios } from './scenes'

export function oralPractice({unit,options}:Face) {
  const {scenario=0,advanced=false}=options
  const {questions}=production(scenarios(unit)[scenario],advanced)
  return series<[string,string]>(`oral-${unit}-${scenario}-${advanced}`,questions,questions.length,
    ['Question de préparation','Réponse modèle'],row=>row,(_,[q,a])=>[q,a])
}

export function writtenPractice({unit,options}:Face) {
  const {scenario=0,advanced=false}=options
  const writing=(options.writingRevision || readingFocus[unit]) && writingBank(unit)?.[scenario]
  const assignment=extraWriting(unit,scenario)
  const source=assignment?.row ?? (writing || fallback(unit,scenario))
  if (assignment?.format) {
    const email=assignment.format==='email'
    return series<Ecrit>('communication-'+unit+'-'+scenario,[source],1,
      email ? ['Consigne','Exemple de réponse','E-mail reçu','Objet'] : ['Consigne','Exemple de réponse'],
      ([title,text,,instruction,model])=>email ? [instruction,model,text,title] : [instruction,model],
      (_,[instruction,answer,body=instruction,title=source[0]])=>[title,body,body,instruction,answer,instruction,answer])
  }
  const task=advanced?5:3
  return series<Ecrit>(`written-${unit}-${scenario}-${advanced}`,[source],1,
    ['Consigne','Exemple de réponse','Situation'],r=>[r[task],r[task+1]!,r[advanced?2:1]],
    (row,[instruction,answer,situation])=>{
      const result:Ecrit=[...row]
      result[task]=instruction
      result[advanced?6:4]=answer
      result[advanced?2:1]=situation
      return result
    })
}

function fallback(unit:string,index:number):Ecrit {
  const [title,text,more,,,,task,model,extra,example]=scenarios(unit)[index]
  return [title,text,text+'\n'+more,task,model,task+' '+extra,model+' '+example]
}
