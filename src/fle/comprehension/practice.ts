import type { Picked, Pool } from './questions'

// Un choix n’enregistre que les indices et les champs modifiés, jamais la banque.
export type Field = string | {label:string, choices:string[]}
export type Practice = Pool & {
  fields: Field[]
  values:string[][]
  minimum:number
  optionalFields?:number[]
  fixedOrder?:boolean
  check?:(values:string[])=>string|undefined
  preview?:(values:string[],index:number)=>string
}

// Les anciennes fiches de classement enregistraient le nom et parfois le genre.
export function practiceValues(bank:Practice,index:number,edit?:string[]) {
  const defaults=bank.values[index]
  if (!edit) return defaults
  if (edit.length===bank.fields.length) return edit
  if (/(?:-v29|-extra-29)$/.test(bank.key)) {
    return [edit[0]??defaults[0],edit[1]??defaults[1],defaults[2]]
  }
  return defaults
}

export function series<T>(key:string,rows:T[],count:number,fields:Field[],
  read:(row:T,index:number)=>string[],write:(row:T,values:string[])=>T,
  minimum=1,check?:Practice['check']) {
  const values=rows.map(read)
  const defaults=rows.slice(0,count).map((_,i)=>i)
  const pool:Practice={key,defaults,fields,values,minimum,check,
    questions:values.map(([prompt,answer])=>({prompt,answer:answer??prompt,choices:[],initial:'lignes'}))}
  function select(saved?:Picked) {
    if (!saved || saved.key!==key) return rows
    const ids=[...new Set(saved.ids)].filter(i=>rows[i]!=null)
    const rest=rows.map((_,i)=>i).filter(i=>!ids.includes(i))
    return [...ids,...rest].map(i=>{
      const edit=saved.edits?.[i]?.values
      return edit ? write(rows[i],practiceValues(pool,i,edit)) : rows[i]
    })
  }
  return {pool,select}
}
export function checkGap([prompt]:string[]) {
  if (prompt.split('…').length!==2) return 'Gardez un seul signe « … » pour la réponse.'
}
