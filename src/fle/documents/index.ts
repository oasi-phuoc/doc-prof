import { readingLevel } from './lectures/support'
import a1Selection from './lectures/selection-a1.json'
import { lecturesPour } from './lectures/catalogue'
import { poster } from './affiches'
import { tcfExerciseById } from '@/tcf/loader'
import type { TcfCeExercise } from '@/tcf/types'
import { writingBank, type Ecrit, readingBank } from '../ecrits'
import { scenarios, sceneCount } from '../scenarios/scenes'
import { dedicatedReplies, illustratedTasks, communicationTasks } from './sujets'
import readings from './selection.json'
import replies from './reponses.json'

export const labels = {
  situation:'Situation de départ', dialogue:'Dialogue', mail:'Courriel reçu', sent:'Courriel envoyé',
  sms:'Message sur téléphone', advert:'Affiche publicitaire', notice:'Avis et règlement',
  news:'Bulletin d’information', announcement:'Annonce', story:'Récit et témoignage',
}
export type Genre = keyof typeof labels
export type Layout = { genre:Genre, from?:string, to?:string, thread?:boolean, image?:[string,string] }
export type Assignment = Layout & { row:Ecrit, format?:'prompt'|'email' }
export type Reading = Layout & { title:string, source:Pick<TcfCeExercise,'id'|'questions'> & {support:{texte:string}} }
type Group = {units:string, ids:string[]}

// Les numéros du premier catalogue sont utilisés dans les fiches enregistrées.
// Les compléments commencent après ce catalogue, même si le filtre masque un format.
function linked<T>(groups:Group[],adapt:(id:string)=>T,more?:(unit:string)=>T[]) {
  const cache=new Map<string,T[]>()
  return (unit:string) => {
    if (!cache.has(unit)) {
      const ids=groups.filter(group=>group.units.split(' ').includes(unit)).flatMap(group=>group.ids)
      const rows=[...new Set(ids)].map(adapt)
      if (more) rows.push(...more(unit))
      cache.set(unit,rows)
    }
    return cache.get(unit)!
  }
}

function reading(id:string):Reading {
  const source=tcfExerciseById(id)
  if (source?.competence!=='CE') throw Error('Lecture FLE introuvable · '+id)
  if (source.type_exercice==='sms') return {source,title:source.scene || source.theme || 'Message de '+source.support.expediteur,genre:'sms',from:source.support.expediteur}
  if (source.type_exercice==='email') {
    const {de,a,objet}=source.support
    return {source,title:objet,genre:'mail',from:de,to:a}
  }
  const title=source.support.titre
  const image=poster(id)
  if (image) return {title,genre:"advert",image,source}
  const genre = /règlement|règles|consignes|convocation|notice|propreté|hygiène|conseils|informations voyageurs/i.test(title) ? 'notice' :
    /journal|prix du cinéma|nouveau tram|reportage|interview|réouverture|coup de cœur|article|série|télévision|sortie de la semaine|nouvell[e] carrière/i.test(title) || source.niveau==='A2-B1' ? 'news' : 'announcement'
  return {title,genre,source}
}

function reply(id:string):Assignment {
  const doc=tcfExerciseById(id)
  if (doc?.competence!=='PE' || (doc.type_exercice!=='sms_reponse' && doc.type_exercice!=='email_reponse'))
    throw Error('Production FLE introuvable · '+id)
  const {consigne,reponse_modele}=doc.support
  if (!reponse_modele) throw Error('Modèle absent · '+id)
  const email=doc.type_exercice==='email_reponse' ? doc.support.email_recu : undefined
  const text=doc.type_exercice==='sms_reponse' ? doc.support.sms_recu : doc.support.email_recu.texte
  const from=doc.type_exercice==='sms_reponse' ? doc.support.expediteur : doc.support.email_recu.de
  return {genre:email?'mail':'sms',from,
    row:[email?.objet || doc.scene || doc.theme || 'Message reçu',text,text,consigne,reponse_modele,consigne,reponse_modele]}
}

const readingList=linked(readings,reading,lecturesPour)
const writingList=linked(replies,reply)
export { dedicatedReplies }

// Ajouter les situations après les réponses pour préserver les indices des fiches enregistrées.
const priorTasks=(unit:string)=>[...writingList(unit),...dedicatedReplies(unit),...illustratedTasks(unit)]
const additions=(unit:string)=>[...priorTasks(unit),...communicationTasks(unit)]
export function firstWriting(unit:string) {
  return communicationTasks(unit).length ? (writingBank(unit) ?? scenarios(unit)).length + priorTasks(unit).length : 0
}
// Les anciennes fiches réservaient les vingt premières places aux scénarios.
function readingOffset(unit:string) {
  return readingBank(unit)?.length ?? (readingLevel(unit)==='fle-a1' ? sceneCount : scenarios(unit).length)
}
export function extraReading(unit:string,index:number) {
  const offset=index-readingOffset(unit)
  return offset<0 ? undefined : readingList(unit)[offset]
}
export function extraWriting(unit:string,index:number) {
  const offset=index-(writingBank(unit) ?? scenarios(unit)).length
  return offset<0 ? undefined : additions(unit)[offset]
}

export function originalLayout(title:string, text:string):Layout {
  if (title.startsWith('Courriel reçu · ')) return {genre:'mail',from:text.split('\n')[0].slice(3)}
  if (title.startsWith('Courriel envoyé · ')) return {genre:'sent',to:text.split('\n')[0].slice(2)}
  if (/^[^\n]{1,25} — .+\n[^\n]{1,25} — /u.test(text)) return {genre:'dialogue'}
  if (/^Annonce · /u.test(title)) return {genre:'announcement'}
  if (/^Portrait · /u.test(title)) return {genre:'story'}
  return {genre:'situation'}
}
export function messagePicture(task:Assignment | undefined,override?:string):[string,string] | undefined {
  if (task?.genre!=='sms' || override==='') return undefined
  return override ? [override,'Image jointe au message'] : task.image
}

export type WrittenChoice = {title:string,genre:Genre,format?:Assignment['format'],photo?:boolean}
export function writtenChoices(unit:string,part:string):WrittenChoice[] {
  if(part!=='CE' && part!=='PE')return []
  const read=part==='CE'
  const base=(read?readingBank(unit):writingBank(unit)) ?? scenarios(unit)
  const entries:WrittenChoice[]=base.map(([title,text])=>({title,genre:read?originalLayout(title,text).genre:'situation' as const}))
  return entries.concat(read?readingList(unit).map(({title,genre})=>({title,genre})):
    additions(unit).map(({row,genre,format,image})=>({title:row[0],genre,...(format && {format}),...(genre==='sms' && image && {photo:true})})))
}

export type WritingMode = 'prompt' | 'sms' | 'email'
const modes = new Map<string,WritingMode[]>()

// Conserver les indices absolus, y compris ceux des anciens scénarios oraux.
export function writingType(unit:string,index:number):WritingMode {
  let types=modes.get(unit)
  if (!types) {
    types=(writingBank(unit) ?? scenarios(unit)).map(()=>'prompt')
    for (const entry of additions(unit)) {
      types.push(entry.genre==='mail' ? 'email' : entry.genre==='sms' ? 'sms' : 'prompt')
    }
    modes.set(unit,types)
  }
  return types[index]
}

// La création propose les sujets rédigés pour l’écrit. Les jeux oraux et les
// anciennes fiches nécessitant un support visuel restent lisibles par leur indice.
const available = new Map<string,number[]>()
export function writingIndices(unit:string,mode?:WritingMode) {
  let ids=available.get(unit)
  if (!ids) {
    const bank=writingBank(unit)
    const rows=[...(bank ?? scenarios(unit).map(()=>undefined)),...additions(unit).map(t=>t.row)]
    const first=firstWriting(unit)
    ids=rows.map((_,i)=>(first+i)%rows.length).filter(i=>{
      const row=rows[i]
      if (!row) return false
      if (writingType(unit,i)!=='prompt') return true
      return !row[7] && !/regardez la photo|(?:lisez|observez) (?:la photo|l’image|l’horloge|l’heure sur|le cadran)|sur le cadran|(?:indiquée?|affichée?) sur l’horloge/iu.test([row[1],row[2],row[3],row[5]].join(' '))
    })
    available.set(unit,ids)
  }
  return ids.filter(i=>!mode || writingType(unit,i)===mode)
}

// Le numéro d’un support enregistré ne change pas lors d’une révision du
// catalogue. En A1, seules les lectures rédigées pour le sous-thème et les
// documents partagés retenus individuellement entrent dans les tirages.
const sharedA1:Record<string,string[]> = a1Selection
const readingIds = new Map<string,number[]>()
export function readingIndices(unit:string):readonly number[] {
  const saved=readingIds.get(unit)
  if (saved) return saved
  const bank=readingBank(unit)
  const offset=readingOffset(unit)
  const a1=readingLevel(unit)==='fle-a1'
  const keep=sharedA1[unit] ?? []
  const ids=Array.from({length:a1 && !bank ? 0 : offset},(_,i)=>i)
  const situations:number[]=[]
  const shared:number[]=[]
  readingList(unit).forEach(({source,genre},i)=>{
    if (a1 && !bank && genre==='situation' && source.id.startsWith('fle-ce/')) situations.push(offset+i)
    else if (!a1 || source.id.startsWith('fle-ce/')) ids.push(offset+i)
    else if (keep.includes(source.id)) shared.push(offset+i)
  })
  ids.unshift(...situations)
  ids.push(...shared)
  readingIds.set(unit,ids)
  return ids
}

// Les anciennes positions des scénarios oraux n’avaient pas de support de
// lecture. Leur substituer un document complet, questions et corrigé compris.
// Un document partagé déjà enregistré, lui, reste accessible à son numéro.
export function readingIndex(unit:string,index:number) {
  if (readingLevel(unit)!=='fle-a1' || readingBank(unit) || index>=sceneCount) return index
  return readingIndices(unit)[index]
}

// Intercaler les formats dans une série sans renuméroter les supports enregistrés.
// Le premier exercice reste celui que l’enseignant a choisi.
export function writtenOrder(unit:string,part:'CE'|'PE',start:number) {
  const rows=writtenChoices(unit,part)
  const indices=part==='CE' ? readingIndices(unit) : rows.map((_,i)=>i)
  const first=Math.max(0,indices.indexOf(part==='CE' ? readingIndex(unit,start) : start))
  const groups=new Map<Genre,number[]>()
  for(let i=0;i<indices.length;i++) {
    const index=indices[(first+i)%indices.length]
    const genre=rows[index].genre
    if(!groups.has(genre)) groups.set(genre,[])
    groups.get(genre)!.push(index)
  }
  const order:number[]=[]
  for(let round=0;order.length<indices.length;round++) {
    for(const indices of groups.values()) if(round<indices.length) order.push(indices[round])
  }
  return order
}
