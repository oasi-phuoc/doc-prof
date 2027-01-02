import type { Assignment } from '../index'
import { a1 } from './a1'
import { a2 } from './a2'

export type Pair = {
  unit:string
  source:string
  prompt:[title:string, instruction:string, model:string]
  email:[from:string, subject:string, message:string, instruction:string, model:string]
}

// Les indices sont persistés dans les fiches. Ajouter les paires dans l’ordre de publication.
const byUnit=new Map<string,Assignment[]>()
for (const {unit,prompt,email} of [...a1,...a2]) {
  const [title,task,model]=prompt
  const [from,subject,message,reply,example]=email
  const tasks=byUnit.get(unit) ?? []
  tasks.push(
    {format:'prompt',genre:'situation',row:[title,task,task,task,model,task,model]},
    {format:'email',genre:'mail',from,row:[subject,message,message,reply,example,reply,example]},
  )
  byUnit.set(unit,tasks)
}

export function communicationTasks(unit:string) {
  return byUnit.get(unit) ?? []
}
