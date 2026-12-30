import { createRng, shuffle } from '@/math/rng'
import { series } from '../../comprehension/practice'
import { picked } from '../../comprehension/questions'
import type { Options } from '../../dossier/parcours'
import objectives from './objectifs.json'
import { variantesA1 } from './variantes-a1'

const formats: Record<string, string> = {
  T04:'Compléter la phrase', T05:'Conjuguer le verbe', T06:'Retrouver l’ordre des mots',
  T07:'Transformer une phrase', T08:'Corriger une erreur', T09:'Questions et réponses',
  T10:'Dialoguer', T11:'Écrire avec des indices', T12:'Présenter une personne', T13:'Rédiger en situation',
}

type Objective = typeof objectives[number]
type Task = {id:string, title:string, prompt:string, answer:string, note:string, edited?:boolean}
const byUnit = new Map<string,Objective[]>()
const byCode = new Map(objectives.map(o=>[o.id,o]))
for (const o of objectives) {
  const group=byUnit.get(o.unit) ?? []
  group.push(o)
  byUnit.set(o.unit,group)
}

export function contextsFor(unit:string) {
  if (unit==='fle-b1-communication') return objectives.filter(o=>o.unit.startsWith('fle-b1-'))
  return byUnit.get(unit) ?? []
}

export function contextTitle(code:string) {
  return byCode.get(code)?.title
}

// Les deux exemples du cahier occupent toujours les positions 0 et 1.
// Ajouter les cas d’une banque en fin de liste. Les fiches enregistrent les
// positions dans cet ordre de référence, même quand l’élève les voit autrement.
function tasks(o:Objective):Task[] {
  const [prompt,answer,note]=o.first
  const [title,other,model,reason]=o.second
  return [
    {id:o.id+'-A', title:formats[o.format], prompt, answer, note},
    {id:o.id+'-B', title, prompt:other, answer:model, note:reason},
    ...(variantesA1[o.id] ?? []).map(([title,prompt,answer,note],i)=>({
      id:o.id+'-'+(i+3),title,prompt,answer,note,
    })),
  ]
}

export function contextPractice(code:string, quantity?:number) {
  const objective=byCode.get(code)
  if (!objective) return
  const rows=tasks(objective)
  const count=Math.min(rows.length,Math.max(1,Math.round(quantity || 2)))
  return series('contexte/1/'+objective.bank,rows,count,
    ['Consigne et données','Réponse possible','Titre','Indication pour le corrigé'],
    row=>[row.prompt,row.answer,row.title,row.note],
    (row,[prompt,answer,title,note])=>({...row,prompt,answer,title,note,edited:true}))
}

export function contextItems(options:Options) {
  const source=options.context && contextPractice(options.context,options.practiceQuantity)
  if (!source) return []
  return source.select(options.practice).slice(0,picked(source.pool,options.practice).length)
}

export function renewContext(options:Options,seed:number):Options {
  const source=options.context && contextPractice(options.context,options.practiceQuantity)
  if (!source) return options
  const {pool}=source
  const before=picked(pool,options.practice)
  // Choisir d’abord les cas absents de la feuille. Conserver leurs indices
  // dans la fiche, car la banque pourra s’enrichir après l’enregistrement.
  const order=shuffle(createRng(seed),pool.questions.map((_,i)=>i))
  const ids=[...order.filter(i=>!before.includes(i)),...order.filter(i=>before.includes(i))]
  if (ids[0]===before[0]) ids.push(ids.shift()!)
  return {...options,draw:seed,practice:{key:pool.key,ids:ids.slice(0,before.length)}}
}
