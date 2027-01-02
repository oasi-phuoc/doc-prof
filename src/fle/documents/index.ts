import { lecturesPour } from './lectures/catalogue'
import { poster } from './affiches'
import { tcfExerciseById } from '@/tcf/loader'
import type { TcfCeExercise } from '@/tcf/types'
import { writingBank, type Ecrit, readingBank } from '../ecrits'
import { scenarios } from '../scenarios/scenes'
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
export function extraReading(unit:string,index:number) {
  const offset=index-(readingBank(unit) ?? scenarios(unit)).length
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
export type WrittenChoice = {title:string,genre:Genre,format?:Assignment['format']}
export function writtenChoices(unit:string,part:string):WrittenChoice[] {
  if(part!=='CE' && part!=='PE')return []
  const read=part==='CE'
  const base=(read?readingBank(unit):writingBank(unit)) ?? scenarios(unit)
  const entries:WrittenChoice[]=base.map(([title,text])=>({title,genre:read?originalLayout(title,text).genre:'situation' as const}))
  return entries.concat(read?readingList(unit).map(({title,genre})=>({title,genre})):
    additions(unit).map(({row,genre,format})=>({title:row[0],genre,...(format && {format})})))
}

// Une consigne autonome peut intégrer son contexte. Un cadran, une photo à lire
// ou un document reçu doivent en revanche rester visibles avec la consigne.
type WritingMode = 'prompt' | 'reply'
const modes = new Map<string,WritingMode[]>()
function situationType(unit:string,row:Ecrit):WritingMode {
  if (row[7] || unit==='a1-l02' || /(?:sur (?:la|cette) photo|regardez (?:la|le|l’)|observez (?:la|le|l’)|lisez (?:la|le|l’))/iu.test(row[3]+' '+row[5])) return 'reply'
  return 'prompt'
}

export function writingType(unit:string,index:number):WritingMode {
  let types=modes.get(unit)
  if (!types) {
    types=writingBank(unit)?.map(row=>situationType(unit,row)) ?? scenarios(unit).map(()=>'reply' as const)
    for (const entry of additions(unit)) {
      types.push(entry.format==='prompt' ? 'prompt' : entry.genre==='situation' ? situationType(unit,entry.row) : 'reply')
    }
    modes.set(unit,types)
  }
  return types[index]
}

export function writingIndices(unit:string,mode:WritingMode) {
  const first=firstWriting(unit)
  const rows=writtenChoices(unit,'PE')
  return rows.map((_,i)=>(first+i)%rows.length).filter(i=>writingType(unit,i)===mode)
}

// Intercaler les formats dans une série sans renuméroter les supports enregistrés.
// Le premier exercice reste celui que l’enseignant a choisi.
export function writtenOrder(unit:string,part:'CE'|'PE',start:number) {
  const rows=writtenChoices(unit,part)
  const groups=new Map<Genre,number[]>()
  for(let i=0;i<rows.length;i++) {
    const index=(start+i)%rows.length
    const genre=rows[index].genre
    if(!groups.has(genre)) groups.set(genre,[])
    groups.get(genre)!.push(index)
  }
  const order:number[]=[]
  for(let round=0;order.length<rows.length;round++) {
    for(const indices of groups.values()) if(round<indices.length) order.push(indices[round])
  }
  return order
}
