import { familyProduction } from './a1/famille'
import { ordered } from '../dossier/worksheet'
import { identityForms,identityCloze,identitySentences } from './identite-pratique'
import { identityQuestions,identityVerbs } from './expressions-identite'
import { etreRange,etreRows,type EtreFormat } from './etre'
import { originRange,originRows,countries,countryRows,profileRows,prompts } from './origine'
import { grammarRange,grammarStart } from './questions'
import type { SituationBank } from './model'
import { checkGap,series } from '../comprehension/practice'

const gap='Phrase avec … à compléter'
const forms=[gap,'Réponse','Autre choix 1','Autre choix 2']
function checkForms(values:string[]) {
  return checkGap(values) ?? (new Set(values.slice(1,4)).size<3?'Proposez trois choix différents.':undefined)
}
export function identityPairs(id:number,draw:number,n?:number) {
  const rows=ordered(identityQuestions,draw)
  return series<[string,string]>('identity-'+id,rows,n??rows.length,['Question','Réponse modèle'],
    ([q,a])=>id===1?[q,a]:[a,q],(_,[q,a])=>id===1?[q,a]:[a,q])
}

export function identityGaps(id:number,draw:number,n?:number) {
  const rows=ordered(id===4?identityForms:identityCloze,draw)
  return series('identity-'+id,rows,n??8,[gap,'Réponse'],s=>[s.replace(/\[.+?\]/,'…'),s.match(/\[(.+?)\]/)![1]],
    (_,[q,a])=>q.replace('…','['+a+']'),1,v=>checkGap(v) ?? (v.some(s=>/[\[\]]/.test(s))?'Retirez les crochets.':undefined))
}
export function identityPhrases(id:number,draw:number,n?:number) {
  return series('identity-'+id,ordered(identitySentences,draw),grammarRange('identite',id,n).value,
    ['Sujet','Verbe','Suite de la phrase'],row=>row.slice(0,3),([,,rest,pattern],[s,v,r])=>[s,v,r.replace(/\.$/,''),r===rest ? pattern : ''])
}
export function identityChoices(draw:number,n?:number) {
  const rows=[...ordered(identityVerbs.slice(0,6),draw),...ordered(identityVerbs.slice(6),draw)]
  return series<(typeof identityVerbs)[number]>('identity-0',rows,n??8,forms,([sentence,v,x,y])=>[sentence.replace(v,'…'),v,x,y],
    (_,[q,v,x,y])=>[q.replace('…',v),v,x,y],1,checkForms)
}
export function origins(draw:number,n?:number) {
  return series('origins',originRows(draw),originRange(n).value,
    ['Début de phrase',{label:'Réponse',choices:['de','du','d’']},'Pays'],r=>[r.verb,r.answer,r.country],
    (r,[verb,answer,country])=>({...r,verb,answer:answer as typeof r.answer,country:country as typeof r.country}))
}

export function countryPractice(draw:number,n?:number) {
  return series('origin-pays',countryRows(draw),originRange(n,'pays').value,
    [{label:'Pays',choices:prompts.map(c=>c.word)}],card=>[card.word],
    (card,[word])=>prompts.find(c=>c.word===word) ?? card)
}
export function profilePractice(draw:number,n?:number) {
  const seriesForProfiles=series('origin-portrait',profileRows(draw),originRange(n,'portrait').value,
    ['Prénom',{label:'Pays de provenance',choices:countries.map(c=>c.country)},'Nom de famille','Âge'],
    row=>[row.name,row.card.country,row.surname,String(row.age)],
    (row,[name,country,surname,age])=>({...row,name,surname,age:Number(age),card:countries.find(c=>c.country===country) ?? row.card}),
    1,values=>/^(?:[1-9]\d?|1[01]\d|120)$/.test(values[3])?undefined:'Indiquez l’âge en années, de 1 à 120.')
  // Les anciennes corrections ne contiennent que le prénom et le pays.
  return {...seriesForProfiles,select(saved?:Parameters<typeof seriesForProfiles.select>[0]) {
    if (!saved?.edits) return seriesForProfiles.select(saved)
    const edits={...saved.edits}
    seriesForProfiles.pool.values.forEach((row,i)=>{
      const edit=edits[i]
      if (edit?.values?.length===2) edits[i]={...edit,values:[...edit.values,...row.slice(2)]}
    })
    return seriesForProfiles.select({...saved,edits})
  }}
}

export function verbs(format:EtreFormat,draw:number,jobs:boolean,n?:number) {
  const rows=etreRows(format,draw,jobs)
  const fields=format==='phrase'?['Mot proposé','Réponse modèle']:format==='images'?['Phrase',{label:'Image correcte',choices:['A','B','C']}]:
    ['Sujet','Verbe conjugué','Suite de la phrase',...(format==='choix'?forms.slice(2):[])]
  return series<(typeof rows)[number]>('verbs-'+jobs+format,rows,etreRange(format,n).value,fields,
    r=>r.kind==='images'?[r.sentence,'ABC'[r.images.indexOf(r.file)]]:r.kind==='phrase'?[r.word,r.model]:
      [r.subject,r.verb,r.end,...(format==='choix'?r.choices.filter(v=>v!==r.verb):[])],
    (r,[a,b,c,x,y])=>{
      if(r.kind==='phrase')return {...r,word:a,model:b}
      if(r.kind==='images')return {...r,sentence:a,file:r.images['ABC'.indexOf(b)]}
      const rest=[x,y]
      return {...r,subject:a,verb:b,end:c,choices:r.choices.map(v=>v===r.verb?b:rest.shift()??v)}
    },1,([,v,,x,y])=>format==='choix' && new Set([v,x,y]).size<3?'Proposez trois choix différents.':undefined)
}
export function situationPractice(bank:SituationBank,id:number,draw:number,n?:number,start?:number) {
  const order=ordered(bank.cases,draw)
  const offset=id===0?0:(start??grammarStart(id))%order.length
  const rows=[...order.slice(offset),...order.slice(0,offset)]
  const count=grammarRange(bank.unit,id,n,bank).value
  const key=bank.unit+'-g'+id
  if (id===0) rows.splice(-2)
  if ([10,11,12].includes(id)) return series(key,rows,count,['Phrase de départ','Réponse','Transformation','Explication'],
    r=>[r.source,r.full,r.change,r.reason],(r,[source,full,change,reason])=>({...r,source,full,change,reason}))
  if ([13,14,17].includes(id)) return series(key,id===14 ? rows.map(r=>familyProduction(bank.unit,r)) : rows,count,['Situation','Réponse modèle'],
    r=>[id===14?r.production:r.cue,r.full],(r,[cue,full])=>({...r,cue,production:cue,full}))
  if (bank.unit==='descriptionLieu' && bank.revision===3) {
    const choices=['C’est','Il y a']
    return series(key,rows,count,[gap,{label:'Réponse',choices},'Explication'],
      r=>[r.prompt,r.answer,r.reason],(r,[prompt,answer,reason])=>{
        const [hint,gap]=prompt.includes(' → ')?prompt.split(' → '):[undefined,prompt]
        const full=gap.replace('…',answer)
        const wrong=choices.find(s=>s!==answer)!
        return {...r,prompt,hint,gap,full,answer,wrong,reason,marked:gap.replace('…','['+answer+']')}
      },1,checkGap)
  }
  return series(key,rows,count,[...forms,'Explication'],r=>[r.prompt,r.answer,r.wrong,r.other,r.reason],
    (r,[prompt,answer,wrong,other,reason])=>{
      const [hint,gap]=prompt.includes(' → ')?prompt.split(' → '):[undefined,prompt]
      const full=gap.replace('…',answer).replaceAll('’ ','’')
      return {...r,prompt,hint,gap,full,answer,wrong,other,reason,marked:gap.replace('…','['+answer+']')}
    },1,checkForms)
}
