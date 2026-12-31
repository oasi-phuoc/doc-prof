import { createRng, shuffle } from '@/math/rng'
import type { Word } from '../dossier/parcours'
import { nationalites } from '../dossier/banques.json'
import trades from '../vocabulaire/metiers.json'

const labels = {
  articles:'Les articles indéfinis et définis',
  tableau:'Le genre et le nombre',
  choix:'Choisir la bonne forme',
  fin:'Compléter les terminaisons',
  genre:'Du masculin au féminin et du féminin au masculin',
  nombre:'Du singulier au pluriel et du pluriel au singulier',
  image:'Écrire la nationalité à partir du drapeau',
  portrait:'Se présenter',
  ordre:'Remettre les mots dans l’ordre',
}
export type AccordMode = keyof typeof labels
const modes:Record<string,AccordMode[]>={
  nationalites:['tableau','choix','fin','genre','image','portrait','ordre'],
  metiers:['articles','tableau','genre','nombre','choix','fin','image','portrait','ordre'],
}
export function accordTitle(mode:AccordMode,unit?:string) {
  if (unit==='metiers') {
    if (mode==='image') return 'Écrire le métier à partir de l’image'
    if (mode==='portrait') return 'Présenter un métier'
  }
  return labels[mode]
}
export function accordMenu(unit:string) {
  return (modes[unit] ?? []).map(mode=>({mode,label:accordTitle(mode,unit)}))
}
export function paired(mode:AccordMode) {
  return mode==='genre' || mode==='nombre' || mode==='articles'
}
export function accordRange(mode:AccordMode,n?:number) {
  const max=paired(mode) ? 6 : mode==='portrait' ? 2 : mode==='ordre' ? 6 : mode==='tableau' ? 15 : mode==='image' ? 10 : 12
  const initial=mode==='choix'?9:mode==='fin'?10:mode==='image'?8:mode==='ordre'?5:max
  const value=n!=null && Number.isFinite(n) ? Math.min(max,Math.max(1,Math.round(n))) : initial
  return {max,value}
}

// 0, 1, 2, 3 correspondent à il, elle, ils, elles.
export const pronouns=['Il','Elle','Ils','Elles']
const objects=[
  ['Ce film','Cette chanson','Ces films','Ces chansons'],
  ['Un livre','Une recette','Des livres','Des recettes'],
  ['Ce journal','Cette équipe','Ces journaux','Ces équipes'],
  ['Le train','La voiture','Les trains','Les voitures'],
]
const leads=[
  ['Ce film est','Cette chanson est','Ces films sont','Ces chansons sont'],
  ['Je lis un livre','Je lis une recette','Je lis des livres','Je lis des recettes'],
  ['Voici un journal','Voici une équipe','Voici des journaux','Voici des équipes'],
  ['Le train est','La voiture est','Les trains sont','Les voitures sont'],
]
const people=[
  ['Ali est','Lina est','Ali et Paul sont','Lina et Zoé sont'],
  ['Mon frère est','Ma sœur est','Mes frères sont','Mes sœurs sont'],
  ['Mon père est','Ma mère est','Mes oncles sont','Mes tantes sont'],
]
export function subject(form:number) {
  return pronouns[form]+(form>1?' sont':' est')
}
function plural(s:string) {
  return s.replace(/^([^ ]+)/,word=>/[sx]$/.test(word)?word:word+'s')
}
function forms(male:string,female:string) {
  return [male,female,plural(male),plural(female)]
}
function ending(answer:string) {
  // « employé de bureau » garde son complément au singulier.
  const [word,...rest]=answer.split(' ')
  const suffix=word.match(/(?:i[èe]re?|ienne?|ien|éenne?|éen|aine?|aise?|eu[rs]e?|ier|ante?|que|[èe]re?|ole?|ande?|r[uc]|[ée])s?$/)?.[0]
  const cut=suffix && suffix.length<word.length-1 ? word.length-suffix.length : Math.max(2,word.length-(word.endsWith('s')?3:2))
  return {stem:word.slice(0,cut),ending:word.slice(cut),tail:rest.length?' '+rest.join(' '):''}
}

function entries(jobs:boolean,words:Word[]) {
  const selected=new Set(words.map(w=>w.word))
  const all=jobs ? trades.map(job=>({
    word:'un '+job.male,forms:forms(job.male,job.female),images:job.pictures.map(p=>p.src),country:'',
  })) : nationalites.map(card=>{
    const [male,female=male]=card.note.split(' / ')
    return {word:card.word,forms:forms(male,female),images:[card.image,card.image],country:card.word.replace(/^(la |le |les |l’)/,'')}
  })
  const current=all.filter(e=>selected.has(e.word))
  return current.length ? current : all
}

export function accordRows(jobs:boolean,words:Word[],mode:AccordMode,seed:number,count:number) {
  const rng=createRng(seed)
  const list=entries(jobs,words)
  // Les formes identiques se travaillent en contexte. Pour les transformations,
  // donner la priorité aux mots dont la terminaison change effectivement.
  const distinct=list.filter(e=>e.forms[0]!==e.forms[1])
  const pool=shuffle(rng,(mode==='genre'||mode==='choix') && distinct.length>=Math.min(count,4) ? distinct : list)
  let cycle=shuffle(rng,[0,1,2,3])
  return Array.from({length:count},(_,i)=>{
    const item=pool[i%pool.length]
    if (i>0 && i%4===0) cycle=shuffle(rng,cycle)
    const form=cycle[i%4]
    const answer=item.forms[form]
    const variants=[...new Set(item.forms)].filter(w=>w!==answer)
    if (variants.length===1) variants.push(item.country)
    const choices=shuffle(rng,[answer,...shuffle(rng,variants).slice(0,2)])
    const lead=jobs ? people[i%people.length][form] : leads[i%leads.length][form]
    const ambiguous=item.forms.filter(w=>w===answer).length>1
    const hint=ambiguous ? objects[i%objects.length][form] : ''
    return {...item,...ending(answer),answer,form,lead,choices,hint,image:item.images[form%2]}
  })
}
export type AccordRow=ReturnType<typeof accordRows>[number]

export function changeForm(row:AccordRow,mode:AccordMode,index:number,reverse:boolean) {
  if (mode==='articles') {
    const noun=row.answer
    const definite=(row.form>1?'les ':/^[ée]/.test(noun)?'l’':row.form?'la ':'le ')+noun
    const indefinite=(row.form>1?'des ':row.form?'une ':'un ')+noun
    return reverse ? [indefinite,definite] : [definite,indefinite]
  }
  const flip=mode==='genre'?1:2
  const start=mode==='genre' ? (index%2)*2 : index%2
  const sentence=(form:number)=>subject(form)+' '+row.forms[form]+'.'
  const a=sentence(start),b=sentence(start+flip)
  return reverse ? [b,a] : [a,b]
}

export function jobProfiles(words:Word[],seed:number) {
  const selected=trades.filter(job=>words.some(w=>w.word==='un '+job.male))
  const pool=shuffle(createRng(seed),selected.length?selected:trades)
  return Array.from({length:3},(_,i)=>{
    const job=pool[i%pool.length]
    const sex=(i+Math.abs(seed))%2
    const [name,surname]=(sex?job.woman:job.man).split(' ')
    const subject=sex?'Elle':'Il'
    const role=sex?job.female:job.male
    return {name,surname,image:job.pictures[sex].src,role,object:job.object,
      answers:[subject+' s’appelle '+name+' '+surname+'.',subject+' est '+role+'.',subject+' a '+job.object+'.']}
  })
}
