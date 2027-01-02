import type { Question, Pool } from '../../comprehension/questions'
import type { Reading } from '../../documents'
import type { Lecture } from '../bank'
import { createRng, shuffle } from '@/math/rng'
import { clues, evidence, type Item } from './indices'
import versions from './partages.json'
import developments from './suites.json'
import targeted from './questions.json'

const abridged:Record<string,string> = versions
const specific:Record<string,string[][]> = targeted
// Une suite est associée soit à un titre précis, soit à un sous-thème
// et un indice dans le texte, soit à une forme de document.
const extensions=developments.map(([scope,pattern,body,...items])=>({
  scope:String(scope), scopes:String(scope).split(' '),
  match:pattern && pattern!=='.*' ? new RegExp('(?<![\\p{L}])(?:'+pattern+')','iu') : undefined,
  body:String(body), items:items as Item[],
}))
type Extension=typeof extensions[number]
const byTitle=new Map(extensions.filter(e=>e.scope.startsWith('!')).map(e=>[e.scope.slice(1),e]))
const byScope=new Map<string,Extension[]>()
for(const e of extensions) {
  if(e.scope.startsWith('!'))continue
  for(const key of e.scopes)byScope.set(key,[...byScope.get(key)??[],e])
}

function seedOf(s:string) {
  let seed=17
  for(const c of s) seed=(Math.imul(seed,31)+c.charCodeAt(0))>>>0
  return seed
}

function develop(doc:Reading) {
  const {genre,title,source}=doc
  const custom=byTitle.get(title)
  if(custom) return custom
  const unit=source.id.split('/')[1]
  const text=source.support.texte.replace(/en train d[’e]/giu,'')
  const choose=(key:string,withMatch:boolean)=>(byScope.get(key)??[]).filter(e=>
    withMatch ? e.match?.test(text) : !e.match)
  // Garder de vraies répliques dans les conversations. Ne pas attribuer à
  // l’auteur d’un courrier personnel les consignes d’un service public.
  const personal=genre==='dialogue'||genre==='sms'||genre==='sent'||genre==='story'
  let candidates=personal ? [] : choose(unit,true)
  if(!candidates.length)candidates=choose(unit+'/'+genre,false)
  if(!candidates.length)candidates=choose(genre,true)
  if(!candidates.length)candidates=choose(genre,false)
  return candidates[seedOf(source.id)%candidates.length]
}

// Un seul support. Conserver la signature et la formule de fin après le
// développement, et l’alternance des voix pour les dialogues et messages.
function insert(genre:string,text:string,extension:Extension) {
  const {body}=extension
  if(genre==='dialogue'){
    const lines=text.split('\n')
    const speakers=lines.map(line=>line.split(' — ')[0])
    const farewell=/au revoir|à bientôt|bonne journée|à demain|bonne soirée|à tout de suite|bon voyage|à plus tard|à la prochaine/i
    const end=farewell.test(lines.at(-1)!)
      ? (/au revoir|à bientôt|bonne journée|à demain|bonne soirée|week-end/i.test(lines.at(-2)!) ? 2 : 1) : 0
    const at=lines.length-end
    const turns=body.includes(' — ') ? body.split('\n') : body.split('\n').map((line,i)=>speakers[(at+i)%2]+' — '+line)
    lines.splice(at,0,...turns)
    return lines.join('\n')
  }
  if(genre==='sms') return text+'\n'+body
  if(genre==='mail'||genre==='sent'){
    const sender=text.match(/(?:[.!?] |\n)(?=(?:L[’']|Le |La |Les |Votre |Vos |L[ae]s? |L’équipe |[A-ZÉÀÙÂÊÎ][\p{L}’-]+(?: [A-ZÉ][\p{L}’-]+){0,2}\.?$)[^.!?\n]{1,36}\.?$)/u)

    const end=text.match(/(?:\n|(?<=[.!?]) )(?:(?:(?:[Mm]eilleures |[Bb]ien )?[Ss]alutations|[Mm]erci|[Cc]ordialement|[Bb]ien cordialement|[Àà] (?:bientôt|demain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)|[Bb]onne (?:journée|soirée)|[Bb]isous|[Aa]mitiés)[^\n]{0,45}(?:\n[^\n]{1,48})?|(?:[Ll][’a]|[Ll]e |[Ll]es )?\p{Lu}[\p{L}’.-]+(?: [\p{Lu}][\p{L}.-]+){0,2}\.?)$/u)
    if(end) return text.slice(0,end.index)+'\n'+body+'\n'+end[0].trim()
    if(sender?.index!=null)return text.slice(0,sender.index+1).trimEnd()+'\n'+body+'\n'+text.slice(sender.index).replace(/^[.!?] /,'').trim()
    return text+'\n'+body
  }
  const signed=text.match(/ (?:—|–) [\p{L} .-]+$/u)
  return signed ? text.slice(0,signed.index)+' '+body+signed[0] : text+' '+body
}

export function a1Text(doc:Reading|undefined, native:Lecture|undefined, advanced:boolean) {
  if(doc) {
    const {id,support}=doc.source
    if(!id.startsWith('fle-ce/'))return advanced ? support.texte : abridged[id] ?? support.texte
    return advanced ? insert(doc.genre,support.texte,develop(doc)) : support.texte
  }
  if(!native)return
  if(!advanced || native[1]!==native[2])return native[advanced?2:1]
  const expansion=byTitle.get(native[0])
  return expansion ? insert('dialogue',native[1],expansion) : native[2]
}

function item(row:Item, index:number):Question {
  const [prompt,answer,...others]=row
  const choices=shuffle(createRng(seedOf(prompt+answer)),[answer,...others].map((text,i)=>({text,correct:i===0})))
  const reference=/^(Parmi ces |Lequel de ces )/.test(prompt)
  return {prompt,answer,choices,initial:!reference && index%2 ? 'lignes' : 'qcm_texte',...(reference && {reference:true})}
}

const keyOf=(s:string)=>s.toLowerCase().replace(/[^\p{L}\d]+/gu,' ').trim()

// Les cinq premiers numéros ont le même sens aux deux niveaux. Les questions
// ajoutées à la version longue ne sont jamais proposées sur le texte court.
export function gradedPool(original:Pool,doc:Reading|undefined,native:Lecture|undefined,advanced:boolean,index:number):Pool {
  const title=doc?.title ?? native![0]
  const isSupplement=doc?.source.id.startsWith('fle-ce/')
  const text=doc?.source.support.texte ?? native![2]
  const seed=seedOf(title)
  const questions=original.questions.slice(0,advanced ? 10 : 5)
  const prompts=new Set(questions.map(q=>keyOf(q.prompt)))
  function append(rows:Item[],limit:number) {
    for(const row of rows) {
      if(questions.length>=limit)break
      const key=keyOf(row[0])
      if(prompts.has(key) || questions.some(q=>keyOf(q.choices.find(c=>c.correct)?.text ?? q.answer)===keyOf(row[1]))) continue
      prompts.add(key)
      questions.push(item(row,questions.length))
    }
  }
  if(isSupplement){
    const suite=develop(doc!)
    const extras=clues(text,questions,seed,doc,suite.body)
    append(extras,5)
    if(questions.length<5)append(evidence(text,questions,seed),5)
    if(advanced){
      // Privilégier aussi une reformulation du début, quand le texte en permet une.
      if(!suite.scope.startsWith('!')) append(extras.filter(([q])=>q.startsWith('Dans ce texte')),6)
      append(suite.items,10)
      if(questions.length<10)append(extras,10)
      if(questions.length<10)append(evidence(text,questions,seed),10)
    }
  } else if(advanced && questions.length<10) {
    if(native && native[1]===native[2])append(byTitle.get(title)!.items,10)
    append((specific[title] ?? []) as Item[],10)
    if(questions.length<10) {
      const available=clues(text,questions,index,doc)
      append(available,10)
      if(questions.length<10)append(evidence(text,questions,index),10)
    }
  }
  const key=advanced && doc ? original.key+'/a1.2' : original.key
  return {key,questions,defaults:questions.map((_,i)=>i)}
}
